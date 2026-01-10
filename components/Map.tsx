
'use client'

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { divIcon } from 'leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import { TriangleAlert, User } from 'lucide-react';

// Fix Leaflet clean up
import L from 'leaflet';
// @ts-expect-error Leaflet internal override
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapProps {
    volunteers: any[]; // eslint-disable-line @typescript-eslint/no-explicit-any
    incidents: any[]; // eslint-disable-line @typescript-eslint/no-explicit-any
}

export default function Map({ volunteers, incidents }: MapProps) {

    // Custom Icons
    const volunteerIcon = divIcon({
        className: '',
        html: renderToStaticMarkup(
            <div className="relative flex items-center justify-center w-6 h-6">
                <div className="absolute w-full h-full bg-m3-secondary rounded-full opacity-75 animate-ping"></div>
                <div className="relative z-10 w-6 h-6 bg-m3-secondary rounded-full shadow-lg border-2 border-white flex items-center justify-center">
                    <User size={14} className="text-m3-on-secondary" />
                </div>
            </div>
        ),
        iconSize: [24, 24],
        iconAnchor: [12, 12],
    });

    const incidentIcon = divIcon({
        className: '',
        html: renderToStaticMarkup(
            <div className="relative flex items-center justify-center w-8 h-8 text-m3-error drop-shadow-lg animate-pulse">
                <TriangleAlert size={32} fill="currentColor" />
            </div>
        ),
        iconSize: [32, 32],
        iconAnchor: [16, 16],
    });

    return (
        <MapContainer
            center={[34.0522, -118.2437]} // Default: Los Angeles (adjust if needed, or user location)
            zoom={13}
            style={{ height: '100%', width: '100%', borderRadius: '0.75rem', zIndex: 0 }}
            className="glass-border border"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" // Dark theme map
            />

            {volunteers.map((v) => (
                <Marker
                    key={v._id}
                    // Mongo: [Long, Lat] -> Leaflet: [Lat, Long]
                    position={[v.location.coordinates[1], v.location.coordinates[0]]}
                    icon={volunteerIcon}
                >
                    <Popup className="glass-popup">
                        <div className="p-2 text-black">
                            <h3 className="font-bold">{v.name}</h3>
                            <p className="text-sm">Status: <span className="uppercase font-mono">{v.status}</span></p>
                            <div className="flex gap-1 mt-1 flex-wrap">
                                {v.capabilities?.map((cap: string) => (
                                    <span key={cap} className="text-xs bg-purple-100 text-purple-800 px-1 rounded">{cap}</span>
                                ))}
                            </div>
                        </div>
                    </Popup>
                </Marker>
            ))}

            {incidents.map((inc) => (
                <Marker
                    key={inc._id}
                    position={[inc.location.coordinates[1], inc.location.coordinates[0]]}
                    icon={incidentIcon}
                >
                    <Popup className="glass-popup">
                        <div className="p-2 text-black">
                            <h3 className="font-bold text-red-600">INCIDENT</h3>
                            <p className="font-semibold">{inc.description}</p>
                            <p className="text-sm">Severity: {inc.severity}</p>
                            <p className="text-sm text-gray-500">Status: {inc.status}</p>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}
