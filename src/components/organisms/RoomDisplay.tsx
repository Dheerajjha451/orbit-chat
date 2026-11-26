export function RoomDisplay({ sent }: { sent: boolean }) {
  return <section className="room-display" aria-label="Writing room">
    <img className="cosmos" src="/orbit.png" alt="" draggable={false} />
    <div className="display-message" role="status">
      <h2>{sent ? 'Let go.' : 'For the things left unsaid.'}</h2>
      <p>{sent ? 'Your words have disappeared.' : 'Write freely. Your words disappear when you send.'}</p>
    </div>
  </section>;
}
