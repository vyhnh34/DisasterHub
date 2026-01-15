'use client'

import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { divIcon } from 'leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import { TriangleAlert, Package, Thermometer, Radio, CheckCircle2, Shield } from 'lucide-react';
import { useEffect, useState, useTransition, useRef } from 'react';
import { dispatchIncident } from '@/app/actions';

// Common types
interface Coordinates {
    coordinates: [number, number]; // [long, lat] locally
}

interface Volunteer {
    _id: string;
    name: string;
    location: Coordinates;
    status: string;
    capabilities: string[];
    inventory?: {
        medical_kits: number;
        water_packs: number;
    };
}

interface Incident {
    _id: string;
    type?: string;
    description: string;
    location: Coordinates;
    severity: string;
    status: string;
    needs?: string[];
    dispatched?: boolean;
}

interface MapProps {
    volunteers: Volunteer[];
    incidents: Incident[];
    activeMissions?: any[];
    focusIncidentId?: string | null;
}

export default function Map({ volunteers, incidents, activeMissions = [], focusIncidentId }: MapProps) {
    const [isMounted, setIsMounted] = useState(false);
    const [isPending, startTransition] = useTransition();
    const markerRefs = useRef<{ [key: string]: L.Marker | null }>({});

    // Auto-focus logic
    useEffect(() => {
        if (focusIncidentId && markerRefs.current[focusIncidentId]) {
            const marker = markerRefs.current[focusIncidentId];
            if (marker) {
                marker.openPopup();
            }
        }
    }, [focusIncidentId]);

    const handleDispatch = (id: string) => {
        startTransition(async () => {
            await dispatchIncident(id);
        });
    };

    // 1. Fix Leaflet Icons & Mount Check (SSR Protection)
    useEffect(() => {
        setIsMounted(true);
        (async function initLeaflet() {
            const L = (await import('leaflet')).default;
            // @ts-expect-error Leaflet internal keys
            delete L.Icon.Default.prototype._getIconUrl;
            L.Icon.Default.mergeOptions({
                iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
                iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
                shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
            });
        })();
    }, []);

    // Icon Definitions 
    const volunteerIcon = divIcon({
        className: '',
        html: renderToStaticMarkup(
            <div className="relative flex items-center justify-center w-6 h-6 group">
                {/* Static Blue Box/Marker */}
                <div className="relative z-10 w-4 h-4 bg-blue-500 rounded-sm shadow-[0_0_10px_#3B82F6] border border-black flex items-center justify-center cursor-pointer transition-transform group-hover:scale-125">
                </div>
            </div>
        ),
        iconSize: [24, 24],
        iconAnchor: [12, 12],
    });

    const incidentIcon = divIcon({
        className: '',
        html: renderToStaticMarkup(
            <div className="relative flex items-center justify-center w-8 h-8 text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.8)] animate-pulse">
                <TriangleAlert size={32} fill="currentColor" />
            </div>
        ),
        iconSize: [32, 32],
        iconAnchor: [16, 16],
    });

    const missionIcon = divIcon({
        className: '',
        html: renderToStaticMarkup(
            <div className="relative flex items-center justify-center w-8 h-8 group">
                <div className="absolute inset-0 rounded-full border-2 border-yellow-500 animate-ping opacity-75"></div>
                <div className="relative z-10 w-6 h-6 bg-yellow-500 rounded-full border-2 border-black shadow-[0_0_15px_#EAB308] flex items-center justify-center">
                    <Shield size={14} className="text-black" />
                </div>
            </div>
        ),
        iconSize: [32, 32],
        iconAnchor: [16, 16],
    });

    if (!isMounted) {
        return <div className="w-full h-full flex items-center justify-center bg-tac-bg text-tac-primary font-mono animate-pulse">INITIALIZING MAP SYSTEM...</div>;
    }

    return (
        <MapContainer
            center={[37.7749, -122.4194]} // San Francisco
            zoom={12}
            style={{ height: '100%', width: '100%', borderRadius: '0.25rem', zIndex: 0, backgroundColor: '#1F2937' }} // tac-bg
            className="z-0 border-2 border-tac-border"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            <style jsx global>{`
                .leaflet-popup-content-wrapper, .leaflet-popup-tip {
                    background-color: #111827 !important; /* gray-900 */
                    color: white !important;
                    border: 1px solid #EF4444; /* red-500 */
                }
                .leaflet-popup-content {
                    margin: 0 !important;
                }
                .leaflet-container a.leaflet-popup-close-button {
                    color: #EF4444 !important;
                }
                .leaflet-popup-content div::-webkit-scrollbar {
                    width: 6px;
                }
                .leaflet-popup-content div::-webkit-scrollbar-track {
                    background: transparent;
                }
                .leaflet-popup-content div::-webkit-scrollbar-thumb {
                    background-color: #374151; /* gray-700 */
                    border-radius: 3px;
                }
            `}</style>

            {/* VOLUNTEERS */}
            {volunteers.map((v) => (
                <Marker
                    key={v._id}
                    position={[v.location.coordinates[1], v.location.coordinates[0]]}
                    icon={volunteerIcon}
                >
                    <Popup className="glass-popup bg-gray-900 border border-blue-500 text-blue-100 font-mono">
                        <div className="p-2 min-w-[200px]">
                            <h3 className="font-bold text-blue-400 border-b border-blue-800 mb-2">{v.name}</h3>
                            <p className="text-xs mb-2">STATUS: <span className={v.status === 'idle' ? 'text-green-400' : 'text-yellow-400'}>{v.status.toUpperCase()}</span></p>

                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="bg-blue-900/30 p-1 flex items-center gap-1">
                                    <Thermometer size={12} /> Kits: {v.inventory?.medical_kits || 0}
                                </div>
                                <div className="bg-blue-900/30 p-1 flex items-center gap-1">
                                    <Package size={12} /> Water: {v.inventory?.water_packs || 0}
                                </div>
                            </div>
                        </div>
                    </Popup>
                </Marker>
            ))}

            {/* INCIDENTS */}
            {incidents.map((inc) => {
                const isMission = inc.dispatched;
                const linkedMission = activeMissions.find(m => m.incident_id?._id === inc._id || m.incident_id === inc._id);

                return (
                    <Marker
                        key={inc._id}
                        ref={(el) => {
                            if (el) markerRefs.current[inc._id] = el;
                        }}
                        position={[inc.location.coordinates[1], inc.location.coordinates[0]]}
                        icon={isMission ? missionIcon : incidentIcon}
                    >
                        <Popup className={`glass-popup font-mono min-w-[300px] max-w-[350px] ${isMission ? 'border-yellow-500' : 'border-red-500'}`}>
                            <div className="p-4 max-h-[300px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
                                <div className={`flex justify-between items-start border-b pb-3 mb-3 ${isMission ? 'border-yellow-900/50' : 'border-red-900/50'}`}>
                                    <div>
                                        <h3 className={`font-bold text-xl tracking-tight ${isMission ? 'text-yellow-500' : 'text-red-500'}`}>
                                            {(inc.type || 'INCIDENT').toUpperCase()}
                                        </h3>
                                        <div className="flex items-center gap-2 text-sm mt-1">
                                            <span className="text-gray-400 text-xs font-bold">STATUS:</span>
                                            <span className={inc.status === 'resolved' ? 'text-green-400' : isMission ? 'text-yellow-400 uppercase font-bold tracking-wider' : 'text-red-400 uppercase font-bold tracking-wider'}>
                                                {isMission ? 'IN PROGRESS' : (inc.status || 'ACTIVE')}
                                            </span>
                                        </div>
                                    </div>
                                    {isMission && (
                                        <div className="flex items-center gap-1 text-black bg-yellow-500 px-2 py-1 rounded font-bold text-xs shadow-[0_0_10px_rgba(234,179,8,0.4)]">
                                            <Shield size={14} />
                                            <span>MISSION</span>
                                        </div>
                                    )}
                                </div>

                                {isMission ? (
                                    /* MISSION VIEW */
                                    <div className="mb-4 space-y-3">
                                        <div className="bg-yellow-900/20 border-l-2 border-yellow-500 p-2">
                                            <p className="text-[10px] text-yellow-600 uppercase font-bold mb-1">Mission Objective</p>
                                            <p className="text-sm text-yellow-100 leading-snug">
                                                {linkedMission?.plan_details || "Respond to incident and provide support as requested."}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="bg-black/40 p-2 rounded border border-gray-800">
                                                <p className="text-[10px] text-gray-500 uppercase">Assigned Unit</p>
                                                <div className="flex items-center gap-1 text-blue-400 font-bold text-xs mt-1">
                                                    <Radio size={12} />
                                                    <span>{linkedMission?.volunteer_id?.name || 'Unit Alpha'}</span>
                                                </div>
                                            </div>
                                            <div className="bg-black/40 p-2 rounded border border-gray-800">
                                                <p className="text-[10px] text-gray-500 uppercase">ETA</p>
                                                <div className="text-gray-200 font-bold text-xs mt-1">
                                                    -- : --
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    /* INCIDENT VIEW */
                                    <div className="mb-4">
                                        <p className="text-gray-400 text-[10px] uppercase font-bold mb-1 tracking-wider">Situation Report</p>
                                        <p className="text-base text-gray-100 font-medium leading-relaxed pl-2 border-l-2 border-red-600">
                                            {inc.description}
                                        </p>
                                    </div>
                                )}

                                {/* NEEDS - Show for both, but maybe style differently */}
                                {!isMission && inc.needs && inc.needs.length > 0 && (
                                    <div className="mb-5">
                                        <p className="text-gray-400 text-[10px] uppercase font-bold mb-2 tracking-wider">Required Support</p>
                                        <div className="flex flex-wrap gap-2">
                                            {inc.needs.map((need, idx) => (
                                                <span key={idx} className="text-xs font-bold bg-red-950 text-red-100 px-3 py-1.5 border border-red-800 rounded shadow-sm">
                                                    {need}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {!inc.dispatched && (
                                    <button
                                        onClick={() => handleDispatch(inc._id)}
                                        disabled={isPending}
                                        className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-4 rounded flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-900/50 hover:shadow-red-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <Radio size={18} className={isPending ? 'animate-pulse' : ''} />
                                        {isPending ? 'DISPATCHING...' : 'DISPATCH UNITS'}
                                    </button>
                                )}
                            </div>
                        </Popup>
                    </Marker>
                )
            })}

            {/* MISSION PATHS (Polylines) */}
            {activeMissions.map(mission => {
                if (!mission.volunteer_id?.location || !mission.incident_id?.location) return null;
                const volPos: [number, number] = [mission.volunteer_id.location.coordinates[1], mission.volunteer_id.location.coordinates[0]];
                const incPos: [number, number] = [mission.incident_id.location.coordinates[1], mission.incident_id.location.coordinates[0]];

                return <Polyline
                    key={mission._id}
                    positions={[volPos, incPos]}
                    color="#FACC15" // Safety Yellow
                    weight={2}
                    dashArray="5, 10"
                    opacity={0.8}
                />;
            })}

        </MapContainer>
    );
}
