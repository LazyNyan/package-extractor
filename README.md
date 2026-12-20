#  Package Extractor

## How to Use

This tool allows you to easily inspect the contents of Unity packages directly in your browser.
My fork adds a dark theme, fixes to gallery/filesize view, and previewing `.fbx` models without opening Blender or whatever 3d program. Thats not intended to replace your 3d software its just to get a quick look.

1. Open this tool's webpage in your browser.
2. Drag and drop a Unity package file (.unitypackage) into the browser.
3. Select what you need then export as unitypackage to get a smaller package with the original GUIDs and `.meta` files, ready to import into Unity. You can also still download a ZIP file like the original repo (optionally with `.meta` files and folder structure)

The extractor uses a Web Worker but falls back to extracting on the main thread if web workers are unavailable.

## Reference
This project was inspired by and references the following library:

- [unity-package-extract](https://github.com/bengreenier-archive/unity-package-extract) by bengreenier

Worker-based extraction and memory handling idea from this fork of the original repo [Rafaellaerin/package-extractor/tree/improvement/performance-stability](https://github.com/Rafaellaerin/package-extractor/tree/improvement/performance-stability).
