import * as THREE from 'three';

function ensureGlassAttributes(geometry, waveWeight = 0.0, edgeGlow = 0.0) {
  const count = geometry.attributes.position.count;
  const wave = new Float32Array(count).fill(waveWeight);
  const edge = new Float32Array(count).fill(edgeGlow);
  geometry.setAttribute('aWaveWeight', new THREE.BufferAttribute(wave, 1));
  geometry.setAttribute('aEdgeGlow', new THREE.BufferAttribute(edge, 1));
  return geometry;
}

/**
 * Shared exact sculpted chibi head vertex shaping function.
 */
export function shapeInnerHeadVertex(v) {
  const ny = v.y / 0.36;
  const cheekFullness = 1.0 + 0.075 * Math.exp(-Math.pow((ny + 0.16) * 2.1, 2));
  const crownRound = ny > 0.18 ? 1.0 - 0.04 * Math.pow(ny - 0.18, 1.8) : 1.0;
  const chinSoft = ny < -0.40 ? 1.0 - 0.08 * Math.pow(-ny - 0.40, 1.6) : 1.0;

  v.x *= 1.03 * cheekFullness * crownRound * chinSoft;
  v.y *= 0.96;
  v.z *= 0.98 * cheekFullness * crownRound;

  if (v.z > 0) {
    v.z += 0.022 * Math.exp(-Math.pow((ny + 0.10) * 2.2, 2));
  }
  return v;
}

export function buildInnerHeadGeometry() {
  const geo = new THREE.SphereGeometry(0.36, 64, 48);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    shapeInnerHeadVertex(v);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

export function buildTorsoGeometry(scaleRadius = 1.0) {
  const profile = [
    new THREE.Vector2(0.001, 0.54),
    new THREE.Vector2(0.13 * scaleRadius, 0.56),
    new THREE.Vector2(0.225 * scaleRadius, 0.65),
    new THREE.Vector2(0.258 * scaleRadius, 0.78),
    new THREE.Vector2(0.245 * scaleRadius, 0.90),
    new THREE.Vector2(0.192 * scaleRadius, 1.04),
    new THREE.Vector2(0.152 * scaleRadius, 1.16),
    new THREE.Vector2(0.122 * scaleRadius, 1.25),
    new THREE.Vector2(0.092 * scaleRadius, 1.34),
    new THREE.Vector2(0.086 * scaleRadius, 1.42),
    new THREE.Vector2(0.001, 1.44),
  ];

  const geo = new THREE.LatheGeometry(profile, 56);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const bellyZone = Math.exp(-Math.pow((v.y - 0.80) / 0.22, 2));
    v.z *= 0.88 + 0.14 * bellyZone;
    if (v.z > 0) {
      v.z += 0.022 * bellyZone;
    }
    v.z += Math.sin((v.y - 0.85) * 3.0) * 0.015;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildThighGeometry() {
  const profile = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.082, 0.02),
    new THREE.Vector2(0.112, 0.13),
    new THREE.Vector2(0.152, 0.29),
    new THREE.Vector2(0.168, 0.43),
    new THREE.Vector2(0.152, 0.55),
    new THREE.Vector2(0.105, 0.63),
    new THREE.Vector2(0.001, 0.66),
  ];
  const geo = new THREE.LatheGeometry(profile, 36);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    pos.setZ(i, pos.getZ(i) * 1.05);
    pos.setX(i, pos.getX(i) * 0.98);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildFootGroup(skinMaterial) {
  const foot = new THREE.Group();

  const mainGeo = new THREE.SphereGeometry(0.090, 28, 22);
  mainGeo.scale(0.95, 0.78, 1.32);
  const mainMesh = new THREE.Mesh(mainGeo, skinMaterial);
  mainMesh.position.set(0, 0.070, 0.024);
  foot.add(mainMesh);

  const ankleGeo = new THREE.CylinderGeometry(0.068, 0.080, 0.14, 24);
  const ankleMesh = new THREE.Mesh(ankleGeo, skinMaterial);
  ankleMesh.position.set(0, 0.145, -0.005);
  foot.add(ankleMesh);

  const toePositions = [
    [-0.041, 0.044, 0.118, 0.024],
    [-0.014, 0.046, 0.128, 0.026],
    [0.016, 0.045, 0.126, 0.025],
    [0.042, 0.042, 0.114, 0.022],
  ];
  for (const [tx, ty, tz, r] of toePositions) {
    const toe = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 12), skinMaterial);
    toe.position.set(tx, ty, tz);
    foot.add(toe);
  }
  return foot;
}

/**
 * Dainty 5-fingered opalescent porcelain hand angled softly open so fingers read clearly from front view.
 */
function buildHandGroup(skinMaterial, sideSign = 1) {
  const hand = new THREE.Group();

  const palmGeo = new THREE.SphereGeometry(0.052, 22, 18);
  palmGeo.scale(1.10, 0.56, 0.88);
  hand.add(new THREE.Mesh(palmGeo, skinMaterial));

  const fingerSpecs = [
    { len: 0.066, rad: 0.012, angleY: 0.38, angleZ: 0.14, y: 0.006, z: 0.030 },
    { len: 0.078, rad: 0.0125, angleY: 0.13, angleZ: 0.08, y: 0.008, z: 0.011 },
    { len: 0.074, rad: 0.012, angleY: -0.14, angleZ: 0.02, y: 0.004, z: -0.010 },
    { len: 0.058, rad: 0.011, angleY: -0.38, angleZ: -0.04, y: 0.000, z: -0.028 },
  ];

  for (const f of fingerSpecs) {
    const fGroup = new THREE.Group();
    fGroup.position.set(sideSign * 0.040, f.y, f.z);
    fGroup.rotation.y = sideSign * f.angleY;
    fGroup.rotation.z = sideSign * f.angleZ;

    const fingerGeo = new THREE.CapsuleGeometry(f.rad, f.len, 8, 12);
    fingerGeo.rotateZ(Math.PI * 0.5);
    const fingerMesh = new THREE.Mesh(fingerGeo, skinMaterial);
    fingerMesh.position.x = sideSign * (f.len * 0.45);
    fGroup.add(fingerMesh);
    hand.add(fGroup);
  }

  const thumbGroup = new THREE.Group();
  thumbGroup.position.set(sideSign * 0.015, 0.012, 0.038);
  thumbGroup.rotation.y = sideSign * 0.78;
  thumbGroup.rotation.z = sideSign * 0.34;
  const thumbGeo = new THREE.CapsuleGeometry(0.013, 0.046, 8, 12);
  thumbGeo.rotateZ(Math.PI * 0.5);
  const thumbMesh = new THREE.Mesh(thumbGeo, skinMaterial);
  thumbMesh.position.x = sideSign * 0.023;
  thumbGroup.add(thumbMesh);
  hand.add(thumbGroup);

  return hand;
}

/**
 * Gracefully tapered inner cosmic arm tucked cleanly inside the shoulder + billowing rose-glass sleeve + open hand.
 */
function buildArmAssembly({ sideSign, innerMaterial, glassFrontMat, glassBackMat, skinMaterial }) {
  const pivot = new THREE.Group();

  // Start slightly inside torso (sideSign * -0.04) so there is NEVER an exposed blunt cylinder edge at the shoulder!
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(sideSign * -0.04, 0.02, -0.01),
    new THREE.Vector3(sideSign * 0.13, -0.06, 0.05),
    new THREE.Vector3(sideSign * 0.30, -0.19, 0.12),
    new THREE.Vector3(sideSign * 0.44, -0.27, 0.15),
  ]);

  // Smoothly tapered inner cosmic arm (slender & graceful, no stiff thick stick!)
  const armPts = 24;
  const armRadSegs = 16;
  const armFrames = curve.computeFrenetFrames(armPts, false);
  const aPos = [];
  const aIdx = [];
  for (let i = 0; i <= armPts; i++) {
    const t = i / armPts;
    const center = curve.getPointAt(t);
    const N = armFrames.normals[i];
    const B = armFrames.binormals[i];
    // Gently tapers from soft shoulder (0.046) to delicate wrist (0.024)
    const r = 0.046 * (1.0 - t * 0.48);
    for (let j = 0; j <= armRadSegs; j++) {
      const theta = (j / armRadSegs) * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      aPos.push(
        center.x + (N.x * cosT + B.x * sinT) * r,
        center.y + (N.y * cosT + B.y * sinT) * r,
        center.z + (N.z * cosT + B.z * sinT) * r
      );
    }
  }
  for (let i = 0; i < armPts; i++) {
    for (let j = 0; j < armRadSegs; j++) {
      const a = i * (armRadSegs + 1) + j;
      const b = (i + 1) * (armRadSegs + 1) + j;
      const c = (i + 1) * (armRadSegs + 1) + (j + 1);
      const d = i * (armRadSegs + 1) + (j + 1);
      aIdx.push(a, b, d, b, c, d);
    }
  }
  const innerGeo = new THREE.BufferGeometry();
  innerGeo.setAttribute('position', new THREE.Float32BufferAttribute(aPos, 3));
  innerGeo.setIndex(aIdx);
  innerGeo.computeVertexNormals();
  const innerMesh = new THREE.Mesh(innerGeo, innerMaterial);
  innerMesh.renderOrder = 4;
  pivot.add(innerMesh);

  // Flared translucent bell sleeve with soft ruffled wrist cuff
  const sleevePts = 28;
  const radialSegs = 24;
  const frames = curve.computeFrenetFrames(sleevePts, false);
  const positions = [];
  const uvs = [];
  const waveAttr = [];
  const edgeAttr = [];
  const indices = [];

  for (let i = 0; i <= sleevePts; i++) {
    const t = i / sleevePts;
    const center = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const radius = 0.056 + 0.036 * Math.pow(t, 1.4) + 0.012 * Math.sin(t * Math.PI);

    for (let j = 0; j <= radialSegs; j++) {
      const u = j / radialSegs;
      const theta = u * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      const cuffRuffle = Math.pow(t, 3.0) * 0.009 * Math.sin(theta * 5.0);
      const r = radius + cuffRuffle;

      positions.push(
        center.x + (N.x * cosT + B.x * sinT) * r,
        center.y + (N.y * cosT + B.y * sinT) * r,
        center.z + (N.z * cosT + B.z * sinT) * r
      );
      uvs.push(u, t);
      waveAttr.push(Math.pow(t, 1.8) * 0.34);
      edgeAttr.push(Math.pow(t, 4.0) * 0.94);
    }
  }

  for (let i = 0; i < sleevePts; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * (radialSegs + 1) + j;
      const b = (i + 1) * (radialSegs + 1) + j;
      const c = (i + 1) * (radialSegs + 1) + (j + 1);
      const d = i * (radialSegs + 1) + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const sleeveGeo = new THREE.BufferGeometry();
  sleeveGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  sleeveGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  sleeveGeo.setAttribute('aWaveWeight', new THREE.Float32BufferAttribute(waveAttr, 1));
  sleeveGeo.setAttribute('aEdgeGlow', new THREE.Float32BufferAttribute(edgeAttr, 1));
  sleeveGeo.setIndex(indices);
  sleeveGeo.computeVertexNormals();

  const sleeveBack = new THREE.Mesh(sleeveGeo, glassBackMat);
  sleeveBack.renderOrder = 2;
  const sleeveFront = new THREE.Mesh(sleeveGeo, glassFrontMat);
  sleeveFront.renderOrder = 14;
  pivot.add(sleeveBack, sleeveFront);

  // Cute wrist + open 5-fingered hand tilted slightly toward camera so fingers silhouette gracefully
  const wrist = new THREE.Mesh(new THREE.SphereGeometry(0.028, 14, 12), skinMaterial);
  const endPt = curve.getPointAt(1.0);
  wrist.position.copy(endPt);
  pivot.add(wrist);

  const hand = buildHandGroup(skinMaterial, sideSign);
  hand.position.copy(endPt).add(new THREE.Vector3(sideSign * 0.032, -0.012, 0.010));
  hand.rotation.set(0.55, sideSign * -0.18, sideSign * -0.22);
  pivot.add(hand);

  return pivot;
}

export function buildBodyParts({
  innerBodyMat,
  glassShellFrontMat,
  glassShellBackMat,
}) {
  const root = new THREE.Group();

  // Soft sculpted matte-satin pale lavender porcelain for hands & feet (natural 3D shading, never glows like a bulb!)
  const skinMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#c8bacb'),
    emissive: new THREE.Color('#221826'),
    emissiveIntensity: 0.03,
    roughness: 0.52,
    metalness: 0.0,
    clearcoat: 0.22,
    clearcoatRoughness: 0.42,
    sheen: 0.55,
    sheenRoughness: 0.55,
    sheenColor: new THREE.Color('#e8c8c0'),
  });

  // 1. Inner Cosmic Torso + Outer Blown-Glass Chamber Shell
  const torsoGeo = buildTorsoGeometry(0.95);
  const torsoMesh = new THREE.Mesh(torsoGeo, innerBodyMat);
  torsoMesh.renderOrder = 4;
  root.add(torsoMesh);

  const torsoGlassGeo = ensureGlassAttributes(buildTorsoGeometry(1.13), 0.0, 0.14);
  const torsoGlassFront = new THREE.Mesh(torsoGlassGeo, glassShellFrontMat);
  torsoGlassFront.renderOrder = 14;
  root.add(torsoGlassFront);

  // 2. Plump Blown-Glass Thighs + Grounded Feet
  const thighGeo = buildThighGeometry();
  const thighGlassGeo = ensureGlassAttributes(thighGeo.clone(), 0.0, 0.18);
  thighGlassGeo.scale(1.08, 1.02, 1.08);

  const legSpecs = [
    { x: -0.142, z: 0.032, rotZ: 0.06, footRotY: 0.20 },
    { x: 0.148, z: 0.005, rotZ: -0.06, footRotY: -0.18 },
  ];

  const legs = [];
  for (const spec of legSpecs) {
    const legGroup = new THREE.Group();
    legGroup.position.set(spec.x, 0.17, spec.z);
    legGroup.rotation.z = spec.rotZ;

    const thighInner = new THREE.Mesh(thighGeo, innerBodyMat);
    thighInner.renderOrder = 4;

    const thighGlass = new THREE.Mesh(thighGlassGeo, glassShellFrontMat);
    thighGlass.renderOrder = 14;

    const cuffGeo = new THREE.ConeGeometry(0.112, 0.085, 20, 1, true);
    ensureGlassAttributes(cuffGeo, 0.0, 0.72);
    const cuffMesh = new THREE.Mesh(cuffGeo, glassShellFrontMat);
    cuffMesh.position.y = 0.05;
    cuffMesh.renderOrder = 15;

    legGroup.add(thighInner, thighGlass, cuffMesh);
    root.add(legGroup);
    legs.push(legGroup);

    const foot = buildFootGroup(skinMaterial);
    foot.position.set(spec.x * 1.12, 0.0, spec.z + 0.01);
    foot.rotation.y = spec.footRotY;
    root.add(foot);
  }

  // 3. Soft Graceful Arms tucked cleanly into shoulders
  const leftArm = buildArmAssembly({
    sideSign: -1,
    innerMaterial: innerBodyMat,
    glassFrontMat: glassShellFrontMat,
    glassBackMat: glassShellBackMat,
    skinMaterial,
  });
  leftArm.position.set(-0.13, 1.15, 0.05);
  leftArm.rotation.set(0.06, -0.06, 0.08);

  const rightArm = buildArmAssembly({
    sideSign: 1,
    innerMaterial: innerBodyMat,
    glassFrontMat: glassShellFrontMat,
    glassBackMat: glassShellBackMat,
    skinMaterial,
  });
  rightArm.position.set(0.13, 1.15, 0.03);
  rightArm.rotation.set(0.02, 0.06, 0.22);

  root.add(leftArm, rightArm);

  return {
    root,
    torsoMesh,
    leftArm,
    rightArm,
    legs,
    skinMaterial,
  };
}
