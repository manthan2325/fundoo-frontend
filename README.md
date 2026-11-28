# Fundoo Notes Frontend

React + Vite frontend for the Fundoo Notes Spring Boot backend, built from
"Fundoo Notes Study Documentation Part 3". The backend is not modified.

## Run it

```bash
npm install
npm run dev
```

Start the backend first (port 8080, with MySQL, Redis and mail configured), then
open http://localhost:5173.

In development Vite forwards every `/api/...` request to `http://localhost:8080`
(see `vite.config.js`). The browser never makes a cross-origin call, so the
backend needs no CORS configuration.

## What matches your backend

| Frontend action | Backend endpoint |
| --- | --- |
| Register (sends OTP email) | `POST /api/users/register` `{ firstName, email, password }` |
| Verify email | `POST /api/users/verify-otp` `{ email, otp }` (6 digits) |
| Log in | `POST /api/users/login` `{ email, password }` returns `{ token, message }` |
| Notes list | `GET /api/notes/active`, `/archived`, `/trashed` |
| Create / edit | `POST /api/notes`, `PUT /api/notes/{id}` `{ title, description }` (title required) |
| Pin / unpin | `PATCH /api/notes/{id}/pin`, `/unpin` |
| Archive / unarchive | `PATCH /api/notes/{id}/archive`, `/unarchive` |
| Trash / restore | `PATCH /api/notes/{id}/trash`, `/restore` |
| Delete forever | `DELETE /api/notes/{id}` |

Search runs in the browser on the loaded notes (title and description).

## Features that are built but switched off

The PDF describes labels, reminders, file attachments and password reset, but
the backend has no endpoints for them yet, so `FEATURES` in
`src/services/endpoints.js` turns them off (their pages, menu items and routes
are hidden). When you add them to the backend, set the flag to `true` and check
the paths in that file.

## Structure

```
src/
  components/  Navbar, Sidebar, SearchBar, NoteCard, NoteList, NoteEditor,
               NoteModal, LabelModal, ReminderModal, ActionMenu, ProtectedRoute, ...
  pages/       Login, Register, ForgotPassword, ResetPassword, Dashboard,
               Archive, Trash, Reminder, Label
  services/    authService, noteService, labelService, endpoints
  hooks/       useAuth, useNotes, useLabels, useToast
  utils/       apiClient (token interceptor), token, validators, errors, noteFields
  router/      AppRoutes
```

## Test order

1. Register, enter the emailed code, log in, and confirm `token` is in localStorage.
2. Create a note on the dashboard.
3. Pin, archive, trash, restore, delete forever.
4. Search, edit a note, log out and back in.
