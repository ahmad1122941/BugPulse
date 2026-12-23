# Bug Tracker REST API Documentation

Base URL: `http://localhost:5000/api`

## Endpoints Overview

| Method | Endpoint | Description | Success Code | Error Codes |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Check server health status | `200 OK` | - |
| `GET` | `/api/bugs` | List bugs (supports `?status=`, `?severity=`, `?q=`) | `200 OK` | - |
| `GET` | `/api/bugs/:id` | Get a single bug by ID | `200 OK` | `404 Not Found` |
| `POST` | `/api/bugs` | Create a new bug report | `201 Created` | `400 Bad Request` |
| `PUT` | `/api/bugs/:id` | Full update of an existing bug | `200 OK` | `400`, `404` |
| `PATCH` | `/api/bugs/:id` | Partial update (e.g., status change on board) | `200 OK` | `400`, `404` |
| `DELETE` | `/api/bugs/:id` | Delete a bug by ID | `204 No Content` | `404 Not Found` |

## `curl` Examples

### GET (List & Filter Bugs)
```bash
curl -X GET "http://localhost:5000/api/bugs?status=open&severity=critical"
```

### POST (Create a Bug)
```bash
curl -X POST "http://localhost:5000/api/bugs" \
  -H "Content-Type: application/json" \
  -d '{"title":"Navbar overlaps hero section","description":"Happens on tablet view","severity":"medium","status":"open","assignee":"Ayesha","sprint":1}'
```

### PUT (Full Update)
```bash
curl -X PUT "http://localhost:5000/api/bugs/1" \
  -H "Content-Type: application/json" \
  -d '{"title":"Login button unresponsive on Safari mobile","description":"Updated repro steps","severity":"critical","status":"in-progress","assignee":"Ayesha Khan","sprint":1}'
```

### PATCH (Partial Status Update)
```bash
curl -X PATCH "http://localhost:5000/api/bugs/1" \
  -H "Content-Type: application/json" \
  -d '{"status":"resolved"}'
```

### DELETE (Remove Bug)
```bash
curl -X DELETE "http://localhost:5000/api/bugs/1"
```
