/**
 * aiGenerator.js
 * ---------------------------------------------------------------------------
 * ماژول «تولید مدخل با هوش مصنوعی» برای پنل مدیریت.
 *
 * نکته مهم درباره تغییر معماری نسبت به نسخه Artifact:
 * در محیط Artifact کلود، فراخوانی مستقیم api.anthropic.com از مرورگر بدون
 * کلید کار می‌کرد چون کلید توسط همان محیط تزریق می‌شد. در یک اپلیکیشن
 * standalone که کاربران واقعی نصب می‌کنند، فراخوانی مستقیم API آنتروپیک
 * از کد کلاینت یعنی افشای کلید API در مرورگر — این یک اشتباه امنیتی جدی
 * است و در این پروژه عمداً انجام نشده.
 *
 * به‌جای آن، این ماژول به یک Endpoint پروکسی سمت سرور وصل می‌شود
 * (پیش‌فرض: /api/generate-entry) که شما آن را روی سرور خودتان اجرا
 * می‌کنید و کلید API در آن‌جا (متغیر محیطی) مخفی می‌ماند. یک نمونه‌ی کامل
 * از این سرور در server/index.example.mjs موجود است.
 * ---------------------------------------------------------------------------
 */

const DEFAULT_ENDPOINT = "/api/generate-entry";

export class AIGenerationError extends Error {}

export async function generateEntryDraft(topic, { endpoint = DEFAULT_ENDPOINT, categoryHint } = {}) {
  if (!topic || !topic.trim()) {
    throw new AIGenerationError("موضوع نمی‌تواند خالی باشد");
  }
  let response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic: topic.trim(), categoryHint }),
    });
  } catch {
    throw new AIGenerationError(
      "اتصال به سرویس تولید هوش مصنوعی برقرار نشد. مطمئن شوید سرور پروکسی (server/index.example.mjs) در حال اجراست."
    );
  }
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new AIGenerationError(`سرویس تولید مدخل خطا داد (${response.status}): ${text || "بدون توضیح"}`);
  }
  const data = await response.json();
  if (!data || !data.answer || !Array.isArray(data.facts)) {
    throw new AIGenerationError("پاسخ سرویس هوش مصنوعی ساختار معتبری نداشت");
  }
  return data;
}
