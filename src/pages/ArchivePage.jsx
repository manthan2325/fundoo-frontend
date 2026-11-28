import NotesView from '../components/NotesView';

export default function ArchivePage() {
  return (
    <NotesView
      view="archive"
      heading="Archive"
      emptyIcon="archive"
      emptyTitle="Your archived notes appear here"
      emptyHint="Archive a note to keep it out of the way without deleting it."
    />
  );
}
