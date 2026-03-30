import EventItem from './EventItem';

export default function EventList({ events, onHover, onClick, activeId }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '15px',
        marginTop: '20px'
      }}
    >
      {events.map(ev => (
        <EventItem
          key={ev.id}
          event={ev}
          onHover={onHover}
          onClick={onClick}
          isActive={activeId === ev.id}
        />
      ))}
    </div>
  );
}