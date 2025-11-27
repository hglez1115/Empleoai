const express = require('express');
const jobsRouter = require('./routes/jobs');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Jobs routes
app.use('/jobs', jobsRouter);

// Start server
app.listen(PORT, () => {
  console.log(`EmpleoAI backend server running on port ${PORT}`);
});
