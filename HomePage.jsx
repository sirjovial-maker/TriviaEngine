import React from "react";
import { Play, Settings as SettingsIcon, BarChart3, Info, Heart, BookOpen, Maximize2, Database, Sparkles } from "lucide-react";
import Screen from "../components/common/Screen.jsx";
import BigButton from "../components/common/BigButton.jsx";
import { useNavigation } from "../state/NavigationContext.jsx";
import { MODES } from "../config/constants.js";

export default function HomePage() {
  const { go } = useNavigation();
  return (
    <Screen>
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <div
          className="w-20 h-20 rounded-3xl flex items-center justify-center mb-5"
          style={{ background: "linear-gradient(135deg, #D4AF37, #9C7A1F)", boxShadow: "0 8px 30px rgba(212,175,55,0.25)" }}
        >
          <Sparkles size={34} color="#0A0E1A" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-1">دانستنی‌های علمی</h1>
        <p className="text-muted text-sm mb-10">موتور مسابقه اطلاعات عمومی</p>
        <div className="w-full max-w-sm">
          <BigButton icon={Play} label="شروع مسابقه" accent="green" onClick={() => go("categories", { mode: MODES.QUIZ })} />
          <BigButton icon={BookOpen} label="حالت تمرینی" onClick={() => go("categories", { mode: MODES.PRACTICE })} />
          <BigButton icon={Maximize2} label="حالت مجری" onClick={() => go("categories", { mode: MODES.HOST })} />
          <BigButton icon={SettingsIcon} label="تنظیمات" subtle onClick={() => go("settings")} />
          <BigButton icon={BarChart3} label="آمار" subtle onClick={() => go("stats")} />
          <BigButton icon={Heart} label="علاقه‌مندی‌ها" subtle onClick={() => go("favorites")} />
          <BigButton icon={Database} label="مدیریت بانک اطلاعات" subtle onClick={() => go("admin")} />
          <BigButton icon={Info} label="درباره برنامه" subtle onClick={() => go("about")} />
        </div>
      </div>
    </Screen>
  );
}
