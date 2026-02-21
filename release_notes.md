# Release Notes: v1.0.0 (Thunderstorm at Sea Update)

## Overview
This major update completely transforms the project from a calm, vanilla HTML/JS ocean visualization into a robust, TypeScript-based "Thunderstorm at Sea" simulation. The architecture has been overhauled to support modularity, strict typing, and comprehensive unit testing.

## New Features
*   **Storm Atmosphere (`AtmosphereController`):** Replaced the sunny sky with a dark, moody environment featuring low ambient light and thick, immersive fog (`THREE.FogExp2`).
*   **Turbulent Ocean (`WaterController`):** Significantly increased the wave distortion scale, wave size, and animation speed to accurately simulate a violent, wind-driven sea.
*   **Dynamic Sea Spray (`MistParticleSystem`):** Introduced a brand new custom particle system. Thousands of semi-transparent mist particles now spawn near the water surface and blow horizontally to simulate gale-force winds whipping spray off the waves.

## Architectural Changes
*   **TypeScript Migration:** The codebase has been fully migrated to TypeScript, leveraging interfaces (e.g., `IOceanSimulation`, `IAtmosphereController`) for improved maintainability.
*   **Vite Toolchain:** Replaced the simple Python HTTP server workflow with Vite for fast Hot Module Replacement (HMR) and optimized production builds.
*   **Vitest Integration:** Introduced a full unit testing suite (`tests/*.test.ts`) powered by Vitest, ensuring the core controllers behave as expected without requiring a browser environment (using `jsdom`).
*   **Modular Design:** The monolithic `main.js` has been refactored into focused, single-responsibility classes (`OceanSimulation`, `AtmosphereController`, `WaterController`, `MistParticleSystem`).

## Upgrade Instructions
Developers pulling this release must run `npm install` to download the new build tools and dependencies. Start the development server using `npm run dev`.
