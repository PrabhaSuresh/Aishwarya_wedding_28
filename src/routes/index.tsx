import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/wedding/Hero";
import InvitationMessage from "@/components/wedding/InvitationMessage";
import EventDetails from "@/components/wedding/EventDetails";
import Countdown from "@/components/wedding/Countdown";
import Blessings from "@/components/wedding/Blessings";
import Petals from "@/components/wedding/Petals";
import dividerImg from "@/assets/divider.png";

export const Route = createFileRoute("/")({
  component: WeddingInvitation,
  head: () => ({
    meta: [
      { title: "Anandpriyan & Aishwarya · Wedding Reception · 28 May 2026" },
      {
        name: "description",
        content:
          "With blessings of our families, we invite you to the wedding reception of Anandpriyan & Aishwarya on 28 May 2026 at Tiruvannamalai.",
      },
      { property: "og:title", content: "Anandpriyan & Aishwarya · Wedding Reception" },
      {
        property: "og:description",
        content: "Join us in celebrating our union — 28 May 2026, Tiruvannamalai.",
      },
    ],
  }),
});

function SectionDivider() {
  return (
    <div className="flex justify-center my-4 opacity-60">
      <img
        src={dividerImg}
        alt=""
        aria-hidden
        loading="lazy"
        width={320}
        height={120}
        className="h-20 w-auto object-contain"
      />
    </div>
  );
}

function WeddingInvitation() {
  return (
    <main className="bg-cream min-h-screen relative overflow-x-hidden">
      <Petals />

      <Hero />

      <div className="relative z-10 max-w-5xl mx-auto px-4 space-y-24 md:space-y-32 py-20">
        <InvitationMessage />
        <SectionDivider />
        <EventDetails />
        <SectionDivider />
        <Countdown targetDate="2026-05-28T18:00:00" />
        <SectionDivider />
        <Blessings />
      </div>

      <footer className="relative py-16 text-center border-t border-gold/20 bg-gradient-to-b from-transparent to-ivory">
        <p className="font-cursive text-4xl md:text-5xl gradient-festive-text mb-4">
          With Love & Blessings
        </p>
        <p className="font-display text-xl text-maroon/80 italic px-4 max-w-xl mx-auto">
          "Two souls with but a single thought, two hearts that beat as one."
        </p>
        <div className="mt-8 inline-block px-6 py-2 border border-gold/40 rounded-full">
          <span className="text-gold-deep font-serif tracking-[0.3em] font-semibold text-sm">
            PRABHAHARAN&nbsp;S
          </span>
        </div>
        <p className="mt-6 text-xs text-foreground/50 uppercase tracking-[0.3em]">
          Crafted with love · 2026
        </p>
      </footer>
    </main>
  );
}
