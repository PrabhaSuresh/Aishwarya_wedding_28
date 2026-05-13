import { motion } from "framer-motion";
import sivanMurugan from "@/assets/sivan-murugan.png";
import vel from "@/assets/vel.png";
import OrnateDivider from "./OrnateDivider";
import { useLang } from "./LanguageContext";

export default function MuruganBlessing() {
  const { t, lang } = useLang();
  const tamil = lang === "ta";
  return (
    <section className="text-center max-w-3xl mx-auto px-4">
      <span className={`block leading-[1.4] pb-2 break-words gradient-gold-text ${tamil ? "font-tamil-display text-3xl sm:text-4xl md:text-5xl" : "font-cursive text-4xl sm:text-5xl md:text-6xl"}`}>
        {t("muruganBlessing")}
      </span>
      <OrnateDivider icon="om" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="relative paper-texture rounded-3xl p-6 sm:p-8 md:p-12 border border-gold/40 shadow-gold"
      >
        <img
          src={sivanMurugan}
          alt="Lord Shiva and Lord Murugan blessing"
          loading="lazy"
          width={1024}
          height={1024}
          className="mx-auto w-56 sm:w-64 md:w-80 h-auto mb-6 animate-shimmer drop-shadow-lg"
        />

        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-6 flex-wrap">
          <img src={vel} alt="" aria-hidden loading="lazy" className="h-10 sm:h-14 w-auto -scale-x-100 opacity-90" />
          <p className={`gradient-festive-text leading-[1.4] pb-1 text-center break-words ${tamil ? "font-tamil text-2xl sm:text-3xl md:text-4xl font-bold" : "font-cursive text-2xl sm:text-3xl md:text-4xl"}`}>
            {t("velMantra")}
          </p>
          <img src={vel} alt="" aria-hidden loading="lazy" className="h-10 sm:h-14 w-auto opacity-90" />
        </div>

        <p className={`text-foreground/75 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto break-words ${tamil ? "font-tamil" : "font-serif italic"}`}>
          {t("muruganDesc")}
        </p>
      </motion.div>
    </section>
  );
}
