import * as THREE from 'three';
import { createSpiralGalaxyMaterial } from './shaders/spiralGalaxy.js';
import { createSolarCoreBillboardMaterial } from './shaders/solarCore.js';

function createSparkleTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const c = size / 2;

  const grad = ctx.createRadialGradient(c, c, 0, c, c, c * 0.9);
  grad.addColorStop(0, 'rgba(255,250,238,1)');
  grad.addColorStop(0.24, 'rgba(255,212,155,0.78)');
  grad.addColorStop(0.58, 'rgba(206,152,255,0.22)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = 'rgba(255,250,240,0.96)';
  ctx.beginPath();
  ctx.moveTo(c, 5);
  ctx.quadraticCurveTo(c + 2.2, c - 2.2, size - 5, c);
  ctx.quadraticCurveTo(c + 2.2, c + 2.2, c, size - 5);
  ctx.quadraticCurveTo(c - 2.2, c + 2.2, 5, c);
  ctx.quadraticCurveTo(c - 2.2, c - 2.2, c, 5);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Live M2 Cosmic Effects Layer — runs seamlessly around BOTH the loaded .glb Pixar sculpt
 * AND the M2 Explorer stand-in:
 * 1. Floating Holographic Orbital Magic Star-Sphere above M2's raised palm (hero sheet signature!)
 * 2. Warm Flickering Starlight Lantern PointLight & Star Glow Aura at M2's right hip
 * 3. Enchanted Twilight Ambient Stardust + Interactive Petting / Click Sparkle Bursts
 */
export class M2CosmicEffects {
  constructor() {
    this.root = new THREE.Group();
    this.root.name = 'M2CosmicEffects';

    this.sparkleTex = createSparkleTexture();
    this._buildFloatingMagicOrb();
    this._buildLanternAura();
    this._buildStardustAndBursts();
  }

  _buildFloatingMagicOrb() {
    this.orbGroup = new THREE.Group();
    this.orbGroup.name = 'FloatingOrbitalStarSphere';
    // Positioned gracefully above M2's raised left palm matching the Hero illustration
    this.orbBasePos = new THREE.Vector3(0.68, 1.48, 0.34);
    this.orbGroup.position.copy(this.orbBasePos);

    // Translucent cosmic violet-magenta glowing plasma shell (depthWrite: false so inner spiral shines through!)
    this.orbCoreMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vec3 N = normalize(vWorldNormal);
          vec3 V = normalize(cameraPosition - vWorldPos);
          float ndv = clamp(dot(N, V), 0.0, 1.0);
          float fres = pow(max(1.0 - ndv, 1e-4), 2.1);
          float coreSoft = pow(max(ndv, 1e-4), 1.4);
          vec3 violetBody = vec3(0.42, 0.14, 0.72) * (0.45 + 0.55 * coreSoft);
          vec3 roseMid    = vec3(0.95, 0.34, 0.68) * fres * 0.85;
          vec3 goldRim    = vec3(2.15, 1.32, 0.52) * pow(max(1.0 - ndv, 1e-4), 3.4);
          float shimmer   = 0.92 + 0.08 * sin(uTime * 3.1 + N.y * 5.0);
          vec3 col = (violetBody + roseMid + goldRim) * shimmer;
          float alpha = clamp(0.28 + fres * 0.68, 0.0, 0.92);
          gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.5)), alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
    });
    const coreSphere = new THREE.Mesh(new THREE.SphereGeometry(0.155, 32, 24), this.orbCoreMat);
    coreSphere.renderOrder = 10;
    this.orbGroup.add(coreSphere);

    // Swirling golden-magenta spiral galaxy heart inside the floating orb
    this.orbGalaxyMat = createSpiralGalaxyMaterial({ additive: true, intensity: 1.25 });
    this.orbGalaxyMat.uniforms.uSpinSpeed.value = 0.58;
    this.orbGalaxyMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.31), this.orbGalaxyMat);
    this.orbGalaxyMesh.renderOrder = 11;
    this.orbGroup.add(this.orbGalaxyMesh);

    // Pulsing 4-point warm starlight corona
    this.orbFlareMat = createSolarCoreBillboardMaterial();
    this.orbFlareMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.46), this.orbFlareMat);
    this.orbFlareMesh.renderOrder = 12;
    this.orbGroup.add(this.orbFlareMesh);

    // Dual intersecting glowing golden orbital rings encircling the magic sphere!
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.95, 1.25, 0.58),
      transparent: true,
      opacity: 0.90,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.orbRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.245, 0.0052, 10, 72), ringMat);
    this.orbRing1.scale.set(1.24, 0.52, 1.0);
    this.orbRing1.rotation.set(0.34, 0.25, 0.42);
    this.orbRing1.renderOrder = 12;
    this.orbGroup.add(this.orbRing1);

    this.orbRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.0038, 10, 64), ringMat);
    this.orbRing2.scale.set(1.18, 0.62, 1.0);
    this.orbRing2.rotation.set(-0.48, -0.35, -0.38);
    this.orbRing2.renderOrder = 12;
    this.orbGroup.add(this.orbRing2);

    // Tiny bright orbiting satellite sparks around the magic orb
    const satGeo = new THREE.SphereGeometry(0.014, 12, 10);
    const satMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.75, 0.95) });
    this.orbSat1 = new THREE.Mesh(satGeo, satMat);
    this.orbSat2 = new THREE.Mesh(satGeo, satMat);
    this.orbRing1.add(this.orbSat1);
    this.orbRing2.add(this.orbSat2);

    // Warm golden magic orb point light kissing M2's raised hand, cheek & goggles!
    this.orbLight = new THREE.PointLight('#ffaa58', 1.65, 3.2, 1.8);
    this.orbGroup.add(this.orbLight);

    // Rising golden stardust particles drifting around the floating orb
    const count = 26;
    const pos = new Float32Array(count * 3);
    this.orbSparksPhase = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.14 + Math.random() * 0.24;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = (Math.random() - 0.3) * 0.42;
      pos[i * 3 + 2] = Math.sin(a) * r;
      this.orbSparksPhase[i] = Math.random() * Math.PI * 2;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.orbSparks = new THREE.Points(
      sparkGeo,
      new THREE.PointsMaterial({
        size: 0.044,
        map: this.sparkleTex,
        color: new THREE.Color('#ffdca0'),
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.orbSparks.renderOrder = 13;
    this.orbGroup.add(this.orbSparks);

    this.root.add(this.orbGroup);
  }

  _buildLanternAura() {
    this.lanternGroup = new THREE.Group();
    this.lanternGroup.name = 'StarLanternAura';
    this.lanternGroup.position.set(-0.46, 0.44, -0.06);

    // Warm flickering starlight PointLight illuminating M2's leather boots, backpack & ground!
    this.lanternLight = new THREE.PointLight('#ffb14c', 1.85, 2.8, 1.8);
    this.lanternGroup.add(this.lanternLight);

    // Soft additive starlight halo sprite anchored inside the lantern cage
    const haloMat = new THREE.SpriteMaterial({
      map: this.sparkleTex,
      color: new THREE.Color('#ffcb74'),
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.lanternHalo = new THREE.Sprite(haloMat);
    this.lanternHalo.scale.set(0.32, 0.32, 1);
    this.lanternHalo.renderOrder = 14;
    this.lanternGroup.add(this.lanternHalo);

    this.root.add(this.lanternGroup);
  }

  _buildStardustAndBursts() {
    // Ambient twilight stardust motes floating gently around M2
    const count = 68;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    this.motePhases = new Float32Array(count);
    this.moteRadii = new Float32Array(count);
    this.moteBaseY = new Float32Array(count);

    const cGold = new THREE.Color('#ffda96');
    const cPink = new THREE.Color('#f49ce0');
    const cCyan = new THREE.Color('#86d8ff');
    const tmp = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.72 + Math.random() * 1.45;
      const y = 0.14 + Math.random() * 2.05;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(a) * r;
      this.motePhases[i] = a;
      this.moteRadii[i] = r;
      this.moteBaseY[i] = y;

      const pick = Math.random();
      if (pick < 0.55) tmp.copy(cGold);
      else if (pick < 0.82) tmp.copy(cPink);
      else tmp.copy(cCyan);
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.ambientPoints = new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        size: 0.048,
        map: this.sparkleTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.ambientPoints.renderOrder = 19;
    this.root.add(this.ambientPoints);

    // Interactive petting & joyful click burst pool
    const burstMax = 96;
    this.burstMax = burstMax;
    this.burstPos = new Float32Array(burstMax * 3);
    this.burstVel = new Float32Array(burstMax * 3);
    this.burstLife = new Float32Array(burstMax);
    for (let i = 0; i < burstMax; i++) {
      this.burstPos[i * 3 + 1] = -999;
      this.burstLife[i] = 0;
    }

    const bGeo = new THREE.BufferGeometry();
    bGeo.setAttribute('position', new THREE.BufferAttribute(this.burstPos, 3));
    this.burstPoints = new THREE.Points(
      bGeo,
      new THREE.PointsMaterial({
        size: 0.066,
        map: this.sparkleTex,
        color: new THREE.Color('#ffdca4'),
        transparent: true,
        opacity: 0.96,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.burstPoints.renderOrder = 20;
    this.root.add(this.burstPoints);
    this.burstCursor = 0;
  }

  setVisible(visible) {
    this.orbGroup.visible = visible;
    this.lanternHalo.visible = visible;
    this.ambientPoints.visible = visible;
  }

  emitBurst(origin, count = 20, speed = 1.0) {
    const src = origin || this.orbGroup.position;
    for (let i = 0; i < count; i++) {
      const idx = this.burstCursor % this.burstMax;
      this.burstCursor++;

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const spd = speed * (0.42 + Math.random() * 0.85);

      this.burstPos[idx * 3] = src.x + (Math.random() - 0.5) * 0.12;
      this.burstPos[idx * 3 + 1] = src.y + (Math.random() - 0.5) * 0.12;
      this.burstPos[idx * 3 + 2] = src.z + (Math.random() - 0.5) * 0.12;

      this.burstVel[idx * 3] = Math.sin(phi) * Math.cos(theta) * spd;
      this.burstVel[idx * 3 + 1] = Math.abs(Math.cos(phi)) * spd * 0.9 + 0.25;
      this.burstVel[idx * 3 + 2] = Math.sin(phi) * Math.sin(theta) * spd;

      this.burstLife[idx] = 0.75 + Math.random() * 0.7;
    }
    this.burstPoints.geometry.attributes.position.needsUpdate = true;
  }

  update(dt, time, camera, { floatY = 0, energy = 0.25, calm = false } = {}) {
    const motion = calm ? 0.22 : 1.0;

    // 1. Floating Orbital Magic Star-Sphere
    this.orbGroup.position.set(
      this.orbBasePos.x + Math.sin(time * 0.95) * 0.025 * motion,
      this.orbBasePos.y + floatY * 0.65 + Math.sin(time * 1.65) * 0.048 * motion,
      this.orbBasePos.z + Math.cos(time * 0.82) * 0.022 * motion
    );

    const orbScale = 1.0 + energy * 0.16 + Math.sin(time * 2.2) * 0.03 * motion;
    this.orbGroup.scale.setScalar(orbScale);
    this.orbGalaxyMesh.quaternion.copy(camera.quaternion);
    this.orbFlareMesh.quaternion.copy(camera.quaternion);

    this.orbCoreMat.uniforms.uTime.value = time;
    this.orbGalaxyMat.uniforms.uTime.value = time;
    this.orbFlareMat.uniforms.uTime.value = time;
    this.orbFlareMat.uniforms.uPulse.value = 0.95 + energy * 0.45;
    this.orbLight.intensity = 1.5 + energy * 0.75;

    const ringT = time * (0.85 + energy * 0.85) * motion;
    this.orbRing1.rotation.y = 0.25 + ringT * 0.65;
    this.orbRing2.rotation.y = -0.35 - ringT * 0.82;
    this.orbSat1.position.set(Math.cos(ringT * 1.9) * 0.245, Math.sin(ringT * 1.9) * 0.245, 0);
    this.orbSat2.position.set(Math.cos(-ringT * 2.3 + 1.2) * 0.20, Math.sin(-ringT * 2.3 + 1.2) * 0.20, 0);
    this.orbSparks.rotation.y = time * 0.35 * motion;

    // 2. Warm Flickering Starlight Lantern
    const flicker = 0.90 + 0.10 * Math.sin(time * 5.8) * Math.cos(time * 3.4);
    this.lanternGroup.position.y = 0.44 + floatY;
    this.lanternLight.intensity = 1.8 * flicker;
    const hScale = 0.30 + 0.05 * flicker;
    this.lanternHalo.scale.set(hScale, hScale, 1);

    // 3. Ambient Stardust
    const arr = this.ambientPoints.geometry.attributes.position.array;
    const count = this.motePhases.length;
    for (let i = 0; i < count; i++) {
      const a = this.motePhases[i] + time * 0.075 * motion;
      arr[i * 3] = Math.cos(a) * this.moteRadii[i];
      arr[i * 3 + 1] = this.moteBaseY[i] + Math.sin(time * 0.75 + this.motePhases[i] * 3.0) * 0.075 * motion;
      arr[i * 3 + 2] = Math.sin(a) * this.moteRadii[i];
    }
    this.ambientPoints.geometry.attributes.position.needsUpdate = true;

    // 4. Interactive Burst Pool
    let anyActive = false;
    for (let i = 0; i < this.burstMax; i++) {
      if (this.burstLife[i] > 0) {
        anyActive = true;
        this.burstLife[i] -= dt;
        if (this.burstLife[i] <= 0) {
          this.burstPos[i * 3 + 1] = -999;
        } else {
          this.burstPos[i * 3] += this.burstVel[i * 3] * dt;
          this.burstPos[i * 3 + 1] += this.burstVel[i * 3 + 1] * dt;
          this.burstPos[i * 3 + 2] += this.burstVel[i * 3 + 2] * dt;
          this.burstVel[i * 3] *= 0.96;
          this.burstVel[i * 3 + 1] = this.burstVel[i * 3 + 1] * 0.96 + 0.06 * dt;
          this.burstVel[i * 3 + 2] *= 0.96;
        }
      }
    }
    if (anyActive) {
      this.burstPoints.geometry.attributes.position.needsUpdate = true;
    }
  }
}
