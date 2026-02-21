# Design Document: Thunderstorm at Sea Simulation

## Architecture & Technology Stack

Based on the requirements to modify an existing browser-based Three.js application into a robust, testable simulation, the chosen technology stack is **Node.js with TypeScript**, utilizing modern frontend build tools.

*   **Language:** TypeScript (for strong typing, interfaces, and better maintainability of complex WebGL/Three.js code).
*   **Core Library:** Three.js (including `Water.js` and `Sky.js` from examples/jsm).
*   **Build Tool/Dev Server:** Vite (for fast HMR and optimized production bundling).
*   **Testing Framework:** Vitest (for fast, native ESM unit and integration testing of the simulation logic).
*   **Linting/Formatting:** ESLint and Prettier.

## System Components

The simulation will be refactored into modular, testable components:

1.  **`OceanSimulation` (Main Orchestrator):** Initializes the Three.js scene, camera, renderer, and coordinates the sub-systems. Handles the main animation loop (`requestAnimationFrame`).
2.  **`AtmosphereController`:** Responsible for configuring the `Sky` object, managing the sun's position and color, and setting up scene fog to match the "stormy overcast" requirement.
3.  **`WaterController`:** Wraps the `Water` object. Configures base color, wave distortion scale, and animation speed (time scale) to simulate turbulent, wind-driven waves.
4.  **`MistParticleSystem`:** A custom `THREE.Points` based particle system designed to spawn particles at wave crests and move them horizontally across the surface to simulate wind-blown spray.

## Interface Contracts

To facilitate parallel development and ensure strict adherence to the requirements, structural interfaces have been defined in `src/interfaces.ts`. The implementation must adhere to these contracts, allowing the testing (Sentinel) persona to write tests against concrete symbols immediately.

## Toolchain & Workflow

*   **Installation:** `npm install`
*   **Development Server:** `npm run dev` (starts Vite)
*   **Build:** `npm run build` (transpiles TS and bundles via Vite)
*   **Test:** `npm run test` (executes Vitest)
*   **Lint:** `npm run lint` (executes ESLint)

## CI/CD Pipeline (GitHub Actions)

The repository will utilize a standard Node.js CI workflow (`.github/workflows/ci.yml`) triggered on pull requests and pushes to the main branch.

```yaml
name: CI

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    - name: Use Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '20.x'
        cache: 'npm'
    - run: npm ci
    - run: npm run lint
    - run: npm run build
    - run: npm run test
```
