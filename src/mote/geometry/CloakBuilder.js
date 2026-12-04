import * as THREE from 'three';

/**
 * Builds MOTE's seamless blown-glass fairy-cowl hood (MOTE.png canon):
 * - Zero crown pinch (smooth continuous dome apex!)
 * - Soft snugger framing above the forehead & curving dramatically outward-downward past the cheeks
 * - Delicate lower cowl ruffle/curl transitioning gracefully toward the shoulders
 */
export function buildHoodGeometry() {
  const uSegs = 96;
  const vSegs = 56;

  const positions = [];
  const uvs = [];
  const waveAttr = [];
  const edgeAttr = [];
  const indices = [];

  for (let iv = 0; iv <= vSegs; iv++) {
    const v = iv / vSegs;
    // Smooth fade-in from crown apex (0 at pole -> 1 away from pole) prevents ANY pole crease!
    const poleSmooth = Math.sin(Math.min(1.0, v * 2.2) * Math.PI * 0.5);

    for (let iu = 0; iu <= uSegs; iu++) {
      const u = iu / uSegs;
      const phi = (u - 0.5) * Math.PI * 2;
      const frontFactor = Math.pow(Math.max(0, Math.cos(phi)), 1.45);
      const sideFactor = Math.abs(Math.sin(phi));
      const leftBias = Math.max(0, -Math.sin(phi));

      // Draped cowl arch: hugs closer over forehead brow, sweeps gracefully low & wide around cheeks and nape
      const maxTheta =
        0.36 * Math.PI * frontFactor +
        0.74 * Math.PI * (1.0 - frontFactor) +
        0.09 * Math.PI * (1.0 - frontFactor) * (1.0 - sideFactor);

      const theta = Math.max(0.002, v * maxTheta);
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      // Seamless sculpted bell dome — snugger above head (matching MOTE.png proportions!)
      const baseRad = 0.44 + 0.135 * Math.pow(v, 0.9);
      const bellFlare = 0.145 * Math.pow(v, 1.85) * (0.42 + 0.58 * sideFactor);
      const leftGalaxyRoom = 0.085 * leftBias * Math.sin(v * Math.PI * 0.92) * poleSmooth;
      const cowlFold = 0.022 * Math.pow(v, 2.3) * Math.sin(phi * 4.0 + 0.5) * poleSmooth;

      const rimZone = Math.pow(Math.max(0, (v - 0.72) / 0.28), 2.0);
      const lipCurl = Math.sin(Math.max(0, (v - 0.84) / 0.16) * Math.PI) * 0.020;

      const radius = baseRad + bellFlare + leftGalaxyRoom + cowlFold + lipCurl;

      const yScale = 1.06 + 0.04 * (1.0 - v);
      const zScale = 0.97 + 0.09 * frontFactor;

      let x = Math.sin(phi) * sinT * radius;
      let y = cosT * radius * yScale + 0.39;
      let z = Math.cos(phi) * sinT * radius * zScale;

      // Drape the side cheek curtains gently forward & curled softly inward toward the collarbone
      const cheekDrape = Math.pow(v, 2.1) * sideFactor;
      z += 0.095 * cheekDrape;
      y -= 0.065 * rimZone * sideFactor;
      // Smooth leftward organic drape without offsetting the pole!
      x -= 0.055 * leftBias * rimZone + 0.025 * Math.sin(v * Math.PI);

      positions.push(x, y, z);
      uvs.push(u, v);

      waveAttr.push(Math.pow(v, 2.4) * (0.24 + 0.46 * sideFactor));
      edgeAttr.push(Math.pow(v, 3.8) * (0.68 + 0.32 * frontFactor));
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
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds MOTE's lush, voluminous, multi-lobed scalloped gossamer cloak/skirt (MOTE.png canon):
 * - Cleanly parted across the front center to frame the cosmic torso & belly solar orrery
 * - Deep organic billowing vertical glass folds & unmistakable rounded petal scallops along the bottom hem!
 */
export function buildCloakGeometry() {
  const uSegs = 128;
  const vSegs = 52;

  const positions = [];
  const uvs = [];
  const waveAttr = [];
  const edgeAttr = [];
  const indices = [];

  const frontGap = 0.58;

  for (let iv = 0; iv <= vSegs; iv++) {
    const v = iv / vSegs;

    for (let iu = 0; iu <= uSegs; iu++) {
      const u = iu / uSegs;
      const localGap = frontGap * (0.76 + 0.42 * Math.pow(v, 0.85));
      const phi = localGap + u * (Math.PI * 2 - localGap * 2);

      const lapelProximity = Math.exp(-Math.min(u, 1.0 - u) * 14.0);

      const sinP = Math.sin(phi);
      const cosP = Math.cos(phi);
      const isLeft = Math.max(0, -sinP);
      const isRight = Math.max(0, sinP);

      const baseRadius = 0.16 + 0.44 * Math.pow(v, 1.12);

      // Deep lush vertical drapery ripples (10 flowing glass organza pleats)
      const pleatWave = Math.sin(u * Math.PI * 10.0);
      const pleatDepth = (0.058 + 0.068 * isLeft) * Math.pow(v, 1.28);

      const leftBillow = isLeft * 0.48 * Math.pow(v, 1.42);
      const rightFlare = isRight * 0.22 * Math.pow(v, 1.32);

      const radius = baseRadius + pleatWave * pleatDepth + leftBillow + rightFlare;

      // Bold, unmistakable rounded flower-petal scallops along the lower hem matching MOTE.png!
      const petalPhase = Math.abs(Math.sin(u * Math.PI * 9.0));
      const scallopDrop = Math.pow(v, 1.9) * (0.145 * Math.pow(petalPhase, 0.65));
      // Gentle sweeping lift on the billowing outer-left train
      const leftLift = isLeft * 0.15 * Math.pow(v, 2.0);

      const x = sinP * radius - isLeft * 0.14 * Math.pow(v, 1.55);
      let y = 1.24 - v * 0.96 - scallopDrop + leftLift;
      const z = cosP * (baseRadius * 0.92 + pleatWave * pleatDepth * 0.85) - 0.05 * v;

      if (v < 0.14) {
        y += 0.02 * (1.0 - v / 0.14);
      }

      positions.push(x, y, z);
      uvs.push(u, v);

      waveAttr.push(Math.pow(v, 1.4) * (0.72 + 0.58 * isLeft));
      // Luminous pearlescent edge glow along every scalloped petal & front lapel
      const hemGlow = Math.pow(v, 3.6);
      edgeAttr.push(Math.min(1.0, hemGlow * 1.12 + lapelProximity * 0.80));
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
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function buildShoulderVeilGeometry() {
  const uSegs = 48;
  const vSegs = 22;

  const positions = [];
  const uvs = [];
  const waveAttr = [];
  const edgeAttr = [];
  const indices = [];

  for (let iv = 0; iv <= vSegs; iv++) {
    const v = iv / vSegs;
    for (let iu = 0; iu <= uSegs; iu++) {
      const u = iu / uSegs;
      const phi = 0.90 + u * (Math.PI * 1.38);

      const sinP = Math.sin(phi);
      const cosP = Math.cos(phi);
      const leftSweep = Math.max(0, -sinP);

      const reach = 0.16 + v * (0.24 + 0.46 * leftSweep);
      const ripple = Math.sin(u * Math.PI * 5.0) * 0.045 * Math.pow(v, 1.3);
      const curlUp = Math.sin(v * Math.PI * 1.18) * 0.12 * leftSweep;

      const x = sinP * (reach + ripple) - leftSweep * 0.14 * v;
      const y = 1.24 - v * 0.34 + curlUp - 0.03 * Math.cos(u * Math.PI * 4.0) * v;
      const z = cosP * (reach * 0.62 + ripple * 0.5) - 0.15 * v;

      positions.push(x, y, z);
      uvs.push(u, v);
      waveAttr.push(Math.pow(v, 1.2) * (0.65 + 0.65 * leftSweep));
      edgeAttr.push(Math.pow(v, 3.0));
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
