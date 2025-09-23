import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import vehiclesRouter from './routes/vehicles';
import bookingsRouter from './routes/bookings';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (_req, res) => {
	res.json({ status: 'ok' });
});

app.use('/api/vehicles', vehiclesRouter);
app.use('/api/bookings', bookingsRouter);

export default app;










