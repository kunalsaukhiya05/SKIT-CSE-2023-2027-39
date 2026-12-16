// client/src/hooks/useReleaseChecklist.js
// Week 19 — React hook managing QA release readiness checklist state
// Rishabh Jain | SKIT CSE 2023-2027 Group 39

import { useState, useCallback, useMemo } from "react";
import { DEFAULT_RELEASE_ITEMS, getChecklistProgress } from "../utils/releaseChecklistHelper";

export default function useReleaseChecklist(initialItems = DEFAULT_RELEASE_ITEMS) {
  const [items, setItems] = useState(initialItems);

  const toggleItem = useCallback((id) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  }, []);

  const resetChecklist = useCallback(() => {
    setItems(DEFAULT_RELEASE_ITEMS.map((item) => ({ ...item, done: false })));
  }, []);

  const progress = useMemo(() => getChecklistProgress(items), [items]);

  return { items, progress, toggleItem, resetChecklist };
}
