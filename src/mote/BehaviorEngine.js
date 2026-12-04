import * as THREE from 'three';

export const MOODS = {
  joyful: {
    id: 'joyful',
    label: 'Joyful',
    caption: 'Canonical presence — radiant crescents & warm heartbeat',
    openness: 0.0,
    delight: 0.35,
    dreamy: 0.0,
    hoverHeight: 0.0,
    orbitSpeed: 1.0,
    coreBoost: 1.0,
    armLift: 0.0,
  },
  curious: {
    id: 'curious',
    label: 'Curious',
    caption: 'Attentive gaze — wide luminous eyes tracking your presence',
    openness: 0.92,
    delight: 0.15,
    dreamy: 0.0,
    hoverHeight: 0.03,
    orbitSpeed: 1.25,
    coreBoost: 1.05,
    armLift: 0.08,
  },
  dreaming: {
    id: 'dreaming',
    label: 'Dreaming',
    caption: 'Weightless drift — slow breathing & tranquil galactic spin',
    openness: 0.0,
    delight: 0.12,
    dreamy: 0.85,
    hoverHeight: 0.14,
    orbitSpeed: 0.55,
    coreBoost: 0.85,
    armLift: -0.06,
  },
  resonant: {
    id: 'resonant',
    label: 'Resonant',
    caption: 'Solar flare — accelerated halo orbits & harmonic star-heart',
    openness: 0.18,
    delight: 0.92,
    dreamy: 0.0,
    hoverHeight: 0.10,
    orbitSpeed: 2.15,
    coreBoost: 1.42,
    armLift: 0.22,
  },
};

/**
 * Drives MOTE's autonomous life signals and tactile user responsiveness:
 * - Natural breathing & belly solar heartbeat
 * - Randomized organic blinking + double-blinks
 * - Smooth gaze & head-tilt pointer tracking
 * - Petting delight response (hover-rub across hood/cheeks)
 * - Click / tap joyful hop + harmonic cloak ripple
 */
export class BehaviorEngine {
  constructor() {
    this.moodId = 'joyful';
    this.calm = false;

    // Smoothly interpolated live behavioral channels
    this.openness = 0.0;
    this.delight = 0.35;
    this.dreamy = 0.0;
    this.hoverHeight = 0.0;
    this.orbitSpeed = 1.0;
    this.coreBoost = 1.0;
    this.armLift = 0.0;

    // Gaze & pointer tracking (normalized -1..1)
    this.pointerTarget = new THREE.Vector2(0, 0);
    this.pointerSmooth = new THREE.Vector2(0, 0);
    this.pointerActive = false;

    // Blinking state machine
    this.blinkValue = 0;
    this.blinkTimer = 3.2;
    this.blinkPhase = -1;
    this.doubleBlinkQueued = false;

    // Tactile delight states
    this.petEnergy = 0;        // 0..1 when user rubs/pets MOTE
    this.hopTime = 10.0;       // time since last joyful click hop
    this.rippleTime = 10.0;    // time since last iridescence ripple

    // Output pose snapshot consumed by MoteOrganism each frame
    this.pose = {
      floatY: 0,
      breath: 0,
      heartbeat: 1.0,
      headPitch: 0,
      headYaw: 0,
      headRoll: 0,
      bodySwayZ: 0,
      bodyTurnY: 0,
      armWaveL: 0,
      armWaveR: 0,
      lookX: 0,
      lookY: 0,
      blink: 0,
      openness: 0,
      delight: 0.35,
      dreamy: 0,
      orbitSpeed: 1.0,
      corePulse: 1.0,
      ripple: 10.0,
    };
  }

  setMood(moodId) {
    if (MOODS[moodId]) {
      this.moodId = moodId;
    }
  }

  setCalm(calm) {
    this.calm = Boolean(calm);
  }

  setPointer(ndcX, ndcY, active = true) {
    this.pointerTarget.set(
      THREE.MathUtils.clamp(ndcX, -1, 1),
      THREE.MathUtils.clamp(ndcY, -1, 1)
    );
    this.pointerActive = active;
  }

  /** Called when the user strokes/hovers over MOTE's hood or face */
  registerPet(intensity = 0.25) {
    this.petEnergy = Math.min(1.0, this.petEnergy + intensity);
  }

  /** Called when the user clicks or taps directly on MOTE */
  triggerJoyHop() {
    this.hopTime = 0.0;
    this.rippleTime = 0.0;
    this.petEnergy = Math.min(1.0, this.petEnergy + 0.65);
  }

  update(dt, time) {
    const mood = MOODS[this.moodId] || MOODS.joyful;
    const motion = this.calm ? 0.22 : 1.0;
    const smoothRate = 1.0 - Math.exp(-dt * 4.2);

    // Decay tactile delight smoothly
    this.petEnergy = Math.max(0, this.petEnergy - dt * 0.42);
    this.hopTime += dt;
    this.rippleTime += dt;

    // Blend mood targets + tactile overrides
    const targetOpenness = this.petEnergy > 0.25
      ? mood.openness * (1.0 - this.petEnergy * 0.85) // squints happily into crescents when petted!
      : mood.openness;
    const targetDelight = Math.min(1.0, mood.delight + this.petEnergy * 0.68);
    const targetDreamy = mood.dreamy * (1.0 - this.petEnergy * 0.7);

    this.openness += (targetOpenness - this.openness) * smoothRate;
    this.delight += (targetDelight - this.delight) * smoothRate;
    this.dreamy += (targetDreamy - this.dreamy) * smoothRate;
    this.hoverHeight += (mood.hoverHeight - this.hoverHeight) * (1.0 - Math.exp(-dt * 2.4));
    this.orbitSpeed += ((mood.orbitSpeed + this.petEnergy * 0.75) - this.orbitSpeed) * smoothRate;
    this.coreBoost += ((mood.coreBoost + this.petEnergy * 0.35) - this.coreBoost) * smoothRate;
    this.armLift += ((mood.armLift + this.petEnergy * 0.14) - this.armLift) * smoothRate;

    // Smooth pointer tracking (gently returns to center if inactive)
    const targetX = this.pointerActive ? this.pointerTarget.x : Math.sin(time * 0.35) * 0.16;
    const targetY = this.pointerActive ? this.pointerTarget.y : Math.cos(time * 0.27) * 0.08;
    const gazeRate = 1.0 - Math.exp(-dt * 5.0);
    this.pointerSmooth.x += (targetX - this.pointerSmooth.x) * gazeRate;
    this.pointerSmooth.y += (targetY - this.pointerSmooth.y) * gazeRate;

    // Natural organic blinking
    if (!this.calm) {
      if (this.blinkPhase >= 0) {
        this.blinkPhase += dt * 7.8;
        if (this.blinkPhase >= Math.PI) {
          this.blinkPhase = -1;
          this.blinkValue = 0;
          if (this.doubleBlinkQueued) {
            this.doubleBlinkQueued = false;
            this.blinkTimer = 0.18;
          } else {
            this.blinkTimer = 2.6 + Math.random() * 3.8;
          }
        } else {
          this.blinkValue = Math.sin(this.blinkPhase);
        }
      } else {
        this.blinkTimer -= dt;
        if (this.blinkTimer <= 0) {
          this.blinkPhase = 0;
          this.doubleBlinkQueued = Math.random() < 0.22;
        }
      }
    } else {
      this.blinkValue = 0;
    }

    // Living breathing & solar-heart double pulse
    const breath = Math.sin(time * 1.45) * 0.5 + 0.5;
    const beatCycle = (time * 0.85) % 1.0;
    const heartbeat = 1.0
      + 0.16 * Math.exp(-Math.pow((beatCycle - 0.15) * 14.0, 2))
      + 0.09 * Math.exp(-Math.pow((beatCycle - 0.32) * 16.0, 2));

    // Joyful hop arc on click/tap
    let hopY = 0;
    let hopTwirl = 0;
    let hopArmLift = 0;
    if (this.hopTime < 1.15 && !this.calm) {
      const u = this.hopTime / 1.15;
      // Smooth elastic arc with gentle anticipation & soft hover landing
      hopY = Math.sin(u * Math.PI) * 0.24 * Math.pow(1.0 - u * 0.25, 0.8);
      hopTwirl = Math.sin(u * Math.PI * 2.0) * 0.22 * (1.0 - u);
      hopArmLift = Math.sin(u * Math.PI) * 0.34;
    }

    // Assemble living pose
    const p = this.pose;
    p.breath = breath * motion;
    p.heartbeat = 1.0 + (heartbeat - 1.0) * motion;
    p.floatY = this.hoverHeight * motion
      + Math.sin(time * 1.15) * 0.022 * motion * (0.4 + this.hoverHeight * 4.0)
      + hopY;

    // Canonical charming slight head tilt matching MOTE.png (-0.11 rad roll + gentle chin-up!)
    const baseTiltRoll = -0.105;
    const basePitch = -0.055;
    p.headYaw = this.pointerSmooth.x * 0.26 * motion + Math.sin(time * 0.62) * 0.03 * motion;
    p.headPitch = basePitch - this.pointerSmooth.y * 0.18 * motion + Math.sin(time * 0.92) * 0.025 * motion;
    p.headRoll = baseTiltRoll
      - this.pointerSmooth.x * 0.08 * motion
      + Math.sin(time * 0.78) * 0.035 * motion
      + Math.sin(time * 4.5) * 0.05 * this.petEnergy * motion;

    p.bodySwayZ = Math.sin(time * 0.75) * 0.024 * motion;
    p.bodyTurnY = this.pointerSmooth.x * 0.10 * motion + hopTwirl;

    p.armWaveL = this.armLift + hopArmLift + Math.sin(time * 1.45 - 0.6) * 0.045 * motion;
    p.armWaveR = this.armLift + hopArmLift + Math.sin(time * 1.45 + 0.3) * 0.052 * motion;

    p.lookX = this.pointerSmooth.x;
    p.lookY = this.pointerSmooth.y;
    p.blink = this.blinkValue;
    p.openness = this.openness;
    p.delight = this.delight;
    p.dreamy = this.dreamy;
    p.orbitSpeed = this.orbitSpeed * motion;
    p.corePulse = this.coreBoost * p.heartbeat + (this.hopTime < 1.0 ? Math.exp(-this.hopTime * 3.0) * 0.55 : 0);
    p.ripple = this.rippleTime;

    return p;
  }
}
