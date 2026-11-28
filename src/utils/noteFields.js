// The backend may name flags differently (pinned / isPinned ...).
// These helpers read either style so the UI keeps working.
const pick = (note, keys) => {
  for (const key of keys) {
    if (note[key] !== undefined && note[key] !== null) return note[key];
  }
  return undefined;
};

export const isPinned = (note) => Boolean(pick(note, ['pinned', 'isPinned', 'pin']));
export const isArchived = (note) => Boolean(pick(note, ['archived', 'isArchived', 'archive']));
export const isTrashed = (note) =>
  Boolean(pick(note, ['trashed', 'isTrashed', 'trash', 'deleted', 'isDeleted']));
export const getReminder = (note) => pick(note, ['reminder', 'reminderTime', 'reminderDate']) || null;
export const getNoteLabels = (note) => (Array.isArray(note.labels) ? note.labels : []);
export const getLabelId = (label) => (typeof label === 'object' ? label.id : label);
export const getLabelName = (label) => label.name ?? label.labelName ?? label.title ?? 'Untitled';

export function formatReminder(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString(undefined, {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  });
}

// Converts a stored reminder into the value <input type="datetime-local"> expects.
export function toDateTimeLocal(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
}
