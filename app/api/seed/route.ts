
import { NextResponse } from 'next/server';
import connectDB, { Volunteer, Incident, Mission, Resource } from '@/lib/db';

export async function GET() {
    await connectDB();

    try {
        // Clear existing data
        await Volunteer.deleteMany({});
        await Incident.deleteMany({});
        await Mission.deleteMany({});
        await Resource.deleteMany({});

        // Create Volunteers (San Francisco Area)
        const volunteers = await Volunteer.insertMany([
            {
                name: "Unit Alpha",
                status: "idle",
                capabilities: ["medical", "search_and_rescue"],
                location: { type: "Point", coordinates: [-122.45, 37.76] }, // Sunset District
                inventory: { medical_kits: 5, water_packs: 10 }
            },
            {
                name: "Unit Bravo",
                status: "busy",
                capabilities: ["logistics", "transport"],
                location: { type: "Point", coordinates: [-122.39, 37.75] }, // Mission District
                inventory: { medical_kits: 2, water_packs: 20 }
            },
            {
                name: "Unit Charlie",
                status: "deployed",
                capabilities: ["medical"],
                location: { type: "Point", coordinates: [-122.41, 37.79] }, // Nob Hill
                inventory: { medical_kits: 8, water_packs: 5 }
            }
        ]);

        // Create Incidents (SF Critical Alerts)
        const incidents = await Incident.insertMany([
            {
                description: "Seismic Activity / Collapse",
                type: "structure_fire",
                severity: "critical",
                status: "active",
                location: { type: "Point", coordinates: [-122.42, 37.78] } // Near City Hall
            },
            {
                description: "Hazmat Spill",
                type: "medical",
                severity: "high",
                status: "active",
                location: { type: "Point", coordinates: [-122.40, 37.80] } // Embarcadero
            }
        ]);

        // Create Resources
        await Resource.insertMany([
            {
                name: "Trauma Kits",
                quantity: 85,
                max_capacity: 100,
                location: "Warehouse A - Section 4",
                status: "Normal"
            },
            {
                name: "Potable Water",
                quantity: 15,
                max_capacity: 200,
                location: "Forward Base Alpha",
                status: "Critical"
            },
            {
                name: "MRE Rations",
                quantity: 45,
                max_capacity: 150,
                location: "Warehouse B",
                status: "Low Stock"
            },
            {
                name: "Fuel Cells",
                quantity: 90,
                max_capacity: 100,
                location: "Fuel Depot",
                status: "Normal"
            },
            {
                name: "Generators",
                quantity: 8,
                max_capacity: 20,
                location: "Warehouse A - Section 1",
                status: "Low Stock"
            },
            {
                name: "Blankets",
                quantity: 400,
                max_capacity: 500,
                location: "Shelter Beta",
                status: "Normal"
            }
        ]);

        return NextResponse.json({ success: true, message: "Database seeded successfully" });
    } catch (error) {
        return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
    }
}
