/**
 * HostModePage.jsx
 * ---------------------------------------------------------------------------
 * «حالت مجری»: تمام‌صفحه، بدون منو یا دکمه اضافی.
 * لمس اول: نمایش سؤال → لمس دوم: نمایش جواب → لمس سوم: سؤال بعدی.
 * ---------------------------------------------------------------------------
 */
import React, { useEffect, useMemo, useState } from "react";
import { useNavigation } from "../state/NavigationContext.jsx";
import { useKnowledge } from "../state/KnowledgeContext.jsx";
import { useQuizSession } from "../state/useQuizSession.js";

export default function HostModePage() {
  const { go, params } = useNavigation();
  const { loadedCategories } = useKnowledge();
  const activeCategories = params?.categories || Object.keys(loadedCategories);

  const entriesByCategory = useMemo(() => {
    const map = {};
    activeCategories.forEach((id) => { map[id] = loadedCategories[id] || []; });
    return map;
  }, [loadedCategories, activeCategories]);

  const { current, finished, start, advance } = useQuizSession({ entriesByCategory, activeCategories });
  const [stage, setStage] = useState("q");
  const startedRef = React.useRef(false);

  useEffect(() => {
    if (!startedRef.current) { startedRef.current = true; start(); }
  }, [start]);

  const handleTap = () => {
    if (finished) { go("home"); return; }
    if (stage === "q") { setStage("a"); return; }
    if (stage === "a") { advance(current); setStage("q"); }
  };

  if (finished || !current) {
    return (
      <div onClick={() => go("home")} className="w-full h-full flex items-center justify-center text-white text-center px-8" style={{ background: "#05070C" }}>
        سؤالی باقی نمانده — برای بازگشت لمس کنید
      </div>
    );
  }

  return (
    <div onClick={handleTap} className="w-full h-full flex items-center justify-center px-8 text-center cursor-pointer select-none" style={{ background: "#05070C" }}>
      <div className="animate-fadeIn">
        {stage === "q" ? (
          <p className="text-white text-2xl font-bold leading-relaxed">{current.text}</p>
        ) : (
          <div>
            <p className="text-green text-sm mb-2">پاسخ</p>
            <p className="text-white text-3xl font-bold">{current.answer}</p>
          </div>
        )}
      </div>
    </div>
  );
}
