import { motion } from "framer-motion";
import OrnateDivider from "./OrnateDivider";
import { useLang } from "./LanguageContext";

export default function Blessings() {
  const { t, lang } = useLang();
  const tamil = lang === "ta";

  return (
    <section className="text-center max-w-2xl mx-auto px-4">
      <span className={`block leading-[1.4] pb-2 break-words ${tamil ? "font-tamil-display gradient-gold-text text-3xl sm:text-4xl md:text-5xl" : "font-cursive gradient-gold-text text-4xl sm:text-5xl md:text-6xl"}`}>
        {t("sacredVows")}
      </span>
      <OrnateDivider icon="om" />
      <motion.blockquote
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="paper-texture rounded-2xl p-6 sm:p-8 md:p-10 border border-gold/30 shadow-soft"
      >
        <p className={`text-lg sm:text-xl md:text-2xl text-maroon leading-relaxed mb-4 whitespace-pre-line break-words ${tamil ? "font-tamil-heading" : "font-tamil"}`}>
          {t("vow1Sanskrit")}
        </p>
        <p className={`text-foreground/70 text-sm md:text-base whitespace-pre-line break-words ${tamil ? "font-tamil" : "font-serif italic"}`}>
          {t("vow1Meaning")}
        </p>
      </motion.blockquote>
    </section>
  );
}
