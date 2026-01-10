
import connectDB, { Mission } from '@/lib/db';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        await connectDB();
        const missions = await Mission.find({ status: 'pending_approval' })
            .populate('volunteer_id', 'name status location')
            .populate('incident_id', 'description severity location')
            .sort({ _id: -1 });

        return NextResponse.json(missions);
    } catch {
        return NextResponse.json({ error: 'Failed to fetch missions' }, { status: 500 });
    }
}
