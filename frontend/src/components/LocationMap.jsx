import { MapContainer, Marker, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const markerIcon = new L.DivIcon({
  className: 'heaven-map-marker',
  html: '<span>H</span>',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
})

function MapCenter({ position }) {
  const map = useMap()
  map.setView(position, 13)
  return null
}

export function LocationMap({ position }) {
  return (
    <div className="map-frame" aria-label="Map showing the approximate neighbourhood">
      <MapContainer center={position} zoom={13} scrollWheelZoom={false}>
        <MapCenter position={position} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position} icon={markerIcon} />
      </MapContainer>
    </div>
  )
}
