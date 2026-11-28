import { useState } from 'react';
import Modal from './Modal';
import { getLabelId, getLabelName, getNoteLabels } from '../utils/noteFields';

// Tick the labels a note should have, or create a new label on the spot.
export default function LabelModal({ note, labels, onToggle, onCreate, onClose }) {
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const assigned = new Set(getNoteLabels(note).map((label) => String(getLabelId(label))));

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    const ok = await onCreate(name.trim());
    setBusy(false);
    if (ok) setName('');
  };

  return (
    <Modal title="Labels" onClose={onClose}>
      <div className="stack">
        <form className="inline-form" onSubmit={handleCreate}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Create a new label"
            aria-label="New label name"
          />
          <button type="submit" className="btn btn-primary" disabled={busy || !name.trim()}>
            Create
          </button>
        </form>

        {labels.length === 0 ? (
          <p className="muted">You have no labels yet. Create one above.</p>
        ) : (
          <ul className="check-list">
            {labels.map((label) => {
              const checked = assigned.has(String(label.id));
              return (
                <li key={label.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggle(note, label, !checked)}
                    />
                    <span>{getLabelName(label)}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Modal>
  );
}
