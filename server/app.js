
const express = require('express');
const cors = require('cors');

const applicationRoutes = require('./routes/applicationRoutes');
const {
  notFound,
  errorHandler,
} = require('./middleware/errorMiddleware');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/applications', applicationRoutes);

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'InternTrack API is running',
  });
});

app.use(notFound);
app.use(errorHandler);

module.exports = app;
