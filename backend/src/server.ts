import dotenv from 'dotenv';
import app from './app';
import { connectMongo } from './db';

dotenv.config();

const port = parseInt(process.env.PORT || '4000', 10);
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/fleetlink';

async function start() {
	await connectMongo(mongoUri);
	app.listen(port, () => {
		console.log(`FleetLink backend listening on port ${port}`);
	});
}

start().catch((err) => {
	console.error(err);
	process.exit(1);
});










