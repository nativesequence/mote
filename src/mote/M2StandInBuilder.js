import * as THREE from 'three';
import { createNebulaTendrilMaterial } from './shaders/nebulaTendril.js';
import { createM2FaceMaterial } from './shaders/m2ExpressionFace.js';
import { createSpiralGalaxyMaterial } from './shaders/spiralGalaxy.js';
import { createInnerUniverseMaterial } from './shaders/innerUniverse.js';

/**
 * Custom soft Pixar velvety-plush fur skin shader for the M2 Explorer Stand-In
 * (warm ivory-cream plush with soft peach subsurface scattering & fuzzy velvet Fresnel rim).
 */
function createPlushFurMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uDarkMode: { value: 1.0 },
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

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.zyx + 31.32);
        return fract((p.x + p.y) * p.z);
      }

      void main() {
        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float NdotV = clamp(dot(N, V), 0.0, 1.0);

        // Fuzzy Pixar microfiber velvet sheen on grazing silhouette!
        float fuzzRim = pow(max(1.0 - NdotV, 1e-4), 2.15);

        vec3 LKey  = normalize(vec3( 0.55, 0.78, 0.58)); // warm golden magic-orb / key light
        vec3 LFill = normalize(vec3(-0.75, 0.35, 0.45)); // cool cosmic tendril lavender fill
        vec3 LRim  = normalize(vec3(-0.35, 0.55, -0.78));

        float wrapKey  = clamp((dot(N, LKey) + 0.48) / 1.48, 0.0, 1.0);
        float wrapFill = clamp((dot(N, LFill) + 0.35) / 1.35, 0.0, 1.0);
        float backRim  = clamp(dot(N, LRim), 0.0, 1.0);

        // Smooth warm velvety peach-ivory Pixar plush (no coarse blocky hash artifacts)
        vec3 shadowPlum  = vec3(0.20, 0.13, 0.21);
        vec3 midCream    = vec3(0.62, 0.48, 0.42);
        vec3 litIvory    = vec3(0.92, 0.78, 0.68);
        vec3 sssPeach    = vec3(0.78, 0.38, 0.28);

        vec3 col = mix(shadowPlum, midCream, smoothstep(0.0, 0.60, wrapKey));
        col = mix(col, litIvory, smoothstep(0.40, 1.0, wrapKey) * 0.84);

        // Warm peach subsurface glow along shadow terminator
        float td = (dot(N, LKey) - 0.10) * 3.0;
        col += sssPeach * exp(-(td * td)) * 0.24;

        // Cool violet bounce from cosmic head tendrils + soft warm golden velvet rim fuzz
        col += vec3(0.26, 0.16, 0.40) * wrapFill * 0.34;
        col += vec3(0.98, 0.80, 0.70) * fuzzRim * (0.44 + 0.32 * backRim);

        gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.2)), 1.0);
      }
    `,
    side: THREE.FrontSide,
  });
}

function buildCurvedHeadGeo() {
  const geo = new THREE.SphereGeometry(0.42, 56, 42);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const ny = v.y / 0.42;
    const cheek = 1.0 + 0.11 * Math.exp(-Math.pow((ny + 0.22) * 2.3, 2));
    v.x *= 1.09 * cheek;
    v.y *= 0.90;
    v.z *= 0.96 * cheek;
    if (v.z > 0) v.z += 0.032 * Math.exp(-Math.pow((ny + 0.12) * 2.4, 2));
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildM2FacePatchGeo() {
  const uSegs = 36;
  const vSegs = 28;
  const positions = [];
  const uvs = [];
  const indices = [];
  const v = new THREE.Vector3();

  for (let iv = 0; iv <= vSegs; iv++) {
    const tv = iv / vSegs;
    const el = -0.66 + tv * 1.24;
    for (let iu = 0; iu <= uSegs; iu++) {
      const tu = iu / uSegs;
      const az = -0.92 + tu * 1.84;
      const r = 0.42;
      v.set(r * Math.cos(el) * Math.sin(az), r * Math.sin(el), r * Math.cos(el) * Math.cos(az));
      const ny = v.y / 0.42;
      const cheek = 1.0 + 0.11 * Math.exp(-Math.pow((ny + 0.22) * 2.3, 2));
      v.x *= 1.09 * cheek;
      v.y *= 0.90;
      v.z *= 0.96 * cheek;
      if (v.z > 0) v.z += 0.032 * Math.exp(-Math.pow((ny + 0.12) * 2.4, 2));
      const len = v.length() || 1;
      v.addScaledVector(v, 0.011 / len);
      positions.push(v.x, v.y, v.z);
      uvs.push(tu, tv);
    }
  }
  for (let iv = 0; iv < vSegs; iv++) {
    for (let iu = 0; iu < uSegs; iu++) {
      const a = iv * (uSegs + 1) + iu;
      const b = (iv + 1) * (uSegs + 1) + iu;
      const c = (iv + 1) * (uSegs + 1) + (iu + 1);
      const d = iv * (uSegs + 1) + (iu + 1);
      indices.push(a, d, b, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds one sweeping plump teardrop cosmic head tendril with `aTipFactor` (0 base -> 1 glowing tip).
 */
function buildTendrilGeometry(controlPoints, maxRadius = 0.13) {
  const curve = new THREE.CatmullRomCurve3(controlPoints);
  const segs = 26;
  const radSegs = 16;
  const frames = curve.computeFrenetFrames(segs, false);
  const positions = [];
  const tips = [];
  const indices = [];

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const c = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    // Plump flame-petal teardrop thickness profile matching M2's cosmic head tendrils!
    const r = maxRadius * Math.sin(Math.pow(t, 0.62) * Math.PI * 0.96) * (1.0 - t * 0.25) + 0.004 * (1.0 - t);

    for (let j = 0; j <= radSegs; j++) {
      const theta = (j / radSegs) * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      // Slightly flattened fin-like cross-section
      positions.push(
        c.x + (N.x * cosT * 1.15 + B.x * sinT * 0.85) * r,
        c.y + (N.y * cosT * 1.15 + B.y * sinT * 0.85) * r,
        c.z + (N.z * cosT * 1.15 + B.z * sinT * 0.85) * r
      );
      tips.push(t);
    }
  }

  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < radSegs; j++) {
      const a = i * (radSegs + 1) + j;
      const b = (i + 1) * (radSegs + 1) + j;
      const c = (i + 1) * (radSegs + 1) + (j + 1);
      const d = i * (radSegs + 1) + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('aTipFactor', new THREE.Float32BufferAttribute(tips, 1));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * High-craft M2 — The Explorer visual stand-in.
 * Automatically displayed until `public/models/mote-m2.glb` is present or a .glb is dragged in.
 */
export function buildM2StandIn() {
  const root = new THREE.Group();
  root.name = 'M2ExplorerStandIn';

  const hitTargets = [];

  const plushMat = createPlushFurMaterial();
  const tendrilMat = createNebulaTendrilMaterial();
  const faceMat = createM2FaceMaterial();
  const bellyGalaxyMat = createSpiralGalaxyMaterial({ additive: false, intensity: 0.90 });
  const goggleLensMat = createInnerUniverseMaterial({ isHead: false, starDensity: 1.4 });

  const brassMat = new THREE.MeshStandardMaterial({
    color: '#d99a44',
    roughness: 0.28,
    metalness: 0.82,
  });
  const leatherMat = new THREE.MeshStandardMaterial({
    color: '#5a3826',
    roughness: 0.68,
    metalness: 0.06,
  });
  const leatherDarkMat = new THREE.MeshStandardMaterial({
    color: '#3a2218',
    roughness: 0.76,
    metalness: 0.05,
  });
  const scarfMat = new THREE.MeshStandardMaterial({
    color: '#cf7432',
    roughness: 0.86,
    metalness: 0.0,
  });
  const capeletMat = new THREE.MeshStandardMaterial({
    color: '#d89b60',
    roughness: 0.86,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
  const scrollMat = new THREE.MeshStandardMaterial({
    color: '#e6cfa8',
    roughness: 0.78,
    metalness: 0.0,
  });

  // 1. Plump Chibi Explorer Body & Legs
  const torsoGeo = new THREE.SphereGeometry(0.35, 42, 32);
  torsoGeo.scale(0.96, 1.15, 0.90);
  const torso = new THREE.Mesh(torsoGeo, plushMat);
  torso.position.set(0, 0.62, 0);
  root.add(torso);
  hitTargets.push(torso);

  // Glowing Swirling Spiral Galaxy Belly Window hugging front tummy!
  const bellyGeo = new THREE.SphereGeometry(0.332, 32, 24, -Math.PI * 0.27, Math.PI * 0.54, Math.PI * 0.27, Math.PI * 0.48);
  bellyGeo.scale(0.98, 1.14, 0.92);
  const bellyMesh = new THREE.Mesh(bellyGeo, bellyGalaxyMat);
  bellyMesh.position.set(0, 0.59, 0.028);
  bellyMesh.rotation.y = Math.PI * 0.5;
  bellyMesh.renderOrder = 6;
  root.add(bellyMesh);

  // Chubby Plush Legs + Chunky Stitched Leather Explorer Boots with Brass Buckles
  for (const sx of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.105, 0.30, 22), plushMat);
    leg.position.set(sx * 0.155, 0.28, 0.01);
    root.add(leg);

    const bootGroup = new THREE.Group();
    bootGroup.position.set(sx * 0.16, 0.0, 0.02);
    bootGroup.rotation.y = sx * -0.14;

    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.132, 0.128, 0.14, 24), leatherMat);
    cuff.position.y = 0.14;
    const toe = new THREE.Mesh(new THREE.SphereGeometry(0.135, 24, 18), leatherMat);
    toe.scale.set(0.98, 0.72, 1.24);
    toe.position.set(0, 0.085, 0.045);
    const sole = new THREE.Mesh(new THREE.CylinderGeometry(0.142, 0.148, 0.048, 24), leatherDarkMat);
    sole.scale.set(1.0, 1.0, 1.22);
    sole.position.set(0, 0.024, 0.032);
    // Brass explorer boot strap & buckle!
    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.132, 0.014, 8, 24), leatherDarkMat);
    strap.rotation.x = Math.PI * 0.5;
    strap.position.y = 0.155;
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.064, 0.028), brassMat);
    buckle.position.set(0, 0.155, 0.134);

    bootGroup.add(cuff, toe, sole, strap, buckle);
    root.add(bootGroup);
  }

  // 2. Knitted Orange-Ochre Neck Scarf, Sculpted Shoulder Capelet & Crossbody Explorer Strap
  const scarf1 = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.072, 16, 40), scarfMat);
  scarf1.rotation.x = Math.PI * 0.5;
  scarf1.position.set(0, 0.94, 0.02);
  const scarf2 = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.058, 14, 36), scarfMat);
  scarf2.rotation.set(Math.PI * 0.46, 0.1, 0.08);
  scarf2.position.set(0.01, 1.01, 0.03);
  // Sculpted curved shoulder shawl hugging upper torso/back without poking through right arm!
  const capeletGeo = new THREE.SphereGeometry(0.365, 28, 16, Math.PI * 0.72, Math.PI * 1.56, Math.PI * 0.16, Math.PI * 0.34);
  capeletGeo.scale(1.04, 1.08, 0.98);
  const capelet = new THREE.Mesh(capeletGeo, capeletMat);
  capelet.position.set(0, 0.69, 0.0);
  const collarBuckle = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.010, 8, 16), brassMat);
  collarBuckle.position.set(0.08, 0.89, 0.29);
  root.add(scarf1, scarf2, capelet, collarBuckle);

  // 3. Arms — Right hand relaxed at side, Left hand raised joyfully toward the floating magic orb!
  const rightArm = new THREE.Group();
  rightArm.position.set(-0.31, 0.82, 0.05);
  const rLimb = new THREE.Mesh(new THREE.CapsuleGeometry(0.084, 0.22, 12, 18), plushMat);
  rLimb.position.set(-0.06, -0.14, 0.02);
  rLimb.rotation.z = -0.30;
  rightArm.add(rLimb);
  root.add(rightArm);

  const leftArm = new THREE.Group();
  leftArm.position.set(0.28, 0.84, 0.08);
  const lLimb = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.28, 12, 18), plushMat);
  lLimb.position.set(0.14, 0.14, 0.10);
  lLimb.rotation.set(0.32, 0, -0.78);
  const lPalm = new THREE.Mesh(new THREE.SphereGeometry(0.088, 18, 14), plushMat);
  lPalm.scale.set(1.15, 0.65, 1.0);
  lPalm.position.set(0.28, 0.26, 0.19);
  leftArm.add(lLimb, lPalm);
  root.add(leftArm);

  // 4. Stitched Leather Explorer Backpack + Rolled Star-Map Scrolls + Brass Star Lantern!
  const backpack = new THREE.Group();
  backpack.position.set(-0.06, 0.64, -0.32);

  const packBody = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.24), leatherMat);
  packBody.position.y = 0;
  const packLid = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.10, 0.26), leatherDarkMat);
  packLid.position.set(0, 0.15, 0.01);
  // Two rolled parchment star-map scrolls strapped on top
  const scroll1 = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.34, 20), scrollMat);
  scroll1.rotation.z = Math.PI * 0.5;
  scroll1.position.set(0, 0.24, 0.02);
  const scroll2 = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.26, 18), scrollMat);
  scroll2.rotation.set(0.3, 0.2, 0.5);
  scroll2.position.set(-0.14, 0.26, -0.02);
  // Brass strap clasps
  for (const bx of [-0.11, 0.11]) {
    const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.055, 0.03), brassMat);
    clasp.position.set(bx, 0.08, -0.13);
    backpack.add(clasp);
  }
  // Dangling Brass Starlight Lantern on right side of backpack
  const lantern = new THREE.Group();
  lantern.position.set(-0.34, -0.16, 0.18);
  const lCap = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.07, 16), brassMat);
  lCap.position.y = 0.085;
  const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.082, 0.04, 16), brassMat);
  lBase.position.y = -0.075;
  const lGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.066, 0.058, 0.13, 16),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.55, 0.52) })
  );
  const lRing = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.008, 8, 16), brassMat);
  lRing.position.y = 0.14;
  lantern.add(lCap, lBase, lGlass, lRing);

  backpack.add(packBody, packLid, scroll1, scroll2, lantern);
  root.add(backpack);

  // 5. Head Pivot — Plush Head, 7-Expression Face, Brass Aviator Goggles & 7 Cosmic Nebula Tendrils!
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.05, 0.02);
  root.add(headPivot);

  const headMesh = new THREE.Mesh(buildCurvedHeadGeo(), plushMat);
  headMesh.position.set(0, 0.24, 0.02);
  headPivot.add(headMesh);
  hitTargets.push(headMesh);

  const faceMesh = new THREE.Mesh(buildM2FacePatchGeo(), faceMat);
  faceMesh.position.copy(headMesh.position);
  faceMesh.renderOrder = 8;
  headPivot.add(faceMesh);

  // Brass & Leather Explorer Aviator Goggles perched proudly on forehead!
  const goggles = new THREE.Group();
  goggles.position.set(0, 0.50, 0.16);
  goggles.rotation.x = -0.44;

  // Open-arc leather goggle strap wrapping around temples & back of head (never crossing front lenses!)
  const strapBand = new THREE.Mesh(new THREE.TorusGeometry(0.425, 0.030, 12, 42, Math.PI * 1.46), leatherDarkMat);
  strapBand.rotation.x = Math.PI * 0.5;
  strapBand.rotation.z = -Math.PI * 1.23;
  strapBand.position.set(0, -0.06, -0.17);
  goggles.add(strapBand);

  for (const sx of [-1, 1]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.142, 0.028, 14, 32), brassMat);
    rim.position.set(sx * 0.165, 0.02, 0.155);
    rim.rotation.y = sx * 0.28;

    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.152, 0.085, 28), leatherMat);
    cup.rotation.x = Math.PI * 0.5;
    cup.rotation.z = sx * -0.28;
    cup.position.set(sx * 0.165, 0.02, 0.122);

    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.125, 24, 18), goggleLensMat);
    lens.scale.set(1.0, 1.0, 0.35);
    lens.position.set(sx * 0.165, 0.02, 0.164);
    lens.rotation.y = sx * 0.28;

    goggles.add(rim, cup, lens);
  }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.038, 0.038), brassMat);
  bridge.position.set(0, 0.02, 0.17);
  goggles.add(bridge);
  headPivot.add(goggles);

  // 7 Sweeping Cosmic Nebula Head Tendrils (iconic M2 axolotl-flame silhouette!)
  const tendrilSpecs = [
    // Upper crown plume
    {
      r: 0.145,
      pts: [
        new THREE.Vector3(0.0, 0.54, -0.08),
        new THREE.Vector3(-0.08, 0.72, -0.22),
        new THREE.Vector3(-0.18, 0.80, -0.44),
        new THREE.Vector3(-0.24, 0.72, -0.58),
      ],
    },
    // Upper-left grand sweeping nebula flame
    {
      r: 0.165,
      pts: [
        new THREE.Vector3(-0.22, 0.44, -0.10),
        new THREE.Vector3(-0.46, 0.56, -0.26),
        new THREE.Vector3(-0.70, 0.58, -0.42),
        new THREE.Vector3(-0.84, 0.46, -0.48),
      ],
    },
    // Mid-left wide vibrant cosmic wing-tendril
    {
      r: 0.175,
      pts: [
        new THREE.Vector3(-0.30, 0.28, -0.08),
        new THREE.Vector3(-0.58, 0.26, -0.24),
        new THREE.Vector3(-0.84, 0.16, -0.36),
        new THREE.Vector3(-0.96, 0.02, -0.40),
      ],
    },
    // Lower-left golden-tipped tendril
    {
      r: 0.135,
      pts: [
        new THREE.Vector3(-0.28, 0.12, -0.12),
        new THREE.Vector3(-0.52, 0.02, -0.26),
        new THREE.Vector3(-0.72, -0.14, -0.34),
        new THREE.Vector3(-0.76, -0.28, -0.32),
      ],
    },
    // Back-center cosmic plume
    {
      r: 0.155,
      pts: [
        new THREE.Vector3(0.04, 0.34, -0.26),
        new THREE.Vector3(-0.08, 0.38, -0.54),
        new THREE.Vector3(-0.24, 0.30, -0.78),
        new THREE.Vector3(-0.32, 0.16, -0.88),
      ],
    },
    // Upper-right trailing cosmic tendril
    {
      r: 0.135,
      pts: [
        new THREE.Vector3(0.26, 0.42, -0.12),
        new THREE.Vector3(0.46, 0.48, -0.30),
        new THREE.Vector3(0.56, 0.38, -0.48),
        new THREE.Vector3(0.54, 0.22, -0.56),
      ],
    },
    // Lower-right cosmic ear-frill
    {
      r: 0.12,
      pts: [
        new THREE.Vector3(0.32, 0.22, -0.10),
        new THREE.Vector3(0.50, 0.16, -0.26),
        new THREE.Vector3(0.56, 0.02, -0.38),
        new THREE.Vector3(0.50, -0.12, -0.40),
      ],
    },
  ];

  for (const spec of tendrilSpecs) {
    const mesh = new THREE.Mesh(buildTendrilGeometry(spec.pts, spec.r), tendrilMat);
    mesh.renderOrder = 7;
    headPivot.add(mesh);
    hitTargets.push(mesh);
  }

  return {
    root,
    headPivot,
    leftArm,
    rightArm,
    lantern,
    hitTargets,
    materials: {
      plushMat,
      tendrilMat,
      faceMat,
      bellyGalaxyMat,
      goggleLensMat,
    },
  };
}
