import { motion } from "framer-motion";
import OrnateDivider from "./OrnateDivider";
import { useLang } from "./LanguageContext";

export default function Blessings() {
  const { t, lang } = useLang();
  const tamil = lang === "ta";
  const verses = [
    { sanskrit: t("vow1Sanskrit"), meaning: t("vow1Meaning") },
    { sanskrit: t("vow2Sanskrit"), meaning: t("vow2Meaning") },
  ];

  return (
    <section className="text-center max-w-3xl mx-auto px-4">
      <span className="font-cursive text-5xl md:text-6xl gradient-gold-text block leading-[1.4] pb-2">
        {t("sacredVows")}
      </span>
      <OrnateDivider icon="om" />
      <div className="grid md:grid-cols-2 gap-6">
        {verses.map((v, i) => (
          <motion.blockquote
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="paper-texture rounded-2xl p-8 border border-gold/30 shadow-soft"
          >
            <p className="font-tamil text-xl md:text-2xl text-maroon leading-relaxed mb-3">
              {v.sanskrit}
            </p>
            <p className={`text-foreground/70 text-sm md:text-base ${tamil ? "font-tamil" : "font-serif italic"}`}>
              — {v.meaning}
            </p>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}
