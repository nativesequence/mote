import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uSpinSpeed;
  uniform float uIntensity;
  uniform float uCoreBacking;

  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = mat2(0.8, 0.6, -0.6, 0.8) * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float angle = atan(p.y, p.x);
    float spin = uTime * uSpinSpeed;

    // Dramatic warm golden-rose-violet spiral galaxy matching M2's glowing belly & floating magic orb!
    float twist = 6.4 * log(r + 0.072);
    float spiralAngle = angle + twist - spin;

    float armPrimary   = pow(max(0.5 + 0.5 * cos(spiralAngle * 2.0), 1e-4), 2.3);
    float armSecondary = pow(max(0.5 + 0.5 * cos(spiralAngle * 4.0 + 0.8), 1e-4), 3.4);

    vec2 nebCoord = vec2(cos(spiralAngle) * r, sin(spiralAngle) * r) * 4.0;
    float n = fbm(nebCoord + vec2(spin * 0.14, -spin * 0.10));
    float dustLane = smoothstep(0.22, 0.78, fbm(nebCoord * 2.1 + 4.2));

    float radialFade = smoothstep(1.0, 0.14, r);
    float core = exp(-r * r * 24.0);
    float innerHalo = exp(-r * 4.4);

    // Exact M2 belly galaxy palette: blazing gold heart -> fiery amber-rose arms -> rich magenta-violet -> deep indigo-cyan rim
    vec3 deepCosmic   = mix(vec3(0.02, 0.012, 0.065), vec3(0.11, 0.055, 0.24), smoothstep(0.15, 0.85, r));
    vec3 colCore      = vec3(2.25, 1.48, 0.62);
    vec3 colGoldArm   = vec3(1.48, 0.62, 0.16);
    vec3 colMagenta   = vec3(0.92, 0.18, 0.64);
    vec3 colBlueEdge  = vec3(0.22, 0.36, 0.94);

    vec3 armColor = mix(colGoldArm, colMagenta, smoothstep(0.14, 0.56, r));
    armColor = mix(armColor, colBlueEdge, smoothstep(0.54, 0.94, r));

    float armMask = (armPrimary * 0.98 + armSecondary * 0.44) * (0.48 + 0.82 * n);
    armMask *= mix(0.26, 1.30, dustLane);

    vec3 col = deepCosmic * uCoreBacking;
    col += armColor * armMask * radialFade * 1.42;
    col += colGoldArm * innerHalo * 0.52;
    col += colCore * core * 1.05;

    // Bright pinpoint golden & icy-white stars scattered across the spiral belly
    vec2 starGrid = floor(p * 18.0);
    float starRnd = hash21(starGrid);
    vec2 starLocal = fract(p * 18.0) - 0.5;
    float starDot = smoothstep(0.15, 0.0, length(starLocal)) * step(0.78, starRnd);
    col += vec3(1.65, 1.32, 1.12) * starDot * radialFade * (0.65 + 0.35 * sin(uTime * 3.8 + starRnd * 24.0));

    col *= uIntensity;
    float portalAlpha = smoothstep(1.0, 0.42, r) * 0.94 * uCoreBacking;
    float lightAlpha = clamp((core + innerHalo * 0.65 + armMask * radialFade * 0.96), 0.0, 1.0) * smoothstep(1.0, 0.70, r);
    float alpha = clamp(max(portalAlpha, lightAlpha), 0.0, 0.97);

    if (alpha < 0.01) discard;
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.8)), alpha);
  }
`;

export function createSpiralGalaxyMaterial({ additive = false, intensity = 0.88 } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSpinSpeed: { value: 0.34 },
      uIntensity: { value: intensity },
      uCoreBacking: { value: additive ? 0.0 : 1.0 },
    },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    side: THREE.DoubleSide,
  });
}
