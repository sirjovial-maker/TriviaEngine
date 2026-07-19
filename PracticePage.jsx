import React from "react";
import QuizPage from "./QuizPage.jsx";

// حالت تمرینی از نظر موتور دقیقاً همان مسابقه است؛ تفاوت صرفاً در قالب UI
// است (مثلاً بعداً می‌توان این‌جا ورودی حدس کاربر و خودارزیابی افزود).
export default function PracticePage() {
  return <QuizPage practiceMode />;
}
