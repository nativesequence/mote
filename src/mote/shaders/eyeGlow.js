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

  // Canonical MOTE.png joyful arched crescent: bold plump curved arc with crisp tapered tips
  float sdHappyCrescent(vec2 p, float blink, float delight) {
    float scaleX = 1.0 + delight * 0.04;
    p.x /= scaleX;

    float archHeight = mix(0.165, 0.195, delight) * (1.0 - blink * 0.74);
    float width = 0.255;
    float nx = clamp(p.x / width, -1.0, 1.0);
    float endTaper = sqrt(max(0.0, 1.0 - nx * nx));

    float centerCurve = archHeight * (1.0 - nx * nx * 1.12) - 0.04;
    float halfThick = mix(0.068, 0.078, delight) * pow(max(endTaper, 1e-4), 0.68) * (1.0 - blink * 0.85);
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
    float ry = mix(0.145, 0.015, blink);
    float rx = 0.175;
    vec2 q = p / vec2(rx, ry);
    return (length(q) - 1.0) * min(rx, ry);
  }

  float sdSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h);
  }

  float sdSmile(vec2 p, float delight, float dreamy) {
    float w = mix(0.072, 0.084, delight);
    float drop = mix(0.028, 0.036, delight) * (1.0 - dreamy * 0.35);

    vec2 p0 = vec2(-w, 0.016);
    vec2 p1 = vec2(-w * 0.48, -drop);
    vec2 p2 = vec2(0.0, 0.004);
    vec2 p3 = vec2(w * 0.48, -drop);
    vec2 p4 = vec2(w, 0.016);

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

    // Expressive MOTE.png eye layout (slightly asymmetrical playful tilt)
    vec2 leftCenter  = vec2(-0.36, -0.02) + gaze;
    vec2 rightCenter = vec2( 0.40,  0.05) + gaze;

    float tiltL = 0.22;
    float tiltR = -0.10;
    vec2 pL = mat2(cos(tiltL), -sin(tiltL), sin(tiltL), cos(tiltL)) * (uv - leftCenter);
    vec2 pR = mat2(cos(tiltR), -sin(tiltR), sin(tiltR), cos(tiltR)) * (uv - rightCenter);

    float effBlink = clamp(uBlink + uDreamy * 0.55, 0.0, 1.0);

    float dEyeL = mix(sdHappyCrescent(pL, effBlink, uDelight), sdCuriousEye(pL, effBlink), uOpenness);
    float dEyeR = mix(sdHappyCrescent(pR, effBlink, uDelight), sdCuriousEye(pR, effBlink), uOpenness);
    float dEyes = min(dEyeL, dEyeR);

    float eyeCore = smoothstep(0.012, -0.018, dEyes);
    float eyeMid  = smoothstep(0.072, -0.008, dEyes);
    float eyeHalo = exp(-max(dEyes, 0.0) * 10.5) * 0.80;

    float sparkleL = smoothstep(0.032, 0.006, length(pL - vec2(0.050, 0.044))) * uOpenness * (1.0 - effBlink);
    float sparkleR = smoothstep(0.032, 0.006, length(pR - vec2(0.050, 0.044))) * uOpenness * (1.0 - effBlink);
    float sparkles = sparkleL + sparkleR;

    // Tiny glowing rose-peach cat smile positioned delicately between the lower eyes
    vec2 smilePos = uv - (vec2(0.08, -0.155) + gaze * 0.45);
    float dM = sdSmile(smilePos, uDelight, uDreamy);
    float smileCore = smoothstep(0.017, 0.003, dM);
    float smileHalo = exp(-max(dM, 0.0) * 26.0) * 0.58;

    // Soft rose-pink cheek blush glow under eyes
    float blushL = exp(-dot((uv - vec2(-0.48, -0.18)) * vec2(1.4, 2.1), (uv - vec2(-0.48, -0.18)) * vec2(1.4, 2.1)) * 7.2);
    float blushR = exp(-dot((uv - vec2( 0.50, -0.10)) * vec2(1.4, 2.1), (uv - vec2( 0.50, -0.10)) * vec2(1.4, 2.1)) * 7.2);
    float blush = (blushL + blushR) * (0.16 + uDelight * 0.18);

    float shimmer = 0.96 + 0.04 * sin(uTime * 2.2);

    // Luminous warm cream-peach core + dreamy rose-magenta outer bloom matched to MOTE.png!
    vec3 coreWhite = vec3(2.45, 2.02, 1.72) * shimmer;
    vec3 midPeach  = vec3(1.25, 0.46, 0.54);
    vec3 haloRose  = vec3(0.68, 0.14, 0.30);
    vec3 smileCol  = vec3(1.85, 0.98, 0.78);

    vec3 col = vec3(0.0);
    col += haloRose * eyeHalo;
    col += midPeach * eyeMid * 0.58;
    col += coreWhite * eyeCore;
    col += vec3(2.7, 2.5, 2.8) * sparkles;
    col += smileCol * smileCore + vec3(0.95, 0.32, 0.40) * smileHalo * 0.52;
    col += vec3(0.55, 0.12, 0.28) * blush;

    float alpha = clamp(eyeCore + eyeMid * 0.78 + eyeHalo * 0.75 + smileCore + smileHalo * 0.58 + blush, 0.0, 1.0);
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(6.0)), alpha);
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
