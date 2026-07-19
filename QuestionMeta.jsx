import React from "react";
import { Timer as TimerIcon } from "lucide-react";
import { DIFFICULTY_LABEL } from "../../config/constants.js";

export default function QuestionMeta({ categoryMeta, difficulty, showDifficulty, showCategory, timerEnabled, revealed, timeLeft }) {
  return (
    <div className="px-5 flex items-center gap-2 mb-4 flex-wrap">
      {showCategory && categoryMeta && (
        <span className="text-[11px] px-3 py-1 rounded-full" style={{ background: `${categoryMeta.color}22`, color: categoryMeta.color }}>
          {categoryMeta.icon} {categoryMeta.label}
        </span>
      )}
      {showDifficulty && (
        <span className="text-[11px] px-3 py-1 rounded-full bg-white/5 text-[#B9C2D0]">
          {DIFFICULTY_LABEL[difficulty]}
        </span>
      )}
      {timerEnabled && !revealed && (
        <span
          className="text-[11px] px-3 py-1 rounded-full flex items-center gap-1 mr-auto"
          style={{ background: timeLeft <= 5 ? "#E0736A22" : "rgba(255,255,255,0.05)", color: timeLeft <= 5 ? "#E0736A" : "#B9C2D0" }}
        >
          <TimerIcon size={12} /> {timeLeft}s
        </span>
      )}
    </div>
  );
}
