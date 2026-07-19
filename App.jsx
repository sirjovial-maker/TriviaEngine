import React from "react";
import { NavigationProvider, useNavigation } from "./state/NavigationContext.jsx";
import { SettingsProvider } from "./state/SettingsContext.jsx";
import { StatsProvider } from "./state/StatsContext.jsx";
import { FavoritesProvider } from "./state/FavoritesContext.jsx";
import { KnowledgeProvider } from "./state/KnowledgeContext.jsx";
import AppRouter from "./router/AppRouter.jsx";
import ErrorBoundary from "./components/common/ErrorBoundary.jsx";

// «حالت مجری» عمداً از قاب تلفن و کروم برنامه خارج می‌شود — طبق طراحی
// اصلی، آن صفحه باید کاملاً تمام‌صفحه و بدون هیچ عنصر اضافه باشد.
function Shell() {
  const { screen } = useNavigation();
  if (screen === "hostmode") return <AppRouter />;
  return (
    <div className="w-full h-full max-w-[430px] flex flex-col overflow-hidden relative mx-auto bg-surface">
      <AppRouter />
    </div>
  );
}

export default function App() {
  return (
    <div dir="rtl" className="w-full h-screen flex items-center justify-center bg-bg">
      <ErrorBoundary>
        <NavigationProvider>
          <SettingsProvider>
            <StatsProvider>
              <FavoritesProvider>
                <KnowledgeProvider>
                  <Shell />
                </KnowledgeProvider>
              </FavoritesProvider>
            </StatsProvider>
          </SettingsProvider>
        </NavigationProvider>
      </ErrorBoundary>
    </div>
  );
}
