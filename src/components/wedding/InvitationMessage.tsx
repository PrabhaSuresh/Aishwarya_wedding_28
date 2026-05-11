import { motion } from "framer-motion";
import OrnateDivider from "./OrnateDivider";

export default function InvitationMessage() {
  return (
    <motion.section
      id="invitation-msg"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9 }}
      className="text-center max-w-3xl mx-auto px-4"
    >
      <span className="font-cursive text-5xl md:text-6xl gradient-gold-text block mb-2">
        Our Story
      </span>
      <p className="font-tamil text-maroon/70 text-sm tracking-wide">॥ श्रीमते रामानुजाय नमः ॥</p>

      <OrnateDivider icon="lotus" />

      <h2 className="font-display text-3xl md:text-4xl text-maroon mb-8 leading-snug text-balance">
        With joyful hearts and the blessings of the divine,
        <br className="hidden md:block" /> we invite you to share in our celebration.
      </h2>

      <p className="font-serif text-foreground/75 text-lg leading-loose mb-12 text-pretty">
        We have found in each other a best friend, a partner in every prayer, and a soulmate for life.
        As we begin this sacred journey together, your presence and blessings would mean the world to us.
        Join us for an evening of laughter, lamps, and lifelong memories.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          { label: "Groom's Parents", names: "K. Kumar & K. Latha" },
          { label: "Bride's Parents", names: "P. Suresh Kumar (Late) & S. Kalpana" },
        ].map((p) => (
          <div
            key={p.label}
            className="relative paper-texture rounded-2xl p-8 border border-gold/30 shadow-soft"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-gold to-gold-deep rounded-full">
              <span className="text-cream text-[10px] font-serif tracking-[0.25em] uppercase">
                {p.label}
              </span>
            </div>
            <p className="font-display text-xl md:text-2xl text-maroon mt-2 leading-relaxed">
              {p.names}
            </p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
