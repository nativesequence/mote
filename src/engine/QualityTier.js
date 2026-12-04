/**
 * Parses URL parameters and computes adaptive rendering quality budgets for MOTE M2 — The Explorer.
 * Supports: ?tier=high|balanced|low, ?expr=joy|wonder|surprise|curiosity|delight|thinking|wink,
 *           ?env=sanctuary|turnaround|gallery, ?calm=1, ?debug=1, ?freeze=1, ?fx=0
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
      bloomStrength: 0.42,
      bloomRadius: 0.56,
      bloomThreshold: 0.96,
      shadowMapSize: 1024,
    },
    balanced: {
      maxDpr: 1.5,
      bloom: true,
      bloomStrength: 0.36,
      bloomRadius: 0.50,
      bloomThreshold: 1.0,
      shadowMapSize: 512,
    },
    low: {
      maxDpr: 1.0,
      bloom: false,
      bloomStrength: 0,
      bloomRadius: 0,
      bloomThreshold: 1.0,
      shadowMapSize: 512,
    },
  };

  const validExprs = ['joy', 'wonder', 'surprise', 'curiosity', 'delight', 'thinking', 'wink'];
  const rawExpr = (params.get('expr') || params.get('mood') || 'joy').toLowerCase();
  const expression = validExprs.includes(rawExpr) ? rawExpr : 'joy';

  const validEnvs = ['sanctuary', 'turnaround', 'gallery'];
  const rawEnv = (params.get('env') || 'sanctuary').toLowerCase();
  const env = validEnvs.includes(rawEnv) ? rawEnv : 'sanctuary';

  return {
    tier,
    profile: tierProfiles[tier],
    calm: params.get('calm') === '1' || reducedMotion,
    expression,
    env,
    fx: params.get('fx') !== '0',
    debug: params.get('debug') === '1',
    freeze: params.get('freeze') === '1',
  };
}
