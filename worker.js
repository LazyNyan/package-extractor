importScripts('https://cdn.jsdelivr.net/npm/fflate@0.8.2/umd/index.min.js', 'unitypackage.js');

self.onmessage = ({ data: bytes }) => {
    try {
        let lastReported = 0;
        const result = UnityPackage.extract(bytes, fraction => {
            if (fraction - lastReported < 0.01 && fraction < 1) return;
            lastReported = fraction;
            self.postMessage({ type: 'progress', fraction });
        });
        self.postMessage({ type: 'done', entries: result.entries }, [result.buffer]);
    } catch (error) {
        self.postMessage({ type: 'error', message: error.message });
    }
};
