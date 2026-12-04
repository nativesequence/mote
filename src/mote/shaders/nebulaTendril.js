import * as THREE from 'three';

const vertexShader = /* glsl */ `
  attribute float aTipFactor;

  uniform float uTime;
  uniform float uSway;
  uniform float uEnergy;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;
  varying float vTip;

  void main() {
    vTip = aTipFactor;
    vec3 pos = position;
    vec3 nrm = normal;

    // Gentle aquatic/cosmic floating undulation stronger toward the glowing golden tips
    float t = uTime * 1.45;
    float w1 = sin(t + pos.y * 3.8 + pos.x * 2.5) * 0.032 * uSway;
    float w2 = cos(t * 0.82 - pos.z * 3.4 + pos.y * 2.2) * 0.022 * uSway;
    float tipWeight = aTipFactor * aTipFactor;
    pos.y += w1 * tipWeight * (1.0 + uEnergy * 0.5);
    pos.x += w2 * tipWeight * (1.0 + uEnergy * 0.5);

    vLocalPos = pos;
    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * nrm);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uEnergy;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;
  varying float vTip;

  vec3 hash33(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx) * p.zyx);
  }

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }

  float noise3D(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);
    return mix(mix(nx00, nx10, f.y), mix(nx01, nx11, f.y), f.z);
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3D(p);
      p = p * 2.02 + vec3(9.2, 5.7, 3.1);
      a *= 0.5;
    }
    return v;
  }

  vec3 starField(vec3 p, float scale, float seed, float time) {
    vec3 sp = p * scale + seed;
    vec3 cell = floor(sp);
    vec3 local = fract(sp) - 0.5;
    vec3 rnd = hash33(cell + seed);
    float dist = length(local - (rnd - 0.5) * 0.62);
    float size = mix(0.03, 0.095, pow(max(rnd.x, 1e-4), 2.8));
    float twinkle = 0.68 + 0.32 * sin(time * (2.2 + rnd.y * 3.5) + rnd.z * 6.2831);
    float mask = step(0.54, rnd.z);
    float core = smoothstep(size, 0.0, dist);
    float halo = smoothstep(size * 3.0, 0.0, dist) * 0.32;
    vec3 tint = mix(vec3(0.65, 0.92, 1.55), vec3(1.65, 1.15, 0.62), rnd.y);
    return tint * (core * 1.65 + halo) * twinkle * mask;
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float NdotV = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(max(1.0 - NdotV, 1e-4), 2.25);
    float sharpRim = pow(max(1.0 - NdotV, 1e-4), 4.6);

    vec3 viewRay = normalize(vWorldPos - cameraPosition);
    vec3 refracted = refract(viewRay, N, 0.78);
    if (length(refracted) < 0.001) refracted = viewRay;

    vec3 p = vLocalPos * 3.2 + refracted * 0.25 + vec3(-uTime * 0.08, uTime * 0.05, 0.0);
    float n1 = fbm(p);
    float n2 = fbm(p * 1.7 + vec3(n1 * 1.4));

    // Exact M2 cosmic tendril palette: royal indigo base -> electric magenta & sky cyan mid -> glowing golden tips!
    vec3 indigoBase = vec3(0.06, 0.04, 0.22);
    vec3 royalViolet = vec3(0.28, 0.10, 0.56);
    vec3 electricPink = vec3(0.88, 0.22, 0.66);
    vec3 skyCyan = vec3(0.18, 0.62, 1.25);
    vec3 warmGoldTip = vec3(1.95, 1.05, 0.42);

    vec3 col = mix(indigoBase, royalViolet, smoothstep(0.18, 0.75, n1));
    col = mix(col, electricPink, smoothstep(0.40, 0.85, n2) * 0.82);
    col += skyCyan * pow(max(n1 * n2, 1e-4), 1.6) * 1.15;

    // Luminous translucent amber-gold tips matching M2 turnaround sheet!
    float tipGlow = smoothstep(0.55, 1.0, vTip);
    col = mix(col, warmGoldTip, tipGlow * 0.72);
    col += warmGoldTip * tipGlow * fresnel * 0.88;

    // Volumetric twinkling stars suspended inside the tendrils
    col += starField(vLocalPos + refracted * 0.12, 11.5, 2.1, uTime) * 0.95;
    col += starField(vLocalPos + refracted * 0.28, 19.0, 9.7, uTime) * 0.72;

    // Juicy backlit translucent jelly-glass Fresnel rim
    vec3 rimCol = mix(vec3(0.92, 0.48, 1.05), vec3(1.55, 0.96, 0.58), tipGlow);
    col += rimCol * fresnel * (0.68 + uEnergy * 0.32);
    col += vec3(1.45, 1.25, 1.35) * sharpRim * 0.72;

    // Glossy specular sheen
    vec3 L = normalize(vec3(-0.4, 0.85, 0.55));
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 1e-4), 72.0) * 0.65;
    col += vec3(1.2, 1.08, 1.3) * spec;

    float alpha = clamp(0.82 + fresnel * 0.16, 0.78, 0.98);
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(5.2)), alpha);
  }
`;

export function createNebulaTendrilMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSway: { value: 1.0 },
      uEnergy: { value: 0.2 },
    },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: true,
    side: THREE.FrontSide,
  });
}
