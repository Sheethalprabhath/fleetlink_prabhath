import mongoose from 'mongoose';

export async function connectMongo(uri: string) {
	try {
		await mongoose.connect(uri);
		console.log('Connected to MongoDB');
	} catch (error) {
		console.error('MongoDB connection error:', error);
		throw error;
	}
}

export async function disconnectMongo() {
	try {
		await mongoose.disconnect();
		console.log('Disconnected from MongoDB');
	} catch (error) {
		console.error('MongoDB disconnection error:', error);
		throw error;
	}
}
