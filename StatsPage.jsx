import React from "react";
import Screen from "../components/common/Screen.jsx";
import TopBar from "../components/common/TopBar.jsx";
import { useNavigation } from "../state/NavigationContext.jsx";
import { useStats } from "../state/StatsContext.jsx";
import { useKnowledge } from "../state/KnowledgeContext.jsx";

export default function StatsPage() {
  const { go } = useNavigation();
  const { stats } = useStats();
  const { categories } = useKnowledge();
  const categoryLabel = (id) => categories.find((c) => c.id === id)?.label || id;

  const topCat = Object.entries(stats.categoriesPlayed).sort((a, b) => b[1] - a[1])[0];
  const avgDiff = stats.difficultyCount ? (stats.difficultySum / stats.difficultyCount).toFixed(1) : "—";

  const cards = [
    { label: "سؤال‌های دیده‌شده", value: stats.seen },
    { label: "دسته‌های بازی‌شده", value: Object.keys(stats.categoriesPlayed).length },
    { label: "پرکاربردترین دسته", value: topCat ? categoryLabel(topCat[0]) : "—" },
    { label: "میانگین سختی", value: avgDiff },
  ];

  return (
    <Screen>
      <TopBar title="آمار" onBack={() => go("home")} />
      <div className="px-5 grid grid-cols-2 gap-3">
        {cards.map((c, i) => (
          <div key={i} className="rounded-2xl p-4 bg-card border border-white/[0.06]">
            <p className="text-[11px] text-muted mb-1">{c.label}</p>
            <p className="text-white font-bold text-lg">{c.value}</p>
          </div>
        ))}
      </div>
      <div className="px-5 mt-4">
        <p className="text-[11px] text-muted mb-1">آخرین مسابقه</p>
        <p className="text-white text-sm">{stats.lastMatch ? new Date(stats.lastMatch).toLocaleDateString("fa-IR") : "هنوز مسابقه‌ای انجام نشده"}</p>
      </div>
    </Screen>
  );
}
