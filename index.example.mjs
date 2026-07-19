/**
 * server/index.example.mjs
 * ---------------------------------------------------------------------------
 * سرور پروکسی نمونه برای قابلیت «تولید مدخل با هوش مصنوعی» در پنل مدیریت.
 * این فایل بخشی از بیلد فرانت‌اند نیست — یک نمونه‌ی مرجع Express است که
 * نشان می‌دهد چطور کلید API آنتروپیک را سمت سرور نگه دارید (نه در مرورگر).
 *
 * اجرا:
 *   npm install express @anthropic-ai/sdk
 *   ANTHROPIC_API_KEY=... node server/index.example.mjs
 *
 * سپس در توسعه، درخواست‌های /api/generate-entry از Vite را به این سرور
 * proxy کنید (server.proxy در vite.config.js)، یا در production هر دو را
 * پشت یک دامنه/Reverse Proxy مشترک قرار دهید.
 * ---------------------------------------------------------------------------
 */
import express from "express";
import Anthropic from "@anthropic-ai/sdk";

const app = express();
app.use(express.json());

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SCHEMA_INSTRUCTIONS = `
فقط و فقط یک شیء JSON معتبر برگردان، بدون هیچ توضیح یا Markdown اضافه،
دقیقاً با این ساختار:
{
  "answer": "string",
  "type": "string",
  "difficulty": 1-5,
  "popularity": 1-10,
  "status": "needs_review",
  "aliases": ["string"],
  "facts": [{ "key": "string", "label": "string", "value": "string" }]
}
حداقل ۶ fact واقعی و دقیق ارائه بده. مقادیر باید کاملاً فارسی، روان و صحیح
باشند. اگر نسبت به یک fact مطمئن نیستی، آن را حذف کن — هرگز حدس نزن.
`;

app.post("/api/generate-entry", async (req, res) => {
  const { topic, categoryHint } = req.body || {};
  if (!topic || typeof topic !== "string") {
    return res.status(400).json({ error: "topic الزامی است" });
  }
  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1200,
      messages: [
        {
          role: "user",
          content: `یک مدخل بانک دانش فارسی برای موضوع «${topic}»${categoryHint ? ` در دسته «${categoryHint}»` : ""} تولید کن.\n${SCHEMA_INSTRUCTIONS}`,
        },
      ],
    });
    const text = message.content.map((b) => (b.type === "text" ? b.text : "")).join("");
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    // status همیشه سمت سرور به needs_review ثابت می‌شود؛ طبق «قانون اعتبار
    // داده»، یک مدخل تولیدشده با AI هرگز به‌طور خودکار verified نمی‌شود.
    parsed.status = "needs_review";
    res.json(parsed);
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "تولید مدخل ناموفق بود", detail: String(err.message || err) });
  }
});

const port = process.env.PORT || 8787;
app.listen(port, () => console.log(`AI proxy server on http://localhost:${port}`));
