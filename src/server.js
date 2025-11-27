const express = require('express');
const jobsRouter = require('./routes/jobs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Jobs routes
app.use('/jobs', jobsRouter);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'EmpleoAI Backend API',
    endpoints: {
      health: '/health',
      jobs: '/jobs'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`EmpleoAI backend server running on port ${PORT}`);
});
