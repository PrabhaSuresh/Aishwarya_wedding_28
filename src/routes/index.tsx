import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/wedding/Hero";
import InvitationMessage from "@/components/wedding/InvitationMessage";
import EventDetails from "@/components/wedding/EventDetails";
import Countdown from "@/components/wedding/Countdown";
import Blessings from "@/components/wedding/Blessings";
import MuruganBlessing from "@/components/wedding/MuruganBlessing";
import Petals from "@/components/wedding/Petals";
import LanguageToggle from "@/components/wedding/LanguageToggle";
import LanguagePicker from "@/components/wedding/LanguagePicker";
import { LanguageProvider, useLang } from "@/components/wedding/LanguageContext";
import { Linkedin } from "lucide-react";
import dividerImg from "@/assets/divider.png";

export const Route = createFileRoute("/")({
  component: WeddingInvitation,
  head: () => ({
    meta: [
      { title: "Anandpriyan & Aishwarya · Wedding Reception · 28 May 2026" },
      {
        name: "description",
        content:
          "With blessings of our families and Lord Murugan, we invite you to the wedding reception of Anandpriyan & Aishwarya on 28 May 2026 at Tiruvannamalai.",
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

function Footer() {
  const { t, lang } = useLang();
  return (
    <footer className="relative py-16 text-center border-t border-gold/20 bg-gradient-to-b from-transparent to-ivory">
      <p className="font-cursive text-4xl md:text-6xl gradient-festive-text mb-4 leading-[1.5] pb-3 px-4">
        {t("withLove")}
      </p>
      <p className={`text-xl text-maroon/80 italic px-4 max-w-xl mx-auto ${lang === "ta" ? "font-tamil not-italic" : "font-display"}`}>
        {t("footerQuote")}
      </p>
      <div className="mt-8 inline-block px-6 py-2 border border-gold/40 rounded-full">
        <span className="text-gold-deep font-serif tracking-[0.3em] font-semibold text-sm">
          PRABHAHARAN&nbsp;S
        </span>
      </div>
      <p className={`mt-6 text-xs text-foreground/50 uppercase tracking-[0.3em] ${lang === "ta" ? "font-tamil normal-case tracking-widest" : ""}`}>
        {t("craftedWith")}
      </p>
      <a
        href="https://www.linkedin.com/in/prabha-suresh-47b6b2293/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="mt-4 inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold/50 bg-gradient-to-br from-cream to-ivory text-gold-deep hover:text-cream hover:bg-gradient-to-br hover:from-maroon hover:to-vermilion hover:border-maroon shadow-soft transition-all duration-500"
      >
        <Linkedin size={18} strokeWidth={1.75} />
      </a>
    </footer>
  );
}

function WeddingInvitation() {
  return (
    <LanguageProvider>
      <main className="bg-cream min-h-screen relative overflow-x-hidden">
        <LanguagePicker />
        <LanguageToggle />
        <Petals />
        <Hero />

        <div className="relative z-10 max-w-5xl mx-auto px-4 space-y-24 md:space-y-32 py-20">
          <InvitationMessage />
          <SectionDivider />
          <MuruganBlessing />
          <SectionDivider />
          <EventDetails />
          <SectionDivider />
          <Countdown targetDate="2026-05-28T18:00:00" />
          <SectionDivider />
          <Blessings />
        </div>

        <Footer />
      </main>
    </LanguageProvider>
  );
}
