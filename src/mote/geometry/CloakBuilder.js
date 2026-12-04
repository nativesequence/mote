import * as THREE from 'three';

/**
 * V5 Sculpted Fairy Hood — faithfully sculpted to docs/reference/MOTE.png:
 * - ONE smooth, continuous, slightly peaked glass bell-dome (ZERO top dimple/notch!)
 * - Snugly frames the dark cosmic face (~0.08 clearance over brow/right cheek, ~0.28 left chamber for spiral galaxy)
 * - Stops cleanly at chin/collarbone level (y ~ 1.40 in world space) with a thick curled translucent glass brim
 */
export function buildHoodGeometry() {
  const uSegs = 112;
  const vSegs = 56;

  const positions = [];
  const uvs = [];
  const waveAttr = [];
  const edgeAttr = [];
  const cavityAttr = [];
  const indices = [];

  for (let iv = 0; iv <= vSegs; iv++) {
    const v = iv / vSegs;
    // Smooth onset away from apex guarantees a 100% seamless liquid-glass crown with zero crease/dimple
    const awayFromPole = Math.pow(Math.sin(Math.min(1.0, v * 1.45) * Math.PI * 0.5), 1.6);

    // Final 11% curls gently inward into a thick blown-glass lip edge
    const lipT = Math.max(0, (v - 0.89) / 0.11);
    const vBody = Math.min(v, 0.89) / 0.89;

    for (let iu = 0; iu <= uSegs; iu++) {
      const u = iu / uSegs;
      const phi = (u - 0.5) * Math.PI * 2; // 0 = front (+z), +-PI = back (-z)

      // Align cowl opening with MOTE's charming 3/4 face pose
      const phiFace = phi - 0.12;
      const cosFace = Math.cos(phiFace);
      const frontPeak = Math.pow(Math.max(0, cosFace), 1.65); // hugs brow center in graceful gothic/bell arch
      const sideFactor = Math.abs(Math.sin(phiFace));
      const leftBias   = Math.max(0, -Math.sin(phiFace));     // viewer's left (-x): houses spiral galaxy!
      const rightBias  = Math.max(0, Math.sin(phiFace));
      const backBias   = Math.max(0, -cosFace);

      // Tight, graceful hood drape ending neatly at jawline/nape
      const maxTheta =
        0.37 * Math.PI * frontPeak +
        (0.70 * leftBias + 0.66 * rightBias + 0.74 * backBias) * Math.PI * (1.0 - frontPeak);

      const theta = Math.max(0.002, vBody * maxTheta);
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      // Symmetric crown radius for Y so the upper dome is ONE silky continuous bell-arch (zero double-bump notch!)
      const crownRadius = 0.44 + 0.10 * Math.pow(vBody, 1.1);
      // Horizontal flare expands gracefully outward on sides (extra room on left for the spiral galaxy!)
      let horizRadius = crownRadius
        + (0.155 * leftBias + 0.085 * rightBias + 0.07 * backBias) * Math.pow(vBody, 1.4) * awayFromPole
        + 0.085 * leftBias * Math.sin(vBody * Math.PI * 0.85) * awayFromPole;

      const flute = Math.sin(phiFace * 4.0 + 0.3);
      horizRadius += flute * 0.014 * Math.pow(vBody, 2.2) * awayFromPole;

      // Rolled thickened blown-glass cowl edge lip
      const lipOut  = Math.sin(lipT * Math.PI) * 0.020;
      const lipTuck = (1.0 - Math.cos(lipT * Math.PI)) * 0.024;
      horizRadius += lipOut - lipTuck;

      const yScale = 1.08;
      const zScale = 0.98 + 0.08 * Math.max(0, cosFace);

      let x = Math.sin(phi) * sinT * horizRadius;
      let y = cosT * (crownRadius + lipOut * 0.4 - lipTuck * 0.4) * yScale + 0.36;
      let z = Math.cos(phi) * sinT * horizRadius * zScale;

      // Sweep lower cheek cowls subtly forward & curl softly inward toward neck
      const rimZone = Math.pow(Math.max(0, (vBody - 0.55) / 0.45), 1.8);
      z += 0.085 * Math.pow(vBody, 1.7) * sideFactor - lipTuck * 0.5;
      y -= 0.055 * rimZone * sideFactor;
      x -= 0.055 * leftBias * rimZone;

      positions.push(x, y, z);
      uvs.push(u, v);

      waveAttr.push(Math.pow(vBody, 2.3) * (0.15 + 0.32 * sideFactor));
      const rimGlow = Math.pow(vBody, 3.0) * (0.68 + 0.32 * leftBias) + lipT * 0.55;
      edgeAttr.push(Math.min(1.0, rimGlow));
      cavityAttr.push(0.55 + 0.32 * flute + 0.15 * lipT);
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
 * V6 Voluminous Scalloped Jellyfish-Organza Cloak — sculpted directly after docs/reference/MOTE.png:
 * - 10 plump, soft, U-rounded glowing flower-petal scallops along the hem (zero sharp pointy corners!)
 * - Far-left trailing lobe curls into a soft hollow rounded organza cuff (MOTE.png lower-left!)
 */
export function buildCloakGeometry() {
  const uSegs = 180;
  const vSegs = 64;

  const positions = [];
  const uvs = [];
  const waveAttr = [];
  const edgeAttr = [];
  const cavityAttr = [];
  const indices = [];

  const frontGap = 0.56;

  for (let iv = 0; iv <= vSegs; iv++) {
    const v = iv / vSegs;

    for (let iu = 0; iu <= uSegs; iu++) {
      const u = iu / uSegs;
      const localGap = frontGap * (0.76 + 0.44 * Math.pow(v, 0.85));
      const phi = localGap + u * (Math.PI * 2 - localGap * 2);

      const lapelProximity = Math.exp(-Math.min(u, 1.0 - u) * 16.0);

      const sinP = Math.sin(phi);
      const cosP = Math.cos(phi);
      const isLeft  = Math.max(0, -sinP);
      const isRight = Math.max(0, sinP);

      const baseRadius = 0.155 + 0.42 * Math.pow(v, 1.08);

      // 10 plump, wide-rounded U-shaped organza scallop lobes with soft ruffled valleys!
      const lobeCount = 10.0;
      const lobeU = u * lobeCount;
      const petalArch = Math.pow(Math.abs(Math.sin(Math.PI * lobeU)), 0.36);
      const fluteWave = Math.cos(Math.PI * 2.0 * lobeU + Math.PI);

      const fluteAmp = (0.082 + 0.042 * isLeft) * Math.pow(v, 1.25);

      // Soft rounded wind-swept leftward bell (max x ~ -0.92, broad & plump — NEVER pointy!)
      const leftSweep = Math.sin(isLeft * Math.PI * 0.5) * 0.30 * Math.pow(v, 1.25);
      const rightBell = isRight * 0.18 * Math.pow(v, 1.20);

      const farLeftCuff = Math.pow(isLeft, 2.2) * Math.pow(v, 2.0);
      const cuffLiftY = farLeftCuff * 0.17;
      const cuffCurlZ = farLeftCuff * 0.16;

      const radius = baseRadius + fluteWave * fluteAmp + leftSweep + rightBell;

      // Soft plump petal drops + rounded upturned bottom edge roll
      const scallopDrop = Math.pow(v, 1.60) * (0.165 * petalArch);
      const hemLip = Math.pow(Math.max(0, (v - 0.82) / 0.18), 2.0);
      const hemRoll = hemLip * 0.032 * petalArch;

      const x = sinP * (radius + hemRoll) - Math.sin(isLeft * Math.PI * 0.5) * 0.08 * Math.pow(v, 1.35);
      let y = 1.19 - v * 0.84 - scallopDrop + cuffLiftY;
      const z = cosP * (baseRadius * 0.90 + fluteWave * fluteAmp * 0.94 + rightBell * 0.48) - 0.05 * v + cuffCurlZ;

      if (v < 0.12) {
        y += 0.015 * (1.0 - v / 0.12);
      }

      positions.push(x, y, z);
      uvs.push(u, v);

      waveAttr.push(Math.pow(v, 1.35) * (0.58 + 0.48 * isLeft));
      const hemGlow = Math.pow(v, 2.5) * (0.62 + 0.48 * petalArch);
      edgeAttr.push(Math.min(1.0, hemGlow + lapelProximity * 0.72));
      cavityAttr.push(0.5 + 0.46 * fluteWave);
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
 * V5 Sculpted S-Curved Floating Left Organza Wing-Fold (MOTE.png upper-left cape flutter above left forearm).
 * Compact, lushly curled silk ribbon with rounded rolled lip — zero sharp spikes!
 */
export function buildShoulderVeilGeometry() {
  const uSegs = 64;
  const vSegs = 28;

  const positions = [];
  const uvs = [];
  const waveAttr = [];
  const edgeAttr = [];
  const cavityAttr = [];
  const indices = [];

  for (let iv = 0; iv <= vSegs; iv++) {
    const v = iv / vSegs;
    for (let iu = 0; iu <= uSegs; iu++) {
      const u = iu / uSegs;
      const phi = 0.85 + u * (Math.PI * 1.28);

      const sinP = Math.sin(phi);
      const cosP = Math.cos(phi);
      const leftWing = Math.max(0, -sinP);

      // Graceful compact S-ribbon billowing out to x ~ -0.76 and curling softly UP into a rounded silk wave!
      const reach = 0.14 + v * (0.16 + 0.44 * leftWing);
      const sCurve = Math.sin(v * Math.PI * 1.35 - 0.25) * 0.12 * leftWing;
      const flute = Math.sin(u * Math.PI * 5.0);
      const ripple = flute * 0.042 * Math.pow(v, 1.2);
      // Soft rounded edge curl (prevents razor-thin bright laser edge)
      const tipCurl = Math.pow(Math.max(0, (v - 0.78) / 0.22), 2.0) * 0.045 * leftWing;

      const x = sinP * (reach + ripple) - leftWing * 0.08 * Math.pow(v, 1.3);
      const y = 1.19 - v * 0.30 + sCurve + tipCurl;
      const z = cosP * (reach * 0.56 + ripple * 0.55) - 0.13 * v + Math.sin(v * Math.PI) * 0.055 * leftWing;

      positions.push(x, y, z);
      uvs.push(u, v);
      waveAttr.push(Math.pow(v, 1.15) * (0.55 + 0.55 * leftWing));
      edgeAttr.push(Math.min(1.0, Math.pow(v, 2.8) * 0.92));
      cavityAttr.push(0.5 + 0.42 * flute);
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

export function createDualPassGlass(geometry, { backMaterial, frontMaterial, backOrder = 1, frontOrder = 16 }) {
  const group = new THREE.Group();
  const backMesh = new THREE.Mesh(geometry, backMaterial);
  backMesh.renderOrder = backOrder;
  const frontMesh = new THREE.Mesh(geometry, frontMaterial);
  frontMesh.renderOrder = frontOrder;
  group.add(backMesh, frontMesh);
  return { group, backMesh, frontMesh };
}
