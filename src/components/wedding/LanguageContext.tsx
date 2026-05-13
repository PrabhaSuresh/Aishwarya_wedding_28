import { createContext, useContext, useEffect, useState, ReactNode } from "react";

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
    en: "With the blessings of our parents, elders, and Lord Sivan of Tiruvannamalai, we joyfully invite you to celebrate the beginning of our forever.",
    ta: "எங்கள் பெற்றோர், பெரியோர் மற்றும் திருவண்ணாமலை அண்ணாமலையாரின் ஆசீர்வாதத்துடன், எங்கள் வாழ்வின் புதிய பயணத்தைக் கொண்டாட உங்களை அன்புடன் அழைக்கிறோம்.",
  },
  groomName: { en: "Anandpriyan", ta: "ஆனந்தப்ரியன்" },
  brideName: { en: "Aishwarya", ta: "ஐஸ்வர்யா" },
  heroDateLine: {
    en: "28 · May · 2026",
    ta: "28 · மே · 2026",
  },
  heroVenueLine: {
    en: "Tiruvannamalai",
    ta: "திருவண்ணாமலை",
  },
  openInvitation: { en: "Open Invitation", ta: "அழைப்பிதழ் திற" },

  // Invitation
  ourStory: { en: "Our Story", ta: "எங்கள் கதை" },
  prayer: {
    en: "॥ Vetri Vel Muruga ॥",
    ta: "॥ வெற்றிவேல் முருகா ॥",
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
  groomParentsNames: { en: "K. Kumar & K. Latha", ta: "திரு. கி. குமார் & திருமதி. கி. லதா" },
  brideParentsNames: {
    en: "P. Suresh Kumar (Late) & S. Kalpana",
    ta: "திரு.பி.சுரேஷ் குமார் (மறைந்த) & திருமதி. சு. கல்பனா",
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
  sacredVows: { en: "Sacred Tamil Blessing", ta: "திருமண வாழ்த்து" },
  vow1Sanskrit: {
    en: "அன்பும் அறனும் உடைத்தாயின் இல்வாழ்க்கை\nபண்பும் பயனும் அது.",
    ta: "அன்பும் அறனும் உடைத்தாயின் இல்வாழ்க்கை\nபண்பும் பயனும் அது.",
  },
  vow1Meaning: {
    en: "— If love and virtue dwell within the home, that is its true grace and its very purpose.\n(Thirukkural · 45)",
    ta: "— அன்பும் அறமும் நிறைந்த இல்லற வாழ்க்கையே வாழ்வின் அழகும், அதன் பயனும் ஆகும்.\n(திருக்குறள் · 45)",
  },

  // Footer
  withLove: { en: "With Love & Blessings", ta: "அன்போடும் ஆசிகளுடனும்" },
  footerQuote: {
    en: '"Two souls with but a single thought, two hearts that beat as one."',
    ta: '"ஒரே எண்ணம் கொண்ட இரு ஆன்மாக்கள், ஒரே துடிப்பில் துடிக்கும் இரு இதயங்கள்."',
  },
  craftedWith: { en: "Crafted with love by Prabhaharan S", ta: "அன்போடு வடிவமைத்தவர் — பிரபாகரன் ச" },

  // Sivan + Murugan section
  muruganBlessing: { en: "Blessings of Shiva & Murugan", ta: "சிவன் முருகன் திருவருள்" },
  velMantra: {
    en: "Om Namah Shivaya · Vetri Vel Muruga",
    ta: "ஓம் நமசிவாய · வெற்றிவேல் முருகா",
  },
  muruganDesc: {
    en: "May Lord Shiva, the eternal Mahadeva, and his beloved son Lord Murugan — guardian deity of the Tamil land — bless this sacred union with wisdom, valour, devotion, and a love that lasts a lifetime.",
    ta: "என்றும் நிலைத்திருக்கும் மஹாதேவன் சிவபெருமானும், தமிழகத்தின் காவல் தெய்வமான அவரது அன்பு மகன் முருகப் பெருமானும், இந்த புனித இணைப்பை ஞானம், வீரம், பக்தி, என்றென்றும் நிலைக்கும் அன்புடன் ஆசீர்வதிக்கட்டும்.",
  },

  // Language picker modal
  chooseLanguage: { en: "Choose Your Language", ta: "உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்" },
  chooseLanguageSub: {
    en: "Please select your preferred language to view the invitation",
    ta: "அழைப்பிதழைப் பார்க்க உங்கள் விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்",
  },
  english: { en: "English", ta: "English" },
  tamil: { en: "தமிழ் (Tamil)", ta: "தமிழ்" },
};

const Ctx = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: keyof typeof dict) => string;
  hasChosen: boolean;
  choose: (l: Lang) => void;
}>({
  lang: "en",
  setLang: () => {},
  t: (k) => dict[k]?.en ?? String(k),
  hasChosen: false,
  choose: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [hasChosen, setHasChosen] = useState(false);

  // Always show the picker on initial load (per-session). Toggle still works after.
  useEffect(() => {
    setHasChosen(false);
  }, []);

  const choose = (l: Lang) => {
    setLang(l);
    setHasChosen(true);
  };

  const t = (k: keyof typeof dict) => dict[k]?.[lang] ?? String(k);
  return <Ctx.Provider value={{ lang, setLang, t, hasChosen, choose }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
