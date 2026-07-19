import React from "react";

export default function ToggleRow({ label, value, onChange, extra }) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-white/5">
      <span className="text-[14px] text-[#DCE0E8]">{label}</span>
      {extra ?? (
        <button
          onClick={() => onChange(!value)}
          className="w-12 h-7 rounded-full relative transition-colors"
          style={{ background: value ? "#3FB68B" : "#2A3040" }}
          role="switch"
          aria-checked={value}
        >
          <div
            className="w-5 h-5 rounded-full bg-white absolute top-1 transition-all"
            style={{ [value ? "right" : "left"]: "4px" }}
          />
        </button>
      )}
    </div>
  );
}
