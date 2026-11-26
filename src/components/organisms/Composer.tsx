import { useRef, useState } from 'react';
import { CornerDownLeft, Send } from 'lucide-react';

export function Composer({ recipientName, onSend }: { recipientName: string; onSend: () => void }) {
  const [draft, setDraft] = useState('');
  const input = useRef<HTMLTextAreaElement>(null);

  function send() {
    if (!draft.trim()) return;
    setDraft('');
    onSend();
    input.current?.focus();
  }

  return <form className="composer" onSubmit={event => { event.preventDefault(); send(); }}>
    <textarea ref={input} aria-label="Message" placeholder={`Dear ${recipientName},`} rows={2} value={draft}
      autoComplete="off" spellCheck={false} onChange={event => setDraft(event.target.value)}
      onKeyDown={event => {
        if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing && event.nativeEvent.keyCode !== 229) {
          event.preventDefault();
          send();
        }
      }} />
    <div className="compose-actions"><span className="key-hint"><CornerDownLeft size={12} /> Enter to send</span>
      <button className="primary send" type="submit" disabled={!draft.trim()}>Send <Send size={14} /></button>
    </div>
  </form>;
}
