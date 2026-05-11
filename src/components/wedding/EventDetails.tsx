import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, ExternalLink } from "lucide-react";
import OrnateDivider from "./OrnateDivider";

const details = [
  {
    icon: Calendar,
    title: "Date",
    content: "Thursday, 28 May 2026",
    sub: "Vaikasi · Auspicious Muhurtham",
  },
  {
    icon: Clock,
    title: "Time",
    content: "Reception: 6:00 PM",
    sub: "Onwards · Dinner to follow",
  },
  {
    icon: MapPin,
    title: "Venue",
    content: "Kasturi Subramaniyam Mahal A/C",
    sub: "44/3, Mariyamman Kovil 10th St,\nTiruvannamalai, Tamil Nadu 606601",
    link: "https://www.google.com/maps/place/Kasturi+Subramanian+Mahal+A%2FC/@12.2157415,79.0659135,17z",
  },
];

export default function EventDetails() {
  return (
    <section id="details" className="relative">
      <div className="text-center mb-12">
        <span className="font-cursive text-5xl md:text-6xl gradient-gold-text block">
          Save the Date
        </span>
        <OrnateDivider icon="diamond" />
        <h2 className="font-display text-3xl md:text-4xl text-maroon">Event Information</h2>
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
            {/* Top temple arch decoration */}
            <div className="absolute -top-px left-1/2 -translate-x-1/2 w-24 h-3 bg-gradient-to-r from-transparent via-gold to-transparent rounded-b-full" />

            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cream to-ivory border-2 border-gold/40 flex items-center justify-center mb-5 shadow-gold group-hover:scale-110 transition-transform duration-500">
              <item.icon className="text-gold-deep" size={26} strokeWidth={1.5} />
            </div>

            <h3 className="font-serif text-gold-deep uppercase tracking-[0.25em] text-xs font-bold mb-3">
              {item.title}
            </h3>
            <p className="font-display text-xl md:text-2xl text-maroon font-medium leading-snug">
              {item.content}
            </p>
            {item.sub && (
              <div className="mt-4 pt-4 border-t border-gold/20 w-full">
                <p className="text-sm text-foreground/70 font-serif italic leading-relaxed whitespace-pre-line">
                  {item.sub}
                </p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-gold-deep hover:text-maroon transition-colors"
                  >
                    Open in Maps <ExternalLink size={12} />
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
