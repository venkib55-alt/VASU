// Comprehensive Dosha Nivarana Puja Ticket Prices, Step-by-Step Puja Process,
// Daily Batch Timings, Booking Process & Verified Official Temple Website Links

export interface OfficialBookingLink {
  label: string;
  url: string;
  authority: string;
}

export interface PujaTicketTier {
  tier: string;
  price: string;
  includes: string;
}

export interface PujaProcessStep {
  step: number;
  title: string;
  sanskritTerm: string;
  durationNote: string;
  details: string;
}

export interface PujaDetailedGuide {
  priceSummary: string;
  ticketTiers: PujaTicketTier[];
  timings: {
    dailySlots: string;
    reportingTime: string;
    bestMuhurta: string;
  };
  bookingProcess: {
    mode: string;
    steps: string[];
    requiredIdAndDocs: string;
    dressCode: string;
    advanceTip: string;
  };
  detailedProcess: PujaProcessStep[];
  officialLinks: OfficialBookingLink[];
}

export interface TempleSevaTicket {
  sevaName: string;
  price: string;
  notes: string;
}

export interface TempleBookingGuide {
  templeId: string;
  priceRangeBadge: string;
  darshanTimings: string;
  doshaPujaTimings: string;
  reportingGuidance: string;
  ticketPrices: TempleSevaTicket[];
  bookingMode: string;
  bookingSteps: string[];
  dressCodeAndId: string;
  officialLinks: OfficialBookingLink[];
  advisoryNote: string;
}

// Key format: `${doshaId}::${pujaIndex}`
export const DOSHA_PUJA_DETAILED_GUIDES: Record<string, PujaDetailedGuide> = {
  // 1. KALA SARPA DOSHA
  'kala-sarpa::0': {
    priceSummary: '₹500 – ₹5,000 (Temple Ticket) · ₹2,100 – ₹5,100 (Vedic Purohit Vidhi)',
    ticketTiers: [
      {
        tier: 'Standard Mandapam Ticket (Sri Kalahasti)',
        price: '₹500 / ₹750',
        includes: 'Group Rahu–Ketu Sarpa Dosha Sankalpam, temple-provided pooja tray (silver/tin Naga–Nagini pair, flowers, betel), and general darshan.',
      },
      {
        tier: 'Special Inner Mandapam Ticket (Sri Kalahasti)',
        price: '₹1,500 / ₹2,500',
        includes: 'Closer seating near the main sanctum corridor, silver Naga–Nagini idols, laddu prasadam, and expedited darshan queue.',
      },
      {
        tier: 'Antaralaya / Couple Special Ticket (Sri Kalahasti)',
        price: '₹5,000',
        includes: 'Prime inner mandapam seating for couple/family (as per Devasthanam rules), pure silver Nagas, special vastra, and priority Vayu Linga darshan.',
      },
      {
        tier: 'Individual Vedic Kaal Sarp Shanti (Trimbakeshwar)',
        price: '₹2,100 – ₹5,100',
        includes: '3-hour full Navagraha + Rahu–Ketu Havan & Rudrabhishekam performed by authorized Tamrapatradhari Purohits near Kushavarta Tirtha.',
      },
    ],
    timings: {
      dailySlots: '6:00 AM – 6:00 PM continuous hourly batches (Sri Kalahasti) · 6:30 AM – 11:30 AM (Trimbakeshwar morning muhurta)',
      reportingTime: 'Report 45–60 minutes before batch start with printed/digital ticket & original Govt ID.',
      bestMuhurta: 'Rahu Kalam daily, Amavasya, Nag Panchami, Tuesdays, Sundays, and Solar/Lunar Eclipses.',
    },
    bookingProcess: {
      mode: 'Online Portal + On-Spot Temple Counter',
      steps: [
        'Visit the official AP Govt Temple Portal (aptemple.ap.gov.in) or Sri Kalahasti official site (srikalahasthitemple.org) and select "Pratyaksha Seva Tickets".',
        'Choose "Rahu–Ketu Sarpa Dosha Nivarana Pooja", select your preferred ticket tier (₹500 to ₹5,000), date, and time slot.',
        'Sign in via Mobile OTP / Email, enter devotee full name, gotra/nakshatra (for sankalpam), and Govt ID number.',
        'Pay securely via UPI, Net Banking, or Card and download the QR-coded e-ticket (or buy directly at the Devasthanam counter inside the temple).',
        'For Trimbakeshwar Kaal Sarp Shanti, verify authorized Tamrapatradhari Purohit scheduling via trimbakeshwartrust.com / purohitsangh.org 7–15 days prior.',
      ],
      requiredIdAndDocs: 'Original Aadhaar Card, Passport, or Voter ID + printout/PDF of booking receipt.',
      dressCode: 'Traditional Indian attire: Dhoti/Kurta or formal trousers with shirt for men; Saree or Salwar-Kameez with dupatta for women.',
      advanceTip: 'On Amavasya, Sundays, and Eclipses, online slots fill up 7–14 days in advance—arrive early if opting for counter tickets.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Purification Bath & Entry Protocol',
        sanskritTerm: 'स्नानम् एवं शुद्धिः',
        durationNote: '20 mins prior',
        details: 'Take a head bath (or sacred dip at Swarnamukhi River / Kushavarta Tirtha), wear fresh traditional attire, and observe light sattvic fasting until Sankalpam completes.',
      },
      {
        step: 2,
        title: 'Sankalpam & Ganapati Smaranam',
        sanskritTerm: 'सङ्कल्पः एवं गणपति पूजा',
        durationNote: '10 mins',
        details: 'The temple priest invokes Lord Ganesha to clear obstacles and recites your name, Gotra, Janma Nakshatra, and Rashi while holding Akshata, flowers, and water.',
      },
      {
        step: 3,
        title: 'Kalasha Sthapana & Naga–Nagini Prana Pratishtha',
        sanskritTerm: 'कलश स्थापनम् एवं नाग आवाहनम्',
        durationNote: '15–20 mins',
        details: 'Silver/copper Naga–Nagini idols are placed on Navadhanya/black urad and energized with Rahu–Ketu and Ashtanaga Vedic mantras.',
      },
      {
        step: 4,
        title: 'Rahu–Ketu Archana & Homam / Abhishekam',
        sanskritTerm: 'राहु–केतु अर्चना एवं हवनम्',
        durationNote: '20–90 mins',
        details: 'Chanting of Rahu–Ketu Beeja Mantras, Navanaga Stotram, and offering of black sesame, raw milk, bilva leaves, and ghee ahutis (at Trimbakeshwar/Homam mandapas).',
      },
      {
        step: 5,
        title: 'Naga Visarjana, Hundi Samarpan & Main Darshan',
        sanskritTerm: 'विसर्जनम् एवं शिव दर्शनम्',
        durationNote: '15–30 mins',
        details: 'Consecrated Naga idols are placed respectfully in the temple Hundi (or immersed per tradition), followed by darshan of Lord Sri Kalahasteeswara / Trimbakeshwar.',
      },
      {
        step: 6,
        title: 'Post-Puja Dharmic Observance',
        sanskritTerm: 'पूजोत्तर नियमः',
        durationNote: 'Same day',
        details: 'Traditionally return straight home after Rahu–Ketu puja without visiting other temples en route, take a cleansing bath upon reaching home, and consume sattvic food.',
      },
    ],
    officialLinks: [
      { label: 'Sri Kalahasti Official Temple Portal', url: 'https://www.srikalahasthitemple.org', authority: 'AP Devasthanam' },
      { label: 'AP Govt Online Seva Booking', url: 'https://aptemple.ap.gov.in', authority: 'Govt of AP' },
      { label: 'Trimbakeshwar Devasthan Trust', url: 'https://trimbakeshwartrust.com', authority: 'Official Trust' },
    ],
  },
  'kala-sarpa::1': {
    priceSummary: '₹500 – ₹2,100 (Temple Rudrabhishekam) · ₹5,100 – ₹11,000 (Full Homam)',
    ticketTiers: [
      {
        tier: 'Garbhalaya / Sabhamandapam Rudrabhishekam',
        price: '₹500 – ₹2,100',
        includes: 'Vedic Sri Rudram Namakam-Chamakam recitation with Panchamrita, milk, and Bilva abhishekam to Jyotirlinga.',
      },
      {
        tier: 'Maha Rudrabhishekam + Naga Gayatri Homam',
        price: '₹5,100 – ₹11,000',
        includes: 'Ekadasa Rudram chanting by 3–5 Vedic ritviks, 108 Naga Gayatri & Maha Mrityunjaya ahutis, samagri, and prasadam.',
      },
    ],
    timings: {
      dailySlots: '5:30 AM – 11:30 AM (Morning Abhishekam) · 4:30 PM – 6:30 PM (Pradosham Rudrabhishekam)',
      reportingTime: 'Report 30 minutes prior to Abhishekam batch start.',
      bestMuhurta: 'Pradosham (Trayodashi twilight), Somavara (Mondays), Shravana month, and Maha Shivaratri.',
    },
    bookingProcess: {
      mode: 'Online Trust Portal + Temple Seva Counter',
      steps: [
        'Book Rudrabhishekam online via trimbakeshwartrust.com (₹2,100 online/sabhamandapam) or aptemple.ap.gov.in (Sri Kalahasti / Srisailam).',
        'Select date, morning Abhishekam batch, and enter family Gotra and Nakshatra details.',
        'For full Naga Gayatri Homam, reserve through the temple Yagashala office 5–10 days before the chosen Pradosham or Monday.',
        'Carry booking receipt and ID proof to the Abhishekam counter to collect Panchamrita and Bilva patra.',
      ],
      requiredIdAndDocs: 'Aadhaar / Passport + Seva Receipt.',
      dressCode: 'Traditional Dhoti-Angavastram (men) and Saree / traditional salwar (women) mandatory for Abhishekam.',
      advanceTip: 'Book Mondays in Shravana and Karthika months at least 2–3 weeks early.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Achamanam, Pranayama & Sankalpam',
        sanskritTerm: 'आचमनम् एवं सङ्कल्पः',
        durationNote: '10 mins',
        details: 'Inner purification and formal statement of intent seeking pacification of Kala Sarpa & planetary affliction through Lord Rudra’s grace.',
      },
      {
        step: 2,
        title: 'Ganapati & Kalasha Puja',
        sanskritTerm: 'गणपति एवं कलश पूजनम्',
        durationNote: '15 mins',
        details: 'Invocation of sacred rivers (Ganga, Yamuna, Godavari, Kaveri) into the copper Kalasha with mango leaves and coconut.',
      },
      {
        step: 3,
        title: 'Sri Rudram (Namakam & Chamakam) Abhishekam',
        sanskritTerm: 'श्रीरुद्राभिषेकः',
        durationNote: '45–60 mins',
        details: 'Sequential bathing of the Shivalinga with raw cow milk, curd, ghee, honey, sugarcane/jaggery, vibhuti, sandalwood, and pure water.',
      },
      {
        step: 4,
        title: 'Agni Sthapana & Naga Gayatri Ahutis',
        sanskritTerm: 'नाग गायत्री हवनम्',
        durationNote: '45 mins',
        details: '108 sacred ghee and Arka/Darbha samidha offerings into the consecrated fire with Naga Gayatri and Maha Mrityunjaya Mantras.',
      },
      {
        step: 5,
        title: 'Purnahuti, Bilva Archana & Vibhuti Prasadam',
        sanskritTerm: 'पूर्णाहुतिः एवं महाआरती',
        durationNote: '15 mins',
        details: 'Final Purnahuti offering with silk cloth and dry coconut, Maha Mangala Aarti, and receiving sanctified Vibhuti and Teertham.',
      },
    ],
    officialLinks: [
      { label: 'Trimbakeshwar Devasthan Trust', url: 'https://trimbakeshwartrust.com', authority: 'Official Trust' },
      { label: 'Srisailam AP TMS Portal', url: 'https://tms.ap.gov.in', authority: 'Govt of AP' },
    ],
  },

  // 2. KUJA / MANGLIK DOSHA
  'kuja-manglik::0': {
    priceSummary: '₹300 – ₹1,500 (Temple Archana/Bhat) · ₹2,500 – ₹5,500 (Full Bhat Puja + Homam)',
    ticketTiers: [
      {
        tier: 'Angaraka (Chevvai) Dosha Archana (Vaitheeswaran Koil)',
        price: '₹100 – ₹500',
        includes: 'Special red-vastram archana at Sri Angaraka shrine, Siddhamirtham holy bath protocol, and vibhuti-kumkum prasadam.',
      },
      {
        tier: 'Standard Bhat Puja (Mangalnath Temple, Ujjain)',
        price: '₹1,100 – ₹2,500',
        includes: 'Official temple receipt + cooling cooked rice (Bhat) Shivalinga lepanam, Mangala Shanti Sankalpam, and Panchamrita.',
      },
      {
        tier: 'Complete Kuja Shanti Homam + Bhat Puja',
        price: '₹3,100 – ₹5,500',
        includes: 'Bhat Puja + Khadira samidha Kuja Gayatri Homam (108/1008 ahutis), red masoor/toor dal danam samagri, and priest dakshina.',
      },
    ],
    timings: {
      dailySlots: '6:00 AM – 1:00 PM (Ujjain Bhat Puja — strictly morning to afternoon) · 6:00 AM – 12:30 PM & 4:00 PM – 8:30 PM (Vaitheeswaran Koil)',
      reportingTime: 'Arrive by 7:30 AM – 9:00 AM on Tuesdays (Mangalavara) for smooth Garbhalaya slot.',
      bestMuhurta: 'Tuesdays (Mangalavara), Angaraki Chaturthi, Krittika Nakshatra, and Skanda Shashti.',
    },
    bookingProcess: {
      mode: 'Temple Counter Ticket + Authorized Purohit Registration',
      steps: [
        'At Vaitheeswaran Koil, purchase the Angaraka Archana / Abhishekam receipt directly at the temple office counter (managed under Dharumai Adheenam & TN HR&CE guidelines).',
        'At Mangalnath Temple (Ujjain), obtain the official government-issued Bhat Puja receipt slip at the temple counter before starting the ritual.',
        'Coordinate your Tuesday morning slot with authorized temple priests; confirm whether cooked rice (Bhat), red cloth, and Khadira samidha are included.',
        'Check darshan updates and TN HR&CE services via hrce.tn.gov.in for Tamil Nadu shrines.',
      ],
      requiredIdAndDocs: 'Aadhaar / Photo ID + Birth Chart (optional for Sankalpam Gotra/Nakshatra).',
      dressCode: 'Traditional attire; wearing light red, orange, or white traditional cotton clothes is considered auspicious on Tuesdays.',
      advanceTip: 'At Mangalnath Ujjain, Bhat Puja is NOT performed after 4:00 PM (evening shringar hours)—always plan for morning.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Sacred Bath & Sankalpam',
        sanskritTerm: 'तीर्थ स्नानम् एवं सङ्कल्पः',
        durationNote: '20 mins',
        details: 'Bathe at Shipra River / Siddhamirtham Tank (or head bath at stay), take Sankalpam naming the native’s Gotra, Nakshatra, and Mars house placement.',
      },
      {
        step: 2,
        title: 'Ganapati, Gauri & Kalasha Puja',
        sanskritTerm: 'गणपति एवं कलश पूजनम्',
        durationNote: '15 mins',
        details: 'Establish a copper Kalasha draped in red cloth with mango leaves and coconut, invoking Lord Ganesha and Goddess Parvati.',
      },
      {
        step: 3,
        title: 'Panchamrita Abhishekam & Cooling Bhat Lepanam',
        sanskritTerm: 'पञ्चामृत अभिषेक एवं भात पूजनम्',
        durationNote: '35 mins',
        details: 'At Mangalnath, cool freshly cooked rice (Bhat) mixed with curd/sandalwood is reverently applied around the Shivalinga to pacify fiery Martian heat; at Vaitheeswaran Koil, red flowers and toor dal are offered to Angaraka.',
      },
      {
        step: 4,
        title: 'Mangala Stotram & Khadira Samidha Homam',
        sanskritTerm: 'मङ्गल गायत्री हवनम्',
        durationNote: '45 mins',
        details: 'Recitation of Rinamochaka Mangala Stotram and 108/1008 ahutis of Kuja Gayatri using Khadira (Acacia) twigs and cow ghee.',
      },
      {
        step: 5,
        title: 'Purnahuti, Rakta Vastra Danam & Prasadam',
        sanskritTerm: 'पूर्णाहुतिः एवं दानम्',
        durationNote: '15 mins',
        details: 'Complete Purnahuti, donate red masoor/toor dal, jaggery, and copper coin to priests/needy, and receive cooling sandalwood & kumkum prasadam.',
      },
    ],
    officialLinks: [
      { label: 'TN HR&CE Official Temple Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of TN' },
      { label: 'TN HR&CE Online E-Services', url: 'https://templedarshan.hrce.tn.gov.in', authority: 'Govt of TN' },
      { label: 'Mangalnath Temple Ujjain Guide', url: 'https://mangalnathmandirujjain.in', authority: 'Temple Resource' },
    ],
  },
  'kuja-manglik::1': {
    priceSummary: '₹400 – ₹1,200 (Subrahmanya Abhishekam) · ₹2,500 – ₹5,100 (Kumbha Vivaha Vidhi)',
    ticketTiers: [
      {
        tier: 'Subrahmanya Panchamrita Abhishekam',
        price: '₹400 – ₹1,200',
        includes: 'Panchamrita & Vibhuti Abhishekam to Lord Kartikeya (overlord of Mars) with Skanda Sashti chanting and prasadam.',
      },
      {
        tier: 'Symbolic Kumbha / Arka Vivaha Vidhi',
        price: '₹2,500 – ₹5,100',
        includes: 'Complete Vedic ceremony with consecrated earthen Kalasha (Kumbha) or Arka plant, priest dakshina, and mangala samagri.',
      },
    ],
    timings: {
      dailySlots: '6:30 AM – 11:30 AM (Morning Abhishekam & Shanti Muhurta)',
      reportingTime: 'Report 45 minutes prior to morning Abhishekam.',
      bestMuhurta: 'Tuesdays, Skanda Shashti, Krittika Nakshatra, and auspicious Vivaha Muhurta mornings.',
    },
    bookingProcess: {
      mode: 'Online State Portal (ITMS / HR&CE) + Temple Counter',
      steps: [
        'For Kukke Subrahmanya Panchamrita Abhishekam, log in to Karnataka ITMS portal (itms.kar.nic.in) and choose Kukke Shree Subrahmanya Temple.',
        'For Tamil Nadu Murugan / Thirumanancheri shrines, book via temple counter or check templedarshan.hrce.tn.gov.in.',
        'For Kumbha / Arka Vivaha, consult an experienced Vedic purohit or temple office 10–15 days prior to finalize an auspicious morning muhurta.',
      ],
      requiredIdAndDocs: 'Aadhaar / Govt ID + Janma Kundali (if Kumbha Vivaha is prescribed).',
      dressCode: 'Traditional attire (at Kukke Subrahmanya, men remove upper shirts inside the inner sanctum).',
      advanceTip: 'Perform Kumbha Vivaha only when a qualified Jyotishi confirms uncancelled severe Kuja Dosha.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Punyahavachanam & Ganapati Puja',
        sanskritTerm: 'पुण्याहवाचनम् एवं गणपति पूजा',
        durationNote: '20 mins',
        details: 'Sanctification of the mandapam and devotees with sacred kalasha water and invoking Lord Vigneshwara.',
      },
      {
        step: 2,
        title: 'Lord Subrahmanya Panchamrita Abhishekam',
        sanskritTerm: 'सुब्रह्मण्य पञ्चामृत अभिषेकः',
        durationNote: '35 mins',
        details: 'Abhishekam with milk, honey, sandalwood, and vibhuti while chanting Subrahmanya Ashtottara and Skanda Sashti Kavacham.',
      },
      {
        step: 3,
        title: 'Kumbha / Vishnu Invocation (When Prescribed)',
        sanskritTerm: 'कुम्भ विवाह संकल्पः',
        durationNote: '45 mins',
        details: 'Consecration of a decorated earthen Kalasha invoking Lord Vishnu, performing symbolic garland exchange and Vedic Mangalashtaka blessings.',
      },
      {
        step: 4,
        title: 'Visarjana, Ashirvadam & Sweet Pongal Prasadam',
        sanskritTerm: 'विसर्जनम् एवं आशीर्वादः',
        durationNote: '20 mins',
        details: 'Reverent immersion of the Kumbha in sacred water, receiving Vedic blessings for a joyous, harmonious marriage.',
      },
    ],
    officialLinks: [
      { label: 'Kukke Subrahmanya ITMS Portal', url: 'https://itms.kar.nic.in', authority: 'Govt of Karnataka' },
      { label: 'TN HR&CE Official Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of TN' },
    ],
  },

  // 3. PITRU DOSHA
  'pitru-dosha::0': {
    priceSummary: '₹2,500 – ₹4,500 (Tripindi Shraddha) · ₹7,500 – ₹15,000 (3-Day Narayan Nagbali)',
    ticketTiers: [
      {
        tier: 'Tripindi Shraddha (1-Day Vedic Ritual)',
        price: '₹2,500 – ₹4,500',
        includes: '1-day ancestral liberation rite for Brahma, Vishnu & Maheshwara Pindas, full samagri, darbha, and authorized purohit dakshina.',
      },
      {
        tier: 'Narayan Nagbali (3-Day Ritual — Standard Package)',
        price: '₹7,500 – ₹11,000',
        includes: 'All 3 days of Narayan Bali + Naga Bali rituals at Trimbakeshwar, complete samagri, wheat-flour pindas, gold/silver Naga pratima, and ritual guidance.',
      },
      {
        tier: 'Narayan Nagbali (3-Day Complete Family Package)',
        price: '₹12,000 – ₹15,000+',
        includes: '3-day individual family vidhi with senior Tamrapatradhari Purohit, full samagri, Brahma-Bhojana, and basic sattvic meals/stay coordination.',
      },
    ],
    timings: {
      dailySlots: 'Day 1: 7:00 AM – 12:30 PM · Day 2: 7:00 AM – 1:00 PM · Day 3: 6:30 AM – 11:30 AM (Concluding Ganesh & Punyahavachanam)',
      reportingTime: 'Arrive in Trimbakeshwar the evening before Day 1; report at 6:30 AM in fresh new traditional garments.',
      bestMuhurta: 'Specific Muhurta dates each month (check Panchangam—avoiding incompatible tithis), Amavasya, and Pitru Paksha.',
    },
    bookingProcess: {
      mode: 'Authorized Tamrapatradhari Purohit Booking (Advance Required)',
      steps: [
        'Check valid monthly Narayan Nagbali muhurta dates via Shree Kshetra Trimbakeshwar Purohit Sangh (purohitsangh.org) or official trust guidance (trimbakeshwartrust.com).',
        'Reserve your 3-day slot at least 15–30 days in advance (slots fill fast before Pitru Paksha and Amavasya).',
        'Confirm total dakshina and inclusions (samagri, gold Naga idol, Brahma-Bhojana, accommodation) in writing before travel.',
        'Bring new white Dhoti-Kurta (men) and new white/light saree (women—avoid black/green) as required for Day 1 Sankalpam.',
      ],
      requiredIdAndDocs: 'Aadhaar / Passport for all participating family members + ancestral names/Gotra list.',
      dressCode: 'Men: Fresh white Dhoti & Kurta/Gamcha; Women: Simple white/cream saree (no black/green clothing during ancestral rites).',
      advanceTip: 'Narayan Nagbali is performed ONLY at Trimbakeshwar Kshetra (near Ahilya-Godavari Sangam) and strictly spans 3 consecutive days.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Day 1: Kushavarta Snanam & Narayan Bali Sankalpam',
        sanskritTerm: 'प्रथम दिवसः — नारायण बलि',
        durationNote: 'Day 1 (4–5 hrs)',
        details: 'Holy dip at Kushavarta Tirtha, invoking Lord Vishnu, Brahma, Shiva, Yama, and Tatpurusha in five Kalashas, followed by Vedic Pinda offering and symbolic cremation of unfulfilled ancestral grievances.',
      },
      {
        step: 2,
        title: 'Day 2: Ekoddishta Shraddha & Nagbali Vidhi',
        sanskritTerm: 'द्वितीय दिवसः — नागबलि विधानम्',
        durationNote: 'Day 2 (4–5 hrs)',
        details: 'Shraddha offering of 16 Pindas for ancestral peace followed by Nagbali—reverent atonement for any past karmic harm to serpents using a consecrated dough/metal Naga form.',
      },
      {
        step: 3,
        title: 'Day 3: Punyahavachanam, Ganapati Puja & Naga Pratishtha',
        sanskritTerm: 'तृतीय दिवसः — नाग प्रतिष्ठा एवं पूर्णाहुतिः',
        durationNote: 'Day 3 (3–4 hrs)',
        details: 'Complete purification of the family, installation/worship of a sacred golden Naga idol for prosperity and progeny blessings, and concluding Havan.',
      },
      {
        step: 4,
        title: 'Brahma-Bhojana, Danam & Trimbakeshwar Darshan',
        sanskritTerm: 'ब्रह्मभोजनम् एवं ज्योतिर्लिङ्ग दर्शनम्',
        durationNote: 'Day 3 Noon',
        details: 'Offering sattvic Annadanam (Brahma-Bhojana) and clothes/vessels to Vedic priests, followed by final darshan of Sri Trimbakeshwar Jyotirlinga.',
      },
    ],
    officialLinks: [
      { label: 'Trimbakeshwar Devasthan Trust', url: 'https://trimbakeshwartrust.com', authority: 'Official Trust' },
      { label: 'Trimbakeshwar Purohit Sangh', url: 'https://www.purohitsangh.org', authority: 'Authorized Purohits' },
      { label: 'Bihar Tourism Gaya Pinda Daan Guide', url: 'https://tourism.bihar.gov.in', authority: 'Govt of Bihar' },
    ],
  },
  'pitru-dosha::1': {
    priceSummary: '₹500 – ₹1,500 (Amavasya Tarpanam) · ₹2,500 – ₹5,000 (Rameswaram Thila Homam)',
    ticketTiers: [
      {
        tier: 'Agni Theertham Tila Tarpanam & Pinda Daan',
        price: '₹500 – ₹1,500',
        includes: 'Guided seaside Tila Tarpanam with black sesame, darbha grass, rice pindas, and ancestral Sankalpam.',
      },
      {
        tier: 'Rameswaram Full Thila Homam',
        price: '₹2,500 – ₹5,000',
        includes: 'Vedic Pitru Shanti Agni Homam with black sesame, cow ghee, rice-ball offerings, and 22-Well Snanam coordination.',
      },
      {
        tier: '22 Sacred Wells (Theertham) Temple Ticket',
        price: '₹25 (Official HR&CE Counter)',
        includes: 'Official temple bath ticket for all 22 sacred wells inside Sri Ramanathaswamy Temple.',
      },
    ],
    timings: {
      dailySlots: '5:00 AM – 12:00 PM (Agni Theertham Tarpanam & Thila Homam) · 5:00 AM – 6:00 AM (Sphatika Linga Mani Darshan)',
      reportingTime: 'Arrive at Agni Theertham beach by 6:00 AM on fasting stomach.',
      bestMuhurta: 'Every Amavasya (especially Aadi, Thai & Mahalaya Amavasya) and Solar Ingress (Sankranti).',
    },
    bookingProcess: {
      mode: 'Temple HR&CE Counter (Theertham/Darshan) + Authorized Tirtha Purohit',
      steps: [
        'For Mani Darshan (₹50) and 22-Well Snanam (₹25), purchase official receipts at Sri Ramanathaswamy Temple HR&CE counters or check templedarshan.hrce.tn.gov.in.',
        'Perform Agni Theertham sea dip and Tila Tarpanam / Thila Homam in the morning through recognized Rameswaram Tirtha Purohits (confirm total cost upfront).',
        'After Thila Homam, take the 22-Well Snanam inside the temple, change into fresh dry clothes, and proceed for Ramanathaswamy Darshan.',
      ],
      requiredIdAndDocs: 'Aadhaar / Photo ID + names of three generations of departed ancestors (Pitru/Matru Vamsa).',
      dressCode: 'Traditional Dhoti / Saree; carry a spare set of completely dry clothes to change into after the 22-Well Snanam.',
      advanceTip: 'On Aadi & Thai Amavasya, reach Rameswaram a day early and book Sphatika Linga Mani Darshan (5:00–6:00 AM).',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Agni Theertham Sea Dip & Sankalpam',
        sanskritTerm: 'अग्नि तीर्थ स्नानम् एवं सङ्कल्पः',
        durationNote: '20 mins',
        details: 'Take a holy dip in the calm eastern sea at Agni Theertham facing sunrise, reciting ancestral gratitude prayers.',
      },
      {
        step: 2,
        title: 'Tila Tarpanam & Pinda Samarpan',
        sanskritTerm: 'तिल तर्पणम् एवं पिण्ड दानम्',
        durationNote: '35 mins',
        details: 'Wearing a Darbha Pavitram ring, offer sanctified water mixed with black sesame seeds (Krishna Tila) invoking Pitru Devatas and Vasu-Rudra-Aditya.',
      },
      {
        step: 3,
        title: 'Thila Homam (Sacred Sesame Fire Offering)',
        sanskritTerm: 'तिल होमम्',
        durationNote: '45–60 mins',
        details: 'Offer black sesame, cooked rice, and cow ghee into the consecrated Homa Agni with Vedic Purusha Suktam and Pitru Suktam mantras.',
      },
      {
        step: 4,
        title: '22 Sacred Wells Snanam & Ramanathaswamy Darshan',
        sanskritTerm: 'द्वाविंशति तीर्थ स्नानम् एवं दर्शनम्',
        durationNote: '45 mins',
        details: 'Bathe at all 22 sacred temple wells inside the corridor, change into dry attire, and seek darshan of Lord Ramanathaswamy & Parvatavardhini.',
      },
      {
        step: 5,
        title: 'Annadanam & Feeding Crows/Cows',
        sanskritTerm: 'अन्नदानम् एवं काकबलि',
        durationNote: '15 mins',
        details: 'Offer cooked sesame-rice to crows/cows and sponsor Annadanam to complete ancestral satisfaction.',
      },
    ],
    officialLinks: [
      { label: 'TN HR&CE Official Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of TN' },
      { label: 'TN HR&CE Online E-Services', url: 'https://templedarshan.hrce.tn.gov.in', authority: 'Govt of TN' },
      { label: 'Gaya Vishnupad Bihar Tourism', url: 'https://tourism.bihar.gov.in', authority: 'Govt of Bihar' },
    ],
  },

  // 4. RAHU & KETU GRAHA DOSHA
  'rahu-ketu::0': {
    priceSummary: '₹100 – ₹500 (Thirunageswaram Milk Abhishekam) · ₹500 – ₹5,000 (Sri Kalahasti)',
    ticketTiers: [
      {
        tier: 'Rahu Kalam Milk Abhishekam Ticket (Thirunageswaram)',
        price: '₹100 – ₹500',
        includes: 'Entry for the celebrated Rahu Kalam milk abhishekam at Sri Rahu Bhagavan sanctum (milk turns sacred blue over the idol) + Archana.',
      },
      {
        tier: 'Rahu Kalam Durga Kumkumarchana (Kanaka Durga / Local Devi)',
        price: '₹200 – ₹500',
        includes: 'Rahu Kalam Lemon-Ghee Deepam (Elumichai Deepam) + Durga Ashtottara Kumkumarchana and kumkum prasadam.',
      },
      {
        tier: 'Sri Kalahasti Rahu–Ketu Pooja',
        price: '₹500 / ₹750 / ₹1,500 / ₹2,500 / ₹5,000',
        includes: 'Full Rahu–Ketu Sarpa Dosha Sankalpam inside temple mandapam with Naga–Nagini pair and darshan.',
      },
    ],
    timings: {
      dailySlots: 'Rahu Kalam daily — Sun: 4:30–6:00 PM · Mon: 7:30–9:00 AM · Tue: 3:00–4:30 PM · Wed: 12:00–1:30 PM · Thu: 1:30–3:00 PM · Fri: 10:30–12:00 PM · Sat: 9:00–10:30 AM',
      reportingTime: 'Arrive 45–60 minutes BEFORE Rahu Kalam starts at Thirunageswaram for milk abhishekam queue.',
      bestMuhurta: 'Sundays (4:30–6:00 PM) & Tuesdays (3:00–4:30 PM) during Rahu Kalam, and Rahu–Ketu Peyarchi.',
    },
    bookingProcess: {
      mode: 'Temple HR&CE Counter + AP Online Portal (for Sri Kalahasti / Vijayawada)',
      steps: [
        'For Thirunageswaram, purchase the official HR&CE Milk Abhishekam ticket at the temple counter 45 minutes before the day’s Rahu Kalam window (verify timings on hrce.tn.gov.in).',
        'For Kanaka Durga Rahu Kalam Kumkumarchana, book online at kanakadurgamma.org under Seva Tickets.',
        'For Sri Kalahasti, book online via aptemple.ap.gov.in or srikalahasthitemple.org.',
      ],
      requiredIdAndDocs: 'Aadhaar / Govt ID + booking receipt (for online sevas).',
      dressCode: 'Traditional attire (blue/yellow or white garments preferred; no shorts or sleeveless attire).',
      advanceTip: 'At Thirunageswaram, Sunday Rahu Kalam (4:30–6:00 PM) draws the heaviest crowd—reach by 3:15 PM.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Temple Darshan of Main Shiva & Ganapati',
        sanskritTerm: 'मुख्य देव दर्शनम्',
        durationNote: '15 mins',
        details: 'First worship Lord Ganesha (Adhi-Devata of Ketu) and Lord Naganathaswamy before entering the Rahu Bhagavan sanctum.',
      },
      {
        step: 2,
        title: 'Rahu Kalam Sankalpam & Blue Cloth Offering',
        sanskritTerm: 'राहु काल सङ्कल्पः',
        durationNote: '10 mins',
        details: 'Offer black gram (ulundhu), mandarai/blue flowers, and blue vastram while reciting your Name, Gotra, and Janma Nakshatra.',
      },
      {
        step: 3,
        title: 'Sacred Milk Abhishekam to Rahu Bhagavan',
        sanskritTerm: 'दुग्धाभिषेकः',
        durationNote: '25 mins',
        details: 'Priests pour pure raw cow milk over Rahu Bhagavan and His consorts Nagavalli & Nagakanni during Rahu Kalam while chanting Rahu Gayatri.',
      },
      {
        step: 4,
        title: 'Durga Lemon-Ghee Deepam & Prasadam',
        sanskritTerm: 'दुर्गा दीपार्चनम्',
        durationNote: '15 mins',
        details: 'Light two inverted lemon-cup cow ghee lamps before Goddess Durga (Adhi-Devata of Rahu), pray for clarity, and receive sanctified milk/kumkum prasadam.',
      },
    ],
    officialLinks: [
      { label: 'TN HR&CE Official Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of TN' },
      { label: 'Kanaka Durga Official Portal', url: 'https://kanakadurgamma.org', authority: 'AP Devasthanam' },
      { label: 'Sri Kalahasti Official Portal', url: 'https://www.srikalahasthitemple.org', authority: 'AP Devasthanam' },
    ],
  },
  'rahu-ketu::1': {
    priceSummary: '₹1,500 – ₹3,000 (Temple Chandi Homam Ticket) · ₹5,100 – ₹11,000 (Individual Homam)',
    ticketTiers: [
      {
        tier: 'Temple Group Chandi Homam Seva (Kanaka Durga / Srisailam)',
        price: '₹1,500 – ₹3,000',
        includes: 'Participation in daily/scheduled temple Chandi Homam with couple Sankalpam, kumkum, silk vastra, and laddu prasadam.',
      },
      {
        tier: 'Combined Ganapati + Durga Saptashati Homam',
        price: '₹5,100 – ₹11,000',
        includes: 'Dedicated Vedic Ganapati Homam (for Ketu) + Navarna / Chandi Homam (for Rahu) with complete samagri and ritvik dakshina.',
      },
    ],
    timings: {
      dailySlots: '7:00 AM – 10:30 AM (Morning Yagashala Chandi & Ganapati Homam)',
      reportingTime: 'Report at the Yagashala counter by 6:45 AM.',
      bestMuhurta: 'Ashtami, Navami, Sankashti Chaturthi, Tuesdays, and Fridays.',
    },
    bookingProcess: {
      mode: 'Official Devasthanam Portal Online Booking',
      steps: [
        'Visit kanakadurgamma.org (Vijayawada) or tms.ap.gov.in (Srisailam) and navigate to Arjitha Sevas -> Chandi Homam.',
        'Select date, enter couple/devotee names and ID details, and complete UPI/Card payment.',
        'Download the Seva ticket and arrive at the temple Yagashala counter 30 minutes prior to Homam start.',
      ],
      requiredIdAndDocs: 'Original Aadhaar / Govt ID + e-Seva receipt.',
      dressCode: 'Traditional Dhoti-Kurta / Saree (red, maroon, or yellow attire is auspicious for Devi Homam).',
      advanceTip: 'Book Ashtami and Navaratri Chandi Homam tickets 30–60 days ahead as quotas sell out quickly.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Ganapati Atharvashirsha & Ketu Shanti',
        sanskritTerm: 'गणपति होमम् (केतु शान्ति)',
        durationNote: '40 mins',
        details: 'Invoke Lord Ganesha with 21 Durva blades and modak ahutis to harmonize Ketu’s subtle karmic energies.',
      },
      {
        step: 2,
        title: 'Kalasha & Sri Chakra / Durga Avahanam',
        sanskritTerm: 'दुर्गा आवाहनम्',
        durationNote: '25 mins',
        details: 'Establish the Devi Kalasha adorned with red silk, turmeric, kumkum, and hibiscus flowers.',
      },
      {
        step: 3,
        title: 'Durga Saptashati / Navarna Mantra Ahutis',
        sanskritTerm: 'चण्डी हवनम् (राहु शान्ति)',
        durationNote: '75–90 mins',
        details: 'Sacred chanting of Durga Saptashati verses and Navarna Mantra with cow ghee, payasam, and herbal havan samagri ahutis.',
      },
      {
        step: 4,
        title: 'Maha Purnahuti, Kumkumarchana & Devi Darshan',
        sanskritTerm: 'महापूर्णाहुतिः एवं दर्शनम्',
        durationNote: '25 mins',
        details: 'Offer silk saree/vastra and dry coconut into Purnahuti, receive raksha thread and kumkum prasadam, followed by main Devi Darshan.',
      },
    ],
    officialLinks: [
      { label: 'Kanaka Durga Official Seva Booking', url: 'https://kanakadurgamma.org', authority: 'AP Devasthanam' },
      { label: 'AP Temple Management Services', url: 'https://tms.ap.gov.in', authority: 'Govt of AP' },
    ],
  },

  // 5. SHANI SADE SATI & DHAIYA DOSHA
  'shani-sade-sati::0': {
    priceSummary: '₹50 – ₹500 (Temple Archana / Tailabhishekam) · ₹1,500 – ₹3,500 (Shani Shanti Homam)',
    ticketTiers: [
      {
        tier: 'Thirunallar Saneeswara Archana & Ellu Deepam',
        price: '₹50 – ₹300',
        includes: 'Special Archana ticket at Sri Saneeswara Bhagavan sanctum, sesame-oil lamp offering, and vibhuti prasadam.',
      },
      {
        tier: 'Shani Shingnapur Tailabhishekam & Shanti Puja',
        price: '₹201 – ₹1,100',
        includes: 'Official trust-guided sesame oil offering, blue cloth, black sesame-urad offering, and Shani Stotram Sankalpam.',
      },
      {
        tier: 'Complete Shani Shanti Homam (Sade Sati Relief)',
        price: '₹2,100 – ₹4,500',
        includes: 'Shami samidha Agni Homam (108/1008 Shani mantra ahutis), Tailabhishekam, and black sesame/iron/blanket danam protocol.',
      },
    ],
    timings: {
      dailySlots: 'Thirunallar: 6:00 AM – 12:30 PM & 4:30 PM – 8:30 PM (Saturdays open from 5:00 AM) · Shani Shingnapur: Open 24 Hours (Aarti at 4:30 AM & 6:30 PM)',
      reportingTime: 'Reach Thirunallar Nala Theertham by 6:00 AM on Saturdays for peaceful bath & darshan.',
      bestMuhurta: 'Saturdays (Shanivara), Shani Trayodashi, Shani Amavasya, and Shani Peyarchi (Saturn transit).',
    },
    bookingProcess: {
      mode: 'Official Temple Counter + Trust Information Portals',
      steps: [
        'For Thirunallar, check live festival/darshan updates on thirunallarutemple.org; purchase Archana/Special Darshan (₹50–₹200) directly at the temple counter.',
        'For Shani Shingnapur, check guidelines on shanidev.com and perform donations/abhishekam strictly via official trust counters inside the complex (avoid third-party brokers).',
        'For a dedicated Shani Shanti Homam, schedule with the temple office/authorized Vedic purohit 5–7 days prior to Saturday or Shani Amavasya.',
      ],
      requiredIdAndDocs: 'Aadhaar / Photo ID (required for special queues/stay bookings).',
      dressCode: 'Clean traditional attire (avoid black clothes at Thirunallar after Nala Theertham bath; donate old footwear/clothes outside if desired, never inside the tank).',
      advanceTip: 'At Thirunallar, do NOT leave clothes in Nala Theertham water—use designated bins and bathe respectfully before entering Sri Dharbaranyeswarar shrine first.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Nala Theertham Holy Bath (Thirunallar)',
        sanskritTerm: 'नल तीर्थ स्नानम्',
        durationNote: '20 mins',
        details: 'Apply a drop of sesame oil on the crown, take a purifying bath at Nala Theertham (or head bath at home/stay), and put on fresh dry traditional attire.',
      },
      {
        step: 2,
        title: 'Dharbaranyeswarar Shiva & Ganapati Worship',
        sanskritTerm: 'शिव एवं गणेश वन्दना',
        durationNote: '15 mins',
        details: 'Always worship Lord Ganesha and Lord Shiva (Dharbaranyeswarar) first before approaching Lord Saneeswara’s sanctum.',
      },
      {
        step: 3,
        title: 'Tailabhishekam & Ellu Deepam Lighting',
        sanskritTerm: 'तैलाभिषेक एवं तिल दीपम्',
        durationNote: '25 mins',
        details: 'Offer pure black sesame oil (Til Tel), tie whole black sesame in a clean blue cotton cloth soaked in sesame oil, and light the Ellu Deepam with devotion.',
      },
      {
        step: 4,
        title: 'Dasaratha Kruta Shani Stotram & Shami Ahutis',
        sanskritTerm: 'शनि स्तोत्र पारायणम्',
        durationNote: '20–45 mins',
        details: 'Chant Dasaratha Kruta Shani Stotram and Neelaanjana Samabhasam Mantra (with Shami twig ahutis if performing Homam).',
      },
      {
        step: 5,
        title: 'Humble Danam & Ethical Vow',
        sanskritTerm: 'शनि दानम् एवं धर्म संकल्पः',
        durationNote: '15 mins',
        details: 'Offer sesame rice (Ellu Sadam), black urad, or warm meals to elderly/workers and resolve to walk in truthfulness and patience.',
      },
    ],
    officialLinks: [
      { label: 'Thirunallar Devasthanam Official Site', url: 'https://thirunallarutemple.org', authority: 'Puducherry Devasthanam' },
      { label: 'Shani Shingnapur Official Trust', url: 'https://www.shanidev.com', authority: 'Official Trust' },
    ],
  },
  'shani-sade-sati::1': {
    priceSummary: '₹250 – ₹1,100 (Hanuman Vada Mala / Sindoor Seva) · ₹2,100 – ₹4,500 (Sundarakanda Parayanam)',
    ticketTiers: [
      {
        tier: 'Hanuman Betel Leaf / Vada Mala Seva',
        price: '₹250 – ₹1,100',
        includes: 'Fresh 108 betel-leaf garland (Vethalai Malai) or black-gram Vada Mala offering to Lord Hanuman with Archana and prasadam.',
      },
      {
        tier: 'Guided Sundarakanda Parayanam & Archana',
        price: '₹2,100 – ₹4,500',
        includes: 'Vedic chanting of key Sundarakanda sargas (or complete 68-sarga group parayanam), Rama Pattabhishekam archana, and sweet prasadam.',
      },
    ],
    timings: {
      dailySlots: '6:00 AM – 11:30 AM & 5:00 PM – 8:00 PM (Tuesdays & Saturdays)',
      reportingTime: 'Report 30 minutes before morning or twilight Aarti.',
      bestMuhurta: 'Saturdays, Tuesdays, Moola Nakshatra, and Hanuman Jayanti.',
    },
    bookingProcess: {
      mode: 'Temple Counter Seva Ticket + Local/State Portals',
      steps: [
        'Book Vada Mala or Betel Garland Seva at any prominent Anjaneya/Hanuman temple counter 1–3 days before Saturday.',
        'For Tirumala / AP temples (like Sri Bedi Anjaneya Swamy), check official schedules on ttdevasthanams.ap.gov.in or aptemple.ap.gov.in.',
        'For Tamil Nadu Anjaneya temples (Namakkal, Suchindram, Sholinghur), check templedarshan.hrce.tn.gov.in.',
      ],
      requiredIdAndDocs: 'Aadhaar / Photo ID for online portal bookings.',
      dressCode: 'Traditional attire (clean orange, yellow, or white clothes preferred).',
      advanceTip: 'Saturdays are busy for Vada Mala preparation—reserve your garland ticket by Thursday evening.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Sri Rama Smaranam & Sankalpam',
        sanskritTerm: 'श्रीराम स्मरणम् एवं सङ्कल्पः',
        durationNote: '10 mins',
        details: 'Invoke Lord Sri Rama and Mother Sita first (since Lord Hanuman delights above all in Rama Nama) and state your prayer for Sade Sati protection.',
      },
      {
        step: 2,
        title: 'Sindoor-Jasmine Taila & Vada/Betel Mala Alankaram',
        sanskritTerm: 'सिन्दूर एवं वडमाला अलङ्कारः',
        durationNote: '25 mins',
        details: 'Priests adorn Lord Hanuman with sindoor, tulasi garland, and the devotee’s Vada Mala or 108 betel-leaf garland.',
      },
      {
        step: 3,
        title: 'Sundarakanda Parayanam & Hanuman Chalisa',
        sanskritTerm: 'सुन्दरकाण्ड पारायणम्',
        durationNote: '60–120 mins',
        details: 'Recite Valmiki Ramayana’s Sundarakanda (or 7/11 repetitions of Hanuman Chalisa) invoking fearless strength and Shani relief.',
      },
      {
        step: 4,
        title: 'Mangala Aarti & Prasadam Distribution',
        sanskritTerm: 'आरती एवं प्रसाद वितरणम्',
        durationNote: '15 mins',
        details: 'Receive sacred sindoor tilak and share vada/jaggery-gram prasadam with devotees and needy persons.',
      },
    ],
    officialLinks: [
      { label: 'TN HR&CE Online E-Services', url: 'https://templedarshan.hrce.tn.gov.in', authority: 'Govt of TN' },
      { label: 'AP Govt Temple Seva Portal', url: 'https://aptemple.ap.gov.in', authority: 'Govt of AP' },
    ],
  },

  // 6. SARPA / NAGA DOSHA
  'sarpa-naga::0': {
    priceSummary: '₹500 – ₹600 (Ashlesha Bali) · ₹3,200 – ₹4,200 (2-Day Sarpa Samskara at Kukke)',
    ticketTiers: [
      {
        tier: 'Ashlesha Bali Pooja (Kukke Subrahmanya)',
        price: '₹500 – ₹600',
        includes: '1-day sacred Sarpa Mandala worship, Ashlesha Bali Sankalpam, temple prasadam, and Subrahmanya darshan.',
      },
      {
        tier: 'Sarpa Samskara (2-Day Seva at Kukke Subrahmanya)',
        price: '₹3,200 – ₹4,200',
        includes: '2-day complete Vedic ritual for up to 4 family members (per temple rules), full puja materials, meals/prasadam during seva, and Naga Pratishtha.',
      },
      {
        tier: 'Noorum Palum / Ayilyam Seva (Mannarasala)',
        price: '₹150 – ₹1,500',
        includes: 'Turmeric, rice flour, tender coconut & milk offering to Lord Nagaraja in the sacred Kerala forest kavu.',
      },
    ],
    timings: {
      dailySlots: 'Ashlesha Bali: 7:00 AM, 9:00 AM & 10:30 AM batches · Sarpa Samskara: Day 1 reporting 7:30 AM – 8:30 AM; Day 2 reporting 5:30 AM',
      reportingTime: 'For Sarpa Samskara, reach Kukke Subrahmanya the previous evening and verify your online receipt at the Seva Counter by 7:00 AM.',
      bestMuhurta: 'Ashlesha (Ayilyam) Nakshatra every month, Subrahmanya Shashti, Nag Panchami, and Tuesdays.',
    },
    bookingProcess: {
      mode: 'Online Advance Mandatory (Sarpa Samskara) · Online + Counter (Ashlesha Bali)',
      steps: [
        'Visit the official Karnataka Government ITMS portal (itms.kar.nic.in) and select "Kukke Shree Subrahmanya Temple".',
        'For Sarpa Samskara, choose an available 2-day date slot (note: NOT performed on Ekadashi, Shivaratri, Solar/Lunar Eclipses, or annual Jatra days).',
        'Register devotee details with Aadhaar/ID proof, pay online, and print the official ITMS Seva Confirmation.',
        'Book temple guest rooms simultaneously at karnatakatemplesaccommodation.com.',
        'For Mannarasala Noorum Palum or Ayilyam Sevas, check official schedules and trust guidance at mannarasala.org.',
      ],
      requiredIdAndDocs: 'Original Aadhaar / Passport + Printed ITMS Seva Ticket.',
      dressCode: 'Strict traditional attire: Men must wear Dhoti/Panche and remove shirts/vests inside the inner sanctum; women in Saree or traditional Churidar.',
      advanceTip: 'Sarpa Samskara is strictly online advance booking—book 30–60 days in advance; do NOT pay unofficial agents.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Kumaradhara River Snanam & Adi Subrahmanya Darshan',
        sanskritTerm: 'कुमारधारा स्नानम्',
        durationNote: 'Day 1 Early Morning',
        details: 'Take a holy dip in the Kumaradhara River, change into clean traditional attire, and pay respects at Adi Subrahmanya.',
      },
      {
        step: 2,
        title: 'Sarpa Mandala Drawing & Sankalpam',
        sanskritTerm: 'सर्प मण्डल रचना एवं सङ्कल्पः',
        durationNote: 'Day 1 (2–3 hrs)',
        details: 'Priests draw the sacred multi-colored Sarpa Mandala using turmeric, rice flour, and kumkum, invoking Ananta, Vasuki, and Lord Subrahmanya.',
      },
      {
        step: 3,
        title: 'Ashlesha Bali / Sarpa Samskara Havan & Pinda Vidhi',
        sanskritTerm: 'आश्लेषा बलि / सर्प संस्कारः',
        durationNote: 'Day 1 Morning–Noon',
        details: 'Perform Vedic atonement rites, Noorum Palum offerings, and Agni Havan seeking forgiveness for any ancestral or past-life harm to serpents.',
      },
      {
        step: 4,
        title: 'Day 2: Naga Pratishtha & Subrahmanya Abhishekam',
        sanskritTerm: 'द्वितीय दिवसः — नाग प्रतिष्ठा',
        durationNote: 'Day 2 (5:30 AM – 10:30 AM)',
        details: 'Early morning Prana Pratishtha of consecrated Naga idol, Purnahuti, Maha Mangala Aarti, and sacred Subrahmanya Darshan & Annaprasadam.',
      },
    ],
    officialLinks: [
      { label: 'Kukke Subrahmanya Official ITMS Booking', url: 'https://itms.kar.nic.in', authority: 'Govt of Karnataka' },
      { label: 'Karnataka Temples Room Booking', url: 'https://www.karnatakatemplesaccommodation.com', authority: 'Govt of Karnataka' },
      { label: 'Mannarasala Official Temple Website', url: 'https://www.mannarasala.org', authority: 'Official Trust' },
    ],
  },
  'sarpa-naga::1': {
    priceSummary: '₹400 – ₹1,500 (Temple Naga Prathishta Counter Ticket) · ₹2,500 – ₹4,500 (With Granite Naga Vigraha)',
    ticketTiers: [
      {
        tier: 'Standard Temple Naga Prathishta Ticket (Kukke / Rameswaram)',
        price: '₹400 – ₹1,500',
        includes: 'Temple-authorized Naga stone consecration, Panchamrita abhishekam, turmeric-kumkum archana, and Vedic mantras.',
      },
      {
        tier: 'Complete Naga Prathishta + Homam Package',
        price: '₹2,500 – ₹4,500',
        includes: 'Carved granite Naga vigraha, Prana Pratishtha Homam under sacred Ashvattha-Neem trees, yellow cloth, and prasadam.',
      },
    ],
    timings: {
      dailySlots: '6:30 AM – 11:30 AM daily',
      reportingTime: 'Arrive 30–45 minutes before morning batch.',
      bestMuhurta: 'Nagula Chavithi, Nag Panchami, Subrahmanya Shashti, and Ashlesha Nakshatra.',
    },
    bookingProcess: {
      mode: 'Online ITMS Portal (Kukke) + Official Temple Counter (Rameswaram / Local)',
      steps: [
        'For Kukke Subrahmanya, select "Naga Prathishta" seva on itms.kar.nic.in or verify counter slot on arrival.',
        'At Rameswaram, book directly at authorized temple/tirtha counters near the temple perimeter and ensure the Naga stone is placed in the designated sacred enclosure.',
        'Carry Aadhaar ID and arrive in clean traditional attire after morning bath.',
      ],
      requiredIdAndDocs: 'Aadhaar / Photo ID + Seva Receipt.',
      dressCode: 'Traditional Indian attire (yellow or white clothes considered auspicious).',
      advanceTip: 'Never place unauthorized stones outside temple rules—always use the temple-sanctioned Ashvattha-Neem Pratishtha zone.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Naga Vigraha Jaladhivasa & Purification',
        sanskritTerm: 'जलाधिवास एवं शुद्धिः',
        durationNote: '20 mins',
        details: 'Cleansing the carved stone Naga vigraha with sacred river water, turmeric paste, and Panchagavya.',
      },
      {
        step: 2,
        title: 'Ganapati Puja & Navanaga Sankalpam',
        sanskritTerm: 'नवनाग सङ्कल्पः',
        durationNote: '15 mins',
        details: 'Reciting Sankalpam invoking Ananta, Vasuki, Shesha, Padmanabha, Kambala, Shankhapala, Dhritarashtra, Takshaka, and Kaliya.',
      },
      {
        step: 3,
        title: 'Prana Pratishtha & Panchamrita Abhishekam',
        sanskritTerm: 'प्राण प्रतिष्ठा एवं अभिषेकः',
        durationNote: '45 mins',
        details: 'Installing the Naga stone beneath the sacred Peepal–Neem tree union, chanting Prana Pratishtha mantras, and performing milk & turmeric abhishekam.',
      },
      {
        step: 4,
        title: 'Aarti, Pradakshina & Milk Danam',
        sanskritTerm: 'प्रदक्षिणा एवं आरती',
        durationNote: '20 mins',
        details: 'Perform 9 slow clockwise pradakshinas around the Peepal–Neem shrine, offer yellow cloth/milk, and receive turmeric-kumkum prasadam.',
      },
    ],
    officialLinks: [
      { label: 'Kukke Subrahmanya Official ITMS Portal', url: 'https://itms.kar.nic.in', authority: 'Govt of Karnataka' },
      { label: 'TN HR&CE Official Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of TN' },
    ],
  },

  // 7. NAVAGRAHA DOSHA
  'navagraha-dosha::0': {
    priceSummary: '₹500 – ₹1,500 (Temple Group Navagraha Homam) · ₹3,500 – ₹7,500 (Dedicated 9-Graha Homam)',
    ticketTiers: [
      {
        tier: 'Temple Group Navagraha Shanti Seva',
        price: '₹500 – ₹1,500',
        includes: 'Navagraha Sankalpam, 9-grain Navadhanya offering, Archana at Navagraha shrine, and temple prasadam.',
      },
      {
        tier: 'Complete Dedicated Navagraha Shanti Homam',
        price: '₹3,500 – ₹7,500',
        includes: 'Full 9-Kalasha / 9-Vastra / 9-Samidha Agni Homam (108 ahutis per Graha), Navadhanya pack, cow ghee, and Vedic ritvik dakshina.',
      },
    ],
    timings: {
      dailySlots: '6:30 AM – 11:30 AM (Morning Homam — Sunrise to Abhijit Muhurta)',
      reportingTime: 'Report 30–45 minutes before sunrise/scheduled Homam start.',
      bestMuhurta: 'Sundays, Janma Nakshatra (Birthday), Ekadashi, Purnima, and before Marriage or Griha Pravesh.',
    },
    bookingProcess: {
      mode: 'Online State Portal + Temple Counter',
      steps: [
        'For Tamil Nadu Navagraha circuit temples (Suryanar Koil, Vaitheeswaran Koil, Thirunageswaram, Alangudi), check services at hrce.tn.gov.in or templedarshan.hrce.tn.gov.in.',
        'For Andhra Pradesh temples (Srisailam, Kanaka Durga, Tirumala affiliated shrines), book Homam tickets via aptemple.ap.gov.in or tms.ap.gov.in.',
        'Carry all participating family members’ Janma Nakshatra and Rashi details for the combined Sankalpam.',
      ],
      requiredIdAndDocs: 'Aadhaar / Photo ID + Family Rashi & Nakshatra list.',
      dressCode: 'Traditional Indian attire (bright/sattvic colors preferred).',
      advanceTip: 'If visiting the Kumbakonam 9-Navagraha circuit, plan 2–3 days and start with Suryanar Koil at sunrise.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Punyahavachanam & Ganapati Puja',
        sanskritTerm: 'पुण्याहवाचनम् एवं गणपति पूजा',
        durationNote: '20 mins',
        details: 'Purification of the Yagashala and invocation of Lord Ganesha to ensure smooth planetary alignment.',
      },
      {
        step: 2,
        title: 'Navagraha Mandala & Nine-Grain Kalasha Sthapana',
        sanskritTerm: 'नवग्रह मण्डल स्थापनम्',
        durationNote: '30 mins',
        details: 'Arranging the 9 sacred grains (Navadhanya) and 9 colored cloths on the altar, invoking Surya at the center surrounded by the other 8 Grahas.',
      },
      {
        step: 3,
        title: 'Navagraha Stotram & Nine-Samidha Agni Homam',
        sanskritTerm: 'नवसमिधा नवग्रह हवनम्',
        durationNote: '75–90 mins',
        details: 'Offering the 9 classical samidha twigs (Arka, Palasha, Khadira, Apamarga, Peepal, Audumbara, Shami, Durva, Kusha) with ghee and Navagraha mantras.',
      },
      {
        step: 4,
        title: 'Adhi-Devata, Pratyadhi-Devata Puja & Purnahuti',
        sanskritTerm: 'अधिदेवता पूजनम् एवं पूर्णाहुतिः',
        durationNote: '30 mins',
        details: 'Honoring the presiding Vedic deities of each planet, concluding with Maha Purnahuti, 9 Pradakshinas, and Navadhanya Danam.',
      },
    ],
    officialLinks: [
      { label: 'TN HR&CE Official Temple Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of TN' },
      { label: 'Thirunallar Official Portal', url: 'https://thirunallarutemple.org', authority: 'Puducherry Devasthanam' },
      { label: 'AP Govt Online Seva Booking', url: 'https://aptemple.ap.gov.in', authority: 'Govt of AP' },
    ],
  },

  // 8. GURU CHANDAL DOSHA
  'guru-chandal::0': {
    priceSummary: '₹100 – ₹500 (Alangudi Guru Archana) · ₹2,500 – ₹5,100 (Guru Shanti Homam)',
    ticketTiers: [
      {
        tier: 'Alangudi Dakshinamurthy Archana & 24-Lamp Seva',
        price: '₹100 – ₹500',
        includes: 'Special Guru Archana at Sri Apatsahayeswarar / Dakshinamurthy shrine, yellow vastra offering, and chickpea garland coordination.',
      },
      {
        tier: 'Complete Guru Shanti & Brihaspati Homam',
        price: '₹2,500 – ₹5,100',
        includes: 'Peepal samidha Agni Homam (108/1008 Guru mantra ahutis), Vishnu Sahasranama parayanam, yellow vastra, and chana dal danam.',
      },
    ],
    timings: {
      dailySlots: 'Alangudi Temple: 6:00 AM – 1:00 PM & 4:00 PM – 8:30 PM · Thursday Special Abhishekam: 7:30 AM & 5:30 PM',
      reportingTime: 'Arrive by 7:00 AM on Thursdays (Guruvara) for peaceful 24-Pradakshina & Archana.',
      bestMuhurta: 'Thursdays (Guruvara), Guru Purnima, Pushya / Punarvasu Nakshatra, and Guru Peyarchi (Jupiter transit).',
    },
    bookingProcess: {
      mode: 'Official HR&CE Temple Counter + Online E-Services',
      steps: [
        'Visit Alangudi Sri Apatsahayeswarar Temple (under TN HR&CE) and obtain the official Guru Archana / Abhishekam ticket at the temple counter.',
        'Check online festival updates and Guru Peyarchi special homam tickets on hrce.tn.gov.in or templedarshan.hrce.tn.gov.in.',
        'Bring yellow flowers, yellow cloth, and roasted chickpea garland (available cleanly outside the temple).',
      ],
      requiredIdAndDocs: 'Aadhaar / Photo ID for special Guru Peyarchi slots.',
      dressCode: 'Traditional attire (yellow or cream attire is especially auspicious on Thursdays).',
      advanceTip: 'During Guru Peyarchi (once a year when Jupiter changes Rashi), book Lakshaarchana tickets early via TN HR&CE.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Sankalpam & Main Shiva Darshan',
        sanskritTerm: 'सङ्कल्पः एवं आपत्सहायेश्वर दर्शनम्',
        durationNote: '15 mins',
        details: 'Take Sankalpam seeking clear intellect (Buddhi), dharma, and relief from Jupiter–Rahu affliction, then worship Lord Apatsahayeswarar.',
      },
      {
        step: 2,
        title: 'Dakshinamurthy Archana & Chickpea Garland',
        sanskritTerm: 'दक्षिणामूर्ति अर्चना',
        durationNote: '25 mins',
        details: 'Offer yellow vastram, jasmine, and Kondaikadalai (chickpea) garland to Lord Dakshinamurthy while reciting Dakshinamurthy Stotram.',
      },
      {
        step: 3,
        title: '24 Pradakshinas & 24 Cow-Ghee Lamps',
        sanskritTerm: 'चतुर्विंशति प्रदक्षिणा एवं दीपदानम्',
        durationNote: '30 mins',
        details: 'Slowly circumambulate the Dakshinamurthy shrine 24 times chanting "Om Gurave Namah" and light 24 cow-ghee lamps.',
      },
      {
        step: 4,
        title: 'Brihaspati Homam (Optional) & Vidya Danam',
        sanskritTerm: 'बृहस्पति हवनम् एवं विद्या दानम्',
        durationNote: '45 mins',
        details: 'Perform Peepal samidha ahutis with Guru Gayatri, followed by donating chana dal, turmeric, or educational books to students.',
      },
    ],
    officialLinks: [
      { label: 'TN HR&CE Official Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of TN' },
      { label: 'TN HR&CE Online Seva Portal', url: 'https://templedarshan.hrce.tn.gov.in', authority: 'Govt of TN' },
    ],
  },

  // 9. NADI & BHAKOOT VIVAHA DOSHA
  'nadi-bhakoot::0': {
    priceSummary: '₹300 – ₹750 (Thirumanancheri Vivaha Archana) · ₹4,500 – ₹9,500 (Maha Mrityunjaya + Parvati Homam)',
    ticketTiers: [
      {
        tier: 'Thirumanancheri Vivaha Prarthana Garland Archana',
        price: '₹300 – ₹750',
        includes: 'Twin garland Sankalpam at Sri Kalyanasundareswarar & Kokilambal shrine, consecrated garland prasadam to preserve until wedding, and vibhuti-kumkum.',
      },
      {
        tier: 'Maha Mrityunjaya + Swayamvara Parvati Homam',
        price: '₹4,500 – ₹9,500',
        includes: 'Combined Vedic Homa for health/longevity (Nadi Shanti) and marital harmony (Bhakoot Shanti), full samagri, and priest dakshina.',
      },
    ],
    timings: {
      dailySlots: 'Thirumanancheri: 7:00 AM – 12:30 PM & 4:00 PM – 8:00 PM · Homam Morning Slot: 7:00 AM – 10:30 AM',
      reportingTime: 'Arrive by 7:30 AM on Mondays, Fridays, or Pradosham days.',
      bestMuhurta: 'Mondays, Fridays, Pradosham, Panchami Tithi, and prior to wedding muhurta.',
    },
    bookingProcess: {
      mode: 'Temple HR&CE Counter + Official Portal',
      steps: [
        'At Thirumanancheri Sri Kalyanasundareswarar Temple, purchase the official Vivaha Prarthana Archana receipt directly at the HR&CE temple counter.',
        'Check temple notices and e-services at hrce.tn.gov.in / templedarshan.hrce.tn.gov.in.',
        'Carry both partners’ Janma Nakshatra, Rashi, and Gotra details (if already matched) for the Sankalpam.',
        'For Maha Mrityunjaya + Swayamvara Parvati Homam, reserve a Vedic purohit or temple Yagashala slot 7–14 days in advance.',
      ],
      requiredIdAndDocs: 'Aadhaar / Photo ID + Bride & Groom Rashi/Nakshatra details.',
      dressCode: 'Auspicious traditional Indian attire (saree/dhoti in festive colors like yellow, cream, or maroon).',
      advanceTip: 'Preserve the returned consecrated flower garland cleanly at home; after marriage, couples return to Thirumanancheri for a thanksgiving Archana.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Ganapati & Kalasha Puja',
        sanskritTerm: 'गणपति एवं कलश पूजनम्',
        durationNote: '20 mins',
        details: 'Invoke Lord Ganesha and establish a Shiva-Shakti Kalasha for marital longevity and emotional harmony.',
      },
      {
        step: 2,
        title: 'Maha Mrityunjaya Japam & Homam (Nadi Shanti)',
        sanskritTerm: 'महामृत्युञ्जय हवनम्',
        durationNote: '60–75 mins',
        details: 'Offer cow milk, giloy/durva, and ghee ahutis with Maha Mrityunjaya Mantra to neutralize Nadi Dosha health/progeny imbalances.',
      },
      {
        step: 3,
        title: 'Swayamvara Parvati Archana & Garland Blessing',
        sanskritTerm: 'स्वयंवर पार्वती अर्चना एवं माल्य प्रसादः',
        durationNote: '35 mins',
        details: 'Offer twin wedding garlands to Lord Kalyanasundareswarar & Goddess Parvati; one garland is returned to the devotee as sacred blessing.',
      },
      {
        step: 4,
        title: 'Swarna, Anna & Vastra Danam',
        sanskritTerm: 'स्वर्ण–अन्न–वस्त्र दानम्',
        durationNote: '20 mins',
        details: 'Perform classical Nadi Shanti Danam (symbolic gold, food grains, and new clothes) to a deserving married couple or Vedic scholars.',
      },
    ],
    officialLinks: [
      { label: 'TN HR&CE Official Temple Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of TN' },
      { label: 'TN HR&CE Online E-Services', url: 'https://templedarshan.hrce.tn.gov.in', authority: 'Govt of TN' },
    ],
  },

  // 10. PUNARPHOO / KEMADRUMA & CHANDRA DOSHA
  'chandra-kemadruma::0': {
    priceSummary: '₹300 – ₹1,100 (Somnath Rudrabhishekam / Puja) · ₹2,500 – ₹5,000 (Chandra Shanti Homam)',
    ticketTiers: [
      {
        tier: 'Somnath Jyotirlinga Bilva Puja / Rudrabhishekam',
        price: '₹300 – ₹1,100',
        includes: 'Official Somnath Trust puja booking with milk-water-bilva abhishekam to Lord Someshwara (who liberated Chandra from Daksha’s curse).',
      },
      {
        tier: 'Chandra Shanti Homam & Lalita Sahasranama',
        price: '₹2,500 – ₹5,000',
        includes: 'Palasha samidha Homam (108/1008 Chandra mantra ahutis), raw milk abhishekam, white rice/curd danam, and prasadam.',
      },
    ],
    timings: {
      dailySlots: 'Somnath Temple: 6:00 AM – 10:00 PM · Morning Puja Slots: 7:30 AM – 11:30 AM · Aarti: 7:00 AM, 12:00 PM & 7:00 PM',
      reportingTime: 'Report at Somnath Puja Counter 30 minutes prior to your online booked slot.',
      bestMuhurta: 'Mondays (Somavara), Purnima (Full Moon), Rohini Nakshatra, and Kartik Purnima.',
    },
    bookingProcess: {
      mode: 'Official Somnath Trust Online Portal + Temple Counter',
      steps: [
        'Visit the official Shree Somnath Trust portal (somnath.org) and click "Online Puja Booking".',
        'Select your desired Somavara Rudrabhishekam, Mahapuja, or Bilva Puja slot and date.',
        'Fill in devotee name, Gotra, email, and mobile number, pay online, and download the Trust receipt.',
        'You can also book Sagar Darshan / Lilavati Trust Guest Houses on somnath.org in the same session.',
      ],
      requiredIdAndDocs: 'Aadhaar / Photo ID + Somnath Trust Puja Receipt.',
      dressCode: 'Traditional attire (white or pastel garments are especially calming for Chandra Shanti).',
      advanceTip: 'Attend the 7:00 PM Sandhya Aarti overlooking the Arabian Sea and visit Triveni Sangam in the morning.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Triveni Sangam Snanam & Sankalpam',
        sanskritTerm: 'त्रिवेणी सङ्गम स्नानम् एवं सङ्कल्पः',
        durationNote: '25 mins',
        details: 'Purifying bath at Hiran–Kapila–Saraswati Triveni Sangam (or morning bath), followed by Sankalpam for inner peace and lunar balance.',
      },
      {
        step: 2,
        title: 'Raw Milk & Bilva Rudrabhishekam',
        sanskritTerm: 'दुग्ध–बिल्व रुद्राभिषेकः',
        durationNote: '40 mins',
        details: 'Offering cool raw cow milk, tender coconut water, and Bilva leaves to Lord Somnath (Chandrashekhara) while chanting Sri Rudram.',
      },
      {
        step: 3,
        title: 'Chandra Gayatri & Palasha Samidha Homam',
        sanskritTerm: 'चन्द्र शान्ति हवनम्',
        durationNote: '45 mins',
        details: 'Chanting "Om Dadhi Shankha Tusharabham" and offering white rice kheer and Palasha wood ahutis into sacred fire.',
      },
      {
        step: 4,
        title: 'Sri Suktam / Lalita Sahasranama & White Grain Danam',
        sanskritTerm: 'ललिता सहस्रनाम एवं श्वेत धान्य दानम्',
        durationNote: '20 mins',
        details: 'Recite soothing Devi hymns and donate white rice, milk, and sugar to priests or needy families.',
      },
    ],
    officialLinks: [
      { label: 'Shree Somnath Trust Official Portal', url: 'https://somnath.org', authority: 'Official Trust' },
      { label: 'TN HR&CE Rameswaram Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of TN' },
    ],
  },

  // 11. GRAHAN DOSHA
  'grahan-dosha::0': {
    priceSummary: '₹500 – ₹2,500 (Sri Kalahasti / Somnath Puja) · ₹3,100 – ₹6,100 (Full Grahan Shanti Homam)',
    ticketTiers: [
      {
        tier: 'Sri Kalahasti Eclipse / Rahu–Ketu Shanti Ticket',
        price: '₹500 / ₹750 / ₹1,500 / ₹2,500',
        includes: 'Special Grahan-pacifying Rahu–Ketu Sankalpam (Sri Kalahasti remains uniquely open during Solar & Lunar Eclipses!).',
      },
      {
        tier: 'Complete Surya/Chandra Grahan Shanti Homam',
        price: '₹3,100 – ₹6,100',
        includes: 'Combined Surya/Chandra + Rahu–Ketu Kalasha Sthapana, Rudrabhishekam, Arka/Palasha + Durva Homam, and Graha Danam.',
      },
    ],
    timings: {
      dailySlots: '6:00 AM – 11:30 AM (Morning Grahan Shanti) · Special Eclipse Window slots at Sri Kalahasti during actual Grahanam',
      reportingTime: 'Report 45 minutes before morning Homam or 90 minutes before Eclipse start at Sri Kalahasti.',
      bestMuhurta: 'Sundays (Surya Grahan Dosha), Mondays (Chandra Grahan Dosha), Sankranti, and during/after Solar or Lunar Eclipses.',
    },
    bookingProcess: {
      mode: 'Official Govt/Trust Portal + Temple Counter',
      steps: [
        'For Sri Kalahasti Grahan / Rahu–Ketu Puja, book via aptemple.ap.gov.in or srikalahasthitemple.org.',
        'For Somnath Surya/Chandra Rudrabhishekam, reserve online at somnath.org.',
        'Confirm whether your natal chart has Surya Grahan (Sun+Rahu/Ketu) or Chandra Grahan (Moon+Rahu/Ketu) so the priest uses the exact copper/silver pratima.',
      ],
      requiredIdAndDocs: 'Aadhaar / Photo ID + Online Seva confirmation.',
      dressCode: 'Traditional attire (clean light orange/white garments).',
      advanceTip: 'Sri Kalahasti performs special Grahanakala Abhishekam during eclipses when most other temples close—book weeks ahead on eclipse dates.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Theertha Snanam & Grahan Sankalpam',
        sanskritTerm: 'तीर्थ स्नानम् एवं ग्रहण शान्ति सङ्कल्पः',
        durationNote: '20 mins',
        details: 'Purifying bath and formal Sankalpam specifying Sun/Moon + Rahu/Ketu conjunction in the native’s Janma Kundali.',
      },
      {
        step: 2,
        title: 'Luminaries & Shadow-Node Kalasha Sthapana',
        sanskritTerm: 'सूर्य–चन्द्र एवं राहु–केतु स्थापनम्',
        durationNote: '25 mins',
        details: 'Placing copper/silver pratimas on wheat (Sun) or white rice (Moon) alongside black sesame/urad for Rahu–Ketu.',
      },
      {
        step: 3,
        title: 'Adityahridayam / Sri Rudram & Milk Abhishekam',
        sanskritTerm: 'आदित्यहृदयम् एवं रुद्राभिषेकः',
        durationNote: '45 mins',
        details: 'Chanting Adityahridayam (for Surya Grahan) or Chandra Suktam + Sri Rudram (for Chandra Grahan) with milk abhishekam to Shivalinga.',
      },
      {
        step: 4,
        title: 'Grahan Shanti Homam & Chaya Patra Danam',
        sanskritTerm: 'ग्रहण शान्ति हवनम् एवं छायापात्र दानम्',
        durationNote: '45 mins',
        details: '108 ahutis of Surya/Chandra + Rahu/Ketu mantras, looking into a bronze bowl of pure ghee/sesame oil (Chaya Patra) and donating it with grains.',
      },
    ],
    officialLinks: [
      { label: 'Sri Kalahasti Official Portal', url: 'https://www.srikalahasthitemple.org', authority: 'AP Devasthanam' },
      { label: 'Shree Somnath Trust Official Portal', url: 'https://somnath.org', authority: 'Official Trust' },
      { label: 'AP Govt Seva Booking Portal', url: 'https://aptemple.ap.gov.in', authority: 'Govt of AP' },
    ],
  },

  // 12. PUTRA / SANTANA DOSHA
  'putra-dosha::0': {
    priceSummary: '₹250 – ₹1,500 (Guruvayur / Udupi Vazhipadu) · ₹3,500 – ₹7,500 (Santana Gopala Homam)',
    ticketTiers: [
      {
        tier: 'Guruvayur Santana Gopala Archana / Palpayasam Vazhipadu',
        price: '₹250 – ₹1,200',
        includes: 'Official Guruvayur Devaswom Vazhipadu offering to Lord Balagopala with Palpayasam & butter prasadam.',
      },
      {
        tier: 'Complete Santana Gopala Homam (Couple Vidhi)',
        price: '₹3,500 – ₹7,500',
        includes: '1,008 ahutis of Santana Gopala Mantra, Balakrishna milk-butter-tulasi abhishekam, Santana Gopala Yantra worship, and Makhan-Mishri prasadam.',
      },
    ],
    timings: {
      dailySlots: 'Guruvayur: 3:00 AM – 1:30 PM & 4:30 PM – 9:15 PM · Santana Gopala Homam: 6:30 AM – 10:30 AM',
      reportingTime: 'Report 45 minutes before virtual-queue Darshan or morning Homam slot.',
      bestMuhurta: 'Thursdays, Rohini Nakshatra, Ekadashi (especially Guruvayur Ekadashi), and Janmashtami.',
    },
    bookingProcess: {
      mode: 'Official Devaswom Online Portal + Counter',
      steps: [
        'Visit Guruvayur Devaswom official website (guruvayurdevaswom.in) for Virtual Queue Darshan, Vazhipadu offerings, and Thulabharam booking.',
        'For Udupi Sri Krishna Matha seva schedules & Annadanam offerings, refer to shrikrishnamatha.org.',
        'Both husband and wife participate together in Santana Gopala Homam; book Homam 10–15 days prior on a Thursday or Rohini Nakshatra.',
      ],
      requiredIdAndDocs: 'Original Aadhaar / Govt ID for both spouses + Virtual Queue/Vazhipadu printout.',
      dressCode: 'Strict Kerala temple dress code at Guruvayur: Men in Mundu (dhoti) without shirt; Women in Saree, Set-Mundu, or Salwar-Kameez.',
      advanceTip: 'Book Guruvayur Virtual Queue darshan online 7–14 days in advance to avoid 3–4 hour general queues.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Couple Sankalpam & Ganapati Puja',
        sanskritTerm: 'दम्पती सङ्कल्पः एवं गणपति पूजा',
        durationNote: '20 mins',
        details: 'Both spouses take a joint devotional Sankalpam praying for healthy, righteous, and radiant progeny.',
      },
      {
        step: 2,
        title: 'Balagopala Kalasha & Tulasi-Butter Abhishekam',
        sanskritTerm: 'बालगोपाल अभिषेकः',
        durationNote: '30 mins',
        details: 'Worship Lord Balakrishna with fresh Tulasi leaves, raw cow milk, unsalted butter, and rock sugar (Makhan–Mishri).',
      },
      {
        step: 3,
        title: 'Santana Gopala Mantra Homam (1,008 Ahutis)',
        sanskritTerm: 'सन्तान गोपाल हवनम्',
        durationNote: '90 mins',
        details: 'Offering pure cow ghee, sweet payasam, and Peepal samidha into Agni while chanting "Om Devakisuta Govinda Vasudeva Jagatpate...".',
      },
      {
        step: 4,
        title: 'Purnahuti, Sanctified Butter Prasadam & Go-Seva',
        sanskritTerm: 'पूर्णाहुतिः एवं गोसेवा',
        durationNote: '20 mins',
        details: 'Both spouses partake of the consecrated Makhan-Mishri & Palpayasam prasadam and feed cows with jaggery and soaked chana dal.',
      },
    ],
    officialLinks: [
      { label: 'Guruvayur Devaswom Official Portal', url: 'https://guruvayurdevaswom.in', authority: 'Kerala Devaswom' },
      { label: 'Udupi Sri Krishna Matha Official Site', url: 'https://shrikrishnamatha.org', authority: 'Official Matha' },
    ],
  },
  'putra-dosha::1': {
    priceSummary: '₹1,200 – ₹2,500 (Mannarasala Uruli Kamazhthal) · ₹500 – ₹600 (Kukke Ashlesha Bali)',
    ticketTiers: [
      {
        tier: 'Uruli Kamazhthal Vow Seva (Mannarasala)',
        price: '₹1,200 – ₹2,500 (incl. Bronze Uruli)',
        includes: 'Sacred progeny-blessing vow of placing an inverted bell-metal Uruli before Lord Nagaraja with Amma’s blessings and turmeric-milk prasadam.',
      },
      {
        tier: 'Ashlesha Bali Seva (Kukke Subrahmanya)',
        price: '₹500 – ₹600',
        includes: 'Single-day Sarpa Dosha pacification on Ashlesha Nakshatra for clearing 5th-house Naga blocks.',
      },
    ],
    timings: {
      dailySlots: 'Mannarasala Temple: 5:00 AM – 12:00 PM & 5:30 PM – 7:30 PM · Uruli Kamazhthal: Morning Hours (6:30 AM – 11:00 AM)',
      reportingTime: 'Report at Mannarasala temple counter by 7:30 AM (both spouses together).',
      bestMuhurta: 'Ayilyam (Ashlesha) Nakshatra, Thursdays, and Sundays.',
    },
    bookingProcess: {
      mode: 'Official Temple Counter (Mannarasala) + ITMS Portal (Kukke)',
      steps: [
        'Verify Mannarasala temple open days and Uruli Kamazhthal guidelines at mannarasala.org.',
        'At Mannarasala, purchase the Uruli Kamazhthal receipt and traditional bell-metal Uruli at the official Devaswom counter inside the temple premises.',
        'For Kukke Ashlesha Bali, book online at itms.kar.nic.in or at the temple morning counter.',
      ],
      requiredIdAndDocs: 'Aadhaar / Photo ID for both spouses.',
      dressCode: 'Traditional Kerala attire (Mundu for men; Saree or traditional Churidar for women).',
      advanceTip: 'After being blessed with a child, devotees joyfully return to Mannarasala to turn the Uruli upright (Uruli Nivarthal) in gratitude.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Sacred Kavu Entry & Noorum Palum Offering',
        sanskritTerm: 'नूरुं पालुं अर्पणम्',
        durationNote: '25 mins',
        details: 'Enter the quiet sacred serpent forest grove with reverence, offering turmeric, rice flour, and raw milk to Lord Nagaraja.',
      },
      {
        step: 2,
        title: 'Couple Pradakshina Carrying the Bronze Uruli',
        sanskritTerm: 'उरुलि प्रदक्षिणा',
        durationNote: '20 mins',
        details: 'Both spouses carry the consecrated bell-metal Uruli in circumambulation around the main Nagaraja sanctum chanting prayers.',
      },
      {
        step: 3,
        title: 'Uruli Kamazhthal & Mannarasala Amma’s Blessings',
        sanskritTerm: 'उरुलि कमळ्तल् एवं आशीर्वादः',
        durationNote: '20 mins',
        details: 'Place the Uruli inverted before the sanctum per priest guidance and receive blessings and sacred turmeric paste from Mannarasala Amma (chief priestess).',
      },
    ],
    officialLinks: [
      { label: 'Mannarasala Official Temple Website', url: 'https://www.mannarasala.org', authority: 'Official Trust' },
      { label: 'Kukke Subrahmanya ITMS Portal', url: 'https://itms.kar.nic.in', authority: 'Govt of Karnataka' },
    ],
  },

  // 13. GANDMOOL / MOOLA NAKSHATRA DOSHA
  'gandmool-dosha::0': {
    priceSummary: '₹1,500 – ₹3,000 (Temple Nakshatra Shanti Ticket) · ₹5,100 – ₹11,000 (Complete 27-Herb Gandmool Shanti)',
    ticketTiers: [
      {
        tier: 'Temple Nakshatra Shanti & Rudrabhishekam (Srisailam / Rameswaram)',
        price: '₹1,500 – ₹3,000',
        includes: 'Janma Nakshatra Shanti Sankalpam, Jyotirlinga Abhishekam, and temple prasadam.',
      },
      {
        tier: 'Complete Saptavimshati (27-Well & 27-Herb) Gandmool Shanti',
        price: '₹5,100 – ₹11,000',
        includes: 'Full 27-herb & 27-leaf Kalasha preparation, Sahasra-dhara Abhishekam for child/native & parents, Nakshatra + Maha Mrityunjaya Homam, and samagri.',
      },
    ],
    timings: {
      dailySlots: '7:00 AM – 11:30 AM (Morning auspicious Nakshatra Muhurta)',
      reportingTime: 'Report 45 minutes prior with child/native and parents (for infant 27th-day Shanti, father sees the child’s reflection in ghee/oil first per custom).',
      bestMuhurta: '27th day after birth when the same Janma Nakshatra returns, or any monthly returning Ashwini/Ashlesha/Magha/Jyeshtha/Moola/Revati day.',
    },
    bookingProcess: {
      mode: 'Official Temple Portal (Srisailam / Udupi) + Authorized Vedic Purohit',
      steps: [
        'Confirm exact return date & time of the native’s Janma Nakshatra via Panchangam.',
        'Book Srisailam Abhishekam / Nakshatra Shanti via tms.ap.gov.in or arrange a 27-Herb Gandmool Shanti purohit 10–15 days prior so the 27-leaf & 27-herb kit is freshly sourced.',
        'Prepare new clothes for the child/native and parents plus a bronze bowl of pure ghee/oil for Chaya Patra Danam.',
      ],
      requiredIdAndDocs: 'Aadhaar / ID + Exact Birth Date, Time & Nakshatra Pada.',
      dressCode: 'Traditional clean attire (yellow or white garments recommended).',
      advanceTip: 'If Gandmool Shanti was missed on the 27th day of infancy, it can be performed peacefully at any age on a returning Janma Nakshatra.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Ganapati, Matrika & Kalasha Sthapana',
        sanskritTerm: 'गणपति एवं सप्तविंशति कलश स्थापनम्',
        durationNote: '30 mins',
        details: 'Sanctify the perforated Abhishekam pot with water from 27 sacred sources (or Ganga jal), 27 auspicious tree leaves, 27 medicinal herbs, and Panchagavya.',
      },
      {
        step: 2,
        title: 'Nakshatra Devata & Ketu/Mercury Invocation',
        sanskritTerm: 'नक्षत्र देवता आवाहनम्',
        durationNote: '30 mins',
        details: 'Invoke the specific presiding Vedic deity of the native’s Gandmool Nakshatra along with Navagrahas and Lord Rudra.',
      },
      {
        step: 3,
        title: 'Maha Mrityunjaya & Nakshatra Shanti Homam',
        sanskritTerm: 'नक्षत्र शान्ति हवनम्',
        durationNote: '75–90 mins',
        details: 'Offer 108/1008 ahutis of Nakshatra Mantra and Maha Mrityunjaya Mantra into the consecrated fire.',
      },
      {
        step: 4,
        title: 'Sahasra-Dhara Abhishekam & Chaya Patra Danam',
        sanskritTerm: 'सहस्रधारा अभिषेक एवं छायापात्र दानम्',
        durationNote: '30 mins',
        details: 'Gentle sprinkling/bath of the native and parents with the sanctified 27-herb water, changing into new clothes, Chaya Patra Danam, and Ashirvadam.',
      },
    ],
    officialLinks: [
      { label: 'Srisailam AP TMS Booking Portal', url: 'https://tms.ap.gov.in', authority: 'Govt of AP' },
      { label: 'Udupi Sri Krishna Matha Official Site', url: 'https://shrikrishnamatha.org', authority: 'Official Matha' },
      { label: 'TN HR&CE Rameswaram Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of TN' },
    ],
  },

  // 14. VISH / SHRAPIT DOSHA
  'shrapit-dosha::0': {
    priceSummary: '₹1,100 – ₹2,500 (Temple Rudrabhishekam + Shani Archana) · ₹5,100 – ₹11,000 (Complete Shrapit Shanti)',
    ticketTiers: [
      {
        tier: 'Jyotirlinga Rudrabhishekam + Shani Archana (Omkareshwar / Trimbakeshwar / Thirunallar)',
        price: '₹1,100 – ₹2,500',
        includes: 'Official temple Rudrabhishekam with raw milk & black sesame plus Shani–Rahu Sankalpam.',
      },
      {
        tier: 'Complete Shrapit / Vish Dosha Shanti & Maha Mrityunjaya Homam',
        price: '₹5,100 – ₹11,000',
        includes: 'Combined Shani + Rahu + Chandra pacification, Shami & Durva samidha Maha Mrityunjaya Homam, Tailabhishekam, and Danam samagri.',
      },
    ],
    timings: {
      dailySlots: 'Omkareshwar: 5:00 AM – 9:30 PM (Abhishekam 5:30 AM – 12:00 PM) · Trimbakeshwar: 6:00 AM – 11:30 AM · Thirunallar: 6:00 AM – 12:30 PM',
      reportingTime: 'Report 45 minutes before morning Rudrabhishekam / Homam start.',
      bestMuhurta: 'Shani Amavasya, Shani Trayodashi, Pradosham, and Shravana Saturdays.',
    },
    bookingProcess: {
      mode: 'Official Trust Portals + Temple Counter',
      steps: [
        'For Omkareshwar Jyotirlinga Abhishekam & Darshan, book online via shriomkareshwar.org.',
        'For Trimbakeshwar Online/Sabhamandapam Rudrabhishekam (₹2,100), book at trimbakeshwartrust.com.',
        'For Thirunallar Shani Shanti, check thirunallarutemple.org and obtain Archana tickets at the temple counter.',
      ],
      requiredIdAndDocs: 'Aadhaar / Photo ID + Booking Confirmation PDF.',
      dressCode: 'Traditional attire (clean light blue or white garments).',
      advanceTip: 'At Omkareshwar, perform darshan of BOTH Omkareshwar (Mandhata island) and Mamleshwar (southern Narmada bank) to complete the Jyotirlinga vow.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Sacred River Snanam & Sankalpam',
        sanskritTerm: 'नर्मदा / नल तीर्थ स्नानम्',
        durationNote: '25 mins',
        details: 'Purifying bath at Narmada (Abhay Ghat), Godavari, or Nala Theertham followed by Shrapit/Vish Yoga pacification Sankalpam.',
      },
      {
        step: 2,
        title: 'Raw Milk & Black Sesame Rudrabhishekam',
        sanskritTerm: 'दुग्ध–तिल रुद्राभिषेकः',
        durationNote: '45 mins',
        details: 'Abhishekam to the Jyotirlinga with cool raw cow milk, black sesame, and Bilva leaves while chanting Sri Rudram.',
      },
      {
        step: 3,
        title: 'Shani–Rahu Shanti & Maha Mrityunjaya Homam',
        sanskritTerm: 'शनि–राहु एवं महामृत्युञ्जय हवनम्',
        durationNote: '75 mins',
        details: 'Consecrated Agni Homam with Shami leaves (for Saturn) and Durva grass (for Rahu) chanting Shani, Rahu, and Maha Mrityunjaya mantras.',
      },
      {
        step: 4,
        title: 'Purnahuti, Taila Deepam & Compassion Danam',
        sanskritTerm: 'पूर्णाहुतिः एवं करुणा दानम्',
        durationNote: '20 mins',
        details: 'Light sesame-oil lamps, complete Purnahuti, and donate black urad, blankets, or freshly cooked meals to elderly workers.',
      },
    ],
    officialLinks: [
      { label: 'Omkareshwar Official Temple Portal', url: 'https://shriomkareshwar.org', authority: 'Official Trust' },
      { label: 'Trimbakeshwar Devasthan Trust', url: 'https://trimbakeshwartrust.com', authority: 'Official Trust' },
      { label: 'Thirunallar Devasthanam Portal', url: 'https://thirunallarutemple.org', authority: 'Puducherry Devasthanam' },
    ],
  },

  // 15. ANGARAK DOSHA
  'angarak-dosha::0': {
    priceSummary: '₹1,100 – ₹2,500 (Ujjain Bhat Puja) · ₹3,500 – ₹6,500 (Angarak Mars–Rahu Shanti Homam)',
    ticketTiers: [
      {
        tier: 'Cooling Bhat Puja (Mangalnath Temple, Ujjain)',
        price: '₹1,100 – ₹2,500',
        includes: 'Official temple receipt, cooked-rice cooling lepanam on Mangalnath Shivalinga, and Angaraka Sankalpam.',
      },
      {
        tier: 'Combined Angarak (Mars + Rahu) Shanti Homam',
        price: '₹3,500 – ₹6,500',
        includes: 'Khadira & Durva samidha Agni Homam, Hanuman Sindoor / Subrahmanya Abhishekam, red masoor + black urad danam samagri.',
      },
    ],
    timings: {
      dailySlots: '6:00 AM – 1:00 PM (Ujjain Bhat Puja) · 6:30 AM – 11:30 AM (Kanaka Durga / Vaitheeswaran Koil Morning Sevas)',
      reportingTime: 'Report by 7:30 AM on Tuesdays (Mangalavara) or Angaraki Chaturthi.',
      bestMuhurta: 'Tuesdays, Angaraki Chaturthi, and Skanda Shashti.',
    },
    bookingProcess: {
      mode: 'Temple Counter Ticket + Online Seva Portals',
      steps: [
        'At Mangalnath Ujjain, collect the official government Bhat Puja receipt at the temple counter in the morning.',
        'For Kanaka Durga Rahu Kalam / Chandi Seva, book online via kanakadurgamma.org; for Sri Kalahasti Rahu–Ketu Puja, book via aptemple.ap.gov.in.',
        'For Vaitheeswaran Koil Angaraka Archana, obtain the official ticket at the temple office counter.',
      ],
      requiredIdAndDocs: 'Aadhaar / Photo ID + Seva confirmation receipt.',
      dressCode: 'Traditional attire (white or light saffron/coral tones recommended to cool fiery Mars–Rahu energy).',
      advanceTip: 'Angaraki Chaturthi (Chaturthi falling on a Tuesday) is extraordinarily potent for dissolving Angarak Dosha—book early.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Ganapati & Cooling Sankalpam',
        sanskritTerm: 'गणपति एवं शान्ति सङ्कल्पः',
        durationNote: '15 mins',
        details: 'Invoke Lord Ganesha and state Sankalpam to channel Mars–Rahu intensity into calm courage and protection.',
      },
      {
        step: 2,
        title: 'Bhat Lepanam / Angaraka & Devi Archana',
        sanskritTerm: 'भात पूजनम् एवं अङ्गारक अर्चना',
        durationNote: '35 mins',
        details: 'Perform cooling cooked-rice & sandalwood worship on Mangalnath Shivalinga or red-flower archana to Lord Angaraka & Goddess Durga.',
      },
      {
        step: 3,
        title: 'Khadira & Durva Samidha Agni Homam',
        sanskritTerm: 'अङ्गारक शान्ति हवनम्',
        durationNote: '60 mins',
        details: 'Offer 108 ahutis each of Mangala Gayatri (with Khadira wood) and Rahu/Durga Mantra (with Durva grass) into the sacred fire.',
      },
      {
        step: 4,
        title: 'Hanuman Chalisa, Purnahuti & Red-Black Grain Danam',
        sanskritTerm: 'पूर्णाहुतिः एवं दानम्',
        durationNote: '20 mins',
        details: 'Complete Purnahuti, offer red masoor dal, black urad, and sweet jaggery-boondi at a Hanuman or Subrahmanya shrine.',
      },
    ],
    officialLinks: [
      { label: 'Mangalnath Temple Ujjain Info', url: 'https://mangalnathmandirujjain.in', authority: 'Temple Resource' },
      { label: 'Kanaka Durga Official Portal', url: 'https://kanakadurgamma.org', authority: 'AP Devasthanam' },
      { label: 'TN HR&CE Official Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of TN' },
    ],
  },

  // 16. KALATHRA & SHUKRA VIVAHA DELAY DOSHA
  'kalathra-dosha::0': {
    priceSummary: '₹200 – ₹750 (Thirumanancheri / Srirangam Thayar Archana) · ₹3,500 – ₹7,500 (Swayamvara Parvati Homam)',
    ticketTiers: [
      {
        tier: 'Thirumanancheri Vivaha Prarthana / Srirangam Thayar Friday Archana',
        price: '₹200 – ₹750',
        includes: 'Twin garland Sankalpam at Thirumanancheri or Sukravara (Friday) Archana at Sri Ranganayaki Thayar shrine with kumkum & garland prasadam.',
      },
      {
        tier: 'Complete Swayamvara Parvati + Shukra Shanti Homam',
        price: '₹3,500 – ₹7,500',
        includes: 'Audumbara samidha Shukra Shanti + Swayamvara Parvati / Katyayani Mantra Homam, silk vastra, and full Vedic samagri.',
      },
    ],
    timings: {
      dailySlots: 'Thirumanancheri: 7:00 AM – 12:30 PM & 4:00 PM – 8:00 PM · Srirangam: 6:00 AM – 9:00 PM (Friday Thayar Seva 5:30 PM – 8:00 PM)',
      reportingTime: 'Report 30–45 minutes before Friday morning/evening Archana or Homam slot.',
      bestMuhurta: 'Fridays (Shukravara), Mondays, Panchami, Pradosham, and Panguni Uthiram.',
    },
    bookingProcess: {
      mode: 'Official HR&CE Sub-domain Portal + Temple Counter',
      steps: [
        'For Srirangam Ranganathaswamy & Ranganayaki Thayar sevas, visit the official HR&CE portal (srirangamranganathar.hrce.tn.gov.in) or templedarshan.hrce.tn.gov.in.',
        'For Thirumanancheri Vivaha Prarthana Archana, obtain the official HR&CE counter ticket on arrival with two fresh jasmine/rose garlands.',
        'For Guruvayur Vivaha Sankalpam / Swayamvara Archana, book via guruvayurdevaswom.in.',
      ],
      requiredIdAndDocs: 'Aadhaar / Photo ID + Native’s Janma Nakshatra & Rashi.',
      dressCode: 'Festive traditional attire (white, cream, rose, or yellow traditional garments are auspicious for Shukra/Parvati).',
      advanceTip: 'At Srirangam, Friday evenings feature the sacred Unjal/Purappadu of Goddess Ranganayaki Thayar—arrive by 5:00 PM.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Ganapati & Shukra-Parvati Sankalpam',
        sanskritTerm: 'विवाह प्रार्थना सङ्कल्पः',
        durationNote: '15 mins',
        details: 'Invoke Lord Ganesha and offer sincere prayer for removing delays and attracting a righteous, compatible life partner.',
      },
      {
        step: 2,
        title: 'Twin Garland Archana to Shiva–Parvati / Lakshmi–Narayana',
        sanskritTerm: 'युगल माल्य अर्चना',
        durationNote: '30 mins',
        details: 'Present two fresh flower garlands, turmeric, kumkum, and silk cloth; receive one consecrated garland back as auspicious prasadam.',
      },
      {
        step: 3,
        title: 'Swayamvara Parvati & Audumbara Shukra Homam',
        sanskritTerm: 'स्वयंवर पार्वती हवनम्',
        durationNote: '60–75 mins',
        details: 'Offer cow ghee, white lotus/jasmine, and Audumbara twigs into sacred Agni chanting Swayamvara Parvati & Katyayani Mantras.',
      },
      {
        step: 4,
        title: 'Purnahuti, Sumangali Blessings & White Grain Danam',
        sanskritTerm: 'पूर्णाहुतिः एवं शुक्र दानम्',
        durationNote: '20 mins',
        details: 'Donate white rice, white cloth, ghee, or contribute toward an underprivileged bride’s wedding (Kanyadanam seva).',
      },
    ],
    officialLinks: [
      { label: 'Srirangam Official HR&CE Portal', url: 'https://srirangamranganathar.hrce.tn.gov.in', authority: 'Govt of TN' },
      { label: 'TN HR&CE Online E-Services', url: 'https://templedarshan.hrce.tn.gov.in', authority: 'Govt of TN' },
      { label: 'Guruvayur Devaswom Official Portal', url: 'https://guruvayurdevaswom.in', authority: 'Kerala Devaswom' },
    ],
  },

  // 17. BHUMI / VASTU & GRIHA SHANTI DOSHA
  'vastu-dosha::0': {
    priceSummary: '₹1,500 – ₹3,000 (Temple Sudarshana/Vastu Seva) · ₹5,100 – ₹15,000 (Full Home Vastu Shanti + Homam)',
    ticketTiers: [
      {
        tier: 'Temple Sudarshana / Chandi / Kalyanotsavam Seva (Srisailam / Kanaka Durga / Tirumala)',
        price: '₹1,000 – ₹3,000',
        includes: 'Official temple Homam/Kalyanotsavam ticket seeking divine protection and prosperity for your residence or business.',
      },
      {
        tier: 'Complete Home Vastu Purusha Shanti & Sudarshana Homam',
        price: '₹5,100 – ₹15,000',
        includes: '3–4 hour on-site Griha Shanti with 2–3 Vedic purohits, Punyahavachanam, 45-Devata Vastu Mandala Puja, Navagraha & Sudarshana Homam, and copper Vastu Pratima.',
      },
    ],
    timings: {
      dailySlots: 'Brahma Muhurta to 11:30 AM (Home Griha Pravesh / Vastu Shanti) · Temple Homam Slots: 7:00 AM – 10:30 AM',
      reportingTime: 'Begin home Vastu Puja cleanly at sunrise during Shubha Hora; report 45 minutes early for temple Homam tickets.',
      bestMuhurta: 'Auspicious Griha Pravesh Muhurta, Ekadashi, Swati Nakshatra, Thursdays, and Mondays.',
    },
    bookingProcess: {
      mode: 'Official Devasthanam Online Portals + Qualified Vedic Purohit',
      steps: [
        'For Tirumala Kalyanotsavam / Arjitha Sevas, book exclusively at ttdevasthanams.ap.gov.in (released ~90 days in advance).',
        'For Srisailam or Vijayawada Kanaka Durga Homams, book online via tms.ap.gov.in or kanakadurgamma.org.',
        'For an on-site home Vastu Shanti & Sudarshana Homam, reserve certified Vedic scholars 15–20 days before your chosen Griha Pravesh / Shanti Muhurta.',
      ],
      requiredIdAndDocs: 'Aadhaar / Govt ID for temple online tickets; home floor-plan/facing direction for on-site Vastu Shanti.',
      dressCode: 'Festive traditional Indian attire (both householders participate together).',
      advanceTip: 'At Tirumala, remember to visit Sri Varaha Swamy temple first before Sri Venkateswara darshan as per ancient Agamic tradition.',
    },
    detailedProcess: [
      {
        step: 1,
        title: 'Go-Puja, Threshold Torana & Milk Boiling',
        sanskritTerm: 'गोपूंजा एवं क्षीर पाकः',
        durationNote: '25 mins',
        details: 'Decorate the main entrance with mango leaves and turmeric Swastika, honor the sacred cow (when possible), and boil fresh cow milk in the kitchen facing East.',
      },
      {
        step: 2,
        title: 'Ganapati Puja & Whole-Home Punyahavachanam',
        sanskritTerm: 'पुण्याहवाचनम् एवं शुद्धिकरणम्',
        durationNote: '30 mins',
        details: 'Sanctify Kalasha water with Vedic mantras and sprinkle every room and corner of the residence to clear stagnant energy.',
      },
      {
        step: 3,
        title: 'Vastu Purusha Mandala (45 Devatas) Worship',
        sanskritTerm: 'वास्तुपुरुष मण्डल पूजनम्',
        durationNote: '45 mins',
        details: 'Invoke Brahma in the central Brahmasthan and the directional guardians (Indra, Agni, Yama, Varuna, Vayu, Kubera, Ishana) with copper Vastu Pratima.',
      },
      {
        step: 4,
        title: 'Navagraha & Sudarshana Narasimha Homam',
        sanskritTerm: 'वास्तु एवं सुदर्शन हवनम्',
        durationNote: '75 mins',
        details: 'Offer 108 ahutis of Vastu Purusha Mantra and Sudarshana Narasimha Mantra into sacred Agni with mango/peepal samidha and cow ghee.',
      },
      {
        step: 5,
        title: 'Maha Purnahuti, Raksha Bandhan & Annadanam',
        sanskritTerm: 'महापूर्णाहुतिः एवं अन्नदानम्',
        durationNote: '25 mins',
        details: 'Conclude with Maha Aarti, circulate the sacred camphor flame across all rooms, and serve sattvic meals to priests, elders, and guests.',
      },
    ],
    officialLinks: [
      { label: 'TTD Tirumala Official Booking', url: 'https://ttdevasthanams.ap.gov.in', authority: 'TTD / Govt of AP' },
      { label: 'Srisailam AP TMS Portal', url: 'https://tms.ap.gov.in', authority: 'Govt of AP' },
      { label: 'Kanaka Durga Official Portal', url: 'https://kanakadurgamma.org', authority: 'AP Devasthanam' },
      { label: 'Srirangam Official HR&CE Portal', url: 'https://srirangamranganathar.hrce.tn.gov.in', authority: 'Govt of TN' },
    ],
  },
};

// Complete Temple-wise Ticket Price, Timings, Booking Process & Official Website Links for all 21 Temples
export const DOSHA_TEMPLE_BOOKING_GUIDES: Record<string, TempleBookingGuide> = {
  srikalahasti: {
    templeId: 'srikalahasti',
    priceRangeBadge: '₹500 – ₹5,000',
    darshanTimings: '6:00 AM – 9:00 PM daily (Uniquely stays open during Solar & Lunar Eclipses)',
    doshaPujaTimings: 'Rahu–Ketu Pooja: 6:00 AM – 6:00 PM (continuous hourly batches; ~35–45 mins per batch)',
    reportingGuidance: 'Report 45 mins prior at the Rahu–Ketu Seva Mandapam with e-ticket & original Govt ID.',
    ticketPrices: [
      { sevaName: 'Rahu–Ketu Pooja (General / Outer Mandapam)', price: '₹500 / ₹750', notes: 'Includes temple pooja samagri kit & general darshan' },
      { sevaName: 'Rahu–Ketu Pooja (Special Inner Mandapam)', price: '₹1,500 / ₹2,500', notes: 'Closer seating, silver Naga pair & quicker darshan' },
      { sevaName: 'Rahu–Ketu Pooja (Antaralaya / Couple Special)', price: '₹5,000', notes: 'Prime sanctum corridor seating, pure silver Nagas & priority darshan' },
      { sevaName: 'Rudrabhishekam to Vayu Linga', price: '₹500 – ₹1,500', notes: 'Morning slots (6:30 AM – 10:30 AM)' },
    ],
    bookingMode: 'Online AP Govt Portal + Temple Counter',
    bookingSteps: [
      'Visit aptemple.ap.gov.in or srikalahasthitemple.org and choose "Sri Kalahasti Temple -> Pratyaksha Seva Tickets".',
      'Select "Rahu–Ketu Pooja", pick your ticket slab (₹500 to ₹5,000), date, and reporting batch.',
      'Login with mobile OTP, enter devotee names and Aadhaar/Passport ID, pay via UPI/Card, and download the QR ticket.',
      'On-spot tickets are also issued at the temple Devasthanam counter from 6:00 AM onwards.',
    ],
    dressCodeAndId: 'Traditional attire (Dhoti/Kurta or formal wear for men; Saree/Salwar for women) + Original Aadhaar/Passport.',
    officialLinks: [
      { label: 'Sri Kalahasti Official Website', url: 'https://www.srikalahasthitemple.org', authority: 'Official Devasthanam' },
      { label: 'AP Govt Online Seva Booking', url: 'https://aptemple.ap.gov.in', authority: 'Govt of Andhra Pradesh' },
    ],
    advisoryNote: 'Book strictly via aptemple.ap.gov.in or official temple counters—avoid unauthorized agents outside the gopuram.',
  },
  trimbakeshwar: {
    templeId: 'trimbakeshwar',
    priceRangeBadge: '₹2,100 – ₹15,000',
    darshanTimings: '5:30 AM – 9:00 PM daily (VIP Darshan ₹200 at official trust counter)',
    doshaPujaTimings: 'Kaal Sarp Puja: 6:30 AM – 11:30 AM · Narayan Nagbali: 3 consecutive days (6:30 AM – 12:30 PM)',
    reportingGuidance: 'Arrive the evening prior for Narayan Nagbali; take morning bath at Kushavarta Tirtha before Sankalpam.',
    ticketPrices: [
      { sevaName: 'Trust Online Rudrabhishek Puja (Sabhamandapam)', price: '₹2,100', notes: 'Booked directly on trimbakeshwartrust.com' },
      { sevaName: 'Kaal Sarp Dosh Shanti Puja', price: '₹2,100 – ₹5,100', notes: 'Conducted by authorized Tamrapatradhari Purohits (incl. samagri)' },
      { sevaName: 'Tripindi Shraddha (1-Day Pitru Shanti)', price: '₹2,500 – ₹4,500', notes: 'Single-day ancestral liberation rite' },
      { sevaName: 'Narayan Nagbali (3-Day Vedic Ritual)', price: '₹7,500 – ₹15,000', notes: '3-day complete vidhi with samagri & Brahma-Bhojana' },
    ],
    bookingMode: 'Official Trust Portal + Authorized Tamrapatradhari Purohits',
    bookingSteps: [
      'For official Trust Rudrabhishek (₹2,100) or Laghurudra (₹21,000), book directly at trimbakeshwartrust.com.',
      'For Kaal Sarp Shanti, Tripindi Shraddha, or 3-day Narayan Nagbali, verify authorized Tamrapatradhari Purohits via purohitsangh.org.',
      'Confirm muhurta dates and full package inclusions (samagri, meals, stay) 15–30 days prior to travel.',
    ],
    dressCodeAndId: 'Men: Fresh white Dhoti & Kurta/Sovale; Women: White/light Saree (avoid black/green for Pitru rites) + Aadhaar ID.',
    officialLinks: [
      { label: 'Trimbakeshwar Devasthan Trust', url: 'https://trimbakeshwartrust.com', authority: 'Official Trust' },
      { label: 'Trimbakeshwar Purohit Sangh', url: 'https://www.purohitsangh.org', authority: 'Authorized Purohits' },
    ],
    advisoryNote: 'Verify Tamrapatra credentials before paying advance fees for Narayan Nagbali or Kaal Sarp Puja.',
  },
  'kukke-subrahmanya': {
    templeId: 'kukke-subrahmanya',
    priceRangeBadge: '₹400 – ₹4,200',
    darshanTimings: '6:30 AM – 1:30 PM & 3:30 PM – 8:00 PM daily',
    doshaPujaTimings: 'Ashlesha Bali: 7:00 AM, 9:00 AM & 10:30 AM · Sarpa Samskara: Day 1 (7:30 AM) & Day 2 (5:30 AM)',
    reportingGuidance: 'Bathe in Kumaradhara River first; verify ITMS booking slip at Seva Counter by 7:00 AM.',
    ticketPrices: [
      { sevaName: 'Ashlesha Bali Pooja (1-Day)', price: '₹500 – ₹600', notes: 'Online ITMS or early morning temple counter' },
      { sevaName: 'Sarpa Samskara (2-Day Ritual)', price: '₹3,200 – ₹4,200', notes: 'Online advance booking mandatory; covers up to 4 family members' },
      { sevaName: 'Naga Prathishta Seva', price: '₹400 – ₹1,200', notes: 'Morning slot; subject to Nakshatra/calendar availability' },
      { sevaName: 'Panchamrita Mahabishekam', price: '₹300 – ₹500', notes: 'Morning sanctum abhishekam' },
    ],
    bookingMode: 'Karnataka Govt ITMS Online Portal (Mandatory for Sarpa Samskara)',
    bookingSteps: [
      'Go to itms.kar.nic.in (Karnataka Integrated Temple Management System) and select "Kukke Shree Subrahmanya Temple".',
      'Choose Seva (Sarpa Samskara / Ashlesha Bali / Naga Prathishta), check green available dates, and enter family details.',
      'Pay online and print the official ITMS Seva ticket.',
      'Book official Devasthanam rooms separately via karnatakatemplesaccommodation.com.',
    ],
    dressCodeAndId: 'Men must remove shirts/vests inside the inner sanctum (wear Dhoti/Panche); Women in Saree/Churidar + Original Aadhaar.',
    officialLinks: [
      { label: 'Karnataka Govt ITMS Seva Booking', url: 'https://itms.kar.nic.in', authority: 'Govt of Karnataka' },
      { label: 'Official Temple Room Booking', url: 'https://www.karnatakatemplesaccommodation.com', authority: 'Govt of Karnataka' },
    ],
    advisoryNote: 'Sarpa Samskara is NOT booked offline on arrival—always secure slots on itms.kar.nic.in 30–60 days ahead.',
  },
  rameswaram: {
    templeId: 'rameswaram',
    priceRangeBadge: '₹25 – ₹5,000',
    darshanTimings: '5:00 AM – 1:00 PM & 3:00 PM – 9:00 PM (Sphatika Linga Mani Darshan: 5:00 AM – 6:00 AM)',
    doshaPujaTimings: 'Agni Theertham Tarpanam & Thila Homam: 5:30 AM – 12:00 PM · 22 Wells Snanam: 6:00 AM – 6:00 PM',
    reportingGuidance: 'Complete Agni Theertham sea dip & Thila Homam first, then 22 Wells Snanam, then dry clothes for Darshan.',
    ticketPrices: [
      { sevaName: '22 Sacred Wells (Theertham) Official Ticket', price: '₹25', notes: 'Issued at temple HR&CE counter' },
      { sevaName: 'Sphatika Linga Mani Darshan (5–6 AM)', price: '₹50', notes: 'Early morning special queue ticket' },
      { sevaName: 'Agni Theertham Tila Tarpanam / Pinda Daan', price: '₹500 – ₹1,500', notes: 'With authorized seaside Tirtha Purohits' },
      { sevaName: 'Full Thila Homam / Naga Prathishta', price: '₹2,500 – ₹5,000', notes: 'Vedic Pitru/Sarpa Shanti Homam package' },
    ],
    bookingMode: 'TN HR&CE Portal & Temple Counter + Authorized Tirtha Purohits',
    bookingSteps: [
      'Check live temple schedules and e-sevas on hrce.tn.gov.in or templedarshan.hrce.tn.gov.in.',
      'Purchase Mani Darshan (₹50) and 22-Well Snanam (₹25) tickets directly at the official HR&CE temple counters.',
      'For Thila Homam or Naga Prathishta, verify pricing upfront with recognized Tirtha Purohits near Agni Theertham.',
    ],
    dressCodeAndId: 'Traditional Dhoti/Saree; carry dry spare clothes to change after 22-Well Snanam (wet clothes not allowed inside sanctum).',
    officialLinks: [
      { label: 'TN HR&CE Official Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of Tamil Nadu' },
      { label: 'TN HR&CE Online E-Services', url: 'https://templedarshan.hrce.tn.gov.in', authority: 'Govt of Tamil Nadu' },
    ],
    advisoryNote: 'Only ₹25 is required for the 22-Well Snanam ticket—do not overpay touts for well-bathing access.',
  },
  'vaitheeswaran-koil': {
    templeId: 'vaitheeswaran-koil',
    priceRangeBadge: '₹50 – ₹2,500',
    darshanTimings: '6:00 AM – 1:00 PM & 4:00 PM – 9:00 PM daily',
    doshaPujaTimings: 'Angaraka (Chevvai) Archana & Abhishekam: 6:30 AM – 12:30 PM & 4:30 PM – 8:00 PM (Special on Tuesdays)',
    reportingGuidance: 'Take a holy sprinkle/bath at Siddhamirtham Tank, dissolve jaggery/pepper offering for health, then visit Angaraka shrine.',
    ticketPrices: [
      { sevaName: 'Angaraka (Chevvai) Dosha Archana', price: '₹50 – ₹200', notes: 'Red flower & toor dal archana at Mars sanctum' },
      { sevaName: 'Selva Muthukumara / Angaraka Abhishekam', price: '₹500 – ₹1,500', notes: 'Tuesday special Panchamrita / Milk Abhishekam' },
      { sevaName: 'Chevvai / Kuja Shanti Homam', price: '₹2,100 – ₹3,500', notes: 'Scheduled with temple archakas/office' },
    ],
    bookingMode: 'Temple Office Counter (Dharumai Adheenam / TN HR&CE)',
    bookingSteps: [
      'Purchase official Archana and Abhishekam receipts directly at the temple office counter inside the main prakaram.',
      'Check festival timings and Navagraha circuit announcements on hrce.tn.gov.in.',
      'Bring red vastra, toor dal, and red oleander flowers (readily available near temple entrance) for Tuesday Angaraka worship.',
    ],
    dressCodeAndId: 'Traditional Indian attire; red or saffron accents auspicious on Tuesdays.',
    officialLinks: [
      { label: 'TN HR&CE Official Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of Tamil Nadu' },
      { label: 'TN HR&CE Online E-Services', url: 'https://templedarshan.hrce.tn.gov.in', authority: 'Govt of Tamil Nadu' },
    ],
    advisoryNote: 'Obtain official receipts at the temple office for all Abhishekam and Pariharam offerings.',
  },
  'mangalnath-ujjain': {
    templeId: 'mangalnath-ujjain',
    priceRangeBadge: '₹1,100 – ₹5,500',
    darshanTimings: '6:00 AM – 8:00 PM daily (Bhat Puja strictly 6:00 AM – 1:00 PM / max 3:30 PM)',
    doshaPujaTimings: 'Bhat Puja & Mangal Shanti: 6:00 AM – 1:00 PM daily (NOT performed during evening Shringar)',
    reportingGuidance: 'Reach Mangalnath Temple by 7:30 AM on Tuesdays; obtain official Govt receipt slip at the temple counter.',
    ticketPrices: [
      { sevaName: 'Official Temple Bhat Puja Receipt + Standard Vidhi', price: '₹1,100 – ₹2,500', notes: 'Includes official temple slip, cooked rice lepanam & Sankalpam' },
      { sevaName: 'Bhat Puja + Kuja / Angarak Shanti Homam', price: '₹3,100 – ₹5,500', notes: 'Full Khadira samidha Havan, red vastra & masoor dal danam' },
      { sevaName: 'Shipra Ram Ghat Kaal Sarp Shanti', price: '₹2,100 – ₹4,100', notes: 'Conducted in morning muhurta near Shipra Ghat' },
    ],
    bookingMode: 'Official Temple Counter Receipt + Authorized Local Priests',
    bookingSteps: [
      'Arrive at Mangalnath Temple in the morning and purchase the official government-printed Bhat Puja receipt at the temple counter.',
      'Engage an authorized temple priest at the counter with your receipt; confirm whether cooked rice (Bhat), red cloth, and Havan samagri are included.',
      'For nearby Mahakaleshwar Jyotirlinga Bhasma Aarti, book separately at shrimahakaleshwar.com.',
    ],
    dressCodeAndId: 'Traditional attire (Dhoti-Kurta / Saree required for Garbhalaya entry) + Aadhaar ID.',
    officialLinks: [
      { label: 'Mangalnath Temple Ujjain Guide', url: 'https://mangalnathmandirujjain.in', authority: 'Temple Resource' },
      { label: 'Mahakaleshwar Official Portal (Ujjain)', url: 'https://shrimahakaleshwar.com', authority: 'MP Temple Trust' },
    ],
    advisoryNote: 'Always collect the official printed Mangalnath temple receipt before starting Bhat Puja.',
  },
  thirunallar: {
    templeId: 'thirunallar',
    priceRangeBadge: '₹50 – ₹2,500',
    darshanTimings: '6:00 AM – 12:30 PM & 4:30 PM – 8:30 PM (Saturdays: 5:00 AM – 9:00 PM)',
    doshaPujaTimings: 'Saneeswara Archana & Ellu Deepam: Throughout darshan hours · Special Shani Abhishekam: 7:00 AM & 5:30 PM on Saturdays',
    reportingGuidance: 'Bathe at Nala Theertham first, wear fresh dry attire, worship Dharbaranyeswarar first, then Saneeswara Bhagavan.',
    ticketPrices: [
      { sevaName: 'Saneeswara Bhagavan Archana / Ellu Deepam', price: '₹50 – ₹200', notes: 'Official counter ticket + sesame oil lamp' },
      { sevaName: 'Special Quick Darshan (Saturday)', price: '₹100 – ₹200', notes: 'Devasthanam counter ticket on peak Saturdays' },
      { sevaName: 'Shani Shanti / Peyarchi Homam', price: '₹1,500 – ₹3,500', notes: 'Scheduled through Devasthanam office' },
    ],
    bookingMode: 'Official Devasthanam Counter + Portal Updates',
    bookingSteps: [
      'Check official pooja schedules, Shani Peyarchi dates, and notices on thirunallarutemple.org.',
      'Purchase Archana, Abhishekam, and Special Darshan tickets directly at the Sri Dharbaranyeswaraswamy Devasthanam counters inside the temple.',
      'Arrive early (6:00 AM) on Saturdays and Shani Trayodashi to complete Nala Theertham bath comfortably.',
    ],
    dressCodeAndId: 'Clean traditional attire; never discard clothes inside Nala Theertham tank water.',
    officialLinks: [
      { label: 'Thirunallar Devasthanam Official Site', url: 'https://thirunallarutemple.org', authority: 'Puducherry Devasthanam' },
    ],
    advisoryNote: 'All authentic sevas are billed only at the Executive Officer’s official Devasthanam ticket counters.',
  },
  thirunageswaram: {
    templeId: 'thirunageswaram',
    priceRangeBadge: '₹100 – ₹1,500',
    darshanTimings: '6:00 AM – 12:45 PM & 4:00 PM – 8:30 PM daily',
    doshaPujaTimings: 'Rahu Kalam Milk Abhishekam: Daily during Rahu Kalam (Sun 4:30–6 PM, Tue 3–4:30 PM, Fri 10:30–12 PM, etc.) + 11:30 AM & 5:30 PM',
    reportingGuidance: 'Join the Rahu Sanctum queue at least 45–60 mins before Rahu Kalam starts.',
    ticketPrices: [
      { sevaName: 'Rahu Kalam Milk Abhishekam Ticket', price: '₹100 – ₹500', notes: 'Official HR&CE counter ticket (bring/buy pure milk packet inside)' },
      { sevaName: 'Rahu Shanti Archana & Blue Vastra Seva', price: '₹50 – ₹200', notes: 'Includes black gram & mandarai flower archana' },
      { sevaName: 'Rahu–Ketu Peyarchi Special Lakshaarchana', price: '₹500 – ₹1,500', notes: 'During transit festival periods' },
    ],
    bookingMode: 'TN HR&CE Counter + Official Portal',
    bookingSteps: [
      'Check daily Rahu Kalam timing and HR&CE updates at hrce.tn.gov.in or templedarshan.hrce.tn.gov.in.',
      'Purchase the official Milk Abhishekam ticket at the Thirunageswaram HR&CE counter 1 hour before Rahu Kalam.',
      'Worship Lord Naganathaswamy first, then proceed to the separate Rahu Bhagavan sanctum for the blue-turning milk abhishekam.',
    ],
    dressCodeAndId: 'Traditional Indian attire; blue cloth & black urad offering available near temple counter.',
    officialLinks: [
      { label: 'TN HR&CE Official Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of Tamil Nadu' },
      { label: 'TN HR&CE Online E-Services', url: 'https://templedarshan.hrce.tn.gov.in', authority: 'Govt of Tamil Nadu' },
    ],
    advisoryNote: 'Buy milk abhishekam tickets exclusively from the HR&CE counter inside the temple premises.',
  },
  'gaya-vishnupad': {
    templeId: 'gaya-vishnupad',
    priceRangeBadge: '₹1,500 – ₹7,500',
    darshanTimings: '5:00 AM – 9:00 PM daily',
    doshaPujaTimings: 'Pinda Daan & Gaya Shraddha: 6:00 AM – 1:00 PM daily (Phalgu River, Vishnupad Vedis & Akshayavat)',
    reportingGuidance: 'Observe morning fast before Pinda Daan; bring list of departed ancestors (Pitru & Matru lineage).',
    ticketPrices: [
      { sevaName: '1-Day Principal Gaya Pinda Daan (Phalgu + Vishnupad + Akshayavat)', price: '₹1,500 – ₹3,500', notes: 'Includes Pinda samagri & Gayawal Panda guidance' },
      { sevaName: '3-Day Extended Gaya Shraddha (16/45 Vedis)', price: '₹5,100 – ₹11,000', notes: 'Comprehensive ancestral rites across major Gaya vedis' },
      { sevaName: 'Vishnupad Tulasi & Vishnu Sahasranama Archana', price: '₹100 – ₹500', notes: 'Inside Vishnupad sanctum' },
    ],
    bookingMode: 'Bihar Tourism Pitru Paksha Portal + Authorized Gayawal Pandas',
    bookingSteps: [
      'Check official Pitru Paksha Mela schedules, verified stay camps, and Pinda Daan guides on tourism.bihar.gov.in.',
      'Coordinate with recognized traditional Gayawal Panda families at Vishnupad Temple and agree on total dakshina & samagri clearly beforehand.',
      'Complete the three core vedis—Phalgu River, Vishnupad Temple, and Akshayavat—followed by Vishnupad Dharmashila darshan.',
    ],
    dressCodeAndId: 'Traditional white/light Dhoti-Kurta or Saree + Aadhaar ID.',
    officialLinks: [
      { label: 'Bihar Tourism Official Gaya Guide', url: 'https://tourism.bihar.gov.in', authority: 'Govt of Bihar' },
    ],
    advisoryNote: 'Fix the complete Pinda Daan dakshina and samagri cost transparently before beginning the Sankalpam.',
  },
  'shani-shingnapur': {
    templeId: 'shani-shingnapur',
    priceRangeBadge: '₹201 – ₹2,100',
    darshanTimings: 'Open 24 Hours (Aarti: 4:30 AM & 6:30 PM)',
    doshaPujaTimings: 'Tailabhishekam & Shani Shanti: 5:00 AM – 9:00 PM daily (Special rush on Saturdays & Shani Amavasya)',
    reportingGuidance: 'Purchase pure sesame oil & offerings at authorized trust outlets; follow trust queue discipline at the Swayambhu Shila platform.',
    ticketPrices: [
      { sevaName: 'Sesame Oil (Til Tel) Offering & Darshan', price: 'Free Darshan / ₹100 – ₹201', notes: 'General darshan is free; sesame oil available at trust counters' },
      { sevaName: 'Trust Shani Shanti Abhishek / Puja Receipt', price: '₹201 – ₹1,100', notes: 'Official Shri Shaneshwar Devasthan Trust receipt' },
      { sevaName: 'Complete Shani Shanti Homam', price: '₹2,100 – ₹4,100', notes: 'Arranged at authorized Yagashala on Saturdays' },
    ],
    bookingMode: 'Official Trust Counter (No Unauthorized Third-Party Apps)',
    bookingSteps: [
      'Check official guidelines, darshan rules, and trust notices at shanidev.com.',
      'Visit the temple trust counter directly on arrival for official Abhishek receipts and donations.',
      'Perform Tailabhishekam strictly according to trust queue rules and receive sacred Udhi/Prasadam.',
    ],
    dressCodeAndId: 'Clean traditional attire (saffron/blue/white) + Aadhaar ID for trust guest house.',
    officialLinks: [
      { label: 'Shri Shaneshwar Devasthan Official Site', url: 'https://www.shanidev.com', authority: 'Official Trust' },
    ],
    advisoryNote: 'Shri Shaneshwar Devasthan Trust explicitly cautions devotees against unauthorized third-party online pooja apps.',
  },
  'alangudi-guru': {
    templeId: 'alangudi-guru',
    priceRangeBadge: '₹50 – ₹2,500',
    darshanTimings: '6:00 AM – 1:00 PM & 4:00 PM – 8:30 PM daily',
    doshaPujaTimings: 'Guru Archana & 24-Lamp Worship: Throughout darshan hours (Special Abhishekam Thursdays 7:30 AM & 5:30 PM)',
    reportingGuidance: 'Visit on Thursdays; perform 24 clockwise pradakshinas around Dakshinamurthy sanctum.',
    ticketPrices: [
      { sevaName: 'Dakshinamurthy Guru Archana', price: '₹50 – ₹200', notes: 'Official HR&CE counter receipt' },
      { sevaName: 'Thursday Special Guru Abhishekam', price: '₹500 – ₹1,500', notes: 'Panchamrita & yellow vastra offering' },
      { sevaName: 'Guru Peyarchi Lakshaarchana / Homam', price: '₹500 – ₹2,500', notes: 'During annual Jupiter transit' },
    ],
    bookingMode: 'TN HR&CE Counter + Official Portal',
    bookingSteps: [
      'Check Guru Peyarchi schedules and e-sevas on hrce.tn.gov.in or templedarshan.hrce.tn.gov.in.',
      'Buy Archana and Abhishekam receipts directly at the Alangudi temple HR&CE counter.',
      'Offer yellow jasmine flowers and chickpea garland (Kondaikadalai Malai) to Lord Dakshinamurthy.',
    ],
    dressCodeAndId: 'Traditional attire (yellow/cream preferred on Thursdays).',
    officialLinks: [
      { label: 'TN HR&CE Official Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of Tamil Nadu' },
      { label: 'TN HR&CE Online E-Services', url: 'https://templedarshan.hrce.tn.gov.in', authority: 'Govt of Tamil Nadu' },
    ],
    advisoryNote: 'Obtain official TN HR&CE receipts for all Guru Archana and Peyarchi sevas.',
  },
  thirumanancheri: {
    templeId: 'thirumanancheri',
    priceRangeBadge: '₹150 – ₹750',
    darshanTimings: '7:00 AM – 12:30 PM & 4:00 PM – 8:00 PM daily',
    doshaPujaTimings: 'Vivaha Prarthana Archana: Continuous batches during temple hours (Mondays, Fridays & Pradosham peak)',
    reportingGuidance: 'Carry two fresh wedding-style garlands, coconut, bananas, turmeric & kumkum for Vivaha Prarthana.',
    ticketPrices: [
      { sevaName: 'Vivaha Prarthana Garland Exchange Archana', price: '₹300 – ₹500', notes: 'Official HR&CE counter ticket; one consecrated garland returned as prasadam' },
      { sevaName: 'Rahu–Ketu Marriage Delay Pariharam Archana', price: '₹150 – ₹350', notes: 'Performed at temple shrine' },
      { sevaName: 'Post-Marriage Thanksgiving Archana', price: '₹200 – ₹500', notes: 'Performed when returning as a blessed married couple' },
    ],
    bookingMode: 'TN HR&CE Counter + Official Portal',
    bookingSteps: [
      'Check temple timings and e-services at hrce.tn.gov.in or templedarshan.hrce.tn.gov.in.',
      'Purchase the official Vivaha Prarthana ticket at the temple counter on arrival.',
      'Hand over the two garlands during Archana; keep the returned blessed garland respectfully in your home altar until wedding.',
    ],
    dressCodeAndId: 'Festive traditional Indian attire (saree / dhoti / kurta).',
    officialLinks: [
      { label: 'TN HR&CE Official Portal', url: 'https://hrce.tn.gov.in', authority: 'Govt of Tamil Nadu' },
      { label: 'TN HR&CE Online E-Services', url: 'https://templedarshan.hrce.tn.gov.in', authority: 'Govt of Tamil Nadu' },
    ],
    advisoryNote: 'Avoid touts outside the temple—purchase Archana tickets solely at the HR&CE counter inside.',
  },
  mannarasala: {
    templeId: 'mannarasala',
    priceRangeBadge: '₹150 – ₹2,500',
    darshanTimings: '5:00 AM – 12:00 PM & 5:30 PM – 7:30 PM daily (Sundays & Ayilyam open till 1:00 PM)',
    doshaPujaTimings: 'Noorum Palum & Uruli Kamazhthal: 6:00 AM – 11:30 AM · Ayilyam Sarpabali: Monthly Ayilyam Nakshatra',
    reportingGuidance: 'Maintain silence in the sacred forest kavu; couples seeking Uruli Kamazhthal should arrive by 7:30 AM.',
    ticketPrices: [
      { sevaName: 'Noorum Palum (Turmeric, Rice Flour & Milk Seva)', price: '₹150 – ₹500', notes: 'Signature Sarpa Dosha pacification vazhipadu' },
      { sevaName: 'Uruli Kamazhthal (Progeny Blessing Vow)', price: '₹1,200 – ₹2,500', notes: 'Includes traditional bell-metal Uruli & Amma’s blessings' },
      { sevaName: 'Ayilyam Nakshatra Special Puja / Sarpabali', price: '₹500 – ₹2,000', notes: 'Performed on monthly Ayilyam star' },
    ],
    bookingMode: 'Official Temple Counter + Trust Website Info',
    bookingSteps: [
      'Review official temple schedules, festival dates (Kanni/Thulam Ayilyam), and vazhipadu list on mannarasala.org.',
      'Register your Noorum Palum or Uruli Kamazhthal vazhipadu at the official Mannarasala Devaswom counter inside the temple.',
      'Seek blessings from Mannarasala Amma (chief priestess) during designated morning darshan hours.',
    ],
    dressCodeAndId: 'Traditional Kerala attire (Mundu for men; Saree or traditional Churidar for women).',
    officialLinks: [
      { label: 'Mannarasala Official Temple Website', url: 'https://www.mannarasala.org', authority: 'Official Family Trust' },
    ],
    advisoryNote: 'Respect the sacred snake grove ecology; photography is strictly restricted inside the sanctum.',
  },
  somnath: {
    templeId: 'somnath',
    priceRangeBadge: '₹300 – ₹5,100',
    darshanTimings: '6:00 AM – 10:00 PM daily (Aarti: 7:00 AM, 12:00 PM & 7:00 PM)',
    doshaPujaTimings: 'Morning Rudrabhishekam / Mahapuja / Bilva Puja: 7:30 AM – 11:30 AM & 4:30 PM – 6:30 PM',
    reportingGuidance: 'Report at the Somnath Trust Puja Counter 30 mins prior with online receipt; visit Triveni Sangam in the morning.',
    ticketPrices: [
      { sevaName: 'Bilva Puja / Somavara Rudrabhishekam', price: '₹300 – ₹1,100', notes: 'Official Shree Somnath Trust online/counter ticket' },
      { sevaName: 'Mahamrityunjaya Japam / Tatkal Mahapuja', price: '₹1,500 – ₹3,100', notes: 'Ideal for Chandra & Grahan Dosha pacification' },
      { sevaName: 'Laghu Rudra / Dhwaja Puja', price: '₹5,100+', notes: 'Advance booking via official trust portal' },
    ],
    bookingMode: 'Official Shree Somnath Trust Online Portal + Counter',
    bookingSteps: [
      'Visit somnath.org and select "Online Puja Booking" or "Guest House Booking".',
      'Choose your puja type (Bilva Puja / Rudrabhishekam / Mahapuja), date, and devotee details.',
      'Complete online payment and carry the digital/printed Trust receipt with Aadhaar ID to the temple Puja Office.',
    ],
    dressCodeAndId: 'Decent traditional attire (mobile phones, leather belts, and cameras must be deposited free at official cloakroom) + Aadhaar ID.',
    officialLinks: [
      { label: 'Shree Somnath Trust Official Portal', url: 'https://somnath.org', authority: 'Official Trust' },
    ],
    advisoryNote: 'Book both pujas and Trust Guest Houses (Sagar Darshan / Lilavati) exclusively via somnath.org.',
  },
  'srisailam-mallikarjuna': {
    templeId: 'srisailam-mallikarjuna',
    priceRangeBadge: '₹500 – ₹5,000',
    darshanTimings: '4:30 AM – 3:30 PM & 6:00 PM – 10:00 PM daily',
    doshaPujaTimings: 'Garbhalaya Abhishekam & Sparsha Darshan: 6:00 AM – 11:30 AM · Kumkumarchana & Chandi Homam: 7:00 AM – 11:00 AM',
    reportingGuidance: 'Bathe at Patala Ganga (Krishna River) first; report 45 mins prior to your AP TMS booked Seva slot.',
    ticketPrices: [
      { sevaName: 'Sparsha Darshan Ticket', price: '₹500', notes: 'Direct touch darshan of Mallikarjuna Jyotirlinga (limited slots)' },
      { sevaName: 'Garbhalaya Rudrabhishekam (Couple)', price: '₹1,500 – ₹2,500', notes: 'Traditional dress mandatory; official TMS slot' },
      { sevaName: 'Bhramaramba Devi Kumkumarchana', price: '₹1,000 – ₹1,500', notes: 'Performed at Maha Shakti Peetha shrine' },
      { sevaName: 'Chandi Homam / Rudra Homam', price: '₹3,000 – ₹5,000', notes: 'Yagashala Seva booked online via AP TMS' },
    ],
    bookingMode: 'AP Govt Online TMS Portal (Advance Strongly Recommended)',
    bookingSteps: [
      'Visit tms.ap.gov.in (Andhra Pradesh Temple Management Services) and choose "Sri Bhramaramba Mallikarjuna Swamy, Srisailam".',
      'Log in with mobile OTP, select Arjitha Seva (Rudrabhishekam / Kumkumarchana / Homam) or Sparsha Darshan.',
      'Enter devotee Aadhaar details, pay online, and download the QR-coded Seva Ticket + Srisailam accommodation booking.',
    ],
    dressCodeAndId: 'Strict traditional dress mandatory for Garbhalaya Abhishekam & Sparsha Darshan (Dhoti-Kurta / Saree) + Original Aadhaar.',
    officialLinks: [
      { label: 'Srisailam AP TMS Official Booking', url: 'https://tms.ap.gov.in', authority: 'Govt of Andhra Pradesh' },
      { label: 'AP Govt Temple Seva Portal', url: 'https://aptemple.ap.gov.in', authority: 'Govt of Andhra Pradesh' },
    ],
    advisoryNote: 'Sparsha Darshan and Garbhalaya Abhishekam slots sell out rapidly on Mondays and Karthika Masam—book only on tms.ap.gov.in.',
  },
  'guruvayur-krishna': {
    templeId: 'guruvayur-krishna',
    priceRangeBadge: '₹100 – ₹2,500',
    darshanTimings: '3:00 AM – 1:30 PM & 4:30 PM – 9:15 PM daily (Nirmalya Darshan at 3:00 AM)',
    doshaPujaTimings: 'Santana Gopala Archana, Palpayasam & Thulabharam: 5:30 AM – 12:30 PM · Special Darshan: Virtual Queue slots',
    reportingGuidance: 'Follow strict Kerala dress code; report 30 mins prior to your Virtual Queue time slot.',
    ticketPrices: [
      { sevaName: 'Virtual Queue Darshan', price: 'Free (Online Slot) / ₹1,000 (Ghee Lamp Special)', notes: 'Book slot on guruvayurdevaswom.in' },
      { sevaName: 'Santana Gopala Archana / Palpayasam Vazhipadu', price: '₹150 – ₹500', notes: 'Popular progeny & Chandra peace offering' },
      { sevaName: 'Thulabharam Seva', price: '₹500 – ₹2,500 (varies by offering)', notes: 'Weighing against banana, sugar, jaggery, or butter' },
      { sevaName: 'Choroonu (First Rice) / Vivaha Booking', price: '₹500 – ₹1,500', notes: 'Online advance registration via Devaswom portal' },
    ],
    bookingMode: 'Official Guruvayur Devaswom Online Portal',
    bookingSteps: [
      'Visit guruvayurdevaswom.in and create a devotee login using your mobile number/email.',
      'Select Virtual Queue Darshan, Vazhipadu (offering), Thulabharam, or Guest House booking.',
      'Pay securely online and carry a printed/mobile copy of the receipt along with original Aadhaar ID.',
    ],
    dressCodeAndId: 'Strictly enforced: Men in Mundu (dhoti) bare-chested (only a small veshti/angavastram allowed); Women in Saree, Set-Mundu, or Salwar-Kameez.',
    officialLinks: [
      { label: 'Guruvayur Devaswom Official Portal', url: 'https://guruvayurdevaswom.in', authority: 'Kerala Devaswom' },
    ],
    advisoryNote: 'Only Hindu devotees in traditional attire are permitted inside the Nalambalam; book Virtual Queue exclusively on guruvayurdevaswom.in.',
  },
  'srirangam-ranganathaswamy': {
    templeId: 'srirangam-ranganathaswamy',
    priceRangeBadge: '₹50 – ₹1,500',
    darshanTimings: '6:00 AM – 9:00 PM (Vishwaroopa Seva: 6:00 AM – 7:15 AM; intermittent breaks for Naivedyam)',
    doshaPujaTimings: 'Ranganayaki Thayar Friday Archana: 7:30 AM – 12:00 PM & 5:30 PM – 8:00 PM · Chakrathazhwar Seva: Morning & Evening',
    reportingGuidance: 'Bathe at Amma Mandapam (River Cauvery) before darshan; visit Chakrathazhwar Sannidhi for obstacle removal.',
    ticketPrices: [
      { sevaName: 'Quick Darshan Ticket (Official HR&CE)', price: '₹50 / ₹250', notes: 'Available at official temple counters & HR&CE portal' },
      { sevaName: 'Vishwaroopa Darshan (6:00 AM)', price: '₹50', notes: 'Early morning auspicious darshan' },
      { sevaName: 'Ranganayaki Thayar Friday Archana / Sahasranama', price: '₹100 – ₹500', notes: 'Kalathra & Shukra Dosha pacification' },
      { sevaName: 'Sudarshana Chakrathazhwar / Garuda Seva', price: '₹200 – ₹1,000', notes: 'Protection from planetary & Vastu turbulence' },
    ],
    bookingMode: 'Official Srirangam HR&CE Portal + Temple Counter',
    bookingSteps: [
      'Visit srirangamranganathar.hrce.tn.gov.in or templedarshan.hrce.tn.gov.in for official e-sevas and darshan updates.',
      'Purchase ₹50 / ₹250 Quick Darshan or Archana tickets online or at the official HR&CE kiosks near Ranga Ranga Gopuram.',
      'Visit Sri Ranganayaki Thayar Sannidhi and Chakrathazhwar Sannidhi after main Perumal Darshan.',
    ],
    dressCodeAndId: 'Traditional Indian attire (Dhoti/Kurta or Saree/Salwar) + Aadhaar ID for online e-tickets.',
    officialLinks: [
      { label: 'Srirangam Official HR&CE Portal', url: 'https://srirangamranganathar.hrce.tn.gov.in', authority: 'Govt of Tamil Nadu' },
      { label: 'TN HR&CE Unified Booking Portal', url: 'https://templedarshan.hrce.tn.gov.in', authority: 'Govt of Tamil Nadu' },
    ],
    advisoryNote: 'Check exact daily Pooja break intervals on srirangamranganathar.hrce.tn.gov.in before arriving.',
  },
  'kanaka-durga-vijayawada': {
    templeId: 'kanaka-durga-vijayawada',
    priceRangeBadge: '₹200 – ₹5,000',
    darshanTimings: '4:00 AM – 10:00 PM daily',
    doshaPujaTimings: 'Rahu Kalam Kumkumarchana: Daily during Rahu Kalam · Chandi Homam: 7:30 AM – 10:30 AM · Sri Chakra Navavarana: 7:00 AM – 9:30 AM',
    reportingGuidance: 'Bathe at Krishna River Durga Ghat; report 30 mins prior to your booked Seva batch atop Indrakeeladri hill.',
    ticketPrices: [
      { sevaName: 'Rahu Kalam / Khadgamala Kumkumarchana', price: '₹200 – ₹500', notes: 'Popular Rahu–Ketu & Angarak Dosha relief' },
      { sevaName: 'Sri Chakra Navavarana Archana', price: '₹1,000 – ₹1,500', notes: 'Morning Vedic Devi worship with silk/kumkum prasadam' },
      { sevaName: 'Pratyaksha Chandi Homam (Couple)', price: '₹2,500 – ₹5,000', notes: 'Performed at temple Yagashala; includes darshan & prasadam' },
      { sevaName: 'Antaralaya / Sheeghra Darshan', price: '₹100 – ₹500', notes: 'Booked via kanakadurgamma.org' },
    ],
    bookingMode: 'Official Temple Website + AP Govt Portal',
    bookingSteps: [
      'Visit kanakadurgamma.org (or aptemple.ap.gov.in) and select "Online Booking -> Sevas / Darshan".',
      'Pick Rahu Kalam Kumkumarchana, Sri Chakra Navavarana, or Chandi Homam, select your date, and login via OTP.',
      'Complete payment and carry printed/digital QR ticket with original Aadhaar ID to the Indrakeeladri Seva counter.',
    ],
    dressCodeAndId: 'Traditional attire (Dhoti-Kurta / Saree / Salwar) mandatory for Chandi Homam & Antaralaya Sevas + Original Aadhaar.',
    officialLinks: [
      { label: 'Kanaka Durga Official Portal', url: 'https://kanakadurgamma.org', authority: 'Official Devasthanam' },
      { label: 'AP Govt Online Seva Booking', url: 'https://aptemple.ap.gov.in', authority: 'Govt of Andhra Pradesh' },
    ],
    advisoryNote: 'During Dasara Sharada Navaratri, online booking is compulsory—use only kanakadurgamma.org.',
  },
  'udupi-krishna': {
    templeId: 'udupi-krishna',
    priceRangeBadge: '₹100 – ₹3,500',
    darshanTimings: '4:30 AM – 9:00 PM daily (Midday Annaprasadam: 11:30 AM – 2:30 PM)',
    doshaPujaTimings: 'Panchamrita & Kanakana Kindi Darshan: 5:00 AM – 11:30 AM · Annadanam & Maha Puja: 10:30 AM – 12:30 PM',
    reportingGuidance: 'Seek Kanakana Kindi darshan first; register Annadanam or Special Sevas at the Paryaya Matha Seva Counter.',
    ticketPrices: [
      { sevaName: 'Kanakana Kindi Darshan & Annaprasadam', price: 'Free', notes: 'Sacred free midday Bhojana Shala prasadam for all devotees' },
      { sevaName: 'Tulsi Archana / Panchamrita / Vishnu Sahasranama Seva', price: '₹100 – ₹500', notes: 'Official Paryaya Matha Seva Counter receipt' },
      { sevaName: 'Annadanam / Sarva Seva Sponsorship', price: '₹1,000 – ₹3,500', notes: 'Highly meritorious for Putra & Guru Dosha relief' },
      { sevaName: 'Kollur Mookambika Chandika Homam (Nearby)', price: '₹3,000 – ₹5,000', notes: 'Booked via Karnataka ITMS (itms.kar.nic.in)' },
    ],
    bookingMode: 'Official Paryaya Matha Counter / Website + ITMS (for Kollur)',
    bookingSteps: [
      'Check daily puja schedules and Paryaya Matha seva details at shrikrishnamatha.org.',
      'Register your Udupi sevas directly at the official Matha Seva Counter inside the Car Street complex.',
      'If combining Kollur Mookambika Chandika Homam, book slots online at itms.kar.nic.in.',
    ],
    dressCodeAndId: 'Traditional attire (men remove shirts inside inner sanctum during morning sevas).',
    officialLinks: [
      { label: 'Udupi Sri Krishna Matha Official Site', url: 'https://shrikrishnamatha.org', authority: 'Official Matha' },
      { label: 'Karnataka ITMS (Kollur Mookambika)', url: 'https://itms.kar.nic.in', authority: 'Govt of Karnataka' },
    ],
    advisoryNote: 'All Udupi Sri Krishna sevas are administered solely by the reigning Paryaya Matha office.',
  },
  'omkareshwar-jyotirlinga': {
    templeId: 'omkareshwar-jyotirlinga',
    priceRangeBadge: '₹300 – ₹5,100',
    darshanTimings: '5:00 AM – 9:30 PM daily (Shayan Aarti 8:30 PM)',
    doshaPujaTimings: 'Rudrabhishekam & Maha Mrityunjaya Japam: 5:30 AM – 12:00 PM · Narmada Ghat Pitru/Shrapit Puja: 6:30 AM – 12:00 PM',
    reportingGuidance: 'Take a holy dip at Abhay Ghat (Narmada), worship Omkareshwar on the island, and also visit Mamleshwar on the south bank.',
    ticketPrices: [
      { sevaName: 'Sheeghra / Special Darshan Pass', price: '₹300', notes: 'Official Shri Omkareshwar Temple Trust pass' },
      { sevaName: 'Panchamrita / Rudrabhishekam Seva', price: '₹500 – ₹2,100', notes: 'Booked online on shriomkareshwar.org or Trust counter' },
      { sevaName: 'Maha Mrityunjaya Japam / Shrapit Shanti Puja', price: '₹2,500 – ₹5,100', notes: 'Vedic ritual on Narmada banks / temple premises' },
    ],
    bookingMode: 'Official Trust Website + Temple Counter',
    bookingSteps: [
      'Visit shriomkareshwar.org and choose "Online Darshan / Abhishek Booking".',
      'Select date, morning Abhishek or Sheeghra Darshan slot, enter Aadhaar ID details, and pay online.',
      'Report at the Trust verification desk on Mandhata island 30 mins before your slot.',
    ],
    dressCodeAndId: 'Traditional Indian attire + Original Aadhaar ID.',
    officialLinks: [
      { label: 'Omkareshwar Official Temple Portal', url: 'https://shriomkareshwar.org', authority: 'Official Trust' },
    ],
    advisoryNote: 'Use only shriomkareshwar.org or the Trust counter for official Abhishekam & Sheeghra Darshan passes.',
  },
  'tirumala-venkateswara': {
    templeId: 'tirumala-venkateswara',
    priceRangeBadge: '₹300 – ₹1,000',
    darshanTimings: '2:30 AM – 1:30 AM (nearly 22 hours daily; breaks for Naivedyam & Shuddhi)',
    doshaPujaTimings: 'Suprabhatam: 3:00 AM · Kalyanotsavam: 12:00 PM – 1:00 PM · Special Entry Darshan (SED): Hourly slots 9:00 AM – 8:00 PM',
    reportingGuidance: 'Bathe at Swami Pushkarini, take Sri Varaha Swamy darshan first, and report at ATC/Vaikuntam queue 30 mins before your TTD slot.',
    ticketPrices: [
      { sevaName: 'Special Entry Darshan (SED ₹300)', price: '₹300', notes: 'Released ~3 months ahead on ttdevasthanams.ap.gov.in (incl. 1 Laddu)' },
      { sevaName: 'Kalyanotsavam (Couple — Vastu / Family Harmony)', price: '₹1,000 (for 2)', notes: 'Highly auspicious daily celestial wedding seva' },
      { sevaName: 'Suprabhatam / Thomala / Archana (Electronic Dip)', price: '₹120 – ₹220', notes: 'Allocated via monthly TTD Lucky Dip registration' },
      { sevaName: 'Sarva Darshanam (SSD Token)', price: 'Free', notes: 'Slotted tokens issued at Tirupati counters with Aadhaar' },
    ],
    bookingMode: 'TTD Official Portal Only (Advance 90-Day Quota Release)',
    bookingSteps: [
      'Visit the ONLY official booking portal: ttdevasthanams.ap.gov.in (information at tirumala.org).',
      'Register for Arjitha Seva Electronic Dip (18th–20th of each month) or book Kalyanotsavam / ₹300 SED tickets on announced monthly release dates (~21st–24th, 10:00 AM IST).',
      'Enter accurate Aadhaar/Passport details for every pilgrim, pay online, and download the QR ticket.',
      'Book Tirumala/Tirupati accommodation on the same portal immediately after securing darshan.',
    ],
    dressCodeAndId: 'Strict Traditional Dress Mandatory for Sevas & SED: Men in Dhoti/Kurta or Pyjama-Kurta; Women in Saree, Half-Saree, or Salwar-Kameez with dupatta + Original Aadhaar/Passport.',
    officialLinks: [
      { label: 'TTD Official Online Booking Portal', url: 'https://ttdevasthanams.ap.gov.in', authority: 'TTD / Govt of AP' },
      { label: 'Tirumala Official Information Portal', url: 'https://www.tirumala.org', authority: 'TTD Official' },
    ],
    advisoryNote: 'TTD has NO authorized private booking agents—book strictly on ttdevasthanams.ap.gov.in.',
  },
};
