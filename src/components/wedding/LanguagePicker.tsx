import { motion, AnimatePresence } from "framer-motion";
import { useLang, dict } from "./LanguageContext";
import vel from "@/assets/vel.png";

export default function LanguagePicker() {
  const { hasChosen, choose, lang } = useLang();

  return (
    <AnimatePresence>
      {!hasChosen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-gradient-to-br from-maroon/95 via-maroon/90 to-vermilion/95 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", duration: 0.7 }}
            className="relative paper-texture rounded-3xl border-2 border-gold/60 shadow-gold p-8 sm:p-10 max-w-md w-full text-center"
          >
            <div className="pointer-events-none absolute inset-3 border border-gold/40 rounded-2xl" aria-hidden />

            <div className="flex items-center justify-center gap-3 mb-4">
              <img src={vel} alt="" aria-hidden className="h-10 w-auto -scale-x-100 opacity-90" />
              <span className="font-cursive text-4xl gradient-festive-text leading-[1.3] pb-1">ॐ</span>
              <img src={vel} alt="" aria-hidden className="h-10 w-auto opacity-90" />
            </div>

            <p className="font-serif italic text-gold-deep text-sm mb-2 break-words">
              {dict.invocation[lang]}
            </p>

            <h2 className="font-cursive text-4xl sm:text-5xl gradient-gold-text leading-[1.3] pb-2 mb-2">
              {dict.chooseLanguage.en}
            </h2>
            <p className="font-tamil text-xl sm:text-2xl text-maroon mb-3">
              {dict.chooseLanguage.ta}
            </p>

            <p className="text-sm text-foreground/70 font-serif italic mb-7 max-w-xs mx-auto">
              {dict.chooseLanguageSub.en}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => choose("en")}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-maroon to-vermilion text-cream font-serif tracking-widest text-sm uppercase shadow-soft hover:scale-105 transition-transform"
              >
                English
              </button>
              <button
                onClick={() => choose("ta")}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-deep to-gold text-maroon font-tamil text-lg font-bold shadow-soft hover:scale-105 transition-transform"
              >
                தமிழ்
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
