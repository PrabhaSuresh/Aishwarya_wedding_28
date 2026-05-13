import { motion } from "framer-motion";
import heroBg from "@/assets/temple-bg.jpg";
import annamalaiyar from "@/assets/annamalaiyar.png";
import { useLang } from "./LanguageContext";

export default function Hero() {
  const { t, lang } = useLang();
  const scrollToInvite = () => {
    document.getElementById("invitation-msg")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-cream/70 via-cream/55 to-cream/95" aria-hidden />

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4 }}
        className="pointer-events-none absolute inset-6 md:inset-10 border border-gold/40 rounded-3xl"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-6 md:inset-10 temple-corner" aria-hidden />

      {/* Annamalaiyar (Lord Shiva of Tiruvannamalai) at top */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="absolute top-8 md:top-10 left-1/2 -translate-x-1/2 flex items-center justify-center z-10"
        aria-hidden
      >
        <img
          src={annamalaiyar}
          alt=""
          loading="eager"
          className="h-28 md:h-40 w-auto opacity-95 drop-shadow-[0_6px_18px_rgba(120,40,20,0.35)]"
        />
      </motion.div>

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl w-full pt-36 md:pt-48">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className={`text-maroon text-sm sm:text-base md:text-lg mb-1 break-words leading-snug ${lang === "ta" ? "font-tamil" : "font-serif italic"}`}
        >
          {t("invocation")}
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className={`text-gold-deep text-xs sm:text-sm md:text-base mb-5 break-words ${lang === "ta" ? "font-tamil" : "font-serif italic"}`}
        >
          {t("invocationSub")}
        </motion.p>

        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className={`block text-gold-deep tracking-[0.3em] sm:tracking-[0.4em] uppercase text-[10px] sm:text-xs md:text-sm font-semibold mb-6 break-words ${lang === "ta" ? "font-tamil normal-case" : ""}`}
        >
          {t("receptionTag")}
        </motion.span>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
          className={`text-maroon/80 text-sm sm:text-base md:text-lg max-w-md mx-auto mb-8 break-words leading-relaxed ${lang === "ta" ? "font-tamil" : "font-serif italic"}`}
        >
          {t("heroIntro")}
        </motion.p>

        <div className="flex flex-col items-center gap-1 md:gap-2 mb-10 w-full">
          <motion.h1
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className={`gradient-festive-text leading-[1.25] pb-2 break-words max-w-full ${
              lang === "ta"
                ? "font-tamil text-3xl sm:text-5xl md:text-7xl font-bold"
                : "font-cursive text-5xl sm:text-7xl md:text-9xl"
            }`}
          >
            {t("groomName")}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: "spring" }}
            className="flex items-center gap-3 my-2"
          >
            <span className="h-px w-10 bg-gold" />
            <span className="font-serif italic text-2xl md:text-3xl text-gold-deep">&</span>
            <span className="h-px w-10 bg-gold" />
          </motion.div>

          <motion.h1
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className={`gradient-festive-text leading-[1.25] pb-2 break-words max-w-full ${
              lang === "ta"
                ? "font-tamil text-3xl sm:text-5xl md:text-7xl font-bold"
                : "font-cursive text-5xl sm:text-7xl md:text-9xl"
            }`}
          >
            {t("brideName")}
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="flex flex-col items-center gap-2 text-center">
            <p className={`text-maroon text-sm md:text-base tracking-[0.2em] uppercase ${lang === "ta" ? "font-tamil font-semibold tracking-[0.15em]" : "font-serif"}`}>
              {t("heroDateLine")}
            </p>
            <p className={`text-maroon text-sm md:text-base tracking-[0.2em] uppercase ${lang === "ta" ? "font-tamil font-semibold tracking-[0.15em]" : "font-serif"}`}>
              {t("heroVenueLine")}
            </p>
          </div>
          <button
            onClick={scrollToInvite}
            className={`px-10 py-3.5 border border-gold text-gold-deep tracking-widest text-xs md:text-sm uppercase rounded-full hover:bg-gradient-to-r hover:from-maroon hover:to-vermilion hover:text-cream hover:border-maroon transition-all duration-500 shadow-soft ${lang === "ta" ? "font-tamil" : "font-serif"}`}
          >
            {t("openInvitation")}
          </button>
        </motion.div>
      </div>
    </header>
  );
}
