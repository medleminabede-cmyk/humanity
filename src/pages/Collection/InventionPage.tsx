import { Icon } from '../../components/Icon';
import { Image } from '../../components/Image';
import { PageHeader } from '../../components/PageHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { findRoom } from '../../data/exhibitions';
import { useLocale } from '../../hooks/useLocale';
import type { Invention } from '../../types';

export function InventionPage({ invention }: { invention: Invention }) {
  const { t } = useLocale();
  const fictional = invention.status === 'fictional';
  return (
    <>
      <PageHeader title={invention.name} />
      <div className="detail">
        <Image name={invention.id} alt={invention.name} />
        <div>
          <StatusBadge status={invention.status} />
          {fictional && <p className="notice">{t('invention.fictionalNotice')}</p>}
          <p className="meta">{`${invention.year} · ${findRoom(invention.room)?.name} · ${invention.creator}`}</p>
          <h2>{t('invention.description')}</h2>
          <p>{invention.description}</p>
          <h2>{fictional ? t('invention.scenarioContext') : t('invention.historicalContext')}</h2>
          <p>{invention.context}</p>
          <h2>{t('invention.impact')}</h2>
          <p>{invention.impact}</p>
        </div>
      </div>
      <div className="actions">
        <a className="btn btn-ghost" href="#/collection"><Icon name="chevron-start" className="icon-start" />{t('invention.backToCollection')}</a>
        <a className="btn" href={`#/room/${invention.room}`}>{t('invention.visitRoom')}</a>
      </div>
    </>
  );
}
