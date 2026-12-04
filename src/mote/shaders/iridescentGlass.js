import * as THREE from 'three';

const vertexShader = /* glsl */ `
  attribute float aWaveWeight;
  attribute float aEdgeGlow;

  uniform float uTime;
  uniform float uWaveAmp;
  uniform float uWaveSpeed;
  uniform float uRipple;
  uniform float uBreeze;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;
  varying vec2 vUv;
  varying float vEdgeGlow;
  varying float vWaveWeight;

  void main() {
    vUv = uv;
    vEdgeGlow = aEdgeGlow;
    vWaveWeight = aWaveWeight;

    vec3 pos = position;
    vec3 nrm = normal;

    if (uWaveAmp > 0.0001 && aWaveWeight > 0.001) {
      float t = uTime * uWaveSpeed;
      float angle = atan(pos.z, pos.x);

      float w1 = sin(angle * 3.0 - t * 1.3 + pos.y * 2.8);
      float w2 = cos(angle * 5.0 + t * 0.9 - pos.y * 4.0) * 0.45;
      float w3 = sin(pos.x * 3.0 - t * 1.5 + pos.z * 2.2) * 0.35;
      float combined = (w1 + w2 + w3) * uWaveAmp * aWaveWeight;

      float sway = sin(t * 0.8 - pos.y * 1.3) * uBreeze * aWaveWeight;
      float rippleDisp = sin(pos.y * 9.0 - uRipple * 12.0) * exp(-uRipple * 2.4) * 0.04 * aWaveWeight;

      pos += nrm * (combined + rippleDisp);
      pos.x -= sway;
      pos.z += sway * 0.3;

      nrm = normalize(nrm + vec3(w2 * 0.12, 0.0, w1 * 0.12) * aWaveWeight);
    }

    vLocalPos = pos;
    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPos.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * nrm);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uIsBackPass;
  uniform float uBaseOpacity;
  uniform float uRimBoost;
  uniform float uIridescence;
  uniform float uDarkMode;
  uniform vec3 uCoreWorldPos;
  uniform float uCorePulse;
  uniform float uRipple;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;
  varying vec2 vUv;
  varying float vEdgeGlow;
  varying float vWaveWeight;

  // Linear-space thin-film iridescent glass spectrum matched to MOTE.png:
  // delicate rose-pearl, warm champagne-peach, opalescent lilac, and soft ice-aqua
  vec3 thinFilmLinear(float cosTheta, float shift) {
    float phase = (1.0 - cosTheta) * 3.3 + shift;
    vec3 pearlRose = vec3(0.62, 0.34, 0.42);
    vec3 champagneGold = vec3(0.66, 0.46, 0.30);
    vec3 softLilac = vec3(0.38, 0.34, 0.62);
    vec3 iceAqua = vec3(0.26, 0.46, 0.64);

    float s1 = 0.5 + 0.5 * sin(phase * 2.0);
    float s2 = 0.5 + 0.5 * cos(phase * 1.65 + 1.0);
    float s3 = 0.5 + 0.5 * sin(phase * 2.9 - 0.9);

    vec3 c = mix(softLilac, pearlRose, s1);
    c = mix(c, champagneGold, s2 * 0.64);
    c = mix(c, iceAqua, s3 * 0.32);
    return c;
  }

  vec3 hash33(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.xxy + p.yxx) * p.zyx);
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    if (!gl_FrontFacing) N = -N;

    vec3 V = normalize(cameraPosition - vWorldPos);
    float NdotV = clamp(abs(dot(N, V)), 0.0, 1.0);

    // Physical Schlick-style Fresnel: ultra-clear center, sculpted luminous glass rim
    float fresnelSoft = pow(1.0 - NdotV, 2.35);
    float fresnelSharp = pow(1.0 - NdotV, 4.8);

    float filmShift = vLocalPos.y * 1.25 + vLocalPos.x * 0.8 + sin(uTime * 0.32 + vLocalPos.z * 2.2) * 0.2;
    vec3 irid = thinFilmLinear(NdotV, filmShift);

    // Sculptural studio softbox speculars (creates photographic blown-glass folds!)
    vec3 LKey = normalize(vec3(-0.48, 0.82, 0.58));
    vec3 LFill = normalize(vec3(0.75, 0.38, 0.48));
    vec3 LRim = normalize(vec3(0.18, -0.32, -0.88));

    vec3 HKey = normalize(LKey + V);
    vec3 HFill = normalize(LFill + V);
    vec3 HRim = normalize(LRim + V);

    float specKey = pow(max(dot(N, HKey), 0.0), 82.0);
    float specBroad = pow(max(dot(N, HKey), 0.0), 18.0) * 0.16;
    float specFill = pow(max(dot(N, HFill), 0.0), 42.0) * 0.24;
    float specRim = pow(max(dot(N, HRim), 0.0), 22.0) * 0.22;

    // Subtle dark-glass edge refraction shadow on steep folds (makes clear glass look REAL against light backgrounds!)
    float foldDepth = smoothstep(0.08, 0.55, 1.0 - NdotV) * (1.0 - fresnelSharp);
    vec3 glassTint = mix(vec3(0.24, 0.20, 0.26), irid, uIridescence);

    // Warm internal glow picked up from MOTE's belly star core
    float distCore = length(vWorldPos - uCoreWorldPos);
    float coreGlow = exp(-distCore * 2.2) * uCorePulse;
    vec3 warmCoreTint = vec3(0.68, 0.34, 0.18) * coreGlow * 0.34;

    // Luminous pearlescent hem / rolled cowl lip glow (aEdgeGlow)
    float edgeBand = smoothstep(0.18, 1.0, vEdgeGlow);
    vec3 edgePearl = mix(vec3(0.78, 0.56, 0.48), vec3(0.68, 0.52, 0.78), 0.35 + 0.35 * sin(vLocalPos.x * 3.0));

    // Ripple iridescence on click
    float rippleGlow = exp(-uRipple * 2.2) * (0.5 + 0.5 * sin(vLocalPos.y * 10.0 - uRipple * 14.0)) * 0.35;

    // Compose calibrated linear color (stays below bloom threshold except crisp specular peaks!)
    vec3 col = glassTint * (0.34 + 0.52 * fresnelSoft - 0.10 * foldDepth);
    col += irid * fresnelSharp * (0.76 * uRimBoost);
    col += edgePearl * edgeBand * (0.38 + 0.42 * fresnelSoft);
    col += warmCoreTint;
    col += vec3(1.25, 1.15, 1.10) * specKey + vec3(0.62, 0.54, 0.56) * specBroad;
    col += vec3(0.58, 0.46, 0.72) * specFill;
    col += vec3(0.72, 0.48, 0.38) * specRim;
    col += irid * rippleGlow;

    // Smooth circular micro-starlight pinpoints embedded in the cloak gossamer (zero voxel squares!)
    vec3 sp = vLocalPos * 18.0;
    vec3 cell = floor(sp);
    vec3 local = fract(sp) - 0.5;
    vec3 rnd = hash33(cell);
    float dSpark = length(local - (rnd - 0.5) * 0.55);
    float sparkle = smoothstep(0.09, 0.0, dSpark) * step(0.94, rnd.z) * (0.5 + 0.5 * sin(uTime * 3.0 + rnd.x * 30.0));
    col += vec3(1.15, 0.86, 0.68) * sparkle * (0.25 + 0.55 * vWaveWeight);

    // Crystal-clear head-on alpha (~0.04-0.08) so inner cosmos & eyes stay sharp; lush opacity at grazing folds & rims
    float alpha = uBaseOpacity
      + fresnelSoft * 0.36
      + fresnelSharp * 0.34
      + edgeBand * 0.28
      + specKey * 0.48
      + specFill * 0.14;

    if (uIsBackPass > 0.5) {
      col *= mix(0.72, 0.92, uDarkMode);
      alpha *= 0.42;
    } else {
      col *= mix(1.0, 1.22, uDarkMode);
    }

    alpha = clamp(alpha, 0.02, 0.88);
    gl_FragColor = vec4(col, alpha);
  }
`;

export function createIridescentGlassMaterial({
  side = THREE.FrontSide,
  isBackPass = false,
  baseOpacity = 0.045,
  rimBoost = 1.0,
  iridescence = 0.88,
  waveAmp = 0.024,
  waveSpeed = 1.15,
  breeze = 0.020,
} = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uIsBackPass: { value: isBackPass ? 1.0 : 0.0 },
      uBaseOpacity: { value: baseOpacity },
      uRimBoost: { value: rimBoost },
      uIridescence: { value: iridescence },
      uWaveAmp: { value: waveAmp },
      uWaveSpeed: { value: waveSpeed },
      uBreeze: { value: breeze },
      uRipple: { value: 10.0 },
      uDarkMode: { value: 0.0 },
      uCoreWorldPos: { value: new THREE.Vector3(0, 0.86, 0.22) },
      uCorePulse: { value: 1.0 },
    },
    vertexShader,
    fragmentShader,
    side,
    transparent: true,
    depthWrite: false,
    depthTest: true,
  });
}
