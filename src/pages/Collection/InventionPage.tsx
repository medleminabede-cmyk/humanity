import { Image } from '../../components/Image';
import { PageHeader } from '../../components/PageHeader';
import { StatusBadge } from '../../components/StatusBadge';
import { findRoom } from '../../data/exhibitions';
import type { Invention } from '../../types';

export function InventionPage({ invention }: { invention: Invention }) {
  const fictional = invention.status === 'fictional';
  return (
    <>
      <PageHeader title={invention.name} />
      <div className="detail">
        <Image name={invention.id} alt={`Illustration of ${invention.name}`} />
        <div>
          <StatusBadge status={invention.status} />
          {fictional && <p className="notice">This is an imagined scenario. It has not happened and is not a forecast.</p>}
          <p className="meta">{`${invention.year} · ${findRoom(invention.room)?.name} · ${invention.creator}`}</p>
          <h2>Description</h2>
          <p>{invention.description}</p>
          <h2>{fictional ? 'Context of the scenario' : 'Historical context'}</h2>
          <p>{invention.context}</p>
          <h2>Impact on humanity</h2>
          <p>{invention.impact}</p>
        </div>
      </div>
      <div className="actions">
        <a className="btn btn-ghost" href="#/collection">← Back to the collection</a>
        <a className="btn" href={`#/room/${invention.room}`}>Visit the room</a>
      </div>
    </>
  );
}
