import NoteCard from './NoteCard';
import { isPinned } from '../utils/noteFields';

// Shows a grid of cards. When some notes are pinned they get their own section.
export default function NoteList({ notes, groupPinned = true, ...cardProps }) {
  const pinned = groupPinned ? notes.filter(isPinned) : [];
  const others = groupPinned ? notes.filter((n) => !isPinned(n)) : notes;

  const grid = (list) => (
    <div className="note-grid">
      {list.map((note) => (
        <NoteCard key={note.id} note={note} {...cardProps} />
      ))}
    </div>
  );

  return (
    <>
      {pinned.length > 0 && (
        <section aria-label="Pinned notes">
          <h2 className="section-title">Pinned</h2>
          {grid(pinned)}
        </section>
      )}
      {others.length > 0 && (
        <section aria-label="Other notes">
          {pinned.length > 0 && <h2 className="section-title">Others</h2>}
          {grid(others)}
        </section>
      )}
    </>
  );
}
