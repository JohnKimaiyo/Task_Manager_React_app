import { useEffect } from "react";

/**
 * useLocalStorage
 * Syncs a value to localStorage whenever it changes.
 * On first load, returns the saved value (or the provided initial value).
 *
 * Concepts: useEffect
 */
export function usePersistTasks(tasks, dispatch, ACTIONS) {
  // Save tasks to localStorage on every state change
  useEffect(() => {
    localStorage.setItem("tm-tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Load tasks from localStorage once on mount
  useEffect(() => {
    const saved = localStorage.getItem("tm-tasks");
    if (saved) {
      try {
        dispatch({ type: ACTIONS.SET_TASKS, payload: JSON.parse(saved) });
      } catch {
        // If saved data is corrupted, silently ignore
      }
    }
    // Empty dependency array = runs once on mount only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
