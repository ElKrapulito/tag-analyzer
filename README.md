# Grant Tagging System

A full-stack application with a Python/Flask backend and React frontend, designed to manage grants and automatically assign tags based on descriptions using a Hexagonal Architecture.

## Architecture

- **Backend**: Flask (Python) with Hexagonal Architecture (Ports & Adapters)
- **Frontend**: React with TypeScript, Material UI (MUI), and Redux Toolkit
- **Database**: MongoDB
- **Infrastructure**: Docker & Docker Compose

## Prerequisites

- [Docker](https://www.docker.com/get-started) installed on your machine.

## Quick Start

1. **Start the Application**

   From the project root, run:
   ```bash
   docker compose up --build
   ```
   This will start the backend (Flask), frontend (Nginx), and MongoDB.

2. **Access the Application**

   - **Frontend**: [http://localhost:5173](http://localhost:5173)
   - **Backend API**: [http://localhost:5000](http://localhost:5000)
   - **MongoDB**: `localhost:27017`

## Seeding the Database

To populate the database with initial tags and sample grants from `seed.json`, run the seed script inside the running backend container:

1. Ensure the containers are running (Step 1 above).
2. Run the following command in a new terminal window:

   ```bash
   docker compose exec backend python seed_tags.py
   ```

   You should see output confirming that tags and grants have been seeded.

## Development Notes

- The backend runs on port `5000`.
- The frontend runs on port `5173` (host) and proxies API requests to the backend.
- Code changes in the `back-grant-tag` or `front-grant-tag` directories may require a rebuild (`docker compose up --build`) depending on if you are using volume mounts for development (configured in `compose.yml` to build context, but not explicitly mounted for hot-reload in the provided compose file).
