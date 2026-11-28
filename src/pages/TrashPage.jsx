import NotesView from '../components/NotesView';

export default function TrashPage() {
  return (
    <NotesView
      view="trash"
      heading="Trash"
      emptyIcon="trash"
      emptyTitle="Trash is empty"
      emptyHint="Notes you delete show up here until you remove them forever."
    />
  );
}
