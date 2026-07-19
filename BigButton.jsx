import React from "react";
import { ChevronLeft } from "lucide-react";

const ACCENTS = { gold: "#D4AF37", green: "#3FB68B", muted: "#8A93A6" };

export default function BigButton({ icon: Icon, label, onClick, accent = "gold", subtle = false }) {
  const accentColor = ACCENTS[accent] || ACCENTS.gold;
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-4 rounded-2xl px-5 py-4 mb-3 transition-all active:scale-[0.98]"
      style={{
        background: subtle ? "rgba(255,255,255,0.03)" : "#171B27",
        border: `1px solid ${subtle ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.08)"}`,
        boxShadow: subtle ? "none" : "0 4px 20px rgba(0,0,0,0.25)",
      }}
    >
      <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${accentColor}1A` }}>
        <Icon size={20} color={accentColor} />
      </div>
      <span className="text-[15px] font-medium text-[#EDEFF3] flex-1 text-right">{label}</span>
      <ChevronLeft size={18} className="text-faint" />
    </button>
  );
}
