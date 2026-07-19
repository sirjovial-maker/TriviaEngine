import React, { useState } from "react";
import Screen from "../components/common/Screen.jsx";
import TopBar from "../components/common/TopBar.jsx";
import LoadingState from "../components/common/LoadingState.jsx";
import ErrorState from "../components/common/ErrorState.jsx";
import CategoryCard from "../components/category/CategoryCard.jsx";
import { useNavigation } from "../state/NavigationContext.jsx";
import { useKnowledge } from "../state/KnowledgeContext.jsx";
import { MODES } from "../config/constants.js";

const ROUTE_BY_MODE = {
  [MODES.HOST]: "hostmode",
  [MODES.PRACTICE]: "practice",
  [MODES.QUIZ]: "quiz",
};

export default function CategoriesPage() {
  const { go, params } = useNavigation();
  const { categories, manifest, manifestError, ensureCategoriesLoaded, loadingCategories } = useKnowledge();
  const [selected, setSelected] = useState(null); // null یعنی هنوز مقداردهی نشده (منتظر manifest)
  const [starting, setStarting] = useState(false);

  React.useEffect(() => {
    if (categories.length && selected === null) {
      setSelected(categories.map((c) => c.id));
    }
  }, [categories, selected]);

  if (manifestError) return <Screen><TopBar title="انتخاب دسته" onBack={() => go("home")} /><ErrorState message={`بارگذاری بانک دانش ناموفق بود: ${manifestError}`} /></Screen>;
  if (!manifest || selected === null) return <Screen><TopBar title="انتخاب دسته" onBack={() => go("home")} /><LoadingState label="در حال بارگذاری فهرست دسته‌ها..." /></Screen>;

  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const allSelected = selected.length === categories.length;

  const start = async () => {
    if (!selected.length) return;
    setStarting(true);
    await ensureCategoriesLoaded(selected);
    setStarting(false);
    go(ROUTE_BY_MODE[params?.mode] || "quiz", { categories: selected, mode: params?.mode || MODES.QUIZ });
  };

  return (
    <Screen>
      <TopBar title="انتخاب دسته" onBack={() => go("home")} />
      <div className="px-5 pb-3">
        <button onClick={() => setSelected(allSelected ? [] : categories.map((c) => c.id))} className="text-xs text-gold font-medium">
          {allSelected ? "لغو انتخاب همه" : "انتخاب همه دسته‌ها"}
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-5 grid grid-cols-2 gap-3 pb-4">
        {categories.map((meta) => (
          <CategoryCard key={meta.id} meta={meta} active={selected.includes(meta.id)} entryCount={meta.entryCount} onToggle={() => toggle(meta.id)} />
        ))}
      </div>
      <div className="px-5 pb-6 pt-2">
        <button
          onClick={start}
          disabled={!selected.length || starting}
          className="w-full py-4 rounded-2xl font-bold text-[15px] disabled:opacity-40"
          style={{ background: "linear-gradient(135deg,#3FB68B,#2A8F6C)", color: "#0A0E1A" }}
        >
          {starting ? "در حال بارگذاری..." : `شروع (${selected.length} دسته انتخاب شده)`}
        </button>
      </div>
    </Screen>
  );
}
