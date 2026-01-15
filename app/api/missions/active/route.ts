
import { NextResponse } from 'next/server';
import { fetchFromBackend } from '@/lib/api-client';

export async function GET() {
    try {
        // Fetch all necessary data from backend to perform manual join
        // (Since backend /api/mission doesn't populate refs)
        const [missions, volunteers, incidents] = await Promise.all([
            fetchFromBackend<any[]>('/api/mission'),
            fetchFromBackend<any[]>('/api/volunteer'),
            fetchFromBackend<any[]>('/api/incident')
        ]);

        // Filter for active OR pending missions (since newly dispatched are Pending)
        const targetMissions = missions.filter((m: any) => {
            const status = m.status?.toLowerCase();
            return status === 'active' ||
                status === 'pending' ||
                status === 'in progress';
        });

        // Manually Populate References
        const populatedMissions = targetMissions.map((m: any) => {
            // Find Volunteer
            // Handle both populated objects (if backend changes) or ID strings
            const volId = typeof m.volunteer_id === 'object' ? m.volunteer_id?._id : m.volunteer_id;
            const volunteer = volunteers.find(v => v._id === volId);

            // Find Incident
            const incId = typeof m.incident_id === 'object' ? m.incident_id?._id : m.incident_id;
            const incident = incidents.find(i => i._id === incId);

            return {
                ...m,
                volunteer_id: volunteer || m.volunteer_id,
                incident_id: incident || m.incident_id
            };
        });

        return NextResponse.json(populatedMissions);
    } catch (error) {
        console.error("Error in active missions route:", error);
        return NextResponse.json({ error: String(error) }, { status: 500 });
    }
}
