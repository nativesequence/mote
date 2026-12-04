import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export const CAMERA_PRESETS = {
  hero: {
    id: 'hero',
    label: 'Portrait',
    position: new THREE.Vector3(-0.08, 1.32, 5.15),
    target: new THREE.Vector3(-0.04, 1.18, 0.0),
  },
  cosmos: {
    id: 'cosmos',
    label: 'Galaxy',
    position: new THREE.Vector3(-0.92, 2.02, 2.38),
    target: new THREE.Vector3(-0.14, 1.78, 0.08),
  },
  orrery: {
    id: 'orrery',
    label: 'Core',
    position: new THREE.Vector3(0.28, 0.96, 2.08),
    target: new THREE.Vector3(0.02, 0.86, 0.16),
  },
  cloak: {
    id: 'cloak',
    label: 'Cloak',
    position: new THREE.Vector3(-2.85, 1.66, -2.55),
    target: new THREE.Vector3(-0.06, 1.18, 0.0),
  },
};

export class CameraRig {
  constructor(camera, domElement) {
    this.camera = camera;
    this.controls = new OrbitControls(camera, domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.enablePan = false;
    this.controls.minDistance = 1.65;
    this.controls.maxDistance = 7.2;
    this.controls.minPolarAngle = 0.28;
    this.controls.maxPolarAngle = Math.PI * 0.54;
    this.controls.rotateSpeed = 0.72;
    this.controls.zoomSpeed = 0.82;

    this.transitioning = false;
    this.goalPos = CAMERA_PRESETS.hero.position.clone();
    this.goalTarget = CAMERA_PRESETS.hero.target.clone();

    // Cancel camera preset flight if visitor manually drags or zooms
    this.controls.addEventListener('start', () => {
      this.transitioning = false;
    });

    this.snapToPreset('hero');
  }

  snapToPreset(presetId) {
    const preset = CAMERA_PRESETS[presetId] || CAMERA_PRESETS.hero;
    this.camera.position.copy(preset.position);
    this.controls.target.copy(preset.target);
    this.goalPos.copy(preset.position);
    this.goalTarget.copy(preset.target);
    this.transitioning = false;
    this.controls.update();
  }

  flyToPreset(presetId) {
    const preset = CAMERA_PRESETS[presetId] || CAMERA_PRESETS.hero;
    this.goalPos.copy(preset.position);
    this.goalTarget.copy(preset.target);
    this.transitioning = true;
  }

  update(dt) {
    if (this.transitioning) {
      const alpha = 1.0 - Math.exp(-dt * 5.2);
      this.camera.position.lerp(this.goalPos, alpha);
      this.controls.target.lerp(this.goalTarget, alpha);
      if (
        this.camera.position.distanceTo(this.goalPos) < 0.01 &&
        this.controls.target.distanceTo(this.goalTarget) < 0.01
      ) {
        this.transitioning = false;
      }
    }
    this.controls.update();
  }
}
