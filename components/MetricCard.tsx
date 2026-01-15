
'use client'

import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    variant?: 'neutral' | 'alert' | 'success' | 'info';
}

export default function MetricCard({ title, value, icon: Icon, variant = 'neutral' }: MetricCardProps) {
    const getColors = () => {
        switch (variant) {
            case 'alert': return 'text-tac-alert border-tac-alert/50';
            case 'success': return 'text-tac-success border-tac-success/50';
            case 'info': return 'text-blue-400 border-blue-500/50';
            default: return 'text-tac-primary border-tac-border';
        }
    };

    const getBgGlow = () => {
        switch (variant) {
            case 'alert': return 'shadow-[0_0_15px_rgba(239,68,68,0.1)]';
            case 'success': return 'shadow-[0_0_15px_rgba(34,197,94,0.1)]';
            case 'info': return 'shadow-[0_0_15px_rgba(59,130,246,0.1)]';
            default: return 'shadow-[0_0_10px_rgba(31,41,55,0.5)]';
        }
    };

    return (
        <div className={`
      bg-tac-panel border-2 p-4 relative overflow-hidden group hover:border-opacity-100 transition-all duration-300
      ${getColors()} ${getBgGlow()}
    `}>
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                <Icon size={64} />
            </div>

            <div className="relative z-10 flex flex-col justify-between h-full">
                <div className="flex items-center gap-2 mb-2 opacity-80">
                    <Icon size={16} />
                    <span className="text-xs font-mono uppercase tracking-wider font-bold text-gray-400">{title}</span>
                </div>

                <div className="text-3xl lg:text-4xl font-mono font-bold tracking-tighter tabular-nums text-white">
                    {value}
                </div>

                {/* Decorative grid lines */}
                <div className="absolute bottom-2 right-2 flex gap-1">
                    <div className={`w-1 h-1 rounded-full ${variant === 'alert' ? 'bg-red-500' : variant === 'info' ? 'bg-blue-500' : variant === 'success' ? 'bg-green-500' : 'bg-gray-700'}`}></div>
                    <div className="w-1 h-1 rounded-full bg-gray-700"></div>
                    <div className="w-1 h-1 rounded-full bg-gray-700"></div>
                </div>
            </div>
        </div>
    );
}
