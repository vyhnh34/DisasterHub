
import { NextResponse } from 'next/server';
import { fetchFromBackend } from '@/lib/api-client';

export async function GET() {
    try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const volunteers: any[] = await fetchFromBackend('/api/volunteer');

        // Map Backend Schema -> Frontend Schema
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const mappedVolunteers = volunteers.map((v: any) => ({
            _id: v._id,
            name: v.name,
            status: v.status === 'Available' ? 'idle' :
                v.status === 'On-Mission' ? 'deployed' : 'busy',
            location: v.location,
            capabilities: v.capabilities,
            inventory: v.inventory_carried?.reduce((acc: any, curr: any) => {
                const key = curr.item.toLowerCase().includes('medical') ? 'medical_kits' :
                    curr.item.toLowerCase().includes('water') ? 'water_packs' : 'other';
                acc[key] = (acc[key] || 0) + curr.qty;
                return acc;
            }, {}) || { medical_kits: 0, water_packs: 0 }
        }));

        return NextResponse.json(mappedVolunteers);
    } catch (error) {
        return NextResponse.json({ error: String(error) }, { status: 500 });
    }
}
