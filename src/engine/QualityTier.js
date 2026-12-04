/**
 * Parses URL parameters and computes adaptive rendering quality budgets.
 * Supports: ?tier=high|balanced|low, ?calm=1, ?mood=joyful|curious|dreaming|resonant,
 *           ?env=atelier|gallery|nocturne, ?debug=1, ?freeze=1
 */
export function resolveRuntimeConfig() {
  const params = new URLSearchParams(window.location.search);
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
  const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

  let tier = (params.get('tier') || '').toLowerCase();
  if (!['high', 'balanced', 'low'].includes(tier)) {
    tier = isMobile ? 'balanced' : 'high';
  }

  const tierProfiles = {
    high: {
      maxDpr: 2.0,
      bloom: true,
      bloomStrength: 0.36,
      bloomRadius: 0.56,
      bloomThreshold: 1.12,
      shadowMapSize: 1024,
      starDensity: 1.0,
    },
    balanced: {
      maxDpr: 1.5,
      bloom: true,
      bloomStrength: 0.32,
      bloomRadius: 0.52,
      bloomThreshold: 1.14,
      shadowMapSize: 512,
      starDensity: 0.85,
    },
    low: {
      maxDpr: 1.0,
      bloom: false,
      bloomStrength: 0,
      bloomRadius: 0,
      bloomThreshold: 1.0,
      shadowMapSize: 512,
      starDensity: 0.65,
    },
  };

  const validMoods = ['joyful', 'curious', 'dreaming', 'resonant'];
  const rawMood = (params.get('mood') || 'joyful').toLowerCase();
  const mood = validMoods.includes(rawMood) ? rawMood : 'joyful';

  const validEnvs = ['atelier', 'gallery', 'nocturne'];
  const rawEnv = (params.get('env') || 'atelier').toLowerCase();
  const env = validEnvs.includes(rawEnv) ? rawEnv : 'atelier';

  return {
    tier,
    profile: tierProfiles[tier],
    calm: params.get('calm') === '1' || reducedMotion,
    mood,
    env,
    debug: params.get('debug') === '1',
    freeze: params.get('freeze') === '1',
  };
}
