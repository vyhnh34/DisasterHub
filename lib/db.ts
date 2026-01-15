
import mongoose, { Schema } from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections growing exponentially
 * during API Route usage.
 */
interface MongooseCache {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let cached: MongooseCache = (global as any).mongoose;

if (!cached) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    cached = (global as any).mongoose = { conn: null, promise: null };
}

async function connectDB() {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
        };

        cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
            return mongoose;
        });
    }

    try {
        cached.conn = await cached.promise;
    } catch (e) {
        cached.promise = null;
        throw e;
    }

    return cached.conn;
}

/**
 * Mongoose Models
 * We check if the model exists to prevent OverwriteModelError in dev mode.
 */

export const Volunteer = mongoose.models.Volunteer || mongoose.model('Volunteer', new Schema({
    name: String,
    status: String,
    inventory: {
        medical_kits: { type: Number, default: 0 },
        water_packs: { type: Number, default: 0 }
    },
    location: {
        type: { type: String, default: 'Point' },
        coordinates: [Number]
    },
    capabilities: [String]
}));

export const Incident = mongoose.models.Incident || mongoose.model('Incident', new Schema({
    description: String,
    severity: String,
    status: String,
    location: {
        type: { type: String, default: 'Point' },
        coordinates: [Number]
    }
}));

export const Mission = mongoose.models.Mission || mongoose.model('Mission', new Schema({
    volunteer_id: Schema.Types.ObjectId,
    incident_id: Schema.Types.ObjectId,
    status: String,
    plan_details: String
}));

export const Resource = mongoose.models.Resource || mongoose.model('Resource', new Schema({
    name: String,
    quantity: Number,
    max_capacity: Number,
    location: String,
    status: String // 'Normal', 'Low Stock', 'Critical'
}));

export default connectDB;
