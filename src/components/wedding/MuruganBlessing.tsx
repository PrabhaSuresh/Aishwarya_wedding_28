import { motion } from "framer-motion";
import peacockVel from "@/assets/peacock-vel.png";
import vel from "@/assets/vel.png";
import OrnateDivider from "./OrnateDivider";
import { useLang } from "./LanguageContext";

export default function MuruganBlessing() {
  const { t } = useLang();
  return (
    <section className="text-center max-w-3xl mx-auto px-4">
      <span className="font-cursive text-5xl md:text-6xl gradient-gold-text block leading-[1.4] pb-2">
        {t("muruganBlessing")}
      </span>
      <OrnateDivider icon="om" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        className="relative paper-texture rounded-3xl p-8 md:p-12 border border-gold/40 shadow-gold"
      >
        <img
          src={peacockVel}
          alt="Peacock with Vel - Lord Murugan"
          loading="lazy"
          width={768}
          height={768}
          className="mx-auto w-44 md:w-56 h-auto mb-6 animate-shimmer"
        />

        <div className="flex items-center justify-center gap-4 mb-6">
          <img src={vel} alt="" aria-hidden loading="lazy" className="h-14 w-auto -scale-x-100 opacity-90" />
          <p className="font-cursive text-3xl md:text-4xl gradient-festive-text leading-[1.4] pb-1">
            {t("velMantra")}
          </p>
          <img src={vel} alt="" aria-hidden loading="lazy" className="h-14 w-auto opacity-90" />
        </div>

        <p className="font-serif italic text-foreground/75 text-base md:text-lg leading-relaxed max-w-xl mx-auto">
          {t("muruganDesc")}
        </p>
      </motion.div>
    </section>
  );
}
