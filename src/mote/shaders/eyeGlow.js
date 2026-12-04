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
  uniform float uBlink;
  uniform float uOpenness;
  uniform float uDelight;
  uniform float uDreamy;
  uniform vec2 uLook;

  varying vec2 vUv;

  // Bold, joyful plump tapered crescent eye closely matched to MOTE.png
  float sdHappyCrescent(vec2 p, float blink, float delight) {
    float scaleX = 1.0 + delight * 0.05;
    p.x /= scaleX;

    float archHeight = mix(0.145, 0.175, delight) * (1.0 - blink * 0.72);
    float width = 0.235;
    float nx = clamp(p.x / width, -1.0, 1.0);
    float endTaper = sqrt(max(0.0, 1.0 - nx * nx));

    float centerCurve = archHeight * (1.0 - nx * nx * 1.08) - 0.032;
    float halfThick = mix(0.062, 0.072, delight) * pow(endTaper, 0.72) * (1.0 - blink * 0.85);
    halfThick = max(halfThick, 0.006 * endTaper);

    float dy = p.y - centerCurve;
    float horizOut = max(abs(p.x) - width, 0.0);
    float d = length(vec2(horizOut, max(abs(dy) - halfThick, 0.0)));
    if (abs(dy) < halfThick && abs(p.x) < width) {
      d = -min(halfThick - abs(dy), width - abs(p.x));
    }
    return d;
  }

  float sdCuriousEye(vec2 p, float blink) {
    float ry = mix(0.135, 0.015, blink);
    float rx = 0.165;
    vec2 q = p / vec2(rx, ry);
    return (length(q) - 1.0) * min(rx, ry);
  }

  float sdSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h);
  }

  float sdSmile(vec2 p, float delight, float dreamy) {
    float w = mix(0.064, 0.076, delight);
    float drop = mix(0.026, 0.034, delight) * (1.0 - dreamy * 0.35);

    vec2 p0 = vec2(-w, 0.014);
    vec2 p1 = vec2(-w * 0.48, -drop);
    vec2 p2 = vec2(0.0, 0.004);
    vec2 p3 = vec2(w * 0.48, -drop);
    vec2 p4 = vec2(w, 0.014);

    float d = 1e5;
    vec2 prevL = p0;
    vec2 prevR = p2;
    for (int i = 1; i <= 6; i++) {
      float t = float(i) / 6.0;
      float it = 1.0 - t;
      vec2 curL = it * it * p0 + 2.0 * it * t * p1 + t * t * p2;
      vec2 curR = it * it * p2 + 2.0 * it * t * p3 + t * t * p4;
      d = min(d, sdSegment(p, prevL, curL));
      d = min(d, sdSegment(p, prevR, curR));
      prevL = curL;
      prevR = curR;
    }
    return d;
  }

  void main() {
    vec2 uv = (vUv - 0.5) * 2.0;
    vec2 gaze = uLook * vec2(0.065, 0.045);

    // Wide expressive eye spacing matched to MOTE.png
    vec2 leftCenter = vec2(-0.37, -0.02) + gaze;
    vec2 rightCenter = vec2(0.37, 0.03) + gaze;

    float tiltL = 0.16;
    float tiltR = -0.10;
    vec2 pL = mat2(cos(tiltL), -sin(tiltL), sin(tiltL), cos(tiltL)) * (uv - leftCenter);
    vec2 pR = mat2(cos(tiltR), -sin(tiltR), sin(tiltR), cos(tiltR)) * (uv - rightCenter);

    float effBlink = clamp(uBlink + uDreamy * 0.55, 0.0, 1.0);

    float dEyeL = mix(sdHappyCrescent(pL, effBlink, uDelight), sdCuriousEye(pL, effBlink), uOpenness);
    float dEyeR = mix(sdHappyCrescent(pR, effBlink, uDelight), sdCuriousEye(pR, effBlink), uOpenness);
    float dEyes = min(dEyeL, dEyeR);

    float eyeCore = smoothstep(0.012, -0.016, dEyes);
    float eyeMid = smoothstep(0.065, -0.006, dEyes);
    float eyeHalo = exp(-max(dEyes, 0.0) * 11.5) * 0.72;

    float sparkleL = smoothstep(0.030, 0.006, length(pL - vec2(0.048, 0.042))) * uOpenness * (1.0 - effBlink);
    float sparkleR = smoothstep(0.030, 0.006, length(pR - vec2(0.048, 0.042))) * uOpenness * (1.0 - effBlink);
    float sparkles = sparkleL + sparkleR;

    // Delicate warm cat-smile tucked gracefully below the inner eyes
    vec2 smilePos = uv - (vec2(0.04, -0.165) + gaze * 0.45);
    float dM = sdSmile(smilePos, uDelight, uDreamy);
    float smileCore = smoothstep(0.015, 0.003, dM);
    float smileHalo = exp(-max(dM, 0.0) * 28.0) * 0.52;

    // Warm rose-magenta cheek blush under the eyes
    float blushL = exp(-dot((uv - vec2(-0.50, -0.18)) * vec2(1.4, 2.2), (uv - vec2(-0.50, -0.18)) * vec2(1.4, 2.2)) * 7.5);
    float blushR = exp(-dot((uv - vec2(0.50, -0.13)) * vec2(1.4, 2.2), (uv - vec2(0.50, -0.13)) * vec2(1.4, 2.2)) * 7.5);
    float blush = (blushL + blushR) * (0.14 + uDelight * 0.16);

    float shimmer = 0.96 + 0.04 * sin(uTime * 2.2);

    // Calibrated linear HDR luminous warm cream-white core + soft rose-peach bloom halo
    vec3 coreWhite = vec3(2.25, 1.88, 1.62) * shimmer;
    vec3 midPeach = vec3(1.15, 0.44, 0.48);
    vec3 haloRose = vec3(0.58, 0.14, 0.24);
    vec3 smileCol = vec3(1.65, 0.96, 0.72);

    vec3 col = vec3(0.0);
    col += haloRose * eyeHalo;
    col += midPeach * eyeMid * 0.55;
    col += coreWhite * eyeCore;
    col += vec3(2.6, 2.4, 2.7) * sparkles;
    col += smileCol * smileCore + vec3(0.85, 0.32, 0.34) * smileHalo * 0.5;
    col += vec3(0.45, 0.10, 0.22) * blush;

    float alpha = clamp(eyeCore + eyeMid * 0.75 + eyeHalo * 0.72 + smileCore + smileHalo * 0.55 + blush, 0.0, 1.0);
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(col, alpha);
  }
`;

export function createEyeGlowMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uBlink: { value: 0 },
      uOpenness: { value: 0 },
      uDelight: { value: 0.35 },
      uDreamy: { value: 0 },
      uLook: { value: new THREE.Vector2(0, 0) },
    },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    side: THREE.FrontSide,
  });
}
