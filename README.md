# Job Application Tracker

Job seekers lose track of where they applied and what stage each application is at. This MERN app keeps them in one place.

## Features
- Add, edit and delete applications (company, role, status, date, notes)
- Filter by status with live counts; search by company or role
- Validation on client and server, clear error messages, loading and empty states

## Tech and architecture
React (Vite) → REST API (Node, Express 5) → MongoDB (Mongoose)

    server/src: server.js (startup), app.js (middleware), routes/, models/, middleware/
    client/src: App.jsx (UI and state), api.js (all HTTP calls)

| Method | Path | Purpose |
|---|---|---|
| GET | /api/applications | List |
| POST | /api/applications | Create |
| PUT | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Run locally
Needs Node 20+ and MongoDB (local or Atlas).

    cd server && npm install && cp .env.example .env && npm run dev
    cd client && npm install && npm run dev     # second terminal

Open http://localhost:5173. For Atlas, put your connection string in `server/.env`.

## Screenshots
![Application list](screenshots/app.png)

![Editing an application](screenshots/edit.png)

## Testing
`cd server && npm test` runs automated API tests for validation and error cases (no database needed).

Manual workflows (mark after running):
- [ ] Add an application and refresh the page; it persists
- [ ] Edit its status; counts update
- [ ] Delete it
- [ ] Search and filter
- [ ] Stop the server; the UI shows an error

## Known limitations
No login (single user), no pagination, filtering happens in the browser, database workflows are tested manually.

## AI tools used
## Code0 usage
The initial code was generated with another AI assistant (Claude). I then used Code0 for:

1. Request flow
   - Asked: how a POST request goes from App.jsx to MongoDB.
   - Help: traced it file by file. Its first answer read an unrelated repository,
     so I switched to this one and asked again.
   - Verified: checked the cited files.
   - Outcome: confirmed the flow through the client, route, model and database.

2. Validation test
   - Asked: a test rejecting company names over 80 characters.
   - Help: added the test to server/tests/api.test.js.
   - Verified: ran npm test.
   - Outcome: all tests passed.

3. Sorting
   - Asked: a newest/oldest sort dropdown.
   - Help: updated client/src/App.jsx.
   - Verified: tried both options with applications on different dates.
   - Outcome: the list sorts correctly.
