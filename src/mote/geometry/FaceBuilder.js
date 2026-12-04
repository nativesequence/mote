import * as THREE from 'three';
import { shapeInnerHeadVertex } from './BodyBuilder.js';

/**
 * Builds a contoured face-surface patch hugging the exact refined inner cosmic head surface.
 */
export function buildFacePatchGeometry() {
  const uSegs = 40;
  const vSegs = 28;
  const positions = [];
  const uvs = [];
  const indices = [];

  const azMin = -0.95;
  const azMax = 0.95;
  const elMin = -0.66;
  const elMax = 0.52;

  const v = new THREE.Vector3();

  for (let iv = 0; iv <= vSegs; iv++) {
    const tv = iv / vSegs;
    const el = elMin + tv * (elMax - elMin);
    const cosEl = Math.cos(el);
    const sinEl = Math.sin(el);

    for (let iu = 0; iu <= uSegs; iu++) {
      const tu = iu / uSegs;
      const az = azMin + tu * (azMax - azMin);
      const sinAz = Math.sin(az);
      const cosAz = Math.cos(az);

      const r = 0.36;
      v.set(r * cosEl * sinAz, r * sinEl, r * cosEl * cosAz);
      shapeInnerHeadVertex(v);

      const len = v.length() || 1;
      const offset = 0.011;
      v.addScaledVector(v, offset / len);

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
