import NotesView from '../components/NotesView';

export default function ReminderPage() {
  return (
    <NotesView
      view="reminder"
      heading="Reminders"
      emptyIcon="bell"
      emptyTitle="Notes with reminders appear here"
      emptyHint="Open the ⋯ menu on a note and choose Add reminder."
    />
  );
}
