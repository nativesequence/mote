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
  uniform float uPulse;
  uniform float uFlare;

  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    // Hot white-gold star heart + silky warm peach-rose corona in calibrated linear HDR
    float core = exp(-r * r * 30.0);
    float inner = exp(-r * 6.0);
    float corona = exp(-r * 2.8) * 0.42;

    float rayH = exp(-abs(p.y) * 26.0) * exp(-abs(p.x) * 2.8);
    float rayV = exp(-abs(p.x) * 26.0) * exp(-abs(p.y) * 2.8);
    float rays = (rayH + rayV) * 0.55 * uFlare;

    float angle = atan(p.y, p.x);
    float shimmer = 0.94 + 0.06 * sin(angle * 6.0 - uTime * 2.1);

    vec3 colCore = vec3(2.8, 2.15, 1.45);
    vec3 colGold = vec3(1.35, 0.58, 0.26);
    vec3 colRose = vec3(0.75, 0.22, 0.28);

    vec3 col = colCore * core;
    col += colGold * inner * 0.85 * shimmer;
    col += colRose * corona;
    col += vec3(1.55, 0.92, 0.52) * rays;

    col *= uPulse;
    float alpha = clamp((core + inner * 0.72 + corona * 0.55 + rays * 0.65) * smoothstep(1.0, 0.68, r), 0.0, 1.0);
    if (alpha < 0.008) discard;

    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(6.0)), alpha);
  }
`;

export function createSolarCoreBillboardMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPulse: { value: 1.0 },
      uFlare: { value: 0.85 },
    },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
}
