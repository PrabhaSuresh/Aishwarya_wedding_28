import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, ExternalLink } from "lucide-react";
import OrnateDivider from "./OrnateDivider";
import { useLang } from "./LanguageContext";

export default function EventDetails() {
  const { t, lang } = useLang();
  const tamil = lang === "ta";

  const details = [
    { icon: Calendar, title: t("date"), content: t("dateValue"), sub: t("dateSub") },
    { icon: Clock, title: t("time"), content: t("timeValue"), sub: t("timeSub") },
    {
      icon: MapPin,
      title: t("venue"),
      content: t("venueValue"),
      sub: t("venueSub"),
      link: "https://www.google.com/maps/place/Kasturi+Subramanian+Mahal+A%2FC,+1801,+Manalurpet+Rd,+Ganesapuram,+Tiruvannamalai,+Tamil+Nadu+606601/data=!4m2!3m1!1s0x3bacbfddc31bec53:0xa8b44f77e361522c",
    },
  ];

  return (
    <section id="details" className="relative">
      <div className="text-center mb-12">
        <span className="font-cursive text-5xl md:text-6xl gradient-gold-text block leading-[1.4] pb-2">
          {t("saveDate")}
        </span>
        <OrnateDivider icon="diamond" />
        <h2 className={`text-3xl md:text-4xl text-maroon ${tamil ? "font-tamil-display" : "font-display"}`}>{t("eventInfo")}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {details.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15, duration: 0.7 }}
            whileHover={{ y: -8 }}
            className="group relative paper-texture rounded-3xl p-8 border border-gold/30 shadow-soft text-center flex flex-col items-center"
          >
            <div className="absolute -top-px left-1/2 -translate-x-1/2 w-24 h-3 bg-gradient-to-r from-transparent via-gold to-transparent rounded-b-full" />

            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cream to-ivory border-2 border-gold/40 flex items-center justify-center mb-5 shadow-gold group-hover:scale-110 transition-transform duration-500">
              <item.icon className="text-gold-deep" size={26} strokeWidth={1.5} />
            </div>

            <h3 className={`text-gold-deep uppercase tracking-[0.25em] text-xs font-bold mb-3 ${tamil ? "font-tamil" : "font-serif"}`}>
              {item.title}
            </h3>
            <p className={`text-xl md:text-2xl text-maroon font-medium leading-snug ${tamil ? "font-tamil-heading" : "font-display"}`}>
              {item.content}
            </p>
            {item.sub && (
              <div className="mt-4 pt-4 border-t border-gold/20 w-full">
                <p className={`text-sm text-foreground/70 italic leading-relaxed whitespace-pre-line ${tamil ? "font-tamil not-italic" : "font-serif"}`}>
                  {item.sub}
                </p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-gold-deep hover:text-maroon transition-colors ${tamil ? "font-tamil" : ""}`}
                  >
                    {t("openMaps")} <ExternalLink size={12} />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
