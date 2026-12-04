import { MOODS } from '../mote/BehaviorEngine.js';
import { CAMERA_PRESETS } from '../engine/CameraRig.js';
import { ENVIRONMENTS } from '../engine/SceneManager.js';

export class MuseumControls {
  constructor({
    initialMood,
    initialEnv,
    initialCalm,
    initialDebug,
    tier,
    onMoodChange,
    onCameraPreset,
    onEnvChange,
    onSoundToggle,
    onCalmToggle,
  }) {
    this.moodButtons = new Map();
    this.cameraButtons = new Map();
    this.envButtons = new Map();

    this.hintEl = document.getElementById('whisper-hint');
    this.diagEl = document.getElementById('diagnostics');
    this.diagFps = document.getElementById('diag-fps');
    this.diagCalls = document.getElementById('diag-calls');
    this.diagTris = document.getElementById('diag-tris');
    this.diagTier = document.getElementById('diag-tier');

    this.btnSound = document.getElementById('btn-sound');
    this.btnCalm = document.getElementById('btn-calm');
    this.btnChrome = document.getElementById('btn-chrome-toggle');

    this.diagTier.textContent = tier;
    this.diagEl.hidden = !initialDebug;

    this._buildGroup('mood-controls', Object.values(MOODS), this.moodButtons, initialMood, (id) => {
      this.setActiveMood(id);
      onMoodChange(id);
    });

    this._buildGroup('camera-controls', Object.values(CAMERA_PRESETS), this.cameraButtons, 'hero', (id) => {
      this.setActiveCamera(id);
      onCameraPreset(id);
    });

    this._buildGroup('env-controls', Object.values(ENVIRONMENTS), this.envButtons, initialEnv, (id) => {
      this.setActiveEnv(id);
      onEnvChange(id);
    });

    this.btnCalm.setAttribute('aria-pressed', String(Boolean(initialCalm)));

    this.btnSound.addEventListener('click', () => {
      const active = onSoundToggle();
      this.btnSound.setAttribute('aria-pressed', String(Boolean(active)));
    });

    this.btnCalm.addEventListener('click', () => {
      const next = this.btnCalm.getAttribute('aria-pressed') !== 'true';
      this.btnCalm.setAttribute('aria-pressed', String(next));
      onCalmToggle(next);
    });

    this.btnChrome.addEventListener('click', () => this.toggleChrome());

    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const key = e.key.toLowerCase();
      if (key === 'h') this.toggleChrome();
      if (key === 'd') this.toggleDiagnostics();
      if (key === '1') this._selectMood('joyful', onMoodChange);
      if (key === '2') this._selectMood('curious', onMoodChange);
      if (key === '3') this._selectMood('dreaming', onMoodChange);
      if (key === '4') this._selectMood('resonant', onMoodChange);
      if (key === 'r') {
        this.setActiveCamera('hero');
        onCameraPreset('hero');
      }
    });
  }

  _buildGroup(containerId, items, map, activeId, onClick) {
    const container = document.getElementById(containerId);
    for (const item of items) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dock-btn';
      btn.textContent = item.label;
      btn.title = item.caption || item.label;
      btn.setAttribute('aria-pressed', String(item.id === activeId));
      btn.addEventListener('click', () => onClick(item.id));
      container.appendChild(btn);
      map.set(item.id, btn);
    }
  }

  _selectMood(id, onMoodChange) {
    this.setActiveMood(id);
    onMoodChange(id);
  }

  setActiveMood(id) {
    for (const [k, btn] of this.moodButtons) {
      btn.setAttribute('aria-pressed', String(k === id));
    }
  }

  setActiveCamera(id) {
    for (const [k, btn] of this.cameraButtons) {
      btn.setAttribute('aria-pressed', String(k === id));
    }
  }

  setActiveEnv(id) {
    for (const [k, btn] of this.envButtons) {
      btn.setAttribute('aria-pressed', String(k === id));
    }
  }

  fadeHint() {
    this.hintEl?.classList.add('is-faded');
  }

  toggleChrome() {
    const hidden = document.body.classList.toggle('chrome-hidden');
    this.btnChrome.textContent = hidden ? 'Show UI' : 'Hide UI';
  }

  toggleDiagnostics() {
    this.diagEl.hidden = !this.diagEl.hidden;
  }

  updateDiagnostics(fps, renderInfo) {
    if (this.diagEl.hidden) return;
    this.diagFps.textContent = `${Math.round(fps)} fps`;
    this.diagCalls.textContent = `${renderInfo.calls} calls`;
    this.diagTris.textContent = `${(renderInfo.triangles / 1000).toFixed(1)}k tris`;
  }
}
