export interface NearbyPlaceItem {
  name: string;
  distance: string;
  travelTime: string;
  highlight: string;
}

export interface TemplePilgrimGuide {
  accommodation: {
    dormitoriesAndGuestHouses: string;
    checkInTimings: string;
    maxCheckoutTimings: string;
    bookingAndTariff: string;
  };
  annaprasadam: {
    hallName: string;
    timings: string;
    menuAndRules: string;
  };
  foodGuide: {
    sattvicOptions: string;
    drinkingWaterAndTips: string;
  };
  localTransport: {
    fromStationAndBusStand: string;
    seniorAndFootpathInfo: string;
  };
  nearbyPlaces: NearbyPlaceItem[];
}

export const TEERTHAYATRA_PILGRIM_GUIDES: Record<string, TemplePilgrimGuide> = {
  'tirumala-venkateswara': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'TTD Pilgrim Amenities Complexes (PAC I–V free halls & lockers), Madhavam, Srinivasam, Vishnu Nivasam (Tirupati) & Nandakam / Vakuladevi / Narayanagiri cottages atop Tirumala.',
      checkInTimings: '24×7 biometric allotment at CRO Tirumala or pre-booked online slot (valid up to 2 hrs past slot).',
      maxCheckoutTimings: 'Strict 24-hour cycle from check-in (vacate before 24th hr; max 1-day stay on Tirumala hill during peak days, extendable max 1 day at CRO).',
      bookingAndTariff: 'PAC Dormitories & lockers: Free with Aadhaar ID. TTD Rooms: ₹50–₹1,500 via official ttdevasthanams.ap.gov.in.',
    },
    annaprasadam: {
      hallName: 'Matrusri Tarigonda Vengamamba Annaprasadam Complex (MTVAC) & PAC Halls',
      timings: '09:00 – 22:30 continuously (Breakfast, Lunch & Dinner); hot milk/upma served inside Vaikuntam Queue Complex.',
      menuAndRules: '100% Free unlimited sattvic Andhra meals (steamed rice, sambar, rasam, dal, curry, curd, chutney & sweet pongal); no coupon needed—join orderly hall queues.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian sattvic dining strictly enforced atop Tirumala (no onion/garlic options at mathams, Saravana Bhavan, Annapurna, and TTD Janata Canteens near CRO & Lepakshi Circle).',
      drinkingWaterAndTips: 'Free RO chilled drinking water kiosks at every 200 m across Mada streets, PAC complexes, and queue compartments.',
    },
    localTransport: {
      fromStationAndBusStand:
        'APSRTC Saptagiri hill buses depart Tirupati Railway Station & Bus Stand every 5–10 min (45–55 min uphill); private taxis drop at Tirumala parking zones.',
      seniorAndFootpathInfo:
        'Free TTD Dharma Ratham electric buses loop across all Tirumala cottages & temple; Alipiri (3,550 steps) & Srivari Mettu (2,388 steps) footpaths have free luggage forwarding.',
    },
    nearbyPlaces: [
      { name: 'Sri Padmavathi Ammavari Temple, Tiruchanoor', distance: '26 km (5 km from Tirupati)', travelTime: '50 min', highlight: 'Consort Goddess shrine traditionally visited to complete Tirumala yatra.' },
      { name: 'Akasha Ganga & Papavinashanam Theertham', distance: '3–5 km on hill', travelTime: '15 min', highlight: 'Sacred forest waterfall springs used for daily Srivari abhishekam.' },
      { name: 'Silathoranam & Chakra Theertham', distance: '2 km on hill', travelTime: '10 min', highlight: 'Rare natural stone arch geological marvel near Srivari Padalu trail.' },
      { name: 'Kapila Theertham Shiva Temple', distance: '21 km (Tirupati foothills)', travelTime: '40 min', highlight: 'Ancient waterfall Shiva shrine at the base of Seshachalam hills.' },
    ],
  },

  'kashi-vishwanath': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Kashi Vishwanath Dham Yatri Suvidha Kendra, Birla Dharamshala (Godowlia), Marwari Sewa Sangh, Andhra Ashram (Kedar Ghat), and UPSTDC Rahi Tourist Bungalow.',
      checkInTimings: '12:00 PM standard (Ashram dormitories admit from 06:00 AM upon vacancy with valid ID).',
      maxCheckoutTimings: 'Max Checkout 10:00 AM – 11:00 AM (24-hour cycle at select mutt dormitories; max 3-day stay limit at charitable dharamshalas).',
      bookingAndTariff: 'Ashram dormitories ₹150–₹350/bed; Kashi Dham guest rooms ₹800–₹2,500 via shrikashivishwanath.org or direct counter.',
    },
    annaprasadam: {
      hallName: 'Maa Annapurna Bhojanalaya (adjacent to Vishwanath Lane) & Kashi Dham Annakshetra',
      timings: '11:30 – 15:00 (Midday) & 19:00 – 21:30 (Evening) daily.',
      menuAndRules: 'Free sacred sattvic thali (roti, rice, dal, seasonal sabzi, kheer) served in seated batches; collect free token at Annapurna Mandir gate.',
    },
    foodGuide: {
      sattvicOptions:
        'Kashi Chat Bhandar (Godowlia), Ram Bhandar (Thatheri Bazar kachori-jalebi), Blue Lassi, Andhra/Tamil South Indian messes near Kedar Ghat & Dashashwamedh Road.',
      drinkingWaterAndTips: 'Carry refillable bottle for RO stations inside Kashi Vishwanath Dham Corridor; eat freshly cooked hot kachoris/sweets from busy shops.',
    },
    localTransport: {
      fromStationAndBusStand:
        'E-rickshaws & autos from Varanasi Jn (BSB) or Banaras (BSBS) reach Godowlia / Maidagin in 20–30 min; final 400 m into Vishwanath Dham is pedestrian-only.',
      seniorAndFootpathInfo:
        'Free Kashi Vishwanath Trust golf carts & wheelchairs run from Maidagin & Godowlia checkpoints to Gate 4; escalators connect Lalita Ghat to the main temple plaza.',
    },
    nearbyPlaces: [
      { name: 'Dashashwamedh Ghat (Ganga Aarti)', distance: '500 m', travelTime: '8 min walk', highlight: 'Iconic nightly seven-priest Ganga Aarti ceremony at sunset.' },
      { name: 'Kaal Bhairav Temple (Kotwal of Kashi)', distance: '1.6 km', travelTime: '12 min e-rickshaw', highlight: 'Guardian deity of Kashi traditionally visited by every pilgrim.' },
      { name: 'Sankat Mochan Hanuman & Durga Kund', distance: '4.5 km', travelTime: '20 min', highlight: 'Beloved Hanuman shrine consecrated by Goswami Tulsidas.' },
      { name: 'Sarnath Sacred Archaeological Park', distance: '10 km', travelTime: '35 min', highlight: 'Serene ancient spiritual park, Dhamek Stupa & museum.' },
    ],
  },

  rameswaram: {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Sri Ramanathaswamy Devasthanam Goswami / Yatri Nivas Cottages, Sringeri Mutt, Kanchi Shankara Mutt, Ahobila Mutt & TTDC Hotel Tamil Nadu.',
      checkInTimings: '24-hour check-in at Devasthanam rooms; Mutt dormitories admit 06:00 AM – 21:00 PM.',
      maxCheckoutTimings: 'Strict 24-hour checkout from check-in time (Devasthanam rooms max 2 days; private lodges follow 10:00 AM – 11:00 AM max checkout).',
      bookingAndTariff: 'Devasthanam dorm beds ₹150–₹250; cottages ₹600–₹1,800 via hrce.tn.gov.in or West Car Street office.',
    },
    annaprasadam: {
      hallName: 'Arulmigu Ramanathaswamy Temple Nithya Annadanam Hall (East Gopuram)',
      timings: '12:00 – 14:30 daily (plus special Aadi/Thai Amavasya full-day annadanam).',
      menuAndRules: 'Free sattvic South Indian meal (sambar sadam, rasam, poriyal, curd, sweet) for pilgrims; entry tokens issued from 11:30 AM.',
    },
    foodGuide: {
      sattvicOptions:
        'Sri Saravana Bhavan (West Car Street), Gujarat Bhavan (North Indian sattvic thali), Hotel Vinayaga & traditional Tamil tiffin centers around Sannidhi Street.',
      drinkingWaterAndTips: 'Pure vegetarian food predominates around all 4 Car Streets; carry dry towel & spare clothes for the 22-Theertham bath before breakfast.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Rameswaram Railway Station is 1.5 km (5–8 min auto); Bus Stand is 2 km (10 min auto/town bus) from East Gopuram & Agni Theertham.',
      seniorAndFootpathInfo:
        'Temple corridors are completely flat and wheelchair-friendly; local autos offer fixed-fare 2-hour sightseeing loops to Gandhamadhana & Dhanushkodi.',
    },
    nearbyPlaces: [
      { name: 'Agni Theertham Sea Shore', distance: '150 m (East Gate)', travelTime: '3 min walk', highlight: 'Calm holy Bay of Bengal shore for morning Sankalpam & Pitru bath.' },
      { name: 'Dhanushkodi & Arichal Munai (Ram Setu)', distance: '19 km', travelTime: '35 min', highlight: 'Scenic meeting point of Bay of Bengal & Indian Ocean at the island tip.' },
      { name: 'Panchamukhi Hanuman & Ramar Padam', distance: '2.5 km', travelTime: '10 min', highlight: 'Floating Ram Setu coral stones & hilltop footprints of Sri Rama.' },
      { name: 'Pamban Bridge & APJ Abdul Kalam Memorial', distance: '11 km', travelTime: '20 min', highlight: 'Iconic sea bridge across Palk Strait & inspiring national memorial.' },
    ],
  },

  badrinath: {
    accommodation: {
      dormitoriesAndGuestHouses:
        'BKTC (Badrinath-Kedarnath Temple Committee) Yatri Niwas, GMVN Devlok / Tourist Rest House, Parmarth Lok, Andhra & Gujarati Dharamshalas.',
      checkInTimings: '12:00 PM standard (early morning check-in subject to high-altitude room turnover).',
      maxCheckoutTimings: 'Max Checkout 10:00 AM strictly (most Badrinath dharamshalas enforce 10:00 AM checkout to sanitize & warm rooms for incoming yatris).',
      bookingAndTariff: 'Dharamshala dorms ₹250–₹500; BKTC/GMVN heated rooms ₹1,200–₹3,500 via badrinath-kedarnath.gov.in / gmvnonline.com.',
    },
    annaprasadam: {
      hallName: 'BKTC Bhandara & Geeta Bhawan / Kali Kamli Annakshetra (near Temple Bridge)',
      timings: '08:00 – 10:00 (Tea/Khichdi), 12:00 – 15:00 (Lunch) & 19:00 – 21:00 (Dinner) during May–Nov yatra season.',
      menuAndRules: 'Free hot sattvic Himalayan meals (dal, rice, hot roti, sabzi, warm tea/kadha) to all yatris.',
    },
    foodGuide: {
      sattvicOptions:
        '100% pure vegetarian town—Saket Restaurant, Sardeshwari Bhojanalaya & hot paratha/dal-chawal dhabas lining Badrinath Bazaar near Alaknanda Bridge.',
      drinkingWaterAndTips: 'Sip warm water continuously to avoid altitude fatigue; hot thermal bath at Tapt Kund rejuvenates pilgrims before darshan.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Badrinath Bus Stand is 800 m from the temple (10 min walk or ₹30–₹50 shared shuttle/e-rickshaw up to Saket Tiraha).',
      seniorAndFootpathInfo:
        'Palki (palanquin) and wheelchair assistance are available from the Alaknanda Bridge entrance up to the temple courtyard.',
    },
    nearbyPlaces: [
      { name: 'Tapt Kund & Brahma Kapal Ghat', distance: '100–300 m', travelTime: '5 min walk', highlight: 'Natural 45°C sacred hot spring & supreme Himalayan Pitru Tarpanam ghat.' },
      { name: 'Mana Village (Vyasa Gufa & Ganesh Gufa)', distance: '3.5 km', travelTime: '12 min cab', highlight: 'First Indian village where Sage Vyasa composed the Mahabharata.' },
      { name: 'Charan Paduka & Vasudhara Falls Trail', distance: '4–9 km', travelTime: '1–2 hr trek', highlight: 'Sacred boulder footprints of Lord Vishnu & soaring 400-ft waterfall.' },
      { name: 'Joshimath Sri Narsingh Temple', distance: '45 km', travelTime: '1 hr 45 min', highlight: 'Winter seat of Lord Badri Vishal & Adi Shankaracharya Jyotirmath.' },
    ],
  },

  kedarnath: {
    accommodation: {
      dormitoriesAndGuestHouses:
        'GMVN Swargarohini Cottages, Kedarnath Base Camp Luxury/Standard Tents, BKTC Bhawans (Himachal/Punjab Sindh Awas) & Sonprayag/Guptkashi base lodges.',
      checkInTimings: '12:00 PM – 18:00 PM (reach Bhawan before dark; carry Char Dham RFID registration slip).',
      maxCheckoutTimings: 'Max Checkout 09:00 AM – 10:00 AM strictly (peak-season stays at Kedarnath hilltop are capped at 1 night per yatri ID).',
      bookingAndTariff: 'GMVN heated dorm beds ₹500–₹900; cottages/tents ₹1,800–₹4,500 via gmvnonline.com (book 30–60 days ahead).',
    },
    annaprasadam: {
      hallName: 'Kedarnath Temple Bhandara & Himalayan Seva Langars (Temple Marg)',
      timings: '07:00 – 21:00 during May–Oct open season (hot tea, khichdi, dal-chawal & halwa).',
      menuAndRules: 'Free nourishing vegetarian langar along the upper trek and temple courtyard.',
    },
    foodGuide: {
      sattvicOptions:
        'Strictly pure vegetarian sattvic food at GMVN dining halls, Bikaner/Punjabi dhabas near Temple Plaza, and warm maggi/paratha/soup stalls along the Gaurikund–Kedarnath trail.',
      drinkingWaterAndTips: 'Free RO warm-water dispensers operate along the 16 km paved trek; carry dry fruits, jaggery & ORS.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Mandatory local shuttle jeeps run from Sonprayag parking to Gaurikund trekhead (5 km, 20 min); from Gaurikund it is a 16 km scenic mountain ascent.',
      seniorAndFootpathInfo:
        'Prepaid ponies, palkis, pithu (kandi) regulated by Rudraprayag administration, plus official IRCTC HeliYatra flights from Phata/Sersi/Guptkashi.',
    },
    nearbyPlaces: [
      { name: 'Adi Shankaracharya Samadhi & Bhairavnath', distance: '200–800 m', travelTime: '10–25 min walk', highlight: 'Reconstructed shrine of Adi Shankara & protector Bhairav overlooking the valley.' },
      { name: 'Gaurikund Hot Spring & Gauri Temple', distance: '16 km (trek base)', travelTime: 'Base camp', highlight: 'Sacred thermal spring where Goddess Parvati performed tapasya.' },
      { name: 'Triyuginarayan Temple', distance: '28 km from Sonprayag', travelTime: '1 hr 15 min', highlight: 'Eternal Akhand Dhuni flame where Lord Shiva & Parvati were wed.' },
      { name: 'Guptkashi Vishwanath & Ukhimath', distance: '45 km', travelTime: '1 hr 45 min', highlight: 'Omkareshwar Temple (winter seat of Kedarnath) & Manikarnik Kund.' },
    ],
  },

  'puri-jagannath': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Shree Jagannath Temple Administration (SJTA) Bhakta Niwas (Niladri, Purushottam, Gundicha & Nilachal Bhakta Niwas) plus Swargadwar dharamshalas.',
      checkInTimings: '08:00 AM check-in standard across SJTA Bhakta Niwas complexes.',
      maxCheckoutTimings: 'Max Checkout 07:00 AM – 08:00 AM next day (strictly enforced across Puri hotels & SJTA Bhakta Niwas; max 3 nights online booking).',
      bookingAndTariff: 'SJTA Dormitory ₹150–₹250/bed; AC/Non-AC rooms ₹700–₹2,200 via stayatpurijagannatha.in.',
    },
    annaprasadam: {
      hallName: 'Ananda Bazar (World’s Largest Open-Air Sacred Mahaprasad Market inside Temple)',
      timings: '13:00 – 22:00 daily (fresh earthen-pot Abhada arrives after Sakala & Madhyahna Dhupa).',
      menuAndRules: 'Authentic 56-Bhog Mahaprasad (rice, dalma, besara, mahura, khata, kheer) served on banana leaves at nominal contribution (₹80–₹150/plate); strictly pure earthen-pot woodfire cooking.',
    },
    foodGuide: {
      sattvicOptions:
        'Odia sattvic meals (Dalma, Santula, Kanika, Khaja) along Grand Road (Bada Danda), Nrusingha Sweets, Ganguram Sweets, and pure veg hotels near Swargadwar.',
      drinkingWaterAndTips: 'Carry cash for Ananda Bazar Mahaprasad & Khaja stalls; free cold RO water taps line the new Parikrama Prakalpa heritage corridor.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Puri Railway Station (3 km) & Bus Stand (2.5 km) connect to Singhadwara via e-rickshaws and autos in 10–15 min (last 300 m is traffic-free heritage plaza).',
      seniorAndFootpathInfo:
        'Free SJTA battery carts run from Jagannath Ballav Parking to Singhadwara; senior ramps & wheelchairs available at North & South gates.',
    },
    nearbyPlaces: [
      { name: 'Gundicha Temple (Garden House of Lord)', distance: '3 km along Grand Road', travelTime: '10 min e-rickshaw', highlight: 'Sacred destination of the annual Rath Yatra chariots.' },
      { name: 'Puri Golden Beach & Swargadwar', distance: '2 km', travelTime: '10 min', highlight: 'Blue-flag beach & sacred Mahodadhi sea bath ghat.' },
      { name: 'Konark Sun Temple (UNESCO Heritage)', distance: '36 km via Marine Drive', travelTime: '55 min', highlight: '13th-century stone chariot temple of Lord Surya.' },
      { name: 'Sakshigopal Temple & Raghurajpur Village', distance: '14–18 km', travelTime: '30 min', highlight: 'Revered Krishna shrine & traditional Pattachitra artisan village.' },
    ],
  },

  dwarkadhish: {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Shree Dwarkadhish Atithi Gruh, Kokila Dhiraj Dham, Gayatri Shaktipeeth, Swaminarayan Dharamshala, Birla Dharamshala & Toran Tourist Bungalow.',
      checkInTimings: '10:00 AM – 12:00 PM standard across trust dharamshalas & hotels.',
      maxCheckoutTimings: 'Max Checkout 09:00 AM – 10:00 AM (24-hour cycle at select Samaj dharamshalas; max 2–3 nights during Janmashtami peak).',
      bookingAndTariff: 'Dharamshala dormitories ₹150–₹300/bed; AC trust rooms ₹700–₹1,800 via direct counters or Gujarat Tourism.',
    },
    annaprasadam: {
      hallName: 'Shree Dwarkadhish Annakshetra & Gayatri / Swaminarayan Bhojanalaya',
      timings: '11:30 – 14:00 (Lunch) & 19:00 – 21:00 (Dinner) daily.',
      menuAndRules: 'Free or nominal-coupon (₹40–₹60) unlimited sattvic Gujarati thali (phulka, dal, kadhi, two sabzis, khichdi, buttermilk).',
    },
    foodGuide: {
      sattvicOptions:
        '100% pure vegetarian town—Chhappan Bhog, Kantam Restaurant, Gokul Dining Hall near Gomti Ghat & fresh kathiyawadi snacks/thalis along Teen Batti Chowk.',
      drinkingWaterAndTips: 'Avoid carrying leather belts/phones near Moksha Dwar (free safe lockers provided); enjoy sunset breeze at Gomti Ghat.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Dwarka Railway Station (2.5 km) & GSRTC Stand (1.5 km) link to Jagat Mandir in 8–10 min via e-rickshaws & autos.',
      seniorAndFootpathInfo:
        'Elders can enter smoothly via Moksha Dwar (level ramp access) instead of climbing the 56 steps of Swarga Dwar.',
    },
    nearbyPlaces: [
      { name: 'Gomti Ghat & Sudama Setu Bridge', distance: '200 m', travelTime: '4 min walk', highlight: 'Sacred river-sea confluence with suspension bridge to Panchkui beach.' },
      { name: 'Rukmini Devi Temple', distance: '2.5 km', travelTime: '10 min auto', highlight: '12th-century intricately carved shrine of Sri Krishna’s chief consort.' },
      { name: 'Nageshwar Jyotirlinga Temple', distance: '17 km', travelTime: '25 min cab', highlight: 'One of the 12 Jyotirlingas featuring a towering 82-ft Lord Shiva murti.' },
      { name: 'Bet Dwarka Island (via Sudarshan Setu)', distance: '33 km', travelTime: '50 min', highlight: 'Ancient island residence of Lord Krishna crossed via India’s longest cable-stayed bridge.' },
    ],
  },

  'ayodhya-ram-mandir': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Janmabhoomi Teerth Kshetra Yatri Niwas, Birla Dharamshala (opposite Ram Path), Janaki Mahal Trust, Ram Vaidehi Mandir Ashram & UPSTDC Saket.',
      checkInTimings: '12:00 PM standard (24-hour reception at major dharamshalas along Ram Path & Nayaghat).',
      maxCheckoutTimings: 'Max Checkout 10:00 AM – 11:00 AM (Trust dormitories enforce 10:00 AM checkout; max 2–3 nights during festival peaks).',
      bookingAndTariff: 'Ashram dormitories ₹150–₹400/bed; guest rooms ₹800–₹2,200; free Pilgrim Facilitation Centre (PFC) lockers & wheelchairs at Janmabhoomi Path.',
    },
    annaprasadam: {
      hallName: 'Maa Sita Rasoi (Ramkot), Amava Ram Mandir Annakshetra & Ashram Bhandaras',
      timings: '11:30 – 15:00 & 19:00 – 21:00 daily.',
      menuAndRules: 'Free pure sattvic thali (dal, rice, hot roti, sabzi, papad, kheer) served to pilgrims; Amava Ram Mandir right near Gate 1 serves thousands daily.',
    },
    foodGuide: {
      sattvicOptions:
        'Strictly pure vegetarian sattvic city—Kanak Bhawan street peda/poori-sabzi, Ram Path sattvic bhojanalayas, South Indian Udupi tiffins near Nayaghat & pure milk rabri.',
      drinkingWaterAndTips: 'Free chilled RO water stations & shaded cooling corridors run the entire length of Janmabhoomi Path.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Ayodhya Dham Junction is just 1.2 km from Ram Mandir (5–10 min e-auto or walk along Ram Path); Ayodhya Cantt is 8 km (20 min e-bus).',
      seniorAndFootpathInfo:
        'Free electric golf carts & wheelchair attendants operate inside the Pilgrim Facilitation Centre (PFC) for senior citizens & differently-abled devotees.',
    },
    nearbyPlaces: [
      { name: 'Sri Hanuman Garhi', distance: '600 m', travelTime: '8 min walk', highlight: 'Fortress-like hilltop Hanuman temple visited first before Ram Lalla darshan.' },
      { name: 'Kanak Bhawan (Sita–Ram Palace)', distance: '500 m', travelTime: '7 min walk', highlight: 'Golden-crowned sanctum gifted by Queen Kaikeyi to Devi Sita.' },
      { name: 'Ram Ki Paidi & Saryu Ghat Aarti', distance: '2.2 km', travelTime: '10 min e-rickshaw', highlight: 'Illuminated terraced ghats hosting devotional evening Saryu Aarti.' },
      { name: 'Guptar Ghat & Suraj Kund', distance: '9 km', travelTime: '25 min', highlight: 'Serene Saryu riverfront where Bhagavan Sri Rama departed to Saket Dham.' },
    ],
  },

  'mathura-vrindavan': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Shri Krishna Janmasthan Guest House, Fogla Ashram, Gita Mandir Dharamshala, ISKCON MVT Guest House & Prem Mandir Yatri Niwas (Vrindavan).',
      checkInTimings: '11:00 AM – 12:00 PM standard across Mathura & Vrindavan ashrams.',
      maxCheckoutTimings: 'Max Checkout 10:00 AM – 11:00 AM (Ashram dormitories strictly enforce 10:00 AM checkout; max 3 nights during Janmashtami/Holi).',
      bookingAndTariff: 'Ashram dorms ₹150–₹350; clean AC ashram rooms ₹700–₹2,000 (book directly via official ashram offices).',
    },
    annaprasadam: {
      hallName: 'ISKCON Govinda’s / Annadanam Hall, Prem Mandir Prasad & Braj Ashram Bhandaras',
      timings: '12:00 – 15:00 (Lunch) & 19:00 – 21:00 (Dinner).',
      menuAndRules: 'Free sattvic Khichdi & Kadhi-Chawal bhandaras at major ashrams; no-onion no-garlic Krishna Prasadam thalis at ISKCON Vrindavan.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure sattvic no-onion-garlic food across Braj—Brijwasi Mithaiwala (Mathura Peda, bedmi poori-aloo, jalebi), MVT Restaurant Vrindavan & Govinda’s.',
      drinkingWaterAndTips: 'Keep eyeglasses & phones inside zipped pockets in old Vrindavan lanes; carry reusable water bottles during Govardhan Parikrama.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Mathura Junction to Krishna Janmasthan is 4 km (15 min auto); Vrindavan is 12 km (30 min e-rickshaw/cab via Masani Road).',
      seniorAndFootpathInfo:
        'E-rickshaws cover Banke Bihari approach, ISKCON & Prem Mandir; battery-powered autos operate around Govardhan Parikrama Marg for elders.',
    },
    nearbyPlaces: [
      { name: 'Banke Bihari & Radha Raman Temple', distance: '12 km (Vrindavan)', travelTime: '30 min', highlight: 'Heart of Vrindavan bhakti with lively Jhanki darshan.' },
      { name: 'Prem Mandir & ISKCON Krishna Balaram', distance: '11 km (Vrindavan)', travelTime: '25 min', highlight: 'Luminous Italian-marble temple with evening musical fountain.' },
      { name: 'Vishram Ghat (Yamuna Aarti)', distance: '2.5 km (Mathura)', travelTime: '10 min', highlight: 'Sacred Yamuna ghat where Sri Krishna rested after slaying Kamsa.' },
      { name: 'Govardhan Hill & Barsana Radha Rani', distance: '24–45 km', travelTime: '45–75 min', highlight: 'Sacred 21-km Giriraj Parikrama & hillside palace of Srimati Radharani.' },
    ],
  },

  somnath: {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Shree Somnath Trust Guest Houses: Sagar Darshan, Lilavati Atithi Bhavan, Maheshwari Atithi Bhavan & Somnath Trust Dormitory Halls.',
      checkInTimings: '10:00 AM check-in standard at Somnath Trust properties (24-hour reporting accepted for pre-booked rooms).',
      maxCheckoutTimings: 'Max Checkout 09:00 AM strictly at Shree Somnath Trust rooms & dormitories (24-hour cycle not applied—vacate by 09:00 AM).',
      bookingAndTariff: 'Trust Dormitory beds ₹120–₹250; Trust AC/sea-view rooms ₹650–₹2,800 via somnath.org.',
    },
    annaprasadam: {
      hallName: 'Shree Somnath Trust Annakshetra (near Temple Parking / Lilavati Bhavan)',
      timings: '11:30 – 14:30 (Lunch) & 19:00 – 21:00 (Dinner) daily.',
      menuAndRules: 'Free or nominal-coupon (₹40) unlimited sattvic Gujarati bhojanam served cleanly in a spacious hall.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian Saurashtra thalis, bajra rotla, khichdi-kadhi & South Indian tiffins along Somnath Temple Road and Veraval bypass.',
      drinkingWaterAndTips: 'Free RO chilled drinking water inside Somnath Promenade & Temple courtyard; deposit electronics at free cloakroom.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Somnath Railway Station is 1.5 km (5 min e-rickshaw); Veraval Junction is 6 km (15 min auto/city bus).',
      seniorAndFootpathInfo:
        'Free Trust electric golf carts shuttle senior citizens from the main parking plaza & Somnath Promenade straight to the security gate.',
    },
    nearbyPlaces: [
      { name: 'Triveni Sangam & Gita Mandir', distance: '1.5 km', travelTime: '8 min auto', highlight: 'Sacred confluence of Hiran, Kapila & Saraswati rivers meeting the sea.' },
      { name: 'Bhalka Tirtha (Sri Krishna Dehotsarga)', distance: '4.5 km', travelTime: '12 min', highlight: 'Serene sacred Peepal shrine marking Lord Krishna’s departure from Earth.' },
      { name: 'Somnath Samudra Darshan Walkway', distance: '100 m', travelTime: '2 min walk', highlight: '1.5 km seafront devotional promenade overlooking the Arabian Sea.' },
      { name: 'Gir National Park & Junagadh Girnar', distance: '45–85 km', travelTime: '1–2 hr', highlight: 'Asiatic lion sanctuary & sacred Dattatreya Girnar hill pilgrimage.' },
    ],
  },

  'mahakaleshwar-ujjain': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Shree Mahakaleshwar Bhakt Niwas, Harisiddhi Dharamshala, Pandit Surya Narayan Vyas Atithi Grih & Bharat Mata Mandir Dharamshala.',
      checkInTimings: '10:00 AM – 12:00 PM standard (early check-in before 03:00 AM Bhasma Aarti recommended—book previous night).',
      maxCheckoutTimings: 'Max Checkout 10:00 AM at Mahakal Trust Bhakt Niwas & nearby dharamshalas (max 2-night limit during Shravana & Maha Shivaratri).',
      bookingAndTariff: 'Dharamshala dormitories ₹150–₹350; Mahakal Bhakt Niwas rooms ₹800–₹2,200 via shrimahakaleshwar.com.',
    },
    annaprasadam: {
      hallName: 'Shree Mahakaleshwar Nitya Annakshetra (Triveni Sangrahalaya / Mahakal Lok Gate)',
      timings: '10:30 – 21:00 continuously daily.',
      menuAndRules: '100% Free unlimited sattvic Malwi meals (roti, dal, rice, sabzi, kheer/halwa) prepared hygienically in modern solar-steam kitchens; collect free pass at entry.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure veg Malwi poha-jalebi, dal-bafla, thalis & kachori around Mahakal Lok, Freeganj & Gopal Mandir Square (Apna Sweets, Bapu Ki Kutia, Damruwala).',
      drinkingWaterAndTips: 'Free RO water dispensers line the entire 900 m Mahakal Lok corridor; book Bhasma Aarti passes weeks ahead.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Ujjain Junction is 2 km (10 min e-rickshaw); Nanakheda Bus Stand is 4.5 km (15 min auto) from Nandi Dwar / Mahakal Lok.',
      seniorAndFootpathInfo:
        'Battery e-carts operate along the Mahakal Lok corridor for elderly yatris; local autos offer half-day fixed-fare temple loops including Mangalnath & Kaal Bhairav.',
    },
    nearbyPlaces: [
      { name: 'Mahakal Lok Corridor & Rudra Sagar', distance: '200 m', travelTime: '5 min walk', highlight: 'Grand illuminated sculptural corridor depicting Shiva Purana legends.' },
      { name: 'Harsiddhi Mata Shakti Peetha', distance: '500 m', travelTime: '7 min walk', highlight: 'One of the 51 Shakti Peethas famous for twin towering oil-lamp deepstambhs.' },
      { name: 'Sri Mangalnath Temple & Sandipani Ashram', distance: '5.5 km', travelTime: '18 min auto', highlight: 'Birthplace of Mangala Graha (Bhat Puja) & Sri Krishna’s Gurukul.' },
      { name: 'Kaal Bhairav Temple & Ram Ghat (Shipra)', distance: '1–5 km', travelTime: '5–15 min', highlight: 'Ancient Bhairav shrine & sacred Kumbh Mela Shipra Aarti ghat.' },
    ],
  },

  srikalahasti: {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Sri Kalahasteeswara Devasthanam Sadanams (Trinethra, Kailasa, Swarnamukhi, Bhakta Kannappa Sadanam) & TTD / private choultries near Temple Street.',
      checkInTimings: '24-hour check-in at Devasthanam CRO counter (Sannidhi Street) with original photo ID.',
      maxCheckoutTimings: 'Strict 24-hour checkout from check-in time at Devasthanam rooms (max 2 days stay; private lodges typically 11:00 AM or 24-hr check-out).',
      bookingAndTariff: 'Devasthanam Dormitory ₹100–₹200/bed; Devasthanam rooms ₹350–₹1,500 via apTemples.ap.gov.in or on-spot CRO.',
    },
    annaprasadam: {
      hallName: 'Sri Kalahasteeswara Nithya Annadanam Hall (East Gopuram / Sannidhi Road)',
      timings: '11:30 – 15:00 (Lunch) & 19:00 – 21:00 (Dinner) daily.',
      menuAndRules: '100% Free traditional Andhra sattvic meal (rice, pappu, sambar, rasam, curry, buttermilk) for all devotees.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian Andhra tiffin & meals along Sannidhi Street, R.S. Road & Bus Stand (hot idli, pesarattu, dosa, and full meals).',
      drinkingWaterAndTips: 'Since Rahu–Ketu Pooja is performed after a head bath on an empty stomach, enjoy sattvic breakfast/Annaprasadam right after darshan.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Srikalahasti Railway Station is 3 km (10 min auto); RTC Bus Stand is 1 km (5 min auto or 12 min walk) from the main Bikshala Gopuram.',
      seniorAndFootpathInfo:
        'Level temple courtyards with dedicated priority queue for senior citizens; note Patala Vinayaka involves ~35 underground steps.',
    },
    nearbyPlaces: [
      { name: 'Kannappa Hill Shrine & Bharadwaja Theertham', distance: '1 km', travelTime: '15 min climb', highlight: 'Hilltop shrine honoring devotee Bhakta Kannappa with panoramic views.' },
      { name: 'Gudimallam Parasurameswara Temple', distance: '24 km', travelTime: '35 min', highlight: 'One of India’s oldest surviving Shivalingams (2nd century BCE).' },
      { name: 'Tirupati & Tirumala Balaji', distance: '36 km', travelTime: '1 hr', highlight: 'Supreme Saptagiri Vaishnava pilgrimage easily combined.' },
      { name: 'Veyilingala Kona Waterfall', distance: '8 km', travelTime: '20 min', highlight: 'Sacred forest stream surrounded by scenic rocky hills.' },
    ],
  },

  trimbakeshwar: {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Gajanan Maharaj Sansthan Bhakta Niwas (cleanest & most sought-after), Akhil Bharatiya Shree Swami Samarth Gurupith, MTDC & Purohit Yatri Niwas.',
      checkInTimings: '10:00 AM – 12:00 PM standard (Gajanan Maharaj Sansthan allots rooms 24×7 upon availability with ID).',
      maxCheckoutTimings: 'Max Checkout 10:00 AM (24-hour cycle at Gajanan Maharaj Sansthan; max 3 nights for Narayan Nagbali ritual families).',
      bookingAndTariff: 'Sansthan dorm beds ₹100–₹200; clean rooms ₹500–₹1,400 (families only at Sansthan—carry marriage/family ID).',
    },
    annaprasadam: {
      hallName: 'Sant Gajanan Maharaj Sansthan Mahaprasad Hall & Swami Samarth Annakshetra',
      timings: '11:30 – 14:30 (Lunch) & 19:30 – 21:00 (Dinner) daily.',
      menuAndRules: 'Free or nominal-token Maharashtrian sattvic meal (chapati, varan-bhat, usal, bhaji, sweet) served in spotless seated rows.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian Maharashtrian thalis, misal pav, poha & sabudana khichdi (ideal for fasting before Kaal Sarp / Narayan Nagbali puja) near Kushavarta Chowk.',
      drinkingWaterAndTips: 'Observe sattvic light food/fasting prior to morning Vedic rituals; filtered drinking water available at Sansthan & temple complex.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Trimbakeshwar Bus Stand is 600 m (5 min auto or 8 min walk) from the North Gate; Nashik Road Station is 38 km (1 hr 15 min cab/bus).',
      seniorAndFootpathInfo:
        'Temple courtyard is flat & accessible; Kushavarta Tirtha is 400 m away by flat street or e-auto.',
    },
    nearbyPlaces: [
      { name: 'Kushavarta Tirtha (Sacred Godavari Pond)', distance: '400 m', travelTime: '5 min walk', highlight: 'Holy masonry tank where River Godavari emerges after flowing underground from Brahmagiri.' },
      { name: 'Brahmagiri Hill (Origin of Godavari)', distance: '3 km trail', travelTime: '1.5 hr climb', highlight: 'Sacred mountain trek with Gangadwar & ancient rock steps.' },
      { name: 'Anjaneri Parvat (Hanuman Birthplace)', distance: '9 km', travelTime: '20 min drive', highlight: 'Sacred hilltop temple dedicated to Mata Anjani & Bala Hanuman.' },
      { name: 'Nashik Panchavati (Kalaram & Ramkund)', distance: '28 km', travelTime: '50 min', highlight: 'Ramayana heritage ghat, Sita Gufa & Tapovan.' },
    ],
  },

  'vaishno-devi': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'SMVDSB (Shrine Board) Niharika & Ashirwad Complexes (Katra), Trikuta Bhawan Dormitories, Ardhkuwari Shakti Bhawan & Bhawan Kalika/Gauri/Vaishnavi Bhawan.',
      checkInTimings: '12:00 PM standard at Katra & Bhawan Shrine Board properties (carry RFID Yatra Card + original ID).',
      maxCheckoutTimings: 'Max Checkout 10:00 AM strictly at Bhawan & Ardhkuwari dormitories/rooms (maximum 1-night stay permitted atop Bhawan per pilgrim).',
      bookingAndTariff: 'Shrine Board Dormitory beds ₹150–₹250 (blankets included free); rooms ₹900–₹2,500 via maavaishnodevi.org.',
    },
    annaprasadam: {
      hallName: 'Shrine Board Free Langars (Tarakote Marg, Sanjichhat & Bhairon Ghati) & Bhojanalayas',
      timings: '24×7 round-the-clock tea, rajma-chawal, kadhi-chawal & halwa along the trek and at Bhawan.',
      menuAndRules: 'Free pure vegetarian no-onion-no-garlic langar at Tarakote & Sanjichhat; subsidized Shrine Board Bhojanalayas at Bhawan & Ardhkuwari.',
    },
    foodGuide: {
      sattvicOptions:
        '100% pure vegetarian, onion-garlic-free sattvic cuisine throughout Katra and the entire Trikuta trek—Rajma-Chawal, Amritsari Kulcha, Chole-Bhature & hot saffron milk.',
      drinkingWaterAndTips: 'Free RO chilled & warm water points every 300 m along both Banganga and Tarakote tracks.',
    },
    localTransport: {
      fromStationAndBusStand:
        'SMVD Katra Station is 1.5 km from Main Chowk & 2.5 km from Banganga Checkpost (10 min e-auto).',
      seniorAndFootpathInfo:
        'Smooth Tarakote route, Shrine Board battery cars (Ardhkuwari ↔ Bhawan), Bhawan ↔ Bhairon Passenger Ropeway (3 min), Sanjichhat helicopter, ponies & palkis.',
    },
    nearbyPlaces: [
      { name: 'Ardhkuwari Garbh Joon Cave', distance: '6 km mid-trek', travelTime: 'Midway halt', highlight: 'Sacred cave where Mata meditated for 9 months.' },
      { name: 'Bhairon Baba Temple (via Ropeway)', distance: '2.5 km above Bhawan', travelTime: '3 min ropeway', highlight: 'Essential concluding darshan completing the Vaishno Devi yatra.' },
      { name: 'Shiv Khori Natural Cave Shrine', distance: '72 km from Katra', travelTime: '2 hr 15 min', highlight: '150 m natural limestone cave with Swayambhu Shivalinga.' },
      { name: 'Baba Dhansar Waterfall & Nau Devi Cave', distance: '12–15 km', travelTime: '30 min', highlight: 'Scenic limestone spring & tranquil nine-goddess stream shrine.' },
    ],
  },

  kamakhya: {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Kamakhya Devalaya Yatri Niwas (Nilachal Hill), Kalighat/Marwari Dharamshala (Fancy Bazar), Assam Tourism Prashanti Lodge & Paltan Bazar hotels.',
      checkInTimings: '12:00 PM standard (early morning baggage drop available at hill guest houses).',
      maxCheckoutTimings: 'Max Checkout 11:00 AM (Devalaya guest rooms follow 10:00 AM – 11:00 AM checkout; max 2 nights during Ambubachi Mela).',
      bookingAndTariff: 'Yatri Niwas dorm beds ₹200–₹350; rooms ₹800–₹2,000; free cloakrooms & shoe stands near Main Temple Plaza.',
    },
    annaprasadam: {
      hallName: 'Maa Kamakhya Temple Bhog Mandap (Annaprasad Distribution)',
      timings: '13:30 – 15:00 daily (after Nitya Bhog Puja inside sanctum).',
      menuAndRules: 'Sacred Bhog (khichdi, labra, payasam) distributed to devotees for free or nominal seva coupon inside the temple courtyard.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure veg Assamese/Marwari thalis, poori-sabzi & luchi-aloo along Nilachal Hill temple approach and Paltan Bazar / Fancy Bazar (JB’s, Gopal Maharaj, Bhartiya Jalpan).',
      drinkingWaterAndTips: 'Carry drinking water & light umbrella while waiting in morning darshan queues; wear slip-on footwear for hill shrines.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Kamakhya Junction (6 km, 20 min) & Guwahati Station (8 km, 25 min) connect via ASTC hill shuttles, shared cabs & app taxis right to the hilltop parking.',
      seniorAndFootpathInfo:
        'Vehicles ascend directly to the hilltop plaza leaving only a short gentle walk to the temple courtyard; wheelchair ramps available at the main entry.',
    },
    nearbyPlaces: [
      { name: 'Bhuvaneshwari & Bagalamukhi Shrines', distance: '1.5 km uphill', travelTime: '10 min drive', highlight: 'Dasha Mahavidya summit shrines with sweeping Brahmaputra sunset views.' },
      { name: 'Umananda Temple (Peacock Island)', distance: '7 km + ferry', travelTime: '35 min', highlight: 'Ancient Shiva temple on the world’s smallest inhabited river island.' },
      { name: 'Navagraha Temple, Chitrachal Hill', distance: '9 km', travelTime: '30 min', highlight: 'Historic astronomical shrine housing nine Shivalingas for the nine planets.' },
      { name: 'Basistha Ashram & Brahmaputra Riverfront', distance: '16 km', travelTime: '45 min', highlight: 'Tranquil forested sage hermitage beside three mountain streams.' },
    ],
  },

  'madurai-meenakshi': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Arulmigu Meenakshi Temple Devasthanam Rest Houses (Birla Vishram, West Tower Yatri Nivas), TTDC Hotel Tamil Nadu & heritage vegetarian lodges on West Masi Street.',
      checkInTimings: '24-hour check-in at Devasthanam Rest Houses & most Madurai Railway Junction hotels.',
      maxCheckoutTimings: '24-hour checkout cycle at Birla Vishram & select lodges; standard hotels enforce 11:00 AM – 12:00 PM max checkout.',
      bookingAndTariff: 'Devasthanam dorm/rooms ₹200–₹1,200 via maduraimeenakshi.hrce.tn.gov.in; free mobile/footwear cloakrooms at all 4 tower gates.',
    },
    annaprasadam: {
      hallName: 'Meenakshi Sundareswarar Temple Nithya Annadanam Hall (East Tower)',
      timings: '12:00 – 14:30 daily (served continuously in batches).',
      menuAndRules: 'Free wholesome Tamil sattvic meal (rice, sambar, rasam, kootu, curd & sweet) for pilgrims; obtain free entry token inside East Gate.',
    },
    foodGuide: {
      sattvicOptions:
        'Iconic Madurai pure vegetarian tiffin & meals—Murugan Idli Shop (West Masi St), Sabarees, Modern Restaurant & Famous Jigarthanda near Vilakkuthoon.',
      drinkingWaterAndTips: 'Deposit phones & electronics safely at official gate counters before entering; cool evening darshan around 18:00–20:30 avoids midday heat.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Madurai Junction is just 1.2 km from West Tower (5 min auto / 15 min walk); Mattuthavani Bus Stand is 7 km (20 min Route 77 bus/auto).',
      seniorAndFootpathInfo:
        'Free wheelchairs & battery cars operate on the pedestrianized Chithirai Streets encircling all four gopurams.',
    },
    nearbyPlaces: [
      { name: 'Koodal Azhagar Divya Desam', distance: '1 km', travelTime: '5 min auto', highlight: 'Ancient three-tiered Vishnu shrine in sitting, standing & reclining postures.' },
      { name: 'Thiruparankundram Murugan Temple', distance: '8 km', travelTime: '20 min', highlight: 'First of the six Arupadai Veedu rock-cut cave temples of Lord Murugan.' },
      { name: 'Alagar Koil & Pazhamudircholai', distance: '21 km', travelTime: '45 min', highlight: 'Forested Divya Desam & sixth Arupadai Veedu hill shrine of Murugan.' },
      { name: 'Thirumalai Nayakkar Mahal', distance: '1.3 km', travelTime: '6 min auto', highlight: '17th-century Indo-Saracenic royal palace famous for evening sound-light show.' },
    ],
  },

  'sabarimala-ayyappa': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Travancore Devaswom Board (TDB) Viri (free resting sheds), Sahyadri / Pranavam / Sabari Guest Houses at Sannidhanam, plus Nilakkal & Pampa pilgrim shelters.',
      checkInTimings: 'Online Virtual-Q & room slots open per season schedule; 12-hour or 16-hour short-stay allotment at Sannidhanam.',
      maxCheckoutTimings: 'Strict 12-hour to 16-hour max stay at Sannidhanam rooms (max 1 night checkout by 09:00 AM so every pilgrim gets rest during Mandala season).',
      bookingAndTariff: 'TDB Open Viri resting halls: Free. Sannidhanam Rooms: ₹400–₹2,000 booked exclusively via sabarimalaonline.org.',
    },
    annaprasadam: {
      hallName: 'Sannidhanam Annadanam Mandapam (World’s Largest Hilltop Pilgrim Dining Hall)',
      timings: '06:30 – 11:00 (Breakfast: Upma/Pongal), 12:00 – 15:30 (Lunch: Pulao/Sambar Rice) & 19:00 – 23:00 (Dinner: Kanji/Payar).',
      menuAndRules: '100% Free unlimited sattvic meals & herbal warm chukkuvellam (dry-ginger water) served throughout Pampa, Neelimala & Sannidhanam.',
    },
    foodGuide: {
      sattvicOptions:
        'TDB-regulated pure vegetarian hotels at Pampa, Marakkoottam & Sannidhanam serving idli, dosa, rice meals & warm herbal ginger water at fixed prices.',
      drinkingWaterAndTips: 'Strictly plastic-free reserve—carry steel/reusable flasks to refill free boiled chukkuvellam along the 4.5 km Neelimala climb.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Chengannur (90 km) & Kottayam (110 km) stations have 24×7 KSRTC Pampa specials; mandatory Nilakkal → Pampa KSRTC chain buses run every 5 min (45 min).',
      seniorAndFootpathInfo:
        'Regulated Doli (chair-bearers) available from Pampa to Sannidhanam; Swami Ayyappan Road offers a gentler paved gradient than Neelimala steep steps.',
    },
    nearbyPlaces: [
      { name: 'Pampa Ganapathy & Pampa River', distance: '4.5 km downhill', travelTime: 'Trek base', highlight: 'Sacred Dakshina Ganga bathing ghat & Ganesha shrine before ascent.' },
      { name: 'Malikappuram Devi & Vavar Shrine', distance: '200 m at Sannidhanam', travelTime: '4 min walk', highlight: 'Sacred adjacent shrines honoring Devi & harmony.' },
      { name: 'Erumely Sree Dharma Sastha Temple', distance: '48 km from Pampa', travelTime: '1 hr 45 min', highlight: 'Traditional gateway of Petta Thullal before entering forest path.' },
      { name: 'Pandalam Valiyakoikkal Temple', distance: '85 km', travelTime: '2 hr 30 min', highlight: 'Royal palace shrine guarding the sacred Thiruvabharanam ornaments.' },
    ],
  },

  'siddhivinayak-mumbai': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Dadar & Prabhadevi Pilgrim Dharamshalas (Shree Dadar Jain / Gujarati / Marwari Samaj Trust, Swami Narayan Guest House Dadar East) & Dadar budget hotels.',
      checkInTimings: '12:00 PM standard across Dadar & Prabhadevi lodges/dharamshalas.',
      maxCheckoutTimings: 'Max Checkout 10:00 AM – 11:00 AM (24-hour check-out available at select trust guest houses near Dadar station).',
      bookingAndTariff: 'Trust dormitories ₹300–₹600/bed; Dadar hotels ₹1,800–₹4,500; free temple shoe stands & wheelchair desks at Gate 1.',
    },
    annaprasadam: {
      hallName: 'Shree Siddhivinayak Trust Prasad Counter & Tuesday/Chaturthi Annadanam',
      timings: '05:30 – 21:30 daily (Prasad Laddu/Modak counters); special festival Annadanam on Ganesh Chaturthi & Angaraki.',
      menuAndRules: 'Sanctified Modak, Boondi Laddu & coconut prasad at official Trust counters; free drinking water & shaded queue halls.',
    },
    foodGuide: {
      sattvicOptions:
        'Iconic Dadar/Prabhadevi pure vegetarian eateries—Aaswad (Dadarkar Maharashtrian thali, thalipeeth, misal), Prakash Shakahari Upahaar Kendra & Cafe Madras (Matunga, 10 min).',
      drinkingWaterAndTips: 'Visit 05:30–07:30 AM on non-Tuesday weekdays for swift 15-min darshan; book official QR darshan pass on siddhivinayak.org during Angaraki.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Mumbai Metro Line 3 (Siddhivinayak Station) opens steps from the temple; Dadar Western/Central Station is 1.5 km (8 min taxi or BEST bus 28/63).',
      seniorAndFootpathInfo:
        'Dedicated Riddhi-Siddhi senior citizen & expectant-mother direct queue gate with elevators & wheelchairs.',
    },
    nearbyPlaces: [
      { name: 'Dadar Chowpatty & Shivaji Park', distance: '1.4 km', travelTime: '8 min taxi', highlight: 'Breezy Arabian Sea promenade & Sea Link sunset vista.' },
      { name: 'Shree Mahalaxmi Temple, Mumbai', distance: '6.5 km', travelTime: '20 min cab', highlight: 'Historic sea-facing Tridevi shrine of Mahalakshmi, Mahakali & Mahasaraswati.' },
      { name: 'Walkeshwar Banganga Tank & Babulnath', distance: '9 km', travelTime: '25 min', highlight: 'Ancient Ramayana-era sacred freshwater stepwell tank on Malabar Hill.' },
      { name: 'Mumbadevi Temple', distance: '10 km', travelTime: '30 min', highlight: 'Patron Goddess shrine giving Mumbai its sacred name.' },
    ],
  },

  'kukke-subrahmanya': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Kukke Devasthanam Guest Houses: Kumaradhara, Adi Subrahmanya, Ashlesha, Skanda Kripa & Kartikeya Kripa Sadanams (plus Subrahmanya Mutt rooms).',
      checkInTimings: '24-hour check-in at Devasthanam Reception Counter (car street) with original photo ID.',
      maxCheckoutTimings: 'Strict 24-hour checkout from check-in time at Devasthanam guest houses (vacate before 24th hr; 2-day booking allowed for Sarpa Samskara pilgrims).',
      bookingAndTariff: 'Devasthanam Dormitory ₹150–₹250; Devasthanam AC/Non-AC rooms ₹400–₹1,600 via kukke.org.',
    },
    annaprasadam: {
      hallName: 'Kukke Sri Subrahmanya Temple Nithya Annaprasada Bhojana Shala',
      timings: '11:30 – 15:00 (Lunch) & 19:30 – 21:30 (Dinner) daily.',
      menuAndRules: '100% Free unlimited coastal Karnataka sattvic banana-leaf meal (boiled/white rice, sambar, rasam, palya, buttermilk & sweet payasam); Sarpa Samskara pilgrims receive dedicated ritual meals.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian Malnad/Udupi cuisine along Car Street (Neo Mysore Cafe, Hotel SLV, Subrahmanya Mutt canteen)—crispy Mangalore buns, neer dosa, goli baje & filter coffee.',
      drinkingWaterAndTips: 'Carry dry cotton dhoti/saree for bathing at Kumaradhara River (1.5 km); filtered drinking water available throughout temple complex.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Kukke KSRTC Bus Stand is 400 m (5 min walk) from the main temple; Subrahmanya Road Railway Station (Nettana) is 12 km (25 min synced KSRTC shuttle/jeep).',
      seniorAndFootpathInfo:
        'Level temple courtyards; local autos charge nominal fixed rates (₹40–₹60) between main temple, Adi Subrahmanya & Kumaradhara bathing ghat.',
    },
    nearbyPlaces: [
      { name: 'Adi Subrahmanya & Biladwara Cave', distance: '300–500 m', travelTime: '6 min walk', highlight: 'Original ancient anthill sanctum & sacred serpent cave visited first.' },
      { name: 'Kumaradhara River Snana Ghat', distance: '1.5 km', travelTime: '6 min auto', highlight: 'Crystal-clear Western Ghats river for pre-puja holy bath.' },
      { name: 'Dharmasthala Sri Manjunatha Temple', distance: '54 km', travelTime: '1 hr 30 min', highlight: 'Iconic Shiva pilgrimage famed for daily Annadanam & Bahubali monolith.' },
      { name: 'Kumara Parvata Viewpoint & Bisle Ghat', distance: '28 km', travelTime: '55 min', highlight: 'Misty Western Ghats biodiversity valley & waterfall vistas.' },
    ],
  },

  'ahobilam-narasimha': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Sri Ahobila Mutt Malola Guest House, Andhra Pradesh Tourism (APTDC Haritha Resort), Vysya/Brahmin Satrams & Upper Ahobilam Pilgrim Cottages.',
      checkInTimings: '24-hour check-in at Ahobila Mutt & Satrams; APTDC standard 12:00 PM.',
      maxCheckoutTimings: '24-hour checkout cycle at Mutt/Satram rooms; APTDC Haritha enforces 11:00 AM max checkout.',
      bookingAndTariff: 'Satram dorms ₹150–₹300; Mutt/Haritha rooms ₹600–₹2,200 (book ahead for Swati Nakshatra & weekends).',
    },
    annaprasadam: {
      hallName: 'Sri Ahobila Mutt Nithya Annadanam Hall (Lower & Upper Ahobilam)',
      timings: '12:00 – 14:30 (Lunch) & 19:30 – 21:00 (Dinner) daily.',
      menuAndRules: 'Free pure sattvic Sri Vaishnava meals (rice, sambar, rasam, curry, curd) served respectfully to pilgrims.',
    },
    foodGuide: {
      sattvicOptions:
        'Simple pure vegetarian Andhra tiffins & meals at Lower Ahobilam Temple Street & APTDC restaurant (carry snacks, bananas & water when trekking Upper Ahobilam).',
      drinkingWaterAndTips: 'Limited eateries in the Upper Ahobilam forest trail—carry 2 litres of water and energy snacks before setting out for Jwala & Pavana Narasimha.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Lower Ahobilam Bus Stand is right outside Prahlada Varada Temple; Upper Ahobilam is 8 km uphill (20 min APSRTC bus/shared auto).',
      seniorAndFootpathInfo:
        '4×4 local forest jeeps cover Pavana, Bhargava & Yogananda shrines; wooden dolis (chair-carriers) can be hired at Upper Ahobilam for Jwala Narasimha.',
    },
    nearbyPlaces: [
      { name: 'Upper Ahobilam & Jwala Narasimha', distance: '8 km + 2.5 km trek', travelTime: '1.5 hr', highlight: 'Natural rock cavern where Lord Narasimha vanquished Hiranyakashipu.' },
      { name: 'Ugra Stambham & Bhavanashini Stream', distance: '10 km (hilltop)', travelTime: '2 hr trek', highlight: 'Cleft mountain pillar revered as the cosmic pillar of manifestation.' },
      { name: 'Mahanandi Sri Mahanandeeswara Temple', distance: '52 km', travelTime: '1 hr 20 min', highlight: 'Ancient Nallamala Shiva temple with crystal-clear perennial spring pools.' },
      { name: 'Yaganti Sri Uma Maheswara Temple', distance: '72 km', travelTime: '1 hr 45 min', highlight: 'Famed for its growing Nandi monolith & Agastya Cave.' },
    ],
  },

  'anjanadri-hampi': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Anjanadri Hill Foot Yatri Niwas, Karnataka Tourism (KSTDC Mayura Bhuvaneshwari Kamalapur), Hampi Virupaksha Matha Guest Houses & Gangavathi lodges.',
      checkInTimings: '12:00 PM standard (early check-in at Hosapete & Gangavathi lodges upon request).',
      maxCheckoutTimings: 'Max Checkout 10:00 AM – 11:00 AM (24-hour cycle available at Hosapete budget pilgrim lodges).',
      bookingAndTariff: 'Pilgrim dormitories ₹200–₹400; KSTDC & Hampi heritage guest rooms ₹1,000–₹3,200.',
    },
    annaprasadam: {
      hallName: 'Sri Anjanadri Temple Hilltop / Foothill Dasoha & Hampi Virupaksha Annaprasada',
      timings: '12:00 – 14:30 daily (Dasoha free lunch at Anjanadri foothills & Hampi Virupaksha Vidyaranya Matha).',
      menuAndRules: 'Free warm Karnataka sattvic meals (bisi bele bath / rice-sambar, palya & buttermilk).',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian North Karnataka jowar roti meals, Udupi dosas & temple prasad stalls at Anegundi, Hampi Bazaar (Mango Tree / Hotel Srinivas) & Gangavathi.',
      drinkingWaterAndTips: 'Climb the 575 whitewashed steps before 07:30 AM to beat midday boulder heat; chilled water taps exist midway and at the summit.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Hosapete Junction is 22 km (40 min cab/auto via Bukkasagara bridge); Gangavathi Bus Stand is 15 km (25 min auto/KSRTC bus).',
      seniorAndFootpathInfo:
        '575 wide, shaded stone steps with resting benches & handrails every 50 steps; elders should pace slowly during sunrise/sunset coolness.',
    },
    nearbyPlaces: [
      { name: 'Pampa Sarovar & Shabari Cave', distance: '4 km', travelTime: '10 min auto', highlight: 'Sacred lotus lake mentioned in the Ramayana where Devi Shabari awaited Sri Rama.' },
      { name: 'Hampi Sri Virupaksha Temple', distance: '12 km (or coracle/bridge)', travelTime: '25 min', highlight: 'UNESCO-listed 7th-century living Shiva temple beside Tungabhadra River.' },
      { name: 'Vijaya Vittala Temple (Stone Chariot)', distance: '14 km', travelTime: '30 min', highlight: 'Musical granite pillars & iconic Vijayanagara stone chariot.' },
      { name: 'Rishyamukha Hill & Kodandarama Temple', distance: '11 km', travelTime: '25 min', highlight: 'Sacred Ramayana site of Sri Rama & Sugriva’s alliance.' },
    ],
  },

  padmanabhaswamy: {
    accommodation: {
      dormitoriesAndGuestHouses:
        'East Fort Temple Pilgrim Rest Houses, Sri Padmanabha Bhavan, KTDC Chaithram (Thampanoor) & pure-veg heritage lodges around Pazhavangadi/East Fort.',
      checkInTimings: '12:00 PM standard (24-hour check-in at KTDC & Thampanoor lodges near railway station).',
      maxCheckoutTimings: 'Max Checkout 11:00 AM – 12:00 PM (24-hour checkout at select East Fort pilgrim guest houses).',
      bookingAndTariff: 'Pilgrim dormitories ₹250–₹450; clean AC rooms near East Fort ₹1,200–₹3,200.',
    },
    annaprasadam: {
      hallName: 'Temple Agrashala / East Fort Annadanam & Paid Vazhipadu Palpayasam Counters',
      timings: 'Darshan slots: 03:30–04:45, 06:30–07:00, 08:30–10:00, 10:30–11:10, 11:45–12:00, 17:00–18:15, 18:45–19:30.',
      menuAndRules: 'Authentic Palpayasam, Unniyappam & Avil prasad available at East Nada counters; special Annadanam served on festival & Ekadashi days.',
    },
    foodGuide: {
      sattvicOptions:
        'Famous pure vegetarian Kerala sadhya & tiffin right outside East Fort—Mothers Veg Plaza, Ariya Nivaas (Thampanoor), Venkateswara Bhavan & Maha Boli (sweet boli + palpayasam).',
      drinkingWaterAndTips: 'Phones, watches & bags strictly prohibited inside—use official East Nada cloakrooms; rent/buy cotton mundu right outside East Gate.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Thiruvananthapuram Central Railway Station & Thampanoor KSRTC Terminal are 1.2 km away (5 min auto or 12 min walk to East Fort).',
      seniorAndFootpathInfo:
        'Completely flat granite corridor with wheelchairs available at East Nada security gate; short 15-min airport taxi ride.',
    },
    nearbyPlaces: [
      { name: 'Pazhavangadi Maha Ganapathy Temple', distance: '400 m', travelTime: '5 min walk', highlight: 'Beloved East Fort Ganesha shrine famed for coconut-breaking vow.' },
      { name: 'Attukal Bhagavathy Amman Temple', distance: '2.5 km', travelTime: '10 min auto', highlight: 'Revered Shakti shrine hosting the world-famous Attukal Pongala.' },
      { name: 'Kovalam Beach & Azhimala Shiva Statue', distance: '15–22 km', travelTime: '35 min', highlight: 'Coastal cliffs & 58-ft Gangadhareswara Shiva sculpture overlooking the sea.' },
      { name: 'Suchindram & Kanyakumari Devi Temple', distance: '78–88 km', travelTime: '2 hr', highlight: 'Trimurti temple & sacred Triveni ocean-tip Shakti Peetha.' },
    ],
  },

  'vaitheeswaran-koil': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Dharmapuram Adheenam Temple Cottages (Sannidhi Street), Sadabhishekam / Mayiladuthurai Pilgrim Lodges & heritage stays in Sirkazhi.',
      checkInTimings: '24-hour check-in at Adheenam guest houses & Mayiladuthurai pilgrim lodges.',
      maxCheckoutTimings: 'Strict 24-hour checkout from check-in time at Adheenam rooms & town lodges (standard hotels: 11:00 AM max checkout).',
      bookingAndTariff: 'Temple rooms ₹400–₹1,200; Mayiladuthurai AC lodges ₹1,200–₹2,600.',
    },
    annaprasadam: {
      hallName: 'Vaitheeswaran Koil Nithya Annadanam Hall (East Gopuram)',
      timings: '12:00 – 14:00 daily (additional Tuesday special Annadanam).',
      menuAndRules: 'Free sattvic Tamil Cauvery-delta meals (rice, sambar, rasam, poriyal & curd) inside the temple dining hall.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian Tamil tiffins (pongal, vada, mini tiffin, filter degree coffee) at Hotel Sadabhishekam, Archana Bhavan & Mayiladuthurai Veg Messes.',
      drinkingWaterAndTips: 'Temples close midday (12:30 – 16:00)—plan Tuesday Angaraka archana between 06:30 and 11:00 AM.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Vaitheeswaran Koil Railway Station (1.2 km, 5 min auto) & Bus Arch (200 m walk) drop you right at the temple entrance.',
      seniorAndFootpathInfo:
        'Flat stone prakarams suitable for elders; hired Navagraha Innova/sedan cabs from Mayiladuthurai easily cover 4–5 Graha temples per day.',
    },
    nearbyPlaces: [
      { name: 'Chidambaram Thillai Nataraja Temple', distance: '26 km', travelTime: '40 min', highlight: 'Akasha (Space) Pancha Bhoota Lingam & cosmic dance hall of Shiva.' },
      { name: 'Thiruvenkadu (Navagraha Budhan / Mercury)', distance: '19 km', travelTime: '30 min', highlight: 'Ancient Agora Moorthy & Mercury Graha Sthalam.' },
      { name: 'Keezhaperumpallam (Navagraha Ketu)', distance: '24 km', travelTime: '35 min', highlight: 'Revered Ketu Bhagavan shrine near Poompuhar coast.' },
      { name: 'Sirkazhi Sri Sattanathar Temple', distance: '7 km', travelTime: '15 min', highlight: 'Birthplace of saint-poet Thirugnana Sambandar.' },
    ],
  },

  thirunallar: {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Thirunallar Devasthanam Yatri Nivas, Puducherry Tourism (PTDC) Guest House, Karaikal Heritage Lodges & Nala Theertham Pilgrim Cottages.',
      checkInTimings: '24-hour check-in at Devasthanam rooms & Karaikal lodges.',
      maxCheckoutTimings: '24-hour checkout cycle (max checkout 11:00 AM on Saturdays/Shani Peyarchi peak days; max 2-night limit).',
      bookingAndTariff: 'Devasthanam dorm/rooms ₹250–₹1,200; Karaikal AC hotels ₹1,400–₹2,800.',
    },
    annaprasadam: {
      hallName: 'Sri Dharbaranyeswarar Temple Nithya Annadanam Mandapam',
      timings: '12:00 – 14:30 daily (extended hours on Saturdays & Shani Trayodashi).',
      menuAndRules: 'Free sattvic Tamil meal plus sacred Ellu Sadam (sesame rice) prasad counters inside the prakaram.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian South Indian tiffin & banana-leaf meals along Main Temple Street, Nala Theertham Road & Karaikal Bharathiyar Road.',
      drinkingWaterAndTips: 'Changing rooms & showers are provided near Nala Theertham tank; follow eco-friendly rules and avoid leaving old clothes in the sacred pond.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Thirunallar Bus Stand is 400 m (5 min walk); Karaikal Railway Station is 6 km (15 min auto/PRTC bus).',
      seniorAndFootpathInfo:
        'Temple corridors are level and shaded; Saturdays have well-organized separate queues for senior citizens & Shani archana.',
    },
    nearbyPlaces: [
      { name: 'Nala Theertham & Brahma Theertham', distance: '300 m', travelTime: '5 min walk', highlight: 'Sacred tank where King Nala washed away 7.5 years of Shani affliction.' },
      { name: 'Tiruvarur Sri Thyagaraja Temple', distance: '36 km', travelTime: '55 min', highlight: 'Vast ancient Shiva temple with Asia’s largest temple chariot (Aazhi Ther).' },
      { name: 'Karaikal Ammaiyar Temple & Beach', distance: '5.5 km', travelTime: '15 min', highlight: 'Shrine of revered Saiva saint Karaikal Ammaiyar.' },
      { name: 'Mayiladuthurai & Kumbakonam Navagraha Trail', distance: '35–52 km', travelTime: '1 hr', highlight: 'Connect seamlessly with Suryanar, Rahu & Guru shrines.' },
    ],
  },

  'navagraha-kumbakonam': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Kanchi Shankara Mutt & Ahobila Mutt Pilgrim Houses, HR&CE Devasthanam Rest Houses, and Kumbakonam heritage temple hotels near Mahamaham Tank.',
      checkInTimings: '24-hour check-in at major Kumbakonam pilgrim hotels & mutts.',
      maxCheckoutTimings: '24-hour checkout cycle at Kumbakonam hotels (mutt rooms enforce 10:00 AM – 11:00 AM max checkout).',
      bookingAndTariff: 'Mutt dormitories ₹200–₹400; Kumbakonam AC family rooms ₹1,200–₹3,500.',
    },
    annaprasadam: {
      hallName: 'Nithya Annadanam Halls at Suryanar Koil, Thirunageswaram, Alangudi & Kumbakonam Temples',
      timings: '12:00 – 13:30 daily (right before the 12:30/13:00 midday temple closure).',
      menuAndRules: 'Free sattvic Tamil meals served at every major Navagraha temple; arrive by 12:15 PM for midday Annadanam.',
    },
    foodGuide: {
      sattvicOptions:
        'World-famous Kumbakonam Degree Filter Coffee, Venkataramana Bhavan (dosas & pongal), Mangalambiga Vilas & Raya’s pure veg Cauvery-delta thalis.',
      drinkingWaterAndTips: 'All 9 Navagraha temples close strictly between 12:30 PM and 4:00 PM—use midday for lunch & rest in Kumbakonam.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Kumbakonam Railway Station & Bus Stand sit 1–2 km from Adi Kumbeswarar & Sarangapani temples; dedicated AC Navagraha tour cabs cover all 9 temples across 2 days.',
      seniorAndFootpathInfo:
        'All Cauvery delta temples are completely flat on ground level—ideal for senior-citizen family pilgrimages.',
    },
    nearbyPlaces: [
      { name: 'Thirunageswaram (Rahu) & Oppiliappan Temple', distance: '7 km', travelTime: '15 min', highlight: 'Blue-turning Rahu milk abhishekam & salt-free prasad Divya Desam.' },
      { name: 'Suryanar Koil (Sun) & Kanjanur (Shukra)', distance: '15–19 km', travelTime: '30 min', highlight: 'Unique temple dedicated exclusively to Surya & all nine Grahas.' },
      { name: 'Alangudi (Guru) & Thirumanancheri (Vivaha)', distance: '18–26 km', travelTime: '35 min', highlight: 'Supreme Jupiter & marriage-blessing kshetras.' },
      { name: 'Darasuram Airavatesvara & Thanjavur Big Temple', distance: '4–40 km', travelTime: '10–55 min', highlight: 'UNESCO Great Living Chola architectural masterpieces.' },
    ],
  },

  'gaya-vishnupad': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Vishnupad Temple Dharamshalas, Bihar Tourism (BSTDC) Siddharth Vihar, Marwari / Gujarati / South Indian Andhra Satram (Chand Chaura) & Bodh Gaya lodges.',
      checkInTimings: '11:00 AM – 12:00 PM standard (early morning reporting for Pitru Paksha Pinda Daan families).',
      maxCheckoutTimings: 'Max Checkout 10:00 AM – 11:00 AM (24-hour cycle at select Andhra/South Indian Satrams near Vishnupad).',
      bookingAndTariff: 'Satram dormitories ₹150–₹350; clean AC rooms ₹900–₹2,400 (book 30+ days ahead for September Pitru Paksha).',
    },
    annaprasadam: {
      hallName: 'Vishnupad / Satram Pilgrim Bhojanalayas & Pitru Paksha Free Seva Bhandaras',
      timings: '11:30 – 15:00 & 19:00 – 21:00 daily.',
      menuAndRules: 'Pure sattvic Bihari/South Indian vegetarian meals (no onion/garlic during Shraddha observance) served at Satrams & temple trust halls.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure veg sattvic thalis near Chand Chaura, Pramood Laddu Bhandar (authentic Gaya Tilkut & Anarsa) & South Indian vegetarian messes inside Andhra/Tamil Satrams.',
      drinkingWaterAndTips: 'Perform morning Pinda Daan fasting with water/fruits, followed by sattvic meal after Vishnupad & Akshayavat darshan.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Gaya Junction is 4.5 km (15–20 min auto/e-rickshaw via Tower Chowk & Chand Chaura); Gaya Airport is 11 km (25 min taxi).',
      seniorAndFootpathInfo:
        'Vishnupad courtyard & Phalgu Sita Kund rubber dam walkway are level; Mangla Gauri hillock has wide low steps plus vehicle road partway up.',
    },
    nearbyPlaces: [
      { name: 'Maa Mangla Gauri Shakti Peetha', distance: '1.2 km', travelTime: '8 min auto', highlight: '18-Maha Shakti Peetha perched atop Bhasmakuta hillock.' },
      { name: 'Akshayavat Sacred Banyan & Phalgu Ghat', distance: '800 m', travelTime: '8 min walk', highlight: 'Immortal banyan tree concluding traditional Gaya Shraddha.' },
      { name: 'Bodh Gaya Mahabodhi Temple (UNESCO)', distance: '13 km', travelTime: '25 min cab', highlight: 'Sacred Bodhi Tree & peaceful international monastery complex.' },
      { name: 'Pretshila Hill & Ramshila Temple', distance: '6–10 km', travelTime: '20 min', highlight: 'Ancient hilltop ancestral pilgrimage vedis with sweeping valley views.' },
    ],
  },

  'shani-shingnapur': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Shree Shaneshwar Devasthan Trust Bhakta Niwas (500+ pilgrim rooms & dorm halls right opposite the temple) and nearby Shirdi Trust accommodations.',
      checkInTimings: '24-hour check-in at Devasthan Bhakta Niwas counter with Aadhaar/photo ID.',
      maxCheckoutTimings: 'Strict 24-hour checkout cycle from check-in time (max 2-night limit on Saturdays & Shani Amavasya).',
      bookingAndTariff: 'Trust Dormitory ₹100–₹200/bed; Devasthan AC/Non-AC rooms ₹500–₹1,400 via shanishignapur.com.',
    },
    annaprasadam: {
      hallName: 'Shree Shaneshwar Devasthan Prasadalyaya (Annadanam Hall)',
      timings: '11:00 – 15:00 (Lunch) & 19:00 – 21:30 (Dinner) daily.',
      menuAndRules: 'Subsidized/Free unlimited pure vegetarian Maharashtrian thali (chapati, dal, rice, two vegetables & sweet) served in spotless dining halls.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian Maharashtrian thalis, pithla-bhakri, kanda-poha & sugarcane juice stalls around the Temple Plaza.',
      drinkingWaterAndTips: 'Buy sesame oil & puja offerings strictly from verified Trust counters inside the complex; free chilled RO water stations are adjacent to the queue.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Shani Shingnapur Bus Stand is 400 m walk from the open-air sanctum; Shirdi is 72 km (1 hr 45 min cab/MSRTC bus) & Ahmednagar is 35 km (55 min).',
      seniorAndFootpathInfo:
        'Completely flat open-air courtyard with wheelchair access & shaded queue corridors.',
    },
    nearbyPlaces: [
      { name: 'Shirdi Sri Sai Baba Samadhi Mandir', distance: '72 km', travelTime: '1 hr 45 min', highlight: 'Most popular combined devotional pilgrimage from Shani Shingnapur.' },
      { name: 'Devgad Sri Dattatreya Temple (Pravara River)', distance: '32 km', travelTime: '45 min', highlight: 'Spotless riverfront Dattatreya & Siddheshwar sanctuary.' },
      { name: 'Grishneshwar Jyotirlinga & Ellora', distance: '98 km', travelTime: '2 hr 15 min', highlight: '12th Jyotirlinga & Kailasa monolithic rock-cut Shiva temple.' },
      { name: 'Renuka Mata & Mohata Devi', distance: '58 km', travelTime: '1 hr 20 min', highlight: 'Revered hill shrine of Goddess Jagadamba in Ahmednagar.' },
    ],
  },

  mannarasala: {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Mannarasala Illam Pilgrim Guest Rooms (advance booking), Haripad Town Pilgrim Lodges & Alappuzha/Kayamkulam KTDC & heritage stays.',
      checkInTimings: '12:00 PM standard at Haripad lodges (Illam rooms open 06:00 AM for Ayilyam devotees).',
      maxCheckoutTimings: 'Max Checkout 11:00 AM (24-hour checkout available at Haripad town lodges).',
      bookingAndTariff: 'Pilgrim rooms ₹600–₹1,800 in Haripad; Temple Pooja & Uruli vouchers booked directly at Mannarasala Devaswom counter.',
    },
    annaprasadam: {
      hallName: 'Mannarasala Temple Annadanam Hall (especially grand on monthly Ayilyam & Sundays)',
      timings: '12:00 – 14:00 (Temple closes 12:00 PM and reopens 17:30 – 19:30 daily; open longer on Ayilyam).',
      menuAndRules: 'Traditional Kerala banana-leaf Sadhya & sweet Palpayasam served to devotees on Ayilyam & auspicious days.',
    },
    foodGuide: {
      sattvicOptions:
        'Authentic Kerala vegetarian meals (Sadhya, appam-stew, puttu-kadala) at Haripad Temple Road (Aryas Veg, Indian Coffee House & Haripad town eateries).',
      drinkingWaterAndTips: 'Maintain quiet reverence inside the 16-acre sacred serpent forest (Kavu); carry umbrella in monsoon and visit before 11:30 AM.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Haripad Railway Station & KSRTC Bus Stand are just 3 km away (8–10 min auto right to the shaded Kavu entrance).',
      seniorAndFootpathInfo:
        'Flat shaded sandy pathways beneath dense sacred trees; very peaceful and easy for elders to walk.',
    },
    nearbyPlaces: [
      { name: 'Haripad Sree Subrahmanya Swamy Temple', distance: '3 km', travelTime: '8 min auto', highlight: 'Ancient "Dakshina Palani" Murugan temple with majestic golden flagstaff.' },
      { name: 'Ambalappuzha Sree Krishna Temple', distance: '19 km', travelTime: '30 min', highlight: 'Iconic Krishna shrine world-famous for divine Ambalappuzha Palpayasam.' },
      { name: 'Chakkulathukavu Sree Bhagavathy Temple', distance: '15 km', travelTime: '25 min', highlight: 'Revered riverfront Shakti temple famous for Pongala festival.' },
      { name: 'Alappuzha Backwaters & Mullakkal Temple', distance: '33 km', travelTime: '45 min', highlight: 'Serene Vembanad lakefront & historic Devi temple.' },
    ],
  },

  'srisailam-mallikarjuna': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Srisailam Devasthanam Sadanams (Mallikarjuna, Bhramaramba, Rudraksha, Ganga, Sivaji Sadanam), Free Pilgrim Amenities Dormitories & Community Choultries (Vasavi, Reddy, Brahmin Satrams).',
      checkInTimings: '24×7 biometric check-in at Central Reception Office (CRO) Srisailam with Aadhaar ID.',
      maxCheckoutTimings: 'Strict 24-hour checkout cycle from check-in time (vacate before 24th hr; max 2-day booking limit during Karthika Masam & Maha Shivaratri).',
      bookingAndTariff: 'Free Dormitory halls with lockers; Devasthanam rooms ₹500–₹2,500 via srisailadevasthanam.org or apTemples.ap.gov.in.',
    },
    annaprasadam: {
      hallName: 'Sri Bhramaramba Mallikarjuna Nithya Annadanam Complex (Main Temple Road)',
      timings: '10:30 – 15:30 (Lunch) & 19:00 – 21:30 (Dinner) daily.',
      menuAndRules: '100% Free unlimited sattvic Andhra meals (steamed rice, pappu, sambar, rasam, curry, buttermilk & sweet) served continuously to thousands of pilgrims.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian sattvic dining throughout Srisailam plateau—APTDC Haritha, Satram canteens & Temple Street tiffins (idli, dosa, pongal, full Andhra thalis).',
      drinkingWaterAndTips: 'Remember the Nallamala forest ghat checkposts close 21:00 – 06:00; carry sweaters in winter mornings.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Srisailam RTC Bus Stand is 800 m (5 min auto or 10 min walk) from the East Gopuram; autos run fixed-rate circuits to all local viewpoints.',
      seniorAndFootpathInfo:
        'Patala Ganga Ropeway glides seniors safely down to the Krishna River ghat (avoiding 500 steep steps); battery carts serve temple approaches.',
    },
    nearbyPlaces: [
      { name: 'Patala Ganga (Krishna River via Ropeway)', distance: '1.5 km', travelTime: '10 min ropeway', highlight: 'Emerald Krishna River gorge for sacred pre-darshan dip & boat ride.' },
      { name: 'Sakshi Ganapathi & Hatakeswaram', distance: '3–4 km', travelTime: '10 min auto', highlight: 'Ganesha shrine recording every pilgrim’s Srisailam visit.' },
      { name: 'Phaladhara–Panchadhara & Shikharam', distance: '4–8 km', travelTime: '20 min', highlight: 'Adi Shankaracharya meditation stream & highest peak viewing the temple gopuram.' },
      { name: 'Srisailam Dam & Akkamahadevi Caves', distance: '14 km + boat', travelTime: '1.5 hr', highlight: 'Majestic Krishna hydro dam & natural river-accessed Shiva cave.' },
    ],
  },

  'kanaka-durga-vijayawada': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Sri Durga Malleswara Devasthanam Guest Houses (Ghat Road & Mallikarjuna Peta), Free Pilgrim Rest Sheds, Arya Vysya/Brahmin Choultries & Vijayawada station hotels.',
      checkInTimings: '24-hour check-in at Devasthanam Counter & Vijayawada city hotels.',
      maxCheckoutTimings: 'Strict 24-hour checkout cycle at Devasthanam rooms & Vijayawada lodges (standard city hotels: 12:00 PM max checkout).',
      bookingAndTariff: 'Pilgrim Rest Sheds: Free; Devasthanam rooms ₹500–₹1,800 via kanakadurgamma.org.',
    },
    annaprasadam: {
      hallName: 'Sri Kanaka Durga Nithya Annadanam Bhavan (Hilltop Temple Complex)',
      timings: '10:30 – 15:30 (Lunch) & 19:00 – 21:00 (Dinner) daily.',
      menuAndRules: '100% Free sattvic Andhra meals (rice, dal, sambar, rasam, chutney, curd & sweet) right after Ammavari darshan.',
    },
    foodGuide: {
      sattvicOptions:
        'Legendary Vijayawada pure vegetarian food—Babai Hotel (Gandhi Nagar butter idli), SSS Idly, Sweet Magic & traditional Andhra meals around Governorpet & Canal Road.',
      drinkingWaterAndTips: 'Free RO water & shaded air-cooled queue lines run uphill; visit early morning (05:30–08:00 AM) or sunset overlooking Prakasam Barrage.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Vijayawada Junction (2.5 km) & PNBS Bus Station (1.5 km) are 8–10 min away by auto/city bus to Canal Road toll gate, where free Devasthanam hill buses run every 5 min.',
      seniorAndFootpathInfo:
        'Dedicated hilltop elevator/lift & free hill shuttle buses drop seniors right beside the Mahamandapam queue, bypassing all hill steps.',
    },
    nearbyPlaces: [
      { name: 'Durga Ghat & Prakasam Barrage (Krishna River)', distance: '500 m', travelTime: '5 min walk', highlight: 'Sacred river bathing ghat & evening Krishna Harathi overlooking illuminated barrage.' },
      { name: 'Undavalli 4th-Century Rock-Cut Caves', distance: '6.5 km', travelTime: '18 min', highlight: 'Monolithic 4-storey sandstone caves with reclining Ananthapadmanabha murti.' },
      { name: 'Mangalagiri Sri Panakala Lakshmi Narasimha', distance: '14 km', travelTime: '25 min', highlight: 'Miraculous hilltop shrine where Lord drinks half of offered jaggery water (Panakam).' },
      { name: 'Amaravati Sri Amareswara Swamy (Pancharama)', distance: '38 km', travelTime: '1 hr', highlight: 'Towering 15-ft white marble Shivalinga on Krishna banks.' },
    ],
  },

  'yadadri-narasimha': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Yadadri Devasthanam Presidential & Pilgrim Cottages (Hilltop & Gandi Cheruvu), Haritha Telangana Tourism Hotel & Yadagirigutta Foothill Satrams.',
      checkInTimings: '24-hour check-in at Devasthanam CRO Counter (Foothills & Hilltop).',
      maxCheckoutTimings: 'Strict 24-hour checkout cycle from check-in time (max 24 hrs on weekends & Brahmotsavam; Haritha enforces 11:00 AM max checkout).',
      bookingAndTariff: 'Pilgrim dorms ₹150–₹300; Devasthanam cottages ₹600–₹2,500 via yadadritemple.telangana.gov.in.',
    },
    annaprasadam: {
      hallName: 'Yadadri Nithya Annaprasadam Hall (Foothills & Hilltop Queue Complex)',
      timings: '11:30 – 15:00 daily (expanded weekend & festival hours).',
      menuAndRules: '100% Free traditional Telangana sattvic meals (rice, pappu, sambar, pulihora, rasam & buttermilk) for all devotees.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian tiffin & Telangana/Andhra meals along Yadagirigutta Main Road, Telangana Tourism Haritha Dining & Bhongir highway Udupi hotels.',
      drinkingWaterAndTips: 'Private vehicles park at foothill bays on peak days; free electric buses ferry pilgrims smoothly to the Krishna-Shila hilltop temple.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Yadagirigutta Foothill Bus Stand connects via free electric hill shuttles (10 min uphill); Raigir Railway Station is 5 km (12 min auto).',
      seniorAndFootpathInfo:
        'Free hilltop electric shuttles, shaded granite ramps & wheelchair assistance make the reconstructed hilltop temple highly accessible for elders.',
    },
    nearbyPlaces: [
      { name: 'Patha Gutta (Old Lakshmi Narasimha)', distance: '2.5 km', travelTime: '8 min auto', highlight: 'Tranquil original ancient temple shrine visited alongside main hill.' },
      { name: 'Surendrapuri Mythological Awareness Centre', distance: '4 km', travelTime: '10 min', highlight: 'Devotional museum showcasing replicas of all major Indian temples & Puranic lokas.' },
      { name: 'Bhongir Monolithic Hill Fort', distance: '14 km', travelTime: '20 min', highlight: '10th-century Chalukyan egg-shaped rock fort along NH-163.' },
      { name: 'Kolanupaka 2,000-Year-Old Someshwara & Jain Temple', distance: '22 km', travelTime: '30 min', highlight: 'Ancient sacred Shivalinga & jade Mahavira temple.' },
    ],
  },

  'simhachalam-narasimha': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Simhachalam Devasthanam Guest Houses (Hilltop & Foothill Sadanams), Free Pilgrim Rest Halls & Visakhapatnam (NAD / Dwaraka Nagar) hotels.',
      checkInTimings: '24-hour check-in at Devasthanam Office (Simhachalam Foothills & Hilltop).',
      maxCheckoutTimings: 'Strict 24-hour checkout from check-in time at Devasthanam cottages (Visakhapatnam hotels: 12:00 PM max checkout).',
      bookingAndTariff: 'Devasthanam dorms ₹100–₹200; Devasthanam rooms ₹500–₹1,500 via apTemples.ap.gov.in.',
    },
    annaprasadam: {
      hallName: 'Sri Varaha Lakshmi Narasimha Nithya Annadanam Bhavan (Hilltop Complex)',
      timings: '11:30 – 15:00 daily.',
      menuAndRules: '100% Free wholesome Andhra sattvic banana-leaf/plate lunch (rice, dal, sambar, rasam, curry & sweet) right after darshan.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian Coastal Andhra meals & tiffins at Simhachalam Foothills, Gopalapatnam & Visakhapatnam (Sairam Parlour, Sri Sairam, Venkatadri Vantillu).',
      drinkingWaterAndTips: 'Free chilled RO drinking water available along the 1,000-step footpath and hilltop prakaram; visit Gangadhara spring before climbing.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Visakhapatnam Junction is 16 km (35 min city bus 6/28 or cab) to Simhachalam Foothills, then APSRTC ghat shuttle (15 min) straight to temple entrance.',
      seniorAndFootpathInfo:
        'APSRTC buses & private cars drive all the way to the hilltop entrance plaza, avoiding the 1,000 steps completely for elders.',
    },
    nearbyPlaces: [
      { name: 'Gangadhara Natural Spring (Foothills)', distance: '1.5 km downhill', travelTime: '10 min', highlight: 'Sacred perennial hillside waterfall for traditional pre-darshan bath.' },
      { name: 'Kailasagiri Shiva–Parvati Hill Park', distance: '18 km', travelTime: '35 min', highlight: 'Panoramic Bay of Bengal hilltop shrine with iconic white Shiva-Parvati statues.' },
      { name: 'RK Beach & Kali Mata Temple', distance: '20 km', travelTime: '40 min', highlight: 'Serene seafront Kali temple & coastal promenade.' },
      { name: 'Annavaram Sri Satyanarayana Swamy Temple', distance: '115 km', travelTime: '2 hr 15 min', highlight: 'Famous Ratnagiri hilltop Satyanarayana Vratham kshetra.' },
    ],
  },

  'srirangam-ranganathaswamy': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Sri Ranganathaswamy Devasthanam Yatri Nivas (Panchakarai, 1,000+ pilgrim capacity), Srirangam Matha Guest Houses (Ahobila, Andavan, Parakala) & Trichy hotels.',
      checkInTimings: '24-hour check-in at Yatri Nivas & Trichy lodges.',
      maxCheckoutTimings: 'Strict 24-hour checkout cycle at Srirangam Yatri Nivas (max 2-day stay during Vaikuntha Ekadashi; private hotels 11:00 AM – 12:00 PM).',
      bookingAndTariff: 'Yatri Nivas Dormitory ₹150–₹250/bed; AC cottages ₹750–₹2,200 via srirangamranganathar.hrce.tn.gov.in.',
    },
    annaprasadam: {
      hallName: 'Srirangam Temple Nithya Annadanam Hall (near Garuda Mandapam / East Gate)',
      timings: '12:00 – 14:30 daily (plus free Vaikuntha Ekadashi full-day Annadanam).',
      menuAndRules: '100% Free traditional Vaishnava sattvic meal (rice, sambar, rasam, kootu, curd & sweet) plus temple stalls selling famous Srirangam Puliyogare & Milagu Dosa.',
    },
    foodGuide: {
      sattvicOptions:
        'Authentic Sri Vaishnava & Tamil Brahmin pure vegetarian eateries right inside the outer temple streets—Sri Parthasarathy Vilas, Murali’s Coffee & Srirangam Amma Mandapam tiffin centers.',
      drinkingWaterAndTips: 'Temple sanctum closes briefly midday (13:00 – 15:15); carry light socks as stone prakarams warm up in midday sun.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Srirangam Railway Station is 1 km (5 min auto); Trichy Central Bus Stand & Junction are 9 km (25 min frequent Route 1 city bus).',
      seniorAndFootpathInfo:
        'Free Devasthanam battery cars shuttle elders from Rajagopuram through the vast outer prakarams; flat accessible walkways.',
    },
    nearbyPlaces: [
      { name: 'Thiruvanaikaval Sri Jambukeswarar Temple', distance: '2.5 km', travelTime: '8 min auto', highlight: 'Appu (Water) Pancha Bhoota Lingam with natural underground spring.' },
      { name: 'Rockfort Ucchi Pillayar & Thayumanaswamy', distance: '5 km', travelTime: '15 min', highlight: 'Dramatic 273-ft ancient rock-cut hilltop Ganesha & Shiva complex.' },
      { name: 'Samayapuram Sri Mariamman Temple', distance: '12 km', travelTime: '25 min', highlight: 'One of Tamil Nadu’s most powerful Goddess Shakti temples.' },
      { name: 'Kallanai (Grand Anicut) Ancient Dam', distance: '18 km', travelTime: '35 min', highlight: '2,000-year-old Chola-era Cauvery diversion dam.' },
    ],
  },

  'palani-murugan': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Arulmigu Dhandayuthapani Devasthanam Cottages (Thandapani Nilayam, Karthikeya, Chola, Pandiyan & Kurinji Cottages near Giri Veedhi) & TTDC Hotel.',
      checkInTimings: '24-hour check-in at Devasthanam Cottages & Giri Veedhi lodges.',
      maxCheckoutTimings: 'Strict 24-hour checkout cycle from check-in time at Devasthanam cottages (max 2 days during Thai Poosam / Panguni Uthiram).',
      bookingAndTariff: 'Devasthanam Dormitory ₹150–₹250; Devasthanam rooms ₹500–₹1,800 via palanimurugan.hrce.tn.gov.in.',
    },
    annaprasadam: {
      hallName: 'Palani Hilltop & Foothill Nithya Annadanam Halls (All-Day Scheme)',
      timings: '08:00 – 20:00 continuously (all-day Annadanam pioneering scheme at Palani).',
      menuAndRules: '100% Free unlimited sattvic Tamil meals served round-the-day right atop the hill & at the foothills; no advance ticket required.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian Kongu-Tamil tiffin & meals around Giri Veedhi & Sannidhi Street (Hotel Ganpat Grand, Sri Amutham, Saravana Bhavan) plus genuine Devasthanam Panchamirtham tins.',
      drinkingWaterAndTips: 'Buy GI-tagged Palani Panchamirtham only from official Devasthanam counters inside/below the temple; free RO water along the 690 steps.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Palani Bus Stand (1.5 km, 5 min auto) & Railway Station (2.5 km, 10 min auto) connect directly to Winch, Rope Car & Padai Veedu entrance.',
      seniorAndFootpathInfo:
        '3-minute Electric Rope Car & Winch hill train carry seniors smoothly to the hilltop sanctum with minimal walking; wheelchairs available atop.',
    },
    nearbyPlaces: [
      { name: 'Thiru Avinankudi (Child Murugan Base Shrine)', distance: '300 m (foothills)', travelTime: '5 min walk', highlight: 'Original Arupadai Veedu base temple worshipped before hill ascent.' },
      { name: 'Idumban Hill Shrine', distance: '1 km', travelTime: '15 min', highlight: 'Shrine of sage Idumban who carried the twin Palani hills.' },
      { name: 'Periyanayaki Amman Temple (Town)', distance: '2 km', travelTime: '8 min auto', highlight: 'Graceful town shrine of Goddess Parvati & Lord Muthukumaraswamy.' },
      { name: 'Kodaikanal Kurinji Andavar & Lake', distance: '65 km', travelTime: '2 hr scenic drive', highlight: 'Cool hill-station Murugan shrine nestled in the Palani Hills.' },
    ],
  },

  'guruvayur-krishna': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Guruvayur Devaswom Guest Houses (Panchajanyam, Kausthubham, Sreevalsom & Devaswom Rest House) plus clean vegetarian lodges along East & West Nada.',
      checkInTimings: '24-hour check-in at Devaswom guest houses (online check-in typically 12:00 PM or 15:00 PM per room block).',
      maxCheckoutTimings: 'Strict 24-hour checkout cycle at Panchajanyam / Kausthubham (private East Nada hotels: 11:00 AM – 12:00 PM max checkout).',
      bookingAndTariff: 'Devaswom Dormitory ₹200–₹350; Devaswom AC rooms ₹800–₹2,200 via guruvayurdevaswom.in.',
    },
    annaprasadam: {
      hallName: 'Guruvayur Devaswom Annalakshmi Hall (North Nada)',
      timings: '09:30 – 14:30 daily (serving 8,000–15,000 pilgrims daily).',
      menuAndRules: '100% Free authentic Kerala Sadhya (matta/white rice, sambar, kalan, olan, aviyal, pickle & sweet payasam) served in spotless seated batches.',
    },
    foodGuide: {
      sattvicOptions:
        '100% pure vegetarian eateries lining East & West Nada—Bharath Hotel, Sri Krishna Inn, Hotel Vrindavan & traditional Kerala banana-leaf sadhya messes.',
      drinkingWaterAndTips: 'Temple is closed 13:30 – 16:30 midday; attend 03:00 AM Nirmalya Darshan & 18:30 Deeparadhana (strict Kerala mundu/saree dress code).',
    },
    localTransport: {
      fromStationAndBusStand:
        'Guruvayur Railway Station (800 m) & KSRTC/Private Bus Stands (500 m) are an easy 5–10 min walk or ₹40 auto ride to East Nada.',
      seniorAndFootpathInfo:
        'Dedicated senior citizen queue (age 60+) operates smoothly via East Nada from 05:30–06:30 AM & 16:30–17:30 PM with valid ID.',
    },
    nearbyPlaces: [
      { name: 'Mammiyoor Sri Mahadeva Temple', distance: '700 m', travelTime: '8 min walk', highlight: 'Mandatory concluding Shiva darshan for every Guruvayur pilgrim.' },
      { name: 'Punnathur Kotta (Anakotta Elephant Sanctuary)', distance: '3 km', travelTime: '10 min auto', highlight: 'Palace grounds housing over 40 revered temple elephants.' },
      { name: 'Guruvayur Parthasarathy Temple', distance: '500 m', travelTime: '6 min walk', highlight: 'Chariot-shaped Krishna temple consecrated by Adi Shankaracharya.' },
      { name: 'Thrissur Vadakkunnathan & Chavakkad Beach', distance: '5–29 km', travelTime: '15–50 min', highlight: 'UNESCO-awarded ancient Shiva temple & serene Arabian Sea shore.' },
    ],
  },

  'udupi-krishna': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Sri Krishna Matha Yatri Niwas (Vadiraja, Kanakadasa, Rajangana & Ashta Matha Guest Houses on Car Street) plus Kollur Sowparnika / Lalithambika Guest Houses.',
      checkInTimings: '24-hour check-in at Matha guest houses & Car Street lodges.',
      maxCheckoutTimings: 'Strict 24-hour checkout cycle at Sri Krishna Matha & Kollur Mookambika Devasthanam rooms (city hotels: 12:00 PM max checkout).',
      bookingAndTariff: 'Matha Dormitory ₹150–₹300; Matha/Devasthanam rooms ₹500–₹1,600 (direct counter or official Matha desk).',
    },
    annaprasadam: {
      hallName: 'Udupi Sri Krishna Matha Anna Brahma Bhojana Shala & Kollur Mookambika Annadanam',
      timings: '11:30 – 15:00 (Lunch) & 19:30 – 21:30 (Dinner) daily.',
      menuAndRules: 'World-renowned 100% Free Udupi sattvic banana-leaf meal (no onion/garlic: rice, huli sambar, rasam, palya, kosambari, sweet payasam & buttermilk).',
    },
    foodGuide: {
      sattvicOptions:
        'Birthplace of Udupi cuisine—Mitra Samaj (Car Street—inventor of Masala Dosa & Goli Baje), Woodlands, Diana & Kidiyoor pure vegetarian restaurants.',
      drinkingWaterAndTips: 'Visit Kanakana Kindi darshan early morning before midday rush, then enjoy sacred Anna Brahma lunch inside the Matha.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Udupi Service Bus Stand is 800 m (8 min walk); Udupi Railway Station is 4 km (10 min auto) from Car Street; frequent buses link Kollur Mookambika (75 km, 2 hr).',
      seniorAndFootpathInfo:
        'Completely flat heritage courtyard around Madhwa Sarovara & Car Street; very comfortable for elders and families.',
    },
    nearbyPlaces: [
      { name: 'Sri Anantheshwara & Chandramouleeshwara', distance: '100 m (Car Street)', travelTime: '2 min walk', highlight: '1,000-year-old Parashurama temples traditionally visited before Krishna Matha.' },
      { name: 'Kollur Sri Mookambika Devi Temple', distance: '75 km', travelTime: '2 hr drive', highlight: 'Foremost Shakti & Saraswati Vidyarambham shrine at Kodachadri foothills.' },
      { name: 'Anegudde (Kumbhashi) Sri Vinayaka Temple', distance: '30 km', travelTime: '40 min', highlight: 'Hilltop Siddhi Vinayaka shrine along NH-66 en route to Kollur.' },
      { name: 'Malpe Beach & St. Mary’s Island', distance: '6.5 km', travelTime: '15 min', highlight: 'Golden coastal sunset & rare hexagonal basalt sea columns.' },
    ],
  },

  'shirdi-sai-baba': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Shri Saibaba Sansthan Trust Mega Complexes: Sai Ashram Bhaktaniwas (1,500+ rooms), Dwarawati Bhaktaniwas, New Bhaktaniwas (500 Rooms) & Sai Dharmashala Dormitories.',
      checkInTimings: '24×7 smooth digital check-in across all Sansthan Bhaktaniwas receptions with Aadhaar ID.',
      maxCheckoutTimings: 'Strict 24-hour checkout cycle from check-in time (online slots strictly 24 hrs; max 2-day booking per devotee ID).',
      bookingAndTariff: 'Sansthan Dormitory ₹50–₹100/bed; Sansthan Non-AC/AC rooms ₹200–₹900 booked strictly on online.sai.org.in.',
    },
    annaprasadam: {
      hallName: 'Shri Sai Prasadalaya (Asia’s Largest Solar-Powered Pilgrim Dining Complex)',
      timings: '10:00 – 22:00 continuously daily (plus 07:00 – 09:30 nominal breakfast packets).',
      menuAndRules: '100% Free unlimited sattvic Maharashtrian thali (chapati, dal, rice, two vegetables & sweet) serving 50,000+ devotees daily—free shuttle runs from temple gate.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian dining throughout Shirdi—Sansthan Prasadalaya, Rajbhog, Madhuban, Woodland & South Indian tiffins along Pimpalwadi Road.',
      drinkingWaterAndTips: 'Deposit phones, cameras & power banks at free official Sansthan cloakrooms near Gate 2; beware of unauthorized touts outside.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Free Sansthan AC electric shuttle buses run every 10 min between Sainagar Shirdi Station (3 km), Bhaktaniwas, Prasadalaya & Samadhi Mandir.',
      seniorAndFootpathInfo:
        'Dedicated senior citizen & differently-abled Darshan Gate with wheelchairs, ramps & golf carts inside the complex.',
    },
    nearbyPlaces: [
      { name: 'Dwarkamai, Chavadi & Lendi Baug', distance: '100–250 m', travelTime: '3 min walk', highlight: 'Sacred Dhuni eternal flame & tranquil garden tended by Sri Sai Baba.' },
      { name: 'Shani Shingnapur Swayambhu Temple', distance: '72 km', travelTime: '1 hr 45 min', highlight: 'Famous open-air Shani Dev shrine easily paired in a half-day trip.' },
      { name: 'Trimbakeshwar Jyotirlinga (Nashik)', distance: '115 km', travelTime: '2 hr 45 min', highlight: 'Origin of Godavari & Kaal Sarp / Narayan Nagbali Jyotirlinga.' },
      { name: 'Grishneshwar Jyotirlinga & Ellora', distance: '105 km', travelTime: '2 hr 30 min', highlight: 'Twelfth Jyotirlinga & historic Kailasa rock-cut Shiva temple.' },
    ],
  },

  'omkareshwar-jyotirlinga': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Gajanan Maharaj Sansthan Bhakta Niwas (spotless & serene), Narmada Resort (MPTDC), Ahilya Trust Dharamshala & Markandeya Ashram.',
      checkInTimings: '10:00 AM – 12:00 PM standard (Gajanan Maharaj Sansthan admits 24×7 upon room availability).',
      maxCheckoutTimings: 'Max Checkout 10:00 AM (24-hour checkout cycle at Gajanan Maharaj Sansthan; MPTDC enforces 11:00 AM max checkout).',
      bookingAndTariff: 'Sansthan dorm beds ₹100–₹200; clean rooms ₹500–₹1,800; MPTDC Narmada Resort ₹2,500–₹4,500.',
    },
    annaprasadam: {
      hallName: 'Gajanan Maharaj Sansthan Annakshetra & Narmada Parikrama Ashram Bhandaras',
      timings: '11:30 – 14:30 (Lunch) & 19:00 – 21:00 (Dinner) daily.',
      menuAndRules: 'Free or nominal-token pure sattvic meals (chapati, dal, rice, sabzi & sweet) welcoming all Narmada pilgrims.',
    },
    foodGuide: {
      sattvicOptions:
        '100% pure vegetarian town—Narmada ghat bhojanalayas, Malwi poha-jalebi, dal-bafla & sattvic thalis near Mamleshwar Chowk and JP Chowk.',
      drinkingWaterAndTips: 'Wear comfortable footwear for crossing the suspension bridge to Mandhata Island; carry light water bottle if doing the 7 km island Parikrama.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Omkareshwar Bus Stand is 1.2 km (5 min e-rickshaw) from the Mamleshwar / Jhula Pul riverfront bridges; Indore is 78 km (2 hr drive).',
      seniorAndFootpathInfo:
        'Motorized country boats cross the calm Narmada right to Kotitirtha Ghat steps, saving elders the longer walk across the bridge.',
    },
    nearbyPlaces: [
      { name: 'Sri Mamleshwar (Amaleshwar) Jyotirlinga', distance: '600 m (South Bank)', travelTime: '10 min walk', highlight: 'Twin half of the Jyotirlinga—must be visited with Omkareshwar.' },
      { name: 'Ekatma Dham (108-ft Adi Shankaracharya Statue)', distance: '2.5 km on island', travelTime: '15 min shuttle', highlight: 'Monumental Statue of Oneness atop Mandhata Hill.' },
      { name: 'Siddhanath Temple & Narmada Parikrama', distance: '2 km', travelTime: '25 min walk', highlight: '11th-century stone temple encircled by carved elephants.' },
      { name: 'Maheshwar Ahilya Fort & Narmada Ghats', distance: '65 km', travelTime: '1 hr 30 min', highlight: 'Queen Ahilyabai Holkar’s serene riverfront Shiva temples & handloom town.' },
    ],
  },

  'bhimashankar-jyotirlinga': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Bhimashankar Devasthan Trust Bhakta Niwas, MTDC Eco-Resorts, Blue Mormon Jungle Holiday Resort (Shinoli, 10 km) & Manchar lodges.',
      checkInTimings: '11:00 AM – 12:00 PM standard across Bhakta Niwas & nearby eco-lodges.',
      maxCheckoutTimings: 'Max Checkout 10:00 AM strictly at Devasthan Bhakta Niwas (max 1-night stay during Shravana Mondays & Maha Shivaratri).',
      bookingAndTariff: 'Trust Dormitory ₹150–₹250/bed; Bhakta Niwas rooms ₹600–₹1,400; nearby resorts ₹1,800–₹3,500.',
    },
    annaprasadam: {
      hallName: 'Bhimashankar Trust Annakshetra & Shravana Seva Bhandaras',
      timings: '11:30 – 15:00 daily (extended continuous meals during Shravana Mondays & Maha Shivaratri).',
      menuAndRules: 'Free warm sattvic Maharashtrian meals (varan-bhat, chapati, bhaji & khichdi) served near the temple courtyard.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian local Maharashtrian eateries lining the steps—zunka-bhakri, pithla, sabudana vada, hot kanda bhaji & masala chai ideal in Sahyadri mist.',
      drinkingWaterAndTips: 'Steps become misty and slippery during monsoon—wear gripping footwear and carry a light raincoat & warm layer.',
    },
    localTransport: {
      fromStationAndBusStand:
        'MSRTC Bus Stand drops pilgrims right at the upper plateau parking, ~250 easy wide steps down into the ancient stone Jyotirlinga courtyard.',
      seniorAndFootpathInfo:
        'Regulated Doli (palanquin) bearers assist elderly devotees smoothly down and back up the 250 steps from the bus stand.',
    },
    nearbyPlaces: [
      { name: 'Gupt Bhimashankar (Origin of Bhima River)', distance: '1.5 km forest walk', travelTime: '25 min walk', highlight: 'Tranquil wildlife sanctuary trail to the hidden spring Shivalinga.' },
      { name: 'Kamalaja Devi & Moksha Kund', distance: '400 m', travelTime: '8 min walk', highlight: 'Ancient shrine of Goddess Parvati who aided Shiva against Tripurasura.' },
      { name: 'Nagphani (Duke’s Nose) & Hanuman Lake', distance: '2.5 km', travelTime: '15 min', highlight: 'Scenic Sahyadri plateau cliff overlooking Konkan valleys.' },
      { name: 'Ozar & Lenyadri Ashtavinayak Temples', distance: '65–72 km', travelTime: '1 hr 45 min', highlight: 'Two revered Ashtavinayak Ganesha shrines easily combined.' },
    ],
  },

  'kanchipuram-kamakshi': {
    accommodation: {
      dormitoriesAndGuestHouses:
        'Sri Kanchi Kamakoti Peetham (Shankara Matham) Yatri Niwas, Kamakshi Amman Devasthanam Rest House & pure-veg heritage hotels near Gandhi Road.',
      checkInTimings: '24-hour check-in at Kanchipuram lodges; Shankara Matham rooms admit 06:00 AM – 21:00 PM.',
      maxCheckoutTimings: '24-hour checkout cycle at Kanchipuram hotels; Matham guest rooms enforce 10:00 AM – 11:00 AM max checkout.',
      bookingAndTariff: 'Matham dorm/rooms ₹250–₹900; Kanchipuram AC family hotels ₹1,400–₹3,200.',
    },
    annaprasadam: {
      hallName: 'Sri Kamakshi Amman Temple Nithya Annadanam & Kanchi Shankara Matham Bhojana Shala',
      timings: '12:00 – 14:00 daily (right after Uchikala Puja).',
      menuAndRules: '100% Free traditional Tamil sattvic meal (rice, sambar, rasam, kootu, curd) plus world-famous spiced Kanchipuram Idli prasad at Varadaraja Perumal.',
    },
    foodGuide: {
      sattvicOptions:
        'Pure vegetarian Kanchipuram classics—Hotel Saravana Bhavan (Gandhi Road), Adyar Ananda Bhavan, traditional street stalls selling pepper-cumin Kanchipuram Idli & filter coffee.',
      drinkingWaterAndTips: 'All Kanchipuram temples close midday (12:30 – 16:00)—cover Kamakshi Amman, Ekambareswarar & Kailasanathar in the morning, Varadaraja Perumal at 16:00.',
    },
    localTransport: {
      fromStationAndBusStand:
        'Kanchipuram Bus Stand (1 km) & Railway Station (1.5 km) are 5–8 min by auto from Kamakshi Amman Temple; fixed-fare autos cover 5 main temples in 3–4 hours.',
      seniorAndFootpathInfo:
        'Every major Kanchipuram shrine is completely flat on ground level with wide granite walkways and shaded pillared mandapams.',
    },
    nearbyPlaces: [
      { name: 'Sri Ekambareswarar Temple (Prithvi Lingam)', distance: '1.2 km', travelTime: '6 min auto', highlight: 'Earth Pancha Bhoota Lingam with 3,500-year-old four-Veda Mango Tree.' },
      { name: 'Sri Varadaraja Perumal Divya Desam', distance: '4.5 km', travelTime: '15 min auto', highlight: 'Grand Vaishnava shrine famed for Golden Lizard darshan & Kanchipuram Idli.' },
      { name: 'Kailasanathar 8th-Century Pallava Temple', distance: '1.8 km', travelTime: '8 min auto', highlight: 'Exquisite sandstone Pallava sculptural masterpiece.' },
      { name: 'Sri Kanchi Kamakoti Peetham (Shankara Matham)', distance: '600 m', travelTime: '5 min walk', highlight: 'Revered monastic seat of Adi Shankaracharya & Sri Maha Periyava Brindavanam.' },
    ],
  },
};
