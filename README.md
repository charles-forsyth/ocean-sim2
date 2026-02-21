# Photorealistic Ocean Simulation: Thunderstorm at Sea (SVG Enhanced)

A browser-based photorealistic ocean simulation powered by [Three.js](https://threejs.org/).

This project simulates a dramatic thunderstorm at sea, featuring dark overcast skies, large wind-driven ocean waves, dynamic sea spray blowing off the wave crests, and flashing lightning generated from SVG assets.

## Features

- **Storm Atmosphere:** Dark, cloudy sky lighting with thick atmospheric fog to restrict visibility.
- **Turbulent Waves:** High-distortion water shader (`Water.js`) simulating the chaos and scale of a storm.
- **Dynamic Sea Spray:** A custom `MistParticleSystem` that generates and animates mist blowing horizontally across the ocean surface to mimic high winds.
- **SVG Lightning:** A `LightningController` that loads vector-based SVG assets using `SVGLoader` and dynamically animates them as flashing lightning strikes in the distance.
- **Robust Architecture:** Built with TypeScript, Vite, and fully unit-tested with Vitest.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm

## Installation & Setup

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Development Server:**
   ```bash
   npm run dev
   ```
   Navigate to the local URL provided by Vite (usually `http://localhost:8080` or `http://localhost:5173`).

## Building & Testing

- **Build for Production:**
  ```bash
  npm run build
  ```
  This will transpile the TypeScript and output the optimized bundle to the `dist/` directory.

- **Run Tests:**
  ```bash
  npm run test
  ```
  Executes the Vitest suite against the core simulation controllers.

## Legacy Start Script

If you just want to view a pre-built or vanilla HTML version without Node.js tooling, a legacy python server script is provided, though the Vite workflow is recommended for active development.
```bash
./start.sh
```
