import { useState } from 'react';
import eventsData from './data/events.json';
import EventList from './components/EventList';
import EventMap from './components/EventMap';
import Filter from './components/Filter';

export default function App() {
  const [activeId, setActiveId] = useState(null);
  const [hoverId, setHoverId] = useState(null);
  const [filter, setFilter] = useState(null);

  const categories = [...new Set(eventsData.map(ev => ev.category))];

  const filteredEvents = filter
    ? eventsData.filter(ev => ev.category === filter)
    : eventsData;

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ marginBottom: '15px' }}>Air Race Events</h2>
      <Filter categories={categories} selected={filter} onChange={setFilter} />
      <EventMap
        events={filteredEvents}
        activeId={hoverId || activeId}
        onMarkerHover={setHoverId}
        onMarkerClick={setActiveId}
      />
      <EventList
        events={filteredEvents}
        activeId={hoverId || activeId}
        onHover={setHoverId}
        onClick={setActiveId}
      />
    </div>
  );
}