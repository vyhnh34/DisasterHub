'use client'

import { useRef, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useDisasterState } from '@/hooks/useDisasterState';
import MetricCard from '@/components/MetricCard';
import SupplyWidget from '@/components/SupplyWidget';
import { Target, Activity, Users, Radio, TriangleAlert, Siren } from 'lucide-react';
import MissionList from '@/components/MissionList';

const Map = dynamic(() => import('@/components/Map'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center bg-tac-bg text-tac-primary font-mono border-2 border-tac-border">
      <span className="animate-pulse">Loading Sat-Link...</span>
    </div>
  )
});

// Memoize theMap component to prevent re-renders unless props deeply change
import { memo } from 'react';
const MemoizedMap = memo(Map, (prev, next) => {
  return prev.focusIncidentId === next.focusIncidentId &&
    JSON.stringify(prev.volunteers) === JSON.stringify(next.volunteers) &&
    JSON.stringify(prev.incidents) === JSON.stringify(next.incidents) &&
    JSON.stringify(prev.activeMissions) === JSON.stringify(next.activeMissions);
});

export default function Home() {
  const { volunteers, incidents, pendingMissions, activeMissions } = useDisasterState();
  const [alertVisible, setAlertVisible] = useState(false);
  const [latestIncidentId, setLatestIncidentId] = useState<string | null>(null);
  const prevIncidentIdsRef = useRef<Set<string>>(new Set());
  const isFirstLoad = useRef(true);

  // Tactical Alert Logic
  // Tactical Alert Logic
  useEffect(() => {
    if (incidents.length === 0) return;

    const currentIds = new Set<string>(incidents.map((i: any) => i._id as string));

    // Initial Load: just track IDs
    if (isFirstLoad.current) {
      prevIncidentIdsRef.current = currentIds;
      isFirstLoad.current = false;
      return;
    }

    // Detect new incident
    const newIncident = incidents.find((i: any) => !prevIncidentIdsRef.current.has(i._id));

    if (newIncident) {
      setAlertVisible(true);
      // Clear any previous focus
      setLatestIncidentId(null);

      const timer = setTimeout(() => {
        setAlertVisible(false);
        // Trigger popup focus after alert fades
        setLatestIncidentId(newIncident._id);
      }, 1500); // 1.5 seconds duration

      // Cleanup
      return () => clearTimeout(timer);
    }

    // Update ref
    prevIncidentIdsRef.current = currentIds;
  }, [incidents]);

  return (
    <main className="flex h-screen bg-tac-bg overflow-hidden relative">

      {/* TACTICAL ALERT OVERLAY */}
      {alertVisible && (
        <div className="absolute inset-0 z-[9999] pointer-events-none flex items-center justify-center">
          {/* Backdrop with red pulse */}
          <div className="absolute inset-0 bg-red-950/40 animate-pulse"></div>

          {/* Alert Box */}
          <div className="relative bg-black/90 border-t-4 border-b-4 border-red-600 p-8 text-center animate-bounce shadow-[0_0_50px_rgba(220,38,38,0.5)] max-w-lg w-full mx-4">
            <div className="flex justify-center mb-4 text-red-600 animate-pulse">
              <Siren size={48} />
            </div>
            <h1 className="text-3xl font-black text-white tracking-[0.1em] mb-2 font-mono uppercase text-shadow-red">
              NEW INCIDENT DETECTED
            </h1>

            {/* Decorative Lines */}
            <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-red-600 -translate-x-2 -translate-y-2"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-red-600 translate-x-2 translate-y-2"></div>
          </div>
        </div>
      )}


      {/* LEFT PANEL: MAIN TACTICAL MAP */}
      <div className="flex-1 relative z-0">
        <MemoizedMap volunteers={volunteers} incidents={incidents} activeMissions={activeMissions} focusIncidentId={latestIncidentId} />


      </div>

      {/* RIGHT PANEL: COMMAND DECK */}
      <div className="w-96 bg-tac-panel border-l-2 border-tac-border flex flex-col z-10 overflow-hidden shadow-2xl">

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide">

          {/* Header Status */}
          <div className="flex justify-between items-center pb-4 border-b border-gray-800">
            <h2 className="text-sm font-bold text-white uppercase tracking-tight">Command Data</h2>
            <div className="flex items-center gap-2 px-2 py-1 bg-black/40 border border-tac-success/30 rounded">
              <div className="w-2 h-2 rounded-full bg-tac-success animate-pulse"></div>
              <span className="text-[10px] font-mono text-tac-success font-bold">CONNECTED</span>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <MetricCard
                title="Active Incidents"
                value={incidents.length}
                icon={Activity}
                variant="alert"
              />
            </div>
            <MetricCard
              title="Missions"
              value={(pendingMissions?.length || 0) + (activeMissions?.length || 0)}
              icon={Target}
              variant="neutral"
            />
            <MetricCard
              title="Volunteers"
              value={volunteers.length}
              icon={Users}
              variant="info"
            />
          </div>

          {/* Legend Section */}
          <div className="border border-gray-800 bg-black/20 p-3 rounded-sm">
            <h3 className="text-xs font-bold text-gray-400 uppercase mb-3 font-mono">Map Legend</h3>
            <div className="space-y-2 text-xs font-mono text-gray-300">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-600 animate-pulse"></div>
                <span>Active Incident</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 border border-blue-500 bg-blue-900/50"></div>
                <span>Volunteer Unit</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full border border-yellow-500 bg-yellow-500/20 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500"></div>
                </div>
                <span>Active Mission</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-0.5 border-t border-dashed border-yellow-500 w-[13px]"></div>
                <span>Mission Path</span>
              </div>
            </div>
          </div>

          {/* Supply Widget */}
          <div className="h-64">
            <SupplyWidget />
          </div>

          {/* Mission List (Replaces Activity Log) */}
          <div className="min-h-[200px]">
            <MissionList missions={activeMissions} />
          </div>

        </div>

        {/* Footer */}
        <div className="p-2 bg-black/40 border-t border-tac-border text-[10px] text-gray-500 font-mono text-center">
          SECURE CONNECTION // ENCRYPTED
        </div>
      </div>

    </main>
  );
}
