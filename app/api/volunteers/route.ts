
import connectDB, { Volunteer } from '@/lib/db';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        await connectDB();
        const volunteers = await Volunteer.find({ status: { $regex: /active|available|busy/i } });
        return NextResponse.json(volunteers);
    } catch {
        return NextResponse.json({ error: 'Failed to fetch volunteers' }, { status: 500 });
    }
}
