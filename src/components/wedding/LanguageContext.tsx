import { createContext, useContext, useState, ReactNode } from "react";

export type Lang = "en" | "ta";

type Dict = Record<string, { en: string; ta: string }>;

export const dict: Dict = {
  // Hero
  invocation: {
    en: "Arulmigu Sri Pannaiyamman Thunai",
    ta: "அருள்மிகு ஸ்ரீ பச்சையப்பன் துணை",
  },
  invocationSub: {
    en: "With the divine grace of Lord Shiva & Lord Murugan",
    ta: "சிவபெருமான் மற்றும் முருகப் பெருமானின் திருவருளுடன்",
  },
  receptionTag: {
    en: "Wedding Reception · 2026",
    ta: "திருமண வரவேற்பு · 2026",
  },
  heroIntro: {
    en: "With the blessings of our parents, elders, and Lord Murugan of Tiruvannamalai, we joyfully invite you to celebrate the beginning of our forever.",
    ta: "எங்கள் பெற்றோர், பெரியோர் மற்றும் திருவண்ணாமலை முருகப் பெருமானின் ஆசீர்வாதத்துடன், எங்கள் வாழ்வின் புதிய பயணத்தைக் கொண்டாட உங்களை அன்புடன் அழைக்கிறோம்.",
  },
  groomName: { en: "Anandpriyan", ta: "ஆனந்தப்ரியன்" },
  brideName: { en: "Aishwarya", ta: "ஐஸ்வர்யா" },
  heroDateLine: {
    en: "28 · May · 2026 · Tiruvannamalai",
    ta: "28 · மே · 2026 · திருவண்ணாமலை",
  },
  openInvitation: { en: "Open Invitation", ta: "அழைப்பிதழ் திற" },

  // Invitation
  ourStory: { en: "Our Story", ta: "எங்கள் கதை" },
  prayer: {
    en: "॥ Vel Vel Muruga ॥",
    ta: "॥ வேல் வேல் முருகா ॥",
  },
  inviteHeading: {
    en: "With joyful hearts and the blessings of the divine, we invite you to share in our celebration.",
    ta: "மகிழ்ச்சியான இதயங்களுடனும், இறைவனின் அருளுடனும், எங்கள் கொண்டாட்டத்தில் பங்கேற்க உங்களை வரவேற்கிறோம்.",
  },
  inviteBody: {
    en: "We have found in each other a best friend, a partner in every prayer, and a soulmate for life. As we begin this sacred journey together, your presence and blessings would mean the world to us. Join us for an evening of laughter, lamps, and lifelong memories.",
    ta: "நாங்கள் ஒருவரில் ஒருவர் சிறந்த நண்பனையும், ஒவ்வொரு பிரார்த்தனையிலும் துணையையும், வாழ்நாள் இணையையும் கண்டோம். இந்த புனித பயணத்தைத் தொடங்கும் இந்த தருணத்தில், உங்கள் வருகையும் ஆசீர்வாதமும் எங்களுக்கு உலகமாகும். சிரிப்பு, விளக்குகள், என்றென்றும் நினைவில் நிற்கும் தருணங்களுடன் கூடிய ஒரு மாலையில் எங்களுடன் சேருங்கள்.",
  },
  groomParents: { en: "Groom's Parents", ta: "மணமகன் பெற்றோர்" },
  brideParents: { en: "Bride's Parents", ta: "மணமகள் பெற்றோர்" },
  groomParentsNames: { en: "K. Kumar & K. Latha", ta: "திரு. கு. குமார் & திருமதி. கு. லதா" },
  brideParentsNames: {
    en: "P. Suresh Kumar (Late) & S. Kalpana",
    ta: "திரு. பெ. சுரேஷ் குமார் (மறைந்த) & திருமதி. சு. கல்பனா",
  },

  // Event
  saveDate: { en: "Save the Date", ta: "நாளை குறித்துக் கொள்ளுங்கள்" },
  eventInfo: { en: "Event Information", ta: "நிகழ்வு விவரங்கள்" },
  date: { en: "Date", ta: "தேதி" },
  time: { en: "Time", ta: "நேரம்" },
  venue: { en: "Venue", ta: "இடம்" },
  dateValue: { en: "Thursday, 28 May 2026", ta: "வியாழக்கிழமை, 28 மே 2026" },
  dateSub: { en: "Vaikasi · Auspicious Muhurtham", ta: "வைகாசி · நல்ல முகூர்த்தம்" },
  timeValue: { en: "Reception: 6:00 PM", ta: "வரவேற்பு: மாலை 6:00 மணி" },
  timeSub: { en: "Onwards · Dinner to follow", ta: "முதல் · இரவு விருந்து தொடரும்" },
  venueValue: { en: "Kasturi Subramaniyam Mahal A/C", ta: "கஸ்தூரி சுப்ரமணியம் மஹால் A/C" },
  venueSub: {
    en: "44/3, Mariyamman Kovil 10th St,\nTiruvannamalai, Tamil Nadu 606601",
    ta: "44/3, மாரியம்மன் கோவில் 10வது தெரு,\nதிருவண்ணாமலை, தமிழ்நாடு 606601",
  },
  openMaps: { en: "Open in Maps", ta: "வரைபடத்தில் திற" },

  // Countdown
  countingMoments: { en: "Counting Moments", ta: "தருணங்களை எண்ணி" },
  bigDayAwaits: { en: "The Big Day Awaits", ta: "பெருநாள் காத்திருக்கிறது" },
  days: { en: "Days", ta: "நாட்கள்" },
  hours: { en: "Hours", ta: "மணி" },
  minutes: { en: "Minutes", ta: "நிமிடம்" },
  seconds: { en: "Seconds", ta: "விநாடி" },

  // Blessings
  sacredVows: { en: "Sacred Vows", ta: "புனித வாக்குறுதிகள்" },
  vow1Sanskrit: {
    en: "धर्मेच अर्थेच कामेच मोक्षेच नातिचरामि",
    ta: "தர்மத்திலும், அர்த்தத்திலும், காமத்திலும், மோட்சத்திலும் உன்னை விட்டு வழுவேன்",
  },
  vow1Meaning: {
    en: "In duty, prosperity, love, and liberation — I shall walk with you, never astray.",
    ta: "கடமை, செல்வம், அன்பு, விடுதலை — அனைத்திலும் உன்னோடு நடப்பேன், ஒருபோதும் விலக மாட்டேன்.",
  },
  vow2Sanskrit: {
    en: "सहनाववतु सह नौ भुनक्तु",
    ta: "ஒன்றாக காக்கப்படுவோம், ஒன்றாக ஊட்டப்படுவோம்",
  },
  vow2Meaning: {
    en: "May we be protected together, may we be nourished together.",
    ta: "நாம் ஒன்றாக காக்கப்படுவோம், ஒன்றாக போஷிக்கப்படுவோம்.",
  },

  // Footer
  withLove: { en: "With Love & Blessings", ta: "அன்போடும் ஆசிகளுடனும்" },
  footerQuote: {
    en: '"Two souls with but a single thought, two hearts that beat as one."',
    ta: '"ஒரே எண்ணம் கொண்ட இரு ஆன்மாக்கள், ஒரே துடிப்பில் துடிக்கும் இரு இதயங்கள்."',
  },
  craftedWith: { en: "Crafted with love · 2026", ta: "அன்போடு வடிவமைக்கப்பட்டது · 2026" },

  // Murugan section
  muruganBlessing: { en: "Blessings of Lord Murugan", ta: "முருகப் பெருமான் அருள்" },
  velMantra: {
    en: "Vetri Vel · Veera Vel · Vel Muruga",
    ta: "வெற்றி வேல் · வீர வேல் · வேல் முருகா",
  },
  muruganDesc: {
    en: "May the divine Vel of Lord Murugan, the guardian deity of Tamil Nadu, bless this union with valour, wisdom, and eternal love.",
    ta: "தமிழ்நாட்டின் காவல் தெய்வமான முருகப் பெருமானின் திருவேல், இந்த இணைப்பை வீரம், ஞானம், என்றென்றும் நிலைக்கும் அன்புடன் ஆசீர்வதிக்கட்டும்.",
  },
};

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: keyof typeof dict) => string }>({
  lang: "en",
  setLang: () => {},
  t: (k) => dict[k]?.en ?? String(k),
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const t = (k: keyof typeof dict) => dict[k]?.[lang] ?? String(k);
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
