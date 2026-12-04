import { EXPRESSIONS } from '../mote/BehaviorEngine.js';
import { CAMERA_PRESETS } from '../engine/CameraRig.js';
import { ENVIRONMENTS } from '../engine/SceneManager.js';

export class MuseumControls {
  constructor({
    initialExpression,
    initialEnv,
    initialCalm,
    initialFx,
    initialDebug,
    tier,
    onExpressionChange,
    onCameraPreset,
    onSpinToggle,
    onEnvChange,
    onGlbFileSelected,
    onRotateGlb,
    onFxToggle,
    onSoundToggle,
    onCalmToggle,
  }) {
    this.exprButtons = new Map();
    this.cameraButtons = new Map();
    this.envButtons = new Map();

    this.hintEl = document.getElementById('whisper-hint');
    this.assetBadge = document.getElementById('asset-badge');
    this.dropOverlay = document.getElementById('drop-overlay');
    this.fileInput = document.getElementById('glb-file-input');

    this.diagEl = document.getElementById('diagnostics');
    this.diagFps = document.getElementById('diag-fps');
    this.diagCalls = document.getElementById('diag-calls');
    this.diagTris = document.getElementById('diag-tris');
    this.diagTier = document.getElementById('diag-tier');

    this.btnSpin = document.getElementById('btn-spin');
    this.btnLoadGlb = document.getElementById('btn-load-glb');
    this.btnRotateGlb = document.getElementById('btn-rotate-glb');
    this.btnFx = document.getElementById('btn-fx');
    this.btnSound = document.getElementById('btn-sound');
    this.btnCalm = document.getElementById('btn-calm');
    this.btnChrome = document.getElementById('btn-chrome-toggle');

    this.diagTier.textContent = tier;
    this.diagEl.hidden = !initialDebug;

    this._buildGroup('expr-controls', Object.values(EXPRESSIONS), this.exprButtons, initialExpression, (id) => {
      this.setActiveExpression(id);
      onExpressionChange(id);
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
    this.btnFx.setAttribute('aria-pressed', String(Boolean(initialFx)));

    this.btnSpin.addEventListener('click', () => {
      const next = this.btnSpin.getAttribute('aria-pressed') !== 'true';
      this.btnSpin.setAttribute('aria-pressed', String(next));
      onSpinToggle(next);
    });

    this.btnLoadGlb.addEventListener('click', () => {
      this.fileInput.value = '';
      this.fileInput.click();
    });

    this.fileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) onGlbFileSelected(file);
    });

    this.btnRotateGlb.addEventListener('click', () => {
      onRotateGlb();
    });

    this.btnFx.addEventListener('click', () => {
      const next = this.btnFx.getAttribute('aria-pressed') !== 'true';
      this.btnFx.setAttribute('aria-pressed', String(next));
      onFxToggle(next);
    });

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

    // Drag-and-drop .glb / .gltf anywhere onto the viewport
    let dragDepth = 0;
    window.addEventListener('dragenter', (e) => {
      e.preventDefault();
      dragDepth++;
      this.dropOverlay.hidden = false;
    });
    window.addEventListener('dragover', (e) => {
      e.preventDefault();
    });
    window.addEventListener('dragleave', (e) => {
      e.preventDefault();
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) this.dropOverlay.hidden = true;
    });
    window.addEventListener('drop', (e) => {
      e.preventDefault();
      dragDepth = 0;
      this.dropOverlay.hidden = true;
      const file = e.dataTransfer?.files?.[0];
      if (file && /\.(glb|gltf)$/i.test(file.name)) {
        onGlbFileSelected(file);
      }
    });

    const exprOrder = Object.keys(EXPRESSIONS);
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const key = e.key.toLowerCase();
      if (key === 'h') this.toggleChrome();
      if (key === 'd') this.toggleDiagnostics();
      if (key === 'r') {
        this.setActiveCamera('hero');
        onCameraPreset('hero');
      }
      const num = Number(key);
      if (num >= 1 && num <= exprOrder.length) {
        const id = exprOrder[num - 1];
        this.setActiveExpression(id);
        onExpressionChange(id);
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

  setAssetStatus(status) {
    if (status.mode === 'glb') {
      this.assetBadge.textContent = `Sculpt Loaded · ${status.source}`;
      this.assetBadge.classList.add('is-glb');
      this.btnRotateGlb.hidden = false;
    } else {
      this.assetBadge.textContent = 'Stand-In Sculpt · Drop .glb to Preview Exact Sculpt';
      this.assetBadge.classList.remove('is-glb');
      this.btnRotateGlb.hidden = true;
    }
  }

  setActiveExpression(id) {
    for (const [k, btn] of this.exprButtons) {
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
