# Requirements Document: Thunderstorm at Sea Simulation

## Mission Statement
Convert the existing photorealistic ocean simulation into a dynamic "thunderstorm at sea" environment. The scene must feature storm clouds, significant wind-driven waves, and visible ocean mist/spray blowing off the wave crests. The simulation must be robust and undergo continuous testing until the effect is convincingly achieved.

## User Stories
*   **As a user,** I want to see a dark, stormy sky instead of a clear day, so that the atmosphere feels like a thunderstorm.
*   **As a user,** I want to see large, turbulent, wind-driven waves that convey the power of a storm at sea.
*   **As a user,** I want to see mist or sea spray blowing off the tops of the waves, simulating high wind conditions.
*   **As a user,** I want the simulation to run smoothly in the browser without significant performance degradation.

## Acceptance Criteria
1.  **Atmosphere & Lighting (Storm Clouds):**
    *   The sky simulation must be modified to represent a dark, overcast, stormy environment.
    *   Sunlight intensity and color must be adjusted to match a stormy setting (reduced brightness, cooler/greyer tones).
    *   Fog or atmospheric haze should be present to reduce visibility and enhance the storm aesthetic.

2.  **Water Dynamics (Wind Waves):**
    *   The ocean surface must exhibit high distortion and large wave heights consistent with a severe storm.
    *   The wave animation speed must be increased to simulate strong winds.
    *   The base water color should be darker to reflect the stormy sky.

3.  **Particle System (Ocean Mist):**
    *   A particle system must be implemented to simulate sea spray or mist.
    *   The mist particles must be generated dynamically near the wave crests or across the surface.
    *   The particles must move horizontally to simulate being blown by strong winds.
    *   The mist effect must blend naturally with the ocean and sky.

4.  **Testing & Stability:**
    *   The simulation must render without WebGL errors.
    *   The implementation must be iteratively tested and refined until the visual result is convincing and stable.

## Edge Cases
*   **Performance on Low-End Devices:** The addition of particle systems (mist) could impact frame rates. The mist implementation should be optimized (e.g., limiting particle count, using efficient materials) to maintain a reasonable frame rate.
*   **Camera Clipping:** With very large waves, the camera might clip through the water surface. The camera constraints must be updated to prevent the viewer from going underwater if the wave height increases significantly.
