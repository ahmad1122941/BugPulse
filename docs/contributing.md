# Contribution Guide

## Development Workflow

1. Create a separate branch for each feature or fix.
2. Make focused code changes.
3. Run backend tests with npm test.
4. Run frontend lint and production build.
5. Push the branch to GitHub.
6. Open a Pull Request and link the related issue.
7. Merge only after required checks pass.

## Branch Naming

- feature/ for new functionality
- fix/ for bug fixes
- docs/ for documentation updates

## Testing

Run backend tests from the server directory:
npm test

Run frontend checks from the client directory:
npm run lint
npm run build
