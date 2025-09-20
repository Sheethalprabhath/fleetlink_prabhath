import { Router } from 'express';
import { Vehicle } from '../models/Vehicle';
import { Booking } from '../models/Booking';
import { estimateRideDurationHours } from '../utils/time';

const router = Router();

router.post('/', async (req, res) => {
	try {
		const { name, capacityKg, tyres } = req.body || {};
		if (!name || typeof name !== 'string') return res.status(400).json({ message: 'name is required' });
		if (capacityKg === undefined || typeof capacityKg !== 'number') return res.status(400).json({ message: 'capacityKg is required' });
		if (tyres === undefined || typeof tyres !== 'number') return res.status(400).json({ message: 'tyres is required' });

		const vehicle = await Vehicle.create({ name, capacityKg, tyres });
		return res.status(201).json(vehicle);
	} catch (err: any) {
		return res.status(500).json({ message: err.message || 'Internal Server Error' });
	}
});

router.get('/available', async (req, res) => {
	try {
		const { capacityRequired, fromPincode, toPincode, startTime } = req.query as any;
		const capacityNum = parseInt(String(capacityRequired), 10);
		if (Number.isNaN(capacityNum)) return res.status(400).json({ message: 'capacityRequired must be a number' });
		if (!fromPincode || !toPincode || !startTime) return res.status(400).json({ message: 'fromPincode, toPincode, startTime required' });

		const estimatedRideDurationHours = estimateRideDurationHours(String(fromPincode), String(toPincode));
		const start = new Date(String(startTime));
		const end = new Date(start.getTime() + estimatedRideDurationHours * 60 * 60 * 1000);

		const candidates = await Vehicle.find({ capacityKg: { $gte: capacityNum } }).lean();
		if (candidates.length === 0) return res.json({ estimatedRideDurationHours, vehicles: [] });

		const vehicleIds = candidates.map((v) => v._id);
		const conflicts = await Booking.find({
			vehicleId: { $in: vehicleIds },
			$or: [
				{ startTime: { $lt: end }, endTime: { $gt: start } },
			],
		}).select('vehicleId');

		const conflictedIds = new Set(conflicts.map((c: any) => String(c.vehicleId)));
		const available = candidates.filter((v) => !conflictedIds.has(String(v._id)));

		return res.json({ estimatedRideDurationHours, vehicles: available });
	} catch (err: any) {
		return res.status(500).json({ message: err.message || 'Internal Server Error' });
	}
});

export default router;








