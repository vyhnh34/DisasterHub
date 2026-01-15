import mongoose, { Schema, Document, Model } from 'mongoose';

// Interface matching our application logic
export interface IMission extends Document {
    title: string;
    location: string;
    priority: 'high' | 'medium' | 'low';
    status: 'pending' | 'in-progress' | 'completed';
}

const MissionSchema: Schema = new Schema({
    title: { type: String, required: true },
    location: { type: String, required: true },
    priority: {
        type: String,
        enum: ['high', 'medium', 'low'],
        default: 'medium'
    },
    status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed'],
        default: 'pending'
    },
}, {
    timestamps: true // Adds createdAt and updatedAt
});

// Prevent model overwrite upon HMR
const Mission: Model<IMission> = mongoose.models.Mission || mongoose.model<IMission>('Mission', MissionSchema);

export default Mission;
