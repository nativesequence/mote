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

    // Dramatic multi-turn logarithmic spiral matching MOTE.png's hood galaxy
    float twist = 6.2 * log(r + 0.075);
    float spiralAngle = angle + twist - spin;

    float armPrimary = pow(0.5 + 0.5 * cos(spiralAngle * 2.0), 2.4);
    float armSecondary = pow(0.5 + 0.5 * cos(spiralAngle * 4.0 + 0.8), 3.6);

    vec2 nebCoord = vec2(cos(spiralAngle) * r, sin(spiralAngle) * r) * 4.2;
    float n = fbm(nebCoord + vec2(spin * 0.12, -spin * 0.08));
    float dustLane = smoothstep(0.26, 0.78, fbm(nebCoord * 2.1 + 4.2));

    float radialFade = smoothstep(1.0, 0.14, r);
    float core = exp(-r * r * 18.0);
    float innerHalo = exp(-r * 4.2);

    // Rich dark midnight backing behind the spiral arms so cyan/gold arms pop crisply even against light studio!
    vec3 darkDust = vec3(0.012, 0.015, 0.042);

    // Calibrated linear-space palette matching MOTE.png:
    // glowing cream-gold bulge -> warm amber inner arms -> sapphire-ice-cyan outer spiral ribbons
    vec3 colCore = vec3(2.25, 1.55, 0.82);
    vec3 colWarmArm = vec3(0.95, 0.48, 0.18);
    vec3 colCyanArm = vec3(0.14, 0.48, 0.92);
    vec3 colDeepBlue = vec3(0.06, 0.14, 0.36);

    vec3 armColor = mix(colWarmArm, colCyanArm, smoothstep(0.16, 0.62, r));
    armColor = mix(armColor, colDeepBlue, smoothstep(0.64, 0.96, r));

    float armMask = (armPrimary * 0.92 + armSecondary * 0.42) * (0.5 + 0.75 * n);
    armMask *= mix(0.25, 1.25, dustLane);

    vec3 col = darkDust;
    col += armColor * armMask * radialFade * 1.35;
    col += colWarmArm * innerHalo * 0.62;
    col += colCore * core * 1.25;

    // Crisp pinpoint stars within spiral arms
    vec2 starGrid = floor(p * 16.0);
    float starRnd = hash21(starGrid);
    vec2 starLocal = fract(p * 16.0) - 0.5;
    float starDot = smoothstep(0.12, 0.0, length(starLocal)) * step(0.84, starRnd);
    col += vec3(1.2, 1.15, 1.35) * starDot * radialFade;

    col *= uIntensity;
    // Normal alpha blend with rich dark cosmic disc fading smoothly at the outer rim
    float discAlpha = smoothstep(1.0, 0.36, r) * 0.86;
    float lightAlpha = clamp((core + innerHalo * 0.65 + armMask * radialFade * 0.95), 0.0, 1.0);
    float alpha = clamp(max(discAlpha * (0.55 + 0.45 * armPrimary), lightAlpha) * smoothstep(1.0, 0.74, r), 0.0, 0.96);

    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

export function createSpiralGalaxyMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uSpinSpeed: { value: 0.24 },
      uIntensity: { value: 1.05 },
    },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    side: THREE.DoubleSide,
  });
}
