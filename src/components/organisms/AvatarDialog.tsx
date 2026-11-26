import { useEffect, useRef, useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { AVATAR_NAME_LIMIT } from '../../constants/avatars';
import { createAvatar } from '../../helpers/avatar';
import { symbolNames, symbols, type SymbolName } from '../../lib/symbols';
import type { Avatar } from '../../types/avatar';
import { AvatarBadge } from '../atoms/AvatarBadge';

type Props = {
  avatars: Avatar[];
  active: Avatar;
  select: (avatar: Avatar) => void;
  add: (avatar: Avatar) => void;
  close: () => void;
};

export function AvatarDialog({ avatars, active, select, add, close }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState('');
  const [symbol, setSymbol] = useState<SymbolName>('Moon');

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return <dialog ref={ref} aria-labelledby="avatar-title" onCancel={close}>
    <div className="dialog-head"><h2 id="avatar-title">Who’s on your mind?</h2>
      <button className="icon-button" type="button" aria-label="Close avatar manager" onClick={close}><X size={18} /></button>
    </div>
    <p className="dialog-intro">Choose someone to write to. Your words stay here and disappear when you send.</p>
    <div className="avatar-list">
      {avatars.map(avatar => <button type="button" className="avatar-row" key={avatar.id} aria-pressed={avatar.id === active.id} onClick={() => { select(avatar); close(); }}>
        <AvatarBadge symbol={avatar.symbol} /><strong>{avatar.name}</strong>{avatar.id === active.id && <Check size={17} />}
      </button>)}
    </div>
    <form onSubmit={event => {
      event.preventDefault();
      if (name.trim()) { add(createAvatar(name, symbol)); close(); }
    }}>
      <h3>Create an avatar</h3>
      <label className="field-label" htmlFor="alias">Name</label>
      <input id="alias" placeholder="e.g. An old friend" value={name} maxLength={AVATAR_NAME_LIMIT} required autoComplete="off" onChange={event => setName(event.target.value)} />
      <fieldset><legend className="field-label">Symbol</legend>
        <div className="symbols">{symbolNames.map(key => {
          const Icon = symbols[key];
          return <button type="button" key={key} aria-label={key} aria-pressed={symbol === key} onClick={() => setSymbol(key)}><Icon size={19} /></button>;
        })}</div>
      </fieldset>
      <button className="primary create" type="submit" disabled={!name.trim()}><Plus size={15} />Create avatar</button>
    </form>
  </dialog>;
}
