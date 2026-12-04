import * as THREE from 'three';
import { BehaviorEngine } from './BehaviorEngine.js';
import { M2GlbLoader } from './M2GlbLoader.js';
import { M2CosmicEffects } from './M2CosmicEffects.js';
import { buildM2StandIn } from './M2StandInBuilder.js';

/**
 * M2Organism — Unified hybrid controller for MOTE M2 — The Explorer.
 * - Loads `public/models/mote-m2.glb` automatically if present (or any drag-and-drop / file-picker .glb)
 * - Seamlessly displays a clean M2 Explorer visual stand-in while awaiting the Pixar collectible .glb
 * - Drives live cosmic effects (floating orbital star-sphere, flickering lantern glow, stardust),
 *   living breathing/gaze/hop motion, 7 canonical expressions, and live GLB cosmic shader shimmer.
 */
export class M2Organism {
  constructor() {
    this.root = new THREE.Group();
    this.root.name = 'MoteM2Organism';

    this.rig = new THREE.Group();
    this.root.add(this.rig);

    this.behavior = new BehaviorEngine();
    this.glbLoader = new M2GlbLoader();
    this.effects = new M2CosmicEffects();
    this.root.add(this.effects.root);

    // Build M2 visual stand-in so the stage is immediately alive even before mote-m2.glb is added
    this.standIn = buildM2StandIn();
    this.rig.add(this.standIn.root);

    this.glbAsset = null;
    this.glbRotY = 0;
    this.showGlb = false;
    this.turntable = false;
    this.turntableAngle = 0;
    this.hitTargets = [...this.standIn.hitTargets];
  }

  /**
   * Attempts to auto-load the canonical bundled collectible sculpt (`./models/mote-m2.glb`).
   */
  async tryAutoLoadBundledGlb(url = './models/mote-m2.glb') {
    const asset = await this.glbLoader.tryLoadFromUrl(url);
    if (asset) {
      this._mountGlbAsset(asset);
      return asset;
    }
    return null;
  }

  /**
   * Loads a user-dropped or file-picked .glb immediately into the live exhibition stage.
   */
  async loadGlbFile(file) {
    const asset = await this.glbLoader.loadFromFile(file);
    this._mountGlbAsset(asset);
    return asset;
  }

  _mountGlbAsset(asset) {
    if (this.glbAsset) {
      this.rig.remove(this.glbAsset.container);
    }
    this.glbAsset = asset;
    this.glbRotY = 0;
    this.glbAsset.container.rotation.y = this.glbRotY;
    this.rig.add(this.glbAsset.container);
    this.setUseGlb(true);
  }

  setUseGlb(useGlb) {
    if (!this.glbAsset) {
      this.showGlb = false;
      this.standIn.root.visible = true;
      this.hitTargets = [...this.standIn.hitTargets];
      return false;
    }
    this.showGlb = Boolean(useGlb);
    this.glbAsset.container.visible = this.showGlb;
    this.standIn.root.visible = !this.showGlb;
    this.hitTargets = this.showGlb ? [...this.glbAsset.hitTargets] : [...this.standIn.hitTargets];
    return this.showGlb;
  }

  rotateGlbQuarterTurn() {
    if (!this.glbAsset) return 0;
    this.glbRotY = (this.glbRotY + Math.PI * 0.5) % (Math.PI * 2);
    this.glbAsset.container.rotation.y = this.glbRotY;
    return Math.round((this.glbRotY * 180) / Math.PI);
  }

  setLiveFxEnabled(enabled) {
    this.glbLoader.setFxEnabled(enabled);
    this.effects.setVisible(enabled);
  }

  setTurntable(enabled) {
    this.turntable = Boolean(enabled);
  }

  setBackdropDarkness(darkAmount) {
    if (this.standIn?.materials?.plushMat?.uniforms?.uDarkMode) {
      this.standIn.materials.plushMat.uniforms.uDarkMode.value = darkAmount;
    }
  }

  emitInteractionBurst(worldPoint, count = 20, speed = 1.0) {
    this.effects.emitBurst(worldPoint, count, speed);
  }

  getAssetStatus() {
    if (this.glbAsset && this.showGlb) {
      return {
        mode: 'glb',
        source: this.glbAsset.sourceLabel,
        meshes: this.glbAsset.meshCount,
        animations: this.glbAsset.animationCount,
      };
    }
    return {
      mode: 'stand-in',
      source: 'M2 Explorer Stand-In (drop mote-m2.glb to upgrade)',
      meshes: this.standIn.hitTargets.length,
      animations: 0,
    };
  }

  update(dt, time, camera) {
    const pose = this.behavior.update(dt, time);

    if (this.turntable && !this.behavior.calm) {
      this.turntableAngle += dt * 0.48;
    }

    // Whole-organism living breath squash-and-stretch, hop, gentle sway & turntable rotation
    this.rig.position.y = pose.floatY;
    this.rig.scale.set(pose.squashXZ, pose.squashY, pose.squashXZ);
    this.rig.rotation.z = pose.bodySwayZ;
    this.rig.rotation.y = 0.24 + pose.bodyTurnY + this.turntableAngle;

    // Keep cosmic effects aligned with turntable rotation
    this.effects.root.rotation.y = this.turntableAngle;

    // Drive loaded .glb animations / bones / live shader uniforms
    if (this.glbAsset && this.showGlb) {
      if (this.glbAsset.mixer && !this.behavior.calm) {
        this.glbAsset.mixer.update(dt);
      }
      // If the .glb includes a named head bone, drive expressive gaze tilt on it
      const headBone = this.glbAsset.bones.head || this.glbAsset.bones.mixamorighead;
      if (headBone) {
        headBone.rotation.set(pose.headPitch, pose.headYaw, pose.headRoll);
      }
      this.glbLoader.update(time, pose.energy);
    }

    // Drive M2 stand-in rig & shaders when visible
    if (this.standIn.root.visible) {
      this.standIn.headPivot.rotation.set(pose.headPitch, pose.headYaw, pose.headRoll);
      this.standIn.leftArm.rotation.z = pose.armRaiseL;
      this.standIn.lantern.rotation.z = Math.sin(time * 2.2) * 0.06 * (this.behavior.calm ? 0.2 : 1.0);

      const m = this.standIn.materials;
      m.tendrilMat.uniforms.uTime.value = time;
      m.tendrilMat.uniforms.uSway.value = this.behavior.calm ? 0.2 : 1.0;
      m.tendrilMat.uniforms.uEnergy.value = pose.energy;

      m.bellyGalaxyMat.uniforms.uTime.value = time;
      m.bellyGalaxyMat.uniforms.uSpinSpeed.value = (0.34 + pose.energy * 0.32) * (this.behavior.calm ? 0.25 : 1.0);
      m.goggleLensMat.uniforms.uTime.value = time;

      const fu = m.faceMat.uniforms;
      fu.uTime.value = time;
      fu.uBlinkL.value = pose.blinkL;
      fu.uBlinkR.value = pose.blinkR;
      fu.uMouthOpen.value = pose.mouthOpen;
      fu.uMouthRound.value = pose.mouthRound;
      fu.uBrowRaise.value = pose.browRaise;
      fu.uBrowTilt.value = pose.browTilt;
      fu.uBlush.value = pose.blush;
      fu.uLook.value.set(pose.lookX, pose.lookY);
    }

    // Update floating orbital star-sphere, flickering lantern aura & stardust
    this.effects.update(dt, time, camera, {
      floatY: pose.floatY,
      energy: pose.energy,
      calm: this.behavior.calm,
    });
  }
}
