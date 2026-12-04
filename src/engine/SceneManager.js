import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { createStudioEnvironment } from './StudioEnv.js';

export const ENVIRONMENTS = {
  sanctuary: {
    id: 'sanctuary',
    label: 'Sanctuary',
    caption: 'Enchanted twilight-violet observatory with warm golden bounce (M2 sheet hero lighting)',
    topColor: '#120d1f',
    midColor: '#241933',
    floorColor: '#362334',
    horizonGlow: '#61344d',
    shadowOpacity: 0.62,
    keyIntensity: 2.35,
    fillIntensity: 1.25,
    rimIntensity: 2.15,
    exposure: 1.08,
    darkMode: 1.0,
    uiTheme: 'dark',
  },
  turnaround: {
    id: 'turnaround',
    label: 'Turnaround',
    caption: 'Neutral matte charcoal-plum sculpt studio (M2 turnaround inspection lighting)',
    topColor: '#1f1a24',
    midColor: '#2a2330',
    floorColor: '#342b38',
    horizonGlow: '#44374b',
    shadowOpacity: 0.56,
    keyIntensity: 2.45,
    fillIntensity: 1.45,
    rimIntensity: 1.75,
    exposure: 1.06,
    darkMode: 1.0,
    uiTheme: 'dark',
  },
  gallery: {
    id: 'gallery',
    label: 'Gallery',
    caption: 'Things Unimagined Bone limestone museum daylight vitrine',
    topColor: '#d6cfc4',
    midColor: '#e6dfd6',
    floorColor: '#efe9e0',
    horizonGlow: '#faf4ec',
    shadowOpacity: 0.30,
    keyIntensity: 2.25,
    fillIntensity: 1.35,
    rimIntensity: 1.35,
    exposure: 1.0,
    darkMode: 0.0,
    uiTheme: 'light',
  },
};

const cycloramaVertex = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const cycloramaFragment = /* glsl */ `
  uniform vec3 uTopColor;
  uniform vec3 uMidColor;
  uniform vec3 uFloorColor;
  uniform vec3 uHorizonGlow;

  varying vec3 vWorldPos;

  void main() {
    vec3 dir = normalize(vWorldPos - vec3(0.0, 1.0, 0.0));
    float h = dir.y;

    vec3 col = mix(uMidColor, uTopColor, smoothstep(-0.05, 0.62, h));
    col = mix(col, uFloorColor, smoothstep(0.05, -0.30, h));

    float dSpot = length(dir.xy - vec2(0.0, 0.02)) * 2.0;
    float backSpot = exp(-(dSpot * dSpot));
    col = mix(col, uHorizonGlow, backSpot * 0.28);

    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.0)), 1.0);
  }
`;

const groundShadowVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const groundShadowFragment = /* glsl */ `
  uniform float uOpacity;
  uniform vec3 uShadowColor;
  uniform vec3 uBounceColor;
  uniform float uHoverFade;

  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    vec2 bootL = (p - vec2(-0.10, 0.02)) * vec2(4.0, 4.4);
    vec2 bootR = (p - vec2( 0.10, 0.02)) * vec2(4.0, 4.4);
    vec2 bodySoft = p * vec2(1.85, 2.05);

    float contact = exp(-dot(bootL, bootL) * 2.2) * 0.85 + exp(-dot(bootR, bootR) * 2.2) * 0.85;
    float penumbra = exp(-dot(bodySoft, bodySoft) * 1.65) * 0.55;
    // Warm amber ground light bounce from the dangling starlight lantern on M2's right side!
    vec2 lanternSpot = (p - vec2(-0.30, 0.06)) * 2.4;
    float lanternGlow = exp(-dot(lanternSpot, lanternSpot) * 1.8) * 0.32;

    float alpha = clamp((contact * uHoverFade + penumbra) * uOpacity, 0.0, 0.85);
    vec3 col = mix(uShadowColor, uBounceColor, lanternGlow);

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(4.0)), alpha);
  }
`;

export class SceneManager {
  constructor(canvas, config) {
    this.canvas = canvas;
    this.config = config;
    this.envId = config.env || 'sanctuary';
    this.sceneStats = { calls: 0, triangles: 0 };

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 60);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, config.profile.maxDpr));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = ENVIRONMENTS[this.envId].exposure;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.info.autoReset = false;

    this.scene.environment = createStudioEnvironment(this.renderer);

    this._buildCycloramaAndFloor();
    this._buildStudioLights();
    this._buildPostProcessing();
    this.setEnvironment(this.envId);
  }

  _buildCycloramaAndFloor() {
    this.cycloramaMat = new THREE.ShaderMaterial({
      uniforms: {
        uTopColor: { value: new THREE.Color('#120d1f') },
        uMidColor: { value: new THREE.Color('#241933') },
        uFloorColor: { value: new THREE.Color('#362334') },
        uHorizonGlow: { value: new THREE.Color('#61344d') },
      },
      vertexShader: cycloramaVertex,
      fragmentShader: cycloramaFragment,
      side: THREE.BackSide,
      depthWrite: false,
    });
    this.cyclorama = new THREE.Mesh(new THREE.SphereGeometry(28, 32, 24), this.cycloramaMat);
    this.cyclorama.renderOrder = -10;
    this.scene.add(this.cyclorama);

    this.shadowMat = new THREE.ShaderMaterial({
      uniforms: {
        uOpacity: { value: 0.62 },
        uShadowColor: { value: new THREE.Color('#090612') },
        uBounceColor: { value: new THREE.Color('#7a4522') },
        uHoverFade: { value: 1.0 },
      },
      vertexShader: groundShadowVertex,
      fragmentShader: groundShadowFragment,
      transparent: true,
      depthWrite: false,
    });
    this.groundShadow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), this.shadowMat);
    this.groundShadow.rotation.x = -Math.PI * 0.5;
    this.groundShadow.position.set(0, 0.002, 0);
    this.groundShadow.renderOrder = -2;
    this.scene.add(this.groundShadow);
  }

  _buildStudioLights() {
    // Pixar-style 3-point warm-key / cool-lavender-fill / golden-amber-rim lighting
    this.hemiLight = new THREE.HemisphereLight('#f6e8ff', '#5c3c36', 1.15);
    this.scene.add(this.hemiLight);

    // Warm front-right golden key (echoing the glowing orbital magic orb!)
    this.keyLight = new THREE.DirectionalLight('#ffecd6', 2.35);
    this.keyLight.position.set(2.6, 3.8, 3.6);
    this.scene.add(this.keyLight);

    // Soft cosmic lavender fill from left
    this.fillLight = new THREE.DirectionalLight('#c4a8ff', 1.25);
    this.fillLight.position.set(-3.4, 2.2, 2.4);
    this.scene.add(this.fillLight);

    // Warm golden backlight rim illuminating cosmic head tendrils & leather backpack
    this.rimLight = new THREE.DirectionalLight('#ffc488', 2.15);
    this.rimLight.position.set(-1.4, 2.8, -3.5);
    this.scene.add(this.rimLight);
  }

  _buildPostProcessing() {
    const { profile } = this.config;
    const gl = this.renderer.getContext();
    const supportsHalfFloatRT =
      this.renderer.capabilities.isWebGL2 &&
      Boolean(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));

    this.useBloom = profile.bloom && supportsHalfFloatRT;
    if (!this.useBloom) {
      this.composer = null;
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, profile.maxDpr);

    // Native HalfFloat EffectComposer + explicit OutputPass depthTest/needsSwap=false (zero frame blinking!)
    this.composer = new EffectComposer(this.renderer);
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(width, height);

    const renderPass = new RenderPass(this.scene, this.camera);
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      profile.bloomStrength,
      profile.bloomRadius,
      profile.bloomThreshold
    );
    const outputPass = new OutputPass();
    outputPass.needsSwap = false;
    outputPass.material.depthTest = false;
    outputPass.material.depthWrite = false;

    this.composer.addPass(renderPass);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(outputPass);
  }

  setEnvironment(envId) {
    const env = ENVIRONMENTS[envId] || ENVIRONMENTS.sanctuary;
    this.envId = env.id;

    this.cycloramaMat.uniforms.uTopColor.value.set(env.topColor);
    this.cycloramaMat.uniforms.uMidColor.value.set(env.midColor);
    this.cycloramaMat.uniforms.uFloorColor.value.set(env.floorColor);
    this.cycloramaMat.uniforms.uHorizonGlow.value.set(env.horizonGlow);

    this.shadowMat.uniforms.uOpacity.value = env.shadowOpacity;
    this.shadowMat.uniforms.uShadowColor.value.set(env.darkMode > 0.5 ? '#090612' : '#42332d');

    this.keyLight.intensity = env.keyIntensity;
    this.fillLight.intensity = env.fillIntensity;
    this.rimLight.intensity = env.rimIntensity;
    this.renderer.toneMappingExposure = env.exposure;

    if (this.bloomPass) {
      this.bloomPass.threshold = env.darkMode > 0.5 ? 0.94 : 1.15;
      this.bloomPass.strength = env.darkMode > 0.5 ? this.config.profile.bloomStrength : 0.30;
    }

    document.documentElement.dataset.theme = env.uiTheme;
    return env;
  }

  updateShadowForHeight(floatY) {
    const fade = THREE.MathUtils.clamp(1.0 - floatY * 2.4, 0.35, 1.0);
    this.shadowMat.uniforms.uHoverFade.value = fade;
    const scale = 1.0 + floatY * 0.7;
    this.groundShadow.scale.set(scale, scale, 1);
  }

  resize(width, height) {
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    const dpr = Math.min(window.devicePixelRatio || 1, this.config.profile.maxDpr);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height);
    if (this.composer) {
      this.composer.setPixelRatio(dpr);
      this.composer.setSize(width, height);
      this.bloomPass.setSize(width, height);
    }
  }

  render() {
    this.renderer.info.reset();
    if (this.composer && this.useBloom) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
    this.sceneStats.calls = this.renderer.info.render.calls;
    this.sceneStats.triangles = this.renderer.info.render.triangles;
  }
}
