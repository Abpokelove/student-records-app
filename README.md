# Student Records App

A small React frontend and Express API for entering student marks and attendance into MySQL.

## Project analysis

- `frontend/` contains the Vite + React student-entry form.
- `backend/` contains the Express API, MySQL connection pool, and database schema.
- The form submits to `POST /students`. The API validates the input and calculates:
  - `total` = the sum of the three marks
  - `average` = `total / 3`
  - `cgpa` = `average / 10`
  - `attendance` = `days_present` (matching the supplied server code; no total school days were provided to calculate a percentage)
- The supplied implementation used hard-coded local database credentials and did not validate inputs or report network failures. The new version reads database settings from environment variables, validates submitted data, and gives the user clear success/error feedback.

## Requirements

- Node.js 18 or newer
- MySQL 8 or compatible server

## Database setup

Run `backend/schema.sql` against your MySQL server. It creates the `studentdb` database and `students` table.

## Run the application

1. In `backend/`, copy `.env.example` to `.env` and set your MySQL connection details.
2. Install and start the API:

   ```powershell
   cd backend
   npm install
   npm start
   ```

3. In a separate terminal, install and start the frontend:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

4. Open the Vite URL shown in the frontend terminal (normally `http://localhost:5173`).

The API listens on port `5000` by default. Set `VITE_API_URL` in `frontend/.env` to override the API base URL.

## API

- `GET /` — health check
- `POST /students` — create a student

Example request:

```json
{
  "name": "Alex Smith",
  "age": 20,
  "mark1": 85,
  "mark2": 90,
  "mark3": 88,
  "days_present": 42,
  "address": "123 Example Street"
}
```
