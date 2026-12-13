import { useEffect, useState } from 'react';
import { getProjectStatus } from './api.js';

const RETRY_MS = 15000;
const MAX_TRIES = 8;

/**
 * Asks the portfolio's FastAPI backend whether each deployed project answers its health check.
 * Free Render services sleep when idle, so while one is waking up the check repeats.
 * phase: "checking" (first answer pending) | "ready" | "unreachable" (portfolio API itself is down)
 */
export function useProjectStatus() {
  const [state, setState] = useState({ phase: 'checking', byId: {}, checkedAt: null });

  useEffect(() => {
    let cancelled = false;
    let timer;
    let tries = 0;

    async function run() {
      tries += 1;
      try {
        const data = await getProjectStatus();
        if (cancelled) return;
        const byId = Object.fromEntries(data.projects.map((p) => [p.id, p]));
        setState({ phase: 'ready', byId, checkedAt: data.checked_at });
        const waking = data.projects.some((p) => p.state === 'waking');
        if (waking && tries < MAX_TRIES) timer = setTimeout(run, RETRY_MS);
      } catch {
        if (cancelled) return;
        setState((s) => ({ ...s, phase: s.phase === 'ready' ? 'ready' : 'unreachable' }));
        if (tries < MAX_TRIES) timer = setTimeout(run, RETRY_MS);
      }
    }

    run();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  return state;
}

export const STATE_LABEL = {
  live: 'Live',
  waking: 'Waking up',
  down: 'Not responding',
  checking: 'Checking',
};
