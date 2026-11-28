// Every backend URL the frontend uses lives here.
// These paths match the Spring Boot controllers in fundoo-backend
// (UserController at /api/users, NoteController at /api/notes).

// The backend currently has no labels, reminders, attachments or password-reset
// endpoints, so those screens are switched off. When you add them to the backend,
// set the flag to true and check the matching paths below.
export const FEATURES = {
  otpRegistration: true, // POST /api/users/register sends an OTP, then /verify-otp
  labels: false,
  reminders: false,
  attachments: false,
  passwordReset: false,
};

export const ENDPOINTS = {
  auth: {
    register: '/api/users/register',
    verifyOtp: '/api/users/verify-otp',
    login: '/api/users/login',
    // Not in the backend yet (used only when FEATURES.passwordReset is true).
    forgotPassword: '/api/users/forgot-password',
    resetPassword: '/api/users/reset-password',
  },
  notes: {
    base: '/api/notes',
    active: '/api/notes/active',
    archived: '/api/notes/archived',
    trashed: '/api/notes/trashed',
    search: '/api/notes/search',
    byId: (id) => `/api/notes/${id}`,
    pin: (id) => `/api/notes/${id}/pin`,
    unpin: (id) => `/api/notes/${id}/unpin`,
    archive: (id) => `/api/notes/${id}/archive`,
    unarchive: (id) => `/api/notes/${id}/unarchive`,
    trash: (id) => `/api/notes/${id}/trash`,
    restore: (id) => `/api/notes/${id}/restore`,
    // Not in the backend yet.
    reminders: '/api/notes/reminders',
    reminder: (id) => `/api/notes/${id}/reminder`,
    addLabel: (noteId, labelId) => `/api/notes/${noteId}/labels/${labelId}`,
    removeLabel: (noteId, labelId) => `/api/notes/${noteId}/labels/${labelId}`,
  },
  labels: {
    base: '/api/labels',
    byId: (id) => `/api/labels/${id}`,
    notes: (id) => `/api/labels/${id}/notes`,
  },
  attachments: {
    upload: '/api/attachments/upload',
  },
};
