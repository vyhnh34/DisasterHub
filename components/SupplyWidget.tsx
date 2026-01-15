
'use client'

import { Package, Plus } from 'lucide-react';

interface SupplyItem {
    name: string;
    level: number; // 0-100
    unit: string;
}

const SUPPLIES: SupplyItem[] = [
    { name: 'WATER PACKS', level: 85, unit: 'L' },
    { name: 'MRE RATIONS', level: 42, unit: 'BOX' },
    { name: 'MED KITS', level: 25, unit: 'SET' },
    { name: 'FUEL CELLS', level: 60, unit: 'GAL' },
];

export default function SupplyWidget() {
    return (
        <div className="bg-tac-panel border-2 border-tac-border p-4 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-800">
                <h3 className="text-sm font-bold uppercase text-gray-400 flex items-center gap-2">
                    <Package size={16} className="text-tac-primary" /> Supply Inventory
                </h3>
                <span className="text-[10px] font-mono text-gray-600">SECTOR 7 DEPOT</span>
            </div>

            <div className="grid grid-cols-2 gap-4 flex-1">
                {SUPPLIES.map((item) => (
                    <div key={item.name} className="bg-black/20 p-3 border border-gray-800 relative group text-xs">
                        <div className="flex justify-between items-start mb-2">
                            <span className="font-mono text-gray-300 font-bold">{item.name}</span>
                            <span className={`font-mono ${item.level < 30 ? 'text-tac-alert animate-pulse' : 'text-tac-success'}`}>
                                {item.level}%
                            </span>
                        </div>

                        <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden mb-3">
                            <div
                                className={`h-full transition-all duration-1000 ${item.level < 30 ? 'bg-tac-alert' : item.level < 60 ? 'bg-yellow-500' : 'bg-tac-success'
                                    }`}
                                style={{ width: `${item.level}%` }}
                            ></div>
                        </div>

                        <button className="w-full flex items-center justify-center gap-1 bg-gray-800 hover:bg-tac-primary hover:text-black py-1 transition-colors text-gray-400 font-mono text-xs uppercase border border-gray-700">
                            <Plus size={10} /> Restock
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
