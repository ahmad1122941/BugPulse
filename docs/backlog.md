# Product Backlog — Bug Tracker

## User Stories

### US-1: Dashboard Status Overview (3 Story Points)
**As a** team lead, **I want** to see counts of open, in-progress, and resolved bugs on the dashboard **so that** I can quickly assess project health.
* **Acceptance Criteria:**
  * **Given** bugs exist in the system, **When** I open `/`, **Then** I see summary cards showing exact counts for `open`, `in-progress`, and `resolved` bugs.
  * **Given** the API fails, **When** loading `/`, **Then** an error message with a Retry button is shown.

### US-2: Search and Filter Bug List (5 Story Points)
**As a** developer, **I want** to filter bugs by status, severity, and title keywords synced with the URL **so that** I can share filtered views and keep filters on refresh.
* **Acceptance Criteria:**
  * **Given** I am on `/bugs`, **When** I select `severity=high` and type `login` in search, **Then** the URL updates to `/bugs?severity=high&q=login` and matching bugs display.
  * **Given** I refresh the page, **When** it reloads, **Then** the filters remain active.

### US-3: Report a New Bug with Validation (5 Story Points)
**As a** QA tester, **I want** to submit a new bug report with clear validation feedback **so that** incomplete or invalid issues are prevented.
* **Acceptance Criteria:**
  * **Given** I am on `/bugs/new`, **When** I submit a title shorter than 5 characters, **Then** field-level validation errors appear below the inputs without crashing.
  * **Given** valid inputs, **When** I submit the form, **Then** the button disables while saving and redirects to `/bugs/:id` upon `201 Created`.

### US-4: View Bug Details & Delete (3 Story Points)
**As a** developer, **I want** to inspect full details of a specific bug and delete duplicates **so that** the tracker stays accurate.
* **Acceptance Criteria:**
  * **Given** I click a bug title, **When** `/bugs/:id` loads, **Then** I see description, assignee, sprint, severity badge, and timestamps.
  * **Given** I click Delete and confirm, **When** `DELETE /api/bugs/:id` returns `204`, **Then** I am redirected to `/bugs`.

### US-5: Edit Existing Bug (3 Story Points)
**As a** developer, **I want** to edit a bug's severity, assignee, or sprint **so that** bug triage stays up to date.
* **Acceptance Criteria:**
  * **Given** I visit `/bugs/:id/edit`, **When** the page loads, **Then** the form is pre-filled with current bug values.
  * **Given** I save changes, **When** `PUT /api/bugs/:id` succeeds, **Then** I am redirected to `/bugs/:id`.

### US-6: Interactive Sprint Board (5 Story Points)
**As a** Scrum master, **I want** a sprint board grouped into Open, In Progress, and Resolved columns with sprint filtering **so that** the team can move tasks during daily standups.
* **Acceptance Criteria:**
  * **Given** I am on `/board`, **When** I select Sprint 1, **Then** only Sprint 1 bugs appear across the three columns.
  * **Given** a bug card is in `open`, **When** I click "In Progress", **Then** `PATCH /api/bugs/:id` updates the bug and moves the card immediately.
