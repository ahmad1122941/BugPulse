# API Testing Guide

## Prerequisites
- Node.js installed
- Backend dependencies installed
- Backend server running on port 5000

## Run Automated Tests

Open PowerShell:

cd server
npm install
npm test

## Manual API Verification

| Method | URL | Expected Result |
|---|---|---|
| GET | /api/health | 200 OK |
| GET | /api/bugs | 200 OK |
| GET | /api/bugs/9999 | 404 Not Found |
| POST | /api/bugs | 201 Created |
| DELETE | /api/bugs/:id | 204 No Content |

## Frontend Verification

Open another terminal:

cd client
npm install
npm run lint
npm run build

## Expected Result

All automated tests should pass, lint should report no errors, and the production build should complete successfully.
