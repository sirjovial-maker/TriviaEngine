import React, { createContext, useContext, useEffect, useState } from "react";
import { storageAdapter } from "../storage/storageAdapter.js";
import { STORAGE_KEYS } from "../storage/keys.js";

const DEFAULT_SETTINGS = {
  timerEnabled: false,
  timerSeconds: 30,
  vibrate: true,
  showDifficulty: true,
  showCategory: true,
  preventRepeat: true,
  showRemaining: true,
};

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const saved = await storageAdapter.get(STORAGE_KEYS.SETTINGS, null);
      if (saved) setSettings({ ...DEFAULT_SETTINGS, ...saved });
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    storageAdapter.set(STORAGE_KEYS.SETTINGS, settings);
  }, [settings, loaded]);

  const updateSetting = (key, value) => setSettings((s) => ({ ...s, [key]: value }));

  return (
    <SettingsContext.Provider value={{ settings, updateSetting, loaded }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings باید داخل SettingsProvider استفاده شود");
  return ctx;
}
