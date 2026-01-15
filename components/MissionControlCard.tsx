
'use client'

import { approveMission } from "@/app/actions";
import { useState } from "react";
import { Loader2, Check, Bell, TriangleAlert } from "lucide-react";

interface MissionControlCardProps {
    pendingMission: any; // eslint-disable-line @typescript-eslint/no-explicit-any
    mutate: () => void;
}

export default function MissionControlCard({ pendingMission, mutate }: MissionControlCardProps) {
    const [loading, setLoading] = useState(false);

    if (!pendingMission) {
        return (
            <div className="flex flex-col items-center justify-center p-8 text-center h-full">
                <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-600 flex items-center justify-center mb-4">
                    <Bell size={24} className="text-gray-500" />
                </div>
                <p className="text-gray-500 font-mono text-sm uppercase">No pending missions</p>
                <p className="text-[10px] text-gray-600 mt-2">Awaiting SAT-LINK data...</p>
            </div>
        );
    }

    const handleApprove = async () => {
        setLoading(true);
        await approveMission(pendingMission._id);
        await mutate();
        setLoading(false);
    };

    return (
        <div className="flex flex-col h-full font-mono">
            {/* Industrial Header */}
            <div className="bg-tac-primary text-black p-2 text-xs font-bold uppercase flex justify-between items-center">
                <span>{'//! PROPOSAL_ID: '}{pendingMission._id.slice(-6)}</span>
                <TriangleAlert size={14} className="animate-pulse" />
            </div>

            <div className="p-4 flex-1 overflow-y-auto">
                <div className="mb-4">
                    <label className="text-[10px] text-gray-500 uppercase block mb-1">Target Incident</label>
                    <div className="text-white border border-tac-border p-2 bg-black/40 text-sm">
                        {pendingMission.incident_id?.description || 'UNKNOWN'}
                    </div>
                </div>

                <div className="mb-4 grid grid-cols-2 gap-2">
                    <div>
                        <label className="text-[10px] text-gray-500 uppercase block mb-1">Unit</label>
                        <div className="text-tac-primary text-sm font-bold">
                            {pendingMission.volunteer_id?.name || 'UNIT-X'}
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] text-gray-500 uppercase block mb-1">Coords</label>
                        <div className="text-gray-300 text-[10px] font-mono leading-tight">
                            LAT: {pendingMission.incident_id?.location?.coordinates[1].toFixed(4)}<br />
                            LNG: {pendingMission.incident_id?.location?.coordinates[0].toFixed(4)}
                        </div>
                    </div>
                </div>

                <div className="mb-6">
                    <label className="text-[10px] text-gray-500 uppercase block mb-1">Directive Details</label>
                    <div className="text-xs text-gray-300 border-l-2 border-tac-primary pl-2 py-1">
                        {pendingMission.plan_details || 'Immediate dispatch authorization required.'}
                        <span className="block mt-1 text-tac-primary animate-pulse">_</span>
                    </div>
                </div>

                <button
                    onClick={handleApprove}
                    disabled={loading}
                    className="w-full py-4 bg-tac-primary text-black font-bold uppercase text-sm hover:bg-yellow-400 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 border-b-4 border-yellow-700 disabled:opacity-50 disabled:border-gray-700 disabled:bg-gray-600 disabled:text-gray-400"
                >
                    {loading ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                    {loading ? 'TRANSMITTING...' : '[ ACCEPT MISSION ]'}
                </button>
            </div>
        </div>
    );
}
