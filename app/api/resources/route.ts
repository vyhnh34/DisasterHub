
import { NextResponse } from 'next/server';
import { fetchFromBackend } from '@/lib/api-client';

export async function GET() {
    try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const inventory: any[] = await fetchFromBackend('/api/inventory');

        // Map Backend Schema -> Frontend Schema
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const mappedResources = inventory.map((item: any) => ({
            _id: item._id,
            name: item.item_name,
            quantity: item.available_quantity,
            max_capacity: item.total_quantity,
            location: item.location_details?.warehouse_id || 'Unknown',
            status: item.available_quantity === 0 ? 'Critical' :
                item.available_quantity < (item.total_quantity * 0.2) ? 'Low Stock' : 'Normal'
        }));

        return NextResponse.json(mappedResources);
    } catch (error) {
        return NextResponse.json({ error: String(error) }, { status: 500 });
    }
}
