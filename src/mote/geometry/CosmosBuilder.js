import * as THREE from 'three';
import { createSpiralGalaxyMaterial } from '../shaders/spiralGalaxy.js';
import { createSolarCoreBillboardMaterial } from '../shaders/solarCore.js';

function createGlowSpriteTexture(innerHex = '#fff4df', midHex = '#ffa95c', outerHex = 'rgba(255,130,80,0)') {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, innerHex);
  grad.addColorStop(0.24, midHex);
  grad.addColorStop(0.58, 'rgba(255, 160, 100, 0.22)');
  grad.addColorStop(1.0, outerHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSparkleTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const c = size / 2;

  const grad = ctx.createRadialGradient(c, c, 0, c, c, c * 0.9);
  grad.addColorStop(0, 'rgba(255,250,240,1)');
  grad.addColorStop(0.22, 'rgba(255,214,175,0.75)');
  grad.addColorStop(0.55, 'rgba(200,175,255,0.16)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = 'rgba(255,248,236,0.95)';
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
 * 1. HOOD SPIRAL GALAXY (tucked inside MOTE's translucent upper-left hood dome)
 */
export function buildHoodSpiralGalaxy() {
  const group = new THREE.Group();

  const galaxyMat = createSpiralGalaxyMaterial();
  const discGeo = new THREE.PlaneGeometry(0.66, 0.66, 16, 16);
  const pos = discGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, -(x * x + y * y) * 0.24);
  }
  discGeo.computeVertexNormals();

  const discMesh = new THREE.Mesh(discGeo, galaxyMat);
  discMesh.renderOrder = 9;
  group.add(discMesh);

  const starCount = 240;
  const starPos = new Float32Array(starCount * 3);
  const starCol = new Float32Array(starCount * 3);
  const cWarm = new THREE.Color('#ffd392');
  const cCool = new THREE.Color('#70c6ff');
  const cCore = new THREE.Color('#fff2d4');
  const tmpCol = new THREE.Color();

  for (let i = 0; i < starCount; i++) {
    const arm = i % 2;
    const t = Math.pow(Math.random(), 0.72);
    const r = 0.02 + t * 0.27;
    const theta = arm * Math.PI + 5.8 * Math.log(r + 0.075) + (Math.random() - 0.5) * 0.55;
    const zScatter = (Math.random() - 0.5) * 0.036 * (1.0 - t * 0.5) - r * r * 0.24;

    starPos[i * 3] = Math.cos(theta) * r;
    starPos[i * 3 + 1] = Math.sin(theta) * r;
    starPos[i * 3 + 2] = zScatter;

    if (t < 0.22) tmpCol.copy(cCore);
    else tmpCol.copy(cWarm).lerp(cCool, (t - 0.22) / 0.78);

    starCol[i * 3] = tmpCol.r;
    starCol[i * 3 + 1] = tmpCol.g;
    starCol[i * 3 + 2] = tmpCol.b;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));

  const starMat = new THREE.PointsMaterial({
    size: 0.022,
    map: createSparkleTexture(),
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const starCloud = new THREE.Points(starGeo, starMat);
  starCloud.renderOrder = 10;
  group.add(starCloud);

  return { group, galaxyMat, starCloud };
}

/**
 * 2. HALO ORBITAL RING SYSTEM & AMBER PLANETOIDS (crowning the upper hood cleanly above the eyes)
 */
export function buildHaloOrbitSystem() {
  const group = new THREE.Group();
  const glowTex = createGlowSpriteTexture();
  const sparkleTex = createSparkleTexture();

  function createEllipticalRing(rx, rz, tubeRadius, material) {
    const pts = [];
    const segs = 96;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * rx, 0, Math.sin(a) * rz));
    }
    const curve = new THREE.CatmullRomCurve3(pts, true);
    const geo = new THREE.TubeGeometry(curve, 128, tubeRadius, 10, true);
    return { mesh: new THREE.Mesh(geo, material), curve };
  }

  // Deep translucent metallic-violet halo ring matching MOTE.png's crisp contrast against the taupe studio!
  const primaryRingMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#786ba0'),
    emissive: new THREE.Color('#423670'),
    emissiveIntensity: 0.35,
    roughness: 0.22,
    metalness: 0.55,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.88,
  });

  const primary = createEllipticalRing(0.86, 0.62, 0.012, primaryRingMat);
  primary.mesh.renderOrder = 15;
  group.add(primary.mesh);

  const secondaryRingMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#e8c298'),
    transparent: true,
    opacity: 0.52,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const secondary = createEllipticalRing(0.80, 0.56, 0.0042, secondaryRingMat);
  secondary.mesh.rotation.set(0.14, 0.18, -0.08);
  secondary.mesh.renderOrder = 15;
  group.add(secondary.mesh);

  // Canonical MOTE.png amber planetoid positions: upper-right, lower-left, mid-left + top-right pastel beads
  const moonSpecs = [
    { angle: 0.18, radius: 0.084, color: '#ffca7a', emissive: '#ff8a30', glowScale: 0.30, speed: 0.14, rx: 0.86, rz: 0.62, yOff: 0.0 },
    { angle: Math.PI - 0.14, radius: 0.078, color: '#ffcf82', emissive: '#ff882c', glowScale: 0.28, speed: 0.14, rx: 0.86, rz: 0.62, yOff: 0.0 },
    { angle: Math.PI + 0.52, radius: 0.062, color: '#ffd592', emissive: '#ff9c46', glowScale: 0.22, speed: 0.14, rx: 0.86, rz: 0.62, yOff: 0.0 },
    { angle: -0.78, radius: 0.032, color: '#f0a6cd', emissive: '#c85a98', glowScale: 0.09, speed: 0.14, rx: 0.86, rz: 0.62, yOff: 0.005 },
    { angle: -0.54, radius: 0.035, color: '#a2dcfa', emissive: '#56a8e8', glowScale: 0.10, speed: 0.14, rx: 0.86, rz: 0.62, yOff: 0.005 },
    { angle: -0.32, radius: 0.022, color: '#ffdfa8', emissive: '#f0a448', glowScale: 0.08, speed: 0.14, rx: 0.80, rz: 0.56, yOff: 0.03 },
  ];

  const moons = [];
  for (const spec of moonSpecs) {
    const moonGroup = new THREE.Group();

    const sphereGeo = new THREE.SphereGeometry(spec.radius, 28, 22);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(spec.color),
      emissive: new THREE.Color(spec.emissive),
      emissiveIntensity: 1.05,
      roughness: 0.18,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.14,
      transparent: true,
      opacity: 0.96,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.renderOrder = 17;
    moonGroup.add(sphere);

    const spriteMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: new THREE.Color(spec.color),
      transparent: true,
      opacity: 0.68,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Sprite(spriteMat);
    halo.scale.set(spec.glowScale, spec.glowScale, 1);
    halo.renderOrder = 18;
    moonGroup.add(halo);

    group.add(moonGroup);
    moons.push({ node: moonGroup, spec, currentAngle: spec.angle });
  }

  const sparkCount = 40;
  const sparkPos = new Float32Array(sparkCount * 3);
  for (let i = 0; i < sparkCount; i++) {
    const a = (i / sparkCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
    const radJit = 1.0 + (Math.random() - 0.5) * 0.16;
    sparkPos[i * 3] = Math.cos(a) * 0.86 * radJit;
    sparkPos[i * 3 + 1] = (Math.random() - 0.5) * 0.10;
    sparkPos[i * 3 + 2] = Math.sin(a) * 0.62 * radJit;
  }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    size: 0.036,
    map: sparkleTex,
    color: new THREE.Color('#ffe4c4'),
    transparent: true,
    opacity: 0.82,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  sparks.renderOrder = 18;
  group.add(sparks);

  return { group, moons, sparks, primaryRingMat };
}

/**
 * 3. BELLY SOLAR CORE & INTERSECTING GOLDEN ORRERY RINGS
 * Positioned proudly inside the translucent glass belly chamber right in front of the dark starry torso!
 */
export function buildBellyOrreryCore() {
  const group = new THREE.Group();

  // Radiant golden-peach miniature sun core
  const sunGeo = new THREE.SphereGeometry(0.052, 24, 20);
  const sunMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(2.4, 1.55, 0.95),
  });
  const sunMesh = new THREE.Mesh(sunGeo, sunMat);
  sunMesh.renderOrder = 11;
  group.add(sunMesh);

  // Soft pulsing corona + 4-point anisotropic starlight flare
  const flareMat = createSolarCoreBillboardMaterial();
  const flareMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.46), flareMat);
  flareMesh.renderOrder = 12;
  group.add(flareMesh);

  // Two bold intersecting tilted golden orbital rings curving cleanly across the cosmic belly chamber!
  const ringMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(1.75, 1.12, 0.56),
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.0062, 12, 72), ringMat);
  ring1.scale.set(1.24, 0.52, 0.24);
  ring1.rotation.set(0.18, 0.14, 0.54);
  ring1.renderOrder = 11;
  group.add(ring1);

  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.0052, 12, 64), ringMat);
  ring2.scale.set(1.16, 0.62, 0.24);
  ring2.rotation.set(-0.22, -0.14, -0.50);
  ring2.renderOrder = 11;
  group.add(ring2);

  // Orbiting tiny bright golden micro-satellites on each ring
  const satGeo = new THREE.SphereGeometry(0.015, 12, 10);
  const satMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.3, 1.65, 0.95) });
  const sat1 = new THREE.Mesh(satGeo, satMat);
  const sat2 = new THREE.Mesh(satGeo, satMat);
  sat1.renderOrder = 12;
  sat2.renderOrder = 12;
  ring1.add(sat1);
  ring2.add(sat2);

  // Warm internal point light subtly bathing MOTE's translucent folds from within
  const coreLight = new THREE.PointLight('#ff9c54', 1.35, 2.6, 1.8);
  group.add(coreLight);

  return { group, sunMesh, flareMesh, flareMat, ring1, ring2, sat1, sat2, coreLight };
}

/**
 * 4. AMBIENT STARLIGHT MOTES & INTERACTIVE JOY BURST PARTICLES
 */
export function buildAmbientMotes() {
  const sparkleTex = createSparkleTexture();

  const count = 56;
  const positions = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const radii = new Float32Array(count);
  const baseY = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 0.72 + Math.random() * 1.25;
    const y = 0.25 + Math.random() * 2.15;
    positions[i * 3] = Math.cos(a) * r;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(a) * r;
    phases[i] = a;
    radii[i] = r;
    baseY[i] = y;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.040,
    map: sparkleTex,
    color: new THREE.Color('#ffe8cf'),
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const ambientPoints = new THREE.Points(geo, mat);
  ambientPoints.renderOrder = 19;

  const burstMax = 90;
  const burstPos = new Float32Array(burstMax * 3);
  const burstVel = new Float32Array(burstMax * 3);
  const burstLife = new Float32Array(burstMax);
  for (let i = 0; i < burstMax; i++) {
    burstPos[i * 3 + 1] = -999;
    burstLife[i] = 0;
  }

  const burstGeo = new THREE.BufferGeometry();
  burstGeo.setAttribute('position', new THREE.BufferAttribute(burstPos, 3));
  const burstMat = new THREE.PointsMaterial({
    size: 0.064,
    map: sparkleTex,
    color: new THREE.Color('#ffd4aa'),
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const burstPoints = new THREE.Points(burstGeo, burstMat);
  burstPoints.renderOrder = 20;

  let burstCursor = 0;

  function emitBurst(origin, countToEmit = 18, speed = 0.95) {
    for (let i = 0; i < countToEmit; i++) {
      const idx = burstCursor % burstMax;
      burstCursor++;

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const spd = speed * (0.45 + Math.random() * 0.85);

      burstPos[idx * 3] = origin.x + (Math.random() - 0.5) * 0.12;
      burstPos[idx * 3 + 1] = origin.y + (Math.random() - 0.5) * 0.12;
      burstPos[idx * 3 + 2] = origin.z + (Math.random() - 0.5) * 0.12;

      burstVel[idx * 3] = Math.sin(phi) * Math.cos(theta) * spd;
      burstVel[idx * 3 + 1] = Math.abs(Math.cos(phi)) * spd * 0.9 + 0.25;
      burstVel[idx * 3 + 2] = Math.sin(phi) * Math.sin(theta) * spd;

      burstLife[idx] = 0.8 + Math.random() * 0.7;
    }
    burstGeo.attributes.position.needsUpdate = true;
  }

  function update(dt, time, motionScale = 1.0) {
    const arr = geo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const a = phases[i] + time * 0.08 * motionScale;
      arr[i * 3] = Math.cos(a) * radii[i];
      arr[i * 3 + 1] = baseY[i] + Math.sin(time * 0.65 + phases[i] * 3.0) * 0.08 * motionScale;
      arr[i * 3 + 2] = Math.sin(a) * radii[i];
    }
    geo.attributes.position.needsUpdate = true;

    let anyActive = false;
    for (let i = 0; i < burstMax; i++) {
      if (burstLife[i] > 0) {
        anyActive = true;
        burstLife[i] -= dt;
        if (burstLife[i] <= 0) {
          burstPos[i * 3 + 1] = -999;
        } else {
          burstPos[i * 3] += burstVel[i * 3] * dt;
          burstPos[i * 3 + 1] += burstVel[i * 3 + 1] * dt;
          burstPos[i * 3 + 2] += burstVel[i * 3 + 2] * dt;
          burstVel[i * 3] *= 0.96;
          burstVel[i * 3 + 1] = burstVel[i * 3 + 1] * 0.96 + 0.06 * dt;
          burstVel[i * 3 + 2] *= 0.96;
        }
      }
    }
    if (anyActive) {
      burstGeo.attributes.position.needsUpdate = true;
    }
  }

  return { ambientPoints, burstPoints, emitBurst, update };
}
