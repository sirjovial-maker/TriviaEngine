import React from "react";
import { Trash2 } from "lucide-react";

export default function EntryListItem({ entry, categoryLabel, onDelete }) {
  return (
    <div className="rounded-xl p-3 mb-2 flex items-center justify-between bg-card">
      <div>
        <p className="text-white text-[13px] font-medium">{entry.answer}</p>
        <p className="text-muted text-[11px] mt-0.5">
          {categoryLabel} · {entry.facts.length} Fact · سختی {entry.difficulty} · شهرت {entry.popularity}
          {entry.status && entry.status !== "verified" && (
            <span className="text-gold"> · {entry.status === "needs_review" ? "نیازمند بازبینی" : "ناقص"}</span>
          )}
        </p>
      </div>
      <button onClick={onDelete} className="text-red flex-shrink-0" aria-label="حذف مدخل"><Trash2 size={16} /></button>
    </div>
  );
}
