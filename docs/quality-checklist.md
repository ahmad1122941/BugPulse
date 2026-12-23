# BugPulse Quality Checklist

## Backend
- [ ] Health endpoint returns HTTP 200.
- [ ] CRUD endpoints work correctly.
- [ ] Invalid input returns HTTP 400.
- [ ] Missing resources return HTTP 404.
- [ ] Automated tests pass.

## Frontend
- [ ] Dashboard loads successfully.
- [ ] Bug filters work and persist in URL.
- [ ] Create and edit forms work.
- [ ] Delete confirmation works.
- [ ] Sprint Board updates bug status.

## Delivery
- [ ] ESLint passes.
- [ ] Production build succeeds.
- [ ] GitHub Actions checks pass.
- [ ] No environment secrets are committed.
