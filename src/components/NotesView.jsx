import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import EmptyState from './EmptyState';
import LabelModal from './LabelModal';
import NoteEditor from './NoteEditor';
import NoteList from './NoteList';
import NoteModal from './NoteModal';
import ReminderModal from './ReminderModal';
import useNotes from '../hooks/useNotes';
import {
  addLabelToNote,
  archiveNote,
  createNote,
  deleteNoteForever,
  moveToTrash,
  pinNote,
  removeLabelFromNote,
  removeReminder,
  restoreNote,
  setReminder,
  unarchiveNote,
  unpinNote,
  updateNote,
  uploadAttachment,
} from '../services/noteService';
import { FEATURES } from '../services/endpoints';
import { createLabel } from '../services/labelService';
import { getErrorMessage } from '../utils/errors';
import useToast from '../hooks/useToast';
import { isArchived, isPinned } from '../utils/noteFields';

// One screen of notes. Dashboard, Archive, Trash, Reminders and Label pages
// are all this component with a different `view`.
export default function NotesView({
  view = 'active',
  labelId = null,
  heading,
  showEditor = false,
  emptyIcon = 'note',
  emptyTitle,
  emptyHint,
}) {
  const { query, labels, refreshLabels } = useOutletContext();
  const toast = useToast();
  const { notes, loading, error, refresh, act } = useNotes(view, labelId);

  const [editingId, setEditingId] = useState(null);
  const [labelNoteId, setLabelNoteId] = useState(null);
  const [reminderNoteId, setReminderNoteId] = useState(null);

  const findNote = (id) => notes.find((n) => n.id === id) || null;

  // Search runs in the browser on notes that are already loaded.
  const visibleNotes = useMemo(() => {
    const text = query.trim().toLowerCase();
    if (!text) return notes;
    return notes.filter(
      (n) =>
        (n.title || '').toLowerCase().includes(text) ||
        (n.description || '').toLowerCase().includes(text)
    );
  }, [notes, query]);

  const handleCreate = (data) => act(() => createNote(data), 'Note saved');

  const handleSaveEdit = (note, data) => act(() => updateNote(note.id, data), 'Changes saved');

  const handleDeleteForever = (note) => {
    if (window.confirm('Delete this note forever? This cannot be undone.')) {
      act(() => deleteNoteForever(note.id), 'Note deleted forever');
    }
  };

  const handleToggleLabel = (note, label, shouldAdd) =>
    act(
      () => (shouldAdd ? addLabelToNote(note.id, label.id) : removeLabelFromNote(note.id, label.id)),
      shouldAdd ? 'Label added' : 'Label removed'
    );

  const handleCreateLabel = async (name) => {
    try {
      await createLabel(name);
      await refreshLabels();
      toast.success('Label created');
      return true;
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not create the label.'));
      return false;
    }
  };

  const editingNote = findNote(editingId);
  const labelNote = findNote(labelNoteId);
  const reminderNote = findNote(reminderNoteId);

  let body;
  if (loading) {
    body = (
      <div className="loading" role="status">
        <span className="spinner" aria-hidden="true" />
        Loading notes…
      </div>
    );
  } else if (error) {
    body = (
      <div className="error-panel" role="alert">
        <p>{error}</p>
        <button type="button" className="btn btn-primary" onClick={() => refresh()}>
          Try again
        </button>
      </div>
    );
  } else if (notes.length === 0) {
    body = <EmptyState icon={emptyIcon} title={emptyTitle} hint={emptyHint} />;
  } else if (visibleNotes.length === 0) {
    body = <EmptyState icon="search" title="No notes match your search" hint={`Nothing found for “${query.trim()}”.`} />;
  } else {
    body = (
      <NoteList
        notes={visibleNotes}
        groupPinned={view === 'active' || view === 'label'}
        inTrash={view === 'trash'}
        onOpen={(note) => setEditingId(note.id)}
        onPin={(note) =>
          isPinned(note)
            ? act(() => unpinNote(note.id), 'Note unpinned')
            : act(() => pinNote(note.id), 'Note pinned')
        }
        onArchive={(note) =>
          isArchived(note)
            ? act(() => unarchiveNote(note.id), 'Note unarchived')
            : act(() => archiveNote(note.id), 'Note archived')
        }
        onTrash={(note) => act(() => moveToTrash(note.id), 'Moved to trash')}
        onRestore={(note) => act(() => restoreNote(note.id), 'Note restored')}
        onDeleteForever={handleDeleteForever}
        onLabels={(note) => setLabelNoteId(note.id)}
        onReminder={(note) => setReminderNoteId(note.id)}
        onAttach={(note, file) => act(() => uploadAttachment(note.id, file), 'File attached')}
      />
    );
  }

  return (
    <div className="notes-view">
      {heading && <h1 className="page-title">{heading}</h1>}
      {view === 'trash' && notes.length > 0 && (
        <p className="muted banner">Notes in the trash can be restored or deleted forever.</p>
      )}
      {showEditor && <NoteEditor onCreate={handleCreate} />}
      {body}

      {editingNote && (
        <NoteModal note={editingNote} onSave={handleSaveEdit} onClose={() => setEditingId(null)} />
      )}
      {FEATURES.labels && labelNote && (
        <LabelModal
          note={labelNote}
          labels={labels}
          onToggle={handleToggleLabel}
          onCreate={handleCreateLabel}
          onClose={() => setLabelNoteId(null)}
        />
      )}
      {FEATURES.reminders && reminderNote && (
        <ReminderModal
          note={reminderNote}
          onSave={(note, time) => act(() => setReminder(note.id, time), 'Reminder set')}
          onRemove={(note) => act(() => removeReminder(note.id), 'Reminder removed')}
          onClose={() => setReminderNoteId(null)}
        />
      )}
    </div>
  );
}
