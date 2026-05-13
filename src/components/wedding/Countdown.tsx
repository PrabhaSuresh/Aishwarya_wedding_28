import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import OrnateDivider from "./OrnateDivider";
import { useLang } from "./LanguageContext";

export default function Countdown({ targetDate }: { targetDate: string }) {
  const { t, lang } = useLang();
  const tamil = lang === "ta";
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff > 0) {
        setTime({
          days: Math.floor(diff / 86400000),
          hours: Math.floor((diff / 3600000) % 24),
          minutes: Math.floor((diff / 60000) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const units = [
    { label: t("days"), value: time.days },
    { label: t("hours"), value: time.hours },
    { label: t("minutes"), value: time.minutes },
    { label: t("seconds"), value: time.seconds },
  ];

  return (
    <section className="text-center py-12 px-4">
      <span className={`gradient-gold-text block leading-[1.5] pb-2 break-words ${tamil ? "font-tamil-display text-3xl sm:text-4xl md:text-5xl" : "font-cursive text-4xl sm:text-5xl md:text-6xl"}`}>
        {t("countingMoments")}
      </span>
      <OrnateDivider icon="om" />
      <h2 className={`text-2xl md:text-3xl text-maroon uppercase tracking-[0.3em] mb-12 ${tamil ? "font-tamil-display normal-case tracking-normal" : "font-display"}`}>
        {t("bigDayAwaits")}
      </h2>

      <div className="flex justify-center gap-3 md:gap-6 flex-wrap">
        {units.map((u, idx) => (
          <motion.div
            key={u.label}
            initial={{ scale: 0.85, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, type: "spring" }}
            className="flex flex-col items-center"
          >
            <div className="relative w-20 h-24 md:w-28 md:h-32 rounded-2xl paper-texture border border-gold/40 shadow-gold flex items-center justify-center overflow-hidden">
              <div className="absolute inset-x-3 top-2 h-px bg-gold/40" />
              <div className="absolute inset-x-3 bottom-2 h-px bg-gold/40" />
              <span className="font-display text-3xl md:text-5xl text-maroon font-semibold tabular-nums">
                {String(u.value).padStart(2, "0")}
              </span>
            </div>
            <span className={`mt-3 text-[10px] md:text-xs text-gold-deep uppercase tracking-[0.3em] font-bold ${tamil ? "font-tamil normal-case tracking-widest" : "font-serif"}`}>
              {u.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
