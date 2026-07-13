const express = require('express');
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8080;

// In-memory mock data
let devices = {
  light_001: { id: 'light_001', name: 'Living Room Lamp', room: 'Living Room', on: true, brightness: 80, online: true },
  light_002: { id: 'light_002', name: 'Kitchen Ceiling', room: 'Kitchen', on: false, brightness: 0, online: true },
};

// Simple auth middleware — accepts any bearer token for demo purposes
function requireAuth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: { code: 'unauthorized', message: 'Missing or invalid token' } });
  }
  next();
}

app.post('/v1/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: { code: 'invalid_request', message: 'email and password required' } });
  }
  res.json({
    token: 'demo-token',
    expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  });
});

app.get('/v1/devices', requireAuth, (req, res) => {
  res.json({ devices: Object.values(devices) });
});

app.get('/v1/devices/:id', requireAuth, (req, res) => {
  const device = devices[req.params.id];
  if (!device) {
    return res.status(404).json({ error: { code: 'device_not_found', message: `No device with id ${req.params.id}` } });
  }
  res.json(device);
});

app.patch('/v1/devices/:id/state', requireAuth, (req, res) => {
  const device = devices[req.params.id];
  if (!device) {
    return res.status(404).json({ error: { code: 'device_not_found', message: `No device with id ${req.params.id}` } });
  }
  const { on, brightness } = req.body;
  if (brightness !== undefined && (brightness < 0 || brightness > 100)) {
    return res.status(400).json({ error: { code: 'invalid_request', message: 'brightness must be between 0 and 100' } });
  }
  if (on !== undefined) device.on = on;
  if (brightness !== undefined) device.brightness = brightness;
  res.json({ ...device, updated_at: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Lighting API mock server running on http://localhost:${PORT}`);
});
