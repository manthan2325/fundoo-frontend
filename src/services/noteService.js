import apiClient from '../utils/apiClient';
import { ENDPOINTS } from './endpoints';
import {
  getLabelId,
  getNoteLabels,
  getReminder,
  isArchived,
  isTrashed,
} from '../utils/noteFields';

const asList = (response) => {
  const data = response.data;
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.notes)) return data.notes;
  return [];
};

// ---- lists ----
export const getAllNotes = () => apiClient.get(ENDPOINTS.notes.base);
export const getActiveNotes = () => apiClient.get(ENDPOINTS.notes.active);
export const getArchivedNotes = () => apiClient.get(ENDPOINTS.notes.archived);
export const getTrashNotes = () => apiClient.get(ENDPOINTS.notes.trashed);
export const getReminderNotes = () => apiClient.get(ENDPOINTS.notes.reminders);
export const searchNotesOnServer = (keyword) =>
  apiClient.get(ENDPOINTS.notes.search, { params: { keyword } });

// ---- create, edit, delete ----
export const createNote = (data) => apiClient.post(ENDPOINTS.notes.base, data);
export const updateNote = (noteId, data) => apiClient.put(ENDPOINTS.notes.byId(noteId), data);
export const deleteNoteForever = (noteId) => apiClient.delete(ENDPOINTS.notes.byId(noteId));

// ---- state changes (the backend uses PATCH, with separate on/off endpoints) ----
export const pinNote = (noteId) => apiClient.patch(ENDPOINTS.notes.pin(noteId));
export const unpinNote = (noteId) => apiClient.patch(ENDPOINTS.notes.unpin(noteId));
export const archiveNote = (noteId) => apiClient.patch(ENDPOINTS.notes.archive(noteId));
export const unarchiveNote = (noteId) => apiClient.patch(ENDPOINTS.notes.unarchive(noteId));
export const moveToTrash = (noteId) => apiClient.patch(ENDPOINTS.notes.trash(noteId));
export const restoreNote = (noteId) => apiClient.patch(ENDPOINTS.notes.restore(noteId));

// ---- features the backend does not have yet (hidden by FEATURES flags) ----
export const setReminder = (noteId, reminderTime) =>
  apiClient.put(ENDPOINTS.notes.reminder(noteId), { reminderTime });
export const removeReminder = (noteId) => apiClient.delete(ENDPOINTS.notes.reminder(noteId));

export const addLabelToNote = (noteId, labelId) =>
  apiClient.post(ENDPOINTS.notes.addLabel(noteId, labelId));
export const removeLabelFromNote = (noteId, labelId) =>
  apiClient.delete(ENDPOINTS.notes.removeLabel(noteId, labelId));

export const uploadAttachment = (noteId, file) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('noteId', noteId);
  return apiClient.post(ENDPOINTS.attachments.upload, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

// ---- loading one page of notes ----
const filterAll = (all, view, labelId) => {
  switch (view) {
    case 'archive':
      return all.filter((n) => isArchived(n) && !isTrashed(n));
    case 'trash':
      return all.filter((n) => isTrashed(n));
    case 'reminder':
      return all.filter((n) => getReminder(n) && !isTrashed(n));
    case 'label':
      return all.filter(
        (n) =>
          !isTrashed(n) &&
          getNoteLabels(n).some((label) => String(getLabelId(label)) === String(labelId))
      );
    default:
      return all.filter((n) => !isArchived(n) && !isTrashed(n));
  }
};

const dedicatedRequest = (view, labelId) => {
  switch (view) {
    case 'archive':
      return getArchivedNotes();
    case 'trash':
      return getTrashNotes();
    case 'reminder':
      return getReminderNotes();
    case 'label':
      return apiClient.get(ENDPOINTS.labels.notes(labelId));
    default:
      return getActiveNotes();
  }
};

// Newest notes first.
const newestFirst = (list) => [...list].sort((a, b) => Number(b.id) - Number(a.id));

export const fetchNotesByView = async (view, labelId) => {
  try {
    return newestFirst(asList(await dedicatedRequest(view, labelId)));
  } catch (error) {
    const status = error.response?.status;
    if (status === 404 || status === 405) {
      return newestFirst(filterAll(asList(await getAllNotes()), view, labelId));
    }
    throw error;
  }
};
