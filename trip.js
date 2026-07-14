const imageBase = "https://images.unsplash.com/";
const localImageBase = "assets/whatsapp/";

const images = {
  chalkida: "https://upload.wikimedia.org/wikipedia/commons/4/42/%CE%A7%CE%B1%CE%BB%CE%BA%CE%AF%CE%B4%CE%B1_0067.jpg",
  acropolisNight: "https://upload.wikimedia.org/wikipedia/commons/2/2c/1029_Acropolis_of_Athens_in_Greece_at_night_Photo_by_Giles_Laurent.jpg",
  parthenon: "https://upload.wikimedia.org/wikipedia/commons/d/da/The_Parthenon_in_Athens.jpg",
  beach: `${imageBase}photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80`,
  plane: `${imageBase}photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1600&q=80`,
  shopping: `${imageBase}photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80`,
  coffee: `${imageBase}photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80`,
  athensStreet: `${imageBase}photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1600&q=80`,
  kitesurf: `${imageBase}photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1600&q=80`,
  ruins: `${imageBase}photo-1603565816030-6b389eeb23cb?auto=format&fit=crop&w=1600&q=80`,
  alykesDrosia: `${localImageBase}00000005-PHOTO-2026-07-05-12-44-46.jpg`,
  ktiponisi: `${localImageBase}00000007-PHOTO-2026-07-05-12-45-29.jpg`,
  argolis: `${localImageBase}00000009-PHOTO-2026-07-05-12-47-02.jpg`,
  flightDetails: `${localImageBase}00000019-PHOTO-2026-07-12-19-19-52.jpg`,
  adventure: `${imageBase}photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1600&q=80`,
  waterpark: `${imageBase}photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80`
};

const maps = {
  hotel: "https://www.google.com/maps/search/?api=1&query=Brown%20Beach%20Chalkida",
  chalkida: "https://www.google.com/maps/search/?api=1&query=Chalkida%20waterfront",
  acropolis: "https://www.google.com/maps/search/?api=1&query=Acropolis%20of%20Athens",
  acropolisMuseum: "https://www.google.com/maps/search/?api=1&query=Acropolis%20Museum%20Athens",
  plaka: "https://www.google.com/maps/search/?api=1&query=Plaka%20Athens",
  monastiraki: "https://www.google.com/maps/search/?api=1&query=Monastiraki%20Athens",
  syntagma: "https://www.google.com/maps/search/?api=1&query=Syntagma%20Square%20Athens",
  ermou: "https://www.google.com/maps/search/?api=1&query=Ermou%20Street%20Athens%20shopping",
  outlet: "https://www.google.com/maps/search/?api=1&query=Designer%20Outlet%20Athens%20Spata",
  factoryOutlet: "https://www.google.com/maps/search/?api=1&query=Factory%20Outlet%20Airport%20Peania%20190%2002%20Greece",
  smartPark: "https://www.google.com/maps/search/?api=1&query=Smart%20Park%20Spata%20Athens",
  airport: "https://www.google.com/maps/search/?api=1&query=Athens%20International%20Airport",
  starbucks: "https://www.google.com/maps/search/?api=1&query=Starbucks%20Athens%20Greece",
  zaraAthens: "https://www.google.com/maps/search/?api=1&query=Zara%20Athens%20Ermou",
  sephoraAthens: "https://www.google.com/maps/search/?api=1&query=Sephora%20Athens%20Ermou",
  adidasAthens: "https://www.google.com/maps/search/?api=1&query=adidas%20Athens%20Ermou",
  jumboChalkida: "https://www.google.com/maps/search/?api=1&query=Jumbo%20Chalkida%20Greece",
  jumboAthens: "https://www.google.com/maps/search/?api=1&query=Jumbo%20Athens%20Greece",
  theMallAthens: "https://www.google.com/maps/search/?api=1&query=The%20Mall%20Athens",
  alykes: "https://www.google.com/maps/search/?api=1&query=Alykes%20Drosia%20Chalkida",
  euripus: "https://www.google.com/maps/search/?api=1&query=Euripus%20Strait%20Chalkida",
  mostar: "https://www.google.com/maps/search/?api=1&query=Mostar%20Chalkida%20old%20bridge",
  redHouse: "https://www.google.com/maps/search/?api=1&query=Red%20House%20Chalkida%20Greece",
  cityHallChalkida: "https://www.google.com/maps/search/?api=1&query=Chalkida%20City%20Hall",
  karababa: "https://www.google.com/maps/search/?api=1&query=Karababa%20Castle%20Chalkida",
  chalkidaMuseum: "https://www.google.com/maps/search/?api=1&query=Archaeological%20Museum%20of%20Chalkida",
  kamares: "https://www.google.com/maps/search/?api=1&query=Kamares%20Chalkida%20Roman%20Aqueduct",
  emirZade: "https://www.google.com/maps/search/?api=1&query=Emir%20Zade%20Mosque%20Chalkida",
  arethousa: "https://www.google.com/maps/search/?api=1&query=Arethousa%20Spring%20Chalkida",
  saintParaskevi: "https://www.google.com/maps/search/?api=1&query=Saint%20Paraskevi%20Church%20Chalkida",
  chalkidaStation: "https://www.google.com/maps/search/?api=1&query=Chalkida%20railway%20station",
  lefkandi: "https://www.google.com/maps/search/?api=1&query=Lefkandi%20Euboea%20Greece",
  lianiAmmos: "https://www.google.com/maps/search/?api=1&query=Liani%20Ammos%20Chalkida",
  agiosMinas: "https://www.google.com/maps/search/?api=1&query=Agios%20Minas%20Beach%20Chalkida",
  asteriaBeach: "https://www.google.com/maps/search/?api=1&query=Asteria%20Beach%20Chalkida",
  rodiesBeach: "https://www.google.com/maps/search/?api=1&query=Rodies%20Beach%20Chalkida",
  neaArtaki: "https://www.google.com/maps/search/?api=1&query=Nea%20Artaki%20Euboea%20Greece",
  neaLampsakos: "https://www.google.com/maps/search/?api=1&query=Nea%20Lampsakos%20Euboea%20Greece",
  vathyAvlida: "https://www.google.com/maps/search/?api=1&query=Vathy%20Avlida%20Greece",
  artemisAvlida: "https://www.google.com/maps/search/?api=1&query=Temple%20of%20Artemis%20Avlida%20Greece",
  drosiaChalkida: "https://www.google.com/maps/search/?api=1&query=Drosia%20Chalkida%20Greece",
  eretriaAncient: "https://www.google.com/maps/search/?api=1&query=Ancient%20Eretria%20Greece",
  eretriaMuseum: "https://www.google.com/maps/search/?api=1&query=Archaeological%20Museum%20of%20Eretria",
  ktiponisi: "https://www.google.com/maps/search/?api=1&query=Ktiponisi%20Greece",
  lichadonisia: "https://www.google.com/maps/search/?api=1&query=Lichadonisia%20Greece",
  adventurePark: "https://www.google.com/maps/search/?api=1&query=Adventure%20Park%20Malakasa",
  lakeMarathon: "https://www.google.com/maps/search/?api=1&query=Lake%20Marathon%20Greece",
  oldBridge: "https://www.google.com/maps/search/?api=1&query=Old%20Bridge%20Chalkida",
  blueWaterGames: "https://www.google.com/maps/search/?api=1&query=Blue%20Water%20Games%20Chalkida%20Greece",
  nafplio: "https://www.google.com/maps/search/?api=1&query=Nafplio%20Argolis%20Greece"
};

const externalLinks = {
  bluebird: "https://bluebirdairways.com/",
  acropolisTickets: "https://hhticket.gr/",
  outlet: "https://www.designeroutletathens.gr/",
  factoryOutlet: "https://www.factoryoutlet.gr/en/",
  starbucks: "https://www.starbucks.com.gr/en/stores",
  hotel: "https://www.brownhotels.com/chalkida/brown-beach-chalkida",
  adventurePark: "https://www.adventure-park.gr/index.php/en/",
  lichadonisia: "https://www.greece-islands.co.il/pages/lichadonisia.html"
};

const storeLinks = {
  zara: {
    title: "Zara",
    tag: "אופנה",
    area: "Ermou / מרכז אתונה",
    href: maps.zaraAthens,
    text: "להכניס ביום אתונה ליד Syntagma ו-Ermou, אחרי פלאקה או לפני Starbucks."
  },
  sephora: {
    title: "Sephora",
    tag: "ביוטי",
    area: "מרכז אתונה",
    href: maps.sephoraAthens,
    text: "עצירה טובה בשדרת הקניות, בלי להפוך את יום האקרופוליס ליום קניון מלא."
  },
  adidas: {
    title: "Adidas",
    tag: "ספורט",
    area: "Ermou / אאוטלט",
    href: maps.adidasAthens,
    text: "מתאים גם למרכז אתונה וגם לחיפוש באאוטלטים ביום השופינג."
  },
  jumbo: {
    title: "Jumbo",
    tag: "צעצועים ובית",
    area: "חלקידה / אתונה",
    href: maps.jumboChalkida,
    text: "עצירת השלמות כיפית למשפחה: צעצועים, ים, מתנות וציוד קטן לחדר."
  },
  factoryOutlet: {
    title: "Factory Outlet Airport",
    tag: "אאוטלט",
    area: "Peania",
    href: maps.factoryOutlet,
    text: "העוגן של יום השופינג ליד אזור שדה התעופה."
  },
  designerOutlet: {
    title: "Designer Outlet Athens",
    tag: "מותגים",
    area: "Spata",
    href: maps.outlet,
    text: "אופציה להוסיף אם יש כוח אחרי Factory Outlet."
  },
  smartPark: {
    title: "Smart Park",
    tag: "מתחם פתוח",
    area: "Spata",
    href: maps.smartPark,
    text: "מתאים לסיבוב קצר ליד Designer Outlet אם רוצים עוד חנויות."
  }
};

const shoppingHighlights = [
  storeLinks.zara,
  storeLinks.sephora,
  storeLinks.adidas,
  storeLinks.jumbo,
  storeLinks.factoryOutlet,
  storeLinks.designerOutlet
];

const chalkidaGuide = [
  {
    title: "עיר וגשרים",
    text: "תופעת Euripus, הגשר הישן, הטיילת, הבית האדום ובית העירייה.",
    items: [
      ["Euripus Strait", maps.euripus],
      ["הגשר הישן", maps.oldBridge],
      ["הבית האדום", maps.redHouse],
      ["בית העירייה", maps.cityHallChalkida]
    ]
  },
  {
    title: "תצפיות והיסטוריה",
    text: "מבצר קראבאבא, המוזיאון הארכיאולוגי, קמארס/אמת המים, מסגד אמיר זאדה וסנט פארסקווי.",
    items: [
      ["מבצר קראבאבא", maps.karababa],
      ["מוזיאון חלקידה", maps.chalkidaMuseum],
      ["Kamares", maps.kamares],
      ["Saint Paraskevi", maps.saintParaskevi]
    ]
  },
  {
    title: "חופים וספורט מים",
    text: "Alykes לצעירים, Liani Ammos ו-Lefkandi לרוח וספורט מים, ועוד חופים קרובים לעיר.",
    items: [
      ["Alykes Drosia", maps.alykes],
      ["Liani Ammos", maps.lianiAmmos],
      ["Lefkandi", maps.lefkandi],
      ["Agios Minas", maps.agiosMinas]
    ]
  },
  {
    title: "טיולי כוכב קצרים",
    text: "Nea Artaki, Nea Lampsakos, Drosia ו-Vathy/Avlida כעצירות קצרות ליד המים או אתרי עתיקות.",
    items: [
      ["Nea Artaki", maps.neaArtaki],
      ["Nea Lampsakos", maps.neaLampsakos],
      ["Drosia", maps.drosiaChalkida],
      ["מקדש ארטמיס", maps.artemisAvlida]
    ]
  }
];

const dayGalleries = {
  1: [images.flightDetails, images.plane, images.chalkida, images.beach],
  2: [images.alykesDrosia, images.chalkida, images.beach, images.athensStreet],
  3: [images.ktiponisi, images.kitesurf, images.beach, images.chalkida],
  4: [images.parthenon, images.acropolisNight, images.athensStreet, images.coffee],
  5: [images.shopping, images.athensStreet, images.coffee, images.plane],
  6: [images.adventure, images.beach, images.chalkida, images.argolis],
  7: [images.waterpark, images.ruins, images.chalkida, images.ktiponisi],
  8: [images.plane, images.flightDetails, images.shopping, images.chalkida]
};

const kosherMeals = {
  1: {
    breakfast: "בוקר בישראל לפני הטיסה.",
    dinner: "ארוחת ערב כשרה במלון."
  },
  2: {
    breakfast: "ארוחת בוקר כשרה במלון.",
    dinner: "ארוחת ערב כשרה במלון."
  },
  3: {
    breakfast: "ארוחת בוקר כשרה במלון.",
    dinner: "ארוחת ערב כשרה במלון."
  },
  4: {
    breakfast: "ארוחת בוקר כשרה במלון לפני היציאה לאתונה.",
    dinner: "ארוחת ערב כשרה במלון אחרי החזרה מחלק היום באתונה."
  },
  5: {
    breakfast: "ארוחת בוקר כשרה במלון.",
    dinner: "ארוחת ערב כשרה במלון אחרי החזרה מהאאוטלט."
  },
  6: {
    breakfast: "ארוחת בוקר כשרה במלון.",
    dinner: "ארוחת ערב כשרה במלון."
  },
  7: {
    breakfast: "ארוחת בוקר כשרה במלון.",
    dinner: "ארוחת ערב כשרה במלון."
  },
  8: {
    breakfast: "ארוחת בוקר כשרה במלון לפני צ'ק-אאוט.",
    dinner: "אין ארוחת ערב במלון ביום העזיבה."
  }
};

const collectedIdeas = [
  {
    title: "Euripus Strait",
    text: "תעלת המים של חלקידה שבה הזרם משנה כיוון כמה פעמים ביום. נקודת ערב מצוינת ליד הגשר הישן.",
    image: images.chalkida,
    href: maps.euripus
  },
  {
    title: "Alykes Drosia",
    text: "חוף קרוב ונוח לחלקידה, מתאים ליום התאקלמות, ים, מוזיקה וחיי חוף צעירים יותר.",
    image: images.alykesDrosia,
    href: maps.alykes
  },
  {
    title: "Mostar והגשר הישן",
    text: "נקודת ישיבה ותצפית ממש ליד הגשר הישן, טובה לערב רגוע ולצפייה בתנועת המים.",
    image: images.chalkida,
    href: maps.mostar
  },
  {
    title: "Lefkandi ו-Liani Ammos",
    text: "אזורי חוף שמתאימים לספורט מים, רוח, Kitesurfing או סתם צפייה בגולשים.",
    image: images.kitesurf,
    href: maps.lianiAmmos
  },
  {
    title: "Ktiponisi",
    text: "אי קטן קרוב, מתאים כיום ים קצת יותר מיוחד אם מזג האוויר והים מאפשרים.",
    image: images.ktiponisi,
    href: maps.ktiponisi
  },
  {
    title: "ארטריה העתיקה",
    text: "אתר ארכיאולוגי במרחק קצר מחלקידה, עם חורבות, תיאטרון עתיק ומוזיאון קטן.",
    image: images.ruins,
    href: maps.eretriaAncient
  },
  {
    title: "Nea Artaki ו-Vathy",
    text: "כפרי חוף ונמל קרובים לחלקידה, טובים לסיבוב רגוע, שקיעה ותמונות ליד המים.",
    image: images.argolis,
    href: maps.neaArtaki
  },
  {
    title: "Lichadonisia",
    text: "איי 'סיישל של יוון' בצפון מפרץ אוויה. יפה, אבל דורש יום ארוך יותר ותיאום שייט.",
    image: images.argolis,
    href: externalLinks.lichadonisia
  },
  {
    title: "Adventure Park Malakasa",
    text: "פארק אתגרי בדרך שבין אתונה לחלקידה: אומגות, טיפוס ופעילויות לילדים ולנוער.",
    image: images.adventure,
    href: externalLinks.adventurePark
  },
  {
    title: "Blue Water Games",
    text: "פארק מים/אטרקציית מים באזור חלקידה, מתאים כיום קליל אם רוצים פעילות ילדים.",
    image: images.waterpark,
    href: maps.blueWaterGames
  },
  {
    title: "מפרץ ארגוליס ונאפפליו",
    text: "רעיון יפה אבל רחוק מחלקידה. נשאר כאופציה ליום טיול ארוך בלבד, לא למסלול הבסיס.",
    image: images.argolis,
    href: maps.nafplio
  }
];

const days = [
  {
    number: 1,
    date: "יום ראשון, 16.08.2026",
    shortDate: "16.08",
    badge: "טיסת הלוך",
    title: "נוחתים ביוון ונוסעים לחלקידה",
    lead: "Bluebird בשעה 13:30, נחיתה משוערת 15:40, נסיעה רגועה צפונה, צ'ק-אין במלון Brown Beach Chalkida וערב ראשון על הטיילת.",
    image: images.plane,
    schedule: [
      ["10:30", "הגעה לשדה", "להשאיר זמן לבידוק וקפה לפני הטיסה."],
      ["13:30", "טיסת Bluebird לאתונה", "נחיתה משוערת באתונה סביב 15:40."],
      ["16:30", "נסיעה לחלקידה", "מהשדה לחלקידה בדרך כלל סביב שעה עד שעה ורבע, תלוי תנועה."],
      ["18:30", "קבלת חדרים והתארגנות", "מקלחות, פריקת ציוד בסיסי והיכרות קצרה עם המלון."],
      ["ערב", "צ'ק-אין וטיילת", "ארוחת ערב כשרה במלון ואז סיבוב קצר ליד המים."]
    ],
    focus: [
      ["היום בקצב נמוך", "לא להעמיס אטרקציות ביום טיסה. המטרה היא להגיע בנחת."],
      ["טיפ נהיגה", "להכין מראש ניווט למלון ולבדוק חניה לפני שיוצאים מהשדה."],
      ["ערב ראשון", "הטיילת של חלקידה יפה במיוחד בשקיעה, ומתאימה לסיבוב קצר אחרי הצ'ק-אין."]
    ],
    links: [
      ["Bluebird Airways", externalLinks.bluebird, "אתר חברת התעופה"],
      ["מלון בחלקידה", maps.hotel, "פתיחה במפות"],
      ["טיילת חלקידה", maps.chalkida, "מקום טוב לערב ראשון"]
    ]
  },
  {
    number: 2,
    date: "יום שני, 17.08.2026",
    shortDate: "17.08",
    badge: "חלקידה",
    title: "Alykes, הגשר הישן ו-Euripus",
    lead: "יום התאקלמות מסודר: בוקר כשר במלון, חוף Alykes Drosia, מנוחה, ואז ערב סביב הגשר הישן ותופעת הגאות והשפל של Euripus.",
    image: images.alykesDrosia,
    schedule: [
      ["בוקר", "ארוחת בוקר כשרה ובריכה", "יום ראשון מלא בלי נסיעות ארוכות. לתת לחופשה להתחיל לעבוד."],
      ["10:30", "חוף Alykes Drosia", "חוף מסודר ונוח ליום ים, עם אווירת חוף צעירה וברים על החוף מסביב."],
      ["אחה\"צ", "מנוחה במלון", "שעה-שעתיים של שקט לפני יציאה לערב."],
      ["17:30", "מבצר קראבאבא או הבית האדום", "אם יש כוח לפני הערב, קפיצה קצרה לתצפית יפה או לצילום ליד מבני העיר המרשימים."],
      ["ערב", "הגשר הישן ו-Euripus", "ארוחת ערב כשרה במלון ואז סיבוב ליד המים לצפייה בזרם שמשנה כיוון."],
      ["לילה קליל", "Mostar והטיילת", "עצירה ליד Mostar או על הגשר לתצפית ותמונות, בלי להעמיס נסיעה."]
    ],
    focus: [
      ["חום אוגוסט", "עדיף חוף בבוקר או אחרי 16:30, עם הפסקת מזגן באמצע."],
      ["תופעת Euripus", "הזרם במיצר ידוע בכך שהוא מחליף כיוון כמה פעמים ביום. שווה לעמוד כמה דקות על הגשר ולראות."],
      ["תצפית טובה", "מבצר קראבאבא יושב מעל העיר ומתאים לעצירת צילום קצרה אם היום לא חם מדי."],
      ["תמונה יפה", "הטיילת, הגשר הישן והמים של המיצר נותנים רקע מעולה לתמונות משפחתיות."],
      ["בלי לחץ", "זה יום פתיחה, אז השאירו מקום לשינויים לפי מצב הרוח."]
    ],
    links: [
      ["Alykes Drosia", maps.alykes, "חוף מומלץ באזור חלקידה"],
      ["מבצר קראבאבא", maps.karababa, "תצפית על העיר"],
      ["הבית האדום", maps.redHouse, "מבנה יפה לצילום"],
      ["Euripus Strait", maps.euripus, "תצפית על הזרם"],
      ["הגשר הישן", maps.oldBridge, "נקודת ערב יפה"],
      ["Mostar", maps.mostar, "נקודה ליד הגשר"],
      ["המלון", externalLinks.hotel, "בדיקת פרטי המלון"]
    ]
  },
  {
    number: 3,
    date: "יום שלישי, 18.08.2026",
    shortDate: "18.08",
    badge: "ים ואוויה",
    title: "Ktiponisi, Lefkandi או Liani Ammos",
    lead: "יום ים קצת יותר מיוחד: Ktiponisi אם הים רגוע, או Lefkandi/Liani Ammos אם רוצים חוף נגיש יותר עם אופציה לצפייה בספורט מים.",
    image: images.ktiponisi,
    schedule: [
      ["בוקר", "יציאה לכיוון Ktiponisi", "לבדוק מזג אוויר, רוח ודרכי גישה. אם לא מתאים, חוזרים לאופציית Alykes."],
      ["צהריים", "זמן ים ליד Ktiponisi", "להשאיר את החלק הזה גמיש לפי מזג האוויר, הרוח והגישה לחוף."],
      ["אחה\"צ", "מנוחה ובריכה", "חזרה למלון לפני השעות החמות."],
      ["17:30", "Lefkandi או Liani Ammos", "אם יש רוח טובה, זה זמן נחמד לראות Kitesurfing או ספורט מים מהחוף."],
      ["ערב", "חלקידה בלילה", "ארוחת ערב כשרה במלון וסיבוב קצר בטיילת."]
    ],
    focus: [
      ["יום גמיש", "זה יום שנועד להרגיש חופשה, לא רשימת משימות."],
      ["ציוד", "תיק קבוע לים יחסוך התארגנות: מגבות, מים, קרם הגנה, מטען וכסף קטן."],
      ["ספורט מים", "Lefkandi ו-Liani Ammos מתאימים כחלופה אם רוצים יותר אקשן ופחות חוף שקט."],
      ["ציפיות חוף", "באזור חלקידה החופים יותר חומים/אפורים ופחות טורקיז קלאסי, אז בוחרים אותם בשביל הקרבה והאווירה."],
      ["אופציה", "אם יש כוח, אפשר לבדוק חוף נוסף באזור ולבחור לפי רוח ותנועה."]
    ],
    links: [
      ["Ktiponisi", maps.ktiponisi, "אי קטן ליד החוף"],
      ["Alykes Drosia", maps.alykes, "תוכנית חלופית בטוחה"],
      ["Lefkandi", maps.lefkandi, "חוף ואווירת ים"],
      ["Liani Ammos", maps.lianiAmmos, "ספורט מים ורוח"],
      ["Agios Minas", maps.agiosMinas, "חוף קרוב נוסף"],
      ["Asteria", maps.asteriaBeach, "חוף עירוני"],
      ["Rodies", maps.rodiesBeach, "עוד חוף באזור"],
      ["חלקידה", maps.chalkida, "מרכז העיר"],
      ["המלון", maps.hotel, "חזרה למלון"]
    ]
  },
  {
    number: 4,
    date: "יום רביעי, 19.08.2026",
    shortDate: "19.08",
    badge: "אתונה",
    title: "אקרופוליס, פלאקה, Ermou וסטארבקס",
    lead: "היום הגדול באתונה: יציאה מוקדמת מחלקידה, אקרופוליס לפני החום, פלאקה ומונסטיראקי, ואז שדרת קניות עם Zara, Sephora, Adidas ו-Starbucks.",
    image: images.acropolisNight,
    schedule: [
      ["07:00", "יציאה מחלקידה", "להגיע לאתונה מוקדם. באוגוסט זה עושה הבדל גדול בחום ובעומסים."],
      ["09:00", "אקרופוליס", "כדאי להזמין כרטיסים מראש ולעלות עם מים, כובע ונעליים נוחות."],
      ["11:30", "מוזיאון האקרופוליס או פלאקה", "לבחור לפי החום: מוזיאון ממוזג או סיבוב קליל ברחובות."],
      ["13:30", "Ermou ו-Syntagma", "שדרת קניות נוחה למותגים כמו Zara, Sephora ו-Adidas, עם עצירות קצרות ולא יום קניון מלא."],
      ["15:00", "Starbucks ומנוחה", "קפה קר ומנוחה לפני המשך שיטוט או חזרה."],
      ["אחה\"צ", "חזרה לחלקידה", "עדיף לצאת לפני פקקי ערב כבדים ולסיים את היום במלון."]
    ],
    focus: [
      ["הזמנת כרטיסים", "לאקרופוליס מומלץ להזמין מראש ולבדוק את שעות הכניסה לשבוע שלכם."],
      ["חום ועומס", "אם יש גל חום, לשקול לקצר את החלק בחוץ ולהעדיף מוזיאון או קניון ממוזג."],
      ["קניות במידה", "Ermou היא עצירת שופינג טובה כי היא מתחברת יפה למסלול בין Syntagma, פלאקה ומונסטיראקי."],
      ["Starbucks", "יש סניפים במרכז אתונה. הכי נוח לפתוח מפות באותו יום לפי המיקום שלכם."]
    ],
    links: [
      ["אקרופוליס", maps.acropolis, "ניווט במפות"],
      ["כרטיסים לאקרופוליס", externalLinks.acropolisTickets, "אתר כרטיסים רשמי"],
      ["Ermou Shopping", maps.ermou, "שדרת קניות במרכז"],
      ["Zara", maps.zaraAthens, "חיפוש סניף קרוב"],
      ["Sephora", maps.sephoraAthens, "חיפוש סניף קרוב"],
      ["Adidas", maps.adidasAthens, "חיפוש סניף קרוב"],
      ["Starbucks Athens", maps.starbucks, "חיפוש סניף קרוב"],
      ["Plaka", maps.plaka, "סיבוב אחרי האקרופוליס"]
    ],
    storeKeys: ["zara", "sephora", "adidas"]
  },
  {
    number: 5,
    date: "יום חמישי, 20.08.2026",
    shortDate: "20.08",
    badge: "שופינג",
    title: "Factory Outlet, Designer Outlet וג׳אמבו",
    lead: "יום קניות ממוקד ליד אזור השדה: Factory Outlet Airport כעוגן, Designer Outlet/Smart Park כאופציה, וחיפוש Jumbo להשלמות משפחתיות.",
    image: images.shopping,
    schedule: [
      ["09:30", "יציאה לכיוון Peania", "לצאת עם רשימת חנויות קצרה: Zara, Sephora, Adidas, Jumbo ומתנות."],
      ["11:00", "Factory Outlet Airport", "העוגן של היום: מותגים, נעליים, ביגוד ספורט והפסקות קצרות בין החנויות."],
      ["14:00", "Designer Outlet או Smart Park", "אם יש כוח אפשר להוסיף את Designer Outlet Athens/Smart Park, ואם לא חוזרים למלון."],
      ["16:00", "Jumbo או השלמות אחרונות", "עצירה רק אם המפות מראות סניף נוח למסלול ולא נכנסים ללחץ חזרה."],
      ["ערב", "חלקידה רגועה", "ארוחת ערב כשרה במלון וסידור שקיות."]
    ],
    focus: [
      ["שופינג חכם", "להגדיר תקציב ולצלם איפה חניתם. זה מציל זמן בסוף יום קניות."],
      ["מותגים מבוקשים", "Zara ו-Sephora מתאימים במיוחד ליום אתונה; Adidas וחנויות ספורט כדאי לבדוק גם באאוטלטים."],
      ["קרבה לשדה", "האאוטלט מתאים גם ליום החזרה, אבל יום נפרד מוריד לחץ מטיסה."],
      ["בדיקת שעות", "לפני הנסיעה לבדוק שעות פתיחה מעודכנות באתר האאוטלט."]
    ],
    links: [
      ["Factory Outlet Airport", maps.factoryOutlet, "אאוטלט ליד שדה התעופה"],
      ["Designer Outlet Athens", externalLinks.outlet, "אופציה נוספת"],
      ["Smart Park", maps.smartPark, "מתחם נוסף באזור"],
      ["Adidas", maps.adidasAthens, "חיפוש במפות"],
      ["Jumbo", maps.jumboAthens, "חיפוש סניף נוח"],
      ["שדה התעופה", maps.airport, "לבדיקת מרחקים"]
    ],
    storeKeys: ["factoryOutlet", "designerOutlet", "smartPark", "adidas", "jumbo"]
  },
  {
    number: 6,
    date: "יום שישי, 21.08.2026",
    shortDate: "21.08",
    badge: "פארק אתגרי",
    title: "Adventure Park Malakasa ושישי רגוע",
    lead: "יום פעילות ב-Adventure Park Malakasa בבוקר/צהריים, ואז חזרה מוקדמת למלון לערב רגוע.",
    image: images.adventure,
    schedule: [
      ["בוקר", "יציאה ל-Malakasa", "פארק אתגרי עם אומגות, טיפוס ופעילויות. לפי האתר, ביקור יחידים לא דורש הרשמה מראש."],
      ["צהריים", "זמן פעילות ומנוחה", "לבחור מסלול שמתאים לגילאים ולאנרגיה של אותו יום."],
      ["14:30", "תצפית קצרה באגם מרתון", "אם לא חם מדי ויש כוח, עצירה קצרה לתמונות לפני החזרה."],
      ["15:30", "חזרה למלון", "להשאיר זמן למקלחות, מנוחה וסידור החדרים."],
      ["ערב", "ארוחת ערב כשרה במלון", "ערב שקט במלון אחרי יום פעילות."]
    ],
    focus: [
      ["למי זה מתאים", "מעולה לילדים ונוער שאוהבים פעילות פיזית; פחות מתאים ליום שרוצים בו רק בריכה ושקט."],
      ["שישי", "לא למשוך את הפעילות מאוחר מדי, כדי לא להיכנס ללחץ לפני שבת."],
      ["גיבוי עירוני", "אם מוותרים על הפארק, אפשר להפוך את היום לסיבוב קצר במוזיאון חלקידה, קמארס ומבצר קראבאבא."],
      ["גיבוי", "אם חם מדי, להפוך את היום לבריכה/חוף קרוב ולשמור את הפארק כאופציה."]
    ],
    links: [
      ["Adventure Park", externalLinks.adventurePark, "אתר הפארק"],
      ["ניווט ל-Malakasa", maps.adventurePark, "פתיחה במפות"],
      ["אגם מרתון", maps.lakeMarathon, "עצירת צילום קצרה"],
      ["מוזיאון חלקידה", maps.chalkidaMuseum, "גיבוי ממוזג"],
      ["Kamares", maps.kamares, "אמת מים/אתר עירוני"]
    ]
  },
  {
    number: 7,
    date: "יום שבת, 22.08.2026",
    shortDate: "22.08",
    badge: "יום אחרון מלא",
    title: "ארטריה העתיקה או שבת רגועה",
    lead: "יום אחרון מלא: אם לא שומרים שבת - ארטריה העתיקה, Blue Water Games או חוף קרוב; אם שומרים שבת - יום רגוע במלון ובטיילת.",
    image: images.ruins,
    schedule: [
      ["בוקר", "בחירה לפי שבת", "שומרים שבת: מלון, בריכה אם מתאים, הליכה רגלית. לא שומרים: ארטריה העתיקה או Blue Water Games."],
      ["11:00", "ארטריה העתיקה", "חורבות, תיאטרון עתיק ומוזיאון קטן במרחק נסיעה קצרה מחלקידה."],
      ["צהריים", "Nea Artaki, Nea Lampsakos או Vathy", "אם רוצים סיבוב חוף קצר, לבחור נמל קרוב לתמונות והליכה ליד המים."],
      ["אחה\"צ", "מנוחה וסידור מזוודות", "לבדוק משקל, נוזלים, דרכונים וכרטיסי טיסה."],
      ["ערב", "שקיעה אחרונה", "אחרי שבת/בערב: הליכה אחרונה על הטיילת ותמונה קבוצתית לסיום."]
    ],
    focus: [
      ["שבת או פעילות", "השארתי כאן שתי גרסאות כדי שהיום יעבוד גם אם תחליטו לשמור שבת וגם אם לא."],
      ["ארטריה", "מתאים כשמחפשים משהו תרבותי וקצר, בלי יום נסיעה ארוך."],
      ["Avlida", "באזור Vathy אפשר לשלב חיפוש קצר אחרי מקדש ארטמיס, אם רוצים עוד נקודת עתיקות."],
      ["Blue Water Games", "נשאר כאופציית מים קרובה אם מעדיפים פעילות קלילה יותר."],
      ["לא לדחות אריזה", "עדיף לסיים את רוב האריזה בערב ולא בבוקר הטיסה."]
    ],
    links: [
      ["ארטריה העתיקה", maps.eretriaAncient, "אתר ארכיאולוגי"],
      ["מוזיאון ארטריה", maps.eretriaMuseum, "מוזיאון קטן"],
      ["Blue Water Games", maps.blueWaterGames, "אטרקציית מים באזור חלקידה"],
      ["Nea Artaki", maps.neaArtaki, "נמל קרוב"],
      ["Nea Lampsakos", maps.neaLampsakos, "סיבוב חוף קצר"],
      ["Vathy Avlida", maps.vathyAvlida, "סיבוב חוף"],
      ["מקדש ארטמיס", maps.artemisAvlida, "נקודת עתיקות באזור"],
      ["טיילת חלקידה", maps.chalkida, "שקיעה אחרונה"],
      ["שדה התעופה", maps.airport, "בדיקת דרך למחר"]
    ]
  },
  {
    number: 8,
    date: "יום ראשון, 23.08.2026",
    shortDate: "23.08",
    badge: "טיסת חזור",
    title: "צ'ק-אאוט וטיסה חזרה ב-16:40",
    lead: "בוקר רגוע, יציאה בזמן לשדה, ואם נשאר חלון נוח אפשר השלמות קצרות באזור האאוטלט לפני הטיסה.",
    image: images.plane,
    schedule: [
      ["בוקר", "ארוחת בוקר וצ'ק-אאוט", "לבדוק חדרים, מטענים, דרכונים ושקיות קניות."],
      ["11:00", "יציאה לכיוון השדה", "להשאיר מרווח לתנועה, דלק והחזרת רכב אם יש."],
      ["12:30", "אופציה: אאוטלט קצר", "רק אם הכול רגוע והזמן באמת מאפשר. לא להפוך את זה לריצה."],
      ["13:30", "הגעה מומלצת לשדה", "לטיסת 16:40 כדאי להיות בשדה מוקדם, במיוחד באוגוסט."],
      ["16:40", "טיסת חזור", "נחיתה משוערת בתל אביב ב-18:40."]
    ],
    focus: [
      ["יום טיסה", "העדיפות היא להגיע רגועים לשדה, לא להספיק עוד יעד."],
      ["שופינג אחרון", "אם לא הייתם באאוטלט או Jumbo ביום 5, אפשר לשקול עצירה קצרה בלבד."],
      ["מסמכים", "דרכונים, כרטיסים, ביטוח, קבלות רכב ומטענים במקום אחד."]
    ],
    links: [
      ["שדה התעופה אתונה", maps.airport, "ניווט לשדה"],
      ["Factory Outlet Airport", maps.factoryOutlet, "אופציה בדרך"],
      ["Jumbo", maps.jumboAthens, "רק אם יש זמן"],
      ["Bluebird Airways", externalLinks.bluebird, "בדיקת טיסה"]
    ]
  }
];

function html(strings, ...values) {
  return strings.reduce((result, string, index) => `${result}${string}${values[index] ?? ""}`, "");
}

function topbar(currentNumber = null) {
  const links = days
    .map((day) => {
      const current = day.number === currentNumber ? ' aria-current="page"' : "";
      return `<a href="day-${day.number}.html"${current}>${day.shortDate}</a>`;
    })
    .join("");

  return html`
    <header class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="index.html">
          <strong>חלקידה ואתונה</strong>
          <span>16-23.08.2026</span>
        </a>
        <nav class="day-nav" aria-label="ניווט לפי ימים">
          ${links}
        </nav>
      </div>
    </header>
  `;
}

function linkButton(label, href) {
  return `<a class="link-button" href="${href}">${label}</a>`;
}

function hero({ eyebrow, title, lead, image, actions = "" }) {
  return html`
    <section class="hero" style="--hero-image: url('${image}')">
      <div class="hero-content">
        <span class="eyebrow">${eyebrow}</span>
        <h1>${title}</h1>
        <p>${lead}</p>
        <div class="hero-actions">${actions}</div>
      </div>
    </section>
  `;
}

function renderShoppingBoard() {
  const storeCards = shoppingHighlights
    .map((store) => html`
      <a class="store-card" href="${store.href}" target="_blank" rel="noreferrer">
        <span class="store-mark">${store.title.slice(0, 1)}</span>
        <span class="store-body">
          <span class="store-tag">${store.tag}</span>
          <strong>${store.title}</strong>
          <em>${store.area}</em>
          <p>${store.text}</p>
        </span>
      </a>
    `)
    .join("");

  return html`
    <section class="home-section shopping-board">
      <div class="section-head">
        <h2>שופינג חכם</h2>
        <p>יום אתונה מקבל עצירת מותגים קצרה במרכז, ויום האאוטלט נשאר היום הכבד לקניות ליד השדה.</p>
      </div>
      <div class="store-grid">${storeCards}</div>
    </section>
  `;
}

function renderChalkidaGuide() {
  const guideCards = chalkidaGuide
    .map((group) => {
      const links = group.items
        .map(([label, href]) => `<a href="${href}" target="_blank" rel="noreferrer">${label}</a>`)
        .join("");

      return html`
        <article class="guide-card">
          <h3>${group.title}</h3>
          <p>${group.text}</p>
          <div class="guide-links">${links}</div>
        </article>
      `;
    })
    .join("");

  return html`
    <section class="home-section chalkida-guide">
      <div class="section-head">
        <h2>חלקידה לעומק</h2>
        <p>נקודות קרובות שאפשר לשלב בערבים, בימי ים או כגיבוי אם רוצים יום רגוע יותר.</p>
      </div>
      <div class="guide-grid">${guideCards}</div>
    </section>
  `;
}

function renderHome() {
  document.title = "חופשת חלקידה ואתונה | 16-23.08.2026";
  const cards = days
    .map((day) => html`
      <a class="day-card" href="day-${day.number}.html">
        <div class="day-card-media">
          <img src="${day.image}" alt="${day.title}" loading="lazy">
          <span class="day-number">יום ${day.number}</span>
        </div>
        <div class="day-card-body">
          <span class="date-line">${day.date}</span>
          <span class="badge">${day.badge}</span>
          <h3>${day.title}</h3>
          <p>${day.lead}</p>
        </div>
      </a>
    `)
    .join("");
  const ideaCards = collectedIdeas
    .map((idea) => html`
      <a class="idea-card" href="${idea.href}" target="_blank" rel="noreferrer">
        <img src="${idea.image}" alt="${idea.title}" loading="lazy">
        <div>
          <h3>${idea.title}</h3>
          <p>${idea.text}</p>
        </div>
      </a>
    `)
    .join("");

  return html`
    <div class="site-shell">
      ${topbar()}
      ${hero({
        eyebrow: "יוון בקצב של ים, עיר, שופינג ואוכל כשר במלון",
        title: "חופשת חלקידה ואתונה",
        lead: "שמונה ימים מ-16.08 עד 23.08: טיסות Bluebird, בסיס במלון Brown Beach Chalkida, אקרופוליס וסטארבקס באתונה, אאוטלט ליד השדה, חופים יפים, וארוחות בוקר וערב כשרות במלון.",
        image: images.chalkida,
        actions: `${linkButton("פתחו את יום 1", "day-1.html")}${linkButton("קפיצה ליום אתונה", "day-4.html")}${linkButton("יום השופינג", "day-5.html")}`
      })}
      <main class="main">
        <section class="overview-strip" aria-label="תקציר הטיול">
          <div class="stat"><span>תאריכים</span><strong>16.08-23.08.2026</strong></div>
          <div class="stat"><span>טיסות</span><strong>הלוך 13:30, חזור 16:40</strong></div>
          <div class="stat"><span>בסיס לינה</span><strong>Brown Beach Chalkida</strong></div>
          <div class="stat"><span>אוכל</span><strong>בוקר וערב כשרים במלון</strong></div>
        </section>

        ${renderShoppingBoard()}

        ${renderChalkidaGuide()}

        <section>
          <div class="section-head">
            <h2>מסלול לפי ימים</h2>
            <p>כל יום קיבל דף משלו עם זמנים, דגשים וקישורים למפות או לאתרים שימושיים.</p>
          </div>
          <div class="day-grid">${cards}</div>
        </section>

        <section class="home-section">
          <div class="section-head">
            <h2>רעיונות ואטרקציות</h2>
            <p>רעיונות יפים באזור, כולל מה שנכנס למסלול ומה שנשאר כאופציה ארוכה יותר.</p>
          </div>
          <div class="idea-grid">${ideaCards}</div>
        </section>

        <section class="notice">
          <strong>הערת תכנון קצרה</strong>
          שעות פתיחה, עומסי אוגוסט, מזג אוויר, שייטים וכרטיסים לאקרופוליס יכולים להשתנות. שמתי קישורים לבדיקה מהירה בתוך הדפים הרלוונטיים.
        </section>
      </main>
      ${footer()}
    </div>
  `;
}

function renderRoutePoster(day) {
  const routeStops = day.schedule
    .map(([time, title, text], index) => ({ number: index + 1, time, title, text }))
    .slice(0, 6);
  const photoStrip = (dayGalleries[day.number] ?? [day.image])
    .map((image, index) => `<img src="${image}" alt="${day.title} תמונה ${index + 1}" loading="lazy">`)
    .join("");
  const listItems = routeStops
    .map((stop) => html`
      <div class="poster-stop">
        <span class="poster-index">${stop.number}</span>
        <div>
          <strong>${stop.time} · ${stop.title}</strong>
          <p>${stop.text}</p>
        </div>
      </div>
    `)
    .join("");
  const mapPins = routeStops
    .map((stop) => html`
      <div class="route-pin">
        <span>${stop.number}</span>
        <p>${stop.title}</p>
      </div>
    `)
    .join("");

  return html`
    <section class="route-poster" aria-label="מפת מסלול יום ${day.number}">
      <div class="poster-title">
        <span>מפת מסלול · יום ${day.number}</span>
        <h2>${day.shortDate} · ${day.title}</h2>
        <p>${day.lead}</p>
      </div>
      <div class="poster-grid">
        <div class="poster-list">${listItems}</div>
        <div class="poster-map">
          <div class="poster-map-head">
            <strong>סדר היום</strong>
            <span>מהמלון וחזרה</span>
          </div>
          <div class="route-track">${mapPins}</div>
        </div>
      </div>
      <div class="poster-photo-strip">${photoStrip}</div>
    </section>
  `;
}

function renderTimeline(day) {
  return day.schedule
    .map(([time, title, text]) => html`
      <div class="timeline-item">
        <div class="time">${time}</div>
        <div>
          <h3>${title}</h3>
          <p>${text}</p>
        </div>
      </div>
    `)
    .join("");
}

function renderFocus(day) {
  return day.focus
    .map(([title, text]) => html`
      <div>
        <h3>${title}</h3>
        <p>${text}</p>
      </div>
    `)
    .join("");
}

function renderMeals(day) {
  const meals = kosherMeals[day.number];
  if (!meals) return "";

  return html`
    <div class="meal-plan">
      <div>
        <span>בוקר</span>
        <p>${meals.breakfast}</p>
      </div>
      <div>
        <span>ערב</span>
        <p>${meals.dinner}</p>
      </div>
    </div>
  `;
}

function renderStores(day) {
  if (!day.storeKeys?.length) return "";
  const stores = day.storeKeys
    .map((key) => storeLinks[key])
    .filter(Boolean)
    .map((store) => html`
      <a class="store-mini" href="${store.href}" target="_blank" rel="noreferrer">
        <span>${store.title.slice(0, 1)}</span>
        <div>
          <strong>${store.title}</strong>
          <p>${store.area}</p>
        </div>
      </a>
    `)
    .join("");

  return html`
    <section class="content-panel stores-panel">
      <h2>חנויות במסלול</h2>
      <div class="store-mini-list">${stores}</div>
    </section>
  `;
}

function renderLinks(day) {
  return day.links
    .map(([title, href, text]) => html`
      <a class="link-card" href="${href}" target="_blank" rel="noreferrer">
        <strong>${title}</strong>
        <p>${text}</p>
      </a>
    `)
    .join("");
}

function renderPager(day) {
  const previous = days[day.number - 2];
  const next = days[day.number];

  return html`
    <nav class="pager" aria-label="ניווט בין ימים">
      ${previous ? `<a href="day-${previous.number}.html">היום הקודם: ${previous.shortDate}</a>` : `<a href="index.html">חזרה לדף הבית</a>`}
      ${next ? `<a href="day-${next.number}.html">היום הבא: ${next.shortDate}</a>` : `<a href="index.html">חזרה לדף הבית</a>`}
    </nav>
  `;
}

function renderDay(day) {
  document.title = `יום ${day.number} | ${day.title}`;

  return html`
    <div class="site-shell">
      ${topbar(day.number)}
      ${hero({
        eyebrow: `${day.date} · ${day.badge}`,
        title: day.title,
        lead: day.lead,
        image: day.image,
        actions: `${linkButton("חזרה לכל הימים", "index.html")}${day.links[0] ? linkButton(day.links[0][0], day.links[0][1]) : ""}`
      })}
      <main class="main">
        ${renderRoutePoster(day)}
        <section class="day-layout">
          <article class="content-panel">
            <h2>לו"ז מומלץ</h2>
            <div class="timeline">${renderTimeline(day)}</div>
          </article>

          <aside class="side-stack">
            <section class="content-panel meal-panel">
              <h2>אוכל כשר</h2>
              ${renderMeals(day)}
            </section>
            <section class="content-panel">
              <h2>דגשים ליום</h2>
              <div class="focus-list">${renderFocus(day)}</div>
            </section>
            ${renderStores(day)}
            <section class="content-panel">
              <h2>קישורים מהירים</h2>
              <div class="links-list">${renderLinks(day)}</div>
            </section>
          </aside>
        </section>
        ${renderPager(day)}
      </main>
      ${footer()}
    </div>
  `;
}

function footer() {
  return html`
    <footer class="footer">
      תמונות: Wikimedia Commons, Unsplash ותמונות אישיות שנבחרו למסלול. מומלץ לבדוק שעות פתיחה וכרטיסים סמוך לנסיעה.
    </footer>
  `;
}

function init() {
  const app = document.querySelector("#app");
  const dayNumber = Number(document.body.dataset.day);

  if (!app) return;
  if (dayNumber) {
    const day = days.find((item) => item.number === dayNumber);
    app.innerHTML = day ? renderDay(day) : renderHome();
    return;
  }

  app.innerHTML = renderHome();
}

init();
