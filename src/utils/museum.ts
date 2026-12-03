import { rooms } from '../data/exhibitions';
import { inventions } from '../data/inventions';
import { periods } from '../data/timeline';
import type { Invention, Period, Room, Status } from '../types';

export const STATUS_LABELS: Record<Status, string> = {
  historical: 'REAL',
  fictional: 'FICTIONAL FUTURE SCENARIO',
};

export const findInvention = (id: string): Invention | null => inventions.find((item) => item.id === id) ?? null;

export const getRoomExhibits = (roomId: string): Invention[] =>
  inventions.filter((item) => item.room === roomId).sort((a, b) => a.year - b.year);

export function getStats() {
  const real = inventions.filter((item) => item.status === 'historical').length;
  return { rooms: rooms.length, exhibits: inventions.length, real, fictional: inventions.length - real };
}

export const findPeriod = (id: string): Period | null => periods.find((period) => period.id === id) ?? null;

export const getPeriodItems = (period: Period): Invention[] =>
  inventions
    .filter((item) => item.year >= period.from && item.year <= period.to)
    .sort((a, b) => a.year - b.year);

export interface TourStep {
  room: Room;
  item: Invention | null;
}

/** For each room: an introduction, one real achievement and one imagined future. */
export const buildTour = (): TourStep[] => rooms.flatMap((room) => {
  const exhibits = getRoomExhibits(room.id);
  const picks = (['historical', 'fictional'] as const)
    .map((status) => exhibits.find((item) => item.status === status))
    .filter((item): item is Invention => item !== undefined);
  return [{ room, item: null }, ...picks.map((item) => ({ room, item }))];
});

export const moveStep = (index: number, delta: number, length: number): number =>
  Math.min(Math.max(index + delta, 0), length - 1);
