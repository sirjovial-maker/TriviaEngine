/**
 * NavigationContext.jsx
 * ---------------------------------------------------------------------------
 * روتر سبک و داخلی برنامه. این یک SPA تک‌صفحه‌ای با پشته صفحات ساده است
 * (بدون وابستگی به react-router) — طبق «قانون جلوگیری از وابستگی» پرامپت
 * اصلی. اگر بعداً نیاز به URL واقعی/تاریخچه مرورگر بود، این Context همان
 * رابطی است که باید به react-router مهاجرت کند؛ بقیه‌ی برنامه فقط با
 * useNavigation() کار می‌کند و از این تغییر بی‌خبر می‌ماند.
 * ---------------------------------------------------------------------------
 */
import React, { createContext, useContext, useState, useCallback } from "react";

const NavigationContext = createContext(null);

export function NavigationProvider({ children, initialScreen = "home" }) {
  const [screen, setScreen] = useState(initialScreen);
  const [params, setParams] = useState(null);
  const [history, setHistory] = useState([]);

  const go = useCallback((nextScreen, nextParams = null) => {
    setHistory((h) => [...h, { screen, params }]);
    setScreen(nextScreen);
    setParams(nextParams);
  }, [screen, params]);

  const back = useCallback(() => {
    setHistory((h) => {
      if (!h.length) return h;
      const prev = h[h.length - 1];
      setScreen(prev.screen);
      setParams(prev.params);
      return h.slice(0, -1);
    });
  }, []);

  return (
    <NavigationContext.Provider value={{ screen, params, go, back, canGoBack: history.length > 0 }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error("useNavigation باید داخل NavigationProvider استفاده شود");
  return ctx;
}
