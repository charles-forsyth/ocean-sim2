# Release Notes: v1.0.2 (SVG Lightning Update)

## Overview
This update enhances the thunderstorm simulation by introducing dynamically loaded vector assets. A new custom SVG representing a lightning bolt is now integrated into the scene, providing dramatic atmospheric flashes.

## New Features
*   **SVG Lightning Bolts (`LightningController`):** Introduced a new system to load and parse SVG files via Three.js's `SVGLoader`. The application now loads `assets/lightning.svg`, converts the vector paths into 3D geometry (`THREE.ShapeGeometry`), and animates its visibility and emissive light to simulate realistic lightning strikes.
*   **Dynamic Flashing Animation:** The lightning bolts appear at randomized intervals (2 to 8 seconds) and at randomized positions in the distant sky. During a strike, the intensity of an associated ambient light flickers to illuminate the storm clouds and waves.

## Architectural Changes
*   **SVGLoader Integration:** Added `SVGLoader` from `three/addons` to handle the parsing of SVG vector graphics into usable Three.js shapes.
*   **Interface Extension:** Expanded `src/interfaces.ts` with `ILightningController` to enforce the contract for SVG loading (`loadSVG`) and animation updates (`update`).
*   **Test Coverage:** Added `tests/lightning.test.ts` to ensure the structural integrity of the `LightningController` and its asynchronous loading capabilities.
