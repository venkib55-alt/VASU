import type { SoundPreset } from '../types';

export type TempleRegion = 'All' | 'North' | 'South' | 'East' | 'West' | 'Central';

export type TempleDeityCategory =
  | 'All'
  | 'Shiva'
  | 'Vishnu & Venkateswara'
  | 'Krishna & Rama'
  | 'Devi & Shakti'
  | 'Ganesha, Murugan & Ayyappa'
  | 'Hanuman & Narasimha'
  | 'Navagraha & Pitru';

export type PilgrimageCircuit =
  | 'All'
  | 'Char Dham'
  | '12 Jyotirlingas'
  | 'Shakti Peethas'
  | 'Divya Desam & Vaishnava'
  | 'Dosha Nivarana Kshetras'
  | 'Navagraha & Sacred Circuits';

export interface TeerthayatraTemple {
  id: string;
  name: string;
  sanskritName: string;
  deityCategory: Exclude<TempleDeityCategory, 'All'>;
  presidingDeity: string;
  circuit: Exclude<PilgrimageCircuit, 'All'>;
  region: Exclude<TempleRegion, 'All'>;
  state: string;
  /** Exact query passed to live Google Maps Places API (New) searchByText */
  searchQuery: string;
  recommendedSound: SoundPreset;
  doshaNivaranaNote?: string;
  sacredSignificance: string;
  darshanTraditions: string;
  dressCode: string;
  bestSeason: string;
  prasadam: string;
  railGuide: {
    nearestJunction: string;
    stationCode: string;
    majorTrainCorridors: string;
    stationTransferTip: string;
  };
  busAndRoadGuide: {
    rtcServices: string;
    highwayRoute: string;
    localTransit: string;
  };
  airGuide: {
    nearestAirport: string;
    airportTransfer: string;
  };
  stayAndYatraTips: string;
  nearbyTirthas: string[];
}

export const TEERTHAYATRA_TEMPLES: TeerthayatraTemple[] = [
  {
    id: 'tirumala-venkateswara',
    name: 'Tirumala Sri Venkateswara Swamy Temple',
    sanskritName: 'तिरुमला श्रीवेङ्कटेश्वर स्वामी · Bhuloka Vaikuntham',
    deityCategory: 'Vishnu & Venkateswara',
    presidingDeity: 'Lord Sri Venkateswara (Balaji / Srinivasa)',
    circuit: 'Divya Desam & Vaishnava',
    region: 'South',
    state: 'Andhra Pradesh',
    searchQuery: 'Sri Venkateswara Swamy Temple Tirumala Tirupati Andhra Pradesh',
    recommendedSound: 'om-namo-venkatesaya',
    sacredSignificance:
      'Seated atop the seven sacred hills of Seshachalam (Saptagiri), Tirumala is the supreme Kaliyuga Vaishnava kshetra where Lord Vishnu manifests as Swayambhu Srinivasa to bless devotees seeking protection, prosperity, and moksha.',
    darshanTraditions:
      'Suprabhatam, Thomala Seva, Archana, Sarva Darshanam, Special Entry Darshan (booked in advance on official TTD portal), and Annual Brahmotsavam.',
    dressCode:
      'Traditional Indian attire strictly observed for darshan: dhoti/shirt or kurta-pyjama for men; saree, half-saree, or salwar kameez with dupatta for women.',
    bestSeason: 'September to March (pleasant hill weather; Brahmotsavam in Sept–Oct)',
    prasadam: 'World-renowned Tirupati Srivari Laddu & free Annaprasadam at Matrusri Tarigonda Vengamamba Complex',
    railGuide: {
      nearestJunction: 'Tirupati Railway Station / Renigunta Junction',
      stationCode: 'TPTY / RU',
      majorTrainCorridors:
        'Direct superfast trains from Hyderabad (Venkatadri, Narayanadri, Vande Bharat), Chennai (Saptagiri), Bengaluru (Seshadri), New Delhi (AP Sampark Kranti, Kerala Exp), Mumbai (LTT–Tirupati), and Howrah.',
      stationTransferTip:
        'Board frequent APSRTC Saptagiri ghat buses right outside Tirupati station (every 5–10 minutes) uphill to Tirumala; devotees may also climb via Alipiri or Srivari Mettu sacred footpaths.',
    },
    busAndRoadGuide: {
      rtcServices:
        'Direct APSRTC, TSRTC, KSRTC & TNSTC Garuda/Super Luxury buses from Hyderabad, Bengaluru, Chennai, Vijayawada, and Vellore.',
      highwayRoute:
        'Well connected via NH-71 and NH-140 to Tirupati; private vehicles ascend via the scenic 2-way Tirumala Ghat Road after Alipiri toll security check.',
      localTransit:
        'Free TTD Dharma Ratham electric buses circulate across Tirumala cottages, queues, and Pushkarini.',
    },
    airGuide: {
      nearestAirport: 'Tirupati International Airport (TIR), Renigunta',
      airportTransfer:
        'Prepaid taxis and APSRTC shuttle buses run directly from the terminal to Tirupati town and Tirumala foothills.',
    },
    stayAndYatraTips:
      'Reserve TTD Darshan tickets and TTD cottages online well in advance; carry original government photo ID and visit Sri Padmavathi Ammavari Temple in Tiruchanoor to complete the yatra.',
    nearbyTirthas: ['Tiruchanoor Padmavathi Temple', 'Kapila Theertham', 'Akasha Ganga & Papavinashanam', 'Sri Kalahasti'],
  },
  {
    id: 'kashi-vishwanath',
    name: 'Sri Kashi Vishwanath Jyotirlinga Temple',
    sanskritName: 'श्री काशी विश्वनाथ ज्योतिर्लिङ्ग · Avimukta Kshetra',
    deityCategory: 'Shiva',
    presidingDeity: 'Lord Vishweshwara (Shiva) & Goddess Annapurna',
    circuit: '12 Jyotirlingas',
    region: 'North',
    state: 'Uttar Pradesh',
    searchQuery: 'Shri Kashi Vishwanath Temple Varanasi Uttar Pradesh',
    recommendedSound: 'om',
    sacredSignificance:
      'One of the holiest of the 12 Jyotirlingas on the western bank of the sacred Ganga in Varanasi—the eternal city of light (Kashi) where Lord Shiva imparts the Taraka Mantra for liberation.',
    darshanTraditions:
      'Mangala Aarti (pre-dawn), Bhog Aarti, Sapta Rishi Aarti, Shringar Aarti, and evening Ganga Aarti at Dashashwamedh Ghat via the Kashi Vishwanath Dham Corridor.',
    dressCode: 'Modest traditional attire; dhoti-kurta / saree recommended for Sparsh Darshan and Sugam Darshan.',
    bestSeason: 'October to March (Dev Deepawali in Kartik Purnima & Maha Shivaratri)',
    prasadam: 'Belpatra, Panchamrita, and traditional Banarasi Peda & Thandai',
    railGuide: {
      nearestJunction: 'Varanasi Junction (Cantt) / Banaras (Manduadih) / Pt. Deen Dayal Upadhyaya Jn',
      stationCode: 'BSB / BSBS / DDU',
      majorTrainCorridors:
        'Vande Bharat Express from New Delhi, Shiv Ganga Express, Kashi Vishwanath Express, Ganga Kaveri Express (Chennai), Mahanagari Express (Mumbai), and Vibhuti Express (Howrah).',
      stationTransferTip:
        'E-rickshaws and autos go up to Godowlia Chowk or Maidagin; from there it is a short sacred walk into the Kashi Vishwanath Corridor or boat ride to Lalita Ghat.',
    },
    busAndRoadGuide: {
      rtcServices: 'UPSRTC Janrath & Volvo buses from Prayagraj, Ayodhya, Lucknow, Gaya, and Gorakhpur.',
      highwayRoute: 'Connected via NH-19 (Grand Trunk Road) and Purvanchal Expressway.',
      localTransit: 'Cycle-rickshaws, e-rickshaws, and sacred Ganga boat rides connecting Assi, Dashashwamedh, and Manikarnika Ghats.',
    },
    airGuide: {
      nearestAirport: 'Lal Bahadur Shastri International Airport, Varanasi (VNS)',
      airportTransfer: 'Prepaid airport cabs and UPSRTC city shuttles reach Godowlia / Cantt area comfortably.',
    },
    stayAndYatraTips:
      'Deposit phones, smartwatches, and leather belts at official lockers outside Gate 4 (Chhatta Dwar) or Lalita Ghat; visit Kaal Bhairav (Kotwal of Kashi) and Maa Annapurna Temple.',
    nearbyTirthas: ['Kaal Bhairav Temple', 'Maa Annapurna Temple', 'Sankat Mochan Hanuman Temple', 'Dashashwamedh Ghat & Sarnath'],
  },
  {
    id: 'rameswaram',
    name: 'Sri Ramanathaswamy Jyotirlinga Temple (Rameswaram)',
    sanskritName: 'श्री रामनाथस्वामी ज्योतिर्लिङ्ग · Dakshina Kashi',
    deityCategory: 'Shiva',
    presidingDeity: 'Lord Ramanathaswamy (consecrated by Sri Rama) & Goddess Parvatavardhini',
    circuit: 'Char Dham',
    region: 'South',
    state: 'Tamil Nadu',
    searchQuery: 'Arulmigu Ramanathaswamy Temple Rameswaram Tamil Nadu',
    recommendedSound: 'sri-ram-jaya-ram',
    doshaNivaranaNote: 'Premier Kshetra for Pitru Dosha (Thila Homam), Agni Theertham & 22-Well Snanam, and Sarpa Shanti.',
    sacredSignificance:
      'Unique sacred confluence of both the Char Dham and 12 Jyotirlinga circuits, where Bhagavan Sri Rama worshipped Lord Shiva before and after crossing to Lanka. Famous for its 22 holy theertham wells and grand pillared corridors.',
    darshanTraditions:
      'Early-morning Sphatika Linga Mani Darshan, Agni Theertham ocean dip, 22-Theertham bath, and Palliarai Deeparadhana.',
    dressCode: 'Traditional attire; carry dry cotton clothes to change after the 22-Theertham snanam before entering the main sanctum.',
    bestSeason: 'October to April (Maha Shivaratri & Aadi/Thai Amavasya)',
    prasadam: 'Vibhuti, Kumkum, and temple Panchamrita',
    railGuide: {
      nearestJunction: 'Rameswaram Railway Station (via iconic Pamban Rail Bridge) / Mandapam',
      stationCode: 'RMM / MMM',
      majorTrainCorridors:
        'Sethu Express & Boat Mail (Chennai), Rameswaram Express (Tirupati/Hyderabad/Madurai), Okha–Rameswaram Express, and Banaras–Rameswaram Express.',
      stationTransferTip:
        'Autos and town buses shuttle continuously between Rameswaram station, Agni Theertham beach, and the temple east gopuram.',
    },
    busAndRoadGuide: {
      rtcServices: 'Frequent TNSTC & SETC buses from Madurai, Chennai, Trichy, Coimbatore, and Kanyakumari.',
      highwayRoute: 'Scenic NH-87 drive from Madurai crossing the Pamban Road Bridge across the sea.',
      localTransit: 'Local autos and shared jeeps connect Ramanathaswamy Temple, Dhanushkodi, and Gandhamadhana Parvatham.',
    },
    airGuide: {
      nearestAirport: 'Madurai International Airport (IXM)',
      airportTransfer: 'Direct highway taxis and TNSTC buses connect Madurai Airport to Rameswaram.',
    },
    stayAndYatraTips:
      'Attend the early morning Sphatika Linga Darshan before breakfast; visit Panchamukhi Hanuman Temple (floating stones) and Dhanushkodi Ram Setu point.',
    nearbyTirthas: ['Agni Theertham', 'Dhanushkodi & Kothandaramaswamy Temple', 'Gandhamadhana Parvatham', 'Devipattinam Navapashanam'],
  },
  {
    id: 'badrinath',
    name: 'Sri Badrinath Temple (Badri Vishal)',
    sanskritName: 'श्री बदरीनाथ धाम · Vaikuntha of the Himalayas',
    deityCategory: 'Vishnu & Venkateswara',
    presidingDeity: 'Lord Badri Narayan (Shaligram Meditating Vishnu)',
    circuit: 'Char Dham',
    region: 'North',
    state: 'Uttarakhand',
    searchQuery: 'Shri Badrinath Temple Badrinath Uttarakhand',
    recommendedSound: 'om-namo-narayanaya',
    sacredSignificance:
      'Nestled between the Nar and Narayan mountain ranges beside the Alaknanda River, Badrinath is one of the 4 principal Char Dhams and 108 Divya Desams, re-established by Adi Shankaracharya.',
    darshanTraditions:
      'Holy dip in natural hot-spring Tapt Kund, Abhishek Puja, Maha Abhishek, Geeta Path, and Shayan Aarti.',
    dressCode: 'Warm layered modest clothing; carry woolens and rain gear even in summer months.',
    bestSeason: 'May to June and September to early November (temple closes during winter)',
    prasadam: 'Chana, Tulasi leaves, dry fruits, and Van Tulasi Mala',
    railGuide: {
      nearestJunction: 'Yog Nagari Rishikesh / Haridwar Junction',
      stationCode: 'YNRK / HW',
      majorTrainCorridors:
        'Shatabdi, Vande Bharat, Mussoorie Express, and Kalinga Utkal Express arrive at Haridwar & Rishikesh from Delhi, Mumbai, Kolkata, and South India.',
      stationTransferTip:
        'From Rishikesh/Haridwar, board UTC/GMOU hill buses or shared Himalayan cabs along the Panch Prayag route (Devprayag, Rudraprayag, Karnaprayag, Joshimath).',
    },
    busAndRoadGuide: {
      rtcServices: 'Uttarakhand Transport (UTC) and GMOU buses operate daily from Haridwar, Rishikesh, and Dehradun during yatra season.',
      highwayRoute: 'National Highway NH-7 (Char Dham All-Weather Highway) via Rishikesh, Devprayag, Srinagar, and Joshimath.',
      localTransit: 'Local taxis and walking paths connect Badrinath Temple, Tapt Kund, Brahma Kapal, and Mana Village.',
    },
    airGuide: {
      nearestAirport: 'Jolly Grant Airport, Dehradun (DED)',
      airportTransfer: 'Taxis via Rishikesh–Joshimath or seasonal authorized helicopter shuttles from Dehradun/Phata.',
    },
    stayAndYatraTips:
      'Complete mandatory Uttarakhand Char Dham Yatra registration online before traveling; stop at Brahma Kapal Ghat for ancestral offerings and visit Mana (Vyasa Gufa & Ganesh Gufa).',
    nearbyTirthas: ['Tapt Kund & Brahma Kapal', 'Mana Village (Vyasa Gufa)', 'Vasudhara Falls', 'Joshimath Narsingh Temple'],
  },
  {
    id: 'kedarnath',
    name: 'Sri Kedarnath Jyotirlinga Temple',
    sanskritName: 'श्री केदारनाथ ज्योतिर्लिङ्ग · Himalayan Abode of Shiva',
    deityCategory: 'Shiva',
    presidingDeity: 'Lord Kedarnath (Hump-shaped Swayambhu Jyotirlinga)',
    circuit: '12 Jyotirlingas',
    region: 'North',
    state: 'Uttarakhand',
    searchQuery: 'Shri Kedarnath Jyotirlinga Temple Uttarakhand',
    recommendedSound: 'om',
    sacredSignificance:
      'The highest of the 12 Jyotirlingas in the Garhwal Himalayas beside the Mandakini River, revered as the sanctuary where the Pandavas sought Lord Shiva’s grace after Kurukshetra.',
    darshanTraditions:
      'Morning Maha Abhishek, Rudrabhishek, Shringar Darshan, and Evening Sandhya Aarti amidst snow-clad peaks.',
    dressCode: 'Heavy thermal/woolen layers, rain poncho, and sturdy trekking footwear.',
    bestSeason: 'May to June and September to October (closed Nov–Apr; winter seat at Ukhimath)',
    prasadam: 'Bhasma, dry fruit prasad, and Mandakini sacred jal',
    railGuide: {
      nearestJunction: 'Yog Nagari Rishikesh / Haridwar Junction',
      stationCode: 'YNRK / HW',
      majorTrainCorridors: 'Connected nationwide via Haridwar and Rishikesh railway stations.',
      stationTransferTip:
        'Travel by road from Rishikesh via Rudraprayag and Guptkashi to Sonprayag, then take authorized local shuttles to Gaurikund (the trek base).',
    },
    busAndRoadGuide: {
      rtcServices: 'UTC and GMOU buses run from Rishikesh/Haridwar to Sonprayag and Guptkashi.',
      highwayRoute: 'NH-7 to Rudraprayag, then NH-107 along Mandakini Valley to Sonprayag and Gaurikund.',
      localTransit: 'Scenic mountain pilgrimage trek from Gaurikund to Kedarnath Dham (pony, palki, kandi, or official helicopter services from Phata/Sersi/Guptkashi available).',
    },
    airGuide: {
      nearestAirport: 'Jolly Grant Airport, Dehradun (DED)',
      airportTransfer: 'Road journey to Sonprayag/Guptkashi or pre-booked official IRCTC HeliYatra flights.',
    },
    stayAndYatraTips:
      'Book Char Dham Yatra pass and GMVN/dharamshala stay well ahead; acclimatize gently, stay hydrated, and visit Adi Shankaracharya Samadhi behind the temple.',
    nearbyTirthas: ['Gaurikund Hot Spring', 'Bhairavnath Temple', 'Triyuginarayan (Shiva–Parvati Wedding Site)', 'Guptkashi Vishwanath'],
  },
  {
    id: 'puri-jagannath',
    name: 'Sri Jagannath Temple, Puri',
    sanskritName: 'श्री जगन्नाथ धाम पुरी · Purushottama Kshetra',
    deityCategory: 'Krishna & Rama',
    presidingDeity: 'Lord Jagannath, Lord Balabhadra & Devi Subhadra',
    circuit: 'Char Dham',
    region: 'East',
    state: 'Odisha',
    searchQuery: 'Shree Jagannath Temple Puri Odisha',
    recommendedSound: 'sri-krishna-govind',
    sacredSignificance:
      'Eastern Char Dham on the Bay of Bengal coast where Lord Krishna resides in wooden Daru Brahma form along with His elder brother Balabhadra and sister Subhadra—celebrated for the sacred Mahaprasad and Rath Yatra.',
    darshanTraditions:
      'Mangala Alati, Mailama, Sakala Dhupa, Sandhya Alati, Patitapabana Bana (flag-changing ritual every evening), and annual Rath Yatra.',
    dressCode: 'Traditional Indian attire strictly enforced (dhoti/kurta or saree/salwar); leather items and electronics are prohibited inside.',
    bestSeason: 'October to March (or June–July for the grand Rath Yatra)',
    prasadam: 'Ananda Bazar Mahaprasad (Abhada cooked in earthen pots over woodfire) & Khaja',
    railGuide: {
      nearestJunction: 'Puri Railway Station (direct rail terminus)',
      stationCode: 'PURI',
      majorTrainCorridors:
        'Purushottam Express (New Delhi), Konark Express (Mumbai/Secunderabad), Jagannath & Vande Bharat Express (Howrah/Kolkata), Puri–Tirupati Express, and Garib Rath.',
      stationTransferTip: 'Auto-rickshaws and e-rickshaws reach Singhadwara (Lion’s Gate) quickly from Puri Station.',
    },
    busAndRoadGuide: {
      rtcServices: 'OSRTC & Mo Bus luxury shuttles run frequently from Bhubaneswar, Cuttack, and Konark.',
      highwayRoute: 'Smooth 4-lane NH-316 from Bhubaneswar and scenic Marine Drive from Konark.',
      localTransit: 'E-rickshaws along Grand Road (Bada Danda) and Puri Swargadwar beach.',
    },
    airGuide: {
      nearestAirport: 'Biju Patnaik International Airport, Bhubaneswar (BBI)',
      airportTransfer: 'Direct airport taxis and Mo Bus AC shuttles reach Puri along NH-316.',
    },
    stayAndYatraTips:
      'Partake of sacred Mahaprasad at Ananda Bazar inside the temple complex and witness the breathtaking evening flag-changing ceremony atop the Nilachakra.',
    nearbyTirthas: ['Konark Sun Temple', 'Gundicha Temple', 'Sakshigopal Temple', 'Lingaraj Temple Bhubaneswar'],
  },
  {
    id: 'dwarkadhish',
    name: 'Sri Dwarkadhish Temple (Jagat Mandir), Dwarka',
    sanskritName: 'श्री द्वारकाधीश जगत मन्दिर · Western Char Dham & Moksha Puri',
    deityCategory: 'Krishna & Rama',
    presidingDeity: 'Lord Krishna as Dwarkadhish (King of Dwarka)',
    circuit: 'Char Dham',
    region: 'West',
    state: 'Gujarat',
    searchQuery: 'Dwarkadhish Temple Dwarka Gujarat',
    recommendedSound: 'om-namo-vasudevaya',
    sacredSignificance:
      'Rising majestically beside the Gomti River where it meets the Arabian Sea, Dwarka is both a Char Dham and one of the Sapta Moksha Puris—the ancient royal kingdom of Lord Sri Krishna.',
    darshanTraditions:
      'Mangala Aarti, Shringar Darshan, Dhwaja Arohan (52-yard sacred flag hoisting 5 times daily), Sandhya Aarti, and Shayan Aarti.',
    dressCode: 'Modest traditional attire; deposit mobile phones and cameras at official free counters near Moksha Dwar.',
    bestSeason: 'October to March (and Janmashtami festival)',
    prasadam: 'Mishri, Makhan, Tulasi & dry fruit prasad',
    railGuide: {
      nearestJunction: 'Dwarka Railway Station',
      stationCode: 'DWK',
      majorTrainCorridors:
        'Saurashtra Mail (Mumbai), Uttaranchal & Okha Express (Delhi/Jaipur), Okha–Rameswaram Express, and Somnath–Okha Express.',
      stationTransferTip: 'Short auto or e-rickshaw ride from Dwarka station directly to Gomti Ghat and Jagat Mandir.',
    },
    busAndRoadGuide: {
      rtcServices: 'GSRTC buses connect Dwarka with Jamnagar, Rajkot, Somnath, Porbandar, and Ahmedabad.',
      highwayRoute: 'NH-51 coastal Saurashtra highway linking Somnath, Porbandar, and Dwarka.',
      localTransit: 'Local cabs and autos serve Nageshwar Jyotirlinga, Rukmini Devi Temple, and Okha jetty (for Bet Dwarka via Sudarshan Setu).',
    },
    airGuide: {
      nearestAirport: 'Jamnagar Airport (JGA) / Porbandar / Rajkot International Airport (HSR)',
      airportTransfer: 'Direct highway taxis and GSRTC Volvo services connect Jamnagar and Rajkot to Dwarka.',
    },
    stayAndYatraTips:
      'Enter through Swarga Dwar (56 steps from Gomti Ghat) and exit via Moksha Dwar; cross the grand Sudarshan Setu bridge to visit Bet Dwarka and Nageshwar Jyotirlinga.',
    nearbyTirthas: ['Nageshwar Jyotirlinga', 'Bet Dwarka', 'Rukmini Devi Temple', 'Gomti Ghat'],
  },
  {
    id: 'ayodhya-ram-mandir',
    name: 'Sri Ram Janmabhoomi Mandir, Ayodhya',
    sanskritName: 'श्री राम जन्मभूमि मन्दिर अयोध्या · Saryu Tira Sapta Puri',
    deityCategory: 'Krishna & Rama',
    presidingDeity: 'Bhagavan Sri Ram Lalla Virajman (Balak Ram)',
    circuit: 'Divya Desam & Vaishnava',
    region: 'North',
    state: 'Uttar Pradesh',
    searchQuery: 'Shri Ram Janmabhoomi Teerth Kshetra Ayodhya Uttar Pradesh',
    recommendedSound: 'sri-ram-jaya-ram',
    sacredSignificance:
      'The sacred birthplace of Maryada Purushottam Bhagavan Sri Rama on the banks of the holy Saryu River—foremost among the seven Moksha Puris (Ayodhya, Mathura, Maya, Kashi, Kanchi, Avantika, Dwaravati).',
    darshanTraditions:
      'Mangala Aarti, Shringar Aarti, Bhog Aarti, Sandhya Aarti, Shayan Aarti (passes via official Teerth Kshetra Trust), and evening Saryu Aarti at Ram Ki Paidi.',
    dressCode: 'Modest devotional attire; phones, smartwatches, and bags are stored safely in free pilgrim lockers along Janmabhoomi Path.',
    bestSeason: 'October to March (Rama Navami in Chaitra & Deepotsav on Diwali)',
    prasadam: 'Sacred Elaichi Dana (cardamom sugar prasad) distributed free to all devotees',
    railGuide: {
      nearestJunction: 'Ayodhya Dham Junction / Ayodhya Cantt',
      stationCode: 'AY / AYC',
      majorTrainCorridors:
        'Vande Bharat Express (New Delhi/Lucknow/Varanasi), Ayodhya Express, Kaifiyat Express, Saket Express (Mumbai), and special Aastha trains from across India.',
      stationTransferTip: 'Electric golf carts and e-rickshaws operate continuously along Ram Path between Ayodhya Dham Junction, Hanuman Garhi, and Janmabhoomi Path.',
    },
    busAndRoadGuide: {
      rtcServices: 'UPSRTC AC & electric buses from Lucknow, Varanasi, Prayagraj, and Gorakhpur.',
      highwayRoute: 'Connected via NH-27 and Purvanchal Expressway.',
      localTransit: 'Eco-friendly e-rickshaws and shuttle buses run along Ram Path, Bhakti Path, and Dharma Path.',
    },
    airGuide: {
      nearestAirport: 'Maharishi Valmiki International Airport, Ayodhya Dham (AYJ)',
      airportTransfer: 'Airport shuttle buses and taxis connect the terminal directly to Ayodhya Dham.',
    },
    stayAndYatraTips:
      'Traditionally devotees visit Sri Hanuman Garhi first to seek Lord Hanuman’s permission before taking darshan of Sri Ram Lalla, followed by Kanak Bhawan and evening Saryu Aarti.',
    nearbyTirthas: ['Sri Hanuman Garhi', 'Kanak Bhawan', 'Ram Ki Paidi & Saryu Ghat', 'Guptar Ghat'],
  },
  {
    id: 'mathura-vrindavan',
    name: 'Mathura Sri Krishna Janmasthan & Vrindavan Banke Bihari',
    sanskritName: 'मथुरा वृन्दावन धाम · Braj Bhumi Lila Kshetra',
    deityCategory: 'Krishna & Rama',
    presidingDeity: 'Bhagavan Sri Krishna & Srimati Radharani',
    circuit: 'Divya Desam & Vaishnava',
    region: 'North',
    state: 'Uttar Pradesh',
    searchQuery: 'Shri Krishna Janmasthan Temple Mathura Uttar Pradesh',
    recommendedSound: 'sri-krishna-govind',
    sacredSignificance:
      'Heart of Braj Mandal beside the sacred Yamuna River—encompassing Lord Krishna’s birthplace in Mathura and His eternal rasa-lila groves in Vrindavan (Banke Bihari, Radha Raman, Prem Mandir, ISKCON, and Govardhan).',
    darshanTraditions:
      'Jhanki Darshan at Banke Bihari, Mangala Aarti at Radha Raman, Yamuna Aarti at Vishram Ghat, and 21-km Govardhan Parikrama.',
    dressCode: 'Modest devotional attire; carry light footwear easy to remove at temple gates.',
    bestSeason: 'October to March (Janmashtami, Radhashtami, Kartik Maas & Braj Holi)',
    prasadam: 'Mathura Peda, Makhan-Mishri, and Tulasi Leaves',
    railGuide: {
      nearestJunction: 'Mathura Junction',
      stationCode: 'MTJ',
      majorTrainCorridors:
        'Major trunk hub on Delhi–Mumbai & Delhi–Chennai rail corridors (Gatimaan, Taj Express, Golden Temple Mail, Kerala Express, Dakshin Express, Rajdhani halts).',
      stationTransferTip: 'E-rickshaws and autos connect Mathura Junction to Janmasthan and Vrindavan Parikrama Marg.',
    },
    busAndRoadGuide: {
      rtcServices: 'Frequent UPSRTC buses from New Delhi, Agra, Jaipur, and Gwalior.',
      highwayRoute: 'Yamuna Expressway and NH-19 provide rapid highway access from Delhi NCR and Agra.',
      localTransit: 'E-rickshaws within Vrindavan lanes and taxis for Govardhan, Barsana, and Gokul.',
    },
    airGuide: {
      nearestAirport: 'Indira Gandhi International Airport, Delhi (DEL) / Agra Airport (AGR)',
      airportTransfer: 'Seamless expressway cabs or fast trains from Delhi/Agra straight to Mathura.',
    },
    stayAndYatraTips:
      'Keep eyeglasses securely tucked in Vrindavan lanes; visit Prem Mandir at twilight for illuminated devotional tableaux and Gokul/Barsana for complete Braj Darshan.',
    nearbyTirthas: ['Banke Bihari & Radha Raman', 'Prem Mandir & ISKCON Vrindavan', 'Govardhan Hill', 'Barsana Radha Rani & Gokul'],
  },
  {
    id: 'somnath',
    name: 'Sri Somnath Mahadev Jyotirlinga Temple',
    sanskritName: 'श्री सोमनाथ महादेव · Prathama Jyotirlinga',
    deityCategory: 'Shiva',
    presidingDeity: 'Lord Someshwara (First of the 12 Jyotirlingas)',
    circuit: '12 Jyotirlingas',
    region: 'West',
    state: 'Gujarat',
    searchQuery: 'Shree Somnath Jyotirling Temple Veraval Gujarat',
    recommendedSound: 'om',
    doshaNivaranaNote: 'Sacred Kshetra for Chandra / Kemadruma Dosha & ancestral peace at Triveni Sangam.',
    sacredSignificance:
      'Revered as the very first of the 12 Jyotirlingas standing proudly on the Arabian Sea shore at Prabhas Patan, where Lord Chandra (Soma) was freed from Daksha’s curse by Lord Shiva’s grace.',
    darshanTraditions:
      'Pratah, Madhyahna & Sandhya Aarti, Somavara Rudrabhishekam, and evening Sound & Light Show (Jay Somnath).',
    dressCode: 'Modest devotional attire; mobile phones and cameras must be deposited at the cloakroom.',
    bestSeason: 'October to March (Kartik Purnima Fair & Maha Shivaratri)',
    prasadam: 'Chikki, Dry Fruit Prasad & Bilva Patra',
    railGuide: {
      nearestJunction: 'Somnath Railway Station / Veraval Junction',
      stationCode: 'SMNH / VRL',
      majorTrainCorridors:
        'Somnath–Jabalpur Express, Veraval–Ahmedabad Intercity, Veraval–Pune Express, Veraval–Thiruvananthapuram Express, and Vande Bharat via Rajkot/Ahmedabad.',
      stationTransferTip: 'Somnath station is minutes from the temple via e-rickshaw or auto.',
    },
    busAndRoadGuide: {
      rtcServices: 'GSRTC sleeper and Volvo buses from Ahmedabad, Rajkot, Junagadh, Diu, and Dwarka.',
      highwayRoute: 'Connected via NH-51 coastal highway linking Gir, Diu, Porbandar, and Dwarka.',
      localTransit: 'Local autos cover Bhalka Tirtha, Triveni Sangam, and Gita Mandir.',
    },
    airGuide: {
      nearestAirport: 'Diu Airport (DIU) / Keshod / Rajkot International Airport (HSR)',
      airportTransfer: 'Taxis and buses operate comfortably from Diu and Rajkot to Prabhas Patan.',
    },
    stayAndYatraTips:
      'Book Shree Somnath Trust guest houses (Lilavati, Sagar Darshan, Maheshwari) directly on the trust website; visit Bhalka Tirtha and coastal Triveni Sangam.',
    nearbyTirthas: ['Triveni Sangam & Gita Mandir', 'Bhalka Tirtha (Sri Krishna Dehotsarga)', 'Girnar Mountain', 'Diu Gangeshwar Mahadev'],
  },
  {
    id: 'mahakaleshwar-ujjain',
    name: 'Sri Mahakaleshwar Jyotirlinga & Mangalnath Temple (Ujjain)',
    sanskritName: 'श्री महाकालेश्वर ज्योतिर्लिङ्ग एवं मङ्गलनाथ · Avantika Puri',
    deityCategory: 'Shiva',
    presidingDeity: 'Lord Mahakaleshwar (Dakshinamurti Jyotirlinga) & Lord Mangalnath',
    circuit: '12 Jyotirlingas',
    region: 'Central',
    state: 'Madhya Pradesh',
    searchQuery: 'Shree Mahakaleshwar Jyotirlinga Temple Ujjain Madhya Pradesh',
    recommendedSound: 'om',
    doshaNivaranaNote: 'Supreme Kshetra for Kuja / Manglik Dosha (Bhat Puja at Mangalnath) & Kala Sarpa Shanti at Shipra Ghat.',
    sacredSignificance:
      'The only south-facing (Dakshinamurti) Swayambhu Jyotirlinga in ancient Avantika (Ujjain) beside the Shipra River, renowned for the pre-dawn Bhasma Aarti and the adjoining Mahakal Lok sacred corridor.',
    darshanTraditions:
      'Pre-dawn Bhasma Aarti (online advance booking), Rudrabhishekam, Sandhya Shringar, Mahakal Lok walk, and Mangalnath Bhat Puja.',
    dressCode: 'Mandatory traditional dhoti/sola for men and saree for women if attending Bhasma Aarti inside the hall.',
    bestSeason: 'October to March (Shravana Mondays, Nag Panchami & Maha Shivaratri)',
    prasadam: 'Famous Mahakal Besan Laddu Prasad & sacred Bhasma',
    railGuide: {
      nearestJunction: 'Ujjain Junction',
      stationCode: 'UJN',
      majorTrainCorridors:
        'Major central rail hub connected by Malwa Express, Avantika Express (Mumbai), Kashi Mahakal Express, Narmada Express, and Vande Bharat via Indore/Bhopal.',
      stationTransferTip: 'Short auto or e-rickshaw ride from Ujjain Junction straight to Mahakal Lok corridor.',
    },
    busAndRoadGuide: {
      rtcServices: 'Frequent Chartered/AICTSL AC buses from Indore and Bhopal every 15–20 minutes.',
      highwayRoute: 'Smooth 4-lane highway from Indore and Dewas.',
      localTransit: 'Local autos and cabs easily cover Mahakaleshwar, Harsiddhi Shakti Peetha, Kaal Bhairav, and Mangalnath Temple.',
    },
    airGuide: {
      nearestAirport: 'Devi Ahilya Bai Holkar International Airport, Indore (IDR)',
      airportTransfer: 'Direct cabs and AC shuttle buses reach Ujjain smoothly from Indore Airport.',
    },
    stayAndYatraTips:
      'Apply online for Bhasma Aarti permissions well ahead of travel; also visit Harsiddhi Mata (Shakti Peetha), Sandipani Ashram, and Mangalnath Temple.',
    nearbyTirthas: ['Mahakal Lok Corridor', 'Sri Mangalnath Temple', 'Harsiddhi Shakti Peetha', 'Omkareshwar Jyotirlinga'],
  },
  {
    id: 'srikalahasti',
    name: 'Sri Kalahasteeswara Swamy Temple (Sri Kalahasti)',
    sanskritName: 'श्रीकालहस्तीश्वर · Dakshina Kailasam & Vayu Linga',
    deityCategory: 'Shiva',
    presidingDeity: 'Lord Sri Kalahasteeswara (Vayu Linga) & Goddess Gnana Prasunambika',
    circuit: 'Dosha Nivarana Kshetras',
    region: 'South',
    state: 'Andhra Pradesh',
    searchQuery: 'Srikalahasteeswara Swamy Vari Devasthanam Srikalahasti Andhra Pradesh',
    recommendedSound: 'om',
    doshaNivaranaNote: 'India’s foremost Rahu–Ketu Sarpa Dosha & Kala Sarpa Dosha Nivarana Kshetra; stays open during eclipses.',
    sacredSignificance:
      'One of the Pancha Bhoota Sthalams representing Vayu (Air) on the banks of Swarnamukhi River—where the inner sanctum lamp flickers gently even without breeze and saint Kannappa Nayanar offered supreme devotion.',
    darshanTraditions:
      'Rahu–Ketu Sarpa Dosha Nivarana Pooja (conducted in batches throughout the day), Abhishekam, and Patala Vinayaka darshan.',
    dressCode: 'Traditional Indian attire recommended (dhoti/kurta or saree/salwar).',
    bestSeason: 'Year-round (especially Rahu Kalam days, Nagula Chavithi & Maha Shivaratri)',
    prasadam: 'Puliyogare, Laddu, Vibhuti & Kumkum',
    railGuide: {
      nearestJunction: 'Srikalahasti Railway Station / Renigunta Junction / Tirupati',
      stationCode: 'KHT / RU / TPTY',
      majorTrainCorridors:
        'Padmavati Express, Krishna Express, Tirumala Express, and all major South/North trains via nearby Renigunta Junction.',
      stationTransferTip: 'Autos reach the temple gopuram in minutes from Srikalahasti station; frequent APSRTC buses connect Tirupati and Renigunta.',
    },
    busAndRoadGuide: {
      rtcServices: 'Frequent APSRTC buses every 15 minutes from Tirupati and direct services from Chennai, Nellore, and Vijayawada.',
      highwayRoute: 'Smooth NH-71 corridor from Tirupati and Naidupeta (NH-16).',
      localTransit: 'Autos and temple walkways connect the bus stand, Swarnamukhi river ghat, and Bharadwaja Theertham.',
    },
    airGuide: {
      nearestAirport: 'Tirupati International Airport (TIR), Renigunta',
      airportTransfer: 'Direct cabs and buses connect Tirupati Airport straight to Sri Kalahasti.',
    },
    stayAndYatraTips:
      'Tickets for Rahu–Ketu Pooja are issued directly at official Devasthanam counters inside the temple complex; start with Patala Vinayaka darshan before the main sanctum.',
    nearbyTirthas: ['Patala Vinayaka Shrine', 'Kannappa Hill Shrine', 'Tirumala & Tiruchanoor', 'Gudimallam Parasurameswara Temple'],
  },
  {
    id: 'trimbakeshwar',
    name: 'Trimbakeshwar Jyotirlinga Temple',
    sanskritName: 'त्र्यम्बकेश्वर ज्योतिर्लिङ्ग · Origin of River Godavari',
    deityCategory: 'Shiva',
    presidingDeity: 'Lord Trimbakeshwar (Three-faced Linga: Brahma, Vishnu, Rudra)',
    circuit: '12 Jyotirlingas',
    region: 'West',
    state: 'Maharashtra',
    searchQuery: 'Trimbakeshwar Jyotirlinga Mandir Trimbak Maharashtra',
    recommendedSound: 'om',
    doshaNivaranaNote: 'Renowned Vedic Kshetra for Kaal Sarp Dosh Shanti, Narayan Nagbali & Tripindi Shraddha.',
    sacredSignificance:
      'Set at the foothills of Brahmagiri Mountain where the sacred Godavari River originates, this unique Jyotirlinga features three small thumb-sized lingas symbolizing the Trimurti.',
    darshanTraditions:
      'Tri-Kaala Puja, Monday Golden Crown (Panchmukhi) Darshan, Kushavarta Tirtha Snanam, and Vedic Dosha Shanti rituals.',
    dressCode: 'Traditional attire; men wearing wet dhoti/sovale may be permitted for specific morning abhishekam rituals as per trust rules.',
    bestSeason: 'October to March & lush monsoon Shravana months (July–September)',
    prasadam: 'Belpatra, Peda & Kushavarta sacred jal',
    railGuide: {
      nearestJunction: 'Nashik Road Railway Station',
      stationCode: 'NK',
      majorTrainCorridors:
        'Panchavati Express, Godavari Express, Vande Bharat (Mumbai–Shirdi/Nashik), Mangala Lakshadweep, and Punjab Mail.',
      stationTransferTip: 'MSRTC buses and cabs run frequently from Nashik Road & CBS directly to Trimbakeshwar.',
    },
    busAndRoadGuide: {
      rtcServices: 'Frequent MSRTC buses from Nashik CBS, Shirdi, Pune, and Mumbai.',
      highwayRoute: 'Connected via Mumbai–Agra NH-60 (Samruddhi Mahamarg nearby) and scenic Nashik–Trimbak Road.',
      localTransit: 'Local autos link Trimbak bus stand, Kushavarta Tirtha, and Brahmagiri trailhead.',
    },
    airGuide: {
      nearestAirport: 'Nashik Airport (ISK) / Shirdi Airport (SAG) / Mumbai (BOM)',
      airportTransfer: 'Taxis connect Nashik and Shirdi airports smoothly to Trimbakeshwar.',
    },
    stayAndYatraTips:
      'Combine with Panchavati (Kalaram Temple & Ramkund) in Nashik and Shirdi Sai Baba or Bhimashankar Jyotirlinga on a Maharashtra yatra.',
    nearbyTirthas: ['Kushavarta Tirtha', 'Brahmagiri Hill (Godavari Origin)', 'Anjaneri (Hanuman Birthplace Hill)', 'Nashik Panchavati & Ramkund'],
  },
  {
    id: 'vaishno-devi',
    name: 'Mata Vaishno Devi Bhawan, Katra',
    sanskritName: 'श्री माता वैष्णो देवी भवन · Trikuta Parvat Shakti Dham',
    deityCategory: 'Devi & Shakti',
    presidingDeity: 'Maa Vaishno Devi (Three Sacred Pindis: Mahakali, Mahalakshmi, Mahasaraswati)',
    circuit: 'Shakti Peethas',
    region: 'North',
    state: 'Jammu & Kashmir',
    searchQuery: 'Shri Mata Vaishno Devi Katra Jammu and Kashmir',
    recommendedSound: 'lakshmi-mantram',
    sacredSignificance:
      'Residing inside the holy cave high upon Trikuta Mountain, Mata Vaishno Devi blesses millions of pilgrims who ascend chanting "Jai Mata Di" to behold the three natural Swayambhu Pindis.',
    darshanTraditions:
      'Attka Aarti (morning & evening), Sacred Cave Darshan, Ardhkuwari Garbh Joon Darshan, and Bhairon Baba darshan to complete the yatra.',
    dressCode: 'Comfortable modest walking clothes and warm jacket for mountain breeze at Bhawan.',
    bestSeason: 'March to October (Chaitra & Sharada Navaratri) and serene winter snowfall in Dec–Feb',
    prasadam: 'Shrine Board Panchmewa Prasad, Sacred Coin & Chunari',
    railGuide: {
      nearestJunction: 'Shri Mata Vaishno Devi Katra Railway Station',
      stationCode: 'SVDK',
      majorTrainCorridors:
        'Vande Bharat Express (New Delhi–Katra), Shri Shakti Express, Uttar Sampark Kranti, Malwa Express, and Himsagar Express.',
      stationTransferTip: 'Katra station connects directly to Banganga checkpost and Yatra Registration RFID counter via autos and e-autos.',
    },
    busAndRoadGuide: {
      rtcServices: 'JKRTC, HRTC, PUNBUS, and private Volvo coaches run from Jammu, Chandigarh, Amritsar, and Delhi.',
      highwayRoute: 'Smooth 4-lane NH-44 via Jammu and Udhampur bypass to Katra.',
      localTransit: 'Paved illuminated walking track (Tarakote & Ban Ganga routes), Shrine Board battery cars from Ardhkuwari, Bhawan–Bhairon ropeway, and Sanjichhat helicopter shuttle.',
    },
    airGuide: {
      nearestAirport: 'Jammu Civil Enclave Airport (IXJ)',
      airportTransfer: 'Prepaid taxis and JKRTC AC coaches connect Jammu Airport to Katra.',
    },
    stayAndYatraTips:
      'Collect free mandatory RFID Yatra Card at Katra counter or register online on the official Shrine Board portal; book battery car, helicopter, or Bhawan dormitories in advance.',
    nearbyTirthas: ['Ardhkuwari Cave', 'Bhairon Baba Temple (via Ropeway)', 'Shiv Khori Cave', 'Raghunath Temple Jammu'],
  },
  {
    id: 'kamakhya',
    name: 'Maa Kamakhya Shakti Peetha, Guwahati',
    sanskritName: 'माँ कामाख्या शक्तिपीठ · Nilachal Parvat Maha Peetha',
    deityCategory: 'Devi & Shakti',
    presidingDeity: 'Goddess Kamakhya Devi (Adishakti Yoni Peetha)',
    circuit: 'Shakti Peethas',
    region: 'East',
    state: 'Assam',
    searchQuery: 'Maa Kamakhya Temple Nilachal Hills Guwahati Assam',
    recommendedSound: 'lakshmi-mantram',
    sacredSignificance:
      'Atop Nilachal Hill overlooking the mighty Brahmaputra River, Kamakhya is revered as the foremost of the 51 Shakti Peethas—a powerhouse of Tantric and Vedic Devi worship surrounded by shrines of the Dasha Mahavidyas.',
    darshanTraditions:
      'Snana, Nitya Puja, Garbhagriha Darshan (sacred natural spring), and the celebrated Ambubachi Mela in June.',
    dressCode: 'Modest traditional attire; carry a shawl or dupatta.',
    bestSeason: 'October to April (Durga Puja & Ambubachi Mela in June)',
    prasadam: 'Red Sindoor, Rakta Vastra & Sweet Prasad',
    railGuide: {
      nearestJunction: 'Kamakhya Junction / Guwahati Railway Station',
      stationCode: 'KYQ / GHY',
      majorTrainCorridors:
        'Rajdhani Express (New Delhi), Saraighat Express (Howrah), Vande Bharat, Kamakhya–LTT Express (Mumbai), and Kamakhya–SMVT Bengaluru Express.',
      stationTransferTip: 'Cabs and shared hill shuttles ascend Nilachal Hill directly from Kamakhya Junction gate.',
    },
    busAndRoadGuide: {
      rtcServices: 'ASTC buses connect Guwahati ISBT with Shillong, Siliguri, Tezpur, and Dibrugarh.',
      highwayRoute: 'NH-27 links Guwahati across Northeast India; paved hill road ascends Nilachal Parvat.',
      localTransit: 'App cabs, autos, and ASTC city shuttles climb straight to the Kamakhya temple parking plaza.',
    },
    airGuide: {
      nearestAirport: 'Lokpriya Gopinath Bordoloi International Airport, Guwahati (GAU)',
      airportTransfer: 'Direct airport taxis reach Nilachal Hill smoothly along the Brahmaputra corridor.',
    },
    stayAndYatraTips:
      'Arrive early morning for peaceful Garbhagriha darshan and visit the serene Dasha Mahavidya shrines (Bagalamukhi, Tara, Bhuvaneshwari) perched higher on Nilachal Hill.',
    nearbyTirthas: ['Bhuvaneshwari Temple (Hilltop)', 'Umananda Temple (Peacock Island)', 'Navagraha Temple Guwahati', 'Basistha Ashram'],
  },
  {
    id: 'madurai-meenakshi',
    name: 'Arulmigu Meenakshi Sundareswarar Temple, Madurai',
    sanskritName: 'श्री मीनाक्षी सुन्दरेश्वर · Pandya Shakti & Shiva Kshetra',
    deityCategory: 'Devi & Shakti',
    presidingDeity: 'Goddess Meenakshi Amman (Parvati) & Lord Sundareswarar (Shiva)',
    circuit: 'Shakti Peethas',
    region: 'South',
    state: 'Tamil Nadu',
    searchQuery: 'Arulmigu Meenakshi Sundaraswarar Temple Madurai Tamil Nadu',
    recommendedSound: 'lakshmi-mantram',
    sacredSignificance:
      'Crowned by soaring polychrome gopurams and the Golden Lotus Tank (Potramarai Kulam), Madurai is the eternal city of Goddess Meenakshi and Lord Sundareswarar—celebrated in Sangam literature and the grand Chithirai Thirukalyanam.',
    darshanTraditions:
      'Viswaroopa Darshan, Uchikala Puja, Sayarakshai, and the mystical nightly Palliarai Procession.',
    dressCode: 'Traditional attire (veshti/shirt, saree/salwar); mobile phones and cameras must be deposited at official counters.',
    bestSeason: 'October to March (and April Chithirai Festival)',
    prasadam: 'Vibhuti, Kumkum, Sweet Pongal & Panchamrita',
    railGuide: {
      nearestJunction: 'Madurai Junction',
      stationCode: 'MDU',
      majorTrainCorridors:
        'Pandian Express, Vaigai Express, Tejas & Vande Bharat Express (Chennai), Madurai–Bengaluru Express, and Tamil Nadu Sampark Kranti.',
      stationTransferTip: 'Short auto or heritage walk directly from Madurai Junction to the West or East Gopuram.',
    },
    busAndRoadGuide: {
      rtcServices: 'Frequent TNSTC & SETC buses from Chennai, Rameswaram, Kanyakumari, Trichy, Coimbatore, and Bengaluru.',
      highwayRoute: 'Junction of NH-44 (North–South corridor) and NH-87 (towards Rameswaram).',
      localTransit: 'Town buses and autos circulate around the concentric Chithirai & Masi temple streets.',
    },
    airGuide: {
      nearestAirport: 'Madurai International Airport (IXM)',
      airportTransfer: 'Taxis and city buses reach the temple town quickly.',
    },
    stayAndYatraTips:
      'First worship Goddess Meenakshi before proceeding to Lord Sundareswarar (as per Madurai tradition); visit nearby Thiruparankundram and Pazhamudircholai (two of Lord Murugan’s Arupadai Veedu).',
    nearbyTirthas: ['Thiruparankundram Murugan', 'Alagar Koil (Kallazhagar)', 'Pazhamudircholai', 'Koodal Azhagar Divya Desam'],
  },
  {
    id: 'sabarimala-ayyappa',
    name: 'Sabarimala Sree Dharma Sastha Temple',
    sanskritName: 'शबरिमला श्री धर्मशास्ता · Swamiye Sharanam Ayyappa',
    deityCategory: 'Ganesha, Murugan & Ayyappa',
    presidingDeity: 'Lord Sree Ayyappa (Dharma Sastha)',
    circuit: 'Navagraha & Sacred Circuits',
    region: 'South',
    state: 'Kerala',
    searchQuery: 'Sabarimala Sree Dharma Sastha Temple Pathanamthitta Kerala',
    recommendedSound: 'swamiye-sharanam-ayyappa',
    sacredSignificance:
      'Perched deep inside the Periyar Tiger Reserve forest hills, Sabarimala is the sacred hill shrine of Lord Ayyappa—reached after observing the disciplined 41-day Mandala Vratham carrying the Irumudi Kettu and ascending the 18 Golden Steps (Pathinettam Padi).',
    darshanTraditions:
      'Neyyabhishekam (Ghee Abhishekam), Pathinettam Padi ascent, Harivarasanam lullaby at night closing, and Makaravilakku darshan.',
    dressCode: 'Traditional black, blue, or saffron dhoti/veshti with Irumudi Kettu for pilgrims ascending the 18 sacred steps.',
    bestSeason: 'Mid-November to Mid-January (Mandala–Makaravilakku season) & first 5 days of every Malayalam month',
    prasadam: 'Aravana Payasam & Unniyappam',
    railGuide: {
      nearestJunction: 'Chengannur / Kottayam / Thiruvalla Railway Stations',
      stationCode: 'CNGR / KTYM / TRVL',
      majorTrainCorridors:
        'Sabari Express (Hyderabad/Tirupati), Kerala Express (Delhi), Chennai–Trivandrum Mail, Island Express (Bengaluru), and Netravati Express (Mumbai).',
      stationTransferTip: 'Dedicated KSRTC Pampa Special buses run round-the-clock from Chengannur and Kottayam stations during pilgrimage season.',
    },
    busAndRoadGuide: {
      rtcServices: 'KSRTC (Kerala), APSRTC, TSRTC, KSRTC (Karnataka), and TNSTC operate direct Pampa/Nilakkal special buses.',
      highwayRoute: 'Drive via Erumely or Pathanamthitta to Nilakkal Base Camp; private vehicles park at Nilakkal.',
      localTransit: 'Mandatory KSRTC chain buses shuttle pilgrims from Nilakkal to Pampa River, followed by the sacred Neelimala forest climb to Sannidhanam.',
    },
    airGuide: {
      nearestAirport: 'Cochin International Airport (COK) / Thiruvananthapuram (TRV)',
      airportTransfer: 'Pilgrim cabs and KSRTC buses connect both airports to Nilakkal / Pampa.',
    },
    stayAndYatraTips:
      'Register online for Virtual-Q Darshan on the Travancore Devaswom Board portal; carry minimal eco-friendly luggage (strictly plastic-free forest zone).',
    nearbyTirthas: ['Pampa Ganapathy & Pampa River', 'Erumely Sree Dharma Sastha', 'Malikappuram Devi Shrine', 'Pandalam Valiyakoikkal Temple'],
  },
  {
    id: 'siddhivinayak-mumbai',
    name: 'Shree Siddhivinayak Ganapati Mandir, Mumbai',
    sanskritName: 'श्री सिद्धिविनायक गणपति मन्दिर · Navasacha Ganapati',
    deityCategory: 'Ganesha, Murugan & Ayyappa',
    presidingDeity: 'Lord Siddhivinayak (Right-Trunk Ganesha with Riddhi & Siddhi)',
    circuit: 'Navagraha & Sacred Circuits',
    region: 'West',
    state: 'Maharashtra',
    searchQuery: 'Shree Siddhivinayak Temple Prabhadevi Mumbai Maharashtra',
    recommendedSound: 'om-gam-ganapataye',
    sacredSignificance:
      'One of India’s most beloved Ganesha sanctuaries in Prabhadevi, Mumbai—carved from a single black stone with the trunk curved rightwards (Siddhi Vinayaka), revered as the granter of auspicious beginnings.',
    darshanTraditions:
      'Kakad Aarti (early morning), Dhoop Aarti, Shej Aarti, and grand Tuesday / Sankashti Chaturthi & Angaraki Chaturthi celebrations.',
    dressCode: 'Modest traditional or neat casual attire.',
    bestSeason: 'Year-round (especially Ganesh Chaturthi & Angaraki Tuesdays)',
    prasadam: 'Ukadiche Modak, Boondi Laddu & Durva Grass',
    railGuide: {
      nearestJunction: 'Dadar Railway Station (Western & Central Lines) / Mumbai CSMT / LTT',
      stationCode: 'DR / DDR / CSMT / LTT',
      majorTrainCorridors:
        'Connected to every corner of India via Mumbai’s major rail terminals (Rajdhani, Deccan Queen, Konark, Udyan, Geetanjali, Punjab Mail).',
      stationTransferTip: 'Short taxi ride or pleasant walk from Dadar West / Prabhadevi station (also served by Mumbai Metro Line 3 Siddhivinayak station).',
    },
    busAndRoadGuide: {
      rtcServices: 'BEST city buses and MSRTC intercity coaches from Pune, Nashik, and Ashtavinayak towns.',
      highwayRoute: 'Mumbai–Pune Expressway, Western Express Highway, and Bandra–Worli Sea Link.',
      localTransit: 'Mumbai Metro Line 3, local suburban trains, BEST buses, and black-and-yellow taxis.',
    },
    airGuide: {
      nearestAirport: 'Chhatrapati Shivaji Maharaj International Airport, Mumbai (BOM)',
      airportTransfer: 'Taxis via Western Express Highway & Sea Link or Metro transfer.',
    },
    stayAndYatraTips:
      'Visit early morning on weekdays for calm darshan; devotees may also continue to the sacred Ashtavinayak 8-temple circuit across Maharashtra.',
    nearbyTirthas: ['Mahalaxmi Temple Mumbai', 'Mumbadevi Temple', 'Walkeshwar Banganga Tank', 'Ashtavinayak Circuit'],
  },
  {
    id: 'kukke-subrahmanya',
    name: 'Kukke Sri Subrahmanya Swamy Temple',
    sanskritName: 'कुक्के श्रीसुब्रह्मण्य स्वामी · Adi Subrahmanya Kshetra',
    deityCategory: 'Ganesha, Murugan & Ayyappa',
    presidingDeity: 'Lord Subrahmanya (Kartikeya) with Vasuki & Adishesha',
    circuit: 'Dosha Nivarana Kshetras',
    region: 'South',
    state: 'Karnataka',
    searchQuery: 'Kukke Shri Subrahmanya Swamy Temple Subramanya Karnataka',
    recommendedSound: 'om',
    doshaNivaranaNote: 'India’s premier Western Ghats Kshetra for Sarpa Samskara, Ashlesha Bali, Naga Prathishta & Kuja Dosha.',
    sacredSignificance:
      'Cradled in the misty Western Ghats along the Kumaradhara River beneath Kumara Parvata, Kukke is revered as the foremost shrine where Lord Subrahmanya protects Vasuki and grants freedom from all Sarpa and Graha doshas.',
    darshanTraditions:
      'Kumaradhara Snanam, Ashlesha Bali, Sarpa Samskara, Panchamrita Abhishekam, and Champa Shashti festival.',
    dressCode: 'Traditional attire; men remove shirts/vests before entering the inner prakaram as per coastal Karnataka custom.',
    bestSeason: 'September to March (Subrahmanya Shashti in Nov–Dec)',
    prasadam: 'Free temple Annaprasadam, Panchakajjaya & Vibhuti',
    railGuide: {
      nearestJunction: 'Subrahmanya Road Railway Station (Nettana)',
      stationCode: 'SBHR',
      majorTrainCorridors:
        'Bengaluru–Mangaluru / Karwar Express & Vistadome Day Train (scenic Sakleshpur Ghat route) and Kannur Express.',
      stationTransferTip: 'Frequent KSRTC shuttle buses and jeeps connect Subrahmanya Road station to the temple town.',
    },
    busAndRoadGuide: {
      rtcServices: 'Direct KSRTC Airavat Volvo & Rajahamsa buses from Bengaluru, Mysuru, Mangaluru, Udupi, and Dharmasthala.',
      highwayRoute: 'NH-75 via Hassan–Sakleshpur–Gundya into lush Shiradi Ghat forest roads.',
      localTransit: 'Local autos connect Adi Subrahmanya, Kumaradhara bathing ghat, and Biladwara cave.',
    },
    airGuide: {
      nearestAirport: 'Mangaluru International Airport (IXE)',
      airportTransfer: 'Taxis and KSRTC buses connect Mangaluru smoothly through Dakshina Kannada hills.',
    },
    stayAndYatraTips:
      'First visit Adi Subrahmanya and Biladwara after bathing at Kumaradhara; pair with nearby Sri Manjunatha Temple at Dharmasthala.',
    nearbyTirthas: ['Adi Subrahmanya & Biladwara', 'Dharmasthala Manjunatha Temple', 'Udupi Sri Krishna Matha', 'Kollur Mookambika'],
  },
  {
    id: 'ahobilam-narasimha',
    name: 'Ahobilam Nava Narasimha Kshetra',
    sanskritName: 'अहोबिलम् नव नरसिंह क्षेत्र · Divya Desam',
    deityCategory: 'Hanuman & Narasimha',
    presidingDeity: 'Lord Sri Lakshmi Narasimha Swamy (9 Sacred Forms)',
    circuit: 'Divya Desam & Vaishnava',
    region: 'South',
    state: 'Andhra Pradesh',
    searchQuery: 'Sri Lakshmi Narasimha Swamy Temple Ahobilam Andhra Pradesh',
    recommendedSound: 'om-narasimhaya',
    sacredSignificance:
      'Set amidst the sacred Nallamala Hills, Ahobilam is the singular Divya Desam where all nine forms of Lord Narasimha (Nava Narasimha—including Jwala, Ahobila, Malola, Pavana, and Ugra Stambham) manifest.',
    darshanTraditions:
      'Swati Nakshatra Maha Sudarshana & Narasimha Homam, Lower & Upper Ahobilam darshan, and Ugra Stambham trek.',
    dressCode: 'Traditional attire for temple sanctums; comfortable footwear for trekking between Upper Ahobilam hill shrines.',
    bestSeason: 'October to February (cool forest weather & Brahmotsavam in Feb–Mar)',
    prasadam: 'Puliyogare, Chakrapongali & Panakam',
    railGuide: {
      nearestJunction: 'Nandyal Junction / Cuddapah (Kadapa)',
      stationCode: 'NDL / HX',
      majorTrainCorridors:
        'Trains from Hyderabad (Kacheguda–Guntur/Nandyal), Vijayawada (Amaravati/Prashanti), Bengaluru, and Chennai (via Kadapa).',
      stationTransferTip: 'APSRTC buses and local taxis run from Nandyal and Allagadda directly to Lower Ahobilam.',
    },
    busAndRoadGuide: {
      rtcServices: 'APSRTC buses via Allagadda, Nandyal, and Kurnool; overnight coaches from Hyderabad and Tirupati.',
      highwayRoute: 'NH-40 (Kurnool–Kadapa highway) with turnoff at Allagadda to Ahobilam.',
      localTransit: 'Local 4x4 jeeps and forest guides assist devotees covering all Nava Narasimha shrines including Pavana Narasimha.',
    },
    airGuide: {
      nearestAirport: 'Kurnool Airport (KJB) / Kadapa (CDP) / Hyderabad (HYD)',
      airportTransfer: 'Road transfer via Allagadda along NH-40.',
    },
    stayAndYatraTips:
      'Plan 2 full days to peacefully cover both Lower and Upper Ahobilam shrines; carry drinking water and start forest hill trails early in the morning.',
    nearbyTirthas: ['Ugra Stambham', 'Mahanandi Shiva Temple', 'Yaganti Uma Maheswara', 'Srisailam Mallikarjuna Jyotirlinga'],
  },
  {
    id: 'anjanadri-hampi',
    name: 'Sri Anjanadri Hill (Kishkindha), Hampi',
    sanskritName: 'श्री अञ्जनाद्रि पर्वत · Birthplace of Lord Hanuman',
    deityCategory: 'Hanuman & Narasimha',
    presidingDeity: 'Lord Sri Anjaneya Swamy (Hanuman)',
    circuit: 'Navagraha & Sacred Circuits',
    region: 'South',
    state: 'Karnataka',
    searchQuery: 'Anjanadri Betta Hanuman Temple Hampi Karnataka',
    recommendedSound: 'sri-anjaneyam',
    sacredSignificance:
      'Rising dramatically over the sacred Tungabhadra river valley of ancient Kishkindha, Anjanadri Betta is revered in the Ramayana as the birthplace of Sri Hanuman—reached by climbing 575 serene stone steps.',
    darshanTraditions:
      'Sunrise Hanuman Chalisa & Sundarakanda parayanam, Sindoor Archana, and Hanuman Jayanti celebrations.',
    dressCode: 'Modest breathable clothing and supportive walking shoes for the 575-step hill ascent.',
    bestSeason: 'October to February (Hanuman Jayanti & cool mornings)',
    prasadam: 'Jaggery-gram, Banana & Tulasi Prasad',
    railGuide: {
      nearestJunction: 'Hosapete Junction (Hospet)',
      stationCode: 'HPT',
      majorTrainCorridors:
        'Hampi Express (Bengaluru), Golgumbaz & Haripriya Express (Tirupati/Vijayawada), Amaravati Express (Howrah/Goa), and Hyderabad–Hubballi trains.',
      stationTransferTip: 'Autos and taxis connect Hosapete Junction to Virupaksha Temple (Hampi) and Anjanadri Hill across the Tungabhadra.',
    },
    busAndRoadGuide: {
      rtcServices: 'KSRTC & APSRTC buses from Bengaluru, Hyderabad, Hubballi, and Goa to Hosapete and Gangavathi.',
      highwayRoute: 'NH-50 and NH-67 highway network through Koppal and Ballari.',
      localTransit: 'Local autos and bikes connect Anjanadri, Pampa Sarovar, Shabari Cave, and Hampi Virupaksha Temple.',
    },
    airGuide: {
      nearestAirport: 'Jindal Vijayanagar Airport (VDY) / Hubballi Airport (HBX)',
      airportTransfer: 'Taxis connect Jindal Vidyanagar and Hubballi smoothly to Hampi/Anegundi.',
    },
    stayAndYatraTips:
      'Begin the 575-step climb around dawn for golden sunrise over Kishkindha; visit Virupaksha Temple, Pampa Sarovar, and Rishyamukha Hill nearby.',
    nearbyTirthas: ['Hampi Sri Virupaksha Temple', 'Pampa Sarovar', 'Vijaya Vittala Temple', 'Mantralayam Sri Raghavendra Mutt'],
  },
  {
    id: 'padmanabhaswamy',
    name: 'Sree Padmanabhaswamy Temple, Thiruvananthapuram',
    sanskritName: 'श्री पद्मनाभस्वामी मन्दिर · Ananthapuri Divya Desam',
    deityCategory: 'Vishnu & Venkateswara',
    presidingDeity: 'Lord Vishnu in Anantha Shayanam reclining upon Adishesha',
    circuit: 'Divya Desam & Vaishnava',
    region: 'South',
    state: 'Kerala',
    searchQuery: 'Sree Padmanabhaswamy Temple Thiruvananthapuram Kerala',
    recommendedSound: 'om-namo-narayanaya',
    sacredSignificance:
      'One of the 108 Divya Desams where devotees behold the magnificent 18-foot reclining Lord Padmanabha through three sacred doorways (head, navel-lotus Brahma, and sacred feet), famed for timeless Kerala-Dravidian stone architecture.',
    darshanTraditions:
      'Nirmalya Darshan, Usha Puja, Deeparadhana, and bi-annual Alpashy & Painkuni Arattu processions.',
    dressCode:
      'Strict traditional Kerala dress code: men must wear mundu/dhoti without shirt (angavastram permitted); women must wear saree, mundum neriyathum, or long skirt and blouse (dhoti wraps available outside East Gate).',
    bestSeason: 'October to March',
    prasadam: 'Palpayasam, Unniyappam & Tulasi',
    railGuide: {
      nearestJunction: 'Thiruvananthapuram Central',
      stationCode: 'TVC',
      majorTrainCorridors:
        'Vande Bharat, Kerala Express (New Delhi), Trivandrum Mail (Chennai), Netravati Express (Mumbai), Sabari Express (Hyderabad), and Island Express (Bengaluru).',
      stationTransferTip: 'East Fort temple entrance is a 5-minute auto ride or short walk from Thiruvananthapuram Central.',
    },
    busAndRoadGuide: {
      rtcServices: 'KSRTC Central Bus Terminal (Thampanoor) connects all Kerala districts, Kanyakumari, Madurai, and Bengaluru.',
      highwayRoute: 'NH-66 coastal highway running straight through Thiruvananthapuram towards Kanyakumari.',
      localTransit: 'KSRTC city electric buses and autos serve East Fort continuously.',
    },
    airGuide: {
      nearestAirport: 'Thiruvananthapuram International Airport (TRV)',
      airportTransfer: 'Very close to East Fort via airport prepaid taxi.',
    },
    stayAndYatraTips:
      'Deposit phones, watches, and bags at East Fort cloakrooms before entering; combine with Attukal Bhagavathy Temple and Kanyakumari Devi Temple.',
    nearbyTirthas: ['Attukal Bhagavathy Temple', 'Pazhavangadi Maha Ganapathy', 'Kanyakumari Bhagavathy Amman', 'Suchindram Thanumalayan Temple'],
  },
  {
    id: 'vaitheeswaran-koil',
    name: 'Vaitheeswaran Koil (Navagraha Angaraka / Mars Sthalam)',
    sanskritName: 'वैद्यनाथ स्वामी मन्दिर · Kuja Dosha & Healing Kshetra',
    deityCategory: 'Navagraha & Pitru',
    presidingDeity: 'Lord Vaidyanatha Swamy, Goddess Thaiyalnayaki & Lord Angaraka (Mars)',
    circuit: 'Dosha Nivarana Kshetras',
    region: 'South',
    state: 'Tamil Nadu',
    searchQuery: 'Vaitheeswaran Koil Temple Mayiladuthurai Tamil Nadu',
    recommendedSound: 'om',
    doshaNivaranaNote: 'Premier Tamil Nadu Navagraha Sthalam for Kuja / Manglik (Chevvai) Dosha & health restoration.',
    sacredSignificance:
      'Revered as the divine healer’s sanctuary where Lord Shiva cured Lord Angaraka (Mars) and where sacred Siddhamirtham Tank and Thiruchandu Urundai ash prasadam bless devotees with vitality and Kuja Dosha relief.',
    darshanTraditions:
      'Tuesday Angaraka Archana, Siddhamirtham Tank jaggery-pepper offering, and Selva Muthukumara Swamy abhishekam.',
    dressCode: 'Traditional South Indian attire (veshti/shirt, saree/salwar).',
    bestSeason: 'October to March (and Tuesdays / Thai Poosam / Skanda Shashti)',
    prasadam: 'Thiruchandu Urundai (sacred medicinal vibhuti pill) & Vibhuti',
    railGuide: {
      nearestJunction: 'Vaitheeswaran Koil / Mayiladuthurai Junction',
      stationCode: 'VDL / MV',
      majorTrainCorridors:
        'Cholan Express, Mannai Express, Uzhavan Express, and Mysore–Mayiladuthurai Express connect Chennai, Trichy, Bengaluru, and Mysuru.',
      stationTransferTip: 'Autos reach the temple in minutes from Vaitheeswaran Koil station; frequent town buses run from Mayiladuthurai and Sirkazhi.',
    },
    busAndRoadGuide: {
      rtcServices: 'Frequent TNSTC buses along the Chidambaram–Mayiladuthurai–Kumbakonam temple highway.',
      highwayRoute: 'NH-32 / East Coast corridor via Chidambaram and Sirkazhi.',
      localTransit: 'Taxis and temple circuit cabs cover all 9 Navagraha temples over 2–3 days.',
    },
    airGuide: {
      nearestAirport: 'Tiruchirappalli International Airport (TRZ) / Puducherry (PNY)',
      airportTransfer: 'Highway cabs connect Trichy Airport through Thanjavur and Kumbakonam.',
    },
    stayAndYatraTips:
      'Base yourself in Mayiladuthurai or Kumbakonam to seamlessly cover Vaitheeswaran Koil along with Thirunallar, Thirunageswaram, and Suryanar Koil.',
    nearbyTirthas: ['Chidambaram Nataraja Temple', 'Thiruvenkadu Budhan Sthalam', 'Keezhaperumpallam Ketu Sthalam', 'Sirkazhi Sattanathar Temple'],
  },
  {
    id: 'thirunallar',
    name: 'Sri Dharbaranyeswarar Temple (Thirunallar Shani Sthalam)',
    sanskritName: 'तिरुनाल्लारु श्री शनैश्चर · Navagraha Shani Kshetra',
    deityCategory: 'Navagraha & Pitru',
    presidingDeity: 'Lord Dharbaranyeswarar (Shiva) & Lord Saneeswara Bhagavan (Saturn)',
    circuit: 'Dosha Nivarana Kshetras',
    region: 'South',
    state: 'Puducherry / Tamil Nadu',
    searchQuery: 'Sri Saneeswaran Bhagavan Temple Thirunallar Karaikal',
    recommendedSound: 'sri-anjaneyam',
    doshaNivaranaNote: 'India’s most famous Navagraha Shani Sthalam for Sade Sati, Ashtama Shani & Dhaiya Nivarana.',
    sacredSignificance:
      'Located in Karaikal, Thirunallar is where King Nala was freed from seven-and-a-half years of Shani afflictions after bathing in Nala Theertham and worshipping Lord Dharbaranyeswarar and Lord Saneeswara.',
    darshanTraditions:
      'Nala Theertham sacred dip, Saturday Ellu Deepam (sesame lamp), Shani Trayodashi, and grand Shani Peyarchi transit festival.',
    dressCode: 'Traditional attire; bring a fresh set of clothes if taking the Nala Theertham bath.',
    bestSeason: 'October to March (and auspicious Saturdays / Shani Peyarchi)',
    prasadam: 'Ellu Sadam (sesame rice), Vibhuti & sacred sesame oil',
    railGuide: {
      nearestJunction: 'Karaikal / Nagapattinam / Mayiladuthurai Junction',
      stationCode: 'KIK / NGT / MV',
      majorTrainCorridors:
        'Kamban Express (Chennai–Karaikal), Ernakulam–Karaikal Tea Garden Express, and trains via Mayiladuthurai/Tiruvarur.',
      stationTransferTip: 'Short auto or town bus ride from Karaikal station straight to Thirunallar.',
    },
    busAndRoadGuide: {
      rtcServices: 'PRTC & TNSTC buses from Puducherry, Kumbakonam, Thanjavur, Trichy, and Chennai.',
      highwayRoute: 'East Coast Road (ECR / NH-32) via Chidambaram and Karaikal.',
      localTransit: 'Local autos and Navagraha tour cabs link Thirunallar with Kumbakonam and Nagapattinam.',
    },
    airGuide: {
      nearestAirport: 'Tiruchirappalli International Airport (TRZ) / Puducherry (PNY)',
      airportTransfer: 'Road transfer via Thanjavur–Kumbakonam or ECR coastal highway.',
    },
    stayAndYatraTips:
      'Follow the traditional order: bathe at Nala Theertham, worship Lord Ganesha and Lord Dharbaranyeswarar first, then take darshan of Lord Saneeswara.',
    nearbyTirthas: ['Nala Theertham Tank', 'Tiruvarur Thyagaraja Temple', 'Velankanni & Nagore', 'Kumbakonam Navagraha Circuit'],
  },
  {
    id: 'navagraha-kumbakonam',
    name: 'Kumbakonam Navagraha Temples Circuit (Suryanar, Thirunageswaram, Alangudi)',
    sanskritName: 'कुम्भकोणम् नवग्रह क्षेत्राणि · Cauvery Delta Temple Trail',
    deityCategory: 'Navagraha & Pitru',
    presidingDeity: 'All Nine Grahas (Surya, Chandra, Angaraka, Budha, Guru, Shukra, Shani, Rahu, Ketu)',
    circuit: 'Navagraha & Sacred Circuits',
    region: 'South',
    state: 'Tamil Nadu',
    searchQuery: 'Suryanar Kovil Navagraha Temple Kumbakonam Tamil Nadu',
    recommendedSound: 'gayatri-mantra',
    doshaNivaranaNote: 'Complete 9-temple Navagraha circuit including Thirunageswaram (Rahu), Alangudi (Guru), Suryanar (Sun) & Thirumanancheri (Vivaha).',
    sacredSignificance:
      'Anchored around temple-rich Kumbakonam in the lush Cauvery delta, this sacred circuit brings together all nine ancient Chola-era Navagraha temples plus Vivaha Dosha shrine Thirumanancheri within comfortable driving loops.',
    darshanTraditions:
      'Suryanar Koil morning archana, Thirunageswaram Rahu Kalam milk abhishekam, Alangudi 24-pradakshina Guru archana, and Thingalur Chandra worship.',
    dressCode: 'Traditional South Indian attire across all shrines.',
    bestSeason: 'October to March (and planetary transit Peyarchi festivals)',
    prasadam: 'Vibhuti, Kumkum, and specific Navadhanya prasadam at each shrine',
    railGuide: {
      nearestJunction: 'Kumbakonam Railway Station',
      stationCode: 'KMU',
      majorTrainCorridors:
        'Cholan Express, Rockfort/Uzhavan Express, Jan Shatabdi, Rameshwaram–Bhubaneswar, and Mysuru–Mayiladuthurai Express.',
      stationTransferTip: 'Kumbakonam serves as the central hub; pre-book a 2-day local temple taxi to cover all 9 shrines comfortably between morning & evening opening windows.',
    },
    busAndRoadGuide: {
      rtcServices: 'TNSTC operates dedicated Navagraha day-circuit buses and frequent links from Chennai, Trichy, and Thanjavur.',
      highwayRoute: 'NH-36 connecting Vikravandi, Panruti, Kumbakonam, and Thanjavur.',
      localTransit: 'Local taxis and town buses connect Suryanar Koil, Kanjanur, Thirunageswaram, Alangudi, and Thingalur.',
    },
    airGuide: {
      nearestAirport: 'Tiruchirappalli International Airport (TRZ)',
      airportTransfer: 'Direct highway cab from Trichy via Thanjavur Big Temple into Kumbakonam.',
    },
    stayAndYatraTips:
      'Note that most Cauvery delta temples close midday (roughly 12:30 PM – 4:00 PM), so plan a split morning + evening loop with lunch in Kumbakonam.',
    nearbyTirthas: ['Suryanar Koil & Kanjanur (Shukra)', 'Thirunageswaram (Rahu)', 'Alangudi (Guru) & Thingalur (Chandra)', 'Thirumanancheri & Thanjavur Brihadeeswarar'],
  },
  {
    id: 'gaya-vishnupad',
    name: 'Sri Vishnupad Temple & Phalgu River (Gaya)',
    sanskritName: 'श्री विष्णुपद मन्दिर गया · Moksha & Pitru Tirtha',
    deityCategory: 'Navagraha & Pitru',
    presidingDeity: 'Lord Vishnu (Sacred 40 cm Footprint in Dharmashila)',
    circuit: 'Dosha Nivarana Kshetras',
    region: 'East',
    state: 'Bihar',
    searchQuery: 'Vishnupad Temple Gaya Bihar',
    recommendedSound: 'om-namo-narayanaya',
    doshaNivaranaNote: 'India’s supreme Pitru Dosha Nivarana & Pinda Daan Moksha Kshetra.',
    sacredSignificance:
      'Built on the banks of the sacred Phalgu River where Lord Vishnu placed His foot upon Gayasura, Vishnupad Mandir is revered in the Garuda and Vayu Puranas as the ultimate tirtha for ancestral liberation (Pitru Shraddha).',
    darshanTraditions:
      'Phalgu River Tarpanam, Vishnupad Pinda Daan, Akshayavat ancestral offering, and Vishnu Sahasranama Archana.',
    dressCode: 'Traditional white dhoti/kurta or saree/salwar for Shraddha & Vishnupad darshan.',
    bestSeason: 'September–October (Pitru Paksha Mela) and October to March',
    prasadam: 'Gaya Tilkut, Tulasi & Anarsa',
    railGuide: {
      nearestJunction: 'Gaya Junction (major Grand Chord hub)',
      stationCode: 'GAYA',
      majorTrainCorridors:
        'Howrah & Sealdah Rajdhani, Mahabodhi Express (New Delhi), Purushottam Express, Vande Bharat, and Mumbai–Howrah Mail.',
      stationTransferTip: 'E-rickshaws and autos reach Vishnupad Temple and Phalgu River Ghats quickly from Gaya Junction.',
    },
    busAndRoadGuide: {
      rtcServices: 'BSRTC buses from Patna, Varanasi, Ranchi, and Bodh Gaya.',
      highwayRoute: 'NH-19 (Grand Trunk Road) and NH-22 connect Gaya with Patna, Varanasi, and Jharkhand.',
      localTransit: 'Local autos and cabs easily cover Vishnupad, Mangla Gauri Shakti Peetha, Pretshila, and Bodh Gaya.',
    },
    airGuide: {
      nearestAirport: 'Gaya International Airport (GAY) / Patna Airport (PAT)',
      airportTransfer: 'Direct airport taxis reach Vishnupad Temple area comfortably.',
    },
    stayAndYatraTips:
      'Visit Maa Mangla Gauri (Shakti Peetha) atop the adjoining hillock alongside Vishnupad; verify Gaya Purohit schedules in advance during Pitru Paksha.',
    nearbyTirthas: ['Maa Mangla Gauri Shakti Peetha', 'Akshayavat & Phalgu Ghat', 'Pretshila Hill', 'Bodh Gaya Mahabodhi Temple'],
  },
  {
    id: 'shani-shingnapur',
    name: 'Sri Shani Shingnapur Swayambhu Temple',
    sanskritName: 'श्री शनि शिङ्गणापुर · Swayambhu Shani Kshetra',
    deityCategory: 'Navagraha & Pitru',
    presidingDeity: 'Lord Shani Dev (Open-Air Swayambhu Black Shila)',
    circuit: 'Dosha Nivarana Kshetras',
    region: 'West',
    state: 'Maharashtra',
    searchQuery: 'Shree Shani Shingnapur Temple Ahmednagar Maharashtra',
    recommendedSound: 'sri-anjaneyam',
    doshaNivaranaNote: 'Famous open-air Swayambhu Shani Dev Kshetra for Sade Sati & Shani Tailabhishekam.',
    sacredSignificance:
      'In Ahmednagar district of Maharashtra stands the iconic open-air black stone Swayambhu Shila of Lord Shani—famed across India for the village’s devotion and faith in Lord Shani’s unwavering protection.',
    darshanTraditions:
      'Sesame Oil (Til Tel) Abhishekam, Saturday Aarti, Shani Amavasya & Shani Jayanti Mahotsav.',
    dressCode: 'Modest devotional attire.',
    bestSeason: 'October to March (Saturdays & Shani Amavasya)',
    prasadam: 'Sesame-jaggery Tilgul & Prasad',
    railGuide: {
      nearestJunction: 'Ahmednagar / Belapur / Sainagar Shirdi',
      stationCode: 'ANG / BAP / SNSI',
      majorTrainCorridors:
        'Shirdi Vande Bharat, Sainagar Shirdi Express (Mumbai/Chennai/Secunderabad/Howrah), Karnataka Express, and Maharashtra Express.',
      stationTransferTip: 'MSRTC buses and taxis connect Shirdi, Ahmednagar, and Belapur straight to Shani Shingnapur.',
    },
    busAndRoadGuide: {
      rtcServices: 'Frequent MSRTC buses from Shirdi, Pune, Nashik, Chhatrapati Sambhajinagar, and Ahmednagar.',
      highwayRoute: 'Connected via Pune–Sambhajinagar highway (NH-753F) and Samruddhi Mahamarg.',
      localTransit: 'Local temple shuttles and autos connect parking plaza and the main open-air sanctum.',
    },
    airGuide: {
      nearestAirport: 'Shirdi Airport (SAG) / Chhatrapati Sambhajinagar (IXU)',
      airportTransfer: 'Taxis connect Shirdi Airport smoothly for a combined Shirdi + Shani Shingnapur pilgrimage.',
    },
    stayAndYatraTips:
      'Easily combined in a single devotional day-trip with Shirdi Sri Sai Baba Samadhi Mandir and Grishneshwar Jyotirlinga.',
    nearbyTirthas: ['Shirdi Sai Baba Samadhi Mandir', 'Grishneshwar Jyotirlinga', 'Trimbakeshwar Jyotirlinga', 'Devgad Dattatreya Temple'],
  },
  {
    id: 'mannarasala',
    name: 'Mannarasala Sree Nagaraja Temple',
    sanskritName: 'मन्नारशाला श्री नागराज · Sacred Serpent Grove Kshetra',
    deityCategory: 'Navagraha & Pitru',
    presidingDeity: 'Lord Nagaraja (Ananta & Vasuki) & Sarpayakshi',
    circuit: 'Dosha Nivarana Kshetras',
    region: 'South',
    state: 'Kerala',
    searchQuery: 'Mannarasala Sree Nagaraja Temple Haripad Alappuzha Kerala',
    recommendedSound: 'om',
    doshaNivaranaNote: 'Revered Kerala Kshetra for Sarpa / Naga Dosha, Noorum Palum & Uruli Kamazhthal blessings.',
    sacredSignificance:
      'Sheltered within an ancient sacred forest grove (Kavu) adorned with thousands of Naga stone images near Haripad, Mannarasala is uniquely led by a revered priestess (Mannarasala Amma) and celebrated for progeny and Sarpa Dosha blessings.',
    darshanTraditions:
      'Noorum Palum offering, Uruli Kamazhthal vow, and Ayilyam (Ashlesha) Nakshatra Sarpabali.',
    dressCode: 'Traditional Kerala attire (mundu/shirt or saree/salwar) with quiet reverence inside the sacred grove.',
    bestSeason: 'September to March (especially Thulam Ayilyam festival in Oct–Nov)',
    prasadam: 'Turmeric Paste (Manjal Prasad) & Palpayasam',
    railGuide: {
      nearestJunction: 'Haripad Railway Station / Kayamkulam Junction',
      stationCode: 'HAD / KYJ',
      majorTrainCorridors:
        'Vande Bharat, Jan Shatabdi, Parasuram Express, Netravati Express, and Malabar Express along the Ernakulam–Alappuzha–Trivandrum coastal rail line.',
      stationTransferTip: 'Short 10-minute auto ride from Haripad station directly into the Mannarasala grove.',
    },
    busAndRoadGuide: {
      rtcServices: 'Frequent KSRTC buses along NH-66 between Kochi, Alappuzha, Haripad, and Thiruvananthapuram.',
      highwayRoute: 'NH-66 coastal highway with direct turnoff at Haripad.',
      localTransit: 'Local autos connect Haripad bus stand, Subrahmanya Swamy Temple, and Mannarasala.',
    },
    airGuide: {
      nearestAirport: 'Cochin International Airport (COK) / Thiruvananthapuram (TRV)',
      airportTransfer: 'Road cabs or scenic coastal train to Haripad.',
    },
    stayAndYatraTips:
      'Visit Haripad Sree Subrahmanya Swamy Temple (Dakshin Palani) just minutes away and Ambalappuzha Sri Krishna Temple famous for Palpayasam.',
    nearbyTirthas: ['Haripad Sree Subrahmanya Temple', 'Ambalappuzha Sri Krishna Temple', 'Chakkulathukavu Bhagavathy', 'Alappuzha Backwaters'],
  },
  {
    id: 'srisailam-mallikarjuna',
    name: 'Srisailam Sri Bhramaramba Mallikarjuna Swamy Temple',
    sanskritName: 'श्रीशैलम मल्लिकार्जुन ज्योतिर्लिङ्ग · Jyotirlinga & Maha Shakti Peetha',
    deityCategory: 'Shiva',
    presidingDeity: 'Lord Mallikarjuna Swamy (Jyotirlinga) & Goddess Bhramaramba Devi (Shakti Peetha)',
    circuit: '12 Jyotirlingas',
    region: 'South',
    state: 'Andhra Pradesh',
    searchQuery: 'Sri Bhramaramba Mallikarjuna Swamy Varla Devasthanam Srisailam Andhra Pradesh',
    recommendedSound: 'om',
    doshaNivaranaNote: 'Rare confluence of both a Jyotirlinga and an Ashtadasha Shakti Peetha—revered for Gandmool, Vastu & Sarpa Shanti.',
    sacredSignificance:
      'Nestled amidst the dense Nallamala forest overlooking the sacred Krishna River gorge, Srisailam is the only shrine in India celebrated simultaneously as one of the 12 Jyotirlingas and one of the 18 Maha Shakti Peethas.',
    darshanTraditions:
      'Suprabhatam, Rudrabhishekam, Sparsha Darshan (booked online on official Srisailam Devasthanam portal), Kumkumarchana at Bhramaramba Sannidhi, and Maha Shivaratri Brahmotsavam.',
    dressCode: 'Traditional Indian attire (dhoti/kurta or saree/salwar) mandatory for Sparsha Darshan and Garbhalaya Abhishekam.',
    bestSeason: 'October to March (Karthika Masam & Maha Shivaratri; forest ghat road closes at night)',
    prasadam: 'Srisailam Laddu, Puliyogare & free Nithya Annaprasadam',
    railGuide: {
      nearestJunction: 'Markapur Road / Nandyal / Kurnool City',
      stationCode: 'MRK / NDL / KRNT',
      majorTrainCorridors:
        'Prashanti Express, Amaravati Express, Guntur–Kacheguda Express, and Kondaveedu Express connect Hyderabad, Vijayawada, Bengaluru, and Visakhapatnam.',
      stationTransferTip: 'APSRTC hill buses run continuously from Markapur Road, Nandyal, and Hyderabad (MGBS/JBS) through the scenic Nallamala Tiger Reserve ghat road.',
    },
    busAndRoadGuide: {
      rtcServices: 'Frequent TSRTC & APSRTC Super Luxury/Express buses from Hyderabad, Vijayawada, Kurnool, and Guntur.',
      highwayRoute: 'NH-765 from Hyderabad via Kalwakurthy & Mannanur forest checkpost (note: forest gate is closed 9:00 PM – 6:00 AM).',
      localTransit: 'Local autos and Devasthanam shuttles connect temple, Patala Ganga Ropeway, Sakshi Ganapathi, and Sikharam.',
    },
    airGuide: {
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (HYD) / Kurnool (KJB)',
      airportTransfer: 'Direct highway cabs from Hyderabad Airport via Srisailam Highway (NH-765).',
    },
    stayAndYatraTips:
      'Stop at Sakshi Ganapathi Temple on the approach road so Lord Ganesha records your yatra; cross the forest checkpost before 8:30 PM.',
    nearbyTirthas: ['Patala Ganga (Krishna River Ropeway)', 'Sakshi Ganapathi Temple', 'Phaladhara Panchadhara', 'Srisailam Dam & Sikharam'],
  },
  {
    id: 'kanaka-durga-vijayawada',
    name: 'Sri Durga Malleswara Swamy (Kanaka Durga) Temple, Vijayawada',
    sanskritName: 'इन्द्रकीलाद्रि श्री कनकदुर्गा · Swayambhu Shakti Peetha',
    deityCategory: 'Devi & Shakti',
    presidingDeity: 'Goddess Kanaka Durga (Mahishasura Mardini) & Lord Malleswara Swamy',
    circuit: 'Shakti Peethas',
    region: 'South',
    state: 'Andhra Pradesh',
    searchQuery: 'Sri Durga Malleswara Swamy Varla Devasthanam Indrakeeladri Vijayawada Andhra Pradesh',
    recommendedSound: 'lakshmi-mantram',
    doshaNivaranaNote: 'Revered Swayambhu Shakti Peetha for Rahu–Ketu Kalam Kumkumarchana, Angarak & Vastu Shanti.',
    sacredSignificance:
      'Crowning Indrakeeladri Hill beside the broad Krishna River and Prakasam Barrage, Sri Kanaka Durga is a radiant Swayambhu manifestation of Goddess Mahishasura Mardini visited by millions during Dasara Navaratri and Bhavani Deeksha.',
    darshanTraditions:
      'Suprabhatam, Khadgamala Archana, Sri Chakra Navavarana Puja, Rahu Kalam Kumkumarchana, and grand Dasara Alankarams.',
    dressCode: 'Traditional Indian attire recommended for all archanas and hilltop darshan.',
    bestSeason: 'October to March (Dasara Navaratri in Sept–Oct & Bhavani Deeksha in Dec)',
    prasadam: 'Kanaka Durga Laddu, Puliyogare & free Nithya Annaprasadam',
    railGuide: {
      nearestJunction: 'Vijayawada Junction (major South Central Railway hub)',
      stationCode: 'BZA',
      majorTrainCorridors:
        'Vande Bharat, Tamil Nadu Express, Godavari Express, Satavahana, Pinakini, Coromandel, and Falaknuma Express connect Chennai, Hyderabad, Bengaluru, Delhi, and Howrah.',
      stationTransferTip: 'Just 10 minutes by auto or city bus from Vijayawada Junction straight to the Indrakeeladri foothills / Ghat Road.',
    },
    busAndRoadGuide: {
      rtcServices: 'Pandit Nehru Bus Station (PNBS), Vijayawada is one of Asia’s largest hubs with round-the-clock APSRTC & TSRTC buses.',
      highwayRoute: 'Junction of NH-16 (Kolkata–Chennai) and NH-65 (Hyderabad–Machilipatnam).',
      localTransit: 'Free Devasthanam hilltop buses shuttle continuously from Canal Road foothill toll to the temple plaza.',
    },
    airGuide: {
      nearestAirport: 'Vijayawada International Airport, Gannavaram (VGA)',
      airportTransfer: 'Prepaid taxis and APSRTC AC airport shuttles reach Indrakeeladri comfortably.',
    },
    stayAndYatraTips:
      'Take a holy dip at Durga Ghat on the Krishna River before climbing or riding the ghat shuttle; also visit Mangalagiri Panakala Narasimha nearby.',
    nearbyTirthas: ['Krishna River Durga Ghat & Prakasam Barrage', 'Mangalagiri Panakala Narasimha', 'Undavalli Rock-Cut Caves', 'Amaravati Amareswara Swamy'],
  },
  {
    id: 'yadadri-narasimha',
    name: 'Yadadri Sri Lakshmi Narasimha Swamy Temple (Yadagirigutta)',
    sanskritName: 'यादाद्रि श्री लक्ष्मीनरसिंह स्वामी · Pancha Narasimha Kshetra',
    deityCategory: 'Hanuman & Narasimha',
    presidingDeity: 'Lord Sri Lakshmi Narasimha Swamy (Jwalamukhi, Yogananda & Gandabherunda Forms)',
    circuit: 'Divya Desam & Vaishnava',
    region: 'South',
    state: 'Telangana',
    searchQuery: 'Sri Lakshmi Narasimha Swamy Devasthanam Yadagirigutta Yadadri Telangana',
    recommendedSound: 'om-narasimhaya',
    sacredSignificance:
      'Newly sculpted entirely in timeless Krishna Shila black granite atop Yadagiri hillock, this ancient Swayambhu cave sanctuary honors Lord Narasimha who appeared to Sage Yadarishi in five sacred forms.',
    darshanTraditions:
      'Suprabhatam, Nija Abhishekam, Sudarshana Narasimha Homam, Nitya Kalyanotsavam, and golden Dwajasthambham darshan.',
    dressCode: 'Traditional attire (dhoti/kurta or saree/salwar) required for Abhishekam and Kalyanotsavam.',
    bestSeason: 'October to March (and Annual Brahmotsavam in Phalguna month)',
    prasadam: 'Yadadri Laddu, Puliyogare & free Temple Annaprasadam',
    railGuide: {
      nearestJunction: 'Raigir (Yadadri) / Bhongir / Secunderabad Junction',
      stationCode: 'RAG / BG / SC',
      majorTrainCorridors:
        'Frequent MMTS/DEMU trains and intercity expresses (Golconda, Satavahana, Krishna, Intercity) run along the Secunderabad–Kazipet rail line.',
      stationTransferTip: 'Frequent autos and TSRTC shuttles connect Raigir railway station and Yadagirigutta foothills to the hill shrine.',
    },
    busAndRoadGuide: {
      rtcServices: 'TSRTC operates high-frequency Yadadri buses every 10–15 minutes from Hyderabad (MGBS, JBS, Uppal) and Warangal.',
      highwayRoute: 'Smooth 4-lane NH-163 (Hyderabad–Warangal Highway) via Ghatkesar and Bhongir.',
      localTransit: 'Free electric hilltop shuttle buses carry devotees from the foothill bus stand and parking bay straight to the temple prakaram.',
    },
    airGuide: {
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (HYD)',
      airportTransfer: 'Outer Ring Road (ORR) to Ghatkesar exit and NH-163 direct drive to Yadadri.',
    },
    stayAndYatraTips:
      'Visit Sri Anjaneya Swamy shrine and the Pushkarini (Vishnu Gundam) before darshan; stay until evening to admire the illuminated black-granite gopurams.',
    nearbyTirthas: ['Patha Gutta (Old Narasimha Temple)', 'Surendrapuri Mythological Museum', 'Bhongir Fort', 'Kolanupaka Jain & Someshwara Temple'],
  },
  {
    id: 'simhachalam-narasimha',
    name: 'Simhachalam Sri Varaha Lakshmi Narasimha Temple',
    sanskritName: 'सिंहाचलम् श्री वराह लक्ष्मीनरसिंह · Chandana Yatra Kshetra',
    deityCategory: 'Hanuman & Narasimha',
    presidingDeity: 'Lord Sri Varaha Lakshmi Narasimha Swamy (covered in sacred sandalwood paste)',
    circuit: 'Divya Desam & Vaishnava',
    region: 'South',
    state: 'Andhra Pradesh',
    searchQuery: 'Sri Varaha Lakshmi Narasimha Swamy Vari Devasthanam Simhachalam Visakhapatnam',
    recommendedSound: 'om-narasimhaya',
    sacredSignificance:
      'Perched on wooded Simhagiri hill near Visakhapatnam, this masterpiece of Kalinga-Chola stone architecture enshrines Lord Narasimha in Tribhanga posture—covered year-round in cooling sandalwood paste, revealing His Nijaroopa only once a year on Akshaya Tritiya (Chandanotsavam).',
    darshanTraditions:
      'Suprabhatam, Kappasthambham embrace (revered for progeny & wish fulfillment), Nitya Kalyanam, and annual Chandanotsavam.',
    dressCode: 'Traditional Indian attire recommended.',
    bestSeason: 'October to March (and Akshaya Tritiya Chandanotsavam in April–May)',
    prasadam: 'Simhachalam Laddu, Puliyogare & free Annaprasadam',
    railGuide: {
      nearestJunction: 'Simhachalam / Visakhapatnam Junction',
      stationCode: 'SCM / VSKP',
      majorTrainCorridors:
        'Vande Bharat, Godavari Express, Coromandel Express, Falaknuma Express, Konark Express, and AP Express connect Visakhapatnam nationwide.',
      stationTransferTip: 'Short drive from Simhachalam or Visakhapatnam Junction to Simhachalam foothill bus stand, then APSRTC ghat shuttle uphill.',
    },
    busAndRoadGuide: {
      rtcServices: 'Frequent APSRTC city buses (Routes 6, 6A, 28, 300) run from Visakhapatnam RTC Complex and Railway Station to Simhachalam.',
      highwayRoute: 'Connected via NH-16 and NAD Junction–Gopalapatnam corridor.',
      localTransit: 'APSRTC hill buses ascend the winding ghat road every 5–10 minutes; devotees may also climb the traditional 1,000-step stone footpath.',
    },
    airGuide: {
      nearestAirport: 'Visakhapatnam International Airport (VTZ)',
      airportTransfer: 'Very convenient 25-minute taxi ride from Visakhapatnam Airport straight to Simhachalam foothills.',
    },
    stayAndYatraTips:
      'Embrace the sacred Kappasthambham pillar inside the mandapam during darshan; visit Gangadhara natural spring at the foothills.',
    nearbyTirthas: ['Gangadhara Waterfall Spring', 'Kailasagiri Shiva-Parvati Hill', 'Annavaram Sri Satyanarayana Swamy', 'RK Beach & Kali Temple'],
  },
  {
    id: 'srirangam-ranganathaswamy',
    name: 'Sri Ranganathaswamy Temple, Srirangam (Tiruchirappalli)',
    sanskritName: 'श्रीरङ्गम् · Bhuloka Vaikuntham & First of 108 Divya Desams',
    deityCategory: 'Vishnu & Venkateswara',
    presidingDeity: 'Lord Sri Ranganatha (Reclining upon Adishesha) & Goddess Ranganayaki Thayar',
    circuit: 'Divya Desam & Vaishnava',
    region: 'South',
    state: 'Tamil Nadu',
    searchQuery: 'Sri Ranganathaswamy Temple Srirangam Tiruchirappalli Tamil Nadu',
    recommendedSound: 'om-namo-narayanaya',
    doshaNivaranaNote: 'Premier Divya Desam for Kalathra/Vivaha harmony, Santana blessings & Chakrathazhwar Sudarshana protection.',
    sacredSignificance:
      'Set on a sacred river island framed by the Cauvery and Kollidam rivers, Srirangam is the largest functioning Hindu temple complex in the world—spanning 7 concentric prakarams and 21 towering gopurams including the majestic Rajagopuram.',
    darshanTraditions:
      'Vishwaroopa Darshan, Ranganayaki Thayar Friday Archana, Chakrathazhwar worship, and the iconic Vaikuntha Ekadashi Paramapada Vasal opening.',
    dressCode: 'Traditional South Indian attire (veshti/shirt or saree/salwar) respectfully observed.',
    bestSeason: 'October to March (Vaikuntha Ekadashi in Dec–Jan & Panguni Uthiram)',
    prasadam: 'Srirangam Puliyogare, Chakkarai Pongal, Dosa & free Annadanam',
    railGuide: {
      nearestJunction: 'Srirangam / Tiruchirappalli Junction',
      stationCode: 'SRGM / TPJ',
      majorTrainCorridors:
        'Rockfort Express, Pallavan Express, Vaigai Express, Cholan Express, Vande Bharat, and Kanyakumari–Howrah / Bengaluru expresses.',
      stationTransferTip: 'Srirangam station is just 1 km from the Rajagopuram; frequent TNSTC town buses (Route 1) run from Trichy Junction & Chatram Stand.',
    },
    busAndRoadGuide: {
      rtcServices: 'Frequent SETC & TNSTC buses connect Trichy Central/Chatram Stand with Chennai, Madurai, Coimbatore, Bengaluru, and Kumbakonam.',
      highwayRoute: 'Connected via NH-38 (Chennai–Trichy–Madurai) and NH-81.',
      localTransit: 'Battery-operated e-carts and autos circulate through the outer temple streets and to nearby Jambukeswarar Temple.',
    },
    airGuide: {
      nearestAirport: 'Tiruchirappalli International Airport (TRZ)',
      airportTransfer: 'Direct airport taxis reach Srirangam Rajagopuram in about 30 minutes.',
    },
    stayAndYatraTips:
      'Allow half a day to explore the 7 prakarams, Garuda Mandapam, and Sri Ramanujacharya shrine; visit Jambukeswarar (Pancha Bhoota Water Lingam) 2 km away.',
    nearbyTirthas: ['Thiruvanaikaval Jambukeswarar (Appu Lingam)', 'Rockfort Ucchi Pillayar Temple', 'Samayapuram Mariamman Temple', 'Amma Mandapam Cauvery Ghat'],
  },
  {
    id: 'palani-murugan',
    name: 'Arulmigu Dhandayuthapani Swamy Temple, Palani',
    sanskritName: 'पळनि श्री दण्डायुधपाणि · Third Arupadai Veedu of Lord Murugan',
    deityCategory: 'Ganesha, Murugan & Ayyappa',
    presidingDeity: 'Lord Murugan as Dhandayuthapani (Navapashanam Idol consecrated by Sage Bogar)',
    circuit: 'Navagraha & Sacred Circuits',
    region: 'South',
    state: 'Tamil Nadu',
    searchQuery: 'Arulmigu Dhandayuthapani Swamy Temple Palani Hill Tamil Nadu',
    recommendedSound: 'om',
    sacredSignificance:
      'Crowning Sivagiri Hill, Palani is the most visited of Lord Murugan’s six Arupadai Veedu sanctuaries—where Siddhar Bogar sculpted the miraculous Navapashanam (nine-mineral) idol bestowing healing, courage, and wisdom.',
    darshanTraditions:
      'Viswaroopa Darshan, Abhishekam with Panchamirtham, Golden Chariot (Thanga Ther) evening procession, Kavadi pilgrimage, and Thai Poosam.',
    dressCode: 'Traditional Tamil attire (veshti/shirt or saree/salwar); head tonsure (Mottai) and Panchamirtham abhishekam are widely offered.',
    bestSeason: 'October to March (Thai Poosam in Jan–Feb, Panguni Uthiram & Skanda Shashti)',
    prasadam: 'GI-tagged Palani Panchamirtham (made of Virupakshi banana, jaggery, ghee, honey & cardamom) & Vibhuti',
    railGuide: {
      nearestJunction: 'Palani Railway Station / Dindigul Junction',
      stationCode: 'PLNI / DG',
      majorTrainCorridors:
        'Palani Express (Chennai), Amritha Express (Thiruvananthapuram–Madurai), Pollachi–Palani–Madurai Passenger, and Coimbatore–Dindigul trains.',
      stationTransferTip: 'Short 10-minute auto ride from Palani station straight to the Winch Station, Ropeway base, or 690-step sacred footpath.',
    },
    busAndRoadGuide: {
      rtcServices: 'Frequent TNSTC, SETC & KSRTC buses from Coimbatore, Madurai, Dindigul, Pollachi, Chennai, and Bengaluru.',
      highwayRoute: 'NH-83 (Coimbatore–Pollachi–Palani–Dindigul highway).',
      localTransit: 'Choose between the scenic Electric Rope Car, 3-track Winch train, or the sacred 690-step stone stairway (plus Elephant Path).',
    },
    airGuide: {
      nearestAirport: 'Coimbatore International Airport (CJB) / Madurai Airport (IXM)',
      airportTransfer: 'Taxis and buses connect Coimbatore and Madurai airports smoothly via Pollachi or Dindigul.',
    },
    stayAndYatraTips:
      'Visit Thiru Avinankudi (base temple at foothills) first before ascending the hill, and stop at Sage Bogar Jeeva Samadhi inside the southwest corridor.',
    nearbyTirthas: ['Thiru Avinankudi Base Temple', 'Idumban Hill Shrine', 'Periyanayaki Amman Temple', 'Kodaikanal Kurinji Andavar Temple'],
  },
  {
    id: 'guruvayur-krishna',
    name: 'Guruvayur Sree Krishna Swamy Temple',
    sanskritName: 'गुरुवायूर श्रीकृष्ण स्वामी · Bhuloka Vaikuntham of Kerala',
    deityCategory: 'Krishna & Rama',
    presidingDeity: 'Lord Guruvayurappan (Four-Armed Maha Vishnu / Balagopala)',
    circuit: 'Divya Desam & Vaishnava',
    region: 'South',
    state: 'Kerala',
    searchQuery: 'Guruvayur Sri Krishna Temple Thrissur Kerala',
    recommendedSound: 'sri-krishna-govind',
    doshaNivaranaNote: 'Foremost Kerala Kshetra for Santana (Progeny) blessings, Thulabharam, Vivaha & Chandra peace.',
    sacredSignificance:
      'Revered as Bhuloka Vaikuntham (Heaven on Earth), Guruvayur houses the ancient Patala Anjana stone murti worshipped in Dwaraka and installed by Guru (Brihaspati) and Vayu—famed for dawn Nirmalya Darshan, Narayaneeyam, and elephants of Punnathur Kotta.',
    darshanTraditions:
      '3:00 AM Nirmalya Darshan, Abhishekam, Seeveli procession, Thulabharam, Choroonu (infant first-rice), and Krishnanattam.',
    dressCode: 'Strict traditional Kerala dress code: men in mundu/dhoti without shirt (angavastram allowed); women in saree, set-mundu, or salwar/long skirt.',
    bestSeason: 'October to March (Guruvayur Ekadashi in Nov–Dec & Utsavam in Feb–Mar)',
    prasadam: 'Guruvayur Palpayasam, Nei Payasam & free daily Annadanam (Sadhya)',
    railGuide: {
      nearestJunction: 'Guruvayur Railway Station / Thrissur Junction',
      stationCode: 'GUV / TCR',
      majorTrainCorridors:
        'Guruvayur–Chennai Egmore Express, Guruvayur–Trivandrum Intercity, Madurai–Guruvayur Express, and all major trunk trains via Thrissur (29 km).',
      stationTransferTip: 'Guruvayur Railway Station is just 800 m walking distance from the East Nada temple entrance.',
    },
    busAndRoadGuide: {
      rtcServices: 'KSRTC & private buses run every 10 minutes from Thrissur Sakthan Stand, plus direct Volvo coaches from Bengaluru, Chennai, and Kochi.',
      highwayRoute: 'NH-66 coastal corridor via Kunnamkulam and Chavakkad.',
      localTransit: 'Pedestrian-friendly East & West Nada corridors with autos connecting Mammiyoor Shiva Temple and Punnathur Kotta.',
    },
    airGuide: {
      nearestAirport: 'Cochin International Airport (COK) / Calicut Airport (CCJ)',
      airportTransfer: 'Taxis and KSRTC buses reach Guruvayur comfortably in ~2 hours via Thrissur.',
    },
    stayAndYatraTips:
      'Pilgrimage to Guruvayur is traditionally considered complete only after visiting Mammiyoor Sri Mahadeva Temple (700 m away).',
    nearbyTirthas: ['Mammiyoor Sri Mahadeva Temple', 'Punnathur Kotta Elephant Sanctuary', 'Parthasarathy Temple Guruvayur', 'Vadakkunnathan Temple Thrissur'],
  },
  {
    id: 'udupi-krishna',
    name: 'Udupi Sri Krishna Matha & Kollur Mookambika Circuit',
    sanskritName: 'उडुपि श्रीकृष्ण मठ एवं कोल्लूरु मूकाम्बिका · Parashurama Kshetra',
    deityCategory: 'Krishna & Rama',
    presidingDeity: 'Lord Balakrishna (Kanakana Kindi) & Goddess Mookambika Devi',
    circuit: 'Divya Desam & Vaishnava',
    region: 'South',
    state: 'Karnataka',
    searchQuery: 'Udupi Sri Krishna Matha Temple Udupi Karnataka',
    recommendedSound: 'sri-krishna-govind',
    doshaNivaranaNote: 'Revered coastal Karnataka circuit for Putra/Santana blessings, Guru Chandal relief & Vidyarambham.',
    sacredSignificance:
      'Founded by Jagadguru Sri Madhwacharya in the 13th century, Udupi Sri Krishna Matha is famed for beholding Lord Balakrishna through the silver-plated Kanakana Kindi window, the 8 Ashta Mathas, and sacred sattvic Annadanam—easily paired with Kollur Mookambika Shakti shrine.',
    darshanTraditions:
      'Nirmalya Visarjana, Kanakana Kindi Darshan, Mahapuja, evening Golden Chariot (Chinna Ratha) procession, and biennial Paryaya Mahotsava.',
    dressCode: 'Modest traditional attire (men advised to remove upper garment inside inner sanctum during special sevas).',
    bestSeason: 'October to March (Krishna Janmashtami, Navaratri & Paryaya)',
    prasadam: 'Famous Udupi Sattvic Bhojana Annaprasadam (served on banana leaves), Laddoo & Chakli',
    railGuide: {
      nearestJunction: 'Udupi Railway Station / Kundapura (for Kollur)',
      stationCode: 'UD / KUDA',
      majorTrainCorridors:
        'Matsyagandha Express, Netravati Express, Konkan Kanya, Karwar–Bengaluru Panchaganga Express, and Mangaluru–Madgaon Vande Bharat.',
      stationTransferTip: 'Short 10-minute auto ride from Udupi station straight to Car Street (Ratha Beedi).',
    },
    busAndRoadGuide: {
      rtcServices: 'KSRTC Airavat Volvo & private sleepers from Bengaluru, Mysuru, Mangaluru, Hubballi, and Mumbai.',
      highwayRoute: 'Scenic NH-66 coastal highway running through Mangaluru, Udupi, Kundapura, and Murudeshwar.',
      localTransit: 'Autos and frequent local buses connect Udupi Car Street, Malpe, Anantheshwara Temple, and Kollur Mookambika (75 km).',
    },
    airGuide: {
      nearestAirport: 'Mangaluru International Airport (IXE)',
      airportTransfer: 'Direct cabs and express buses along NH-66 reach Udupi in ~1 hr 15 min.',
    },
    stayAndYatraTips:
      'Visit Sri Chandramouleeshwara and Sri Anantheshwara temples on Car Street first before entering Sri Krishna Matha, then continue to Kollur Mookambika and Anegudde Vinayaka.',
    nearbyTirthas: ['Sri Anantheshwara & Chandramouleeshwara', 'Kollur Sri Mookambika Temple', 'Anegudde Sri Vinayaka Temple', 'Malpe & Kapu Coast'],
  },
  {
    id: 'shirdi-sai-baba',
    name: 'Shirdi Sri Sai Baba Samadhi Mandir',
    sanskritName: 'शिर्डी श्री साईबाबा समाधि मन्दिर · Shraddha & Saburi Dham',
    deityCategory: 'Navagraha & Pitru',
    presidingDeity: 'Sadguru Sri Sai Baba of Shirdi',
    circuit: 'Navagraha & Sacred Circuits',
    region: 'West',
    state: 'Maharashtra',
    searchQuery: 'Shri Saibaba Sansthan Temple Shirdi Maharashtra',
    recommendedSound: 'om',
    sacredSignificance:
      'One of India’s most visited spiritual sanctuaries where Sadguru Sri Sai Baba lived, taught universal compassion ("Sabka Malik Ek", Shraddha & Saburi), and attained Mahasamadhi—encompassing Samadhi Mandir, Dwarkamai, Chavadi, and Lendi Baug.',
    darshanTraditions:
      '4:30 AM Kakad Aarti, Madhyan Aarti, Dhoop Aarti, Shej Aarti, Thursday Palkhi Procession, and Guru Purnima / Ram Navami Utsav.',
    dressCode: 'Modest devotional attire; deposit mobile phones and cameras at free Sansthan counters before entering.',
    bestSeason: 'Year-round (October to March pleasant weather; Thursdays, Guru Purnima & Vijayadashami)',
    prasadam: 'Sacred Udi (Dwarkamai Dhuni ash), Bundi Laddu packet & massive solar-cooked Prasadalaya meals',
    railGuide: {
      nearestJunction: 'Sainagar Shirdi / Kopargaon / Manmad Junction',
      stationCode: 'SNSI / KPG / MMR',
      majorTrainCorridors:
        'CSMT–Sainagar Shirdi Vande Bharat, Chennai/Secunderabad/Howrah/Mysuru–Shirdi Expresses, and Karnataka/Goa Express via Kopargaon/Manmad.',
      stationTransferTip: 'Free Sansthan AC shuttle buses and autos operate continuously from Sainagar Shirdi station (3 km) to the temple gates.',
    },
    busAndRoadGuide: {
      rtcServices: 'MSRTC Shivshahi AC, Shivneri, and TSRTC/KSRTC buses from Mumbai, Pune, Nashik, Hyderabad, and Bengaluru.',
      highwayRoute: 'Fast access via Hindu Hrudaysamrat Samruddhi Mahamarg (Expressway) exit at Sinnar/Shirdi and NH-160.',
      localTransit: 'Free Sansthan electric shuttles link Bhakta Niwas, Prasadalaya, and Samadhi Mandir.',
    },
    airGuide: {
      nearestAirport: 'Shirdi Airport (SAG), Kakadi',
      airportTransfer: 'Just 15 km from the temple via prepaid cabs and Sansthan shuttles.',
    },
    stayAndYatraTips:
      'Book Darshan, Aarti passes, and Sai Ashram / Dwarawati Bhakta Niwas strictly through the official Shri Saibaba Sansthan Trust portal.',
    nearbyTirthas: ['Dwarkamai & Chavadi', 'Lendi Baug & Gurusthan', 'Shani Shingnapur (72 km)', 'Trimbakeshwar & Grishneshwar Jyotirlingas'],
  },
  {
    id: 'omkareshwar-jyotirlinga',
    name: 'Sri Omkareshwar & Mamleshwar Jyotirlinga Temple',
    sanskritName: 'श्री ॐकारेश्वर एवं ममलेश्वर ज्योतिर्लिङ्ग · Narmada Om Island',
    deityCategory: 'Shiva',
    presidingDeity: 'Lord Omkareshwar (Mandhata Island) & Lord Mamleshwar (South Bank)',
    circuit: '12 Jyotirlingas',
    region: 'Central',
    state: 'Madhya Pradesh',
    searchQuery: 'Shri Omkareshwar Jyotirlinga Temple Khandwa Madhya Pradesh',
    recommendedSound: 'om',
    doshaNivaranaNote: 'Sacred Narmada Jyotirlinga for Shrapit Dosha, Pitru Shanti & Maha Mrityunjaya worship.',
    sacredSignificance:
      'Situated on the naturally Om-shaped Mandhata river island embraced by the sacred Narmada River, Omkareshwar is the fourth Jyotirlinga and the spiritual site where young Adi Shankaracharya met his Guru Govinda Bhagavatpada.',
    darshanTraditions:
      'Mangala Aarti, Narmada Ghat Snanam, Parikrama of Mandhata Island, Shayan Aarti, and twin darshan of Mamleshwar on the south bank.',
    dressCode: 'Modest traditional attire; easy slip-on footwear for crossing the suspension bridges and river ghats.',
    bestSeason: 'October to March (Kartik Purnima, Narmada Jayanti & Maha Shivaratri)',
    prasadam: 'Belpatra, Peda & Narmada sacred jal',
    railGuide: {
      nearestJunction: 'Indore Junction / Khandwa Junction / Omkareshwar Road (Mortakka)',
      stationCode: 'INDB / KNW / OM',
      majorTrainCorridors:
        'Connected nationwide via Indore (Malwa, Avantika, Vande Bharat) and Khandwa (Punjab Mail, Karnataka Express, Pushpak, Goa Express).',
      stationTransferTip: 'Frequent buses and cabs run from Indore (78 km) and Khandwa (72 km) directly to Omkareshwar Bus Stand.',
    },
    busAndRoadGuide: {
      rtcServices: 'Frequent MP intercity & Chartered buses from Indore (Sarwate/Tejaji Nagar), Ujjain, and Khandwa.',
      highwayRoute: 'Indore–Ichhapur highway via Simrol Ghat and Barwah to Mortakka turnoff.',
      localTransit: 'Cross the Narmada via Mamleshwar Setu / Jhula Pul pedestrian bridges or traditional river boats.',
    },
    airGuide: {
      nearestAirport: 'Devi Ahilya Bai Holkar International Airport, Indore (IDR)',
      airportTransfer: 'Scenic 2-hour highway cab ride from Indore Airport.',
    },
    stayAndYatraTips:
      'Complete both Omkareshwar and Mamleshwar darshan plus Adi Shankaracharya’s Ekatma Dham (Statue of Oneness) atop Mandhata Hill; easily paired with Ujjain Mahakaleshwar.',
    nearbyTirthas: ['Sri Mamleshwar Jyotirlinga', 'Ekatma Dham (Adi Shankaracharya Statue)', 'Siddhanath Temple & Narmada Parikrama', 'Maheshwar Ahilya Fort & Ghats'],
  },
  {
    id: 'bhimashankar-jyotirlinga',
    name: 'Sri Bhimashankar Jyotirlinga Temple',
    sanskritName: 'श्री भीमाशङ्कर ज्योतिर्लिङ्ग · Sahyadri Dakini Jyotirlinga',
    deityCategory: 'Shiva',
    presidingDeity: 'Lord Bhimashankar (Shiva — Origin of River Bhima)',
    circuit: '12 Jyotirlingas',
    region: 'West',
    state: 'Maharashtra',
    searchQuery: 'Bhimashankar Jyotirlinga Temple Pune Maharashtra',
    recommendedSound: 'om',
    sacredSignificance:
      'Enveloped by the misty evergreen forests of the Sahyadri Western Ghats Wildlife Sanctuary, Bhimashankar is one of the 12 Jyotirlingas crafted in classic Nagara stone architecture where Lord Shiva vanquished Tripurasura and the Bhima River springs forth.',
    darshanTraditions:
      'Kakad Aarti, Rudrabhishekam, Madhyan Aarti, Shravana Monday pilgrimage, and forest Moksha Kund snanam.',
    dressCode: 'Modest clothing; bring light rainwear in monsoon and a light jacket in winter.',
    bestSeason: 'August to March (Shravana monsoon mist & cool winter mornings)',
    prasadam: 'Peda, Coconut & Belpatra',
    railGuide: {
      nearestJunction: 'Pune Junction / Karjat Junction',
      stationCode: 'PUNE / KJT',
      majorTrainCorridors:
        'Deccan Queen, Indrayani, Shatabdi, Vande Bharat, Udyan, and Jhelum Express connect Pune with Mumbai, Delhi, Bengaluru, and Hyderabad.',
      stationTransferTip: 'Frequent MSRTC buses and hired cabs depart Shivajinagar Bus Stand, Pune directly to Bhimashankar (110 km).',
    },
    busAndRoadGuide: {
      rtcServices: 'Direct MSRTC buses every 30–60 minutes from Shivajinagar (Pune), Manchar, Kalyan, and Thane.',
      highwayRoute: 'Pune–Nashik Highway (NH-60) to Rajgurunagar / Manchar, then scenic hill drive via Ghodegaon & Dimbhe Dam.',
      localTransit: 'Local steps lead down from the temple parking plaza straight into the stone courtyard; palanquins available for elders.',
    },
    airGuide: {
      nearestAirport: 'Pune International Airport (PNQ) / Mumbai (BOM)',
      airportTransfer: 'Direct highway cab from Pune Airport (~3 hr 15 min) through Rajgurunagar & Manchar.',
    },
    stayAndYatraTips:
      'Start early from Pune to enjoy unhurried darshan and visit Gupt Bhimashankar (original river origin inside the sanctuary) and Hanuman Lake.',
    nearbyTirthas: ['Gupt Bhimashankar (River Origin)', 'Kamalaja Devi Shrine', 'Nagphani & Bombay Point', 'Lenyadri & Ozar Ashtavinayak Temples'],
  },
  {
    id: 'kanchipuram-kamakshi',
    name: 'Kanchipuram Sri Kamakshi Amman & Ekambareswarar Temple',
    sanskritName: 'काञ्चीपुरम् श्री कामाक्षी अम्मन् · Sapta Moksha Puri & Shakti Peetha',
    deityCategory: 'Devi & Shakti',
    presidingDeity: 'Goddess Sri Kamakshi Amman (Sri Chakra Peetha) & Lord Ekambareswarar (Prithvi Lingam)',
    circuit: 'Shakti Peethas',
    region: 'South',
    state: 'Tamil Nadu',
    searchQuery: 'Sri Kanchi Kamakshi Amman Temple Kanchipuram Tamil Nadu',
    recommendedSound: 'lakshmi-mantram',
    sacredSignificance:
      'One of India’s seven eternal Sapta Moksha Puris, Kanchipuram unites the radiant Sri Chakra Shakti Peetha of Goddess Kamakshi (consecrated by Adi Shankaracharya), the Prithvi Pancha Bhoota Lingam at Ekambareswarar, and Sri Varadaraja Perumal Divya Desam.',
    darshanTraditions:
      'Sri Chakra Navavarana Puja, Friday Golden Chariot (Thanga Ther) procession, Lalita Sahasranama Archana, and 3,500-year-old sacred Mango Tree darshan at Ekambareswarar.',
    dressCode: 'Traditional South Indian attire (veshti/shirt or saree/salwar).',
    bestSeason: 'October to March (Navaratri, Panguni Uthiram & Vaikasi Brahmotsavam)',
    prasadam: 'Famous Kanchipuram Idli (Pepper-Cumin steamed in Mandharai leaves), Kumkum & Puliyogare',
    railGuide: {
      nearestJunction: 'Kanchipuram / Arakkonam Junction / Chengalpattu',
      stationCode: 'CJ / AJJ / CGL',
      majorTrainCorridors:
        'Frequent Chennai Beach–Tirumalpur–Kanchipuram suburban trains plus express trains via Arakkonam & Chengalpattu from Bengaluru, Tirupati, and Hyderabad.',
      stationTransferTip: 'Short 10-minute auto ride from Kanchipuram Railway Station or Bus Stand to Kamakshi Amman Temple.',
    },
    busAndRoadGuide: {
      rtcServices: 'Very frequent TNSTC buses every 10 minutes from Chennai (Kilambakkam/CMBT/Poonamallee), Vellore, Tirupati, and Tiruvannamalai.',
      highwayRoute: 'Directly off NH-48 (Chennai–Bengaluru 6-lane highway) near Sriperumbudur.',
      localTransit: 'Local autos offer affordable half-day temple circuits covering Kamakshi Amman, Ekambareswarar, Kailasanathar, and Varadaraja Perumal.',
    },
    airGuide: {
      nearestAirport: 'Chennai International Airport (MAA)',
      airportTransfer: 'Smooth 1 hr 30 min cab ride along NH-48 straight to Kanchipuram.',
    },
    stayAndYatraTips:
      'Visit Sri Kanchi Kamakoti Peetham (Shankara Matha) nearby and plan your circuit around the 12:30 PM – 4:00 PM midday temple closure window.',
    nearbyTirthas: ['Sri Ekambareswarar (Prithvi Lingam)', 'Sri Varadaraja Perumal Divya Desam', 'Kailasanathar Heritage Temple', 'Sri Kanchi Shankara Matham'],
  },
];
