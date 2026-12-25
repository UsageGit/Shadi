/**
 * ============================================================
 *  VIVEK & DIVYA — BILINGUAL WEDDING CONFIGURATION (EN / MR)
 * ============================================================
 */
window.WEDDING_CONFIG = {
  // Default language on first visit: "en" or "mr"
  defaultLang: "en",

  // Shared URLs & core settings
  countdownISO: "2026-12-27T12:35:00+05:30",
  venueMapUrl: "https://maps.app.goo.gl/HtSY8JAgMmKYtMN79",
  musicSrc: "Tum Prem Ho - Reprise.mp3",

  // Auto-scroll speed in pixels per frame (~0.55 is slow, graceful & readable)
  autoScrollEnabled: true,
  autoScrollSpeed: 0.55,

  // Paste your deployed Google Apps Script Web App URL here for live Google Sheets RSVPs
  rsvpWebhookUrl: "",

  // Full bilingual content dictionary (formal, natural English & Marathi)
  i18n: {
    en: {
      pageTitle: "Vivek & Divya — Wedding Invitation",
      langSwitchLabel: "मराठी",
      langSwitchAria: "Switch website language to Marathi",
      musicAria: "Toggle background music",

      // Envelope splash
      envelopeHint: "Tap the seal to open",
      envelopeSkip: "Skip",
      envelopeAria: "Tap the seal to open the invitation",

      // Hero
      heroKicker: "TOGETHER WITH OUR FAMILIES",
      firstName1: "Vivek",
      firstName2: "Divya",
      weddingDateLongUpper: "SUNDAY, 27 DECEMBER 2026",
      saveTheDate: "Save the Date",
      scrollHint: "Scroll down to explore",

      // Invite card
      blessingLine: "With the blessings of the divine",
      inviteLine: "we cordially request your gracious presence at the wedding celebration of",
      relation1: "S/O Mr. Shankar & Mrs. Pramila More",
      relation2: "D/O Mr. Nimba & Mrs. Shubhangi Borale",
      weddingDateShort: "27th December 2026",
      weddingTime: "12:35 PM",
      venueName: "Shagun Lawns, Chalisgaon",
      venueNameUpper: "SHAGUN LAWNS, CHALISGAON",
      viewOnMap: "View on Map",

      // Events (3 ceremonies — Mehendi removed)
      eventsTitle: "Our Events",
      eventsSubtitle: "A sacred celebration, in three ceremonies",
      events: [
        {
          name: "Sakharpuda",
          side: "left",
          date: "26TH DECEMBER 2026",
          time: "5:15 PM",
          venue: "Shagun Lawns, Chalisgaon",
          note: "Traditional attire · Dhule Road, near Bypass Point",
          iconType: "rings",
          mapUrl: "https://maps.app.goo.gl/HtSY8JAgMmKYtMN79",
        },
        {
          name: "Haldi",
          side: "right",
          date: "26TH DECEMBER 2026",
          time: "6:15 PM",
          venue: "Shagun Lawns, Chalisgaon",
          note: "Yellow & ivory attire · Dhule Road, near Bypass Point",
          icon: "assets/images/event-haldi.jpg",
          mapUrl: "https://maps.app.goo.gl/HtSY8JAgMmKYtMN79",
        },
        {
          name: "Shaadi",
          side: "left",
          date: "27TH DECEMBER 2026",
          time: "12:35 PM",
          venue: "Shagun Lawns, Chalisgaon",
          note: "Dhule Road, near Bypass Point, Chalisgaon, Dist. Jalgaon",
          icon: "assets/images/event-shaadi.jpg",
          mapUrl: "https://maps.app.goo.gl/HtSY8JAgMmKYtMN79",
        },
      ],

      // Gallery (Real photo first + 3 watercolor couple scenes)
      galleryTitle: "Our Moments",
      gallerySubtitle: "Cherished frames as we step into forever",
      gallery: [
        { src: "assets/images/couple-real.jpg", caption: "Vivek & Divya" },
        { src: "assets/images/gallery-1.jpg", caption: "Hand in hand" },
        { src: "assets/images/gallery-2.jpg", caption: "The first dance" },
        { src: "assets/images/gallery-4.jpg", caption: "Golden hour" },
      ],

      // RSVP
      rsvpTitle: "Will you join us?",
      rsvpSubtitle: "Your gracious presence will be our greatest blessing",
      labelName: "Your Name",
      placeholderName: "Full name",
      labelPhone: "Phone Number",
      placeholderPhone: "+91 ...",
      labelAttend: "Will you be attending?",
      choiceYes: "Joyfully Yes",
      choiceNo: "Regretfully No",
      labelGuests: "Number of Guests",
      labelMessage: "Blessings & Wishes",
      placeholderMessage: "Share your warm blessings & wishes...",
      sendYes: "Send RSVP",
      sendNo: "Send my regrets",
      thanksTitle: "We look forward to welcoming you!",
      thanksText: (name, guests) =>
        `Thank you, ${name}. We have warmly noted ${guests} ${guests === 1 ? "guest" : "guests"}.`,
      regretsTitle: (name) => `We will sincerely miss you, ${name}.`,
      regretsText: "Would you like us to release a glowing wish lantern into the sky in your name?",
      sendLanternBtn: "Release in my name",
      editAnother: "Edit / Send another",
      friendFallback: "friend",
      regretLanternText: (name) => `With warm blessings from ${name}`,

      // Countdown
      countdownEyebrow: "Counting Down to",
      countdownForever: "Forever",
      cdDays: "Days",
      cdHours: "Hours",
      cdMins: "Minutes",
      cdSecs: "Seconds",

      // Footer
      farewellLine1: "Come with love. Stay with joy.",
      farewellLine2: "Bless our new beginning.",
      releaseWishBtn: "Release a Wish Lantern",
      wishes: [
        "May your home always be filled with warmth and laughter.",
        "Wishing you a lifetime of companionship and grace.",
        "May every sunrise bring peace and shared joy.",
        "Here is to endless harmony, love, and blessings.",
        "May your bond grow deeper with every passing year.",
        "Warmest wishes for a blessed journey together.",
      ],
      signoffNote: "With warm regards",
      familiesLine: "More Family, Kajgaon (Pimpri)",
      heartPrefix: "Made with",
      heartSuffix: "for our loved ones",
      footerCredit: "#VivekwedsDivya",
      creatorCredit: "Crafted by Prathmesh More · Class 9",
    },

    mr: {
      pageTitle: "विवेक व दिव्या — शुभविवाह निमंत्रण",
      langSwitchLabel: "English",
      langSwitchAria: "Switch website language to English",
      musicAria: "संगीत सुरू किंवा बंद करा",

      // Envelope splash
      envelopeHint: "निमंत्रण उघडण्यासाठी मुद्रेवर स्पर्श करा",
      envelopeSkip: "पुढे जा",
      envelopeAria: "निमंत्रण उघडण्यासाठी मुद्रेवर स्पर्श करा",

      // Hero
      heroKicker: "सस्नेह निमंत्रण · सहकुटुंब सहपरिवार",
      firstName1: "विवेक",
      firstName2: "दिव्या",
      weddingDateLongUpper: "रविवार, दि. २७ डिसेंबर २०२६",
      saveTheDate: "तारीख लक्षात ठेवा",
      scrollHint: "पुढे पाहण्यासाठी खाली स्क्रोल करा",

      // Invite card (concise, formal & gracefully balanced for mobile arch)
      blessingLine: "ईश्वरी कृपेने व वडीलधाऱ्यांच्या आशीर्वादाने",
      inviteLine: "यांच्या शुभविवाह सोहळ्यास आपणांस सहकुटुंब सहपरिवार मनःपूर्वक आमंत्रित करीत आहोत",
      relation1: "श्री. शंकर व सौ. प्रमिला मोरे यांचे सुपुत्र",
      relation2: "श्री. निंबा व सौ. शुभांगी बोराळे यांची सुकन्या",
      weddingDateShort: "रविवार, २७ डिसेंबर २०२६",
      weddingTime: "शुभमुहूर्त : दुपारी १२:३५ वा.",
      venueName: "शगुन लॉन्स, चाळीसगाव",
      venueNameUpper: "शगुन लॉन्स, चाळीसगाव, जि. जळगाव",
      viewOnMap: "नकाशावर पहा",

      // Events (3 ceremonies — Mehendi removed)
      eventsTitle: "मंगल सोहळे",
      eventsSubtitle: "तीन आनंदमयी सोहळ्यांची मंगलमय परंपरा",
      events: [
        {
          name: "साखरपुडा",
          side: "left",
          date: "२६ डिसेंबर २०२६",
          time: "सायं. ५:१५ वा.",
          venue: "शगुन लॉन्स, चाळीसगाव",
          note: "पारंपरिक पोशाख · धुळे रोड, बायपास पॉईंटजवळ",
          iconType: "rings",
          mapUrl: "https://maps.app.goo.gl/HtSY8JAgMmKYtMN79",
        },
        {
          name: "हळद",
          side: "right",
          date: "२६ डिसेंबर २०२६",
          time: "सायं. ६:१५ वा.",
          venue: "शगुन लॉन्स, चाळीसगाव",
          note: "पिवळ्या व पांढऱ्या रंगाचा पारंपरिक पोशाख · धुळे रोड, बायपास पॉईंटजवळ",
          icon: "assets/images/event-haldi.jpg",
          mapUrl: "https://maps.app.goo.gl/HtSY8JAgMmKYtMN79",
        },
        {
          name: "शुभविवाह",
          side: "left",
          date: "२७ डिसेंबर २०२६",
          time: "दुपारी १२:३५ वा.",
          venue: "शगुन लॉन्स, चाळीसगाव",
          note: "धुळे रोड, बायपास पॉईंटजवळ, चाळीसगाव, जि. जळगाव",
          icon: "assets/images/event-shaadi.jpg",
          mapUrl: "https://maps.app.goo.gl/HtSY8JAgMmKYtMN79",
        },
      ],

      // Gallery
      galleryTitle: "आठवणींचे क्षण",
      gallerySubtitle: "सप्तपदीपूर्वीचे काही प्रेमळ व मंगलमय क्षण",
      gallery: [
        { src: "assets/images/couple-real.jpg", caption: "चि. विवेक व चि.सौ.कां. दिव्या" },
        { src: "assets/images/gallery-1.jpg", caption: "हातात हात, आयुष्यभराची साथ" },
        { src: "assets/images/gallery-2.jpg", caption: "आनंदमयी नृत्यक्षण" },
        { src: "assets/images/gallery-4.jpg", caption: "सोनेरी संध्याकाळ" },
      ],

      // RSVP
      rsvpTitle: "उपस्थितीची नोंद",
      rsvpSubtitle: "आपली उपस्थिती हीच आमच्यासाठी अनमोल भेट आहे",
      labelName: "आपले शुभनाव",
      placeholderName: "संपूर्ण नाव लिहा",
      labelPhone: "संपर्क क्रमांक",
      placeholderPhone: "+91 ...",
      labelAttend: "आपण सोहळ्यास उपस्थित राहणार का?",
      choiceYes: "सस्नेह उपस्थित राहू",
      choiceNo: "असमर्थ आहोत",
      labelGuests: "एकूण पाहुण्यांची संख्या",
      labelMessage: "शुभाशीर्वाद व संदेश",
      placeholderMessage: "आपले शुभाशीर्वाद व सदिच्छा लिहा...",
      sendYes: "उपस्थिती नोंदवा",
      sendNo: "संदेश पाठवा",
      thanksTitle: "आपले मनःपूर्वक स्वागत करण्यास आम्ही उत्सुक आहोत!",
      thanksText: (name, guests) =>
        `मनःपूर्वक धन्यवाद, ${name}. आम्ही आपणासह एकूण ${guests} पाहुण्यांची सस्नेह नोंद केली आहे.`,
      regretsTitle: (name) => `आपली उणीव आम्हाला नक्कीच भासेल, ${name}.`,
      regretsText: "आपल्या नावाने शुभेच्छांचा एक तेजस्वी कंदील आकाशात सोडूया का?",
      sendLanternBtn: "माझ्या नावाने कंदील सोडा",
      editAnother: "माहिती बदला / पुन्हा नोंदवा",
      friendFallback: "स्नेही",
      regretLanternText: (name) => `${name} यांच्या शुभाशीर्वादांसह`,

      // Countdown
      countdownEyebrow: "आतुरता त्या मंगल क्षणाची",
      countdownForever: "शुभविवाह",
      cdDays: "दिवस",
      cdHours: "तास",
      cdMins: "मिनिटे",
      cdSecs: "सेकंद",

      // Footer
      farewellLine1: "आपली उपस्थिती, प्रेम व शुभाशीर्वाद",
      farewellLine2: "आमच्यासाठी अत्यंत मोलाचे आहेत.",
      releaseWishBtn: "शुभेच्छांचा कंदील सोडा",
      wishes: [
        "सुखी संसार आणि अखंड स्नेहाच्या हार्दिक शुभेच्छा.",
        "प्रत्येक पहाट आनंदी आणि प्रत्येक संध्याकाळ सुखद जावो.",
        "नवीन आयुष्याचा हा प्रवास प्रेम व विश्वासाने फुलो.",
        "एकमेकांच्या साथीने आयुष्य सदा समृद्ध व मंगलमय होवो.",
        "दोघांचे नाते निरंतर बहरत राहो, हीच ईश्वरचरणी प्रार्थना.",
        "भावी सहजीवनासाठी मनःपूर्वक शुभाशीर्वाद.",
      ],
      signoffNote: "आपलेच स्नेहांकित",
      familiesLine: "समस्त मोरे परिवार, कजगाव (पिंप्री)",
      heartPrefix: "आमच्या प्रियजनांसाठी",
      heartSuffix: "पूर्वक साकारलेले",
      footerCredit: "#VivekwedsDivya",
      creatorCredit: "निर्मिती : प्रथमेश मोरे · इयत्ता ९ वी",
    },
  },
};
