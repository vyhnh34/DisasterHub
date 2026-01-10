
'use client'

import { approveMission } from "@/app/actions";
import { useState } from "react";
import { Loader2, Check, Bell } from "lucide-react";

interface MissionControlCardProps {
    pendingMission: any; // eslint-disable-line @typescript-eslint/no-explicit-any
    mutate: () => void;
}

export default function MissionControlCard({ pendingMission, mutate }: MissionControlCardProps) {
    const [loading, setLoading] = useState(false);

    if (!pendingMission) {
        return (
            <div className="absolute bottom-6 right-6">
                <div className="flex items-center gap-3 px-4 py-3 bg-m3-surface-container-high rounded-2xl shadow-lg border border-[#49454F]">
                    <Bell size={20} className="text-gray-400" />
                    <span className="text-sm text-gray-300">No active missions</span>
                </div>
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
        <div className="absolute bottom-6 right-6 w-96 bg-m3-surface-container rounded-[28px] shadow-xl border border-[#49454F] overflow-hidden">
            {/* Header Image / Color Block */}
            <div className="h-24 bg-gradient-to-r from-m3-primary/20 to-m3-secondary/20 relative p-6 flex flex-col justify-end">
                <h3 className="text-m3-primary font-bold text-sm tracking-wide uppercase">Mission Proposal</h3>
            </div>

            <div className="p-6">
                <h2 className="text-2xl font-normal mb-1">
                    {pendingMission.incident_id?.description || 'Unknown Incident'}
                </h2>
                <p className="text-gray-400 mb-6 text-sm">
                    Target: <span className="text-white">{pendingMission.volunteer_id?.name || 'Unit'}</span>
                </p>

                <div className="bg-m3-surface-container-high p-4 rounded-xl mb-6">
                    <p className="text-xs text-gray-400 mb-1 uppercase tracking-wider">Plan Details</p>
                    <p className="text-sm leading-relaxed">{pendingMission.plan_details || 'Immediate deployment requested.'}</p>
                </div>

                <div className="flex gap-2 justify-end">
                    <button className="px-6 py-2.5 rounded-full text-m3-primary font-medium hover:bg-m3-primary/10 transition-colors text-sm">
                        Cancel
                    </button>
                    <button
                        onClick={handleApprove}
                        disabled={loading}
                        className="px-6 py-2.5 rounded-full bg-m3-primary text-m3-on-primary font-medium hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 shadow-sm disabled:opacity-50"
                    >
                        {loading ? <Loader2 size={18} className="animate-spin" /> : <Check size={18} />}
                        {loading ? 'Authorizing...' : 'Accept Mission'}
                    </button>
                </div>
            </div>
        </div>
    );
}
