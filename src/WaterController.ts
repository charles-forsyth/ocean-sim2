import * as THREE from 'three';
import { Water } from 'three/addons/objects/Water.js';
import { IWaterController } from './interfaces';

export class WaterController implements IWaterController {
    private water!: Water;

    setupWater(scene: THREE.Scene, sunVector: THREE.Vector3): void {
        const waterGeometry = new THREE.PlaneGeometry(10000, 10000);

        const textureLoader = new THREE.TextureLoader();
        const normalsTexture = textureLoader.load('https://unpkg.com/three@0.160.0/examples/textures/waternormals.jpg', function (texture) {
            texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
        });

        this.water = new Water(
            waterGeometry,
            {
                textureWidth: 512,
                textureHeight: 512,
                waterNormals: normalsTexture,
                sunDirection: sunVector,
                sunColor: 0x888888, // dimmer sun reflection for storm
                waterColor: 0x001111, // darker water base color
                distortionScale: 15.0, // High distortion
                fog: scene.fog !== undefined
            }
        );

        this.water.rotation.x = -Math.PI / 2;
        scene.add(this.water);
    }

    applyStormParameters(): void {
        if (this.water) {
            this.water.material.uniforms['distortionScale'].value = 25.0; // Even higher distortion
            this.water.material.uniforms['size'].value = 2.0; // larger wave forms
        }
    }

    update(delta: number): void {
        if (this.water) {
            // fast wave speed for storm winds
            this.water.material.uniforms['time'].value += delta * 2.0;
        }
    }
}
