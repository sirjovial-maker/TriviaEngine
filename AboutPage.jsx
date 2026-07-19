import React from "react";
import { Sparkles } from "lucide-react";
import Screen from "../components/common/Screen.jsx";
import TopBar from "../components/common/TopBar.jsx";
import { useNavigation } from "../state/NavigationContext.jsx";
import { APP_META } from "../config/constants.js";

export default function AboutPage() {
  const { go } = useNavigation();
  return (
    <Screen>
      <TopBar title="درباره برنامه" onBack={() => go("home")} />
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: "linear-gradient(135deg,#D4AF37,#9C7A1F)" }}>
          <Sparkles size={26} color="#0A0E1A" />
        </div>
        <h2 className="text-white font-bold text-lg mb-1">{APP_META.name}</h2>
        <p className="text-gold text-xs mb-4">{APP_META.edition}</p>
        <p className="text-muted text-[13px] leading-relaxed mb-6 max-w-xs">
          موتور مسابقه اطلاعات عمومی فارسی، مبتنی بر بانک دانش ماژولار و موتور تولید سؤال هوشمند.
        </p>
        <p className="text-faint text-[12px]">طراحی و توسعه: {APP_META.credit}</p>
        <p className="text-faint text-[11px] mt-1">{APP_META.tagline}</p>
      </div>
    </Screen>
  );
}
