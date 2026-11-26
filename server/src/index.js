import 'dotenv/config';
import cors from 'cors';
import express from 'express';

const app = express();
const PORT = process.env.PORT || 3001;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());

// Sample GeoJSON buildings (replace with your DB query later)
const sampleBuildings = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        id: 'ocean-view-hotel',
        name: 'Ocean View Hotel',
        district: 'Vice Beach',
        height: 120,
        color: '#FF2D55',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-80.132, 25.778],
            [-80.129, 25.778],
            [-80.129, 25.781],
            [-80.132, 25.781],
            [-80.132, 25.778],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'neon-tower',
        name: 'Leonida Neon Tower',
        district: 'Vice Beach',
        height: 220,
        color: '#A373D3',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-80.127, 25.779],
            [-80.124, 25.779],
            [-80.124, 25.782],
            [-80.127, 25.782],
            [-80.127, 25.779],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'sunset-plaza',
        name: 'Sunset Plaza',
        district: 'Vice Beach',
        height: 85,
        color: '#5D549C',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-80.135, 25.782],
            [-80.131, 25.782],
            [-80.131, 25.785],
            [-80.135, 25.785],
            [-80.135, 25.782],
          ],
        ],
      },
    },
  ],
};

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'gtavi-map-server' });
});

app.get('/api/buildings', (_req, res) => {
  res.json(sampleBuildings);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
