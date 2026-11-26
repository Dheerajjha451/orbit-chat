import { useEffect, useState } from 'react';
import { useAvatars } from '../../hooks/useAvatars';
import type { ThemeId } from '../../constants/themes';
import { ThemePicker } from '../molecules/ThemePicker';
import { IdentityBar } from '../molecules/IdentityBar';
import { AvatarDialog } from '../organisms/AvatarDialog';
import { Composer } from '../organisms/Composer';
import { RoomDisplay } from '../organisms/RoomDisplay';

export function ChatRoom() {
  const [theme, setTheme] = useState<ThemeId>('general');
  const [managerOpen, setManagerOpen] = useState(false);
  const [receipt, setReceipt] = useState(0);
  const session = useAvatars();

  useEffect(() => {
    if (!receipt) return;
    const timer = window.setTimeout(() => setReceipt(0), 2200);
    return () => window.clearTimeout(timer);
  }, [receipt]);

  return <main className="shell" data-theme={theme}>
    <header className="masthead">
      <h1 className="brand"><img src="/icon/128.png" alt="" width="34" height="34" />Orbit</h1>
      <IdentityBar avatar={session.active} open={() => setManagerOpen(true)} />
    </header>
    <div className="room">
      <RoomDisplay sent={receipt > 0} />
      <Composer recipientName={session.active.name} onSend={() => setReceipt(previous => previous + 1)} />
      <ThemePicker theme={theme} choose={setTheme} />
    </div>
    {managerOpen && <AvatarDialog {...session} close={() => setManagerOpen(false)} />}
  </main>;
}
