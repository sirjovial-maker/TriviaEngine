/**
 * useQuizSession.js
 * ---------------------------------------------------------------------------
 * هوک وضعیت یک «جلسه‌ی مسابقه». پل بین لایه UI (صفحات) و لایه موتور
 * (engine/selector.js, engine/difficultyAdapter.js). هیچ منطق تصمیم‌گیری
 * سؤال این‌جا نیست — فقط وضعیت جلسه را نگه می‌دارد و توابع خالص موتور را
 * صدا می‌زند. با همین هوک، هم QuizPage و هم HostModePage و هم PracticePage
 * کار می‌کنند (بدون تکرار منطق انتخاب سؤال).
 * ---------------------------------------------------------------------------
 */
import { useState, useCallback, useRef } from "react";
import { drawNextQuestion } from "../engine/selector.js";
import { nextTargetDifficulty } from "../engine/difficultyAdapter.js";

export function useQuizSession({ entriesByCategory, activeCategories }) {
  const [current, setCurrent] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  // این‌ها داخل useRef هستند چون در هر سؤال به‌روزرسانی می‌شوند اما نیازی
  // به رندر مجدد به‌خاطر خودشان نیست (فقط current و questionIndex باعث
  // رندر می‌شوند).
  const sessionState = useRef({
    usedQuestionIds: new Set(),
    fullyUsedEntryIds: new Set(),
    recentCategories: [],
    recentEntries: [],
    recentDifficulties: [],
    targetDifficulty: 3,
  });

  const draw = useCallback(() => {
    const s = sessionState.current;
    const question = drawNextQuestion(entriesByCategory, { ...s, activeCategories });
    if (!question) {
      setFinished(true);
      setCurrent(null);
      return null;
    }
    setCurrent(question);
    setFinished(false);
    return question;
  }, [entriesByCategory, activeCategories]);

  const start = useCallback(() => {
    sessionState.current = {
      usedQuestionIds: new Set(),
      fullyUsedEntryIds: new Set(),
      recentCategories: [],
      recentEntries: [],
      recentDifficulties: [],
      targetDifficulty: 3,
    };
    setQuestionIndex(0);
    draw();
  }, [draw]);

  // بعد از نمایش جواب یک سؤال، برای رفتن به سؤال بعدی صدا زده می‌شود.
  const advance = useCallback((question, { skipped = false, keepForRepeat = false } = {}) => {
    const s = sessionState.current;
    if (!keepForRepeat) s.usedQuestionIds.add(question.qid);
    s.recentCategories = [...s.recentCategories, question.category].slice(-6);
    s.recentEntries = [...s.recentEntries, question.entryId].slice(-3);
    if (!skipped) {
      s.recentDifficulties = [...s.recentDifficulties, question.difficulty].slice(-6);
      s.targetDifficulty = nextTargetDifficulty(s.recentDifficulties, s.targetDifficulty);
    }
    setQuestionIndex((i) => i + 1);
    draw();
  }, [draw]);

  return { current, questionIndex, finished, start, advance };
}
