'use client';

import { Shield, Radio, MapPin, ChevronRight, Clock } from 'lucide-react';

interface Mission {
    _id: string;
    incident_id?: {
        _id: string;
        description: string;
        type: string;
    };
    volunteer_id?: {
        name: string;
    };
    status: string;
    priority?: string;
}

interface MissionListProps {
    missions: Mission[];
}

export default function MissionList({ missions }: MissionListProps) {
    if (missions.length === 0) {
        return (
            <div className="border border-gray-800 bg-black/20 p-4 rounded-sm flex flex-col items-center justify-center text-center h-48">
                <Shield size={32} className="text-gray-700 mb-2" />
                <h3 className="text-xs font-bold text-gray-500 uppercase font-mono">No Active Missions</h3>
                <p className="text-[10px] text-gray-600 mt-1 font-mono">Standing by for command...</p>
            </div>
        );
    }

    return (
        <div className="border border-gray-800 bg-black/20 rounded-sm overflow-hidden flex flex-col h-full max-h-64">
            <div className="bg-gray-900/80 px-3 py-2 border-b border-gray-700 flex justify-between items-center">
                <h3 className="text-xs font-bold text-gray-400 uppercase font-mono flex items-center gap-2">
                    <Shield size={12} className="text-yellow-500" />
                    Active Missions ({missions.length})
                </h3>
                <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse"></span>
                </div>
            </div>

            <div className="overflow-y-auto p-2 space-y-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
                {missions.map((mission) => (
                    <div
                        key={mission._id}
                        className="bg-gray-900/50 border-l-2 border-yellow-500 p-2 hover:bg-gray-800/50 transition-colors group"
                    >
                        <div className="flex justify-between items-start mb-1">
                            <span className="text-[10px] font-mono text-yellow-500 font-bold">
                                MISSION #{mission._id.slice(-4).toUpperCase()}
                            </span>
                            <span className="text-[9px] font-mono text-gray-500 border border-gray-700 px-1 rounded uppercase">
                                {mission.status}
                            </span>
                        </div>

                        <div className="flex items-center gap-2 mb-1">
                            <Radio size={10} className="text-blue-400" />
                            <span className="text-[10px] font-mono text-blue-200 truncate max-w-[150px]">
                                {mission.volunteer_id?.name || 'Unassigned Unit'}
                            </span>
                        </div>

                        <div className="flex items-start gap-2">
                            <MapPin size={10} className="text-red-400 mt-0.5" />
                            <p className="text-[10px] font-mono text-gray-400 line-clamp-2 leading-tight">
                                {mission.incident_id?.type || 'Incident'} - {mission.incident_id?.description || 'Unknown'}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
