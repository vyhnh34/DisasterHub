'use server';

import dbConnect from '@/lib/db';
import Mission, { IMission } from '@/models/Mission';
import { revalidatePath } from 'next/cache';

// Convert Mongoose doc to plain object to avoid serialization issues with Client Components
const serialize = (doc: any) => {
    return {
        id: doc._id.toString(),
        title: doc.title,
        location: doc.location,
        priority: doc.priority,
        status: doc.status,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
    };
};

export async function getMissions() {
    await dbConnect();
    const missions = await Mission.find({});

    // 4 groups for sorting: 
    // 1. Accepted High
    // 2. Accepted Medium
    // 3. Accepted Low
    // 4. Pending (sorted by priority then date)

    // Actually simpler: 
    // Primary: Status (InProgress > Pending)
    // Secondary: Priority (High > Medium > Low)
    // Tertiary: UpdatedAt (Oldest accepted first) for InProgress, CreatedAt for Pending?

    const priorityWeight = { high: 3, medium: 2, low: 1 };

    const sortedMissions = missions.sort((a, b) => {
        // 1. Status: In-Progress > Pending
        if (a.status === 'in-progress' && b.status !== 'in-progress') return -1;
        if (a.status !== 'in-progress' && b.status === 'in-progress') return 1;

        // 2. Priority: High -> Low
        const pDiff = priorityWeight[b.priority as keyof typeof priorityWeight] - priorityWeight[a.priority as keyof typeof priorityWeight];
        if (pDiff !== 0) return pDiff;

        // 3. Time
        // If both in-progress, "First accepted" = Oldest UpdatedAt
        if (a.status === 'in-progress') {
            return (new Date(a.updatedAt as string).getTime()) - (new Date(b.updatedAt as string).getTime());
        }

        // If pending, Newest CreatedAt first
        return (new Date(b.createdAt as string).getTime()) - (new Date(a.createdAt as string).getTime());
    });

    if (missions.length === 0) {
        // Auto-seed if empty for easy dev
        await seedMissions();
        return (await Mission.find({})).map(serialize);
    }

    return sortedMissions.map(serialize);
}

export async function acceptMission(id: string) {
    await dbConnect();
    await Mission.findByIdAndUpdate(id, { status: 'in-progress' });
    revalidatePath('/');
}

export async function unacceptMission(id: string) {
    await dbConnect();
    await Mission.findByIdAndUpdate(id, { status: 'pending' });
    revalidatePath('/');
}

async function seedMissions() {
    console.log('Seeding initial missions...');
    await Mission.create([
        {
            title: 'Deliver Generator',
            location: '4th St',
            priority: 'high',
            status: 'pending'
        },
        {
            title: 'Check Levee Status',
            location: 'River Rd Section B',
            priority: 'medium',
            status: 'pending'
        },
        {
            title: 'Distribute Water',
            location: 'Community Center',
            priority: 'medium',
            status: 'pending'
        }
    ]);
}
