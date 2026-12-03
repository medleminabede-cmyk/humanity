import type { Status } from '../types';
import { STATUS_LABELS } from '../utils/museum';

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`badge badge-${status}`}>{STATUS_LABELS[status]}</span>;
}
