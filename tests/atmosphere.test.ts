import { describe, it, expect, beforeEach } from 'vitest';
import * as THREE from 'three';
import { AtmosphereController } from '../src/AtmosphereController';

describe('AtmosphereController', () => {
    let scene: THREE.Scene;
    let atmosphereController: AtmosphereController;

    beforeEach(() => {
        scene = new THREE.Scene();
        atmosphereController = new AtmosphereController();
    });

    it('should set up a stormy environment in the scene', () => {
        atmosphereController.setupStormEnvironment(scene);
        expect(scene.background).toBeInstanceOf(THREE.Color);
        // We know we set the color to 0x1a1a24
        expect((scene.background as THREE.Color).getHex()).toBe(0x1a1a24);
        
        expect(scene.fog).toBeInstanceOf(THREE.FogExp2);
        expect((scene.fog as THREE.FogExp2).density).toBe(0.002);
    });

    it('should update sun position correctly', () => {
        atmosphereController.updateSunPosition(10, 180);
        const vector = atmosphereController.getSunVector();
        // Since it's updated, it shouldn't be the default (0,0,0)
        expect(vector.y).toBeGreaterThan(0);
    });
});
