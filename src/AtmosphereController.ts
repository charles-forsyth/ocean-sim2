import * as THREE from 'three';
import { IAtmosphereController } from './interfaces';

export class AtmosphereController implements IAtmosphereController {
    private sun: THREE.Vector3;

    constructor() {
        this.sun = new THREE.Vector3();
    }

    setupStormEnvironment(scene: THREE.Scene): void {
        // Dark, overcast sky
        scene.background = new THREE.Color(0x1a1a24);
        
        // Add thick fog
        scene.fog = new THREE.FogExp2(0x1a1a24, 0.002);
    }

    updateSunPosition(elevation: number, azimuth: number): void {
        const phi = THREE.MathUtils.degToRad(90 - elevation);
        const theta = THREE.MathUtils.degToRad(azimuth);
        this.sun.setFromSphericalCoords(1, phi, theta);
    }

    getSunVector(): THREE.Vector3 {
        return this.sun;
    }
}
