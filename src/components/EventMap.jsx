import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png')
});

function MapUpdater({ coordinates }) {
  const map = useMap();
  useEffect(() => {
    if (coordinates) {
      map.setView([coordinates.lat, coordinates.lng], 6);
    }
  }, [coordinates, map]);
  return null;
}

export default function EventMap({ events, activeId, onMarkerHover, onMarkerClick }) {
  const activeEvent = events.find(ev => ev.id === activeId);

  return (
    <MapContainer center={[20, 0]} zoom={2} style={{ height: '400px', width: '100%', marginBottom: '20px' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {events.map(ev => (
        <Marker
          key={ev.id}
          position={[ev.coordinates.lat, ev.coordinates.lng]}
          eventHandlers={{
            mouseover: () => onMarkerHover(ev.id),
            mouseout: () => onMarkerHover(null),
            click: () => onMarkerClick(ev.id)
          }}
        >
          <Popup>
            <strong>{ev.title}</strong><br />
            {ev.description}
          </Popup>
        </Marker>
      ))}
      {activeEvent && <MapUpdater coordinates={activeEvent.coordinates} />}
    </MapContainer>
  );
}