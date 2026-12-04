import { Icon } from '../../components/Icon';
import { PageHeader } from '../../components/PageHeader';
import { Stamps } from '../../components/Passport/Stamps';
import { useLocale } from '../../hooks/useLocale';
import { usePassport } from '../../hooks/usePassport';
import { getProgress } from '../../services/storageService';

export const PASSPORT_TITLE = 'TIME TRAVELER - HUMANITY 2046';

export function PassportPage() {
  const { t } = useLocale();
  const { visited, reset } = usePassport();
  const { count, total, complete } = getProgress(visited);
  return (
    <>
      <PageHeader title={t('passport.title')} lead={t('passport.lead')} />
      <p>{t('passport.visited', { count, total })}</p>
      <progress max={total} value={count} aria-label={t('passport.ariaLabel')} />
      {complete && (
        <p className="title-unlocked" role="status">
          <Icon name="trophy" size={28} />
          {t('passport.titleUnlocked')}
        </p>
      )}
      <Stamps visited={visited} />
      <div className="actions"><button type="button" className="btn btn-ghost" onClick={reset}>{t('passport.reset')}</button></div>
    </>
  );
}
