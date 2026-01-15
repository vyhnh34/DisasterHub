
'use client'

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Zap, Package, Radio } from 'lucide-react';

const MENU_ITEMS = [
    { name: 'DASHBOARD', path: '/', icon: LayoutDashboard },
    { name: 'VOLUNTEERS', path: '/volunteers', icon: Users },
    { name: 'RESOURCES', path: '/resources', icon: Package },
    { name: 'INCIDENTS', path: '/incidents', icon: Zap },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="w-64 h-full bg-tac-panel border-r-2 border-tac-border flex flex-col flex-shrink-0">
            <div className="p-6 border-b-2 border-tac-border">
                <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-tac-success rounded-sm animate-pulse shadow-[0_0_8px_#22C55E]"></div>
                    <h1 className="text-xl font-bold tracking-tighter uppercase text-tac-primary">
                        DISASTER<span className="text-white">HUB</span>
                    </h1>
                </div>
                <div className="text-[10px] text-gray-500 mt-1 font-mono uppercase">
                    Tactical Command v2.0
                </div>
            </div>

            <nav className="flex-1 py-6 px-3 space-y-2">
                {MENU_ITEMS.map((item) => {
                    const isActive = pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`
                flex items-center gap-3 px-4 py-3 text-sm font-mono font-bold uppercase transition-all
                ${isActive
                                    ? 'bg-tac-primary text-black shadow-[0_0_15px_rgba(250,204,21,0.3)] clip-path-slant'
                                    : 'text-gray-400 hover:text-white hover:bg-gray-800'}
              `}
                        >
                            <item.icon size={18} className={isActive ? 'text-black' : 'text-tac-primary'} />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t-2 border-tac-border bg-black/20">
                <div className="flex items-center gap-2 text-xs text-gray-400 font-mono mb-2">
                    <Radio size={14} className="text-tac-success animate-pulse" />
                    <span>SAT-LINK: ACTIVE</span>
                </div>
                <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-tac-success w-[85%] animate-pulse"></div>
                </div>
                <div className="flex justify-between text-[10px] text-gray-600 mt-1 font-mono">
                    <span>UPTIME: 14:02:41</span>
                    <span>PING: 12ms</span>
                </div>
            </div>
        </div>
    );
}
