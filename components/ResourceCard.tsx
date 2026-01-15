
'use client'

import { Package, MapPin } from 'lucide-react';

interface ResourceCardProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resource: any;
}

export default function ResourceCard({ resource }: ResourceCardProps) {
    const percentage = Math.round((resource.quantity / resource.max_capacity) * 100);
    const isCritical = percentage < 20;
    const isLow = percentage < 50 && !isCritical;

    return (
        <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden flex flex-col shadow-lg">
            {/* Header */}
            <div className="p-4 bg-slate-900/50 border-b border-slate-700 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Package className="text-tac-primary" size={18} />
                    <h3 className="font-bold text-white text-sm uppercase">{resource.name}</h3>
                </div>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${resource.status === 'Normal' ? 'bg-green-500/10 border-green-500 text-green-500' :
                        resource.status === 'Critical' ? 'bg-red-500/10 border-red-500 text-red-500 animate-pulse' :
                            'bg-yellow-500/10 border-yellow-500 text-yellow-500'
                    }`}>
                    {resource.status}
                </span>
            </div>

            {/* Body */}
            <div className="p-4 flex-1 space-y-4">

                {/* Progress Bar */}
                <div>
                    <div className="flex justify-between text-[10px] text-gray-400 mb-1 font-mono uppercase">
                        <span>Quantity</span>
                        <span>{resource.quantity} / {resource.max_capacity}</span>
                    </div>
                    <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                        <div
                            className={`h-full transition-all duration-500 ${isCritical ? 'bg-red-500' : isLow ? 'bg-yellow-500' : 'bg-blue-500'
                                }`}
                            style={{ width: `${percentage}%` }}
                        ></div>
                    </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-2 text-xs text-gray-400 font-mono bg-slate-900/30 p-2 rounded">
                    <MapPin size={14} className="mt-0.5" />
                    <span className="leading-tight">
                        Location: <span className="text-gray-300 font-bold">{resource.location}</span>
                    </span>
                </div>
            </div>

            {/* Footer */}
            <div className="p-3 bg-slate-900/80 border-t border-slate-700">
                <button className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-wider rounded transition-colors shadow-lg active:scale-95">
                    Restock Request
                </button>
            </div>
        </div>
    );
}
