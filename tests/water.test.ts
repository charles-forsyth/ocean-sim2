import { describe, it, expect, beforeEach } from 'vitest';
import * as THREE from 'three';
import { WaterController } from '../src/WaterController';
import { Water } from 'three/addons/objects/Water.js';

describe('WaterController', () => {
    let scene: THREE.Scene;
    let waterController: WaterController;
    let sunVector: THREE.Vector3;

    beforeEach(() => {
        scene = new THREE.Scene();
        sunVector = new THREE.Vector3(0, 1, 0);
        waterController = new WaterController();
    });

    it('should setup water in the scene', () => {
        waterController.setupWater(scene, sunVector);
        expect(scene.children.some(child => child.type === 'Mesh')).toBe(true);
    });

    it('should apply high distortion for storm parameters', () => {
        waterController.setupWater(scene, sunVector);
        waterController.applyStormParameters();
        // Get the mesh we added
        const waterObj = scene.children.find(c => c.type === 'Mesh') as Water;
        expect(waterObj.material.uniforms['distortionScale'].value).toBe(25.0);
    });

    it('should update animation time', () => {
        waterController.setupWater(scene, sunVector);
        const waterObj = scene.children.find(c => c.type === 'Mesh') as Water;
        const initialTime = waterObj.material.uniforms['time'].value;
        
        waterController.update(0.016);
        expect(waterObj.material.uniforms['time'].value).toBeGreaterThan(initialTime);
    });
});
