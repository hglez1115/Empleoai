# EmpleoAI Backend

Backend API for EmpleoAI - A platform for Spanish-speaking job seekers.

## Features

- Express.js REST API
- Health check endpoint
- Job listings API with mock Spanish job data

## Prerequisites

- Node.js (v14 or higher)
- npm

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

## Running the Server

Start the server in production mode:

```bash
npm start
```

Start the server in development mode (with auto-reload):

```bash
npm run dev
```

The server will start on `http://localhost:3000`

## API Endpoints

### Health Check
- **GET** `/health`
- Returns: `{ status: "ok" }`

### Job Listings
- **GET** `/jobs`
- Returns: Array of job listings in Spanish

Example response:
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
│       └── jobs.js        # Job listings routes
├── package.json
└── README.md
```