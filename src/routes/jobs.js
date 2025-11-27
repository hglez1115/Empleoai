const express = require('express');
const router = express.Router();

// Mock Spanish job listings
const mockJobs = [
  { id: 1, title: "Chofer CDL", location: "Houston, TX", salary: "$23/hr" },
  { id: 2, title: "Ayudante de construcción", location: "Dallas, TX", salary: "$18/hr" },
  { id: 3, title: "Cocinero", location: "Austin, TX", salary: "$20/hr" },
  { id: 4, title: "Mecánico automotriz", location: "San Antonio, TX", salary: "$25/hr" },
  { id: 5, title: "Soldador", location: "Houston, TX", salary: "$22/hr" }
];

// GET /jobs - Returns all job listings
router.get('/', (req, res) => {
  res.json(mockJobs);
});

// GET /jobs/:id - Returns a specific job by ID
router.get('/:id', (req, res) => {
  const job = mockJobs.find(j => j.id === parseInt(req.params.id));
  if (!job) {
    return res.status(404).json({ error: 'Job not found' });
  }
  res.json(job);
});

module.exports = router;
