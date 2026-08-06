# SiteBook - Backend

This is the Node.js Express backend for the SiteBook multi-company visitor log application. Built with TypeScript, MongoDB (Mongoose), Zod for validation, and Vitest for testing.

## Prerequisites
- Node.js (v20+)
- MongoDB (running locally on default port 27017, or a remote URI)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   *(The default values are configured to work instantly with a local MongoDB instance running on port 27017).*

3. **Seed the Database:**
   This command clears the database, creates two organizations (Reliance Industries and Tata Consultancy Services), and populates them with users and visitors so the app is instantly usable:
   ```bash
   npm run seed
   ```
   **Seeded Accounts (Password for all is `123456`):**
   * **Reliance (Use this org to test Pagination! Contains 25+ visitors)**
     * `admin@reliance.com` (Admin)
     * `viewer1@reliance.com` (Viewer)
     * `viewer2@reliance.com` (Viewer)
   * **TCS**
     * `admin@tcs.com` (Admin)
     * `viewer1@tcs.com` (Viewer)
     * `viewer2@tcs.com` (Viewer)

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   The backend will start on `http://localhost:5000`.

## Testing

To run the Vitest suite for the backend visitor summary logic:
```bash
npm run test
```
*Note: The test suite uses Vitest's `useFakeTimers()` to strictly control the system clock to accurately test the 8-hour overstay logic without relying on non-deterministic real-world time.*

## API Endpoints

The API is fully protected via JWT authentication (except for `/auth/login`). It enforces Role-Based Access Control (`admin` vs `viewer`).

| Method | Path | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/login` | email + password → token | Public |
| `GET` | `/api/v1/auth/me` | current user, their org, their role | All Users |
| `GET` | `/api/v1/visitors` | paginated; q search, status and hostId filters | All Users |
| `GET` | `/api/v1/visitors/summary` | on-site now, checked in today, overstaying | All Users |
| `POST` | `/api/v1/visitors` | check a visitor in | Admin Only |
| `POST` | `/api/v1/visitors/:id/check-out` | check them out | Admin Only |
| `PATCH` | `/api/v1/visitors/:id` | correct a record | Admin Only |

## Frontend Client
Please refer to the separate [Frontend Repository](https://github.com/Keshav301/SiteBook-frontend) to run the UI that consumes this API.
