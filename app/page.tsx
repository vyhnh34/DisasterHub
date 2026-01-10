
'use client'

import dynamic from 'next/dynamic';
import { useDisasterState } from '@/hooks/useDisasterState';
import MissionControlCard from '@/components/MissionControlCard';
import { useMemo } from 'react';
import { Loader2, Menu, Radio, ShieldAlert, Users } from 'lucide-react';

// Dynamic import for Leaflet Map
const Map = dynamic(() => import('@/components/Map'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-m3-surface text-m3-primary">
      <Loader2 className="w-10 h-10 animate-spin" />
    </div>
  )
});

export default function Home() {
  const { volunteers, incidents, pendingMissions, mutateMissions } = useDisasterState();

  const latestMission = useMemo(() => {
    return pendingMissions.length > 0 ? pendingMissions[0] : null;
  }, [pendingMissions]);

  return (
    <main className="flex w-screen h-screen bg-m3-surface text-foreground overflow-hidden">

      {/* M3 Navigation Rail */}
      <nav className="w-20 md:w-80 h-full bg-m3-surface-container p-4 flex flex-col gap-2 border-r border-[#49454F]">
        <div className="flex items-center gap-3 px-4 py-4 mb-4">
          <Menu className="md:hidden" />
          <div className="hidden md:flex flex-col">
            <h1 className="text-sm font-medium tracking-widest uppercase text-m3-primary">DisasterHub</h1>
            <p className="text-xs text-gray-400">EOC Dashboard</p>
          </div>
        </div>

        {/* Nav Items */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-4 px-4 py-3 bg-m3-secondary/20 text-m3-secondary rounded-full cursor-pointer hover:bg-white/5 transition-colors">
            <ShieldAlert size={24} />
            <span className="hidden md:block font-medium">Command</span>
          </div>

          <div className="mt-4 px-4 md:block hidden">
            <p className="text-xs text-gray-500 font-bold mb-2 uppercase">Live Feeds</p>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm flex items-center gap-2"><Users size={16} /> Units</span>
              <span className="text-sm font-mono">{volunteers.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm flex items-center gap-2"><Radio size={16} /> Signals</span>
              <span className="text-sm font-mono">{incidents.length}</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative">

        {/* M3 Top App Bar (Inset) */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-[#49454F] bg-m3-surface">
          <h2 className="text-xl font-normal">Command Map</h2>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-m3-tertiary animate-pulse"></span>
            <span className="text-xs font-mono text-m3-tertiary">SYSTEM ONLINE</span>
          </div>
        </header>

        <div className="flex-1 relative bg-black">
          <Map volunteers={volunteers} incidents={incidents} />

          {/* FAB / Action Card Container */}
          <MissionControlCard pendingMission={latestMission} mutate={mutateMissions} />
        </div>
      </div>
    </main>
  );
}
