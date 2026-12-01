# MyNotes - Online Notes Management System

A responsive MERN stack (MongoDB, Express.js, React.js, Node.js) application that helps students
create, view, edit, delete and search their study notes, organised by subject and category.

## Features

- Home, About, Contact, My Notes and API Posts pages with React Router DOM
- Full CRUD for notes, stored permanently in MongoDB (Mongoose)
- Search notes by title, filter by subject and category
- Contact form with validation and success message
- API Posts page that fetches sample posts from JSONPlaceholder with `useEffect()`, loading and error states, and search
- REST API with proper HTTP status codes and error handling
- Purple, lavender and white theme, responsive for desktop and mobile

## Folder structure

```
mynotes/
├── backend/
│   ├── config/db.js              MongoDB connection
│   ├── controllers/noteController.js
│   ├── middleware/errorHandler.js
│   ├── models/Note.js            Mongoose schema
│   ├── routes/noteRoutes.js
│   ├── server.js                 Express entry point
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/           Navbar, NoteCard, NoteForm, Alert
│   │   ├── pages/                Home, About, Contact, Notes, Posts
│   │   ├── api.js                fetch wrapper for the backend
│   │   ├── App.jsx, main.jsx, index.css
│   ├── index.html, vite.config.js, package.json, .env.example
├── postman/MyNotes.postman_collection.json
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js 18 or newer and npm
- MongoDB running locally (`mongodb://127.0.0.1:27017`) or a free MongoDB Atlas cluster
- Git

## Setup and run

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env        # Windows: copy .env.example .env
```

Open `.env` and set your values:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mynotes
CLIENT_URL=http://localhost:5173
```

Start the server:

```bash
npm run dev      # development with Nodemon
# or
npm start        # production
```

The server runs at http://localhost:5000.

### 2. Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The app runs at http://localhost:5173. In development, Vite forwards `/api` requests to the backend
on port 5000, so no extra configuration is needed.

For a production build run `npm run build`. If the backend is hosted elsewhere, copy
`frontend/.env.example` to `frontend/.env` and set `VITE_API_URL`.

## API reference

| Method | Route             | Description                       |
|--------|-------------------|-----------------------------------|
| GET    | `/`               | Server welcome message            |
| GET    | `/about`          | Project information               |
| GET    | `/api`            | API status (JSON)                 |
| GET    | `/api/notes`      | Get all notes (`?search=&subject=&category=`) |
| GET    | `/api/notes/:id`  | Get a single note                 |
| POST   | `/api/notes`      | Create a note                     |
| PUT    | `/api/notes/:id`  | Update a note                     |
| DELETE | `/api/notes/:id`  | Delete a note                     |

Sample request body:

```json
{
  "title": "Newton's laws of motion",
  "subject": "Physics",
  "description": "An object stays at rest or in uniform motion unless a force acts on it.",
  "category": "Lecture"
}
```

Valid categories: `Lecture`, `Assignment`, `Exam Prep`, `Project`, `Reference`, `Other`.

Status codes: `200` OK, `201` created, `400` invalid ID / empty body / validation error,
`404` note or route not found, `500` server error.

## Testing with Postman

1. Open Postman and choose **Import**, then select `postman/MyNotes.postman_collection.json`.
2. Run **Create note** first. It saves the new note's ID into the `noteId` collection variable.
3. Run the other requests in order. The collection covers:
   - Valid note creation, get all notes, get note by ID, update note, delete note
   - Failure cases: invalid note ID (400), empty request body (400), non-existing note ID (404)

## Git and GitHub

```bash
git init
git add .
git commit -m "Initial commit: MyNotes MERN project"
git branch -M main

# Create an empty repository on GitHub, then:
git remote add origin https://github.com/<your-username>/mynotes.git
git push -u origin main

# Feature branch workflow
git checkout -b feature/search-notes
# ...make changes...
git add .
git commit -m "Improve notes search"
git push -u origin feature/search-notes

# Merge into main
git checkout main
git merge feature/search-notes
git push origin main
```

`.env` and `node_modules` are excluded by `.gitignore`, so your database credentials are never uploaded.

## Troubleshooting

- **MongoDB connection failed**: make sure MongoDB is running or that your Atlas URI and IP allow-list are correct.
- **"Cannot reach the server" in the app**: start the backend first and confirm it prints `Server running`.
- **CORS error**: set `CLIENT_URL` in `backend/.env` to the exact address of your frontend.
