import * as THREE from 'three';

const vertexShader = /* glsl */ `
  attribute float aWaveWeight;
  attribute float aEdgeGlow;
  attribute float aCavity;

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
  varying float vCavity;

  void main() {
    vUv = uv;
    vEdgeGlow = aEdgeGlow;
    vWaveWeight = aWaveWeight;
    vCavity = aCavity;

    vec3 pos = position;
    vec3 nrm = normal;

    if (uWaveAmp > 0.0001 && aWaveWeight > 0.001) {
      float t = uTime * uWaveSpeed;
      float angle = atan(pos.z, pos.x);

      float w1 = sin(angle * 3.0 - t * 1.25 + pos.y * 2.6);
      float w2 = cos(angle * 5.0 + t * 0.88 - pos.y * 3.8) * 0.45;
      float w3 = sin(pos.x * 3.2 - t * 1.45 + pos.z * 2.1) * 0.35;
      float combined = (w1 + w2 + w3) * uWaveAmp * aWaveWeight;

      float sway = sin(t * 0.78 - pos.y * 1.35) * uBreeze * aWaveWeight;
      float rippleDisp = sin(pos.y * 9.0 - uRipple * 12.0) * exp(-uRipple * 2.4) * 0.042 * aWaveWeight;

      pos += nrm * (combined + rippleDisp);
      pos.x -= sway;
      pos.z += sway * 0.3;

      nrm = normalize(nrm + vec3(w2 * 0.14, 0.0, w1 * 0.14) * aWaveWeight);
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
  uniform float uSpecScale;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;
  varying vec2 vUv;
  varying float vEdgeGlow;
  varying float vWaveWeight;
  varying float vCavity;

  // Lush blown-glass thin-film iridescence matched directly to MOTE.png:
  // rose-pink quartz, warm apricot-peach gold, periwinkle-lilac, and liquid sky-cyan
  vec3 thinFilmMote(float cosTheta, float shift, float cavity) {
    float phase = (1.0 - cosTheta) * 3.6 + shift;
    vec3 roseQuartz = vec3(0.76, 0.34, 0.48);
    vec3 warmPeach  = vec3(0.92, 0.56, 0.36);
    vec3 skyCyan    = vec3(0.28, 0.54, 0.82);
    vec3 royalLilac = vec3(0.42, 0.30, 0.68);

    float s1 = 0.5 + 0.5 * sin(phase * 1.9);
    float s2 = 0.5 + 0.5 * cos(phase * 1.55 + 0.85);
    float s3 = 0.5 + 0.5 * sin(phase * 2.75 - 1.1);

    vec3 c = mix(royalLilac, roseQuartz, s1);
    c = mix(c, warmPeach, s2 * 0.66);
    // Cool liquid cyan-lavender collects inside deep cloak flute valleys (MOTE.png signature!)
    c = mix(c, skyCyan, clamp(s3 * 0.38 + (1.0 - cavity) * 0.42, 0.0, 0.72));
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

    // Physical thick-glass Fresnel bands: clear interior, refractive mid-band, blazing liquid rim
    float fresnelMid   = pow(max(1.0 - NdotV, 1e-4), 1.9);
    float fresnelSharp = pow(max(1.0 - NdotV, 1e-4), 4.2);
    float glassBodyBand = smoothstep(0.10, 0.52, 1.0 - NdotV) * (1.0 - fresnelSharp * 0.7);

    float filmShift = vLocalPos.y * 1.35 + vLocalPos.x * 0.95 + sin(uTime * 0.3 + vLocalPos.z * 2.2) * 0.18;
    vec3 irid = thinFilmMote(NdotV, filmShift, vCavity);

    // Sculptural 3-point liquid glass speculars matching MOTE.png's juicy glossy dome & folds
    vec3 LKey  = normalize(vec3(-0.38, 0.86, 0.54));
    vec3 LFill = normalize(vec3(0.74, 0.42, 0.48));
    vec3 LRim  = normalize(vec3(-0.62, -0.25, -0.74));
    vec3 LLow  = normalize(vec3(0.25, -0.78, 0.55));

    vec3 HKey  = normalize(LKey + V);
    vec3 HFill = normalize(LFill + V);
    vec3 HRim  = normalize(LRim + V);
    vec3 HLow  = normalize(LLow + V);

    float specSharp  = pow(max(dot(N, HKey),  1e-4), 96.0);
    float specSilky  = pow(max(dot(N, HKey),  1e-4), 16.0) * 0.24;
    float specFill   = pow(max(dot(N, HFill), 1e-4), 32.0) * 0.28;
    float specRim    = pow(max(dot(N, HRim),  1e-4), 18.0) * 0.34;
    float specBounce = pow(max(dot(N, HLow),  1e-4), 12.0) * 0.22;

    // Crucial Pixar/Octane optical glass trick:
    // Thick curved glass absorbs/refracts a subtle cool-violet/indigo shadow right inside folds & flutes,
    // making the bright rose-peach speculars and hem caustics POP off the warm taupe studio!
    vec3 refractionTint = mix(vec3(0.11, 0.09, 0.20), vec3(0.22, 0.14, 0.28), vCavity);
    vec3 baseGlass = mix(refractionTint, irid, 0.45 + 0.45 * uIridescence);

    // Warm peach-amber caustic pooling along the scalloped cloak lobes & thick curled hood lip (MOTE.png!)
    float edgeBand = smoothstep(0.14, 1.0, vEdgeGlow);
    vec3 warmCaustic = mix(vec3(1.05, 0.58, 0.38), vec3(0.95, 0.52, 0.68), 0.32 + 0.32 * sin(vLocalPos.x * 3.8 + vLocalPos.y * 2.0));
    float causticBoost = edgeBand * (0.48 + 0.62 * fresnelMid);

    // Warm internal radiance picked up from MOTE's belly star core
    float distCore = length(vWorldPos - uCoreWorldPos);
    float coreGlow = exp(-distCore * 2.0) * uCorePulse;
    vec3 coreLight = vec3(0.88, 0.42, 0.22) * coreGlow * 0.38;

    // Joyful click iridescence ripple
    float rippleGlow = exp(-uRipple * 2.2) * (0.5 + 0.5 * sin(vLocalPos.y * 10.0 - uRipple * 14.0)) * 0.42;

    // Compose rich sculptural blown-glass color
    vec3 col = mix(baseGlass * 0.55, refractionTint, glassBodyBand * 0.42 * (1.0 - vCavity * 0.55));
    col += irid * fresnelMid * (0.46 + 0.32 * vCavity);
    col += irid * fresnelSharp * (0.86 * uRimBoost);
    col += warmCaustic * causticBoost * 0.82;
    col += coreLight;

    // Crisp glossy liquid-glass specular ribbons scaled per surface (eliminates harsh vertical bar on cylindrical chest!)
    col += (vec3(1.08, 0.95, 0.96) * specSharp
      + vec3(0.66, 0.48, 0.54) * specSilky
      + vec3(0.56, 0.48, 0.82) * specFill
      + vec3(0.82, 0.52, 0.38) * specRim
      + vec3(0.72, 0.46, 0.42) * specBounce) * uSpecScale;
    col += irid * rippleGlow;

    // Embedded starlight stardust pinpoints sparkling inside the billowing translucent skirt
    vec3 sp = vLocalPos * 20.0;
    vec3 cell = floor(sp);
    vec3 local = fract(sp) - 0.5;
    vec3 rnd = hash33(cell);
    float dSpark = length(local - (rnd - 0.5) * 0.58);
    float sparkle = smoothstep(0.085, 0.0, dSpark) * step(0.91, rnd.z) * (0.55 + 0.45 * sin(uTime * 3.2 + rnd.x * 30.0));
    col += vec3(1.25, 0.94, 0.74) * sparkle * (0.28 + 0.72 * vWaveWeight);

    // Sculptural opacity: crystal-clear center so cosmic skin & golden orrery pop, lush volume on flutes & scalloped hem!
    float alpha = uBaseOpacity
      + glassBodyBand * 0.22 * (1.0 - vCavity * 0.45)
      + fresnelMid * 0.42
      + fresnelSharp * 0.34
      + edgeBand * 0.36
      + (specSharp * 0.44 + specSilky * 0.14) * uSpecScale;

    if (uIsBackPass > 0.5) {
      // Back pass provides deep translucent interior glow & shadow folds behind MOTE's body
      col = mix(col, warmCaustic * 0.68, edgeBand * 0.35);
      col *= mix(0.78, 0.96, uDarkMode);
      alpha *= 0.56;
    } else {
      col *= mix(1.0, 1.18, uDarkMode);
    }

    alpha = clamp(alpha, 0.03, 0.94);
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(6.0)), alpha);
  }
`;

export function createIridescentGlassMaterial({
  side = THREE.FrontSide,
  isBackPass = false,
  baseOpacity = 0.055,
  rimBoost = 1.08,
  iridescence = 0.92,
  waveAmp = 0.024,
  waveSpeed = 1.12,
  breeze = 0.020,
  specScale = 1.0,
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
      uCoreWorldPos: { value: new THREE.Vector3(0, 0.82, 0.25) },
      uCorePulse: { value: 1.0 },
      uSpecScale: { value: specScale },
    },
    vertexShader,
    fragmentShader,
    side,
    transparent: true,
    depthWrite: false,
    depthTest: true,
  });
}
