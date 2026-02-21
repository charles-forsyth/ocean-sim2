import { describe, it, expect, beforeEach } from 'vitest';
import * as THREE from 'three';
import { MistParticleSystem } from '../src/MistParticleSystem';

describe('MistParticleSystem', () => {
    let scene: THREE.Scene;
    let mistSystem: MistParticleSystem;

    beforeEach(() => {
        scene = new THREE.Scene();
        mistSystem = new MistParticleSystem();
    });

    it('should setup particles in the scene', () => {
        mistSystem.setupParticles(scene);
        expect(scene.children.some(child => child.type === 'Points')).toBe(true);
    });

    it('should update particle positions based on wind', () => {
        mistSystem.setupParticles(scene);
        const particles = scene.children.find(c => c.type === 'Points') as THREE.Points;
        const positions = particles.geometry.attributes.position.array as Float32Array;
        
        const initialX = positions[0];
        
        mistSystem.update(0.016, 50.0);
        
        // Expected to have moved horizontally by wind
        expect(positions[0]).toBeGreaterThan(initialX);
    });
});
