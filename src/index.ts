import express, { Application, Request, Response } from 'express';
import dotenv from 'dotenv';
import routes from './routes';
import errorHandler from './middleware/errorHandler';

dotenv.config();

const app: Application = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Routes
app.use('/api', routes);

app.get('/', (req: Request, res: Response) => {
  res.send('🚀 SiSantri API is running');
});

// Global error handler
app.use(errorHandler);

app.listen(port, () => {
  console.log(`APP Running on Port ${port}`);
});
