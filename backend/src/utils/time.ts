export function estimateRideDurationHours(fromPincode: string, toPincode: string): number {
	const from = Math.abs(parseInt(fromPincode, 10));
	const to = Math.abs(parseInt(toPincode, 10));
	if (Number.isNaN(from) || Number.isNaN(to)) {
		throw new Error('Invalid pincodes');
	}
	return Math.abs(to - from) % 24;
}

export function toDate(value: string | Date): Date {
	return value instanceof Date ? value : new Date(value);
}

export function timesOverlap(startA: Date, endA: Date, startB: Date, endB: Date): boolean {
	return startA < endB && endA > startB;
}


