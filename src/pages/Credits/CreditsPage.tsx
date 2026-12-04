import { PageHeader } from '../../components/PageHeader';
import { IMAGE_CREDITS } from '../../data/imageCredits';
import { useLocale } from '../../hooks/useLocale';

const entries = Object.entries(IMAGE_CREDITS).sort(([a], [b]) => a.localeCompare(b));

export function CreditsPage() {
  const { t } = useLocale();
  return (
    <>
      <PageHeader title={t('credits.title')} lead={t('credits.lead')} />
      <ul className="grid credits-list">
        {entries.map(([id, credit]) => (
          <li key={id} className="card credits-item">
            <div className="card-body">
              <h3>{credit.title}</h3>
              <p className="meta">{`${credit.author} · ${credit.license}`}</p>
              {credit.note && <p>{credit.note}</p>}
              <a className="btn btn-ghost" href={credit.sourceUrl} target="_blank" rel="noopener noreferrer">
                {t('credits.source')}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
