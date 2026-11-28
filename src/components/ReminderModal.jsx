import { useState } from 'react';
import Modal from './Modal';
import { getReminder, toDateTimeLocal } from '../utils/noteFields';
import { validateReminder } from '../utils/validators';

// Pick a date and time for a reminder. Past times are rejected.
export default function ReminderModal({ note, onSave, onRemove, onClose }) {
  const existing = getReminder(note);
  const [value, setValue] = useState(toDateTimeLocal(existing));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    const message = validateReminder(value);
    if (message) {
      setError(message);
      return;
    }
    setBusy(true);
    // datetime-local gives "YYYY-MM-DDTHH:mm"; add seconds for a LocalDateTime.
    const ok = await onSave(note, `${value}:00`);
    setBusy(false);
    if (ok) onClose();
  };

  const handleRemove = async () => {
    setBusy(true);
    const ok = await onRemove(note);
    setBusy(false);
    if (ok) onClose();
  };

  return (
    <Modal
      title="Reminder"
      onClose={onClose}
      footer={
        <>
          {existing && (
            <button type="button" className="btn btn-quiet danger-text" onClick={handleRemove} disabled={busy}>
              Remove reminder
            </button>
          )}
          <button type="submit" form="reminder-form" className="btn btn-primary" disabled={busy}>
            Save reminder
          </button>
        </>
      }
    >
      <form id="reminder-form" onSubmit={handleSave} className="stack">
        <label className="field">
          <span>Remind me on</span>
          <input
            type="datetime-local"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError('');
            }}
          />
        </label>
        {error && <p className="field-error" role="alert">{error}</p>}
      </form>
    </Modal>
  );
}
