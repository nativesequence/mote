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

    // Tight dramatic MOTE.png spiral vortex inside the translucent left hood dome
    float twist = 7.4 * log(r + 0.065);
    float spiralAngle = angle + twist - spin;

    float armPrimary   = pow(max(0.5 + 0.5 * cos(spiralAngle * 2.0), 1e-4), 2.8);
    float armSecondary = pow(max(0.5 + 0.5 * cos(spiralAngle * 4.0 + 0.8), 1e-4), 3.8);

    vec2 nebCoord = vec2(cos(spiralAngle) * r, sin(spiralAngle) * r) * 4.4;
    float n = fbm(nebCoord + vec2(spin * 0.12, -spin * 0.08));
    float dustLane = smoothstep(0.24, 0.78, fbm(nebCoord * 2.2 + 4.2));

    float radialFade = smoothstep(1.0, 0.14, r);
    float core = exp(-r * r * 22.0);
    float innerHalo = exp(-r * 4.6);

    // Deep cosmic obsidian dust lanes give crisp contrast inside the glass hood!
    vec3 darkDust    = vec3(0.008, 0.012, 0.036);
    vec3 colCore     = vec3(2.45, 1.65, 0.86);
    vec3 colWarmArm  = vec3(1.05, 0.52, 0.22);
    vec3 colCyanArm  = vec3(0.16, 0.58, 1.08);
    vec3 colCobalt   = vec3(0.06, 0.16, 0.42);

    vec3 armColor = mix(colWarmArm, colCyanArm, smoothstep(0.14, 0.58, r));
    armColor = mix(armColor, colCobalt, smoothstep(0.62, 0.96, r));

    float armMask = (armPrimary * 0.95 + armSecondary * 0.48) * (0.48 + 0.80 * n);
    armMask *= mix(0.20, 1.32, dustLane);

    vec3 col = darkDust;
    col += armColor * armMask * radialFade * 1.48;
    col += colWarmArm * innerHalo * 0.65;
    col += colCore * core * 1.32;

    vec2 starGrid = floor(p * 18.0);
    float starRnd = hash21(starGrid);
    vec2 starLocal = fract(p * 18.0) - 0.5;
    float starDot = smoothstep(0.12, 0.0, length(starLocal)) * step(0.83, starRnd);
    col += vec3(1.3, 1.25, 1.45) * starDot * radialFade;

    col *= uIntensity;
    float discAlpha = smoothstep(1.0, 0.34, r) * 0.90;
    float lightAlpha = clamp((core + innerHalo * 0.68 + armMask * radialFade * 0.98), 0.0, 1.0);
    float alpha = clamp(max(discAlpha * (0.58 + 0.42 * armPrimary), lightAlpha) * smoothstep(1.0, 0.72, r), 0.0, 0.97);

    if (alpha < 0.01) discard;
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(6.0)), alpha);
  }
`;

export function createSpiralGalaxyMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSpinSpeed: { value: 0.24 },
      uIntensity: { value: 1.08 },
    },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    side: THREE.DoubleSide,
  });
}
