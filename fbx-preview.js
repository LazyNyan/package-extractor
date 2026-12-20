import * as THREE from 'three';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { TGALoader } from 'three/addons/loaders/TGALoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Grey stand-in for textures missing from the package, so the model stays visible.
const MISSING_TEXTURE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"><rect width="1" height="1" fill="#c8c8c8"/></svg>')}`;

// textureUrl(basename) resolves textures from the package, so no texture name is ever requested from the network.
export function showFbx(container, bytes, textureUrl) {
    const manager = new THREE.LoadingManager();
    manager.setURLModifier(url => {
        if (url.startsWith('blob:') || url.startsWith('data:')) return url;
        return textureUrl(url.split(/[\\/]/).pop().toLowerCase()) ?? MISSING_TEXTURE;
    });
    manager.addHandler(/\.tga$/i, new TGALoader(manager));

    const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
    const model = new FBXLoader(manager).parse(buffer, '');

    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 2.5));
    const sun = new THREE.DirectionalLight(0xffffff, 2);
    sun.position.set(1, 2, 1.5);
    scene.add(sun);
    scene.add(model);

    const box = new THREE.Box3().setFromObject(model);
    const center = box.getCenter(new THREE.Vector3());
    const radius = Math.max(box.getSize(new THREE.Vector3()).length() / 2, 0.001);

    const camera = new THREE.PerspectiveCamera(40, 1, radius / 100, radius * 100);
    camera.position.copy(center).add(new THREE.Vector3(0, radius * 0.4, radius * 2.6));

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(center);
    controls.update();

    const render = () => renderer.render(scene, camera);
    controls.addEventListener('change', render);
    manager.onLoad = render;

    const resize = () => {
        const { clientWidth: width, clientHeight: height } = container;
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        render();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    return {
        dispose() {
            observer.disconnect();
            controls.dispose();
            model.traverse(node => {
                node.geometry?.dispose();
                [].concat(node.material ?? []).forEach(material => {
                    Object.values(material).forEach(value => value?.isTexture && value.dispose());
                    material.dispose();
                });
            });
            renderer.dispose();
            renderer.domElement.remove();
        }
    };
}
