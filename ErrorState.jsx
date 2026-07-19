import React from "react";
import { AlertTriangle } from "lucide-react";

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center px-8">
      <AlertTriangle size={26} className="text-red" />
      <p className="text-sm text-[#DCE0E8]">{message || "خطایی رخ داد. لطفاً دوباره تلاش کنید."}</p>
      {onRetry && (
        <button onClick={onRetry} className="px-4 py-2 rounded-xl bg-white/5 text-sm text-white mt-2">
          تلاش مجدد
        </button>
      )}
    </div>
  );
}
