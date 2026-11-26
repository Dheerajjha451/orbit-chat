import { ChevronDown } from 'lucide-react';
import type { Avatar } from '../../types/avatar';
import { AvatarBadge } from '../atoms/AvatarBadge';

export function IdentityBar({ avatar, open }: { avatar: Avatar; open: () => void }) {
  return <button className="identity" type="button" onClick={open} aria-haspopup="dialog">
    <AvatarBadge symbol={avatar.symbol} />
    <span className="identity-name"><small className="micro">Writing to</small><strong>{avatar.name}</strong></span>
    <span className="switch"><ChevronDown size={13} aria-hidden="true" /></span>
  </button>;
}
