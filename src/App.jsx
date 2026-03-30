
import { useState } from 'react';
import eventsData from './data/events.json';
import EventList from './components/EventList';
import EventMap from './components/EventMap';
import Filter from './components/Filter';

export default function App() {
  const [activeId, setActiveId] = useState(null);
  const [hoverId, setHoverId] = useState(null);
  const [filter, setFilter] = useState(null);
  const [search, setSearch] = useState('');

  const categories = [...new Set(eventsData.map(ev => ev.category))];

  // Apply category filter
  let filteredEvents = filter
    ? eventsData.filter(ev => ev.category === filter)
    : eventsData;

  // Apply search filter
  if (search.trim() !== '') {
    filteredEvents = filteredEvents.filter(
      ev =>
        ev.address.toLowerCase().includes(search.toLowerCase()) ||
        ev.country.toLowerCase().includes(search.toLowerCase())
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      
      {/* --- HEADING --- */}
      <h2 style={{ textAlign: 'center', marginBottom: '15px' }}>Air Race Events</h2>

      {/* --- MAP BELOW HEADING --- */}
      <EventMap
        events={filteredEvents}
        activeId={hoverId || activeId}
        onMarkerHover={setHoverId}
        onMarkerClick={setActiveId}
        style={{ height: '400px', width: '100%', marginBottom: '20px' }}
      />

      {/* --- FILTER DROPDOWN + SEARCH --- */}
      <Filter
        categories={categories}
        selected={filter}
        onChange={setFilter}
        search={search}
        onSearch={setSearch}
      />

      {/* --- GRID LIST OF EVENTS --- */}
      <EventList
        events={filteredEvents}
        activeId={hoverId || activeId}
        onHover={setHoverId}
        onClick={setActiveId}
      />
    </div>
  );
}