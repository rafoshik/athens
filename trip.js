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
  plaka: "https://www.google.com/maps/search/?api=1&query=Plaka%20Athens",
  outlet: "https://www.google.com/maps/search/?api=1&query=Designer%20Outlet%20Athens%20Spata",
  factoryOutlet: "https://www.google.com/maps/search/?api=1&query=Factory%20Outlet%20Airport%20Peania%20190%2002%20Greece",
  airport: "https://www.google.com/maps/search/?api=1&query=Athens%20International%20Airport",
  starbucks: "https://www.google.com/maps/search/?api=1&query=Starbucks%20Athens%20Greece",
  alykes: "https://www.google.com/maps/search/?api=1&query=Alykes%20Drosia%20Chalkida",
  ktiponisi: "https://www.google.com/maps/search/?api=1&query=Ktiponisi%20Greece",
  lichadonisia: "https://www.google.com/maps/search/?api=1&query=Lichadonisia%20Greece",
  adventurePark: "https://www.google.com/maps/search/?api=1&query=Adventure%20Park%20Malakasa",
  blueWaterGames: "https://www.google.com/maps/search/?api=1&query=Blue%20Water%20Games%20Chalkida%20Greece",
  nafplio: "https://www.google.com/maps/search/?api=1&query=Nafplio%20Argolis%20Greece",
  gostijo: "https://www.google.com/maps/search/?api=1&query=Gostijo%20Kosher%20Athens",
  parakalo: "https://www.google.com/maps/search/?api=1&query=Parakalo%20Kosher%20Athens",
  chabad: "https://www.google.com/maps/search/?api=1&query=Chabad%20Athens%20Aisopou%2010"
};

const externalLinks = {
  bluebird: "https://bluebirdairways.com/",
  acropolisTickets: "https://hhticket.gr/",
  outlet: "https://www.designeroutletathens.gr/",
  factoryOutlet: "https://www.factoryoutlet.gr/en/",
  starbucks: "https://www.starbucks.com.gr/en/stores",
  hotel: "https://www.brownhotels.com/chalkida/brown-beach-chalkida",
  adventurePark: "https://www.adventure-park.gr/index.php/en/",
  lichadonisia: "https://www.greece-islands.co.il/pages/lichadonisia.html",
  chabad: "https://www.chabad.gr/",
  kosherRestaurants: "https://www.chabad.gr/templates/articlecco_cdo/aid/1521444/jewish/Recommended-Kosher-Restaurants.htm",
  kosherCatering: "https://www.chabad.gr/templates/articlecco_cdo/aid/66082/jewish/Kosher-Catering-Meals.htm",
  eKosher: "https://e-kosher.gr/en/",
  kosherProducts: "https://www.chabad.gr/templates/articlecco_cdo/aid/6789327/jewish/Kosher-Products-list.htm"
};

const kosherMeals = {
  1: {
    breakfast: "בוקר בישראל לפני הטיסה או כריכים/נשנושים כשרים סגורים לדרך.",
    dinner: "ארוחת ערב כשרה שהוזמנה מראש למלון, עדיף מנה כפולה עטופה לחימום או ארוחה קרה מסודרת.",
    note: "יום נחיתה: לא לסמוך על מציאת אוכל כשר בדרך משדה התעופה לחלקידה."
  },
  2: {
    breakfast: "ארוחת בוקר כשרה במלון: לחם/קרקרים, גבינות או יוגורט כשרים, ביצים, ירקות ופירות שטופים.",
    dinner: "ארוחת ערב כשרה במלון אחרי החוף, עם מנה מוכנה מראש מ-Gostijo/E-Kosher.",
    note: "זה יום ים, אז כדאי לקחת גם צידנית קטנה עם נשנושים כשרים לחוף."
  },
  3: {
    breakfast: "בוקר כשר במלון לפני יציאה ל-Ktiponisi או חוף נוסף.",
    dinner: "ארוחה כשרה במלון, רצוי מנה קלה כי היום סביב ים ושמש.",
    note: "אם יוצאים לשייט או אי קטן, לקחת ארוחת צהריים יבשה וסגורה."
  },
  4: {
    breakfast: "בוקר מוקדם במלון או קופסה כשרה לדרך, כדי להגיע לאקרופוליס לפני החום.",
    dinner: "אפשרות מומלצת: לאכול כשר באתונה ב-Gostijo/Parakalo או לקחת משם ארוחה חזרה למלון.",
    note: "זה היום הכי נוח לשלב מסעדה כשרה ממשית, כי בית חב״ד ומסעדות הכשרות נמצאים באתונה."
  },
  5: {
    breakfast: "בוקר כשר במלון לפני יום קניות ליד השדה.",
    dinner: "ארוחת ערב כשרה במלון אחרי החזרה מהאאוטלט, עם אוכל שהוזמן מראש.",
    note: "באאוטלט לקחת כריכים/חטיפים כשרים; לא לבנות על האוכל במקום."
  },
  6: {
    breakfast: "בוקר כשר במלון לפני Adventure Park או יום רגוע.",
    dinner: "ארוחת שבת כשרה במלון, מוכנה מראש לפני שבת אם שומרים שבת.",
    note: "יום שישי: לתאם מראש חימום/שמירה במלון, ולבדוק זמני שבת סמוך לנסיעה."
  },
  7: {
    breakfast: "בוקר שבת/בוקר רגוע כשר במלון, בלי לחץ של נסיעות ארוכות.",
    dinner: "מוצאי שבת: ארוחה כשרה במלון או מנה שהוזמנה מראש לפתיחה אחרי שבת.",
    note: "אם שומרים שבת, להשאיר את היום קרוב למלון ולטייל רגלית בלבד."
  },
  8: {
    breakfast: "בוקר כשר אחרון במלון לפני צ'ק-אאוט.",
    dinner: "אין ארוחת ערב במלון; לקחת כריכים/מנה סגורה לשדה ולמטוס.",
    note: "טיסת החזור יוצאת ב-16:40 ונוחתת בתל אביב ב-18:40."
  }
};

const collectedIdeas = [
  {
    title: "Alykes Drosia",
    text: "חוף קרוב ונוח לחלקידה, מתאים ליום התאקלמות ויום ים רגוע.",
    image: images.alykesDrosia,
    href: maps.alykes
  },
  {
    title: "Ktiponisi",
    text: "אי קטן קרוב, מתאים כיום ים קצת יותר מיוחד אם מזג האוויר והים מאפשרים.",
    image: images.ktiponisi,
    href: maps.ktiponisi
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

const prepCards = [
  ["להזמין אוכל כשר מראש", "Chabad/Gostijo מציינים שקייטרינג כשר מגיע לכל יוון, בהזמנה של לפחות 3 ימי עבודה מראש."],
  ["לתאם עם המלון", "לבקש מראש מקרר קטן, אפשרות חימום למנות כפולות עטיפה, וכלים חד-פעמיים או אזור נקי לאוכל."],
  ["לבנות ערכת בוקר", "להזמין/להביא מוצרי בוקר סגורים: לחם/קרקרים, גבינות, יוגורטים, דגני בוקר, קפה, פירות וחטיפים."],
  ["שישי-שבת", "להפריד את ארוחות שישי ושבת מראש, ולבדוק זמני שבת באתונה/חלקידה לפני הנסיעה."]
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
      ["10:30", "הגעה לשדה", "להשאיר זמן לבידוק, אוכל קטן וקפה לפני הטיסה."],
      ["13:30", "טיסת Bluebird לאתונה", "נחיתה משוערת באתונה סביב 15:40."],
      ["16:30", "נסיעה לחלקידה", "מהשדה לחלקידה בדרך כלל סביב שעה עד שעה ורבע, תלוי תנועה."],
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
      ["קייטרינג כשר", externalLinks.kosherCatering, "להזמנה מראש"],
      ["טיילת חלקידה", maps.chalkida, "מקום טוב לערב ראשון"]
    ]
  },
  {
    number: 2,
    date: "יום שני, 17.08.2026",
    shortDate: "17.08",
    badge: "חלקידה",
    title: "Alykes Drosia וטיילת חלקידה",
    lead: "יום התאקלמות מסודר: בוקר כשר במלון, חוף Alykes Drosia, מנוחה, ואז ערב ליד הגשר והטיילת.",
    image: images.alykesDrosia,
    schedule: [
      ["בוקר", "ארוחת בוקר כשרה ובריכה", "יום ראשון מלא בלי נסיעות ארוכות. לתת לחופשה להתחיל לעבוד."],
      ["10:30", "חוף Alykes Drosia", "חוף מסודר, יפה ונוח ליום ים. לקחת מים, כובעים וקרם הגנה."],
      ["אחה\"צ", "מנוחה במלון", "שעה-שעתיים של שקט לפני יציאה לערב."],
      ["ערב", "הגשר והטיילת", "ארוחת ערב כשרה במלון ואז סיבוב ליד המים. האזור חי ונעים בערב."]
    ],
    focus: [
      ["חום אוגוסט", "עדיף חוף בבוקר או אחרי 16:30, עם הפסקת מזגן באמצע."],
      ["תמונה יפה", "הטיילת והמים של מיצר Euripus נותנים רקע מעולה לתמונות משפחתיות."],
      ["בלי לחץ", "זה יום פתיחה, אז השאירו מקום לשינויים לפי מצב הרוח."]
    ],
    links: [
      ["Alykes Drosia", maps.alykes, "חוף מומלץ באזור חלקידה"],
      ["טיילת חלקידה", maps.chalkida, "ניווט לערב"],
      ["המלון", externalLinks.hotel, "בדיקת פרטי המלון"]
    ]
  },
  {
    number: 3,
    date: "יום שלישי, 18.08.2026",
    shortDate: "18.08",
    badge: "ים ואוויה",
    title: "Ktiponisi או חוף נוסף",
    lead: "יום ים קצת יותר מיוחד סביב Ktiponisi: בוקר כשר במלון, יציאה לנקודת תצפית/חוף, וערב רגוע בחלקידה.",
    image: images.ktiponisi,
    schedule: [
      ["בוקר", "יציאה לכיוון Ktiponisi", "לבדוק מזג אוויר, רוח ודרכי גישה. אם לא מתאים, חוזרים לאופציית Alykes."],
      ["צהריים", "פיקניק כשר ליד הים", "לקחת אוכל סגור מהמלון וצידנית קטנה, כי באי/חוף לא כדאי לסמוך על פתרונות אוכל."],
      ["אחה\"צ", "מנוחה ובריכה", "חזרה למלון לפני השעות החמות."],
      ["ערב", "חלקידה בלילה", "ארוחת ערב כשרה במלון, קפה, גלידה וסיבוב קצר בטיילת."]
    ],
    focus: [
      ["יום גמיש", "זה יום שנועד להרגיש חופשה, לא רשימת משימות."],
      ["ציוד", "תיק קבוע לים יחסוך התארגנות: מגבות, מים, קרם הגנה, מטען וכסף קטן."],
      ["אופציה", "אם יש כוח, אפשר לבדוק חוף נוסף באזור ולבחור לפי רוח ותנועה."]
    ],
    links: [
      ["Ktiponisi", maps.ktiponisi, "אי קטן ליד החוף"],
      ["Alykes Drosia", maps.alykes, "תוכנית חלופית בטוחה"],
      ["חלקידה", maps.chalkida, "מרכז העיר"],
      ["המלון", maps.hotel, "חזרה למלון"]
    ]
  },
  {
    number: 4,
    date: "יום רביעי, 19.08.2026",
    shortDate: "19.08",
    badge: "אתונה",
    title: "אקרופוליס, פלאקה וסטארבקס",
    lead: "היום הגדול באתונה: יציאה מוקדמת מחלקידה, אקרופוליס לפני החום, סיבוב בפלאקה ומונסטיראקי, והפסקת Starbucks בעיר.",
    image: images.acropolisNight,
    schedule: [
      ["07:00", "יציאה מחלקידה", "להגיע לאתונה מוקדם. באוגוסט זה עושה הבדל גדול בחום ובעומסים."],
      ["09:00", "אקרופוליס", "כדאי להזמין כרטיסים מראש ולעלות עם מים, כובע ונעליים נוחות."],
      ["11:30", "פלאקה או מוזיאון האקרופוליס", "לבחור לפי החום: מוזיאון ממוזג או סיבוב קליל ברחובות."],
      ["14:00", "Starbucks ומנוחה", "קפה קר ומנוחה לפני המשך שיטוט או חזרה."],
      ["16:00", "אוכל כשר באתונה", "אפשר לאכול ב-Gostijo/Parakalo ליד בית חב״ד או לקחת ארוחה חזרה למלון."],
      ["אחה\"צ", "חזרה לחלקידה", "עדיף לצאת לפני פקקי ערב כבדים, אלא אם בוחרים לאכול ערב באתונה."]
    ],
    focus: [
      ["הזמנת כרטיסים", "לאקרופוליס מומלץ להזמין מראש ולבדוק את שעות הכניסה לשבוע שלכם."],
      ["חום ועומס", "אם יש גל חום, לשקול לקצר את החלק בחוץ ולהעדיף מוזיאון או קניון ממוזג."],
      ["Starbucks", "יש סניפים במרכז אתונה. הכי נוח לפתוח מפות באותו יום לפי המיקום שלכם."],
      ["כשר באתונה", "Gostijo היא מסעדה בשרית ו-Parakalo חלבית ליד בית חב״ד, לפי אתר חב״ד אתונה."]
    ],
    links: [
      ["אקרופוליס", maps.acropolis, "ניווט במפות"],
      ["כרטיסים לאקרופוליס", externalLinks.acropolisTickets, "אתר כרטיסים רשמי"],
      ["Starbucks Athens", maps.starbucks, "חיפוש סניף קרוב"],
      ["מסעדות כשרות", externalLinks.kosherRestaurants, "Gostijo ו-Parakalo"],
      ["Plaka", maps.plaka, "סיבוב אחרי האקרופוליס"]
    ]
  },
  {
    number: 5,
    date: "יום חמישי, 20.08.2026",
    shortDate: "20.08",
    badge: "שופינג",
    title: "Factory Outlet Airport ושופינג ליד השדה",
    lead: "יום קניות ב-Factory Outlet Airport באזור Peania, עם אפשרות להוסיף Designer Outlet Athens אם רוצים עוד.",
    image: images.shopping,
    schedule: [
      ["בוקר", "יציאה לכיוון Peania", "לצאת עם רשימת חנויות קצרה כדי לא להימרח יותר מדי."],
      ["צהריים", "Factory Outlet Airport", "קניות, מותגים, הפסקות קצרות ואוכל כשר שהבאתם."],
      ["אחה\"צ", "Designer Outlet או חזרה", "אם יש כוח אפשר להוסיף את Designer Outlet Athens/Smart Park, ואם לא חוזרים למלון."],
      ["ערב", "חלקידה רגועה", "ארוחת ערב כשרה במלון וסידור שקיות."]
    ],
    focus: [
      ["שופינג חכם", "להגדיר תקציב ולצלם איפה חניתם. זה מציל זמן בסוף יום קניות."],
      ["קרבה לשדה", "האאוטלט מתאים גם ליום החזרה, אבל יום נפרד מוריד לחץ מטיסה."],
      ["בדיקת שעות", "לפני הנסיעה לבדוק שעות פתיחה מעודכנות באתר האאוטלט."]
    ],
    links: [
      ["Factory Outlet Airport", maps.factoryOutlet, "אאוטלט ליד שדה התעופה"],
      ["Designer Outlet Athens", externalLinks.outlet, "אופציה נוספת"],
      ["שדה התעופה", maps.airport, "לבדיקת מרחקים"]
    ]
  },
  {
    number: 6,
    date: "יום שישי, 21.08.2026",
    shortDate: "21.08",
    badge: "פארק אתגרי",
    title: "Adventure Park Malakasa ושישי רגוע",
    lead: "יום פעילות ב-Adventure Park Malakasa בבוקר/צהריים, ואז חזרה מוקדמת למלון להכנות לארוחת שבת כשרה.",
    image: images.adventure,
    schedule: [
      ["בוקר", "יציאה ל-Malakasa", "פארק אתגרי עם אומגות, טיפוס ופעילויות. לפי האתר, ביקור יחידים לא דורש הזמנה מראש."],
      ["צהריים", "פיקניק כשר", "לקחת אוכל סגור מהמלון ולא לבנות על אוכל בפארק."],
      ["15:30", "חזרה למלון", "להשאיר זמן למקלחות, מנוחה וסידור ארוחת שבת."],
      ["ערב", "ארוחת שבת כשרה במלון", "ארוחה שהוזמנה מראש, עם בדיקת זמני שבת ותיאום חימום/שמירה מראש."]
    ],
    focus: [
      ["למי זה מתאים", "מעולה לילדים ונוער שאוהבים פעילות פיזית; פחות מתאים ליום שרוצים בו רק בריכה ושקט."],
      ["שישי", "לא למשוך את הפעילות מאוחר מדי, כדי לא להיכנס ללחץ לפני שבת."],
      ["גיבוי", "אם חם מדי, להפוך את היום לבריכה/חוף קרוב ולשמור את הפארק כאופציה."]
    ],
    links: [
      ["Adventure Park", externalLinks.adventurePark, "אתר הפארק"],
      ["ניווט ל-Malakasa", maps.adventurePark, "פתיחה במפות"],
      ["קייטרינג כשר", externalLinks.kosherCatering, "ארוחת שבת מראש"]
    ]
  },
  {
    number: 7,
    date: "יום שבת, 22.08.2026",
    shortDate: "22.08",
    badge: "יום אחרון מלא",
    title: "Blue Water Games או שבת רגועה",
    lead: "יום אחרון מלא: אם לא שומרים שבת - Blue Water Games או ים קרוב; אם שומרים שבת - יום רגוע במלון ובטיילת.",
    image: images.waterpark,
    schedule: [
      ["בוקר", "בחירה לפי שבת", "שומרים שבת: מלון, בריכה אם מתאים, הליכה רגלית. לא שומרים: Blue Water Games או חוף קרוב."],
      ["צהריים", "ארוחה כשרה במלון", "להחזיק מראש אוכל לשבת/יום אחרון, בלי תלות במסעדות."],
      ["אחה\"צ", "מנוחה וסידור מזוודות", "לבדוק משקל, נוזלים, דרכונים וכרטיסי טיסה."],
      ["ערב", "שקיעה אחרונה", "אחרי שבת/בערב: הליכה אחרונה על הטיילת ותמונה קבוצתית לסיום."]
    ],
    focus: [
      ["שבת או פעילות", "השארתי כאן שתי גרסאות כדי שהיום יעבוד גם אם תחליטו לשמור שבת וגם אם לא."],
      ["Blue Water Games", "נראה מתאים כפעילות מים קרובה, אבל כדאי לבדוק שעות פתיחה באותו שבוע."],
      ["לא לדחות אריזה", "עדיף לסיים את רוב האריזה בערב ולא בבוקר הטיסה."]
    ],
    links: [
      ["Blue Water Games", maps.blueWaterGames, "אטרקציית מים באזור חלקידה"],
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
      ["שופינג אחרון", "אם לא הייתם באאוטלט ביום 5, אפשר לשקול עצירה קצרה בלבד."],
      ["מסמכים", "דרכונים, כרטיסים, ביטוח, קבלות רכב ומטענים במקום אחד."]
    ],
    links: [
      ["שדה התעופה אתונה", maps.airport, "ניווט לשדה"],
      ["Factory Outlet Airport", maps.factoryOutlet, "אופציה בדרך"],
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
  const prepItems = prepCards
    .map(([title, text]) => html`
      <div>
        <h3>${title}</h3>
        <p>${text}</p>
      </div>
    `)
    .join("");

  return html`
    <div class="site-shell">
      ${topbar()}
      ${hero({
        eyebrow: "יוון בקצב של ים, עיר, שופינג ואוכל כשר",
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

        <section class="home-section split-panels">
          <article class="content-panel">
            <h2>תוכנית אוכל כשר</h2>
            <div class="prep-grid">${prepItems}</div>
          </article>
          <article class="content-panel">
            <h2>מקורות כשרים חשובים</h2>
            <div class="links-list">
              <a class="link-card" href="${externalLinks.kosherCatering}" target="_blank" rel="noreferrer">
                <strong>Kosher Catering</strong>
                <p>ארוחות כשרות עם משלוח לכל יוון, לפי חב״ד אתונה.</p>
              </a>
              <a class="link-card" href="${externalLinks.eKosher}" target="_blank" rel="noreferrer">
                <strong>E-Kosher</strong>
                <p>קניות אונליין, מוצרי בוקר, קייטרינג וארוחות מוכנות.</p>
              </a>
              <a class="link-card" href="${externalLinks.kosherRestaurants}" target="_blank" rel="noreferrer">
                <strong>מסעדות כשרות באתונה</strong>
                <p>Gostijo הבשרית ו-Parakalo החלבית ליד בית חב״ד.</p>
              </a>
            </div>
          </article>
        </section>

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
      <div class="meal-note">
        <span>שימו לב</span>
        <p>${meals.note}</p>
      </div>
    </div>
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
      תמונות: Wikimedia Commons, Unsplash ותמונות אישיות שנבחרו למסלול. מומלץ לבדוק שעות פתיחה, כשרות וכרטיסים סמוך לנסיעה.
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
