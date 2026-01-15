
'use client'

import { approveMission, rejectMission } from "@/app/actions";
import { useState } from "react";
import { Loader2, Check, X, Target } from "lucide-react";

interface AllocationRequestProps {
    mission: any; // eslint-disable-line @typescript-eslint/no-explicit-any
    onComplete: () => void;
}

export default function AllocationRequest({ mission, onComplete }: AllocationRequestProps) {
    const [loading, setLoading] = useState<'approve' | 'reject' | null>(null);

    const handleApprove = async () => {
        setLoading('approve');
        await approveMission(mission._id);
        onComplete();
        setLoading(null);
    };

    const handleReject = async () => {
        setLoading('reject');
        await rejectMission(mission._id);
        onComplete(); // Effectively removes from list by refreshing parent
        setLoading(null);
    };

    return (
        <div className="bg-tac-panel border-2 border-tac-border p-4 mb-4 font-mono">
            {/* Header */}
            <div className="flex justify-between items-start mb-3 border-b border-gray-700 pb-2">
                <div>
                    <h4 className="text-tac-primary text-xs font-bold uppercase">MISSION_REQ #{mission._id.slice(-4)}</h4>
                    <p className="text-[10px] text-gray-500">DISPATCH AUTHORIZATION</p>
                </div>
                <Target size={16} className="text-gray-600" />
            </div>

            {/* Content */}
            <div className="mb-4 space-y-2">
                <div className="text-sm">
                    <span className="text-gray-500 text-[10px] uppercase block">DIRECTIVE:</span>
                    <span className="text-white">Dispatch <span className="font-bold text-blue-400">{mission.volunteer_id?.name || 'UNIT'}</span> to Incident <span className="font-bold text-red-400">{mission.incident_id?._id.slice(-4)}</span></span>
                </div>
                <div className="text-[10px] bg-black/30 p-2 border border-tac-border text-gray-400">
                    {mission.plan_details || 'Immediate response required.'}
                </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-2">
                <button
                    onClick={handleReject}
                    disabled={!!loading}
                    className="py-2 bg-red-900/50 hover:bg-red-800 text-red-200 border border-red-900 text-xs font-bold uppercase flex justify-center items-center gap-2 transition-colors disabled:opacity-50"
                >
                    {loading === 'reject' ? <Loader2 size={12} className="animate-spin" /> : <X size={12} />}
                    REJECT
                </button>
                <button
                    onClick={handleApprove}
                    disabled={!!loading}
                    className="py-2 bg-green-900/50 hover:bg-green-800 text-green-200 border border-green-900 text-xs font-bold uppercase flex justify-center items-center gap-2 transition-colors disabled:opacity-50"
                >
                    {loading === 'approve' ? <Loader2 size={12} className="animate-spin" /> : <Check size={12} />}
                    APPROVE
                </button>
            </div>
        </div>
    );
}
