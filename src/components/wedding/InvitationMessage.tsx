import { motion } from "framer-motion";
import OrnateDivider from "./OrnateDivider";
import { useLang } from "./LanguageContext";

export default function InvitationMessage() {
  const { t, lang } = useLang();
  const tamil = lang === "ta";
  return (
    <motion.section
      id="invitation-msg"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9 }}
      className="text-center max-w-3xl mx-auto px-4"
    >
      <span className={`block leading-[1.4] pb-2 mb-2 ${tamil ? "font-tamil-display gradient-gold-text text-4xl md:text-5xl" : "font-cursive gradient-gold-text text-5xl md:text-6xl"}`}>
        {t("ourStory")}
      </span>
      <p className={`text-maroon/70 text-sm tracking-wide ${tamil ? "font-tamil" : "font-tamil"}`}>{t("prayer")}</p>

      <OrnateDivider icon="lotus" />

      <h2 className={`text-2xl md:text-3xl text-maroon mb-8 leading-snug text-balance ${tamil ? "font-tamil-display" : "font-display"}`}>
        {t("inviteHeading")}
      </h2>

      <p className={`text-foreground/75 text-lg leading-loose mb-12 text-pretty ${tamil ? "font-tamil" : "font-serif"}`}>
        {t("inviteBody")}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          { label: t("groomParents"), names: t("groomParentsNames") },
          { label: t("brideParents"), names: t("brideParentsNames") },
        ].map((p) => (
          <div
            key={p.label}
            className="relative paper-texture rounded-2xl p-8 border border-gold/30 shadow-soft"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-gold to-gold-deep rounded-full">
              <span className={`text-cream text-[10px] tracking-[0.25em] uppercase ${tamil ? "font-tamil" : "font-serif"}`}>
                {p.label}
              </span>
            </div>
            <p className={`text-xl md:text-2xl text-maroon mt-2 leading-relaxed ${tamil ? "font-tamil-heading" : "font-display"}`}>
              {p.names}
            </p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
