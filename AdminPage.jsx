import React, { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import Screen from "../components/common/Screen.jsx";
import TopBar from "../components/common/TopBar.jsx";
import LoadingState from "../components/common/LoadingState.jsx";
import CategoryFilterBar from "../components/admin/CategoryFilterBar.jsx";
import EntryListItem from "../components/admin/EntryListItem.jsx";
import AIGeneratorPanel from "../components/admin/AIGeneratorPanel.jsx";
import { useNavigation } from "../state/NavigationContext.jsx";
import { useKnowledge } from "../state/KnowledgeContext.jsx";

export default function AdminPage() {
  const { go } = useNavigation();
  const { categories, loadedCategories, ensureCategoriesLoaded, addCustomEntry, deleteEntry } = useKnowledge();
  const [tab, setTab] = useState("list");
  const [filterCat, setFilterCat] = useState("all");
  const [search, setSearch] = useState("");
  const [ready, setReady] = useState(false);

  // پنل مدیریت برای اینکه بتواند فهرست کامل بدهد، همه دسته‌ها را (نه فقط
  // دسته‌های انتخاب‌شده در یک نشست بازی) بارگذاری می‌کند.
  React.useEffect(() => {
    (async () => {
      if (categories.length) {
        await ensureCategoriesLoaded(categories.map((c) => c.id));
        setReady(true);
      }
    })();
  }, [categories, ensureCategoriesLoaded]);

  const metaById = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c])), [categories]);

  const allEntries = useMemo(() => {
    const list = [];
    Object.entries(loadedCategories).forEach(([cat, entries]) => entries.forEach((e) => list.push({ ...e, cat })));
    return list;
  }, [loadedCategories]);

  const filtered = allEntries.filter((e) => {
    if (filterCat !== "all" && e.cat !== filterCat) return false;
    if (search && !e.answer.includes(search)) return false;
    return true;
  });

  const exportJSON = () => {
    const payload = {};
    Object.entries(loadedCategories).forEach(([cat, entries]) => { payload[cat] = entries; });
    const blob = JSON.stringify(payload, null, 2);
    navigator.clipboard?.writeText(blob).catch(() => {});
    const el = document.createElement("a");
    el.href = URL.createObjectURL(new Blob([blob], { type: "application/json" }));
    el.download = "knowledge-export.json";
    el.click();
  };

  return (
    <Screen>
      <TopBar title="مدیریت بانک اطلاعات" onBack={() => go("home")} />
      <div className="px-5 flex gap-2 mb-3">
        {["list", "ai"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="px-4 py-2 rounded-xl text-[13px] font-medium"
            style={{ background: tab === t ? "#D4AF3722" : "rgba(255,255,255,0.04)", color: tab === t ? "#D4AF37" : "#B9C2D0" }}
          >
            {t === "list" ? "فهرست مدخل‌ها" : "تولید با هوش مصنوعی"}
          </button>
        ))}
        <button onClick={exportJSON} className="mr-auto px-3 py-2 rounded-xl text-[12px] text-[#B9C2D0] bg-white/5 flex items-center gap-1">
          <Download size={13} /> Export
        </button>
      </div>

      {!ready && <LoadingState label="در حال بارگذاری همه دسته‌ها..." />}

      {ready && tab === "list" && (
        <>
          <CategoryFilterBar categories={categories} filterCat={filterCat} setFilterCat={setFilterCat} />
          <div className="px-5 mb-3 relative">
            <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-faint" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجوی مدخل..."
              className="w-full bg-white/5 rounded-xl py-2.5 pr-9 pl-3 text-sm text-white outline-none placeholder:text-faint"
            />
          </div>
          <div className="flex-1 overflow-y-auto px-5 pb-6">
            {filtered.map((e) => (
              <EntryListItem key={e.id} entry={e} categoryLabel={metaById[e.cat]?.label} onDelete={() => deleteEntry(e.cat, e.id)} />
            ))}
            {!filtered.length && <p className="text-faint text-sm text-center mt-8">مدخلی یافت نشد</p>}
          </div>
        </>
      )}

      {ready && tab === "ai" && (
        <div className="px-5 flex-1 overflow-y-auto pb-6">
          <AIGeneratorPanel
            categoryHint={filterCat !== "all" ? metaById[filterCat]?.label : undefined}
            onAccept={(entry) => addCustomEntry(filterCat !== "all" ? filterCat : categories[0]?.id, entry)}
          />
        </div>
      )}
    </Screen>
  );
}
