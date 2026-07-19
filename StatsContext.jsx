import React, { createContext, useContext, useEffect, useState } from "react";
import { storageAdapter } from "../storage/storageAdapter.js";
import { STORAGE_KEYS } from "../storage/keys.js";

const EMPTY_STATS = {
  seen: 0,
  categoriesPlayed: {},
  difficultySum: 0,
  difficultyCount: 0,
  lastMatch: null,
};

const StatsContext = createContext(null);

export function StatsProvider({ children }) {
  const [stats, setStats] = useState(EMPTY_STATS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const saved = await storageAdapter.get(STORAGE_KEYS.STATS, null);
      if (saved) setStats(saved);
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    storageAdapter.set(STORAGE_KEYS.STATS, stats);
  }, [stats, loaded]);

  const recordAnswerSeen = (question) => {
    setStats((s) => ({
      ...s,
      seen: s.seen + 1,
      categoriesPlayed: {
        ...s.categoriesPlayed,
        [question.category]: (s.categoriesPlayed[question.category] || 0) + 1,
      },
      difficultySum: s.difficultySum + question.difficulty,
      difficultyCount: s.difficultyCount + 1,
      lastMatch: new Date().toISOString(),
    }));
  };

  const resetStats = () => setStats(EMPTY_STATS);

  return (
    <StatsContext.Provider value={{ stats, recordAnswerSeen, resetStats, loaded }}>
      {children}
    </StatsContext.Provider>
  );
}

export function useStats() {
  const ctx = useContext(StatsContext);
  if (!ctx) throw new Error("useStats باید داخل StatsProvider استفاده شود");
  return ctx;
}
