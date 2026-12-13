import { STATE_LABEL } from '../useProjectStatus.js';

export function projectState(status, id) {
  if (status.phase === 'checking') return 'checking';
  return status.byId[id]?.state ?? 'checking';
}

export default function StatusDot({ state, withLabel = false }) {
  return (
    <span className={`status status-${state}`}>
      <span className="dot" aria-hidden="true" />
      {withLabel ? STATE_LABEL[state] : <span className="sr-only">{STATE_LABEL[state]}</span>}
    </span>
  );
}
