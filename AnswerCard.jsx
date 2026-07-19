import React from "react";

export default function AnswerCard({ answer, explanation }) {
  return (
    <div
      className="w-full max-w-sm rounded-2xl p-5 mb-2 animate-popIn"
      style={{
        background: "linear-gradient(135deg, rgba(63,182,139,0.15), rgba(63,182,139,0.05))",
        border: "1px solid rgba(63,182,139,0.35)",
      }}
    >
      <p className="text-green text-[11px] font-medium mb-1">پاسخ</p>
      <p className="text-white text-[17px] font-bold">{answer}</p>
      {explanation && <p className="text-muted text-[12px] mt-2">{explanation}</p>}
    </div>
  );
}
