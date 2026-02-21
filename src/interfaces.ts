import type { Scene, PerspectiveCamera, WebGLRenderer, Vector3 } from 'three';

export interface IOceanSimulation {
    scene: Scene;
    camera: PerspectiveCamera;
    renderer: WebGLRenderer;
    init(containerId: string): void;
    start(): void;
    stop(): void;
    update(delta: number): void;
}

export interface IAtmosphereController {
    setupStormEnvironment(scene: Scene): void;
    updateSunPosition(elevation: number, azimuth: number): void;
    getSunVector(): Vector3;
}

export interface IWaterController {
    setupWater(scene: Scene, sunVector: Vector3): void;
    applyStormParameters(): void;
    update(delta: number): void;
}

export interface IMistParticleSystem {
    setupParticles(scene: Scene): void;
    update(delta: number, windSpeed: number): void;
}

/**
 * Manages the loading, instantiation, and animation of SVG-based lightning effects.
 */
export interface ILightningController {
    /**
     * Initializes the controller and adds necessary objects to the scene.
     */
    setupLightning(scene: Scene): void;
    
    /**
     * Loads an SVG asset to be used as a lightning texture or geometry.
     * @param url The path or data URI to the SVG file.
     * @returns A Promise that resolves when the SVG is fully loaded and processed.
     */
    loadSVG(url: string): Promise<void>;
    
    /**
     * Updates the lightning animation (e.g., flashing intensity, visibility).
     * @param delta Time elapsed since the last frame.
     */
    update(delta: number): void;
}
