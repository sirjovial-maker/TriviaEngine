import React from "react";
import Screen from "../components/common/Screen.jsx";
import TopBar from "../components/common/TopBar.jsx";
import ToggleRow from "../components/common/ToggleRow.jsx";
import { useNavigation } from "../state/NavigationContext.jsx";
import { useSettings } from "../state/SettingsContext.jsx";

export default function SettingsPage() {
  const { go } = useNavigation();
  const { settings, updateSetting } = useSettings();

  return (
    <Screen>
      <TopBar title="تنظیمات" onBack={() => go("home")} />
      <div className="px-5 flex-1 overflow-y-auto">
        <ToggleRow label="فعال بودن تایمر" value={settings.timerEnabled} onChange={(v) => updateSetting("timerEnabled", v)} />
        {settings.timerEnabled && (
          <ToggleRow
            label="مدت تایمر (ثانیه)"
            extra={
              <div className="flex items-center gap-2">
                <button onClick={() => updateSetting("timerSeconds", Math.max(10, settings.timerSeconds - 5))} className="w-8 h-8 rounded-lg bg-white/5 text-white">−</button>
                <span className="text-gold font-bold w-8 text-center">{settings.timerSeconds}</span>
                <button onClick={() => updateSetting("timerSeconds", Math.min(120, settings.timerSeconds + 5))} className="w-8 h-8 rounded-lg bg-white/5 text-white">+</button>
              </div>
            }
          />
        )}
        <ToggleRow label="ویبره در پایان زمان" value={settings.vibrate} onChange={(v) => updateSetting("vibrate", v)} />
        <ToggleRow label="نمایش درجه سختی" value={settings.showDifficulty} onChange={(v) => updateSetting("showDifficulty", v)} />
        <ToggleRow label="نمایش دسته‌بندی سؤال" value={settings.showCategory} onChange={(v) => updateSetting("showCategory", v)} />
        <ToggleRow label="جلوگیری از تکرار سؤال" value={settings.preventRepeat} onChange={(v) => updateSetting("preventRepeat", v)} />
        <ToggleRow label="نمایش تعداد سؤال‌های باقی‌مانده" value={settings.showRemaining} onChange={(v) => updateSetting("showRemaining", v)} />
      </div>
    </Screen>
  );
}
