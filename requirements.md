# Requirements Document: Thunderstorm at Sea Simulation (SVG Enhanced)

## Mission Statement
Transform the ocean simulation into a dramatic "thunderstorm at sea" environment. This includes realistic storm clouds, turbulent wind-driven waves, and ocean mist blowing off the waves. Crucially, the simulation must now incorporate custom-generated SVG assets to enhance visual elements like lightning, UI icons, or cloud textures.

## User Stories
*   **As a user,** I want to feel the intensity of a storm through dark, moody lighting and heavy atmospheric effects.
*   **As a user,** I want to see visual cues for the storm, such as lightning flashes or stylized storm clouds, potentially driven by SVG assets.
*   **As a user,** I want to see the physical effects of high winds, such as large waves and mist spray.
*   **As a user,** I want a performant experience that remains stable despite the added complexity.

## Acceptance Criteria
1.  **Atmospheric Storm Environment:**
    *   Implement a dark, overcast sky using `Sky.js` or custom shaders.
    *   Integrate scene-wide fog (`THREE.FogExp2`) to simulate heavy rain and reduced visibility.
    *   Adjust sun lighting to be dim and cool-toned.

2.  **Turbulent Water Dynamics:**
    *   Configure the `Water` shader with high distortion and large wave sizes.
    *   Ensure wave animation speed reflects gale-force winds.

3.  **Mist & Particle Effects:**
    *   Maintain or improve the `MistParticleSystem` to simulate sea spray.
    *   Ensure particles are influenced by a wind vector.

4.  **SVG Asset Integration:**
    *   Create and integrate at least one SVG-based visual element (e.g., lightning bolt sprites, storm cloud overlays, or custom UI icons).
    *   SVGs must be loaded and rendered within the Three.js context (e.g., as textures or sprites).

5.  **Technical Performance & Stability:**
    *   The application must maintain a stable frame rate (>30 FPS) on modern browsers.
    *   All TypeScript interfaces must be respected.
    *   The "Local Gauntlet" (lint, build, test) must pass.

## Edge Cases
*   **SVG Scaling:** Ensure SVG textures remain crisp across different zoom levels or resolutions.
*   **Resource Leaks:** Properly dispose of SVG-based textures if the simulation is reset.
*   **Hardware Compatibility:** Verify that the particle system and SVG overlays don't crash mobile or lower-end GPU browsers.
