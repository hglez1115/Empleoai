const express = require('express');
const router = express.Router();

// Mock Spanish job listings
const mockJobs = [
  { id: 1, title: "Chofer CDL", location: "Houston, TX", salary: "$23/hr" },
  { id: 2, title: "Ayudante de construcción", location: "Dallas, TX", salary: "$18/hr" }
];

// GET /jobs - Return all job listings
router.get('/', (req, res) => {
  res.json(mockJobs);
});

module.exports = router;
