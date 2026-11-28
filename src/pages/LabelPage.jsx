import { useState } from 'react';
import { useOutletContext, useParams } from 'react-router-dom';
import Icon from '../components/Icon';
import NotesView from '../components/NotesView';
import useToast from '../hooks/useToast';
import { createLabel, deleteLabel, renameLabel } from '../services/labelService';
import { getErrorMessage } from '../utils/errors';
import { getLabelName } from '../utils/noteFields';

// /labels/:labelId shows the notes with that label.
// /labels shows a small manager to create, rename and delete labels.
export default function LabelPage() {
  const { labelId } = useParams();
  const { labels, refreshLabels } = useOutletContext();
  const toast = useToast();
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');

  if (labelId) {
    const label = labels.find((l) => String(l.id) === String(labelId));
    return (
      <NotesView
        key={labelId}
        view="label"
        labelId={labelId}
        heading={label ? getLabelName(label) : 'Label'}
        emptyIcon="tag"
        emptyTitle="No notes with this label"
        emptyHint="Add this label to a note from its ⋯ menu."
      />
    );
  }

  const run = async (request, message, fallback) => {
    try {
      await request();
      await refreshLabels();
      toast.success(message);
      return true;
    } catch (error) {
      toast.error(getErrorMessage(error, fallback));
      return false;
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    if (await run(() => createLabel(newName.trim()), 'Label created', 'Could not create the label.')) {
      setNewName('');
    }
  };

  const handleRename = async (label) => {
    if (!editName.trim()) return;
    if (await run(() => renameLabel(label.id, editName.trim()), 'Label renamed', 'Could not rename the label.')) {
      setEditingId(null);
    }
  };

  const handleDelete = (label) => {
    if (window.confirm(`Delete the label “${getLabelName(label)}”? Notes keep their content.`)) {
      run(() => deleteLabel(label.id), 'Label deleted', 'Could not delete the label.');
    }
  };

  return (
    <div className="notes-view">
      <h1 className="page-title">Edit labels</h1>
      <div className="panel">
        <form className="inline-form" onSubmit={handleCreate}>
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Create a new label"
            aria-label="New label name"
          />
          <button type="submit" className="btn btn-primary" disabled={!newName.trim()}>
            Create label
          </button>
        </form>

        {labels.length === 0 ? (
          <p className="muted">You have no labels yet.</p>
        ) : (
          <ul className="label-list">
            {labels.map((label) => (
              <li key={label.id}>
                {editingId === label.id ? (
                  <>
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      aria-label="Label name"
                      autoFocus
                    />
                    <button type="button" className="icon-btn" aria-label="Save label name" onClick={() => handleRename(label)}>
                      <Icon name="check" />
                    </button>
                    <button type="button" className="icon-btn" aria-label="Cancel" onClick={() => setEditingId(null)}>
                      <Icon name="close" />
                    </button>
                  </>
                ) : (
                  <>
                    <Icon name="tag" />
                    <span>{getLabelName(label)}</span>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`Rename ${getLabelName(label)}`}
                      onClick={() => {
                        setEditingId(label.id);
                        setEditName(getLabelName(label));
                      }}
                    >
                      <Icon name="edit" />
                    </button>
                    <button type="button" className="icon-btn danger" aria-label={`Delete ${getLabelName(label)}`} onClick={() => handleDelete(label)}>
                      <Icon name="trash" />
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
