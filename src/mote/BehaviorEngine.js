import * as THREE from 'three';

/**
 * 7 Canonical Expressions directly from docs/reference/MOTE_M2_SHEET.png:
 * JOY · WONDER · SURPRISE · CURIOSITY · DELIGHT · THINKING · PLAYFUL WINK
 */
export const EXPRESSIONS = {
  joy: {
    id: 'joy',
    label: 'Joy',
    caption: 'Bright open smile & sparkling explorer energy',
    blinkL: 0.0,
    blinkR: 0.0,
    mouthOpen: 0.85,
    mouthRound: 0.0,
    browRaise: 0.25,
    browTilt: 0.0,
    blush: 0.82,
    headRoll: -0.04,
    headPitch: -0.06,
    energy: 0.35,
  },
  wonder: {
    id: 'wonder',
    label: 'Wonder',
    caption: 'Wide starstruck gaze & soft gasp of awe',
    blinkL: 0.0,
    blinkR: 0.0,
    mouthOpen: 0.62,
    mouthRound: 0.95,
    browRaise: 0.72,
    browTilt: 0.0,
    blush: 0.68,
    headRoll: 0.05,
    headPitch: -0.14,
    energy: 0.72,
  },
  surprise: {
    id: 'surprise',
    label: 'Surprise',
    caption: 'Sudden cosmic discovery & lifted brows',
    blinkL: 0.0,
    blinkR: 0.0,
    mouthOpen: 0.88,
    mouthRound: 1.0,
    browRaise: 1.0,
    browTilt: 0.0,
    blush: 0.74,
    headRoll: -0.03,
    headPitch: -0.10,
    energy: 0.88,
  },
  curiosity: {
    id: 'curiosity',
    label: 'Curiosity',
    caption: 'Inquisitive head tilt studying something unimaginable',
    blinkL: 0.0,
    blinkR: 0.0,
    mouthOpen: 0.0,
    mouthRound: 0.0,
    browRaise: 0.32,
    browTilt: 0.42,
    blush: 0.60,
    headRoll: 0.14,
    headPitch: -0.04,
    energy: 0.42,
  },
  delight: {
    id: 'delight',
    label: 'Delight',
    caption: 'Happy squinted arches & radiant laugh',
    blinkL: 0.92,
    blinkR: 0.92,
    mouthOpen: 0.95,
    mouthRound: 0.0,
    browRaise: 0.55,
    browTilt: 0.0,
    blush: 1.0,
    headRoll: -0.08,
    headPitch: -0.08,
    energy: 0.95,
  },
  thinking: {
    id: 'thinking',
    label: 'Thinking',
    caption: 'Pondering the cosmos with a warm knowing smile',
    blinkL: 0.18,
    blinkR: 0.0,
    mouthOpen: 0.0,
    mouthRound: 0.0,
    browRaise: 0.15,
    browTilt: -0.44,
    blush: 0.52,
    headRoll: -0.11,
    headPitch: -0.08,
    energy: 0.22,
  },
  wink: {
    id: 'wink',
    label: 'Wink',
    caption: 'Playful wink & mischievous companion grin',
    blinkL: 0.0,
    blinkR: 0.95,
    mouthOpen: 0.08,
    mouthRound: 0.0,
    browRaise: 0.35,
    browTilt: 0.25,
    blush: 0.88,
    headRoll: 0.10,
    headPitch: -0.04,
    energy: 0.60,
  },
};

/**
 * Drives M2 — The Explorer's living animation channels for BOTH the loaded .glb Pixar sculpt
 * and the M2 stand-in (breathing, natural blinking, 7 canonical expressions, gaze tracking,
 * hover-petting delight, and elastic joyful hop).
 */
export class BehaviorEngine {
  constructor() {
    this.expressionId = 'joy';
    this.calm = false;

    this.cur = {
      blinkL: 0,
      blinkR: 0,
      mouthOpen: 0.85,
      mouthRound: 0,
      browRaise: 0.25,
      browTilt: 0,
      blush: 0.82,
      headRoll: -0.04,
      headPitch: -0.06,
      energy: 0.35,
    };

    this.pointerTarget = new THREE.Vector2(0, 0);
    this.pointerSmooth = new THREE.Vector2(0, 0);
    this.pointerActive = false;

    this.autoBlink = 0;
    this.blinkTimer = 3.1;
    this.blinkPhase = -1;

    this.petEnergy = 0;
    this.hopTime = 10.0;

    this.pose = {
      floatY: 0,
      breath: 0,
      squashY: 1,
      squashXZ: 1,
      headPitch: 0,
      headYaw: 0,
      headRoll: 0,
      bodyTurnY: 0,
      bodySwayZ: 0,
      armRaiseL: 0,
      blinkL: 0,
      blinkR: 0,
      mouthOpen: 0.85,
      mouthRound: 0,
      browRaise: 0.25,
      browTilt: 0,
      blush: 0.82,
      lookX: 0,
      lookY: 0,
      energy: 0.35,
    };
  }

  setExpression(id) {
    if (EXPRESSIONS[id]) {
      this.expressionId = id;
      if (id === 'surprise' || id === 'delight') {
        this.hopTime = Math.min(this.hopTime, 0.15);
      }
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

  registerPet(intensity = 0.25) {
    this.petEnergy = Math.min(1.0, this.petEnergy + intensity);
  }

  triggerJoyHop() {
    this.hopTime = 0.0;
    this.petEnergy = Math.min(1.0, this.petEnergy + 0.72);
  }

  update(dt, time) {
    const exp = EXPRESSIONS[this.expressionId] || EXPRESSIONS.joy;
    const motion = this.calm ? 0.20 : 1.0;
    const rate = 1.0 - Math.exp(-dt * 5.4);

    this.petEnergy = Math.max(0, this.petEnergy - dt * 0.45);
    this.hopTime += dt;

    // Smoothly blend expression targets + petting delight override
    const tBlinkL = Math.max(exp.blinkL, this.petEnergy > 0.35 ? 0.92 : 0.0);
    const tBlinkR = Math.max(exp.blinkR, this.petEnergy > 0.35 ? 0.92 : 0.0);
    const tMouthOpen = Math.min(1.0, exp.mouthOpen + this.petEnergy * 0.45);
    const tEnergy = Math.min(1.0, exp.energy + this.petEnergy * 0.65);

    this.cur.blinkL += (tBlinkL - this.cur.blinkL) * rate;
    this.cur.blinkR += (tBlinkR - this.cur.blinkR) * rate;
    this.cur.mouthOpen += (tMouthOpen - this.cur.mouthOpen) * rate;
    this.cur.mouthRound += (exp.mouthRound - this.cur.mouthRound) * rate;
    this.cur.browRaise += (exp.browRaise - this.cur.browRaise) * rate;
    this.cur.browTilt += (exp.browTilt - this.cur.browTilt) * rate;
    this.cur.blush += (Math.min(1.0, exp.blush + this.petEnergy * 0.3) - this.cur.blush) * rate;
    this.cur.headRoll += (exp.headRoll - this.cur.headRoll) * rate;
    this.cur.headPitch += (exp.headPitch - this.cur.headPitch) * rate;
    this.cur.energy += (tEnergy - this.cur.energy) * rate;

    // Gaze tracking
    const targetX = this.pointerActive ? this.pointerTarget.x : Math.sin(time * 0.42) * 0.18;
    const targetY = this.pointerActive ? this.pointerTarget.y : Math.cos(time * 0.31) * 0.09;
    const gazeRate = 1.0 - Math.exp(-dt * 5.2);
    this.pointerSmooth.x += (targetX - this.pointerSmooth.x) * gazeRate;
    this.pointerSmooth.y += (targetY - this.pointerSmooth.y) * gazeRate;

    // Natural organic auto-blinking
    if (!this.calm) {
      if (this.blinkPhase >= 0) {
        this.blinkPhase += dt * 8.2;
        if (this.blinkPhase >= Math.PI) {
          this.blinkPhase = -1;
          this.autoBlink = 0;
          this.blinkTimer = 2.6 + Math.random() * 3.6;
        } else {
          this.autoBlink = Math.sin(this.blinkPhase);
        }
      } else {
        this.blinkTimer -= dt;
        if (this.blinkTimer <= 0) this.blinkPhase = 0;
      }
    } else {
      this.autoBlink = 0;
    }

    // Gentle Pixar breathing & elastic click hop
    const breath = (Math.sin(time * 1.65) * 0.5 + 0.5) * motion;
    let hopY = 0;
    let hopTwirl = 0;
    let squashY = 1.0 + breath * 0.016;
    let squashXZ = 1.0 - breath * 0.008;

    if (this.hopTime < 1.05 && !this.calm) {
      const u = this.hopTime / 1.05;
      hopY = Math.sin(u * Math.PI) * 0.22;
      hopTwirl = Math.sin(u * Math.PI * 2.0) * 0.18 * (1.0 - u);
      const stretch = Math.sin(u * Math.PI * 2.0) * 0.045 * (1.0 - u);
      squashY += stretch;
      squashXZ -= stretch * 0.5;
    }

    const p = this.pose;
    p.breath = breath;
    p.floatY = hopY;
    p.squashY = squashY;
    p.squashXZ = squashXZ;

    p.headYaw = this.pointerSmooth.x * 0.24 * motion + Math.sin(time * 0.65) * 0.03 * motion;
    p.headPitch = this.cur.headPitch - this.pointerSmooth.y * 0.16 * motion;
    p.headRoll = this.cur.headRoll
      - this.pointerSmooth.x * 0.06 * motion
      + Math.sin(time * 4.8) * 0.045 * this.petEnergy * motion;

    p.bodySwayZ = Math.sin(time * 0.85) * 0.020 * motion;
    p.bodyTurnY = this.pointerSmooth.x * 0.10 * motion + hopTwirl;
    p.armRaiseL = Math.sin(time * 1.55) * 0.05 * motion + this.cur.energy * 0.08;

    p.blinkL = Math.max(this.cur.blinkL, this.autoBlink);
    p.blinkR = Math.max(this.cur.blinkR, this.autoBlink);
    p.mouthOpen = this.cur.mouthOpen;
    p.mouthRound = this.cur.mouthRound;
    p.browRaise = this.cur.browRaise;
    p.browTilt = this.cur.browTilt;
    p.blush = this.cur.blush;
    p.lookX = this.pointerSmooth.x;
    p.lookY = this.pointerSmooth.y;
    p.energy = this.cur.energy;

    return p;
  }
}
