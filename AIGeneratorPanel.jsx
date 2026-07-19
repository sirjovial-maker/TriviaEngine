import React, { useState } from "react";
import { Sparkles } from "lucide-react";
import { generateEntryDraft, AIGenerationError } from "../../engine/aiGenerator.js";
import { generateEntryId } from "../../utils/idGenerator.js";

export default function AIGeneratorPanel({ categoryHint, onAccept }) {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const generate = async () => {
    setLoading(true); setError(""); setResult(null);
    try {
      const draft = await generateEntryDraft(topic, { categoryHint });
      setResult(draft);
    } catch (e) {
      setError(e instanceof AIGenerationError ? e.message : "خطای غیرمنتظره در تولید مدخل");
    } finally {
      setLoading(false);
    }
  };

  const accept = () => {
    if (!result) return;
    onAccept({ ...result, id: generateEntryId() });
    setResult(null);
    setTopic("");
  };

  return (
    <div>
      <p className="text-[13px] text-[#B9C2D0] mb-2">موضوع مدخل جدید را وارد کنید:</p>
      <input
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="مثلاً: فوتبال ایتالیا دهه ۹۰، یا رمان‌های کلاسیک روسیه"
        className="w-full bg-white/5 rounded-xl py-3 px-4 text-sm text-white outline-none placeholder:text-faint mb-3"
      />
      <button
        onClick={generate}
        disabled={loading}
        className="w-full py-3 rounded-xl font-bold text-[14px] flex items-center justify-center gap-2 disabled:opacity-50"
        style={{ background: "#D4AF37", color: "#0A0E1A" }}
      >
        <Sparkles size={16} /> {loading ? "در حال تولید..." : "تولید مدخل با هوش مصنوعی"}
      </button>
      {error && <p className="text-red text-xs mt-3">{error}</p>}
      {result && (
        <div className="mt-4 rounded-xl p-4 bg-card border border-[rgba(63,182,139,0.3)]">
          <p className="text-white font-bold mb-2">{result.answer}</p>
          <p className="text-[11px] text-muted mb-3">
            نوع: {result.type} · سختی: {result.difficulty} · شهرت: {result.popularity} · وضعیت: نیازمند بازبینی
          </p>
          {(result.facts || []).map((f, i) => (
            <p key={i} className="text-[12px] text-[#DCE0E8] mb-1">• {f.label}: {f.value}</p>
          ))}
          <div className="flex gap-2 mt-3">
            <button onClick={accept} className="flex-1 py-2 rounded-lg text-[13px] font-bold" style={{ background: "#3FB68B", color: "#0A0E1A" }}>
              افزودن به بانک (به‌عنوان نیازمند بازبینی)
            </button>
            <button onClick={() => setResult(null)} className="flex-1 py-2 rounded-lg text-[13px] text-[#B9C2D0] bg-white/5">رد کردن</button>
          </div>
        </div>
      )}
      <p className="text-[11px] text-faint mt-4 leading-relaxed">
        مدخل تولیدشده همیشه با وضعیت «نیازمند بازبینی» اضافه می‌شود، نه «تأییدشده» —
        طبق قانون اعتبار داده، مسئولیت تأیید نهایی صحت اطلاعات با شماست، قبل از
        انتقال آن به فایل‌های اصلی JSON در public/knowledge.
      </p>
    </div>
  );
}
