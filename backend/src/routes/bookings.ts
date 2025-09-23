import { Router } from 'express';
import { Booking } from '../models/Booking';
import { Vehicle } from '../models/Vehicle';
import { estimateRideDurationHours } from '../utils/time';

const router = Router();

router.post('/', async (req, res) => {
	try {
		const { vehicleId, fromPincode, toPincode, startTime, customerId } = req.body || {};
		if (!vehicleId || !fromPincode || !toPincode || !startTime || !customerId) {
			return res.status(400).json({ message: 'vehicleId, fromPincode, toPincode, startTime, customerId are required' });
		}

		const vehicle = await Vehicle.findById(vehicleId);
		if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });

		const duration = estimateRideDurationHours(String(fromPincode), String(toPincode));
		const start = new Date(String(startTime));
		const end = new Date(start.getTime() + duration * 60 * 60 * 1000);

		const conflict = await Booking.findOne({
			vehicleId: vehicle._id,
			$or: [
				{ startTime: { $lt: end }, endTime: { $gt: start } },
			],
		});
		if (conflict) return res.status(409).json({ message: 'Vehicle already booked for requested time' });

		const booking = await Booking.create({
			vehicleId: vehicle._id,
			fromPincode,
			toPincode,
			startTime: start,
			endTime: end,
			customerId,
		});
		return res.status(201).json(booking);
	} catch (err: any) {
		return res.status(500).json({ message: err.message || 'Internal Server Error' });
	}
});

export default router;










