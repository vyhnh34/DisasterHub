'use client';

import { useState, useOptimistic } from 'react';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import TaskCard from '@/components/TaskCard';
import RadioMode from '@/components/RadioMode';
import { Mission } from '@/lib/mockFieldData';
import { acceptMission, unacceptMission } from '@/app/actions';

interface MissionDashboardProps {
    initialMissions: any[]; // Using any to bypass strict type check on serialized object for now
}

export default function MissionDashboard({ initialMissions }: MissionDashboardProps) {
    const [currentView, setCurrentView] = useState<'report' | 'radio' | 'inventory'>('report');

    // Use Optimistic UI updates
    const [missions, addOptimisticMission] = useOptimistic(
        initialMissions,
        (state, updatedMissionId: string) => state.map((m: any) => {
            if (m.id === updatedMissionId) {
                return {
                    ...m,
                    status: m.status === 'pending' ? 'in-progress' : 'pending',
                    // Optimistically update timestamp to current time for sorting simulation
                    updatedAt: new Date().toISOString()
                };
            }
            return m;
        }).sort((a: any, b: any) => {
            // Replicate Server Sorting logic for smooth UI
            // 1. Status
            if (a.status === 'in-progress' && b.status !== 'in-progress') return -1;
            if (a.status !== 'in-progress' && b.status === 'in-progress') return 1;

            // 2. Priority
            const priorityWeight: any = { high: 3, medium: 2, low: 1 };
            const pDiff = priorityWeight[b.priority] - priorityWeight[a.priority];
            if (pDiff !== 0) return pDiff;

            // 3. Time
            if (a.status === 'in-progress') {
                return (new Date(a.updatedAt).getTime()) - (new Date(b.updatedAt).getTime());
            }
            return (new Date(b.createdAt).getTime()) - (new Date(a.createdAt).getTime());
        })
    );

    const handleToggleMission = async (id: string) => {
        // Determine current status from optimistic state
        const currentMission = missions.find((m: any) => m.id === id);
        const isPending = currentMission?.status === 'pending';

        // 1. Optimistic Update
        addOptimisticMission(id);

        // 2. Server Action
        if (isPending) {
            await acceptMission(id);
        } else {
            await unacceptMission(id);
        }
    };

    return (
        <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
            <Header />

            <main style={{ height: 'calc(100vh - 58px - 80px)', overflowY: 'auto' }}>
                {currentView === 'report' && (
                    <div style={{ padding: '1rem' }}>
                        <h2 style={{ marginBottom: '1rem', color: '#9CA3AF', fontSize: '0.9rem' }}>
              // TASK INBOX
                        </h2>
                        {missions.map((mission: any) => (
                            <TaskCard
                                key={mission.id}
                                mission={mission} // Casting compatible with interface
                                onAccept={handleToggleMission}
                            />
                        ))}
                    </div>
                )}

                {currentView === 'radio' && <RadioMode />}

                {currentView === 'inventory' && (
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '100%',
                        color: '#6B7280'
                    }}>
                        [ INVENTORY MODULE LOCKED ]
                    </div>
                )}
            </main>

            <BottomNav currentView={currentView} onNavigate={setCurrentView} />
        </div>
    );
}
