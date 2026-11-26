import { useState } from 'react';
import { DEFAULT_AVATAR, STARTER_AVATARS } from '../constants/avatars';
import type { Avatar } from '../types/avatar';

export function useAvatars() {
  const [avatars, setAvatars] = useState<Avatar[]>(STARTER_AVATARS);
  const [active, select] = useState(DEFAULT_AVATAR);

  function add(avatar: Avatar) {
    setAvatars(previous => [...previous, avatar]);
    select(avatar);
  }

  return { avatars, active, select, add };
}
