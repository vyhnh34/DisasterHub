'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import TaskCard from '@/components/TaskCard';
import RadioMode from '@/components/RadioMode';
import { mockMissions, Mission } from '@/lib/mockFieldData';

export default function Home() {
  const [currentView, setCurrentView] = useState<'report' | 'radio' | 'inventory'>('report');
  const [missions, setMissions] = useState<Mission[]>(mockMissions);

  const handleAcceptMission = (id: string) => {
    setMissions(prev => prev.map(m =>
      m.id === id ? { ...m, status: 'in-progress' } : m
    ));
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
            {missions.map(mission => (
              <TaskCard
                key={mission.id}
                mission={mission}
                onAccept={handleAcceptMission}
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
