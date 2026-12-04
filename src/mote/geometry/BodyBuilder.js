import * as THREE from 'three';

function ensureGlassAttributes(geometry, waveWeight = 0.0, edgeGlow = 0.0, cavity = 0.65) {
  const count = geometry.attributes.position.count;
  geometry.setAttribute('aWaveWeight', new THREE.BufferAttribute(new Float32Array(count).fill(waveWeight), 1));
  geometry.setAttribute('aEdgeGlow', new THREE.BufferAttribute(new Float32Array(count).fill(edgeGlow), 1));
  geometry.setAttribute('aCavity', new THREE.BufferAttribute(new Float32Array(count).fill(cavity), 1));
  return geometry;
}

/**
 * Custom warm subsurface-scattered porcelain-lavender skin shader for MOTE's dainty hands & feet.
 * Replaces chalky flat-white MeshPhysicalMaterial with MOTE.png's soft sculpted ceramic/peach-lavender shading:
 * - Warm taupe-lilac ambient crevices
 * - Creamy rose-ivory lit surfaces
 * - Delicate warm peach subsurface wrap-lighting & rosy blush at toes/fingertips
 */
function createPorcelainSkinMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uDarkMode: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uDarkMode;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec3 vLocalPos;

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float NdotV = clamp(dot(N, V), 0.0, 1.0);

        vec3 LKey  = normalize(vec3(-0.42, 0.85, 0.55));
        vec3 LFill = normalize(vec3(0.75, 0.35, 0.45));
        vec3 LRim  = normalize(vec3(0.10, 0.25, -0.92));

        // Soft wrap-around subsurface diffuse (true porcelain/soft-vinyl skin feel!)
        float wrapKey  = clamp((dot(N, LKey) + 0.45) / 1.45, 0.0, 1.0);
        float wrapFill = clamp((dot(N, LFill) + 0.35) / 1.35, 0.0, 1.0);
        float rim      = pow(max(1.0 - NdotV, 1e-4), 2.8);

        // Linear-space MOTE.png warm porcelain-lavender skin palette
        vec3 shadowMauve = vec3(0.14, 0.10, 0.14);
        vec3 midLavender = vec3(0.36, 0.27, 0.32);
        vec3 warmCream   = vec3(0.66, 0.50, 0.50);
        vec3 sssPeach    = vec3(0.68, 0.34, 0.34);

        vec3 col = mix(shadowMauve, midLavender, smoothstep(0.0, 0.65, wrapKey));
        col = mix(col, warmCream, smoothstep(0.45, 1.0, wrapKey) * 0.82);

        // Subsurface rosy blush band along the terminator (using t*t instead of pow(negative, 2.0) to prevent Metal/GPU NaN!)
        float termDist = (dot(N, LKey) - 0.08) * 3.2;
        float terminator = exp(-(termDist * termDist));
        col += sssPeach * terminator * 0.24;

        // Soft cool-lilac fill & gentle pearlescent edge sheen
        col += vec3(0.24, 0.20, 0.32) * wrapFill * 0.32;
        col += vec3(0.58, 0.42, 0.46) * rim * 0.38;

        // Subtle satin porcelain highlight
        vec3 H = normalize(LKey + V);
        float spec = pow(max(dot(N, H), 1e-4), 34.0) * 0.18;
        col += vec3(0.92, 0.82, 0.82) * spec;

        // Subtle upward darkening near ankles/ground contact so feet sit solidly in the shadow
        float groundAO = smoothstep(0.0, 0.10, vWorldPos.y);
        col *= mix(0.68, 1.0, groundAO);
        col *= mix(1.0, 0.86, uDarkMode);

        gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.0)), 1.0);
      }
    `,
    side: THREE.FrontSide,
  });
}

/**
 * Shared exact sculpted chibi head vertex shaping function (rounder, fuller cute cheeks matching MOTE.png).
 */
export function shapeInnerHeadVertex(v) {
  const ny = v.y / 0.35;
  const cheekFullness = 1.0 + 0.085 * Math.exp(-Math.pow((ny + 0.18) * 2.2, 2));
  const crownRound = ny > 0.18 ? 1.0 - 0.05 * Math.pow(ny - 0.18, 1.8) : 1.0;
  const chinSoft = ny < -0.40 ? 1.0 - 0.10 * Math.pow(-ny - 0.40, 1.6) : 1.0;

  v.x *= 1.05 * cheekFullness * crownRound * chinSoft;
  v.y *= 0.94;
  v.z *= 0.98 * cheekFullness * crownRound;

  if (v.z > 0) {
    v.z += 0.025 * Math.exp(-Math.pow((ny + 0.10) * 2.2, 2));
  }
  return v;
}

export function buildInnerHeadGeometry() {
  const geo = new THREE.SphereGeometry(0.35, 64, 48);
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

/**
 * Builds MOTE's sculpted pear-hourglass crystal torso with delicate short neck & fuller belly curve (MOTE.png!).
 */
export function buildTorsoGeometry(scaleRadius = 1.0) {
  const profile = [
    new THREE.Vector2(0.001, 0.54),
    new THREE.Vector2(0.145 * scaleRadius, 0.56),
    new THREE.Vector2(0.245 * scaleRadius, 0.65),
    new THREE.Vector2(0.282 * scaleRadius, 0.78),
    new THREE.Vector2(0.265 * scaleRadius, 0.90),
    new THREE.Vector2(0.195 * scaleRadius, 1.03),
    new THREE.Vector2(0.148 * scaleRadius, 1.15),
    new THREE.Vector2(0.118 * scaleRadius, 1.24),
    new THREE.Vector2(0.088 * scaleRadius, 1.31),
    new THREE.Vector2(0.084 * scaleRadius, 1.36),
    new THREE.Vector2(0.001, 1.38),
  ];

  const geo = new THREE.LatheGeometry(profile, 56);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const bellyZone = Math.exp(-Math.pow((v.y - 0.79) / 0.22, 2));
    v.z *= 0.90 + 0.16 * bellyZone;
    if (v.z > 0) {
      v.z += 0.032 * bellyZone;
    }
    // Charming graceful S-curve posture matching MOTE.png's joyous open silhouette
    v.z += Math.sin((v.y - 0.82) * 3.2) * 0.024;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Plump, crystal-teardrop blown-glass thighs matching MOTE.png's adorable rounded silhouettes!
 */
function buildThighGeometry() {
  const profile = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.072, 0.02),
    new THREE.Vector2(0.116, 0.12),
    new THREE.Vector2(0.174, 0.27),
    new THREE.Vector2(0.198, 0.42),
    new THREE.Vector2(0.180, 0.55),
    new THREE.Vector2(0.124, 0.64),
    new THREE.Vector2(0.001, 0.68),
  ];
  const geo = new THREE.LatheGeometry(profile, 40);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    pos.setZ(i, pos.getZ(i) * 1.08);
    pos.setX(i, pos.getX(i) * 1.02);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a cute pointed crystalline ankle petal cuff wrapping the top of each little porcelain ankle (MOTE.png detail!).
 */
function buildAnklePetalCuff() {
  const uSegs = 32;
  const vSegs = 8;
  const positions = [];
  const uvs = [];
  const waveAttr = [];
  const edgeAttr = [];
  const cavityAttr = [];
  const indices = [];

  for (let iv = 0; iv <= vSegs; iv++) {
    const v = iv / vSegs; // 0 = upper thigh rim, 1 = pointed downward crystal petals
    for (let iu = 0; iu <= uSegs; iu++) {
      const u = iu / uSegs;
      const phi = u * Math.PI * 2;
      const petal = Math.pow(Math.abs(Math.sin(phi * 2.0)), 0.7);
      const r = 0.088 + 0.036 * Math.pow(v, 0.9) + 0.012 * petal * v;
      const y = 0.14 - v * (0.07 + 0.075 * petal);
      positions.push(Math.cos(phi) * r, y, Math.sin(phi) * r);
      uvs.push(u, v);
      waveAttr.push(0.0);
      edgeAttr.push(Math.pow(v, 2.0) * 0.9);
      cavityAttr.push(0.4 + 0.5 * petal);
    }
  }
  for (let iv = 0; iv < vSegs; iv++) {
    for (let iu = 0; iu < uSegs; iu++) {
      const a = iv * (uSegs + 1) + iu;
      const b = (iv + 1) * (uSegs + 1) + iu;
      const c = (iv + 1) * (uSegs + 1) + (iu + 1);
      const d = iv * (uSegs + 1) + (iu + 1);
      indices.push(a, b, d, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('aWaveWeight', new THREE.Float32BufferAttribute(waveAttr, 1));
  geo.setAttribute('aEdgeGlow', new THREE.Float32BufferAttribute(edgeAttr, 1));
  geo.setAttribute('aCavity', new THREE.Float32BufferAttribute(cavityAttr, 1));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Cute tapered porcelain ankle & softly sculpted rounded paw-foot seated naturally on the floor.
 */
function buildFootGroup(skinMaterial) {
  const foot = new THREE.Group();

  // Tapered soft ankle flowing naturally into rounded chubby paw
  const ankleProfile = [
    new THREE.Vector2(0.001, 0.0),
    new THREE.Vector2(0.078, 0.015),
    new THREE.Vector2(0.086, 0.055),
    new THREE.Vector2(0.076, 0.115),
    new THREE.Vector2(0.072, 0.195),
    new THREE.Vector2(0.001, 0.21),
  ];
  const ankleGeo = new THREE.LatheGeometry(ankleProfile, 28);
  const pos = ankleGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const z = pos.getZ(i);
    // Elongate forefoot gently forward (+z) near ground
    const footBlend = Math.exp(-Math.pow(y / 0.075, 2));
    pos.setZ(i, z * (1.0 + 0.36 * footBlend) + 0.032 * footBlend);
  }
  ankleGeo.computeVertexNormals();
  foot.add(new THREE.Mesh(ankleGeo, skinMaterial));

  // Delicate subtle sculpted baby-toes nestled smoothly into the forefoot
  const toePositions = [
    [-0.034, 0.030, 0.106, 0.020],
    [-0.011, 0.032, 0.116, 0.022],
    [ 0.013, 0.031, 0.114, 0.021],
    [ 0.035, 0.029, 0.102, 0.019],
  ];
  for (const [tx, ty, tz, r] of toePositions) {
    const toe = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 12), skinMaterial);
    toe.scale.set(0.92, 0.85, 1.15);
    toe.position.set(tx, ty, tz);
    foot.add(toe);
  }
  return foot;
}

/**
 * Graceful dainty 5-fingered porcelain hand matching MOTE.png's joyful open palm gesture.
 */
function buildHandGroup(skinMaterial, sideSign = 1) {
  const hand = new THREE.Group();

  const palmGeo = new THREE.SphereGeometry(0.048, 22, 18);
  palmGeo.scale(1.12, 0.56, 0.86);
  hand.add(new THREE.Mesh(palmGeo, skinMaterial));

  const fingerSpecs = [
    { len: 0.064, rad: 0.0115, angleY:  0.40, angleZ:  0.14, y: 0.005, z:  0.028 },
    { len: 0.076, rad: 0.0120, angleY:  0.14, angleZ:  0.08, y: 0.007, z:  0.010 },
    { len: 0.072, rad: 0.0115, angleY: -0.14, angleZ:  0.02, y: 0.004, z: -0.010 },
    { len: 0.056, rad: 0.0105, angleY: -0.40, angleZ: -0.04, y: 0.000, z: -0.026 },
  ];

  for (const f of fingerSpecs) {
    const fGroup = new THREE.Group();
    fGroup.position.set(sideSign * 0.036, f.y, f.z);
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
  thumbGroup.position.set(sideSign * 0.014, 0.010, 0.034);
  thumbGroup.rotation.y = sideSign * 0.80;
  thumbGroup.rotation.z = sideSign * 0.34;
  const thumbGeo = new THREE.CapsuleGeometry(0.0125, 0.044, 8, 12);
  thumbGeo.rotateZ(Math.PI * 0.5);
  const thumbMesh = new THREE.Mesh(thumbGeo, skinMaterial);
  thumbMesh.position.x = sideSign * 0.022;
  thumbGroup.add(thumbMesh);
  hand.add(thumbGroup);

  return hand;
}

/**
 * Luminous plump opalescent rose-glass bell sleeves encasing delicate slender starry inner arms
 * (matches MOTE.png's soft glowing sleeves instead of dark stiff rods!).
 */
function buildArmAssembly({ sideSign, innerMaterial, glassFrontMat, glassBackMat, skinMaterial }) {
  const pivot = new THREE.Group();

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(sideSign * -0.03, 0.02, -0.01),
    new THREE.Vector3(sideSign * 0.14, -0.08, 0.05),
    new THREE.Vector3(sideSign * 0.31, -0.22, 0.11),
    new THREE.Vector3(sideSign * 0.45, -0.29, 0.14),
  ]);

  // Delicate slender starry inner arm core (softly seen inside the plump luminous bell sleeve)
  const armPts = 24;
  const armRadSegs = 14;
  const armFrames = curve.computeFrenetFrames(armPts, false);
  const aPos = [];
  const aIdx = [];
  for (let i = 0; i <= armPts; i++) {
    const t = i / armPts;
    const center = curve.getPointAt(t);
    const N = armFrames.normals[i];
    const B = armFrames.binormals[i];
    const r = 0.034 * (1.0 - t * 0.50);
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

  // Plump, glowing rose-peach translucent bell sleeve flaring smoothly from shoulder to wrist!
  const sleevePts = 32;
  const radialSegs = 28;
  const frames = curve.computeFrenetFrames(sleevePts, false);
  const positions = [];
  const uvs = [];
  const waveAttr = [];
  const edgeAttr = [];
  const cavityAttr = [];
  const indices = [];

  for (let i = 0; i <= sleevePts; i++) {
    const t = i / sleevePts;
    const center = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const radius = 0.068 + 0.044 * Math.pow(t, 1.35) + 0.016 * Math.sin(t * Math.PI);

    for (let j = 0; j <= radialSegs; j++) {
      const u = j / radialSegs;
      const theta = u * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      const cuffRuffle = Math.pow(t, 2.6) * 0.012 * Math.sin(theta * 5.0);
      const r = radius + cuffRuffle;

      positions.push(
        center.x + (N.x * cosT + B.x * sinT) * r,
        center.y + (N.y * cosT + B.y * sinT) * r,
        center.z + (N.z * cosT + B.z * sinT) * r
      );
      uvs.push(u, t);
      waveAttr.push(Math.pow(t, 1.8) * 0.30);
      edgeAttr.push(Math.min(1.0, Math.pow(t, 2.8) * 0.95 + 0.16));
      cavityAttr.push(0.55 + 0.35 * Math.sin(theta * 5.0));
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
  sleeveGeo.setAttribute('aCavity', new THREE.Float32BufferAttribute(cavityAttr, 1));
  sleeveGeo.setIndex(indices);
  sleeveGeo.computeVertexNormals();

  const sleeveBack = new THREE.Mesh(sleeveGeo, glassBackMat);
  sleeveBack.renderOrder = 2;
  const sleeveFront = new THREE.Mesh(sleeveGeo, glassFrontMat);
  sleeveFront.renderOrder = 15;
  pivot.add(sleeveBack, sleeveFront);

  const wrist = new THREE.Mesh(new THREE.SphereGeometry(0.028, 14, 12), skinMaterial);
  const endPt = curve.getPointAt(1.0);
  wrist.position.copy(endPt);
  pivot.add(wrist);

  const hand = buildHandGroup(skinMaterial, sideSign);
  hand.position.copy(endPt).add(new THREE.Vector3(sideSign * 0.032, -0.010, 0.010));
  hand.rotation.set(0.52, sideSign * -0.18, sideSign * -0.20);
  pivot.add(hand);

  return pivot;
}

export function buildBodyParts({
  innerBodyMat,
  glassShellFrontMat,
  glassShellBackMat,
  cloakFrontMat,
  cloakBackMat,
}) {
  const root = new THREE.Group();
  const skinMaterial = createPorcelainSkinMaterial();

  // 1. Inner Cosmic Crystal Torso + Blown-Glass Chamber Shell
  const torsoGeo = buildTorsoGeometry(0.94);
  const torsoMesh = new THREE.Mesh(torsoGeo, innerBodyMat);
  torsoMesh.renderOrder = 4;
  root.add(torsoMesh);

  const torsoGlassGeo = ensureGlassAttributes(buildTorsoGeometry(1.12), 0.0, 0.14, 0.7);
  const torsoGlassFront = new THREE.Mesh(torsoGlassGeo, glassShellFrontMat);
  torsoGlassFront.renderOrder = 14;
  root.add(torsoGlassFront);

  // 2. Plump Crystal-Bubble Thighs + Pointed Glass Ankle Petals + Soft Porcelain Feet
  const thighGeo = buildThighGeometry();
  const thighGlassGeo = ensureGlassAttributes(thighGeo.clone(), 0.0, 0.24, 0.72);
  thighGlassGeo.scale(1.08, 1.02, 1.08);
  const cuffGeo = buildAnklePetalCuff();

  const legSpecs = [
    { x: -0.155, z: 0.045, rotZ: 0.08, footRotY: 0.28 },
    { x:  0.158, z: -0.015, rotZ: -0.07, footRotY: -0.14 },
  ];

  const legs = [];
  for (const spec of legSpecs) {
    const legGroup = new THREE.Group();
    legGroup.position.set(spec.x, 0.16, spec.z);
    legGroup.rotation.z = spec.rotZ;

    const thighInner = new THREE.Mesh(thighGeo, innerBodyMat);
    thighInner.renderOrder = 4;

    const thighGlass = new THREE.Mesh(thighGlassGeo, glassShellFrontMat);
    thighGlass.renderOrder = 14;

    const cuffMesh = new THREE.Mesh(cuffGeo, glassShellFrontMat);
    cuffMesh.renderOrder = 15;

    legGroup.add(thighInner, thighGlass, cuffMesh);
    root.add(legGroup);
    legs.push(legGroup);

    const foot = buildFootGroup(skinMaterial);
    foot.position.set(spec.x * 1.06, 0.0, spec.z + 0.015);
    foot.rotation.y = spec.footRotY;
    root.add(foot);
  }

  // 3. Plump Opalescent Bell-Sleeves & Dainty Open Hands
  const leftArm = buildArmAssembly({
    sideSign: -1,
    innerMaterial: innerBodyMat,
    glassFrontMat: cloakFrontMat || glassShellFrontMat,
    glassBackMat: cloakBackMat || glassShellBackMat,
    skinMaterial,
  });
  leftArm.position.set(-0.125, 1.14, 0.06);
  leftArm.rotation.set(0.08, -0.06, 0.05);

  const rightArm = buildArmAssembly({
    sideSign: 1,
    innerMaterial: innerBodyMat,
    glassFrontMat: cloakFrontMat || glassShellFrontMat,
    glassBackMat: cloakBackMat || glassShellBackMat,
    skinMaterial,
  });
  rightArm.position.set(0.125, 1.14, 0.02);
  rightArm.rotation.set(0.02, 0.08, 0.20);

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
