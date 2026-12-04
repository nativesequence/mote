import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uCoreWorldPos;
  uniform float uCorePulse;
  uniform float uBrightness;
  uniform float uIsHead;
  uniform float uStarDensity;

  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;
  varying vec3 vLocalPos;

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
    float nxy0 = mix(nx00, nx10, f.y);
    float nxy1 = mix(nx01, nx11, f.y);
    return mix(nxy0, nxy1, f.z);
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3D(p);
      p = p * 2.05 + vec3(13.1, 7.7, 5.3);
      a *= 0.5;
    }
    return v;
  }

  // Jewel-like sparkling 3D starfield matching MOTE.png's rich cosmic crystal skin!
  vec3 starLayer(vec3 p, float scale, float seed, float time, float densityBoost, float brightBoost) {
    vec3 sp = p * scale + seed;
    vec3 cell = floor(sp);
    vec3 local = fract(sp) - 0.5;
    vec3 rnd = hash33(cell + seed);

    vec3 starOffset = (rnd - 0.5) * 0.66;
    float dist = length(local - starOffset);

    float size = mix(0.022, 0.088, pow(max(rnd.x, 1e-4), 3.0));
    float twinkle = 0.72 + 0.28 * sin(time * (2.0 + rnd.y * 3.8) + rnd.z * 6.2831);
    float mask = step(1.0 - clamp(uStarDensity * densityBoost, 0.0, 0.94), rnd.z);

    float core = smoothstep(size, 0.0, dist);
    float halo = smoothstep(size * 3.0, 0.0, dist) * 0.30;
    float intensity = (core * 1.9 + halo) * twinkle * mask * brightBoost;

    // Brilliant starry palette: diamond ice-white, warm champagne gold, sapphire blue, soft rose
    vec3 starTint = mix(
      vec3(0.65, 0.90, 1.55),
      vec3(1.55, 1.12, 0.62),
      rnd.y
    );
    starTint = mix(starTint, vec3(1.45, 0.72, 1.15), step(0.80, rnd.x));
    starTint = mix(starTint, vec3(1.6, 1.55, 1.7), step(0.92, rnd.y));
    return starTint * intensity;
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float NdotV = clamp(dot(N, V), 0.0, 1.0);

    // Blown-glass Fresnel curve: deep obsidian center, crisp crystal-bubble reflections at edges!
    float fresnelMid   = pow(max(1.0 - NdotV, 1e-4), 2.3);
    float fresnelSharp = pow(max(1.0 - NdotV, 1e-4), 5.2);

    vec3 viewRay = normalize(vWorldPos - cameraPosition);
    vec3 refracted = refract(viewRay, N, 0.74);
    if (length(refracted) < 0.001) refracted = viewRay;

    float swirl = uTime * 0.045;
    mat2 rot = mat2(cos(swirl), -sin(swirl), sin(swirl), cos(swirl));
    vec3 baseCoord = vLocalPos * 3.1;
    baseCoord.xz = rot * baseCoord.xz;

    vec3 nebPos1 = baseCoord + refracted * 0.22;
    vec3 nebPos2 = baseCoord * 1.75 + refracted * 0.50 + vec3(0.0, -uTime * 0.03, uTime * 0.025);

    float n1 = fbm(nebPos1);
    float n2 = fbm(nebPos2 + vec3(n1 * 1.55));
    float ridge = pow(max(clamp(1.0 - abs(n2 * 2.0 - 1.0), 0.0, 1.0), 1e-4), 3.0);
    float filament = pow(max(clamp(1.0 - abs(n1 * 2.0 - 1.0), 0.0, 1.0), 1e-4), 4.2);

    // Ultra-rich obsidian-indigo & jewel-sapphire-violet nebula core (matched directly to MOTE.png's crystal skin!)
    vec3 deepObsidian  = vec3(0.0015, 0.0012, 0.008);
    vec3 midnightBlue  = vec3(0.010, 0.009, 0.046);
    vec3 jewelViolet   = vec3(0.056, 0.014, 0.125);
    vec3 magentaNebula = vec3(0.155, 0.026, 0.115);
    vec3 sapphireMist  = vec3(0.024, 0.088, 0.215);
    vec3 goldenDust    = vec3(0.32, 0.16, 0.06);

    vec3 col = mix(deepObsidian, midnightBlue, smoothstep(0.22, 0.78, n1));
    col = mix(col, jewelViolet, smoothstep(0.45, 0.85, n2) * 0.85);
    col += magentaNebula * ridge * 0.48;
    col += sapphireMist * pow(max(n1 * n2, 1e-4), 1.65) * 0.95;

    // Subtle swirling golden cosmic veins/filaments inside the body & thighs (exact MOTE.png detail!)
    col += goldenDust * filament * mix(0.68, 0.18, uIsHead) * (0.45 + 0.55 * smoothstep(0.4, 0.85, n2));

    // Dense 5-layer glittering parallax starfield (hero sparkle gems + fine cosmic stardust!)
    vec3 stars = vec3(0.0);
    stars += starLayer(vLocalPos + refracted * 0.06, 10.5, 1.3, uTime, 0.42, 1.25);
    stars += starLayer(vLocalPos + refracted * 0.16, 16.5, 7.9, uTime, 0.62, 1.05);
    stars += starLayer(vLocalPos + refracted * 0.28, 24.5, 19.4, uTime, 0.72, 0.90);
    stars += starLayer(vLocalPos + refracted * 0.42, 34.0, 31.7, uTime, 0.78, 0.72);
    stars += starLayer(vLocalPos + refracted * 0.58, 46.0, 47.2, uTime, 0.80, 0.55);
    col += stars * (0.82 + 0.35 * NdotV);

    // Warm internal amber-gold illumination radiating inside the crystal belly & plump glass thighs!
    float distToCore = length(vWorldPos - uCoreWorldPos);
    float coreInner = exp(-distToCore * distToCore * 13.5);
    float coreThighCaustic = exp(-distToCore * 2.9) * (0.35 + 0.65 * fresnelMid);
    vec3 coreLight = vec3(0.85, 0.36, 0.14) * (coreInner * 0.75 + coreThighCaustic * 0.36) * uCorePulse;
    col += coreLight * mix(1.0, 0.06, uIsHead);

    // Blown-glass skin reflections: rich obsidian center, crisp icy-blue & champagne-gold crystal edges (MOTE.png!)
    vec3 rimSky  = vec3(0.20, 0.32, 0.65);
    vec3 rimGold = vec3(0.76, 0.44, 0.24);
    vec3 rimRose = vec3(0.48, 0.18, 0.42);
    float warmMask = clamp(dot(N, normalize(vec3(0.52, -0.45, 0.55))) * 0.5 + 0.5, 0.0, 1.0);
    float topMask  = clamp(dot(N, normalize(vec3(-0.35, 0.85, 0.38))) * 0.5 + 0.5, 0.0, 1.0);

    vec3 glassRim = mix(rimSky, rimGold, warmMask * mix(0.82, 0.26, uIsHead));
    glassRim = mix(glassRim, rimRose, (1.0 - topMask) * 0.32);
    col += glassRim * fresnelMid * mix(0.68, 0.38, uIsHead);
    col += vec3(0.82, 0.80, 0.98) * fresnelSharp * 0.78;

    // Crisp liquid-crystal specular glints (sharp curved bubble reflections, never milky wash!)
    vec3 L1 = normalize(vec3(-0.48, 0.78, 0.66));
    vec3 H1 = normalize(L1 + V);
    float spec1 = pow(max(dot(N, H1), 1e-4), 180.0) * 0.88;

    vec3 L2 = normalize(vec3(0.66, 0.34, 0.58));
    vec3 H2 = normalize(L2 + V);
    float spec2 = pow(max(dot(N, H2), 1e-4), 88.0) * 0.32;

    vec3 L3 = normalize(vec3(-0.22, -0.62, 0.72));
    vec3 H3 = normalize(L3 + V);
    float spec3 = pow(max(dot(N, H3), 1e-4), 48.0) * 0.28 * (1.0 - uIsHead);

    col += vec3(1.12, 1.08, 1.22) * spec1;
    col += vec3(0.65, 0.72, 1.12) * spec2;
    col += vec3(1.05, 0.70, 0.44) * spec3;
    col *= uBrightness;

    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(6.0)), 1.0);
  }
`;

export function createInnerUniverseMaterial({ isHead = false, starDensity = 1.0 } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uCoreWorldPos: { value: new THREE.Vector3(0.04, 0.82, 0.24) },
      uCorePulse: { value: 1.0 },
      uBrightness: { value: 1.0 },
      uIsHead: { value: isHead ? 1.0 : 0.0 },
      uStarDensity: { value: starDensity },
    },
    vertexShader,
    fragmentShader,
    side: THREE.FrontSide,
    depthWrite: true,
    depthTest: true,
  });
}
