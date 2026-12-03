import { useEffect, useRef, useState } from 'react';
import { Image } from '../../components/Image';
import { PageHeader } from '../../components/PageHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { usePassport } from '../../hooks/usePassport';
import { buildTour, moveStep } from '../../utils/museum';

const steps = buildTour();

export function Tour() {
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
        <PageHeader title="Guided tour" lead={`Your guide leads you through six rooms in ${steps.length} stops.`} />
        <button type="button" className="btn" onClick={() => setIndex(0)}>Start the guided tour</button>
      </>
    );
  }

  if (!step) {
    return (
      <>
        <PageHeader title="Tour complete" lead="You are back in the present. Share what you discovered." />
        <div className="actions">
          <a className="btn" href="#/passport">See my passport</a>
          <a className="btn btn-ghost" href="#/quiz">Take the quiz</a>
          <button type="button" className="btn btn-ghost" onClick={() => setIndex(0)}>Restart tour</button>
        </div>
      </>
    );
  }

  const { room, item } = step;
  const last = index === steps.length - 1;
  return (
    <>
      <PageHeader title="Guided tour" />
      <p className="meta">{`Stop ${index + 1} of ${steps.length} · ${room.icon} ${room.short}`}</p>
      <progress max={steps.length} value={index + 1} aria-label="Tour progress" />
      <div className="panel">
        <Image key={item?.id ?? room.id} name={item?.id ?? `room-${room.id}`} alt="" />
        <h2 ref={heading} tabIndex={-1}>{item?.name ?? room.name}</h2>
        {item && <StatusBadge status={item.status} />}
        <p>{item ? `${item.year} · ${item.description}` : room.intro}</p>
        <p>{item?.impact ?? room.description}</p>
        <div className="actions">
          <button type="button" className="btn btn-ghost" disabled={index === 0}
            onClick={() => setIndex(moveStep(index, -1, steps.length))}>Previous</button>
          <button type="button" className="btn" onClick={() => setIndex(index + 1)}>{last ? 'Finish tour' : 'Next'}</button>
          <button type="button" className="btn btn-ghost" onClick={() => setIndex(steps.length)}>End tour</button>
        </div>
      </div>
    </>
  );
}
