const translations = {
    en: {
        title: "Unity Package Extractor",
        description: "Extract textures models and more from .unitypackage files directly in your browser, yknow the deal.",
        dropZone: "Drag & drop a .unitypackage here",
        dropHint: "or click to choose one",
        viewOptions: "View options",
        downloadOptions: "Download options",
        categorizeByExtension: "Group by file type",
        showGallery: "Gallery view for images",
        checkerboardBg: "Transparency grid",
        includeMeta: "Include meta files in ZIP",
        maintainStructure: "Keep folders in ZIP",
        sortLabel: "Sort",
        sortPath: "Path",
        sortNameAsc: "Name (A-Z)",
        sortNameDesc: "Name (Z-A)",
        sortSizeDesc: "Size (largest)",
        sortSizeAsc: "Size (smallest)",
        downloadAll: "Download all (ZIP)",
        images: "Images",
        thumbnailSize: "Thumbnail size",
        selectAll: "Select all",
        deselectAll: "Deselect all",
        selectedCount: "{0} selected",
        clearSelection: "Clear selection",
        downloadSelected: "Download ZIP",
        exportPackage: "Export .unitypackage",
        downloadCategory: "Download .ZIP",
        downloadCategoryLabel: "Download all {0} files as .zip",
        download: "Download {0}",
        preview: "Preview",
        close: "Close",
        previewNote: "Textures matched by file name - Controls: Drag to orbit, scroll to zoom, and right-drag to pan",
        previewLoading: "Loading the 3D viewer…",
        previewError: "Couldn't preview this FBX due to an error: {0}",
        darkMode: "Toggle dark theme",
        fileCount: "{0} files",
        fileCountOne: "1 file",
        packageStats: "{0} files, {1} uncompressed",
        reading: "Reading {0}…",
        decompressing: "Decompressing {0}… {1}%",
        building: "Building {0}…",
        invalidFile: "Invalid file {0} - please choose a .unitypackage!",
        errorMessage: "Could not open {0}: {1}, the file may be damaged or isn't a Unity package",
        buildError: "Could not build {0}: {1}",
        emptyPackage: "This package only contains folders (or just plain nothing)! There are no files to show.",
        noExtension: "Files with no extension"
    },
    // they're kept as is cause typically only the western audience cries about aaAIii writing
    // also i dont know korean or japanese (enough) lol
    ja: {
        title: "開ける君",
        description: "ブラウザーで.unitypackageを開いて中身を確認し、必要なものだけを取り出せます。ファイルはアップロードされません。",
        dropZone: ".unitypackageをここにドロップ、またはクリックして選択",
        dropHint: "ファイルはこの端末内だけで読み込まれます。",
        viewOptions: "表示オプション",
        downloadOptions: "ダウンロードオプション",
        categorizeByExtension: "拡張子ごとに分ける",
        showGallery: "画像をギャラリー表示",
        checkerboardBg: "透過背景を表示",
        includeMeta: "ZIPに.metaを含める",
        maintainStructure: "ZIPでフォルダ構造を維持",
        sortLabel: "並び順",
        sortPath: "パス",
        sortNameAsc: "名前 (昇順)",
        sortNameDesc: "名前 (降順)",
        sortSizeDesc: "サイズ (大きい順)",
        sortSizeAsc: "サイズ (小さい順)",
        downloadAll: "一括ダウンロード (ZIP)",
        images: "画像",
        thumbnailSize: "サムネイルサイズ",
        selectAll: "すべて選択",
        deselectAll: "選択解除",
        selectedCount: "{0}個を選択中",
        clearSelection: "クリア",
        downloadSelected: "ZIP",
        exportPackage: ".unitypackageを書き出す",
        downloadCategory: "ZIP",
        downloadCategoryLabel: "{0}ファイルをすべてZIPでダウンロード",
        download: "{0}をダウンロード",
        preview: "プレビュー",
        close: "閉じる",
        previewNote: "ドラッグで回転、スクロールでズーム、右ドラッグで移動。テクスチャはこのパッケージ内のファイル名で照合します。",
        previewLoading: "3Dビューアーを読み込み中…",
        previewError: "このFBXはプレビューできません: {0}",
        darkMode: "ダークモード",
        fileCount: "{0}ファイル",
        packageStats: "{0}ファイル、展開後 {1}",
        reading: "{0}を読み込み中…",
        decompressing: "{0}を展開中… {1}%",
        building: "{0}を作成中…",
        invalidFile: "{0}は.unitypackageではありません。拡張子が.unitypackageのファイルを選んでください。",
        errorMessage: "{0}を開けませんでした: {1}。ファイルが壊れているか、Unityパッケージではない可能性があります。",
        buildError: "{0}を作成できませんでした: {1}",
        emptyPackage: "このパッケージにはフォルダしか含まれていません。表示するファイルはありません。",
        noExtension: "(拡張子なし)"
    },
    ko: {
        title: "UnityPackage Extractor",
        description: "브라우저에서 .unitypackage를 열어 내용을 확인하고 필요한 것만 꺼낼 수 있습니다. 파일은 업로드되지 않습니다.",
        dropZone: ".unitypackage를 여기에 드롭하거나 클릭해서 선택",
        dropHint: "파일은 이 기기 안에서만 읽힙니다.",
        viewOptions: "보기 옵션",
        downloadOptions: "다운로드 옵션",
        categorizeByExtension: "확장자별 분류",
        showGallery: "이미지를 갤러리로 보기",
        checkerboardBg: "투명 배경 표시",
        includeMeta: "ZIP에 .meta 포함",
        maintainStructure: "ZIP에서 폴더 구조 유지",
        sortLabel: "정렬",
        sortPath: "경로",
        sortNameAsc: "이름 (A-Z)",
        sortNameDesc: "이름 (Z-A)",
        sortSizeDesc: "크기 (큰순)",
        sortSizeAsc: "크기 (작은순)",
        downloadAll: "전체 다운로드 (ZIP)",
        images: "이미지",
        thumbnailSize: "썸네일 크기",
        selectAll: "모두 선택",
        deselectAll: "선택 해제",
        selectedCount: "{0}개 선택됨",
        clearSelection: "취소",
        downloadSelected: "ZIP",
        exportPackage: ".unitypackage로 내보내기",
        downloadCategory: "ZIP",
        downloadCategoryLabel: "{0} 파일 모두 ZIP으로 다운로드",
        download: "{0} 다운로드",
        preview: "미리보기",
        close: "닫기",
        previewNote: "드래그로 회전, 스크롤로 확대, 오른쪽 드래그로 이동. 텍스처는 이 패키지 안의 파일 이름으로 찾습니다.",
        previewLoading: "3D 뷰어를 불러오는 중…",
        previewError: "이 FBX는 미리 볼 수 없습니다: {0}",
        darkMode: "다크 모드",
        fileCount: "파일 {0}개",
        packageStats: "파일 {0}개, 압축 해제 시 {1}",
        reading: "{0} 읽는 중…",
        decompressing: "{0} 압축 해제 중… {1}%",
        building: "{0} 만드는 중…",
        invalidFile: "{0}은(는) .unitypackage가 아닙니다. 확장자가 .unitypackage인 파일을 선택하세요.",
        errorMessage: "{0}을(를) 열 수 없습니다: {1}. 파일이 손상되었거나 Unity 패키지가 아닐 수 있습니다.",
        buildError: "{0}을(를) 만들 수 없습니다: {1}",
        emptyPackage: "이 패키지에는 폴더만 있습니다. 표시할 파일이 없습니다.",
        noExtension: "(확장자 없음)"
    }
};

const browserLanguage = navigator.language.split('-')[0];
const language = browserLanguage in translations ? browserLanguage : 'en';
document.documentElement.lang = language;

function t(key, ...args) {
    if (args[0] === 1 && translations[language][`${key}One`]) key = `${key}One`;
    const text = translations[language][key] ?? translations.en[key];
    return args.reduce((result, arg, i) => result.replace(`{${i}}`, arg), text);
}

const IMAGE_MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', bmp: 'image/bmp', webp: 'image/webp' };

const collator = new Intl.Collator(undefined, { numeric: true });

const $ = id => document.getElementById(id);

function create(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}
const els = {
    dropZone: $('dropZone'),
    fileInput: $('fileInput'),
    status: $('status'),
    statusText: $('statusText'),
    progressBar: $('progressBar'),
    results: $('results'),
    packageName: $('packageName'),
    packageStats: $('packageStats'),
    categorize: $('categorizeByExtension'),
    showGallery: $('showGallery'),
    checkerboard: $('checkerboardBg'),
    includeMeta: $('includeMeta'),
    keepFolders: $('maintainStructure'),
    sortOrder: $('sortOrder'),
    downloadAll: $('downloadAllBtn'),
    galleryBlock: $('galleryBlock'),
    galleryCount: $('galleryCount'),
    gallery: $('gallery'),
    gallerySelectAll: $('gallerySelectAll'),
    thumbSize: $('thumbSize'),
    fileList: $('fileList'),
    selectionBar: $('selectionBar'),
    selectionCount: $('selectionCount'),
    clearSelection: $('clearSelectionBtn'),
    downloadSelected: $('downloadSelectedBtn'),
    exportPackage: $('exportPackageBtn'),
    themeToggle: $('themeToggle'),
    previewDialog: $('previewDialog'),
    previewTitle: $('previewTitle'),
    previewStage: $('previewStage'),
    previewClose: $('previewClose')
};

const state = {
    packageName: '',
    files: [],
    byGuid: new Map(),
    folderByPath: new Map(),
    byBasename: new Map(),
    selected: new Set(),
    groups: new Map(),
    nodes: new Map(),
    lastClicked: null,
    busy: false
};
const blobUrls = new Map();

// --- Helpers ---

const basename = path => path.slice(path.lastIndexOf('/') + 1);
const dirname = path => path.slice(0, path.lastIndexOf('/') + 1);

function extensionOf(path) {
    const name = basename(path);
    const dot = name.lastIndexOf('.');
    return dot > 0 ? name.slice(dot + 1).toLowerCase() : '';
}

const isImage = entry => extensionOf(entry.path) in IMAGE_MIME;

function formatSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    const units = ['KB', 'MB', 'GB'];
    let value = bytes / 1024;
    let unit = 0;
    while (value >= 1024 && unit < units.length - 1) {
        value /= 1024;
        unit++;
    }
    return `${value.toFixed(value < 10 ? 1 : 0)} ${units[unit]}`;
}

// Package paths are untrusted: drop "..", "." and empty segments so a ZIP can't write outside its folder.
const safePath = path => path.split(/[\\/]/).filter(part => part && part !== '.' && part !== '..').join('/');

function blobUrl(entry) {
    if (!blobUrls.has(entry.guid)) {
        const type = IMAGE_MIME[extensionOf(entry.path)] ?? 'application/octet-stream';
        blobUrls.set(entry.guid, URL.createObjectURL(new Blob([entry.asset], { type })));
    }
    return blobUrls.get(entry.guid);
}

function saveFile(bytes, filename) {
    const url = URL.createObjectURL(new Blob([bytes]));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
}

function showStatus(text, progress, isError = false) {
    els.status.hidden = false;
    els.status.classList.toggle('error', isError);
    els.statusText.textContent = text;
    els.progressBar.hidden = progress === undefined;
    if (progress === null) els.progressBar.removeAttribute('value');
    else if (progress !== undefined) els.progressBar.value = progress;
}

const hideStatus = () => { els.status.hidden = true; };

function setBusy(busy) {
    state.busy = busy;
    document.body.classList.toggle('busy', busy);
    for (const button of [els.downloadAll, els.downloadSelected, els.exportPackage]) button.disabled = busy;
}

// --- Language and theme ---

function applyLanguage() {
    document.querySelectorAll('[data-lang]').forEach(el => {
        el.textContent = t(el.dataset.lang);
    });
    els.themeToggle.textContent = t('darkMode');
}

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    els.themeToggle.setAttribute('aria-pressed', theme === 'dark');
}

els.themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', theme);
    applyTheme(theme);
});

// --- Opening a package ---

function extractInWorker(file, bytes) {
    return new Promise((resolve, reject) => {
        const worker = new Worker('worker.js');
        worker.onmessage = ({ data }) => {
            if (data.type === 'progress') {
                showStatus(t('decompressing', file.name, Math.round(data.fraction * 100)), data.fraction);
                return;
            }
            worker.terminate();
            if (data.type === 'done') resolve(data.entries);
            else reject(new Error(data.message));
        };
        // A worker that fails to start (file:// pages, blocked CDN) reports here, not through onmessage.
        worker.onerror = event => {
            event.preventDefault();
            worker.terminate();
            reject(Object.assign(new Error(event.message), { workerFailed: true }));
        };
        worker.postMessage(bytes, [bytes.buffer]);
    });
}

async function extract(file) {
    try {
        return await extractInWorker(file, new Uint8Array(await file.arrayBuffer()));
    } catch (error) {
        if (!error.workerFailed && !(error instanceof DOMException)) throw error;
        // Let the status paint before blocking; the first buffer was transferred, so read the file again.
        await new Promise(requestAnimationFrame);
        return UnityPackage.extract(new Uint8Array(await file.arrayBuffer())).entries;
    }
}

async function openPackage(file) {
    if (state.busy) return;
    if (!/\.unitypackage$/i.test(file.name)) {
        showStatus(t('invalidFile', file.name), undefined, true);
        return;
    }

    setBusy(true);
    showStatus(t('reading', file.name), null);
    try {
        const entries = await extract(file);
        loadEntries(file.name, entries);
        hideStatus();
    } catch (error) {
        console.error(error);
        showStatus(t('errorMessage', file.name, error.message), undefined, true);
    } finally {
        setBusy(false);
        els.fileInput.value = '';
    }
}

function loadEntries(name, entries) {
    blobUrls.forEach(url => URL.revokeObjectURL(url));
    blobUrls.clear();
    state.selected.clear();
    state.lastClicked = null;
    state.packageName = name.replace(/\.unitypackage$/i, '');
    state.files = entries.filter(entry => entry.asset);
    state.byGuid = new Map(state.files.map(entry => [entry.guid, entry]));
    state.folderByPath = new Map(entries.filter(entry => !entry.asset).map(entry => [entry.path, entry]));
    state.byBasename = new Map(state.files.map(entry => [basename(entry.path).toLowerCase(), entry]));

    const total = state.files.reduce((sum, entry) => sum + entry.asset.length, 0);
    els.packageName.textContent = name;
    els.packageStats.textContent = t('packageStats', state.files.length, formatSize(total));
    els.results.hidden = false;
    els.dropZone.classList.add('compact');
    render();
}

els.fileInput.addEventListener('change', () => {
    if (els.fileInput.files.length) openPackage(els.fileInput.files[0]);
});

let dragDepth = 0;
window.addEventListener('dragenter', event => {
    event.preventDefault();
    dragDepth++;
    els.dropZone.classList.add('dragging');
});
window.addEventListener('dragleave', () => {
    if (--dragDepth <= 0) els.dropZone.classList.remove('dragging');
});
window.addEventListener('dragover', event => event.preventDefault());
window.addEventListener('drop', event => {
    event.preventDefault();
    dragDepth = 0;
    els.dropZone.classList.remove('dragging');
    const file = event.dataTransfer.files[0];
    if (file) openPackage(file);
});

// --- Rendering ---

function sortedFiles() {
    const files = [...state.files];
    const byName = (a, b) => collator.compare(basename(a.path), basename(b.path));
    switch (els.sortOrder.value) {
        case 'name_asc': return files.sort(byName);
        case 'name_desc': return files.sort((a, b) => byName(b, a));
        case 'size_desc': return files.sort((a, b) => b.asset.length - a.asset.length);
        case 'size_asc': return files.sort((a, b) => a.asset.length - b.asset.length);
        default: return files;
    }
}

const thumbObserver = new IntersectionObserver(observed => {
    for (const { isIntersecting, target } of observed) {
        if (!isIntersecting) continue;
        target.src = blobUrl(state.byGuid.get(target.dataset.guid));
        thumbObserver.unobserve(target);
    }
}, { rootMargin: '400px' });

function track(guid, node) {
    if (!state.nodes.has(guid)) state.nodes.set(guid, []);
    state.nodes.get(guid).push(node);
}

function render() {
    thumbObserver.disconnect();
    state.nodes.clear();
    state.groups.clear();

    const files = sortedFiles();
    const images = els.showGallery.checked ? files.filter(isImage) : [];
    const others = els.showGallery.checked ? files.filter(entry => !isImage(entry)) : files;

    renderGallery(images);
    renderList(others);
    updateSelectionUI();
}

function renderGallery(images) {
    els.galleryBlock.hidden = images.length === 0;
    els.gallery.classList.toggle('checkerboard', els.checkerboard.checked);
    els.galleryCount.textContent = t('fileCount', images.length);
    state.groups.set('gallery', images.map(entry => entry.guid));

    const fragment = document.createDocumentFragment();
    for (const entry of images) {
        const cell = create('button', 'thumb');
        cell.type = 'button';
        cell.dataset.guid = entry.guid;
        cell.title = entry.path;

        const frame = create('span', 'thumb-frame');
        const img = document.createElement('img');
        img.alt = '';
        img.width = 256;
        img.height = 256;
        img.decoding = 'async';
        img.dataset.guid = entry.guid;
        img.draggable = false;
        frame.append(img);
        thumbObserver.observe(img);

        cell.append(frame, create('span', 'thumb-name', basename(entry.path)), create('span', 'thumb-size', formatSize(entry.asset.length)));
        track(entry.guid, cell);
        fragment.append(cell);
    }
    els.gallery.replaceChildren(fragment);
}

function renderList(files) {
    const fragment = document.createDocumentFragment();
    if (els.categorize.checked) {
        const byExtension = new Map();
        for (const entry of files) {
            const extension = extensionOf(entry.path);
            if (!byExtension.has(extension)) byExtension.set(extension, []);
            byExtension.get(extension).push(entry);
        }
        const extensions = [...byExtension.keys()].sort();
        for (const extension of extensions) fragment.append(renderGroup(extension, byExtension.get(extension)));
    } else if (files.length) {
        fragment.append(renderRows(files));
    }
    if (!state.files.length) {
        fragment.append(create('p', 'empty', t('emptyPackage')));
    }
    els.fileList.replaceChildren(fragment);
}

function renderGroup(extension, files) {
    const key = `ext:${extension}`;
    state.groups.set(key, files.map(entry => entry.guid));
    const label = extension ? `.${extension}` : t('noExtension');
    const total = files.reduce((sum, entry) => sum + entry.asset.length, 0);

    const group = create('section', 'group');
    const head = create('div', 'group-head');
    const title = create('h3');
    title.append(label, ' ', create('span', 'group-count', `${t('fileCount', files.length)}, ${formatSize(total)}`));

    const toggle = create('button', 'text-button');
    toggle.type = 'button';
    toggle.dataset.action = 'toggle-group';
    toggle.dataset.group = key;

    const zip = create('button', 'text-button', t('downloadCategory'));
    zip.type = 'button';
    zip.dataset.action = 'zip-group';
    zip.dataset.group = key;
    zip.setAttribute('aria-label', t('downloadCategoryLabel', label));

    head.append(title, toggle, zip);
    group.append(head, renderRows(files));
    return group;
}

function renderRows(files) {
    const list = create('ul', 'manifest');
    for (const entry of files) {
        const row = create('li', 'row');
        row.dataset.guid = entry.guid;

        const box = create('input');
        box.type = 'checkbox';
        box.dataset.guid = entry.guid;
        const path = create('span', 'path');
        path.append(create('span', 'dir', dirname(entry.path)), create('span', 'name', basename(entry.path)));
        const check = create('label', 'row-check');
        check.append(box, path);
        check.title = entry.path;

        const actions = create('span', 'row-actions');
        if (extensionOf(entry.path) === 'fbx') {
            const preview = create('button', 'text-button', t('preview'));
            preview.type = 'button';
            preview.dataset.action = 'preview';
            actions.append(preview);
        }
        const download = create('button', 'icon-button');
        download.type = 'button';
        download.dataset.action = 'download';
        download.setAttribute('aria-label', t('download', basename(entry.path)));
        download.innerHTML = '<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M8 2v8m-3.5-3.5L8 10l3.5-3.5M3 13h10" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
        actions.append(download);

        row.append(check, create('span', 'size', formatSize(entry.asset.length)), actions);
        track(entry.guid, box);
        list.append(row);
    }
    return list;
}

// --- Selection ---

function setSelected(guids, selected) {
    for (const guid of guids) {
        if (selected) state.selected.add(guid);
        else state.selected.delete(guid);
    }
    updateSelectionUI();
}

function updateSelectionUI() {
    const count = state.selected.size;
    els.selectionBar.hidden = count === 0;
    els.selectionCount.textContent = t('selectedCount', count);
    document.body.classList.toggle('has-selection', count > 0);

    for (const [guid, nodes] of state.nodes) {
        const selected = state.selected.has(guid);
        for (const node of nodes) {
            if (node.type === 'checkbox') node.checked = selected;
            else node.setAttribute('aria-pressed', selected);
        }
    }
    const groupLabel = key => state.groups.get(key)?.every(guid => state.selected.has(guid)) ? t('deselectAll') : t('selectAll');
    els.gallerySelectAll.textContent = groupLabel('gallery');
    els.fileList.querySelectorAll('[data-action="toggle-group"]').forEach(button => {
        button.textContent = groupLabel(button.dataset.group);
    });
}

function toggleGroup(key) {
    const guids = state.groups.get(key) ?? [];
    setSelected(guids, !guids.every(guid => state.selected.has(guid)));
}

// Shift-click selects everything between the last clicked item and this one, in on-screen order.
function selectRange(container, guid) {
    const order = [...container.querySelectorAll('[data-guid]:is(.thumb, input)')].map(node => node.dataset.guid);
    const from = order.indexOf(state.lastClicked);
    const to = order.indexOf(guid);
    if (from === -1 || to === -1) return false;
    setSelected(order.slice(Math.min(from, to), Math.max(from, to) + 1), true);
    return true;
}

els.fileList.addEventListener('click', event => {
    const box = event.target.closest('input[type="checkbox"]');
    if (box) {
        if (!(event.shiftKey && selectRange(els.fileList, box.dataset.guid))) setSelected([box.dataset.guid], box.checked);
        state.lastClicked = box.dataset.guid;
        return;
    }

    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const { action, group } = button.dataset;
    const entry = state.byGuid.get(button.closest('.row')?.dataset.guid);
    if (action === 'toggle-group') toggleGroup(group);
    if (action === 'zip-group') {
        const entries = state.groups.get(group).map(guid => state.byGuid.get(guid));
        downloadZip(entries, `${state.packageName}-${group.replace(/^ext:/, '') || 'files'}.zip`);
    }
    if (action === 'download') saveFile(entry.asset, basename(entry.path));
    if (action === 'preview') openFbxPreview(entry);
});

// Press and drag across thumbnails to paint a selection; touch and keyboard toggle through click instead.
let paint = null;
// Set when pointerdown already toggled a thumbnail, so the click that follows doesn't toggle it back.
let pointerHandled = false;

els.gallery.addEventListener('pointerdown', event => {
    const cell = event.target.closest('.thumb');
    pointerHandled = false;
    if (!cell || event.pointerType !== 'mouse' || event.button !== 0 || event.shiftKey) return;
    pointerHandled = true;
    paint = !state.selected.has(cell.dataset.guid);
    setSelected([cell.dataset.guid], paint);
    state.lastClicked = cell.dataset.guid;
});
els.gallery.addEventListener('pointerover', event => {
    const cell = event.target.closest('.thumb');
    if (paint === null || !cell) return;
    setSelected([cell.dataset.guid], paint);
    state.lastClicked = cell.dataset.guid;
});
window.addEventListener('pointerup', () => { paint = null; });

els.gallery.addEventListener('click', event => {
    const cell = event.target.closest('.thumb');
    if (!cell) return;
    const guid = cell.dataset.guid;
    if (!(event.shiftKey && selectRange(els.gallery, guid)) && !pointerHandled) {
        setSelected([guid], !state.selected.has(guid));
    }
    pointerHandled = false;
    state.lastClicked = guid;
});

els.gallerySelectAll.addEventListener('click', () => toggleGroup('gallery'));
els.clearSelection.addEventListener('click', () => setSelected([...state.selected], false));

// --- Downloads ---

function ancestorFolders(path) {
    const folders = [];
    for (let i = path.lastIndexOf('/'); i > 0; i = path.lastIndexOf('/', i - 1)) {
        const folder = state.folderByPath.get(path.slice(0, i));
        if (folder) folders.push(folder);
    }
    return folders;
}

const selectedEntries = () => state.files.filter(entry => state.selected.has(entry.guid));

async function runBuild(filename, build) {
    if (state.busy) return;
    setBusy(true);
    showStatus(t('building', filename), null);
    try {
        saveFile(await build(), filename);
        hideStatus();
    } catch (error) {
        console.error(error);
        showStatus(t('buildError', filename, error.message), undefined, true);
    } finally {
        setBusy(false);
    }
}

const promisify = fn => (data, options) => new Promise((resolve, reject) => {
    fn(data, options, (error, result) => error ? reject(error) : resolve(result));
});

function downloadZip(entries, filename) {
    const keepFolders = els.keepFolders.checked;
    const includeMeta = els.includeMeta.checked;
    const files = {};
    const add = (name, bytes) => {
        let unique = name;
        for (let n = 2; unique in files; n++) unique = name.replace(/(\.[^./]*)?$/, ` (${n})$1`);
        files[unique] = bytes;
        return unique;
    };

    for (const entry of entries) {
        const name = add(keepFolders ? safePath(entry.path) : basename(entry.path), entry.asset);
        if (includeMeta && entry.meta) files[`${name}.meta`] = entry.meta;
        if (includeMeta && keepFolders) {
            for (const folder of ancestorFolders(entry.path)) {
                if (folder.meta) files[`${safePath(folder.path)}.meta`] = folder.meta;
            }
        }
    }
    return runBuild(filename, () => promisify(fflate.zip)(files, { level: 6 }));
}

function exportPackage() {
    const entries = new Map();
    for (const entry of selectedEntries()) {
        entries.set(entry.guid, entry);
        for (const folder of ancestorFolders(entry.path)) entries.set(folder.guid, folder);
    }
    const filename = `${state.packageName}-selection.unitypackage`;
    return runBuild(filename, () => promisify(fflate.gzip)(UnityPackage.buildTar([...entries.values()]), { level: 6 }));
}

els.downloadAll.addEventListener('click', () => downloadZip(state.files, `${state.packageName}.zip`));
els.downloadSelected.addEventListener('click', () => downloadZip(selectedEntries(), `${state.packageName}-selection.zip`));
els.exportPackage.addEventListener('click', exportPackage);

// --- FBX preview ---

let viewer = null;
let previewToken = 0;

async function openFbxPreview(entry) {
    const token = ++previewToken;
    els.previewTitle.textContent = entry.path;
    els.previewStage.textContent = t('previewLoading');
    els.previewDialog.showModal();
    try {
        const { showFbx } = await import('./fbx-preview.js');
        if (token !== previewToken) return;
        els.previewStage.textContent = '';
        viewer = showFbx(els.previewStage, entry.asset, name => {
            const texture = state.byBasename.get(name);
            return texture ? blobUrl(texture) : null;
        });
    } catch (error) {
        console.error(error);
        if (token === previewToken) els.previewStage.textContent = t('previewError', error.message);
    }
}

els.previewClose.addEventListener('click', () => els.previewDialog.close());
els.previewDialog.addEventListener('close', () => {
    previewToken++;
    viewer?.dispose();
    viewer = null;
    els.previewStage.textContent = '';
});

// --- View options ---

[els.categorize, els.showGallery, els.sortOrder].forEach(control => control.addEventListener('change', render));
els.checkerboard.addEventListener('change', () => els.gallery.classList.toggle('checkerboard', els.checkerboard.checked));
els.thumbSize.addEventListener('input', () => els.gallery.style.setProperty('--thumb', `${els.thumbSize.value}px`));

applyLanguage();
applyTheme(document.documentElement.dataset.theme);
