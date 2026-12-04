import * as THREE from 'three';
import { createInnerUniverseMaterial } from './shaders/innerUniverse.js';
import { createIridescentGlassMaterial } from './shaders/iridescentGlass.js';
import { createEyeGlowMaterial } from './shaders/eyeGlow.js';
import { buildBodyParts, buildInnerHeadGeometry } from './geometry/BodyBuilder.js';
import {
  buildHoodGeometry,
  buildCloakGeometry,
  buildShoulderVeilGeometry,
  createDualPassGlass,
} from './geometry/CloakBuilder.js';
import { buildFacePatchGeometry } from './geometry/FaceBuilder.js';
import {
  buildHoodSpiralGalaxy,
  buildHaloOrbitSystem,
  buildBellyOrreryCore,
  buildAmbientMotes,
} from './geometry/CosmosBuilder.js';
import { BehaviorEngine } from './BehaviorEngine.js';

/**
 * MoteOrganism — Complete living 3D assembly of Project MOTE (MOTE B: The Living Universe)
 * sculpted and optically layered to faithfully match docs/reference/MOTE.png ("A 2").
 */
export class MoteOrganism {
  constructor() {
    this.root = new THREE.Group();
    this.root.name = 'MoteOrganism';

    this.behavior = new BehaviorEngine();
    this.hitTargets = [];

    this._coreWorldPos = new THREE.Vector3(0.05, 0.82, 0.28);
    this._setupMaterials();
    this._assembleHierarchy();
  }

  _setupMaterials() {
    this.innerHeadMat = createInnerUniverseMaterial({ isHead: true, starDensity: 1.28 });
    this.innerBodyMat = createInnerUniverseMaterial({ isHead: false, starDensity: 1.24 });

    // Ultra-clear blown-glass torso & plump thigh outer Fresnel skin (never muddies the dark cosmic core!)
    this.shellGlassBackMat = createIridescentGlassMaterial({
      side: THREE.BackSide,
      isBackPass: true,
      baseOpacity: 0.012,
      rimBoost: 0.86,
      iridescence: 0.90,
      waveAmp: 0.003,
      breeze: 0.002,
      specScale: 0.22,
    });
    this.shellGlassFrontMat = createIridescentGlassMaterial({
      side: THREE.FrontSide,
      isBackPass: false,
      baseOpacity: 0.014,
      rimBoost: 1.05,
      iridescence: 0.92,
      waveAmp: 0.003,
      breeze: 0.002,
      specScale: 0.22,
    });

    // Liquid blown-glass fairy hood (rich rose-quartz / champagne / cyan edge caustics, crystal clear center!)
    this.hoodGlassBackMat = createIridescentGlassMaterial({
      side: THREE.BackSide,
      isBackPass: true,
      baseOpacity: 0.048,
      rimBoost: 1.08,
      iridescence: 0.96,
      waveAmp: 0.007,
      breeze: 0.006,
    });
    this.hoodGlassFrontMat = createIridescentGlassMaterial({
      side: THREE.FrontSide,
      isBackPass: false,
      baseOpacity: 0.044,
      rimBoost: 1.28,
      iridescence: 0.98,
      waveAmp: 0.007,
      breeze: 0.006,
    });

    // Voluminous 10-lobe fluted organza cloak, S-wing shawl & glowing bell sleeves
    this.cloakGlassBackMat = createIridescentGlassMaterial({
      side: THREE.BackSide,
      isBackPass: true,
      baseOpacity: 0.105,
      rimBoost: 1.06,
      iridescence: 0.96,
      waveAmp: 0.020,
      waveSpeed: 1.10,
      breeze: 0.018,
    });
    this.cloakGlassFrontMat = createIridescentGlassMaterial({
      side: THREE.FrontSide,
      isBackPass: false,
      baseOpacity: 0.098,
      rimBoost: 1.24,
      iridescence: 0.98,
      waveAmp: 0.020,
      waveSpeed: 1.10,
      breeze: 0.018,
    });

    this.glassMaterials = [
      this.shellGlassBackMat,
      this.shellGlassFrontMat,
      this.hoodGlassBackMat,
      this.hoodGlassFrontMat,
      this.cloakGlassBackMat,
      this.cloakGlassFrontMat,
    ];

    this.eyeGlowMat = createEyeGlowMaterial();
  }

  _assembleHierarchy() {
    this.rig = new THREE.Group();
    this.root.add(this.rig);

    // 1. Sculpted Cosmic Crystal Body, Plump Thighs, Glowing Bell Sleeves, Hands & Feet
    this.body = buildBodyParts({
      innerBodyMat: this.innerBodyMat,
      glassShellFrontMat: this.shellGlassFrontMat,
      glassShellBackMat: this.shellGlassBackMat,
      cloakFrontMat: this.cloakGlassFrontMat,
      cloakBackMat: this.cloakGlassBackMat,
    });
    this.rig.add(this.body.root);
    this.hitTargets.push(this.body.torsoMesh);

    // 2. Belly Solar Core & Intersecting Golden Orrery Rings (unobstructed in front crystal belly chamber!)
    this.bellyOrrery = buildBellyOrreryCore();
    this.bellyOrrery.group.position.set(0.05, 0.82, 0.285);
    this.bellyOrrery.group.rotation.y = 0.18;
    this.rig.add(this.bellyOrrery.group);

    // 3. Voluminous 10-Lobe Scalloped Organza Cloak & S-Wing Shoulder Veil
    const cloakGeo = buildCloakGeometry();
    this.cloak = createDualPassGlass(cloakGeo, {
      backMaterial: this.cloakGlassBackMat,
      frontMaterial: this.cloakGlassFrontMat,
      backOrder: 1,
      frontOrder: 16,
    });
    this.rig.add(this.cloak.group);

    const veilGeo = buildShoulderVeilGeometry();
    this.shoulderVeil = createDualPassGlass(veilGeo, {
      backMaterial: this.cloakGlassBackMat,
      frontMaterial: this.cloakGlassFrontMat,
      backOrder: 2,
      frontOrder: 15,
    });
    this.rig.add(this.shoulderVeil.group);

    // 4. Head Pivot at delicate short neck (y = 1.32)
    this.headPivot = new THREE.Group();
    this.headPivot.position.set(0.0, 1.32, 0.02);
    this.rig.add(this.headPivot);

    // 4a. Inner Cosmic Crystal Head
    const innerHeadGeo = buildInnerHeadGeometry();
    this.innerHeadMesh = new THREE.Mesh(innerHeadGeo, this.innerHeadMat);
    this.innerHeadMesh.position.set(0.05, 0.34, 0.04);
    this.innerHeadMesh.renderOrder = 5;
    this.headPivot.add(this.innerHeadMesh);
    this.hitTargets.push(this.innerHeadMesh);

    // 4b. Expressive SDF Glowing Crescent Eyes & Cat-Smile hugged onto the curved cosmic face
    const facePatchGeo = buildFacePatchGeometry();
    this.faceMesh = new THREE.Mesh(facePatchGeo, this.eyeGlowMat);
    this.faceMesh.position.copy(this.innerHeadMesh.position);
    this.faceMesh.renderOrder = 12;
    this.headPivot.add(this.faceMesh);

    // 4c. Hood Spiral Galaxy tucked steeply inside the wide left hood pocket (exact MOTE.png angled oval!)
    this.hoodGalaxy = buildHoodSpiralGalaxy();
    this.hoodGalaxy.group.position.set(-0.30, 0.50, 0.24);
    this.hoodGalaxy.group.rotation.set(-0.46, -0.62, 0.40);
    this.hoodGalaxy.group.scale.set(0.98, 0.66, 1.0);
    this.headPivot.add(this.hoodGalaxy.group);

    // 4d. Iconic Seamless Fairy-Cowl Translucent Glass Hood
    const hoodGeo = buildHoodGeometry();
    this.hood = createDualPassGlass(hoodGeo, {
      backMaterial: this.hoodGlassBackMat,
      frontMaterial: this.hoodGlassFrontMat,
      backOrder: 3,
      frontOrder: 18,
    });
    this.headPivot.add(this.hood.group);
    this.hitTargets.push(this.hood.frontMesh);

    // 4e. Halo Orbital Ring System curving gracefully BEHIND & AROUND the snug glass hood crown
    this.haloOrbit = buildHaloOrbitSystem();
    this.haloOrbit.group.position.set(-0.04, 0.68, -0.14);
    this.haloOrbit.group.rotation.set(0.28, 0.14, 0.34);
    this.headPivot.add(this.haloOrbit.group);

    // 5. Ambient Starlight Motes & Joy Burst Particles
    this.motes = buildAmbientMotes();
    this.root.add(this.motes.ambientPoints, this.motes.burstPoints);
  }

  setBackdropDarkness(darkAmount) {
    for (const mat of this.glassMaterials) {
      mat.uniforms.uDarkMode.value = darkAmount;
    }
    if (this.body?.skinMaterial?.uniforms?.uDarkMode) {
      this.body.skinMaterial.uniforms.uDarkMode.value = darkAmount;
    }
  }

  emitInteractionBurst(worldPoint, count = 18, speed = 0.9) {
    this.motes.emitBurst(worldPoint || this._coreWorldPos, count, speed);
  }

  update(dt, time, camera) {
    const pose = this.behavior.update(dt, time);

    this.rig.position.y = pose.floatY;
    this.rig.rotation.z = pose.bodySwayZ;
    // Canonical charming MOTE.png 3/4 heroic turn (+0.26 rad yaw!)
    this.rig.rotation.y = 0.26 + pose.bodyTurnY;

    const breathScale = 1.0 + pose.breath * 0.018;
    this.body.torsoMesh.scale.set(breathScale, 1.0 + pose.breath * 0.012, breathScale);

    // Playful canonical head tilt (slight chin-up, adorable rightward tilt matching MOTE.png!)
    this.headPivot.rotation.set(pose.headPitch - 0.04, pose.headYaw - 0.12, pose.headRoll - 0.04);

    this.body.leftArm.rotation.z = 0.05 - pose.armWaveL;
    this.body.rightArm.rotation.z = 0.20 + pose.armWaveR;

    this.bellyOrrery.group.getWorldPosition(this._coreWorldPos);
    const pulse = pose.corePulse;
    const sunScale = 0.94 + (pulse - 0.94) * 0.35;
    this.bellyOrrery.sunMesh.scale.setScalar(sunScale);
    this.bellyOrrery.flareMesh.quaternion.copy(camera.quaternion);
    this.bellyOrrery.flareMat.uniforms.uTime.value = time;
    this.bellyOrrery.flareMat.uniforms.uPulse.value = pulse;
    this.bellyOrrery.coreLight.intensity = 1.35 * pulse;

    const orreryT = time * (0.65 + pose.orbitSpeed * 0.35);
    this.bellyOrrery.ring1.rotation.z = 0.54 + Math.sin(orreryT * 0.35) * 0.08;
    this.bellyOrrery.ring2.rotation.z = -0.50 - Math.sin(orreryT * 0.42) * 0.08;

    const a1 = orreryT * 1.45;
    this.bellyOrrery.sat1.position.set(Math.cos(a1) * 0.24, Math.sin(a1) * 0.24, 0);
    const a2 = -orreryT * 1.85 + 1.4;
    this.bellyOrrery.sat2.position.set(Math.cos(a2) * 0.19, Math.sin(a2) * 0.19, 0);

    this.hoodGalaxy.galaxyMat.uniforms.uTime.value = time;
    this.hoodGalaxy.galaxyMat.uniforms.uSpinSpeed.value = 0.24 * (0.4 + pose.orbitSpeed * 0.6);
    this.hoodGalaxy.starCloud.rotation.z = time * 0.16 * (0.4 + pose.orbitSpeed * 0.6);

    const orbitStep = dt * pose.orbitSpeed;
    for (const m of this.haloOrbit.moons) {
      m.currentAngle += m.spec.speed * orbitStep;
      const a = m.currentAngle;
      m.node.position.set(
        Math.cos(a) * m.spec.rx,
        m.spec.yOff + Math.sin(a * 2.0 + time) * 0.012,
        Math.sin(a) * m.spec.rz
      );
    }
    this.haloOrbit.sparks.rotation.y += dt * 0.09 * pose.orbitSpeed;
    this.haloOrbit.group.rotation.z = 0.34 + Math.sin(time * 0.72) * 0.022 * (this.behavior.calm ? 0.2 : 1.0);

    const eu = this.eyeGlowMat.uniforms;
    eu.uTime.value = time;
    eu.uBlink.value = pose.blink;
    eu.uOpenness.value = pose.openness;
    eu.uDelight.value = pose.delight;
    eu.uDreamy.value = pose.dreamy;
    eu.uLook.value.set(pose.lookX, pose.lookY);

    this.innerHeadMat.uniforms.uTime.value = time;
    this.innerHeadMat.uniforms.uCoreWorldPos.value.copy(this._coreWorldPos);
    this.innerHeadMat.uniforms.uCorePulse.value = pulse;

    this.innerBodyMat.uniforms.uTime.value = time;
    this.innerBodyMat.uniforms.uCoreWorldPos.value.copy(this._coreWorldPos);
    this.innerBodyMat.uniforms.uCorePulse.value = pulse;

    const motionMult = this.behavior.calm ? 0.2 : 1.0;
    for (const mat of this.glassMaterials) {
      mat.uniforms.uTime.value = time;
      mat.uniforms.uCoreWorldPos.value.copy(this._coreWorldPos);
      mat.uniforms.uCorePulse.value = pulse;
      mat.uniforms.uRipple.value = pose.ripple;
      mat.uniforms.uWaveSpeed.value = 1.12 * motionMult;
    }

    this.motes.update(dt, time, motionMult);
  }
}
