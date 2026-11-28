import { useEffect, useRef, useState } from 'react';
import { validateNote } from '../utils/validators';

// "Take a note" box: collapsed it is a single line, clicking opens title + text.
export default function NoteEditor({ onCreate }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', description: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    if (open) titleRef.current?.focus();
  }, [open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const reset = () => {
    setForm({ title: '', description: '' });
    setError('');
    setOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateNote(form);
    if (errors.note) {
      setError(errors.note);
      return;
    }
    setSaving(true);
    const ok = await onCreate({ title: form.title.trim(), description: form.description.trim() });
    setSaving(false);
    if (ok) reset();
  };

  if (!open) {
    return (
      <button type="button" className="note-editor collapsed" onClick={() => setOpen(true)}>
        Take a note…
      </button>
    );
  }

  return (
    <form className="note-editor" onSubmit={handleSubmit}>
      <input
        ref={titleRef}
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title (required)"
        aria-label="Note title"
        className="editor-title"
      />
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Take a note…"
        aria-label="Note text"
        rows={3}
      />
      {error && <p className="field-error" role="alert">{error}</p>}
      <div className="editor-actions">
        <button type="button" className="btn btn-quiet" onClick={reset}>
          Discard
        </button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save note'}
        </button>
      </div>
    </form>
  );
}
