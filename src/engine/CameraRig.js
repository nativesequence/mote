import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/**
 * Curated turnaround & hero camera views matching docs/reference/MOTE_M2_SHEET.png
 */
export const CAMERA_PRESETS = {
  hero: {
    id: 'hero',
    label: 'Hero 3/4',
    position: new THREE.Vector3(-0.72, 1.18, 4.15),
    target: new THREE.Vector3(0.02, 0.94, 0.0),
  },
  front: {
    id: 'front',
    label: 'Front',
    position: new THREE.Vector3(0.0, 1.08, 4.25),
    target: new THREE.Vector3(0.0, 0.92, 0.0),
  },
  side: {
    id: 'side',
    label: 'Side',
    position: new THREE.Vector3(4.15, 1.08, 0.35),
    target: new THREE.Vector3(-0.08, 0.92, 0.0),
  },
  back: {
    id: 'back',
    label: 'Back',
    position: new THREE.Vector3(-0.35, 1.14, -4.18),
    target: new THREE.Vector3(0.0, 0.92, 0.0),
  },
  closeup: {
    id: 'closeup',
    label: 'Face',
    position: new THREE.Vector3(-0.32, 1.38, 2.18),
    target: new THREE.Vector3(0.02, 1.24, 0.08),
  },
};

export class CameraRig {
  constructor(camera, domElement) {
    this.camera = camera;
    this.controls = new OrbitControls(camera, domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.enablePan = false;
    this.controls.minDistance = 1.45;
    this.controls.maxDistance = 6.8;
    this.controls.minPolarAngle = 0.25;
    this.controls.maxPolarAngle = Math.PI * 0.54;
    this.controls.rotateSpeed = 0.72;
    this.controls.zoomSpeed = 0.82;

    this.transitioning = false;
    this.goalPos = CAMERA_PRESETS.hero.position.clone();
    this.goalTarget = CAMERA_PRESETS.hero.target.clone();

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
