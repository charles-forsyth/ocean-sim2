# Design Document: Thunderstorm at Sea Simulation (SVG Enhanced)

## Architecture & Technology Stack

The project remains a browser-based Three.js application, extending the existing **Node.js with TypeScript** stack.

*   **Language:** TypeScript.
*   **Core Library:** Three.js (including `Water.js`, `Sky.js`, and now `SVGLoader` from examples/jsm).
*   **Build Tool/Dev Server:** Vite.
*   **Testing Framework:** Vitest.
*   **Linting/Formatting:** ESLint and Prettier.

## System Components

The simulation extends the existing modular architecture:

1.  **`OceanSimulation` (Main Orchestrator):** Coordinates the sub-systems and the main animation loop.
2.  **`AtmosphereController`:** Configures the stormy sky, sun, and fog.
3.  **`WaterController`:** Configures the `Water` object for turbulent, wind-driven waves.
4.  **`MistParticleSystem`:** Simulates wind-blown ocean spray via `THREE.Points`.
5.  **`LightningController` (NEW):** Responsible for loading SVG assets (e.g., lightning bolts), creating `THREE.Sprite` or `THREE.Mesh` objects from them, and managing the flashing animation to simulate storm lightning.

## Interface Contracts

Structural interfaces are defined in `src/interfaces.ts`. The new `ILightningController` will ensure the SVG loading and rendering logic is testable and decoupled from the main simulation loop.

## Toolchain & Workflow

*   **Installation:** `npm install`
*   **Development Server:** `npm run dev`
*   **Build:** `npm run build`
*   **Test:** `npm run test`

## CI/CD Pipeline (GitHub Actions)

The repository utilizes the standard Node.js CI workflow (`.github/workflows/ci.yml`).

```yaml
name: CI

on:
  push:
    branches: [ master ]
  pull_request:
    branches: [ master ]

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
    - run: npm run build
    - run: npm run test
```
