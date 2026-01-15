
'use client'

import { MoreHorizontal } from 'lucide-react';

interface IncidentTableProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    incidents: any[];
}

export default function IncidentTable({ incidents }: IncidentTableProps) {
    return (
        <div className="w-full h-full flex flex-col font-mono text-sm bg-tac-panel border border-tac-border">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-tac-border bg-black/20">
                <h2 className="text-lg font-bold text-white uppercase tracking-tight">Incident Management</h2>
                <div className="text-xs text-gray-500">{incidents.length} RECORDS FOUND</div>
            </div>

            {/* Table Header Row */}
            <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-black/40 border-b border-tac-border text-[10px] uppercase text-gray-500 font-bold tracking-wider">
                <div className="col-span-3">Incident Details</div>
                <div className="col-span-2">Type</div>
                <div className="col-span-2">Priority</div>
                <div className="col-span-2">Location</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-1 text-right">Actions</div>
            </div>

            {/* Rows Container */}
            <div className="flex-1 overflow-y-auto divide-y divide-gray-800">
                {incidents.map((inc) => (
                    <div key={inc._id} className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-white/5 transition-colors group">

                        {/* Details */}
                        <div className="col-span-3">
                            <div className="font-bold text-white text-sm">
                                {inc.description}
                            </div>
                            <div className="text-[10px] text-gray-600 mt-1">ID: #{inc._id.slice(-6).toUpperCase()}</div>
                        </div>

                        {/* Type */}
                        <div className="col-span-2">
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-gray-800 text-gray-400 border border-gray-700 uppercase">
                                {inc.type || 'General'}
                            </span>
                        </div>

                        {/* Priority Badges */}
                        <div className="col-span-2">
                            {inc.severity === 'critical' && (
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-red-500 text-white uppercase">
                                    CRITICAL
                                </span>
                            )}
                            {inc.severity === 'high' && (
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-orange-500 text-black uppercase">
                                    HIGH
                                </span>
                            )}
                            {inc.severity === 'low' && (
                                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500 text-white uppercase">
                                    LOW
                                </span>
                            )}
                        </div>

                        {/* Location */}
                        <div className="col-span-2 text-xs text-gray-400">
                            {inc.location?.coordinates ?
                                `${inc.location.coordinates[1].toFixed(4)}, ${inc.location.coordinates[0].toFixed(4)}` :
                                'Unknown'
                            }
                        </div>

                        {/* Status Pill */}
                        <div className="col-span-2">
                            <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-bold border ${inc.status === 'resolved'
                                    ? 'bg-green-500/10 border-green-500/50 text-green-500'
                                    : 'bg-red-500/10 border-red-500/50 text-red-500'
                                }`}>
                                <div className={`w-1.5 h-1.5 rounded-full ${inc.status === 'resolved' ? 'bg-green-500' : 'bg-red-500 animate-pulse'
                                    }`}></div>
                                {inc.status === 'resolved' ? 'Resolved' : 'Open'}
                            </span>
                        </div>

                        {/* Actions */}
                        <div className="col-span-1 text-right">
                            <button className="text-gray-500 hover:text-white transition-colors">
                                <MoreHorizontal size={16} />
                            </button>
                        </div>
                    </div>
                ))}

                {incidents.length === 0 && (
                    <div className="p-12 text-center text-gray-600 font-mono">
                        NO INCIDENTS LOGGED
                    </div>
                )}
            </div>
        </div>
    );
}
