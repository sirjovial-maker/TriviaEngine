import React from "react";
import { ChevronRight } from "lucide-react";

export default function TopBar({ title, onBack }) {
  return (
    <div className="flex items-center gap-3 px-5 pt-6 pb-4">
      {onBack && (
        <button onClick={onBack} className="text-muted hover:text-white transition-colors" aria-label="بازگشت">
          <ChevronRight size={22} />
        </button>
      )}
      <h1 className="text-lg font-bold text-white">{title}</h1>
    </div>
  );
}
