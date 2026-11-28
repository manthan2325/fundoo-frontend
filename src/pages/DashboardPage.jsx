import NotesView from '../components/NotesView';

export default function DashboardPage() {
  return (
    <NotesView
      view="active"
      showEditor
      emptyIcon="note"
      emptyTitle="Notes you add appear here"
      emptyHint="Click “Take a note…” above to write your first one."
    />
  );
}
