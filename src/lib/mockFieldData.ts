export type MissionStatus = 'pending' | 'in-progress' | 'completed';

export interface Mission {
    id: string;
    title: string;
    location: string;
    priority: 'high' | 'medium' | 'low';
    status: MissionStatus;
}

export const mockMissions: Mission[] = [
    {
        id: 'm1',
        title: 'Deliver Generator',
        location: '4th St',
        priority: 'high',
        status: 'pending'
    },
    {
        id: 'm2',
        title: 'Check Levee Status',
        location: 'River Rd Section B',
        priority: 'medium',
        status: 'pending'
    }
];

export const mockSubmitReport = (data: any) => {
    console.log('Saved to Offline Buffer', data);
    if (typeof window !== 'undefined') {
        const existing = JSON.parse(localStorage.getItem('offlineReports') || '[]');
        existing.push({ ...data, timestamp: Date.now() });
        localStorage.setItem('offlineReports', JSON.stringify(existing));
    }
};
