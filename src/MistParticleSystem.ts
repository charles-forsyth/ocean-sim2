import * as THREE from 'three';
import { IMistParticleSystem } from './interfaces';

export class MistParticleSystem implements IMistParticleSystem {
    private particles!: THREE.Points;
    private particleCount = 10000;
    private positions!: Float32Array;

    setupParticles(scene: THREE.Scene): void {
        const geometry = new THREE.BufferGeometry();
        this.positions = new Float32Array(this.particleCount * 3);

        for (let i = 0; i < this.particleCount; i++) {
            this.positions[i * 3] = (Math.random() - 0.5) * 1000;     // x
            this.positions[i * 3 + 1] = Math.random() * 20;           // y (height near the surface)
            this.positions[i * 3 + 2] = (Math.random() - 0.5) * 1000; // z
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));

        const material = new THREE.PointsMaterial({
            color: 0xcccccc,
            size: 2,
            transparent: true,
            opacity: 0.3,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        this.particles = new THREE.Points(geometry, material);
        scene.add(this.particles);
    }

    update(delta: number, windSpeed: number): void {
        if (!this.particles) return;

        const positions = this.particles.geometry.attributes.position.array as Float32Array;

        for (let i = 0; i < this.particleCount; i++) {
            // Move particles horizontally (wind direction)
            positions[i * 3] += windSpeed * delta;
            
            // Move up slightly then reset
            positions[i * 3 + 1] += (Math.random() * 5 * delta); 
            
            // Reset particle if it blows too far or goes too high
            if (positions[i * 3] > 500) {
                positions[i * 3] = -500;
                positions[i * 3 + 1] = Math.random() * 5; // reset near surface
            }
        }
        this.particles.geometry.attributes.position.needsUpdate = true;
    }
}
