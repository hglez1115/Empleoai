# EmpleoAI Backend

Backend API for EmpleoAI - A platform for Spanish-language job listings.

## Features

- RESTful API built with Express.js
- Mock Spanish job listings
- Health check endpoint
- Easy to extend and customize

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Empleoai
```

2. Install dependencies:
```bash
npm install
```

## Running the Server

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on port 3000 by default. You can change this by setting the `PORT` environment variable:
```bash
PORT=8080 npm start
```

## API Endpoints

### Health Check
- **GET** `/health`
- Returns server health status
- Response: `{ "status": "ok" }`

### Jobs Listings
- **GET** `/jobs`
- Returns all job listings
- Response: Array of job objects

- **GET** `/jobs/:id`
- Returns a specific job by ID
- Response: Single job object

### Root
- **GET** `/`
- Returns API information and available endpoints

## Example Job Listing Response

```json
[
  { "id": 1, "title": "Chofer CDL", "location": "Houston, TX", "salary": "$23/hr" },
  { "id": 2, "title": "Ayudante de construcción", "location": "Dallas, TX", "salary": "$18/hr" }
]
```

## Project Structure

```
Empleoai/
├── src/
│   ├── server.js          # Main server file
│   └── routes/
│       └── jobs.js        # Jobs API routes
├── package.json
└── README.md
```

## Testing the API

You can test the API using curl:

```bash
# Health check
curl http://localhost:3000/health

# Get all jobs
curl http://localhost:3000/jobs

# Get specific job
curl http://localhost:3000/jobs/1
```

## License

MIT