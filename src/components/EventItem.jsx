
export default function EventItem({ event, onHover, onClick, isActive }) {
  return (
    <div
      onMouseEnter={() => onHover(event.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick(event.id)}
      style={{
        padding: '15px',
        border: isActive ? '2px solid #007bff' : '1px solid #ccc',
        borderRadius: '8px',
        cursor: 'pointer',
        background: isActive ? '#e6f0ff' : '#fff',
        transition: 'all 0.2s',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        textAlign: 'center',
      }}
    >
      <h4 style={{ margin: 0 }}>{event.title}</h4>
      <p style={{ margin: 0, fontSize: '0.9rem', color: '#555' }}>
        {event.description}
      </p>
      <small style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', color: '#777' }}>
        {event.address},
        {/* Location pin SVG */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="14"
          width="14"
          viewBox="0 0 24 24"
          fill="#ff4d4d"
        >
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5 14.5 7.62 14.5 9 13.38 11.5 12 11.5z" />
        </svg>
        {event.country}
      </small>
    </div>
  );
}