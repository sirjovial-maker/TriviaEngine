import React from "react";
import { Eye, SkipForward, Star } from "lucide-react";

export default function QuizActions({ revealed, onReveal, onNext, onSkip, onToggleFavorite, isFavorite }) {
  return (
    <div className="px-5 pb-6 pt-2 flex flex-col gap-3">
      {!revealed ? (
        <button
          onClick={onReveal}
          className="w-full py-4 rounded-2xl font-bold text-[15px] flex items-center justify-center gap-2"
          style={{ background: "#D4AF37", color: "#0A0E1A" }}
        >
          <Eye size={18} /> نمایش جواب
        </button>
      ) : (
        <button
          onClick={onNext}
          className="w-full py-4 rounded-2xl font-bold text-[15px]"
          style={{ background: "linear-gradient(135deg,#3FB68B,#2A8F6C)", color: "#0A0E1A" }}
        >
          سؤال بعدی
        </button>
      )}
      <div className="flex gap-3">
        <button onClick={onSkip} className="flex-1 py-3 rounded-xl text-[13px] text-[#B9C2D0] bg-white/5 flex items-center justify-center gap-1.5">
          <SkipForward size={15} /> رد سؤال
        </button>
        <button
          onClick={onToggleFavorite}
          className="flex-1 py-3 rounded-xl text-[13px] flex items-center justify-center gap-1.5"
          style={{ background: isFavorite ? "#D4AF3722" : "rgba(255,255,255,0.05)", color: isFavorite ? "#D4AF37" : "#B9C2D0" }}
        >
          <Star size={15} fill={isFavorite ? "#D4AF37" : "none"} /> علاقه‌مندی
        </button>
      </div>
    </div>
  );
}
