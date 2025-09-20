import mongoose, { Schema, Document, Model } from 'mongoose';

export interface VehicleDocument extends Document {
	name: string;
	capacityKg: number;
	tyres: number;
	createdAt: Date;
	updatedAt: Date;
}

const vehicleSchema = new Schema<VehicleDocument>(
	{
		name: { type: String, required: true, trim: true },
		capacityKg: { type: Number, required: true, min: 0 },
		tyres: { type: Number, required: true, min: 2 },
	},
	{ timestamps: true }
);

export const Vehicle: Model<VehicleDocument> = mongoose.models.Vehicle || mongoose.model<VehicleDocument>('Vehicle', vehicleSchema);


