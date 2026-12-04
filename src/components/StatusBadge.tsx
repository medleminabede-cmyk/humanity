import { useLocale } from '../hooks/useLocale';
import type { Status } from '../types';

export function StatusBadge({ status }: { status: Status }) {
  const { t } = useLocale();
  return <span className={`badge badge-${status}`}>{t(`status.${status}`)}</span>;
}
