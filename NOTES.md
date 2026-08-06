# Notes & Decisions (Backend)

### 1. Repository Architecture
I opted for two separate repositories (`frontend` and `backend`). This ensures a clean separation of concerns, allows for independent deployment pipelines, and accurately reflects how a project like this would be structured in a real-world production environment where the API might be consumed by multiple different clients (web, mobile).

### 2. Request Validation (Zod)
I used `zod` alongside a custom Express middleware to strongly type and validate all incoming requests. This ensures that controllers only receive sanitized, perfectly typed payloads, reducing edge-case bugs drastically.

### 3. Role-Based Access Control (RBAC) Middleware
The authentication system is built around JWTs. A custom `authMiddleware` verifies the token, while a separate `roleMiddleware` ensures that endpoints like `POST /visitors` and `POST /visitors/:id/check-out` are strictly restricted to `admin` users. `viewer` users are instantly rejected with a 403 Forbidden.

### 4. Overstay Logic & Time-Mocking
Calculating the "Overstaying (>8h)" metric dynamically requires comparing `checkInTime` against the current time. Testing this logic is inherently non-deterministic. I utilized Vitest's `vi.useFakeTimers()` in `visitor.service.test.ts` to strictly control the system clock, ensuring reliable and repeatable test executions.

### 5. What I would do with another day
- **Shared Types:** Move the TypeScript interfaces out of the frontend and backend separately, and into a shared NPM package or monorepo workspace to guarantee absolute type parity.
- **Rate Limiting:** Add `express-rate-limit` to the `/auth/login` endpoint to prevent brute-force attacks.
- **Advanced Pagination:** The current pagination uses basic `skip` and `limit`, which works flawlessly for small datasets but can get slow on millions of records. I would upgrade this to cursor-based pagination using the `_id` field for better performance at scale.
