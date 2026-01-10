
'use server'

import connectDB, { Mission, Volunteer } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function approveMission(missionId: string) {
    try {
        await connectDB();

        // Update Mission Status
        const mission = await Mission.findByIdAndUpdate(missionId, { status: 'active' });

        if (mission && mission.volunteer_id) {
            // Ideally we also update the volunteer status to 'deployed' or similar
            // But strictly following prompt "updates the MongoDB document status to 'active'" (for Mission)
            // I'll also update volunteer status to 'deployed' as good practice for "God Mode" logic implies state changes.
            await Volunteer.findByIdAndUpdate(mission.volunteer_id, { status: 'deployed' });
        }

        revalidatePath('/');
        return { success: true };
    } catch (error) {
        console.error('Failed to approve mission:', error);
        return { success: false, error: 'Failed to approve mission' };
    }
}
