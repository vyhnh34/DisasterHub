
import { NextResponse } from 'next/server';
import { fetchFromBackend } from '@/lib/api-client';

export async function GET() {
    try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const incidents: any[] = await fetchFromBackend('/api/incident');

        // Map Backend Schema -> Frontend Schema
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const mappedIncidents = incidents.map((inc: any) => ({
            _id: inc._id,
            description: inc.description,
            type: inc.type?.toLowerCase().replace(' ', '_'),
            severity: 'high', // Defaulting since backend might not send it 
            status: inc.status?.toLowerCase(),
            location: inc.location,
            needs: inc.needs || [],
            dispatched: inc.dispatched || false
        }));

        return NextResponse.json(mappedIncidents);
    } catch (error) {
        return NextResponse.json({ error: String(error) }, { status: 500 });
    }
}
