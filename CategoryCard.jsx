import React from "react";

export default function CategoryCard({ meta, active, entryCount, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="rounded-2xl p-4 text-right transition-all active:scale-95"
      style={{
        background: active ? `${meta.color}1F` : "#171B27",
        border: `1.5px solid ${active ? meta.color : "rgba(255,255,255,0.07)"}`,
      }}
    >
      <div className="text-2xl mb-2">{meta.icon}</div>
      <div className="text-[14px] font-semibold text-white">{meta.label}</div>
      <div className="text-[11px] text-muted mt-1">{entryCount} مدخل</div>
    </button>
  );
}
