import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { IOceanSimulation } from './interfaces';
import { AtmosphereController } from './AtmosphereController';
import { WaterController } from './WaterController';
import { MistParticleSystem } from './MistParticleSystem';
import { LightningController } from './LightningController';

export class OceanSimulation implements IOceanSimulation {
    public scene: THREE.Scene;
    public camera: THREE.PerspectiveCamera;
    public renderer: THREE.WebGLRenderer;

    private controls!: OrbitControls;
    private atmosphere: AtmosphereController;
    private water: WaterController;
    private mist: MistParticleSystem;
    private lightning: LightningController;
    private clock: THREE.Clock;
    private isRunning = false;

    constructor() {
        this.scene = new THREE.Scene();
        
        this.camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 1, 20000);
        this.camera.position.set(30, 40, 100);

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 0.4; // Darker exposure for storm

        this.atmosphere = new AtmosphereController();
        this.water = new WaterController();
        this.mist = new MistParticleSystem();
        this.lightning = new LightningController();
        this.clock = new THREE.Clock();

        window.addEventListener('resize', this.onWindowResize.bind(this));
    }

    init(containerId: string): void {
        const container = document.getElementById(containerId);
        if (container) {
            container.appendChild(this.renderer.domElement);
        }

        // Setup Atmosphere
        this.atmosphere.setupStormEnvironment(this.scene);
        this.atmosphere.updateSunPosition(1, 180); // Low, stormy sun

        // Setup Water
        this.water.setupWater(this.scene, this.atmosphere.getSunVector());
        this.water.applyStormParameters();

        // Setup Mist
        this.mist.setupParticles(this.scene);
        
        // Setup Lightning (SVG)
        this.lightning.setupLightning(this.scene);
        this.lightning.loadSVG('assets/lightning.svg').catch(err => {
             console.warn('Failed to load lightning SVG', err);
        });

        // Setup Controls
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        // Prevent going underwater to avoid camera clipping inside big waves
        this.controls.maxPolarAngle = Math.PI * 0.45; 
        this.controls.minDistance = 40.0;
        this.controls.maxDistance = 600.0;
        this.controls.target.set(0, 10, 0);
        this.controls.update();
    }

    start(): void {
        this.isRunning = true;
        this.clock.start();
        this.renderer.setAnimationLoop(this.animate.bind(this));
    }

    stop(): void {
        this.isRunning = false;
        this.renderer.setAnimationLoop(null);
    }

    update(delta: number): void {
        if (!this.isRunning) return;

        // update the fast wave animation
        this.water.update(delta);
        
        // update mist blowing horizontally (high wind speed)
        this.mist.update(delta, 100.0);
        
        // update lightning flashes
        this.lightning.update(delta);

        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }

    private animate(): void {
        const delta = this.clock.getDelta();
        this.update(delta);
    }

    private onWindowResize(): void {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
}
