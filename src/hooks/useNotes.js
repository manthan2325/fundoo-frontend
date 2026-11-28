import { useCallback, useEffect, useState } from 'react';
import { fetchNotesByView } from '../services/noteService';
import { getErrorMessage } from '../utils/errors';
import useToast from './useToast';

// Loads the notes for one view ('active', 'archive', 'trash', 'reminder', 'label')
// and gives back an `act` helper that runs an API call, shows feedback and refreshes.
export default function useNotes(view = 'active', labelId = null) {
  const toast = useToast();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = useCallback(
    async (silent = false) => {
      if (!silent) setLoading(true);
      setError('');
      try {
        setNotes(await fetchNotesByView(view, labelId));
      } catch (err) {
        setError(getErrorMessage(err, 'Could not load your notes.'));
      } finally {
        setLoading(false);
      }
    },
    [view, labelId]
  );

  useEffect(() => {
    refresh();
  }, [refresh]);

  const act = useCallback(
    async (request, successMessage) => {
      try {
        await request();
        if (successMessage) toast.success(successMessage);
        await refresh(true);
        return true;
      } catch (err) {
        toast.error(getErrorMessage(err));
        return false;
      }
    },
    [refresh, toast]
  );

  return { notes, loading, error, refresh, act };
}
