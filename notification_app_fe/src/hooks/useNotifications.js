import { useState, useEffect } from 'react';
import { fetchNotifications } from '../api/notifications.js';
import { computePriorityScore } from '../utils/helpers.js';
import { Log } from '../middleware/logger.js';

export function useNotifications(page = null, limit = null, type = null, priorityCount = null) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      setError(null);
      await Log("frontend", "info", "api", "Starting fetch of notifications");

      try {
        let fetchedData = await fetchNotifications(page, limit, type);
        
        if (!Array.isArray(fetchedData)) {
          fetchedData = []; // Fallback if API doesn't return array
        }

        if (fetchedData.length === 0) {
          await Log("frontend", "warn", "api", "No notifications returned from API");
        } else {
          await Log("frontend", "info", "api", `Fetched ${fetchedData.length} notifications`);
        }

        if (priorityCount) {
          const scored = fetchedData.map(item => ({
            ...item,
            score: computePriorityScore(item)
          }));
          scored.sort((a, b) => b.score - a.score);
          fetchedData = scored.slice(0, priorityCount);
          await Log("frontend", "debug", "hook", `Priority computed for ${priorityCount} items`);
        }

        if (mounted) {
          setData(fetchedData);
        }
      } catch (err) {
        if (mounted) {
          setError(err.message || 'Something went wrong');
        }
        await Log("frontend", "error", "api", "Fetch failed: " + err.message);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      mounted = false;
    };
  }, [page, limit, type, priorityCount]);

  return { data, loading, error };
}
