const express = require('express');
const logger = require('./middleware/logger');
const profileRoutes = require('./routes/profileRoutes');

const app = express();

app.use(logger);
app.use(express.json());

app.use('/api/profiles', profileRoutes);


app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

app.use((err, req, res, next) => {
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ error: `Invalid request: ${err.message}` });
  }

  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

module.exports = app;
