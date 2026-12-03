import type { Room, RoomId } from '../types';

/** The six exhibition rooms of the museum. */
export const rooms: readonly Room[] = [
  {
    id: 'technology', icon: '🤖', name: 'Technology and Artificial Intelligence', short: 'Technology & AI',
    description: 'From pocket computers to machines that learn: how software changed the way we think, create and communicate.',
    intro: 'Welcome. In this room, notice how quickly tools that once filled laboratories reached ordinary pockets.',
  },
  {
    id: 'medicine', icon: '🧬', name: 'Medicine and Healthcare', short: 'Medicine',
    description: 'Editing genes, designing vaccines in months and protecting whole continents from disease.',
    intro: 'Here the achievements are measured in lives. Many rest on decades of patient basic research.',
  },
  {
    id: 'space', icon: '🔭', name: 'Space and Astronomy', short: 'Space',
    description: 'Rovers on Mars, telescopes that see the early universe and humans travelling around the Moon again.',
    intro: 'Look up. Each exhibit here needed international teams and years of preparation.',
  },
  {
    id: 'environment', icon: '🌱', name: 'Environment and Renewable Energy', short: 'Environment',
    description: 'Global agreements, energy storage and the long effort to power the world without exhausting it.',
    intro: 'This room is unfinished by nature: the outcome still depends on what we do next.',
  },
  {
    id: 'transport', icon: '🚄', name: 'Transportation and Mobility', short: 'Mobility',
    description: 'Electric cars, reusable rockets, record tunnels and vehicles that drive themselves.',
    intro: 'Follow the idea that links these exhibits: moving further while wasting less.',
  },
  {
    id: 'society', icon: '🤝', name: 'Society, Education and Humanity', short: 'Society',
    description: 'Free learning, shared goals and the people who defended the right to education.',
    intro: 'The final room reminds us that progress counts only when people can share it.',
  },
];

export const roomIds: readonly RoomId[] = rooms.map((room) => room.id);

export const findRoom = (id: string): Room | null => rooms.find((room) => room.id === id) ?? null;
