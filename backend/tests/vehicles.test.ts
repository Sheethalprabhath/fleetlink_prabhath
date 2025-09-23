import request from 'supertest';
import app from '../src/app';
import { Vehicle } from '../src/models/Vehicle';
import { Booking } from '../src/models/Booking';

describe('Vehicles API', () => {
	test('POST /api/vehicles creates a vehicle', async () => {
		const res = await request(app)
			.post('/api/vehicles')
			.send({ name: 'Truck A', capacityKg: 1000, tyres: 6 });
		expect(res.status).toBe(201);
		expect(res.body._id).toBeDefined();
		expect(res.body.name).toBe('Truck A');
	});

	test('GET /api/vehicles/available filters by capacity and bookings overlap', async () => {
		const v1 = await Vehicle.create({ name: 'V1', capacityKg: 800, tyres: 4 });
		const v2 = await Vehicle.create({ name: 'V2', capacityKg: 1200, tyres: 6 });

		// Book v2 overlapping the window
		const start = new Date('2025-01-01T10:00:00Z');
		const duration = Math.abs(560000 - 560500) % 24; // 500 -> 0 duration; use different pins
		const end = new Date(start.getTime() + (duration || 5) * 60 * 60 * 1000);
		await Booking.create({
			vehicleId: v2._id,
			fromPincode: '100000',
			toPincode: '100500',
			startTime: start,
			endTime: end,
			customerId: 'c1',
		});

		const res = await request(app)
			.get('/api/vehicles/available')
			.query({ capacityRequired: 700, fromPincode: '560001', toPincode: '560500', startTime: '2025-01-01T10:00:00Z' });
		expect(res.status).toBe(200);
		expect(typeof res.body.estimatedRideDurationHours).toBe('number');
		// v1 meets capacity and has no conflicts; v2 conflicts
		const names = (res.body.vehicles as any[]).map((v) => v.name);
		expect(names).toContain('V1');
		expect(names).not.toContain('V2');
	});
});










