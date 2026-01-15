
import { NextResponse } from 'next/server';
import { fetchFromBackend } from '@/lib/api-client';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        // Fetch all missions
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const allMissions: any[] = await fetchFromBackend('/api/mission');

        // Filter for pending/awaiting approval
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const pendingMissions = allMissions.filter((m: any) =>
            m.workflow_step === 'Awaiting_EOC_Approval'
        );

        return NextResponse.json(pendingMissions);
    } catch (error) {
        return NextResponse.json({ error: String(error) }, { status: 500 });
    }
}
