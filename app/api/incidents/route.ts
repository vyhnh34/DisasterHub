
import connectDB, { Incident } from '@/lib/db';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        await connectDB();
        const incidents = await Incident.find({});
        return NextResponse.json(incidents);
    } catch {
        return NextResponse.json({ error: 'Failed to fetch incidents' }, { status: 500 });
    }
}
