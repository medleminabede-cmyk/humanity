import { useEffect, useRef, useState } from 'react';
import { Icon } from '../../components/Icon';
import { Image } from '../../components/Image';
import { PageHeader } from '../../components/PageHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { useLocale } from '../../hooks/useLocale';
import { usePassport } from '../../hooks/usePassport';
import { buildTour, moveStep } from '../../utils/museum';

const steps = buildTour();

export function Tour() {
  const { t } = useLocale();
  // null: not started; steps.length: finished.
  const [index, setIndex] = useState<number | null>(null);
  const { stamp } = usePassport();
  const heading = useRef<HTMLHeadingElement>(null);
  const step = index === null ? undefined : steps[index];

  useEffect(() => {
    if (!step) return;
    stamp(step.room.id);
    heading.current?.focus();
  }, [step, stamp]);

  if (index === null) {
    return (
      <>
        <PageHeader title={t('tour.title')} lead={t('tour.intro', { count: steps.length })} />
        <button type="button" className="btn" onClick={() => setIndex(0)}>{t('tour.start')}</button>
      </>
    );
  }

  if (!step) {
    return (
      <>
        <PageHeader title={t('tour.complete')} lead={t('tour.completeLead')} />
        <div className="actions">
          <a className="btn" href="#/passport">{t('tour.seePassport')}</a>
          <a className="btn btn-ghost" href="#/quiz">{t('tour.takeQuiz')}</a>
          <button type="button" className="btn btn-ghost" onClick={() => setIndex(0)}>{t('tour.restart')}</button>
        </div>
      </>
    );
  }

  const { room, item } = step;
  const last = index === steps.length - 1;
  return (
    <>
      <PageHeader title={t('tour.title')} />
      <p className="meta">
        <Icon name={room.id} size={18} className="meta-icon" />
        {t('tour.stop', { index: index + 1, total: steps.length, room: room.short })}
      </p>
      <progress max={steps.length} value={index + 1} aria-label={t('tour.progress')} />
      <div className="panel">
        <Image key={item?.id ?? room.id} name={item?.id ?? `room-${room.id}`} alt="" />
        <h2 ref={heading} tabIndex={-1}>{item?.name ?? room.name}</h2>
        {item && <StatusBadge status={item.status} />}
        <p>{item ? `${item.year} · ${item.description}` : room.intro}</p>
        <p>{item?.impact ?? room.description}</p>
        <div className="actions">
          <button type="button" className="btn btn-ghost" disabled={index === 0}
            onClick={() => setIndex(moveStep(index, -1, steps.length))}>{t('tour.previous')}</button>
          <button type="button" className="btn" onClick={() => setIndex(index + 1)}>{last ? t('tour.finish') : t('tour.next')}</button>
          <button type="button" className="btn btn-ghost" onClick={() => setIndex(steps.length)}>{t('tour.end')}</button>
        </div>
      </div>
    </>
  );
}
