# BugPulse â€” Full-Stack Bug Tracker (Lab 15)

![CI Pipeline](https://github.com/ahmad1122941/BugPulse/actions/workflows/ci.yml/badge.svg)

A full-stack Bug Tracking application built with **Node.js + Express** (REST API) and **React + Vite + React Router** (Frontend), complete with automated tests, Agile sprint documentation, and a GitHub Actions CI/CD pipeline.

---

## How to Run Locally

### 1. Start the Backend (`server/`)
```bash
cd server
cp .env.example .env
npm install
npm test        # Runs 8 automated API tests
npm run dev     # Starts API at http://localhost:5000
```

### 2. Start the Frontend (`client/`)
Open a second terminal:
```bash
cd client
cp .env.example .env
npm install
npm run lint    # Runs ESLint checks
npm run build   # Builds production bundle
npm run dev     # Starts Vite dev server at http://localhost:5173
```

---

## Frontend Routes

| Path | Page | Description |
| :--- | :--- | :--- |
| `/` | Dashboard | Summary counts of Open, In Progress, and Resolved bugs |
| `/bugs` | Bugs Directory | Searchable & filterable list synced via URL search params |
| `/bugs/new` | Report Bug | Create form with field-level server validation |
| `/bugs/:id` | Bug Details | Detailed bug view with Delete confirmation |
| `/bugs/:id/edit` | Edit Bug | Pre-filled form performing `PUT` updates |
| `/board` | Sprint Board | 3-column Kanban board with sprint filter & `PATCH` moves |
| `*` | 404 Page | Fallback page for unknown client routes |

---

## Backend API Endpoints

| Method | Endpoint | Status Codes | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | `200` | Server health check |
| `GET` | `/api/bugs` | `200` | List bugs (`?status=`, `?severity=`, `?q=`) |
| `GET` | `/api/bugs/:id` | `200`, `404` | Retrieve a single bug |
| `POST` | `/api/bugs` | `201`, `400` | Create a new bug |
| `PUT` | `/api/bugs/:id` | `200`, `400`, `404` | Full update of a bug |
| `PATCH` | `/api/bugs/:id` | `200`, `400`, `404` | Partial update (e.g., status change) |
| `DELETE` | `/api/bugs/:id` | `204`, `404` | Delete a bug |

---

## Reflection Questions

1. **Why does `fetch` not reject for a 404 response, and how does your `api.js` handle it?**
   `fetch()` only rejects its Promise on network-level failures (such as DNS lookup errors or lost internet connection) because receiving an HTTP 404 means the server successfully responded. In `client/src/services/api.js`, we explicitly check `if (!res.ok)`, parse the JSON error payload, and throw a custom `ApiError` containing the HTTP status and field errors.

2. **What is the difference between URL params, search params and location state? Give one example of each from your app.**
   URL params are dynamic path segments identifying a resource (e.g., `/bugs/:id` reading `id` via `useParams`), search params are key-value query strings after `?` used for shareable filtering (e.g., `/bugs?status=open&severity=high` via `useSearchParams`), and location state passes transient in-memory data during navigation without showing it in the URL (e.g., passing a toast message when redirecting with `navigate('/bugs', { state })`).

3. **Explain CORS. Why does the Vite proxy remove the need for it during development?**
   Cross-Origin Resource Sharing (CORS) is a browser security mechanism that blocks web pages on one origin (`localhost:5173`) from making requests to a different origin (`localhost:5000`) unless explicitly permitted by response headers. The Vite dev proxy forwards `/api` requests from `localhost:5173` to `localhost:5000` on the server side, making the browser treat all requests as same-origin.

4. **What is a race condition in data fetching and how does `AbortController` prevent it?**
   A race condition occurs when multiple asynchronous requests are triggered rapidly (such as typing quickly in the search box) and an older, slower response resolves after a newer one, overwriting fresh UI data with stale results. Our `useFetch` hook creates an `AbortController` per effect run and calls `controller.abort()` in the cleanup function to cancel any in-flight request before starting the next one.

5. **What is the difference between `PUT` and `PATCH`? Which one does the board use, and why?**
   `PUT` replaces the entire resource and requires all mandatory fields, whereas `PATCH` applies a partial modification to only the specified fields. The Sprint Board uses `PATCH /api/bugs/:id` because moving a card between columns only updates the `status` field without needing to resend the full bug object.

6. **Explain the roles in Scrum and what a sprint goal is. How did you decide your Sprint 1 scope?**
   Scrum defines three roles: the **Product Owner** (prioritizes the backlog and maximizes value), the **Scrum Master** (facilitates ceremonies and removes blockers), and the **Developers** (deliver the increment). A Sprint Goal is a single objective giving the sprint focus; we scoped Sprint 1 to 24 story points covering core CRUD, URL filtering, and the Sprint Board so the team could ship a complete end-to-end MVP.

7. **What is the difference between Continuous Integration, Continuous Delivery and Continuous Deployment? Which does your pipeline implement?**
   **Continuous Integration (CI)** automatically builds and tests every code change; **Continuous Delivery (CD)** ensures the tested build is always packaged and ready for manual release; **Continuous Deployment** automatically releases every passing build to production without manual approval. Our workflow implements **Continuous Integration + Continuous Delivery** by running tests/linting on PRs and packaging/verifying the `dist/` artifact on `main`.

8. **Why use `npm ci` instead of `npm install` in a pipeline?**
   `npm ci` performs a clean installation strictly from `package-lock.json` without modifying lockfiles, removes any pre-existing `node_modules` first, and fails immediately if `package.json` and `package-lock.json` are out of syncâ€”guaranteeing deterministic, reproducible CI builds.


## Project Workflow

1. Create a feature branch for each change.
2. Implement the required feature or bug fix.
3. Run backend tests using 
pm test.
4. Run frontend checks using 
pm run lint and 
pm run build.
5. Submit a Pull Request for review.
6. Merge changes into the main branch after CI checks pass.

## Quality Checks

- Backend: 8 automated API tests.
- Frontend: ESLint and production build.
- CI: GitHub Actions with Node.js 20 and 22.
- Security: Environment files and dependencies are excluded through .gitignore.
