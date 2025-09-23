import request from 'supertest';
import app from '../src/app';
import { Vehicle } from '../src/models/Vehicle';
import { Booking } from '../src/models/Booking';

describe('Bookings API', () => {
	test('successfully creates a booking when available', async () => {
		const v = await Vehicle.create({ name: 'Booker', capacityKg: 1000, tyres: 6 });
		const res = await request(app)
			.post('/api/bookings')
			.send({ vehicleId: v._id, fromPincode: '110001', toPincode: '110021', startTime: '2025-01-01T10:00:00Z', customerId: 'c1' });
		expect(res.status).toBe(201);
		expect(res.body._id).toBeDefined();
	});

	test('returns 409 when booking conflicts', async () => {
		const v = await Vehicle.create({ name: 'Clasher', capacityKg: 1000, tyres: 6 });
		const start = new Date('2025-01-01T10:00:00Z');
		const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
		await Booking.create({ vehicleId: v._id, fromPincode: '120000', toPincode: '120003', startTime: start, endTime: end, customerId: 'c2' });

		const res = await request(app)
			.post('/api/bookings')
			.send({ vehicleId: v._id, fromPincode: '120001', toPincode: '120004', startTime: '2025-01-01T11:00:00Z', customerId: 'c3' });
		expect(res.status).toBe(409);
	});
});










