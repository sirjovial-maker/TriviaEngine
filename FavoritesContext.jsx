import React, { createContext, useContext, useEffect, useState } from "react";
import { storageAdapter } from "../storage/storageAdapter.js";
import { STORAGE_KEYS } from "../storage/keys.js";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const saved = await storageAdapter.get(STORAGE_KEYS.FAVORITES, []);
      setFavorites(saved);
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    storageAdapter.set(STORAGE_KEYS.FAVORITES, favorites);
  }, [favorites, loaded]);

  const isFavorite = (qid) => favorites.some((f) => f.qid === qid);

  const toggleFavorite = (question) => {
    setFavorites((f) =>
      f.some((x) => x.qid === question.qid)
        ? f.filter((x) => x.qid !== question.qid)
        : [...f, question]
    );
  };

  const removeFavorite = (qid) => setFavorites((f) => f.filter((x) => x.qid !== qid));

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite, removeFavorite, loaded }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites باید داخل FavoritesProvider استفاده شود");
  return ctx;
}
