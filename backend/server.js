import express from 'express';
import cors from 'cors';
import eventRoutes from './routes/events.js';
import * as sink from './core/sink.js';

const app = express();
const PORT = process.env.PORT || 4013;

app.use(cors());
app.use(express.json());

app.use('/api/events', eventRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Event Sink API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  sink.append('ITEM_ADDED', { id: '1', name: 'Sample Item', value: 42 });
  sink.append('ITEM_ADDED', { id: '2', name: 'Another', value: 10 });
  console.log(`📜 Event Sink API at http://localhost:${PORT}`);
});
