import { useCallback, useEffect, useState } from 'react';
import { getLabels, labelsFromResponse } from '../services/labelService';
import { FEATURES } from '../services/endpoints';

// Labels are not in the backend yet, so nothing is requested while the flag is off.
export default function useLabels() {
  const [labels, setLabels] = useState([]);
  const [loading, setLoading] = useState(FEATURES.labels);

  const refreshLabels = useCallback(async () => {
    if (!FEATURES.labels) return;
    try {
      setLabels(labelsFromResponse(await getLabels()));
    } catch {
      setLabels([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshLabels();
  }, [refreshLabels]);

  return { labels, labelsLoading: loading, refreshLabels };
}
