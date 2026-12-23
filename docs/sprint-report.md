# Sprint 1 Report

## Sprint Goal
Deliver a functional end-to-end Bug Tracker MVP supporting bug creation, URL-synced filtering, full CRUD operations, and an interactive Sprint Board backed by automated CI checks.

## Capacity & Velocity
* **Planned Story Points:** 24 (US-1 through US-6)
* **Completed Story Points:** 24
* **Carry-over:** 0 points (All Sprint 1 stories implemented; PR traceability is being finalized for submission)

## Definition of Done (DoD)
1. Code implemented on a feature branch and merged to `main` via Pull Request linked to an Issue.
2. Backend endpoints return proper HTTP status codes and pass all automated tests (`npm test`).
3. Frontend handles loading, error, empty, and success states with zero console warnings.
4. GitHub Actions CI pipeline (server tests + client build/lint) is green.
5. Documentation updated in `docs/`.

## Sprint Retrospective
* **What went well:** Designing the `validateBugPayload` helper early ensured consistent `{ message, errors }` responses that mapped cleanly onto React form fields.
* **What to improve:** Writing automated tests alongside each endpoint rather than batching them at the end would catch edge cases sooner.
* **Action item for Sprint 2:** Enforce test-first PRs for pagination and burndown chart features.


## Verification Evidence

- Backend automated tests: 8 passed, 0 failed.
- API health endpoint: HTTP 200.
- Frontend dashboard, bug listing, detail, edit and create flows tested.
- Sprint Board status update tested and persisted after refresh.
- GitHub Actions workflow completed successfully on the main branch.

## Sprint Review

The BugPulse MVP demonstrates the complete bug lifecycle, from reporting an issue to updating its status and deleting it. The team can use the board and filters to track sprint progress.
