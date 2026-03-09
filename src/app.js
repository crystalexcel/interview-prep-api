const express = require('express');
const cors = require('cors');

const rateLimiter = require('./middlewares/rateLimiter');
const errorHandler = require('./middlewares/errorHandler');
const authRoutes = require('./routes/authRoutes');
const problemRoutes = require('./routes/problemRoutes');
const solutionRoutes = require('./routes/solutionRoutes');
const progressRoutes = require('./routes/progressRoutes');
const favoriteRoutes = require('./routes/favoriteRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(rateLimiter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/auth', authRoutes);
app.use('/problems', problemRoutes);
app.use('/solutions', solutionRoutes);
app.use('/progress', progressRoutes);
app.use('/favorites', favoriteRoutes);

app.use(errorHandler);

module.exports = app;
