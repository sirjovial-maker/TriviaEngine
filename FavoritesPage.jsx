import React from "react";
import { X } from "lucide-react";
import Screen from "../components/common/Screen.jsx";
import TopBar from "../components/common/TopBar.jsx";
import { useNavigation } from "../state/NavigationContext.jsx";
import { useFavorites } from "../state/FavoritesContext.jsx";
import { useKnowledge } from "../state/KnowledgeContext.jsx";

export default function FavoritesPage() {
  const { go } = useNavigation();
  const { favorites, removeFavorite } = useFavorites();
  const { categories } = useKnowledge();
  const metaById = Object.fromEntries(categories.map((c) => [c.id, c]));

  const grouped = favorites.reduce((acc, f) => {
    (acc[f.category] = acc[f.category] || []).push(f);
    return acc;
  }, {});

  return (
    <Screen>
      <TopBar title="علاقه‌مندی‌ها" onBack={() => go("home")} />
      <div className="flex-1 overflow-y-auto px-5">
        {!favorites.length && <p className="text-muted text-sm text-center mt-10">هنوز سؤالی ذخیره نکرده‌اید</p>}
        {Object.entries(grouped).map(([cat, items]) => (
          <div key={cat} className="mb-5">
            <p className="text-[13px] font-bold mb-2" style={{ color: metaById[cat]?.color }}>
              {metaById[cat]?.icon} {metaById[cat]?.label || cat}
            </p>
            {items.map((q) => (
              <div key={q.qid} className="rounded-xl p-3 mb-2 flex items-start justify-between gap-2 bg-card">
                <div>
                  <p className="text-white text-[13px]">{q.text}</p>
                  <p className="text-green text-[12px] mt-1">{q.answer}</p>
                </div>
                <button onClick={() => removeFavorite(q.qid)} className="text-muted flex-shrink-0"><X size={16} /></button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Screen>
  );
}
