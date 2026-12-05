
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

function MapView({ workplace, accommodations }) {
  if (!workplace) {
    return null;
  }

  const center = [
    workplace.latitude,
    workplace.longitude,
  ];

  return (
    <div className="map-wrapper">
      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom={true}
        style={{
          height: "450px",
          width: "100%",
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Workplace marker */}
        <Marker position={center}>
          <Popup>
            <strong>Workplace</strong>
            <br />
            {workplace.name}
          </Popup>
        </Marker>

        {/* Accommodation markers */}
        {accommodations.map((item) => (
          <Marker
            key={item.id}
            position={[
              item.latitude,
              item.longitude,
            ]}
          >
            <Popup>
              <strong>{item.name}</strong>
              <br />
              {item.area}, {item.city}
              <br />
              ₹{item.price}/month
              <br />
              {item.distance} km away
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default MapView;
