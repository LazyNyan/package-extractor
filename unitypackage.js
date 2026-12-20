// Shared by the page and worker.js: reads and writes .unitypackage (gzipped tar of <guid>/{asset,asset.meta,pathname,preview.png}).
const UnityPackage = (() => {
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
    const CHUNK = 1 << 20;
    const collator = new Intl.Collator(undefined, { numeric: true });

    function concat(chunks, total) {
        const out = new Uint8Array(total);
        let offset = 0;
        for (const chunk of chunks) {
            out.set(chunk, offset);
            offset += chunk.length;
        }
        return out;
    }

    function gunzip(bytes, onProgress) {
        const chunks = [];
        let total = 0;
        const stream = new fflate.Gunzip(chunk => {
            chunks.push(chunk);
            total += chunk.length;
        });
        for (let i = 0; i < bytes.length; i += CHUNK) {
            const end = Math.min(i + CHUNK, bytes.length);
            stream.push(bytes.subarray(i, end), end === bytes.length);
            onProgress?.(end / bytes.length);
        }
        return concat(chunks, total);
    }

    function readString(bytes) {
        const nul = bytes.indexOf(0);
        return decoder.decode(nul === -1 ? bytes : bytes.subarray(0, nul));
    }

    // Entries are views into the tar buffer, so the worker can transfer one buffer instead of copying every file.
    function parseTar(tar) {
        const byGuid = new Map();
        let offset = 0;
        while (offset + 512 <= tar.length) {
            const header = tar.subarray(offset, offset + 512);
            if (header[0] === 0) break;

            const name = readString(header.subarray(0, 100)).replace(/^\.\//, '');
            const size = parseInt(readString(header.subarray(124, 136)).trim(), 8);
            if (Number.isNaN(size)) throw new Error(`Corrupt tar header at byte ${offset}`);

            const type = String.fromCharCode(header[156]);
            const slash = name.indexOf('/');
            if ((type === '0' || type === '\0') && slash > 0) {
                const guid = name.slice(0, slash);
                const file = name.slice(slash + 1);
                if (!byGuid.has(guid)) byGuid.set(guid, {});
                byGuid.get(guid)[file] = tar.subarray(offset + 512, offset + 512 + size);
            }
            offset += 512 + Math.ceil(size / 512) * 512;
        }

        const entries = [];
        for (const [guid, files] of byGuid) {
            if (!files.pathname) continue;
            const path = decoder.decode(files.pathname).split('\n')[0].trim();
            if (!path) continue;
            entries.push({
                guid,
                path,
                asset: files.asset ?? null,
                meta: files['asset.meta'] ?? files.metaData ?? null,
                files
            });
        }
        entries.sort((a, b) => collator.compare(a.path, b.path));
        return { entries, buffer: tar.buffer };
    }

    function extract(bytes, onProgress) {
        return parseTar(gunzip(bytes, onProgress));
    }

    function tarHeader(name, size, type) {
        const header = new Uint8Array(512);
        const put = (text, offset, length) => header.set(encoder.encode(text).subarray(0, length), offset);
        const octal = (value, length) => value.toString(8).padStart(length - 1, '0');

        put(name, 0, 100);
        put(octal(type === '5' ? 0o755 : 0o644, 8), 100, 8);
        put(octal(0, 8), 108, 8);
        put(octal(0, 8), 116, 8);
        put(octal(size, 12), 124, 12);
        put(octal(Math.floor(Date.now() / 1000), 12), 136, 12);
        header.fill(0x20, 148, 156);
        put(type, 156, 1);
        put('ustar\0' + '00', 257, 8);

        const checksum = header.reduce((sum, byte) => sum + byte, 0);
        put(octal(checksum, 7) + '\0 ', 148, 8);
        return header;
    }

    // Writes each entry's original tar files back unchanged, so GUIDs and import settings survive the round trip.
    function buildTar(entries) {
        const parts = [];
        let total = 1024;
        const add = part => {
            parts.push(part);
            total += part.length;
        };
        for (const entry of entries) {
            add(tarHeader(`${entry.guid}/`, 0, '5'));
            for (const [file, bytes] of Object.entries(entry.files)) {
                add(tarHeader(`${entry.guid}/${file}`, bytes.length, '0'));
                add(bytes);
                const padding = (512 - (bytes.length % 512)) % 512;
                if (padding) add(new Uint8Array(padding));
            }
        }
        parts.push(new Uint8Array(1024));
        return concat(parts, total);
    }

    return { extract, buildTar };
})();
