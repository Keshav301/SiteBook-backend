import mongoose, { Schema, Document } from 'mongoose';

export interface IVisitor extends Document {
    fullName: string;
    company: string;
    hostId: mongoose.Types.ObjectId;
    purpose: string;
    badgeNumber: string;
    checkInTime: Date;
    checkOutTime: Date | null;
    organizationId: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const visitorSchema = new Schema<IVisitor>(
    {
        fullName: { type: String, required: true },
        company: { type: String, required: true },
        hostId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
        purpose: { type: String, required: true },
        badgeNumber: { type: String, required: true },
        checkInTime: { type: Date, default: Date.now, required: true },
        checkOutTime: { type: Date, default: null },
        organizationId: { type: Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
    },
    { timestamps: true }
);

export const Visitor = mongoose.model<IVisitor>('Visitor', visitorSchema);