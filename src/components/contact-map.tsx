'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon
const customIcon = new Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Belgrade coordinates (Novi Beograd area)
const POSITION: [number, number] = [44.8125, 20.4225];

export default function ContactMap() {
  return (
    <MapContainer
      center={POSITION}
      zoom={14}
      className="h-[250px] sm:h-[300px] lg:h-[400px] w-full rounded-xl"
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={POSITION} icon={customIcon}>
        <Popup>
          <div className="text-sm">
            <strong>SOUTH Serbia</strong>
            <br />
            Bulevar Mihajla Pupina 10
            <br />
            11070 Novi Beograd
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  );
}
