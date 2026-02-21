import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { ILightningController } from './interfaces';

export class LightningController implements ILightningController {
    private scene!: THREE.Scene;
    private lightningGroup!: THREE.Group;
    private ambientLight!: THREE.AmbientLight;
    private isFlashing = false;
    private flashDuration = 0;
    private maxFlashDuration = 0.2; // seconds
    private nextFlashIn = 0;

    setupLightning(scene: THREE.Scene): void {
        this.scene = scene;
        this.lightningGroup = new THREE.Group();
        this.lightningGroup.name = 'LightningGroup';
        this.lightningGroup.visible = false;
        
        // Scale and position the group so it appears far away in the sky
        this.lightningGroup.scale.set(10, -10, 10); // SVGLoader Y is inverted
        this.lightningGroup.position.set(0, 50, -500);
        
        this.scene.add(this.lightningGroup);

        // Add a light that flashes with the lightning
        this.ambientLight = new THREE.AmbientLight(0xffffff, 0); // Start off
        this.scene.add(this.ambientLight);

        // Schedule the first flash
        this.scheduleNextFlash();
    }

    async loadSVG(url: string): Promise<void> {
        return new Promise((resolve, reject) => {
            const loader = new SVGLoader();
            loader.load(
                url,
                (data) => {
                    const paths = data.paths;
                    for (let i = 0; i < paths.length; i++) {
                        const path = paths[i];
                        const material = new THREE.MeshBasicMaterial({
                            color: path.color,
                            side: THREE.DoubleSide,
                            depthWrite: false,
                            transparent: true,
                            opacity: 1.0,
                            // Ensure the bright white is emissive so it looks like lightning
                        });
                        
                        const shapes = SVGLoader.createShapes(path);
                        for (let j = 0; j < shapes.length; j++) {
                            const shape = shapes[j];
                            const geometry = new THREE.ShapeGeometry(shape);
                            const mesh = new THREE.Mesh(geometry, material);
                            this.lightningGroup.add(mesh);
                        }
                    }
                    // Center the geometry
                    const box = new THREE.Box3().setFromObject(this.lightningGroup);
                    const center = box.getCenter(new THREE.Vector3());
                    this.lightningGroup.position.x -= center.x;
                    this.lightningGroup.position.y += center.y;
                    
                    resolve();
                },
                undefined,
                (error) => {
                    console.error('Error loading SVG:', error);
                    reject(error);
                }
            );
        });
    }

    update(delta: number): void {
        if (!this.lightningGroup) return;

        if (this.isFlashing) {
            this.flashDuration += delta;
            
            // Randomly flicker the intensity during the flash
            const intensity = Math.random() > 0.2 ? 5.0 : 0.0;
            this.ambientLight.intensity = intensity;
            this.lightningGroup.visible = intensity > 0;

            if (this.flashDuration >= this.maxFlashDuration) {
                // End flash
                this.isFlashing = false;
                this.ambientLight.intensity = 0;
                this.lightningGroup.visible = false;
                this.scheduleNextFlash();
            }
        } else {
            this.nextFlashIn -= delta;
            if (this.nextFlashIn <= 0) {
                // Start a new flash
                this.isFlashing = true;
                this.flashDuration = 0;
                
                // Randomize position in the sky
                this.lightningGroup.position.x = (Math.random() - 0.5) * 2000;
                this.lightningGroup.position.z = -300 - Math.random() * 700;
            }
        }
    }

    private scheduleNextFlash(): void {
        // Random interval between 2 and 8 seconds
        this.nextFlashIn = 2.0 + Math.random() * 6.0;
    }
}
