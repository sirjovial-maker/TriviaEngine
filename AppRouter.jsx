/**
 * AppRouter.jsx
 * ---------------------------------------------------------------------------
 * نگاشت نام صفحه (از NavigationContext) به کامپوننت واقعی آن. تنها فایلی
 * که «همه صفحات» را می‌شناسد — افزودن صفحه جدید فقط همین‌جا یک خط اضافه
 * می‌کند، هیچ صفحه دیگری نیازی به دانستن وجود صفحه جدید ندارد.
 * ---------------------------------------------------------------------------
 */
import React from "react";
import { useNavigation } from "../state/NavigationContext.jsx";
import HomePage from "../pages/HomePage.jsx";
import SettingsPage from "../pages/SettingsPage.jsx";
import CategoriesPage from "../pages/CategoriesPage.jsx";
import QuizPage from "../pages/QuizPage.jsx";
import PracticePage from "../pages/PracticePage.jsx";
import HostModePage from "../pages/HostModePage.jsx";
import StatsPage from "../pages/StatsPage.jsx";
import FavoritesPage from "../pages/FavoritesPage.jsx";
import AboutPage from "../pages/AboutPage.jsx";
import AdminPage from "../pages/AdminPage.jsx";

const ROUTES = {
  home: HomePage,
  settings: SettingsPage,
  categories: CategoriesPage,
  quiz: QuizPage,
  practice: PracticePage,
  hostmode: HostModePage,
  stats: StatsPage,
  favorites: FavoritesPage,
  about: AboutPage,
  admin: AdminPage,
};

export default function AppRouter() {
  const { screen } = useNavigation();
  const PageComponent = ROUTES[screen] || HomePage;
  return <PageComponent />;
}
