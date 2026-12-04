import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { createStudioEnvironment } from './StudioEnv.js';

export const ENVIRONMENTS = {
  atelier: {
    id: 'atelier',
    label: 'Atelier',
    caption: 'Warm taupe studio cyclorama (canonical MOTE.png lighting)',
    topColor: '#86736b',
    midColor: '#ae9990',
    floorColor: '#ccb7ad',
    horizonGlow: '#d7c0b6',
    shadowOpacity: 0.44,
    keyIntensity: 2.25,
    fillIntensity: 1.18,
    rimIntensity: 1.65,
    exposure: 1.05,
    darkMode: 0.0,
    uiTheme: 'light',
  },
  gallery: {
    id: 'gallery',
    label: 'Gallery',
    caption: 'Things Unimagined limestone daylight vitrine',
    topColor: '#d6cfc4',
    midColor: '#e6dfd6',
    floorColor: '#efe9e0',
    horizonGlow: '#faf4ec',
    shadowOpacity: 0.24,
    keyIntensity: 2.25,
    fillIntensity: 1.25,
    rimIntensity: 1.35,
    exposure: 1.0,
    darkMode: 0.0,
    uiTheme: 'light',
  },
  nocturne: {
    id: 'nocturne',
    label: 'Nocturne',
    caption: 'Deep twilight observatory illuminated by MOTE itself',
    topColor: '#0b0916',
    midColor: '#161128',
    floorColor: '#221a35',
    horizonGlow: '#37244d',
    shadowOpacity: 0.55,
    keyIntensity: 1.25,
    fillIntensity: 0.72,
    rimIntensity: 1.85,
    exposure: 1.08,
    darkMode: 1.0,
    uiTheme: 'dark',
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
    vec3 dir = normalize(vWorldPos - vec3(0.0, 1.2, 0.0));
    float h = dir.y;

    vec3 col = mix(uMidColor, uTopColor, smoothstep(-0.05, 0.62, h));
    col = mix(col, uFloorColor, smoothstep(0.05, -0.32, h));

    float dSpot = length(dir.xy - vec2(0.0, 0.02)) * 2.1;
    float backSpot = exp(-(dSpot * dSpot));
    col = mix(col, uHorizonGlow, backSpot * 0.22);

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
    vec2 footL = (p - vec2(-0.08, 0.04)) * vec2(4.2, 5.2);
    vec2 footR = (p - vec2(0.11, 0.02)) * vec2(4.2, 5.2);
    vec2 cloakSoft = (p - vec2(-0.14, -0.02)) * vec2(1.55, 2.65);

    float contact = exp(-dot(footL, footL) * 2.1) * 0.85 + exp(-dot(footR, footR) * 2.1) * 0.85;
    float softPenumbra = exp(-dot(cloakSoft, cloakSoft) * 1.45) * 0.52;
    float warmCaustic = exp(-dot((p - vec2(0.0, 0.05)) * 2.3, (p - vec2(0.0, 0.05)) * 2.3)) * 0.16;

    float alpha = clamp((contact * uHoverFade + softPenumbra) * uOpacity, 0.0, 0.82);
    vec3 col = mix(uShadowColor, uBounceColor, warmCaustic);

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

export class SceneManager {
  constructor(canvas, config) {
    this.canvas = canvas;
    this.config = config;
    this.envId = config.env || 'atelier';
    this.sceneStats = { calls: 0, triangles: 0 };

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(33, window.innerWidth / window.innerHeight, 0.1, 60);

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
        uTopColor: { value: new THREE.Color('#8b7b74') },
        uMidColor: { value: new THREE.Color('#b3a098') },
        uFloorColor: { value: new THREE.Color('#ccbcb4') },
        uHorizonGlow: { value: new THREE.Color('#d7c4bc') },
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
        uOpacity: { value: 0.34 },
        uShadowColor: { value: new THREE.Color('#3b2d2b') },
        uBounceColor: { value: new THREE.Color('#8f6858') },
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
    this.hemiLight = new THREE.HemisphereLight('#fff4ee', '#7f6965', 1.1);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight('#fff5eb', 2.15);
    this.keyLight.position.set(-2.8, 4.4, 3.6);
    this.scene.add(this.keyLight);

    this.fillLight = new THREE.DirectionalLight('#e8d4f8', 1.15);
    this.fillLight.position.set(3.4, 2.2, 2.2);
    this.scene.add(this.fillLight);

    this.rimLight = new THREE.DirectionalLight('#ffd3b6', 1.55);
    this.rimLight.position.set(0.6, 2.8, -3.5);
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
    const env = ENVIRONMENTS[envId] || ENVIRONMENTS.atelier;
    this.envId = env.id;

    this.cycloramaMat.uniforms.uTopColor.value.set(env.topColor);
    this.cycloramaMat.uniforms.uMidColor.value.set(env.midColor);
    this.cycloramaMat.uniforms.uFloorColor.value.set(env.floorColor);
    this.cycloramaMat.uniforms.uHorizonGlow.value.set(env.horizonGlow);

    this.shadowMat.uniforms.uOpacity.value = env.shadowOpacity;
    this.shadowMat.uniforms.uShadowColor.value.set(env.darkMode > 0.5 ? '#06040d' : '#3b2d2b');

    this.keyLight.intensity = env.keyIntensity;
    this.fillLight.intensity = env.fillIntensity;
    this.rimLight.intensity = env.rimIntensity;
    this.renderer.toneMappingExposure = env.exposure;

    if (this.bloomPass) {
      this.bloomPass.threshold = env.darkMode > 0.5 ? 0.85 : this.config.profile.bloomThreshold;
      this.bloomPass.strength = env.darkMode > 0.5 ? 0.52 : this.config.profile.bloomStrength;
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
