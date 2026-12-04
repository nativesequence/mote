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
  uniform float uBlinkL;
  uniform float uBlinkR;
  uniform float uMouthOpen;     // 0 = warm closed smile, 0.5 = small 'o' wonder, 1.0 = happy open laugh
  uniform float uMouthRound;    // 0 = wide D-smile, 1 = round 'o' wonder/surprise
  uniform float uBrowRaise;     // -0.4..1.0
  uniform float uBrowTilt;      // -0.4..0.4 (curious / thinking asymmetry)
  uniform float uBlush;         // 0.3..1.0
  uniform vec2 uLook;           // (-1..1, -1..1)

  varying vec2 vUv;

  float sdCircle(vec2 p, float r) {
    return length(p) - r;
  }

  float sdEllipse(vec2 p, vec2 r) {
    return (length(p / r) - 1.0) * min(r.x, r.y);
  }

  float sdSegment(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
    return length(pa - ba * h);
  }

  // Happy closed arch eye (Delight / Playful Wink)
  float sdHappyArch(vec2 p) {
    float w = 0.21;
    float nx = clamp(p.x / w, -1.0, 1.0);
    float archY = 0.115 * (1.0 - nx * nx) - 0.025;
    float dX = max(abs(p.x) - w, 0.0);
    return length(vec2(dX, p.y - archY)) - 0.026;
  }

  // Renders one large glossy Pixar-collectible amber-violet starry eye
  void renderEye(vec2 p, float blink, vec2 gaze, float sideSign, inout vec3 col, inout float alpha) {
    if (blink > 0.72) {
      float dArch = sdHappyArch(p);
      float lash = smoothstep(0.014, -0.008, dArch);
      col = mix(col, vec3(0.048, 0.024, 0.038), lash);
      alpha = max(alpha, lash);
      return;
    }

    float openY = mix(0.285, 0.045, blink);
    float dSclera = sdEllipse(p, vec2(0.235, openY));
    float eyeMask = smoothstep(0.014, -0.012, dSclera);
    if (eyeMask < 0.004) return;

    // Clean warm-white Pixar sclera with gentle upper-lid ambient shadow
    float scleraShade = smoothstep(-0.18, 0.18, p.y);
    vec3 scleraCol = mix(vec3(0.84, 0.78, 0.82), vec3(0.96, 0.93, 0.95), scleraShade);
    scleraCol *= mix(0.82, 1.0, smoothstep(0.24, 0.08, p.y));

    // Large glossy iris shifted gently by gaze
    vec2 ip = p - gaze * vec2(0.062, 0.052) - vec2(-0.014 * sideSign, 0.0);
    float dIris = sdEllipse(ip, vec2(0.182, 0.218));
    float irisMask = smoothstep(0.012, -0.010, dIris);

    // M2 iconic fiery amber-gold lower iris crescent -> rich cosmic magenta-plum -> deep indigo upper iris!
    float irisGrad = clamp((ip.y + 0.19) / 0.36, 0.0, 1.0);
    vec3 irisAmber   = vec3(1.15, 0.48, 0.12);
    vec3 irisMagenta = vec3(0.56, 0.10, 0.44);
    vec3 irisDeep    = vec3(0.042, 0.014, 0.085);
    vec3 irisCol = mix(irisAmber, irisMagenta, smoothstep(0.08, 0.44, irisGrad));
    irisCol = mix(irisCol, irisDeep, smoothstep(0.36, 0.78, irisGrad));
    // Dark limbal ring framing the outer iris
    float limbal = smoothstep(-0.042, -0.004, dIris);
    irisCol = mix(irisCol, vec3(0.032, 0.012, 0.052), limbal * 0.78);

    // Deep glossy jet-plum pupil
    float dPupil = sdEllipse(ip - vec2(0.0, 0.018), vec2(0.106, 0.128));
    float pupilMask = smoothstep(0.012, -0.008, dPupil);
    irisCol = mix(irisCol, vec3(0.010, 0.005, 0.020), pupilMask);

    // Iconic Pixar window catchlights (large crisp upper-left window glint + bright lower-right starlight!)
    float glintMain = smoothstep(0.066, 0.030, length(ip - vec2(-0.066 * sideSign, 0.088)));
    float glintSub  = smoothstep(0.028, 0.010, length(ip - vec2( 0.062 * sideSign, -0.084)));
    float glintTiny = smoothstep(0.018, 0.005, length(ip - vec2( 0.030 * sideSign, 0.105)));
    vec3 catchlights = vec3(1.85, 1.80, 1.95) * (glintMain + glintSub * 0.85 + glintTiny * 0.65);

    vec3 eyeColor = mix(scleraCol, irisCol, irisMask) + catchlights * eyeMask;

    // Thick velvety dark-espresso upper lash contour (signature M2 Pixar silhouette!)
    float upperArch = smoothstep(-0.06, 0.10, p.y);
    float thickLash = smoothstep(0.028, -0.006, abs(dSclera) - 0.016 * upperArch) * smoothstep(-0.14, 0.04, p.y);
    float lowerRim  = smoothstep(0.014, -0.004, abs(dSclera) - 0.005);
    float outlineMask = max(thickLash, lowerRim * 0.55);
    eyeColor = mix(eyeColor, vec3(0.045, 0.020, 0.036), outlineMask);

    float outA = max(eyeMask, outlineMask);
    col = mix(col, eyeColor, outA);
    alpha = max(alpha, outA);
  }

  void main() {
    vec2 uv = (vUv - 0.5) * 2.0;

    vec3 col = vec3(0.0);
    float alpha = 0.0;

    // 1. Warm rosy coral-peach blush cheeks + adorable freckles (exact M2 sheet detail!)
    vec2 bL = (uv - vec2(-0.54, -0.24)) * vec2(1.25, 1.85);
    vec2 bR = (uv - vec2( 0.54, -0.24)) * vec2(1.25, 1.85);
    float blush = (exp(-dot(bL, bL) * 4.2) + exp(-dot(bR, bR) * 4.2)) * 0.58 * uBlush;
    col = vec3(0.84, 0.28, 0.30);
    alpha = blush;

    // Warm freckles across both rosy cheeks
    float freckle = 0.0;
    freckle += smoothstep(0.020, 0.006, length(uv - vec2(-0.50, -0.21)));
    freckle += smoothstep(0.018, 0.005, length(uv - vec2(-0.60, -0.25)));
    freckle += smoothstep(0.016, 0.005, length(uv - vec2(-0.42, -0.27)));
    freckle += smoothstep(0.015, 0.004, length(uv - vec2(-0.56, -0.31)));
    freckle += smoothstep(0.020, 0.006, length(uv - vec2( 0.50, -0.21)));
    freckle += smoothstep(0.018, 0.005, length(uv - vec2( 0.60, -0.25)));
    freckle += smoothstep(0.016, 0.005, length(uv - vec2( 0.42, -0.27)));
    freckle += smoothstep(0.015, 0.004, length(uv - vec2( 0.56, -0.31)));
    col = mix(col, vec3(0.48, 0.16, 0.14), freckle * 0.68);
    alpha = max(alpha, freckle * 0.52);

    // 2. Cute little soft nostrils on muzzle
    float nL = smoothstep(0.022, 0.008, length((uv - vec2(-0.048, -0.10)) * vec2(1.2, 1.7)));
    float nR = smoothstep(0.022, 0.008, length((uv - vec2( 0.048, -0.10)) * vec2(1.2, 1.7)));
    float nostrils = (nL + nR) * 0.46;
    col = mix(col, vec3(0.32, 0.16, 0.18), nostrils);
    alpha = max(alpha, nostrils);

    // 3. Large expressive glossy Pixar eyes
    vec2 pL = uv - vec2(-0.40, 0.05);
    vec2 pR = uv - vec2( 0.40, 0.05);
    renderEye(pL, uBlinkL, uLook, 1.0, col, alpha);
    renderEye(pR, uBlinkR, uLook, -1.0, col, alpha);

    // 4. Soft curved plush brow arches tucked gracefully above each eye
    float browY = 0.40 + uBrowRaise * 0.05;
    float bxL = clamp((uv.x + 0.40) / 0.15, -1.0, 1.0);
    float archL = browY + 0.026 * (1.0 - bxL * bxL) + bxL * (0.025 + uBrowTilt * 0.045);
    float dBrowL = length(vec2(max(abs(uv.x + 0.40) - 0.14, 0.0), uv.y - archL)) - 0.013;

    float bxR = clamp((uv.x - 0.40) / 0.15, -1.0, 1.0);
    float archR = browY + 0.026 * (1.0 - bxR * bxR) - bxR * (0.025 + uBrowTilt * 0.045);
    float dBrowR = length(vec2(max(abs(uv.x - 0.40) - 0.14, 0.0), uv.y - archR)) - 0.013;

    float browMask = smoothstep(0.012, -0.006, min(dBrowL, dBrowR));
    col = mix(col, vec3(0.24, 0.14, 0.16), browMask * 0.58);
    alpha = max(alpha, browMask * 0.58);

    // 5. Animated Mouth (closed joyful smile <-> round 'o' wonder/surprise <-> happy open smile with rosy tongue!)
    vec2 mp = uv - vec2(0.0, -0.29);
    if (uMouthOpen < 0.15) {
      float mw = 0.165;
      float nx = clamp(mp.x / mw, -1.0, 1.0);
      float smileY = -0.044 * (1.0 - nx * nx) + 0.018;
      float dSmile = length(vec2(max(abs(mp.x) - mw, 0.0), mp.y - smileY)) - 0.015;
      float sm = smoothstep(0.009, -0.006, dSmile);
      col = mix(col, vec3(0.16, 0.06, 0.09), sm);
      alpha = max(alpha, sm);
    } else {
      float rx = mix(0.185, 0.102, uMouthRound);
      float ry = mix(0.142 * uMouthOpen, 0.125 * uMouthOpen, uMouthRound);
      float dMouth = sdEllipse(mp, vec2(rx, max(ry, 0.030)));
      float flatTop = mp.y - mix(0.026, 0.14, uMouthRound);
      dMouth = max(dMouth, flatTop);
      float mouthMask = smoothstep(0.012, -0.008, dMouth);

      float dTongue = sdEllipse(mp - vec2(0.0, -ry * 0.62), vec2(rx * 0.72, ry * 0.66));
      float tongueMask = smoothstep(0.010, -0.008, dTongue) * mouthMask;
      vec3 mouthCol = mix(vec3(0.14, 0.032, 0.062), vec3(0.86, 0.34, 0.36), tongueMask);

      float tooth = smoothstep(0.009, -0.005, max(abs(mp.x) - rx * 0.60, abs(mp.y - 0.008) - 0.018)) * (1.0 - uMouthRound) * mouthMask;
      mouthCol = mix(mouthCol, vec3(0.95, 0.91, 0.89), tooth * 0.92);

      col = mix(col, mouthCol, mouthMask);
      alpha = max(alpha, mouthMask);
    }

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.5)), clamp(alpha, 0.0, 1.0));
  }
`;

export function createM2FaceMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uBlinkL: { value: 0 },
      uBlinkR: { value: 0 },
      uMouthOpen: { value: 0.82 },
      uMouthRound: { value: 0.0 },
      uBrowRaise: { value: 0.2 },
      uBrowTilt: { value: 0.0 },
      uBlush: { value: 0.78 },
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
