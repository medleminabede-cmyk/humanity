import { PageHeader } from '../../components/PageHeader';
import { Stamps } from '../../components/Passport/Stamps';
import { usePassport } from '../../hooks/usePassport';
import { getProgress } from '../../services/storageService';

export const PASSPORT_TITLE = 'TIME TRAVELER - HUMANITY 2046';

export function PassportPage() {
  const { visited, reset } = usePassport();
  const { count, total, complete } = getProgress(visited);
  return (
    <>
      <PageHeader title="Digital passport" lead="Enter each room to collect its stamp." />
      <p>{`${count} of ${total} rooms visited`}</p>
      <progress max={total} value={count} aria-label="Rooms visited" />
      {complete && <p className="title-unlocked" role="status">{`🏆 ${PASSPORT_TITLE}`}</p>}
      <Stamps visited={visited} />
      <div className="actions"><button type="button" className="btn btn-ghost" onClick={reset}>Reset passport</button></div>
    </>
  );
}
