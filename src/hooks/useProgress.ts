import { useCallback, useEffect, useMemo, useState } from "react";
import { MISSIONS, COLLECTIBLES, ACHIEVEMENTS, SECRETS, MISSABLES } from "../data/gameData";

const KEY = "vice-planner-progress-v1";

function load(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

export function useProgress() {
  const [done, setDone] = useState<Record<string, boolean>>(() => load());

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(done)); } catch {}
  }, [done]);

  const toggle = useCallback((id: string) => {
    setDone(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const reset = useCallback(() => setDone({}), []);

  const stats = useMemo(() => {
    const mDone = MISSIONS.filter(m => done[m.id] && m.counts100).length;
    const mTotal = MISSIONS.filter(m => m.counts100).length;
    const cDone = COLLECTIBLES.filter(c => done[c.id] && c.counts100).length;
    const cTotal = COLLECTIBLES.filter(c => c.counts100).length;
    const storyMissions = MISSIONS.filter(m => done[m.id]).length;
    const ach = ACHIEVEMENTS.filter(a => done[a.id]).length;
    const sec = SECRETS.filter(s => done[s.id]).length;
    const mis = MISSABLES.filter(m => done[m.id]).length;
    // 100% model: story 45 + collectibles 20 + side content 20 + misc 15
    const sideDone = MISSIONS.filter(m => done[m.id] && !m.counts100).length;
    const sideTotal = MISSIONS.filter(m => !m.counts100).length;
    const pct = Math.round(
      (mDone / Math.max(1, mTotal)) * 60 +
      (cDone / Math.max(1, cTotal)) * 25 +
      (sideDone / Math.max(1, sideTotal)) * 10 +
      (mis / Math.max(1, MISSABLES.length)) * 5
    );
    return {
      pct, mDone, mTotal, cDone, cTotal, storyMissions,
      storyTotal: MISSIONS.length, ach, achTotal: ACHIEVEMENTS.length,
      sec, secTotal: SECRETS.length, mis, misTotal: MISSABLES.length,
      totalDone: Object.values(done).filter(Boolean).length,
    };
  }, [done]);

  return { done, toggle, reset, stats, isDone: (id: string) => !!done[id] };
}
