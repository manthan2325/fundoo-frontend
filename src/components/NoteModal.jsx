import { useState } from 'react';
import Modal from './Modal';
import { validateNote } from '../utils/validators';

// Edit an existing note.
export default function NoteModal({ note, onSave, onClose }) {
  const [form, setForm] = useState({
    title: note.title || '',
    description: note.description || '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateNote(form);
    if (errors.note) {
      setError(errors.note);
      return;
    }
    setSaving(true);
    const ok = await onSave(note, { title: form.title.trim(), description: form.description.trim() });
    setSaving(false);
    if (ok) onClose();
  };

  return (
    <Modal
      title="Edit note"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-quiet" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="edit-note-form" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving…' : 'Save changes'}
          </button>
        </>
      }
    >
      <form id="edit-note-form" onSubmit={handleSubmit} className="stack">
        <label className="field">
          <span>Title (required)</span>
          <input name="title" value={form.title} onChange={handleChange} />
        </label>
        <label className="field">
          <span>Note</span>
          <textarea name="description" rows={6} value={form.description} onChange={handleChange} />
        </label>
        {error && <p className="field-error" role="alert">{error}</p>}
      </form>
    </Modal>
  );
}
