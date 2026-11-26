import type { Avatar } from '../types/avatar';

export const DEFAULT_AVATAR: Avatar = { id: 'ghost', name: 'Cosmic Ghost', symbol: 'Ghost' };
export const STARTER_AVATARS: Avatar[] = [
  DEFAULT_AVATAR,
  { id: 'future-self', name: 'Future Me', symbol: 'Moon' },
];
export const AVATAR_NAME_LIMIT = 32;
