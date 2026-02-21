# Photorealistic Ocean Simulation

A browser-based photorealistic ocean simulation powered by [Three.js](https://threejs.org/).

## Features

- Dynamic, wave-based water shader (`Water.js`) with realistic sun reflection, refraction, and surface distortion.
- Realistic sky lighting model (`Sky.js`) reacting accurately to atmospheric scattering parameters.
- User interface (GUI) to tweak sun position, wave speed, and distortion in real-time.

## How to Run

Because of browser CORS requirements when loading local modules and textures, the files need to be served via a web server. 

### Quick Start

Run the included `start.sh` script to launch a Python HTTP server:
```bash
./start.sh
```

Navigate to `http://localhost:8080` in your web browser.

### Alternative
If you have Node.js installed, you can also use `npx http-server` or `npx serve`.
