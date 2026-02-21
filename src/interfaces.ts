import type { Scene, PerspectiveCamera, WebGLRenderer, Vector3 } from 'three';

/**
 * Main orchestrator for the simulation.
 */
export interface IOceanSimulation {
    scene: Scene;
    camera: PerspectiveCamera;
    renderer: WebGLRenderer;
    
    /**
     * Initializes the simulation components.
     * @param containerId The ID of the HTML element to mount the renderer.
     */
    init(containerId: string): void;
    
    /**
     * Starts the animation loop.
     */
    start(): void;
    
    /**
     * Stops the animation loop.
     */
    stop(): void;

    /**
     * Advances the simulation by a given delta time.
     * @param delta Time elapsed since last frame.
     */
    update(delta: number): void;
}

/**
 * Controls the stormy sky, sun, and fog.
 */
export interface IAtmosphereController {
    /**
     * Sets up the stormy atmosphere (dark clouds, low light, fog).
     */
    setupStormEnvironment(scene: Scene): void;
    
    /**
     * Updates the sun position, which affects sky scattering and water reflections.
     */
    updateSunPosition(elevation: number, azimuth: number): void;
    
    /**
     * Returns the current sun directional vector.
     */
    getSunVector(): Vector3;
}

/**
 * Controls the turbulent ocean surface.
 */
export interface IWaterController {
    /**
     * Initializes the water surface and adds it to the scene.
     */
    setupWater(scene: Scene, sunVector: Vector3): void;
    
    /**
     * Applies storm parameters (high distortion, dark color, fast speed).
     */
    applyStormParameters(): void;
    
    /**
     * Updates the water shader time variable to animate waves.
     * @param delta Time elapsed since last frame.
     */
    update(delta: number): void;
}

/**
 * Simulates wind-blown ocean spray and mist.
 */
export interface IMistParticleSystem {
    /**
     * Initializes the particle system and adds it to the scene.
     */
    setupParticles(scene: Scene): void;
    
    /**
     * Updates particle positions to simulate wind blowing mist off wave crests.
     * @param delta Time elapsed since last frame.
     * @param windSpeed The speed at which particles move horizontally.
     */
    update(delta: number, windSpeed: number): void;
}
