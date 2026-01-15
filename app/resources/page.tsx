
'use client'

import { useDisasterState } from '@/hooks/useDisasterState';
import ResourceCard from '@/components/ResourceCard';
import { Package, AlertTriangle } from 'lucide-react';

export default function ResourcesPage() {
    const { resources } = useDisasterState();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const lowStockCount = resources.filter((r: any) => r.status !== 'Normal').length;

    return (
        <div className="h-full flex flex-col p-6 bg-tac-bg overflow-hidden gap-6">
            {/* Header Summary */}
            <div className="flex justify-between items-center pb-4 border-b-2 border-tac-border">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500/10 border border-blue-500 rounded">
                        <Package className="text-blue-500" size={24} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white tracking-tight uppercase">Supply Logistics</h1>
                        <p className="text-xs text-gray-500 font-mono">GLOBAL INVENTORY TRACKING</p>
                    </div>
                </div>

                <div className="flex gap-6">
                    <div className="text-right">
                        <div className="text-2xl font-mono font-bold text-white">{resources.length}</div>
                        <div className="text-[10px] text-gray-500 uppercase font-mono">Total Items</div>
                    </div>
                    <div className="text-right">
                        <div className={`text-2xl font-mono font-bold ${lowStockCount > 0 ? 'text-red-500 animate-pulse' : 'text-gray-500'}`}>
                            {lowStockCount}
                        </div>
                        <div className="text-[10px] text-gray-500 uppercase font-mono flex items-center justify-end gap-1">
                            {lowStockCount > 0 && <AlertTriangle size={10} className="text-red-500" />} Below Threshold
                        </div>
                    </div>
                </div>
            </div>

            {/* Grid Area */}
            <div className="flex-1 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-6">
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {resources.map((res: any) => (
                        <ResourceCard key={res._id} resource={res} />
                    ))}

                    {resources.length === 0 && (
                        <div className="col-span-full h-64 flex flex-col items-center justify-center text-gray-500 font-mono border-2 border-dashed border-gray-800 rounded-lg">
                            <span className="animate-pulse">Loading Inventory Manifest...</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
