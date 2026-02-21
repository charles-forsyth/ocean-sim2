import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Water } from 'three/addons/objects/Water.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { GUI } from 'three/addons/libs/lil-gui.module.min.js';

let container;
let camera, scene, renderer;
let controls, water, sun, sky;

init();
animate();

function init() {
    container = document.getElementById( 'container' );

    // Renderer Setup
    renderer = new THREE.WebGLRenderer( { antialias: true } );
    renderer.setPixelRatio( window.devicePixelRatio );
    renderer.setSize( window.innerWidth, window.innerHeight );
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.5;
    container.appendChild( renderer.domElement );

    // Scene Setup
    scene = new THREE.Scene();

    // Camera Setup
    camera = new THREE.PerspectiveCamera( 55, window.innerWidth / window.innerHeight, 1, 20000 );
    camera.position.set( 30, 30, 100 );

    // Sun Lighting
    sun = new THREE.Vector3();

    // Water Setup
    const waterGeometry = new THREE.PlaneGeometry( 10000, 10000 );

    // Fetch the water normals texture for the realistic shader
    const textureLoader = new THREE.TextureLoader();
    const normalsTexture = textureLoader.load( 'https://unpkg.com/three@0.160.0/examples/textures/waternormals.jpg', function ( texture ) {
        texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    } );

    water = new Water(
        waterGeometry,
        {
            textureWidth: 512,
            textureHeight: 512,
            waterNormals: normalsTexture,
            sunDirection: new THREE.Vector3(),
            sunColor: 0xffffff,
            waterColor: 0x001e0f,
            distortionScale: 15.0,
            fog: scene.fog !== undefined
        }
    );

    // Rotate water to lay flat
    water.rotation.x = - Math.PI / 2;
    scene.add( water );

    // Skybox Setup
    sky = new Sky();
    sky.scale.setScalar( 10000 );
    scene.add( sky );

    const skyUniforms = sky.material.uniforms;
    skyUniforms[ 'turbidity' ].value = 10;
    skyUniforms[ 'rayleigh' ].value = 2;
    skyUniforms[ 'mieCoefficient' ].value = 0.005;
    skyUniforms[ 'mieDirectionalG' ].value = 0.8;

    // Default environmental parameters
    const parameters = {
        elevation: 2,
        azimuth: 180,
        timeScale: 1.5
    };

    const pmremGenerator = new THREE.PMREMGenerator( renderer );
    const sceneEnv = new THREE.Scene();
    let renderTarget;

    function updateSun() {
        const phi = THREE.MathUtils.degToRad( 90 - parameters.elevation );
        const theta = THREE.MathUtils.degToRad( parameters.azimuth );

        sun.setFromSphericalCoords( 1, phi, theta );

        sky.material.uniforms[ 'sunPosition' ].value.copy( sun );
        water.material.uniforms[ 'sunDirection' ].value.copy( sun ).normalize();

        if ( renderTarget !== undefined ) renderTarget.dispose();

        sceneEnv.add( sky );
        renderTarget = pmremGenerator.fromScene( sceneEnv );
        scene.add( sky );

        scene.environment = renderTarget.texture;
    }

    updateSun();

    // Controls Setup
    controls = new OrbitControls( camera, renderer.domElement );
    controls.maxPolarAngle = Math.PI * 0.495; // Prevent camera from going under the water
    controls.target.set( 0, 10, 0 );
    controls.minDistance = 40.0;
    controls.maxDistance = 500.0;
    controls.update();

    // GUI Controls Setup
    const gui = new GUI();

    const folderSky = gui.addFolder( 'Sky & Sun' );
    folderSky.add( parameters, 'elevation', 0, 90, 0.1 ).onChange( updateSun );
    folderSky.add( parameters, 'azimuth', - 180, 180, 0.1 ).onChange( updateSun );
    folderSky.open();

    const waterUniforms = water.material.uniforms;

    const folderWater = gui.addFolder( 'Ocean Waves' );
    folderWater.add( waterUniforms.distortionScale, 'value', 0, 30, 0.1 ).name( 'distortionScale' );
    folderWater.add( waterUniforms.size, 'value', 0.1, 10, 0.1 ).name( 'size' );
    folderWater.add( parameters, 'timeScale', 0.1, 5.0, 0.1 ).name( 'Wave Speed' );
    folderWater.open();

    // Attach parameters object globally to control time in render loop
    window.simParams = parameters;

    window.addEventListener( 'resize', onWindowResize );
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize( window.innerWidth, window.innerHeight );
}

function animate() {
    requestAnimationFrame( animate );
    render();
}

function render() {
    const delta = 1.0 / 60.0;
    const timeScale = window.simParams ? window.simParams.timeScale : 1.0;
    
    // Animate the water waves
    water.material.uniforms[ 'time' ].value += delta * timeScale;
    
    controls.update();
    renderer.render( scene, camera );
}
