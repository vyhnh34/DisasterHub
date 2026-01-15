
'use client'

import dynamic from 'next/dynamic';
import { useDisasterState } from '@/hooks/useDisasterState';
import { Loader2, Users, MapPin, Phone } from 'lucide-react';

const Map = dynamic(() => import('@/components/Map'), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full flex flex-col items-center justify-center bg-tac-bg text-tac-primary font-mono border-2 border-tac-border">
            <Loader2 className="w-12 h-12 animate-spin mb-4" />
            <span className="animate-pulse">INITIALIZING TACTICAL GRID...</span>
        </div>
    )
});

export default function VolunteersPage() {
    const { volunteers, incidents } = useDisasterState();

    return (
        <div className="flex h-full w-full overflow-hidden">
            {/* Main Map Area (70%) */}
            <div className="w-[70%] relative border-r-2 border-tac-border h-full bg-tac-bg">
                <div className="absolute top-4 left-4 z-[900] bg-black/80 text-tac-primary text-xs px-2 py-1 font-bold border border-tac-primary/30">
                    UNIT TRACKING // LIVE
                </div>

                {/* @ts-expect-error Map props mismatch if any */}
                <Map volunteers={volunteers} incidents={incidents} />

                <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(31,41,55,0)_1px,transparent_1px),linear-gradient(90deg,rgba(31,41,55,0)_1px,transparent_1px)] bg-[size:40px_40px] opacity-10"></div>

                {/* Floating Legend Box (Bottom Left) */}
                <div className="absolute bottom-6 left-6 z-[900] bg-black/90 border border-tac-border p-3 rounded shadow-lg text-xs font-mono">
                    <h4 className="text-gray-400 font-bold mb-2 uppercase tracking-wider">Unit Status</h4>
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_5px_#22c55e]"></div>
                            <span className="text-gray-300">Idle / Ready</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_5px_#f97316]"></div>
                            <span className="text-gray-300">En Route</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_5px_#a855f7]"></div>
                            <span className="text-gray-300">On Site</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Unit Directory Sidebar (30%) */}
            <div className="w-[30%] bg-tac-panel border-l-2 border-tac-border flex flex-col h-full min-w-[320px]">
                <div className="p-4 border-b-2 border-tac-border bg-black/20 flex justify-between items-center">
                    <h3 className="text-sm font-bold uppercase text-gray-400 flex items-center gap-2">
                        <Users size={16} className="text-tac-primary" /> Unit Directory
                    </h3>
                </div>

                <div className="flex-1 p-4 overflow-y-auto space-y-3">
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {volunteers.map((vol: any, index: number) => (
                        <div key={vol._id} className="bg-slate-800 rounded p-4 relative group border border-slate-700 hover:border-slate-600 transition-colors">

                            <div className="flex justify-between items-start mb-1">
                                <h4 className="font-mono font-bold text-white text-base">{vol.name}</h4>
                                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/50">
                                    ACTIVE
                                </span>
                            </div>

                            <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-3">
                                {vol.capabilities?.[0] || 'SPECIALIST'}
                            </div>

                            <div className="grid grid-cols-1 gap-y-2 text-xs font-mono text-gray-300">
                                <div className="flex items-center gap-2">
                                    <span className="p-1 bg-slate-900 rounded text-gray-400"><Phone size={12} /></span>
                                    <span>555-010{index}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="p-1 bg-slate-900 rounded text-gray-400"><MapPin size={12} /></span>
                                    <span>
                                        {vol.location?.coordinates ?
                                            `${vol.location.coordinates[1].toFixed(4)}, ${vol.location.coordinates[0].toFixed(4)}` :
                                            'NO SIGNAL'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}

                    {volunteers.length === 0 && (
                        <div className="text-center text-gray-500 text-xs py-10 font-mono">
                            <Loader2 className="animate-spin mx-auto mb-2" size={20} />
                            SEARCHING FOR UNITS...
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
