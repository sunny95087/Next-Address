import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import L from 'leaflet';

// Fix default marker icon issue in Vite + Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

export default function PropertyMap({ properties }) {
  const validProps = properties.filter((p) => p.latitude && p.longitude);
  const center =
    validProps.length > 0
      ? [validProps[0].latitude, validProps[0].longitude]
      : [22.5937, 78.9629]; // India center fallback

  return (
    <div className="h-[540px] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm z-0">
      <MapContainer center={center} zoom={5} scrollWheelZoom={true} className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {validProps.map((prop) => (
          <Marker key={prop._id} position={[prop.latitude, prop.longitude]}>
            <Popup>
              <div className="w-48 space-y-1">
                <img
                  src={prop.imageUrl}
                  alt={prop.title}
                  className="w-full h-24 object-cover rounded"
                />
                <p className="font-bold text-sm text-slate-800 leading-tight">{prop.title}</p>
                <p className="text-xs text-slate-500">
                  {prop.locality}, {prop.city}
                </p>
                <p className="text-indigo-600 font-bold text-sm">
                  ₹{prop.price.toLocaleString()} {prop.purpose === 'Rent' ? '/mo' : ''}
                </p>
                <Link
                  to={`/property/${prop._id}`}
                  className="block text-center bg-indigo-600 text-white text-xs py-1 rounded mt-1"
                >
                  View Details
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}