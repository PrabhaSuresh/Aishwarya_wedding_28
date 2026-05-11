import { useLang } from "./LanguageContext";

export default function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-1 rounded-full border border-gold/50 bg-cream/90 backdrop-blur px-1.5 py-1 shadow-soft">
      {(["en", "ta"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-3 py-1 rounded-full text-xs font-serif tracking-widest uppercase transition-all ${
            lang === l
              ? "bg-gradient-to-r from-maroon to-vermilion text-cream shadow"
              : "text-maroon hover:text-gold-deep"
          }`}
        >
          {l === "en" ? "EN" : "தமிழ்"}
        </button>
      ))}
    </div>
  );
}
