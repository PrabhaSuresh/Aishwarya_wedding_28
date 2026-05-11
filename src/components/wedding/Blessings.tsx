import { motion } from "framer-motion";
import OrnateDivider from "./OrnateDivider";

const verses = [
  {
    sanskrit: "धर्मेच अर्थेच कामेच मोक्षेच नातिचरामि",
    meaning: "In duty, prosperity, love, and liberation — I shall walk with you, never astray.",
  },
  {
    sanskrit: "सहनाववतु सह नौ भुनक्तु",
    meaning: "May we be protected together, may we be nourished together.",
  },
];

export default function Blessings() {
  return (
    <section className="text-center max-w-3xl mx-auto px-4">
      <span className="font-cursive text-5xl md:text-6xl gradient-gold-text block">
        Sacred Vows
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
            <p className="font-serif italic text-foreground/70 text-sm md:text-base">
              — {v.meaning}
            </p>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}
