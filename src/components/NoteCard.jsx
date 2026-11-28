import { useRef } from 'react';
import Icon from './Icon';
import ActionMenu from './ActionMenu';
import { FEATURES } from '../services/endpoints';
import {
  formatReminder,
  getLabelId,
  getLabelName,
  getNoteLabels,
  getReminder,
  isArchived,
  isPinned,
} from '../utils/noteFields';

// Presentational card: it shows a note and reports clicks. The parent page
// decides which API call to run for each callback.
export default function NoteCard({
  note,
  inTrash = false,
  onOpen,
  onPin,
  onArchive,
  onTrash,
  onRestore,
  onDeleteForever,
  onLabels,
  onReminder,
  onAttach,
}) {
  const fileInput = useRef(null);
  const pinned = isPinned(note);
  const archived = isArchived(note);
  const reminder = getReminder(note);
  const labels = getNoteLabels(note);

  // Only offer the actions the backend supports.
  const menuItems = [];
  if (FEATURES.reminders) {
    menuItems.push({ label: reminder ? 'Change reminder' : 'Add reminder', icon: 'bell', onClick: () => onReminder(note) });
  }
  if (FEATURES.labels) {
    menuItems.push({ label: 'Edit labels', icon: 'tag', onClick: () => onLabels(note) });
  }
  if (FEATURES.attachments) {
    menuItems.push({ label: 'Attach file', icon: 'paperclip', onClick: () => fileInput.current?.click() });
  }

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) onAttach(note, file);
    e.target.value = '';
  };

  return (
    <article className={pinned ? 'note-card pinned' : 'note-card'}>
      <button
        type="button"
        className="note-body"
        onClick={() => !inTrash && onOpen(note)}
        disabled={inTrash}
        aria-label={inTrash ? undefined : `Open note ${note.title || ''}`}
      >
        {note.title && <h3>{note.title}</h3>}
        {note.description && <p>{note.description}</p>}
      </button>

      {!inTrash && (
        <button
          type="button"
          className={pinned ? 'icon-btn pin-btn is-pinned' : 'icon-btn pin-btn'}
          aria-label={pinned ? 'Unpin note' : 'Pin note'}
          aria-pressed={pinned}
          onClick={() => onPin(note)}
        >
          <Icon name="pin" filled={pinned} />
        </button>
      )}

      {(reminder || labels.length > 0) && (
        <ul className="chips">
          {reminder && (
            <li className="chip chip-reminder">
              <Icon name="bell" size={14} />
              {formatReminder(reminder)}
            </li>
          )}
          {labels.map((label) => (
            <li key={getLabelId(label)} className="chip">
              {getLabelName(label)}
            </li>
          ))}
        </ul>
      )}

      <footer className="note-actions">
        {inTrash ? (
          <>
            <button type="button" className="icon-btn" title="Restore" aria-label="Restore note" onClick={() => onRestore(note)}>
              <Icon name="restore" />
            </button>
            <button type="button" className="icon-btn danger" title="Delete forever" aria-label="Delete forever" onClick={() => onDeleteForever(note)}>
              <Icon name="trash" />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="icon-btn"
              title={archived ? 'Unarchive' : 'Archive'}
              aria-label={archived ? 'Unarchive note' : 'Archive note'}
              onClick={() => onArchive(note)}
            >
              <Icon name="archive" />
            </button>
            <button type="button" className="icon-btn" title="Move to trash" aria-label="Move to trash" onClick={() => onTrash(note)}>
              <Icon name="trash" />
            </button>
            {menuItems.length > 0 && <ActionMenu items={menuItems} />}
            {FEATURES.attachments && <input ref={fileInput} type="file" hidden onChange={handleFile} />}
          </>
        )}
      </footer>
    </article>
  );
}
