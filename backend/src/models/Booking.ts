import mongoose, { Document, Schema } from 'mongoose';

export interface IBooking extends Document {
	vehicleId: mongoose.Types.ObjectId;
	customerId: string;
	fromPincode: string;
	toPincode: string;
	startTime: Date;
	endTime: Date;
	status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
	createdAt: Date;
	updatedAt: Date;
}

const bookingSchema = new Schema<IBooking>({
	vehicleId: {
		type: Schema.Types.ObjectId,
		ref: 'Vehicle',
		required: true,
	},
	customerId: {
		type: String,
		required: true,
	},
	fromPincode: {
		type: String,
		required: true,
	},
	toPincode: {
		type: String,
		required: true,
	},
	startTime: {
		type: Date,
		required: true,
	},
	endTime: {
		type: Date,
		required: true,
	},
	status: {
		type: String,
		enum: ['pending', 'confirmed', 'completed', 'cancelled'],
		default: 'pending',
	},
}, {
	timestamps: true,
});

export const Booking = mongoose.model<IBooking>('Booking', bookingSchema);
