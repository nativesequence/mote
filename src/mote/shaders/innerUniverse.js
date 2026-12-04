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

  // Razor-crisp glittering 3D volumetric starfield matching MOTE.png's rich starry interior!
  vec3 starLayer(vec3 p, float scale, float seed, float time, float densityBoost) {
    vec3 sp = p * scale + seed;
    vec3 cell = floor(sp);
    vec3 local = fract(sp) - 0.5;
    vec3 rnd = hash33(cell + seed);

    vec3 starOffset = (rnd - 0.5) * 0.66;
    float dist = length(local - starOffset);

    float size = mix(0.024, 0.068, pow(rnd.x, 3.2));
    float twinkle = 0.68 + 0.32 * sin(time * (1.8 + rnd.y * 3.8) + rnd.z * 6.2831);
    float mask = step(1.0 - clamp(uStarDensity * densityBoost, 0.0, 0.92), rnd.z);

    float core = smoothstep(size, 0.0, dist);
    float halo = smoothstep(size * 2.8, 0.0, dist) * 0.24;
    float intensity = (core * 1.55 + halo) * twinkle * mask;

    // Vivid cosmic starlight tints: brilliant ice-blue-white, warm champagne gold, violet-rose
    vec3 starTint = mix(
      vec3(0.68, 0.88, 1.35),
      vec3(1.30, 0.96, 0.58),
      rnd.y
    );
    starTint = mix(starTint, vec3(1.25, 0.62, 0.95), step(0.80, rnd.x));
    return starTint * intensity;
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float NdotV = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - NdotV, 2.8);
    float sharpFresnel = pow(1.0 - NdotV, 5.4);

    vec3 viewRay = normalize(vWorldPos - cameraPosition);
    vec3 refracted = refract(viewRay, N, 0.76);
    if (length(refracted) < 0.001) refracted = viewRay;

    float swirl = uTime * 0.05;
    mat2 rot = mat2(cos(swirl), -sin(swirl), sin(swirl), cos(swirl));
    vec3 baseCoord = vLocalPos * 2.8;
    baseCoord.xz = rot * baseCoord.xz;

    vec3 nebPos1 = baseCoord + refracted * 0.24;
    vec3 nebPos2 = baseCoord * 1.65 + refracted * 0.52 + vec3(0.0, -uTime * 0.035, uTime * 0.025);

    float n1 = fbm(nebPos1);
    float n2 = fbm(nebPos2 + vec3(n1 * 1.45));
    float ridge = pow(clamp(1.0 - abs(n2 * 2.0 - 1.0), 0.0, 1.0), 2.6);

    // Rich velvety midnight-indigo & sapphire-violet cosmos (eliminates brownish cast!)
    vec3 deepAbyss = vec3(0.0022, 0.0018, 0.011);
    vec3 cosmicIndigo = vec3(0.011, 0.008, 0.044);
    vec3 nebulaViolet = vec3(0.052, 0.016, 0.112);
    vec3 roseNebula = vec3(0.115, 0.022, 0.095);
    vec3 sapphireWisp = vec3(0.018, 0.058, 0.155);

    vec3 col = mix(deepAbyss, cosmicIndigo, smoothstep(0.24, 0.78, n1));
    col = mix(col, nebulaViolet, smoothstep(0.46, 0.86, n2) * 0.82);
    col += roseNebula * ridge * 0.36;
    col += sapphireWisp * pow(n1 * n2, 1.75) * 0.78;

    // 5-layer dense sparkling 3D parallax starfield!
    vec3 stars = vec3(0.0);
    stars += starLayer(vLocalPos + refracted * 0.08, 12.5, 1.3, uTime, 0.56) * 0.95;
    stars += starLayer(vLocalPos + refracted * 0.20, 18.5, 7.9, uTime, 0.62) * 0.85;
    stars += starLayer(vLocalPos + refracted * 0.34, 26.0, 19.4, uTime, 0.68) * 0.72;
    stars += starLayer(vLocalPos + refracted * 0.50, 35.0, 31.7, uTime, 0.72) * 0.58;
    stars += starLayer(vLocalPos + refracted * 0.68, 46.0, 47.2, uTime, 0.74) * 0.42;
    col += stars * (0.76 + 0.38 * NdotV);

    // Subtle localized golden radiance right around MOTE's belly solar heart (no muddy brown wash!)
    float distToCore = length(vWorldPos - uCoreWorldPos);
    float coreTight = exp(-distToCore * distToCore * 14.0);
    float coreMid = exp(-distToCore * 4.2);
    vec3 coreLight = vec3(0.55, 0.22, 0.09) * (coreTight * 0.68 + coreMid * 0.14) * uCorePulse;
    col += coreLight * mix(1.0, 0.08, uIsHead);

    // Cool sapphire-lavender blown-glass edge reflection matching MOTE.png's cosmic crystal skin
    vec3 rimViolet = vec3(0.14, 0.10, 0.28);
    vec3 rimRose = vec3(0.26, 0.12, 0.24);
    float sideMix = clamp(dot(N, normalize(vec3(0.42, -0.25, 0.68))) * 0.5 + 0.5, 0.0, 1.0);
    col += mix(rimViolet, rimRose, sideMix * 0.45) * fresnel * 0.78;
    col += vec3(0.48, 0.44, 0.64) * sharpFresnel * 0.62;

    // Refined studio glass highlights (tighter exponent so no wide white vertical stripe on torso)
    vec3 L1 = normalize(vec3(-0.55, 0.78, 0.60));
    vec3 H1 = normalize(L1 + V);
    float spec1 = pow(max(dot(N, H1), 0.0), 110.0) * 0.46;

    vec3 L2 = normalize(vec3(0.68, 0.32, 0.52));
    vec3 H2 = normalize(L2 + V);
    float spec2 = pow(max(dot(N, H2), 0.0), 64.0) * 0.18;

    col += vec3(0.86, 0.84, 0.96) * spec1 + vec3(0.58, 0.52, 0.85) * spec2;
    col *= uBrightness;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createInnerUniverseMaterial({ isHead = false, starDensity = 1.0 } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uCoreWorldPos: { value: new THREE.Vector3(0, 0.85, 0.26) },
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
