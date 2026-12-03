import { useCallback, useState } from 'react';
import { loadVisited, saveVisited, stampRoom } from '../services/storageService';
import type { RoomId } from '../types';

export function usePassport() {
  const [visited, setVisited] = useState<RoomId[]>(() => loadVisited());
  const stamp = useCallback((roomId: RoomId) => setVisited(stampRoom(roomId)), []);
  const reset = useCallback(() => {
    saveVisited([]);
    setVisited([]);
  }, []);
  return { visited, stamp, reset };
}
