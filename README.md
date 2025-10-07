# Simple Todo List (HTML/CSS/JS + Express "DB")

## Overview
- Frontend: `public/index.html`, `public/styles.css`, `public/app.js`
- Backend: `server.js` (Express server that reads/writes `tasks.json`)
- Database: `tasks.json` (simple JSON file used as storage)

## Requirements
- Node.js (v14+)

## Run locally
1. Extract the zip or clone the folder.
2. Open terminal in the project root.
3. Install dependencies:
   ```
   npm install
   ```
4. Start the server:
   ```
   npm start
   ```
5. Open the app in your browser:
   ```
   http://localhost:3000
   ```

## Notes
- This is a simple demo using a JSON file as storage. For production use, replace with a real database.
- Tasks have a `status` field with values: `not-started`, `in-progress`, `backlog`, `done`.
