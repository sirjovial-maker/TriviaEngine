import React from "react";
import { RefreshCw } from "lucide-react";

export default function LoadingState({ label = "در حال بارگذاری..." }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-3 text-muted">
      <RefreshCw size={22} className="animate-spin" />
      <p className="text-sm">{label}</p>
    </div>
  );
}
