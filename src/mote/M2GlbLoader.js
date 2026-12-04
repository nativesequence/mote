import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

/**
 * Production Hybrid GLB Loader for MOTE M2 — The Explorer.
 * Supports multi-view Image-to-3D exports from Hyper3D Rodin, Tripo3D, Meshy, or Blender:
 * - Auto-normalizes scale (height = 1.72m), horizontal centering, and ground foot contact (y = 0)
 * - Auto-enhances PBR materials for Pixar-collectible studio lighting
 * - Injects a live GPU cosmic shader hook (`onBeforeCompile`) so even a single-mesh unsegmented .glb
 *   gets live shimmering nebula head tendrils, sparkling belly galaxy, and flickering lantern warmth!
 * - Auto-detects embedded animations (AnimationMixer), morph targets, and named rig bones if present.
 */
export class M2GlbLoader {
  constructor() {
    this.loader = new GLTFLoader();
    this.loader.setMeshoptDecoder(MeshoptDecoder);

    // Optional Draco decoder (uses Three.js standard CDN only if a Draco-compressed .glb is loaded)
    const draco = new DRACOLoader();
    draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
    this.loader.setDRACOLoader(draco);

    this.liveUniforms = {
      uM2Time: { value: 0 },
      uM2Energy: { value: 0.25 },
      uM2FxEnabled: { value: 1.0 },
    };
  }

  /**
   * Attempts to load a bundled model from URL (e.g. ./models/mote-m2.glb).
   * Returns null quietly if the file doesn't exist yet (404 / HTML fallback).
   */
  async tryLoadFromUrl(url) {
    try {
      const head = await fetch(url, { method: 'HEAD' });
      if (!head.ok) return null;
      const contentType = (head.headers.get('content-type') || '').toLowerCase();
      // Guard against SPA/GitHub Pages HTML 404 fallback pages
      if (contentType.includes('text/html')) return null;

      const gltf = await this.loader.loadAsync(url);
      return this._prepareLoadedAsset(gltf, url);
    } catch {
      return null;
    }
  }

  /**
   * Loads a user-provided local .glb / .gltf File (via drag-and-drop or file picker).
   */
  async loadFromFile(file) {
    const objectUrl = URL.createObjectURL(file);
    try {
      const gltf = await this.loader.loadAsync(objectUrl);
      return this._prepareLoadedAsset(gltf, file.name);
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  _prepareLoadedAsset(gltf, sourceLabel) {
    const model = gltf.scene || gltf.scenes[0];
    if (!model) throw new Error('GLB file contained no scene.');

    // Compute raw bounds to normalize scale & ground feet cleanly at y = 0
    model.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const targetHeight = 1.72;
    const maxDim = Math.max(size.y, 0.001);
    const scale = targetHeight / maxDim;

    const container = new THREE.Group();
    container.name = 'M2GlbNormalizedRoot';

    model.scale.setScalar(scale);
    model.position.set(
      -center.x * scale,
      -box.min.y * scale,
      -center.z * scale
    );
    container.add(model);

    // Traverse meshes: upgrade PBR, enable shadows, collect hit targets, morph targets & bones, inject live cosmic FX
    const hitTargets = [];
    const morphMeshes = [];
    const bones = {};
    let meshCount = 0;

    model.traverse((node) => {
      if (node.isBone) {
        bones[node.name.toLowerCase()] = node;
      }
      if (!node.isMesh) return;
      meshCount++;
      node.castShadow = true;
      node.receiveShadow = true;
      hitTargets.push(node);

      if (node.morphTargetDictionary && node.morphTargetInfluences) {
        morphMeshes.push(node);
      }

      const mats = Array.isArray(node.material) ? node.material : [node.material];
      mats.forEach((mat) => {
        if (!mat) return;
        this._enhanceMaterial(mat);
      });
    });

    // Optional embedded animations
    let mixer = null;
    if (gltf.animations && gltf.animations.length > 0) {
      mixer = new THREE.AnimationMixer(model);
      const action = mixer.clipAction(gltf.animations[0]);
      action.play();
    }

    return {
      sourceLabel,
      container,
      model,
      hitTargets,
      morphMeshes,
      bones,
      mixer,
      meshCount,
      animationCount: gltf.animations?.length || 0,
    };
  }

  /**
   * Enhances any MeshStandardMaterial/MeshPhysicalMaterial from Rodin/Tripo/Meshy/Blender
   * with live animated cosmic shimmer on purple/magenta nebula tendrils, belly galaxy, and warm lantern glow.
   */
  _enhanceMaterial(mat) {
    if (mat.userData?.__m2Enhanced) return;
    mat.userData = mat.userData || {};
    mat.userData.__m2Enhanced = true;

    if ('envMapIntensity' in mat) {
      mat.envMapIntensity = Math.max(mat.envMapIntensity ?? 1.0, 1.15);
    }
    if (mat.map) {
      mat.map.colorSpace = THREE.SRGBColorSpace;
      mat.map.anisotropy = 8;
    }

    // Only inject live cosmic FX into standard/physical PBR shaders
    if (!mat.isMeshStandardMaterial && !mat.isMeshPhysicalMaterial) return;

    const liveUniforms = this.liveUniforms;
    const prevCompile = mat.onBeforeCompile;

    mat.onBeforeCompile = (shader, renderer) => {
      if (prevCompile) prevCompile(shader, renderer);

      shader.uniforms.uM2Time = liveUniforms.uM2Time;
      shader.uniforms.uM2Energy = liveUniforms.uM2Energy;
      shader.uniforms.uM2FxEnabled = liveUniforms.uM2FxEnabled;

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          /* glsl */ `
          #include <common>
          varying vec3 vM2ObjPos;
          varying float vM2NormY;
          `
        )
        .replace(
          '#include <worldpos_vertex>',
          /* glsl */ `
          #include <worldpos_vertex>
          vec4 m2Wp = modelMatrix * vec4(transformed, 1.0);
          vM2ObjPos = m2Wp.xyz;
          vM2NormY = clamp(m2Wp.y / 1.72, 0.0, 1.0);
          `
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          /* glsl */ `
          #include <common>
          varying vec3 vM2ObjPos;
          varying float vM2NormY;
          uniform float uM2Time;
          uniform float uM2Energy;
          uniform float uM2FxEnabled;

          float m2Hash31(vec3 p) {
            p = fract(p * 0.1031);
            p += dot(p, p.zyx + 31.32);
            return fract((p.x + p.y) * p.z);
          }
          `
        )
        .replace(
          '#include <emissivemap_fragment>',
          /* glsl */ `
          #include <emissivemap_fragment>
          if (uM2FxEnabled > 0.5) {
            vec3 alb = diffuseColor.rgb;
            float maxC = max(alb.r, max(alb.g, alb.b));
            float minC = min(alb.r, min(alb.g, alb.b));
            float sat = (maxC - minC) / max(maxC, 0.001);

            // 1. Detect cosmic purple/magenta/cyan nebula regions (head tendrils + belly galaxy!)
            float cosmicChroma = smoothstep(0.18, 0.55, sat) * smoothstep(0.02, 0.20, alb.b - alb.g * 0.65);
            float tendrilZone = smoothstep(0.42, 0.62, vM2NormY);
            float bellyZone = smoothstep(0.18, 0.30, vM2NormY) * (1.0 - smoothstep(0.44, 0.56, vM2NormY));
            float cosmicMask = cosmicChroma * max(tendrilZone, bellyZone);

            // Live animated nebula pulse + pinpoint twinkling stars embedded right onto the .glb!
            vec3 starCell = floor(vM2ObjPos * 26.0);
            vec3 starLocal = fract(vM2ObjPos * 26.0) - 0.5;
            float rnd = m2Hash31(starCell);
            float starDot = smoothstep(0.16, 0.0, length(starLocal)) * step(0.86, rnd);
            float twinkle = 0.65 + 0.35 * sin(uM2Time * (2.6 + rnd * 4.0) + rnd * 25.0);
            float nebulaBreath = 0.75 + 0.25 * sin(uM2Time * 1.8 - vM2NormY * 6.0);

            vec3 cosmicBoost = alb * (0.42 + uM2Energy * 0.35) * nebulaBreath + vec3(1.5, 1.2, 1.8) * starDot * twinkle * 0.85;
            totalEmissiveRadiance += cosmicBoost * cosmicMask;

            // 2. Detect warm glowing lantern / belly solar core gold pixels
            float goldGlow = smoothstep(0.45, 0.85, alb.r) * smoothstep(0.22, 0.65, alb.g) * (1.0 - smoothstep(0.18, 0.45, alb.b));
            float lanternFlicker = 0.88 + 0.12 * sin(uM2Time * 6.2) * cos(uM2Time * 3.7);
            float lanternZone = (1.0 - smoothstep(0.48, 0.62, vM2NormY));
            totalEmissiveRadiance += vec3(1.15, 0.58, 0.16) * goldGlow * lanternZone * 0.55 * lanternFlicker;

            totalEmissiveRadiance = clamp(totalEmissiveRadiance, vec3(0.0), vec3(4.5));
          }
          `
        );
    };

    mat.customProgramCacheKey = () => 'mote-m2-live-cosmic-pbr-v2';
    mat.needsUpdate = true;
  }

  update(time, energy = 0.25) {
    this.liveUniforms.uM2Time.value = time;
    this.liveUniforms.uM2Energy.value = energy;
  }

  setFxEnabled(enabled) {
    this.liveUniforms.uM2FxEnabled.value = enabled ? 1.0 : 0.0;
  }
}
