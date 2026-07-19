import React, { useEffect, useMemo, useRef, useState } from "react";
import { Trophy } from "lucide-react";
import Screen from "../components/common/Screen.jsx";
import TopBar from "../components/common/TopBar.jsx";
import QuestionMeta from "../components/quiz/QuestionMeta.jsx";
import AnswerCard from "../components/quiz/AnswerCard.jsx";
import QuizActions from "../components/quiz/QuizActions.jsx";
import { useNavigation } from "../state/NavigationContext.jsx";
import { useKnowledge } from "../state/KnowledgeContext.jsx";
import { useSettings } from "../state/SettingsContext.jsx";
import { useStats } from "../state/StatsContext.jsx";
import { useFavorites } from "../state/FavoritesContext.jsx";
import { useQuizSession } from "../state/useQuizSession.js";

// از این کامپوننت هم برای «مسابقه» و هم برای «تمرین» استفاده می‌شود
// (تفاوت صرفاً در عنوان و برخی نکات ظریف UI است، منطق موتور یکسان است).
export default function QuizPage({ practiceMode = false }) {
  const { go, params } = useNavigation();
  const { loadedCategories, categories } = useKnowledge();
  const categoryMetaById = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c])),
    [categories]
  );
  const { settings } = useSettings();
  const { recordAnswerSeen } = useStats();
  const { isFavorite, toggleFavorite } = useFavorites();

  const activeCategories = params?.categories || Object.keys(loadedCategories);
  const entriesByCategory = useMemo(() => {
    const map = {};
    activeCategories.forEach((id) => { map[id] = loadedCategories[id] || []; });
    return map;
  }, [loadedCategories, activeCategories]);

  const totalAvailable = useMemo(
    () => Object.values(entriesByCategory).reduce((sum, entries) => sum + entries.length, 0),
    [entriesByCategory]
  );

  const { current, questionIndex, finished, start, advance } = useQuizSession({ entriesByCategory, activeCategories });
  const [revealed, setRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(settings.timerSeconds);
  const timerRef = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!startedRef.current && totalAvailable > 0) {
      startedRef.current = true;
      start();
    }
  }, [start, totalAvailable]);

  useEffect(() => { setTimeLeft(settings.timerSeconds); }, [current, settings.timerSeconds]);

  useEffect(() => {
    if (!settings.timerEnabled || revealed || !current) return;
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          if (settings.vibrate && navigator.vibrate) navigator.vibrate(200);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [current, revealed, settings.timerEnabled, settings.vibrate]);

  if (totalAvailable === 0) {
    return (
      <Screen>
        <TopBar title={practiceMode ? "حالت تمرینی" : "مسابقه"} onBack={() => go("home")} />
        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
          <p className="text-white font-bold mb-2">مدخلی برای این دسته‌ها یافت نشد</p>
          <button onClick={() => go("categories", { mode: params?.mode })} className="px-6 py-3 rounded-xl bg-gold text-[#0A0E1A] font-bold mt-4">انتخاب دسته دیگر</button>
        </div>
      </Screen>
    );
  }

  if (finished || !current) {
    return (
      <Screen>
        <TopBar title="پایان" onBack={() => go("home")} />
        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
          <Trophy size={40} color="#D4AF37" className="mb-4" />
          <p className="text-white font-bold mb-2">همه سؤال‌های این دسته‌ها تمام شد</p>
          <p className="text-muted text-sm mb-6">{questionIndex} سؤال نمایش داده شد</p>
          <button onClick={() => go("home")} className="px-6 py-3 rounded-xl bg-gold text-[#0A0E1A] font-bold">بازگشت به خانه</button>
        </div>
      </Screen>
    );
  }

  const categoryMeta = categoryMetaById[current.category] || { label: current.category, color: "#8A93A6", icon: "•" };

  const handleReveal = () => {
    setRevealed(true);
    recordAnswerSeen(current);
    if (settings.timerEnabled) clearInterval(timerRef.current);
  };

  const handleNext = () => { setRevealed(false); advance(current); };
  const handleSkip = () => { setRevealed(false); advance(current, { skipped: true }); };

  return (
    <Screen>
      <TopBar title={practiceMode ? "حالت تمرینی" : "مسابقه"} onBack={() => go("home")} />
      <div className="px-5 flex items-center justify-between mb-2 text-xs text-muted">
        <span>سؤال #{questionIndex + 1}</span>
        {settings.showRemaining && <span>{Math.max(0, totalAvailable - questionIndex)} مدخل باقی‌مانده</span>}
      </div>
      <QuestionMeta
        categoryMeta={categoryMeta}
        difficulty={current.difficulty}
        showDifficulty={settings.showDifficulty}
        showCategory={settings.showCategory}
        timerEnabled={settings.timerEnabled}
        revealed={revealed}
        timeLeft={timeLeft}
      />
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <p className="text-[20px] leading-relaxed font-bold text-white mb-6 animate-fadeIn">{current.text}</p>
        {revealed && <AnswerCard answer={current.answer} explanation={current.explanation} />}
      </div>
      <QuizActions
        revealed={revealed}
        onReveal={handleReveal}
        onNext={handleNext}
        onSkip={handleSkip}
        onToggleFavorite={() => toggleFavorite(current)}
        isFavorite={isFavorite(current.qid)}
      />
    </Screen>
  );
}
