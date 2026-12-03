import { Globe } from "@phosphor-icons/react";
import type { Locale } from "@/data/portfolio-content";

type LanguageToggleProps = Readonly<{
  locale: Locale;
  label: string;
  onChange: (locale: Locale) => void;
}>;

const locales: Locale[] = ["zh-Hant", "zh", "en"];
const localeLabels: Record<Locale, string> = { "zh-Hant": "繁", zh: "简", en: "EN" };
const localeNames: Record<Locale, string> = {
  "zh-Hant": "繁體中文",
  zh: "简体中文",
  en: "English",
};

export function LanguageToggle({ locale, label, onChange }: LanguageToggleProps) {
  const nextLocale = locales[(locales.indexOf(locale) + 1) % locales.length];

  return (
    <button
      type="button"
      onClick={() => onChange(nextLocale)}
      className="cursor-pointer rounded-full border border-white/50 bg-white/10 px-3 py-2 text-white drop-shadow-md backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-[#f93b38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/85 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f93b38]"
      aria-label={`${label}: ${localeNames[nextLocale]}`}
    >
      <span className="flex items-center justify-center gap-1.5">
        <Globe size={18} weight="regular" />
        <span className="text-[14px] font-black leading-none">
          {localeLabels[nextLocale]}
        </span>
      </span>
    </button>
  );
}
