import type { SoundPreset } from '../types';

export type DoshaCategory =
  | 'All'
  | 'Serpent & Rahu-Ketu'
  | 'Planetary & Graha'
  | 'Marriage & Vivaha'
  | 'Ancestral & Pitru';

export interface DoshaPujaRitual {
  name: string;
  sanskritName: string;
  duration: string;
  auspiciousDays: string;
  procedureSummary: string;
  samagri: string[];
}

export interface DoshaNivaranaItem {
  id: string;
  name: string;
  sanskritName: string;
  category: Exclude<DoshaCategory, 'All'>;
  rulingGrahaOrDeity: string;
  recommendedSound: SoundPreset;
  overview: string;
  traditionalIndications: string[];
  shantiMantraSanskrit: string;
  shantiMantraTranslit: string;
  japaCount: string;
  pujas: DoshaPujaRitual[];
  homeRemedies: string[];
  danamOfferings: string[];
  templeIds: string[];
}

export interface DoshaNivaranaTemple {
  id: string;
  name: string;
  sanskritEpithet: string;
  presidingDeity: string;
  state: string;
  region: 'South' | 'West' | 'North' | 'East' | 'Central';
  doshasAddressed: string[];
  signaturePujas: string[];
  auspiciousDays: string;
  sevaProtocol: string;
  teerthayatraId: string;
}

export const DOSHA_NIVARANA_TEMPLES: DoshaNivaranaTemple[] = [
  {
    id: 'srikalahasti',
    name: 'Sri Kalahasteeswara Swamy Temple (Sri Kalahasti)',
    sanskritEpithet: 'दक्षिण कैलास · Vayu Linga Kshetra',
    presidingDeity: 'Lord Shiva (Sri Kalahasteeswara) & Goddess Gnana Prasunambika',
    state: 'Andhra Pradesh',
    region: 'South',
    doshasAddressed: ['Kala Sarpa Dosha', 'Rahu & Ketu Graha Dosha', 'Sarpa / Naga Dosha'],
    signaturePujas: [
      'Rahu–Ketu Sarpa Dosha Nivarana Pooja',
      'Rudrabhishekam to Vayu Linga',
      'Pradosha Archana',
    ],
    auspiciousDays: 'Rahu Kalam daily, Nagula Chavithi, Amavasya, Solar & Lunar Eclipses (temple stays open during eclipses)',
    sevaProtocol: 'Perform Rahu–Ketu Pooja inside the temple mandapam, take head bath before entering, and traditionally avoid visiting other temples on the return journey immediately after Sarpa Dosha puja.',
    teerthayatraId: 'srikalahasti',
  },
  {
    id: 'trimbakeshwar',
    name: 'Trimbakeshwar Jyotirlinga Temple',
    sanskritEpithet: 'त्र्यम्बकेश्वर ज्योतिर्लिङ्ग · Origin of Godavari',
    presidingDeity: 'Lord Shiva (Tri-Faced Linga of Brahma, Vishnu & Maheshwara)',
    state: 'Maharashtra',
    region: 'West',
    doshasAddressed: ['Kala Sarpa Dosha', 'Pitru Dosha', 'Sarpa / Naga Dosha'],
    signaturePujas: [
      'Kaal Sarp Dosh Shanti Puja',
      'Narayan Nagbali (3-day Vedic ritual)',
      'Tripindi Shraddha & Maha Rudrabhishekam',
    ],
    auspiciousDays: 'Amavasya, Nag Panchami, Pitru Paksha, Shravana Mondays',
    sevaProtocol: 'Rituals are conducted by authorized Tamrapatradhari Purohits near Kushavarta Tirtha; wear traditional dhoti/kurta or saree and observe fasting before sankalpam.',
    teerthayatraId: 'trimbakeshwar',
  },
  {
    id: 'kukke-subrahmanya',
    name: 'Kukke Sri Subrahmanya Swamy Temple',
    sanskritEpithet: 'कुक्के श्रीसुब्रह्मण्य · Adi Subrahmanya Kshetra',
    presidingDeity: 'Lord Subrahmanya (Kartikeya) with Lord Vasuki',
    state: 'Karnataka',
    region: 'South',
    doshasAddressed: ['Sarpa / Naga Dosha', 'Kala Sarpa Dosha', 'Kuja / Manglik Dosha'],
    signaturePujas: [
      'Sarpa Samskara (2-day ritual)',
      'Ashlesha Bali Puja',
      'Naga Prathishta & Subrahmanya Panchamrita Abhishekam',
    ],
    auspiciousDays: 'Ashlesha Nakshatra, Subrahmanya Shashti, Tuesdays & Nag Panchami',
    sevaProtocol: 'Bathe in Kumaradhara River prior to Sankalpam; men remove upper garments inside the inner sanctum as per coastal Karnataka temple custom.',
    teerthayatraId: 'kukke-subrahmanya',
  },
  {
    id: 'rameswaram',
    name: 'Sri Ramanathaswamy Jyotirlinga Temple (Rameswaram)',
    sanskritEpithet: 'रामेश्वरम् · Char Dham & Jyotirlinga',
    presidingDeity: 'Lord Shiva (Ramanathaswamy) & Goddess Parvatavardhini',
    state: 'Tamil Nadu',
    region: 'South',
    doshasAddressed: ['Pitru Dosha', 'Sarpa / Naga Dosha', 'Nadi & Bhakoot Vivaha Dosha'],
    signaturePujas: [
      'Agni Theertham Sea Bath & 22 Sacred Wells Snanam',
      'Thila Homam (Pitru Shanti)',
      'Naga Prathishta & Mani Darshan (Sphatika Linga)',
    ],
    auspiciousDays: 'Amavasya (especially Aadi & Thai Amavasya), Maha Shivaratri, Pitru Paksha',
    sevaProtocol: 'Take holy dip at Agni Theertham, perform Til Tarpanam / Thila Homam, bathe in the 22 temple theerthams, change into dry traditional clothes, and take Mani Darshan.',
    teerthayatraId: 'rameswaram',
  },
  {
    id: 'vaitheeswaran-koil',
    name: 'Vaitheeswaran Koil (Angaraka / Mars Sthalam)',
    sanskritEpithet: 'वैद्यनाथ स्वामी · Navagraha Kuja Sthalam',
    presidingDeity: 'Lord Vaidyanatha Swamy (Shiva), Goddess Thaiyalnayaki & Lord Angaraka (Mars)',
    state: 'Tamil Nadu',
    region: 'South',
    doshasAddressed: ['Kuja / Manglik Dosha', 'Navagraha Dosha'],
    signaturePujas: [
      'Angaraka (Chevvai) Dosha Nivarana Archana',
      'Siddhamirtham Tank Snanam & Jaggery/Pepper Offering',
      'Selva Muthukumara Swamy Abhishekam',
    ],
    auspiciousDays: 'Tuesdays (Mangalavara), Krittika Nakshatra, Skanda Shashti',
    sevaProtocol: 'Offer red vastram, red oleander flowers, and toor dal at the Angaraka shrine; pray at Vaidyanatha shrine for health and vitality.',
    teerthayatraId: 'vaitheeswaran-koil',
  },
  {
    id: 'mangalnath-ujjain',
    name: 'Sri Mangalnath Temple & Mahakaleshwar (Ujjain)',
    sanskritEpithet: 'मङ्गलनाथ उज्जैन · Birthplace of Mangala Graha',
    presidingDeity: 'Lord Shiva as Mangalnath (Presiding over Mars)',
    state: 'Madhya Pradesh',
    region: 'Central',
    doshasAddressed: ['Kuja / Manglik Dosha', 'Kala Sarpa Dosha'],
    signaturePujas: [
      'Bhat Puja (Cooked Rice Shanti Offering to Shivalinga)',
      'Mangal Dosh Nivarana Shanti Homam',
      'Kala Sarpa Shanti at Ram Ghat / Shipra River',
    ],
    auspiciousDays: 'Tuesdays, Angaraki Chaturthi, Chaitra & Shravana months',
    sevaProtocol: 'Perform Bhat Puja in the morning hours with Vedic pundits on the banks of the sacred Shipra River.',
    teerthayatraId: 'mahakaleshwar-ujjain',
  },
  {
    id: 'thirunallar',
    name: 'Sri Dharbaranyeswarar Temple (Thirunallar Shani Sthalam)',
    sanskritEpithet: 'तिरुनाल्लारु · Navagraha Shani Sthalam',
    presidingDeity: 'Lord Shiva (Dharbaranyeswarar) & Lord Saneeswara Bhagavan (Saturn)',
    state: 'Puducherry / Tamil Nadu',
    region: 'South',
    doshasAddressed: ['Shani Sade Sati & Dhaiya Dosha', 'Navagraha Dosha'],
    signaturePujas: [
      'Nala Theertham Holy Bath',
      'Ellu Deepam (Sesame Oil Lamp) & Neela Vastram Archana',
      'Shani Peyarchi & Shani Shanti Homam',
    ],
    auspiciousDays: 'Saturdays, Shani Trayodashi, Shani Amavasya, Saturn Transit (Shani Peyarchi)',
    sevaProtocol: 'Bathe at Nala Theertham with a prayer for relief from karmic burdens, then worship Lord Dharbaranyeswarar before offering sesame lamp to Lord Saneeswara.',
    teerthayatraId: 'thirunallar',
  },
  {
    id: 'thirunageswaram',
    name: 'Sri Naganathaswamy Temple (Thirunageswaram Rahu Sthalam)',
    sanskritEpithet: 'तिरुनागेश्वरम् · Navagraha Rahu Sthalam',
    presidingDeity: 'Lord Naganathaswamy & Lord Rahu Bhagavan (with consorts Nagavalli & Nagakanni)',
    state: 'Tamil Nadu',
    region: 'South',
    doshasAddressed: ['Rahu & Ketu Graha Dosha', 'Kala Sarpa Dosha', 'Navagraha Dosha'],
    signaturePujas: [
      'Rahu Kalam Milk Abhishekam (famous blue-turning milk ritual)',
      'Rahu Shanti Archana & Black Gram Offering',
    ],
    auspiciousDays: 'Sundays & Tuesdays during Rahu Kalam, Rahu–Ketu Peyarchi',
    sevaProtocol: 'Participate in the scheduled Rahu Kalam milk abhishekam at the separate Rahu sanctum; offer blue cloth and mandarai flowers.',
    teerthayatraId: 'navagraha-kumbakonam',
  },
  {
    id: 'gaya-vishnupad',
    name: 'Sri Vishnupad Temple & Phalgu River (Gaya)',
    sanskritEpithet: 'गया क्षेत्र · Moksha & Pitru Tirtha',
    presidingDeity: 'Lord Vishnu (Dharmashila Sacred Footprint) & Gadadhara',
    state: 'Bihar',
    region: 'East',
    doshasAddressed: ['Pitru Dosha'],
    signaturePujas: [
      'Gaya Shraddha & Pinda Daan',
      'Akshayavat Ancestral Offering',
      'Vishnupad Tulasi & Vishnu Sahasranama Archana',
    ],
    auspiciousDays: 'Pitru Paksha (Mahalaya Fortnight), Amavasya, Sankranti',
    sevaProtocol: 'Perform Pinda Daan at Phalgu River, Vishnupad Vedis, and Akshayavat with Gaya Purohits, followed by Vishnupad darshan.',
    teerthayatraId: 'gaya-vishnupad',
  },
  {
    id: 'shani-shingnapur',
    name: 'Sri Shani Shingnapur Swayambhu Temple',
    sanskritEpithet: 'शनि शिङ्गणापुर · Swayambhu Shani Kshetra',
    presidingDeity: 'Lord Shani Dev (Swayambhu Black Shila)',
    state: 'Maharashtra',
    region: 'West',
    doshasAddressed: ['Shani Sade Sati & Dhaiya Dosha'],
    signaturePujas: [
      'Sesame Oil (Til Tel) Tailabhishekam',
      'Shani Amavasya & Shani Jayanti Shanti Puja',
      'Black Sesame & Urad Danam',
    ],
    auspiciousDays: 'Saturdays, Shani Amavasya, Shani Trayodashi',
    sevaProtocol: 'Perform Tailabhishekam strictly as per temple trust guidelines; offer sesame oil, blue flowers, and observe truthfulness.',
    teerthayatraId: 'shani-shingnapur',
  },
  {
    id: 'alangudi-guru',
    name: 'Sri Apatsahayeswarar Temple (Alangudi Guru Sthalam)',
    sanskritEpithet: 'आलङ्गुडि · Navagraha Guru (Jupiter) Sthalam',
    presidingDeity: 'Lord Shiva (Apatsahayeswarar) & Lord Dakshinamurthy (Guru)',
    state: 'Tamil Nadu',
    region: 'South',
    doshasAddressed: ['Guru Chandal Dosha', 'Navagraha Dosha'],
    signaturePujas: [
      '24-Pradakshina & 24 Ghee Lamps to Lord Dakshinamurthy',
      'Yellow Vastra & Chickpea (Kondaikadalai) Garland Offering',
      'Guru Peyarchi Shanti Homam',
    ],
    auspiciousDays: 'Thursdays (Guruvara), Punarvasu/Vishakha/Purva Bhadrapada Nakshatra, Guru Peyarchi',
    sevaProtocol: 'Circumambulate the Dakshinamurthy sanctum 24 times and offer yellow jasmine and chickpeas on Thursdays.',
    teerthayatraId: 'navagraha-kumbakonam',
  },
  {
    id: 'thirumanancheri',
    name: 'Sri Kalyanasundareswarar Temple (Thirumanancheri)',
    sanskritEpithet: 'तिरुमणञ्चेरि · Vivaha Dosha Nivarana Kshetra',
    presidingDeity: 'Lord Kalyanasundareswarar & Goddess Kokilambal',
    state: 'Tamil Nadu',
    region: 'South',
    doshasAddressed: ['Nadi & Bhakoot Vivaha Dosha', 'Kuja / Manglik Dosha'],
    signaturePujas: [
      'Vivaha Prarthana Garland Exchange Archana',
      'Swayamvara Parvati & Uma Maheshwara Archana',
      'Rahu–Ketu Marriage Delay Nivarana',
    ],
    auspiciousDays: 'Mondays, Fridays, Pradosham & Panchami Tithis',
    sevaProtocol: 'Offer two garlands at the sanctum—one is returned as prasadam to keep respectfully at home until marriage is blessed, after which couples return for thanksgiving.',
    teerthayatraId: 'navagraha-kumbakonam',
  },
  {
    id: 'mannarasala',
    name: 'Mannarasala Sree Nagaraja Temple',
    sanskritEpithet: 'मन्नारशाला · Sacred Serpent Grove Kshetra',
    presidingDeity: 'Lord Nagaraja (Ananta & Vasuki) with Sarpayakshi',
    state: 'Kerala',
    region: 'South',
    doshasAddressed: ['Sarpa / Naga Dosha', 'Kala Sarpa Dosha'],
    signaturePujas: [
      'Noorum Palum (Turmeric, Rice Flour & Milk Offering)',
      'Uruli Kamazhthal (for Progeny Blessings)',
      'Ayilyam (Ashlesha) Nakshatra Sarpabali',
    ],
    auspiciousDays: 'Ayilyam (Ashlesha) Nakshatra every month, especially Thulam & Kanni Ayilyam',
    sevaProtocol: 'Maintain complete reverence in the sacred forest kavu; women devotees often seek blessings from the revered Mannarasala Amma (chief priestess).',
    teerthayatraId: 'mannarasala',
  },
  {
    id: 'somnath',
    name: 'Sri Somnath Mahadev Jyotirlinga Temple',
    sanskritEpithet: 'सोमनाथ ज्योतिर्लिङ्ग · First Jyotirlinga & Chandra Mukti Kshetra',
    presidingDeity: 'Lord Someshwara (Shiva who liberated Lord Chandra from Daksha’s curse)',
    state: 'Gujarat',
    region: 'West',
    doshasAddressed: ['Punarphoo / Kemadruma & Chandra Dosha', 'Navagraha Dosha'],
    signaturePujas: [
      'Somavara Rudrabhishekam & Maha Mrityunjaya Japam',
      'Triveni Sangam Snanam (Hiran, Kapila & Saraswati)',
      'Bilva Patra Archana & Sandhya Aarti',
    ],
    auspiciousDays: 'Mondays (Somavara), Purnima (Full Moon), Kartik Purnima, Maha Shivaratri',
    sevaProtocol: 'Perform Sankalpam during morning Rudrabhishekam and visit the coastal Triveni Sangam for ancestral and lunar peace.',
    teerthayatraId: 'somnath',
  },
  {
    id: 'srisailam-mallikarjuna',
    name: 'Srisailam Sri Bhramaramba Mallikarjuna Swamy Temple',
    sanskritEpithet: 'श्रीशैलम मल्लिकार्जुन · Jyotirlinga & Maha Shakti Peetha',
    presidingDeity: 'Lord Mallikarjuna (Shiva) & Goddess Bhramaramba Devi',
    state: 'Andhra Pradesh',
    region: 'South',
    doshasAddressed: ['Gandmool / Moola Nakshatra Dosha', 'Bhumi / Vastu & Griha Dosha', 'Kala Sarpa Dosha'],
    signaturePujas: [
      'Sparsha Darshan & Rudrabhishekam (Jyotirlinga)',
      'Kumkumarchana & Chandi Homam at Bhramaramba Shakti Peetha',
      'Patala Ganga Krishna River Snanam & Nakshatra Shanti',
    ],
    auspiciousDays: 'Mondays, Pradosham, Maha Shivaratri, Navaratri & Karthika Masam',
    sevaProtocol: 'Take a holy dip at Patala Ganga (accessible via ropeway/steps) before Sankalpam; traditional dhoti/saree is required for Garbhalaya Abhishekam.',
    teerthayatraId: 'srisailam-mallikarjuna',
  },
  {
    id: 'guruvayur-krishna',
    name: 'Guruvayur Sree Krishna Swamy Temple',
    sanskritEpithet: 'गुरुवायूर श्रीकृष्ण · Bhuloka Vaikuntham',
    presidingDeity: 'Lord Guruvayurappan (Balagopala / Maha Vishnu)',
    state: 'Kerala',
    region: 'South',
    doshasAddressed: ['Putra / Santana Dosha', 'Kalathra & Shukra Vivaha Dosha', 'Punarphoo / Kemadruma & Chandra Dosha'],
    signaturePujas: [
      'Santana Gopala Archana & Thulabharam Seva',
      'Udayasthamana Puja & Palpayasam Nivedyam',
      'Choroonu (First Rice) & Vivaha Sankalpam',
    ],
    auspiciousDays: 'Ekadashi (Guruvayur Ekadashi), Thursdays, Rohini Nakshatra & Janmashtami',
    sevaProtocol: 'Strict Kerala traditional attire (men in mundu without shirt; women in saree or set-mundu). Devotees bathe in Rudratheertham before Nirmalya Darshan.',
    teerthayatraId: 'guruvayur-krishna',
  },
  {
    id: 'srirangam-ranganathaswamy',
    name: 'Sri Ranganathaswamy Temple, Srirangam',
    sanskritEpithet: 'श्रीरङ्गम् · Foremost of 108 Divya Desams (Koil)',
    presidingDeity: 'Lord Ranganatha (Reclining Vishnu) & Goddess Ranganayaki Thayar',
    state: 'Tamil Nadu',
    region: 'South',
    doshasAddressed: ['Kalathra & Shukra Vivaha Dosha', 'Putra / Santana Dosha', 'Navagraha Dosha'],
    signaturePujas: [
      'Ranganayaki Thayar Sukravara (Friday) Archana',
      'Vishwaroopa Darshan & Sahasranama Archana',
      'Garuda & Sudarshana Chakrathazhwar Seva',
    ],
    auspiciousDays: 'Fridays, Ekadashi (Vaikuntha Ekadashi), Panguni Uthiram & Swati Nakshatra',
    sevaProtocol: 'Bathe at Amma Mandapam on River Cauvery before darshan; visit Chakrathazhwar Sannidhi for removal of obstacles and planetary turbulence.',
    teerthayatraId: 'srirangam-ranganathaswamy',
  },
  {
    id: 'kanaka-durga-vijayawada',
    name: 'Sri Kanaka Durga Temple (Indrakeeladri, Vijayawada)',
    sanskritEpithet: 'इन्द्रकीलाद्रि श्री कनकदुर्गा · Swayambhu Shakti Peetha',
    presidingDeity: 'Goddess Kanaka Durga (Mahishasura Mardini) & Lord Malleswara Swamy',
    state: 'Andhra Pradesh',
    region: 'South',
    doshasAddressed: ['Rahu & Ketu Graha Dosha', 'Bhumi / Vastu & Griha Dosha', 'Angarak Dosha'],
    signaturePujas: [
      'Rahu Kalam Kumkumarchana & Khadgamala Puja',
      'Sri Chakra Navavarana Archana & Chandi Homam',
      'Krishna River Durga Ghat Snanam',
    ],
    auspiciousDays: 'Tuesdays, Fridays, Rahu Kalam, Dasara Sharada Navaratri & Bhavani Deeksha',
    sevaProtocol: 'Bathe at Krishna River Durga Ghat, take darshan of Goddess Kanaka Durga first, then ascend slightly to Sri Malleswara Swamy shrine.',
    teerthayatraId: 'kanaka-durga-vijayawada',
  },
  {
    id: 'udupi-krishna',
    name: 'Udupi Sri Krishna Matha & Kollur Mookambika',
    sanskritEpithet: 'उडुपि श्रीकृष्ण एवं कोल्लूरु मूकाम्बिका · Parashurama Kshetra',
    presidingDeity: 'Lord Balakrishna (Kanakana Kindi) & Goddess Mookambika Devi',
    state: 'Karnataka',
    region: 'South',
    doshasAddressed: ['Putra / Santana Dosha', 'Guru Chandal Dosha', 'Gandmool / Moola Nakshatra Dosha'],
    signaturePujas: [
      'Kanakana Kindi Darshan & Annadanam Seva (Udupi)',
      'Vidyarambham & Chandika Homam (Kollur Mookambika)',
      'Madhwa Sarovara Snanam & Vishnu Sahasranama Parayanam',
    ],
    auspiciousDays: 'Thursdays, Ekadashi, Navaratri, Janmashtami & Moola Nakshatra',
    sevaProtocol: 'Seek darshan of Lord Krishna through the sacred nine-holed Kanakana Kindi window and participate in the sacred midday Annaprasadam at Udupi Bhojana Shala.',
    teerthayatraId: 'udupi-krishna',
  },
  {
    id: 'omkareshwar-jyotirlinga',
    name: 'Sri Omkareshwar & Mamleshwar Jyotirlinga Temple',
    sanskritEpithet: 'ॐकारेश्वर ज्योतिर्लिङ्ग · Sacred Om-Shaped Island on Narmada',
    presidingDeity: 'Lord Omkareshwar & Lord Mamleshwar (Amaleshwar)',
    state: 'Madhya Pradesh',
    region: 'Central',
    doshasAddressed: ['Vish / Shrapit Dosha', 'Pitru Dosha', 'Kala Sarpa Dosha'],
    signaturePujas: [
      'Narmada Parikrama & Abhay Ghat Snanam',
      'Maha Mrityunjaya Japam & Rudrabhishekam',
      'Shrapit & Pitru Shanti Puja on Narmada Banks',
    ],
    auspiciousDays: 'Mondays, Amavasya, Narmada Jayanti, Kartik Purnima & Maha Shivaratri',
    sevaProtocol: 'Traditional pilgrimage requires worshipping both Omkareshwar (Mandhata island) and Mamleshwar (southern Narmada bank) to complete the Jyotirlinga darshan.',
    teerthayatraId: 'omkareshwar-jyotirlinga',
  },
  {
    id: 'tirumala-venkateswara',
    name: 'Tirumala Sri Venkateswara Swamy Temple',
    sanskritEpithet: 'तिरुमला श्रीवेङ्कटेश्वर · Kaliyuga Pratyaksha Daivam',
    presidingDeity: 'Lord Sri Venkateswara (Balaji) & Goddess Padmavathi',
    state: 'Andhra Pradesh',
    region: 'South',
    doshasAddressed: ['Bhumi / Vastu & Griha Shanti Dosha', 'Shani Sade Sati & Dhaiya Dosha', 'Navagraha Dosha'],
    signaturePujas: [
      'Suprabhatam, Kalyanotsavam & Archana Seva',
      'Sri Varaha Swamy Darshan & Swami Pushkarini Snanam',
      'Srinivasa Govinda Namasmarana & Hair Tonsure (Mokku) Seva',
    ],
    auspiciousDays: 'Saturdays, Ekadashi, Shravana Nakshatra & Annual Brahmotsavam',
    sevaProtocol: 'Traditionally bathe at Swami Pushkarini and take darshan of Sri Varaha Swamy first before entering the main Sri Venkateswara sanctum.',
    teerthayatraId: 'tirumala-venkateswara',
  },
];

export const DOSHA_NIVARANA_LIST: DoshaNivaranaItem[] = [
  {
    id: 'kala-sarpa',
    name: 'Kala Sarpa Dosha',
    sanskritName: 'कालसर्प दोष',
    category: 'Serpent & Rahu-Ketu',
    rulingGrahaOrDeity: 'Rahu & Ketu · Lord Shiva & Lord Subrahmanya',
    recommendedSound: 'om-namah-shivaya',
    overview:
      'Formed in a Vedic natal chart (Janma Kundali) when all seven visible planets—Sun, Moon, Mars, Mercury, Jupiter, Venus, and Saturn—are hemmed completely between the lunar nodes Rahu and Ketu. Traditional Jyotisha identifies twelve forms (Ananta through Sheshnag) depending on the houses occupied.',
    traditionalIndications: [
      'Repeated unexpected delays right before major career, marriage, or business milestones',
      'Restless dreams involving serpents, water, or sudden obstacles despite sincere effort',
      'Fluctuating mental peace during Rahu or Ketu Mahadasha / Antardasha periods',
    ],
    shantiMantraSanskrit: 'ॐ नवकुलनागाय विद्महे विषदन्ताय धीमहि । तन्नो सर्पः प्रचोदयात् ॥ ॐ नमः शिवाय ॥',
    shantiMantraTranslit: 'Om Navakulanagaya Vidmahe Vishadantaya Dhimahi | Tanno Sarpah Prachodayat || Om Namah Shivaya ||',
    japaCount: '108 times daily or 18,000 Rahu + 17,000 Ketu japa with Vedic Purohit',
    pujas: [
      {
        name: 'Rahu–Ketu Sarpa Dosha Nivarana Pooja',
        sanskritName: 'राहु–केतु सर्प दोष निवारण पूजा',
        duration: '1.5 to 3 hours',
        auspiciousDays: 'Rahu Kalam, Nag Panchami, Amavasya, Mondays & Shravana month',
        procedureSummary:
          'Sankalpam with silver or panchaloha Naga-Nagini idols, Kalasha Sthapana, Ganapati Puja, Navagraha & Rahu-Ketu Avahanam, Rudrabhishekam, and Purnahuti.',
        samagri: [
          'Silver or copper Naga-Nagini pair',
          'Black sesame (til), black urad & horse gram (kulthi)',
          'Raw milk, bilva leaves & white/blue flowers',
          'Navadhanya packet, coconut, betel leaves & camphor',
        ],
      },
      {
        name: 'Maha Rudrabhishekam & Naga Gayatri Homam',
        sanskritName: 'महारुद्राभिषेक एवं नाग गायत्री होमम्',
        duration: '2 to 4 hours',
        auspiciousDays: 'Pradosham, Maha Shivaratri, Mondays',
        procedureSummary:
          'Recitation of Sri Rudram (Namakam & Chamakam) with Panchamrita abhishekam to Shivalinga followed by 108 ahutis of Naga Gayatri & Maha Mrityunjaya mantra.',
        samagri: [
          'Cow ghee, samidha sticks (Arka & Darbha grass)',
          'Panchamrita (milk, curd, ghee, honey, jaggery)',
          'Fresh Bilva leaves, Vibhuti & Rudraksha',
        ],
      },
    ],
    homeRemedies: [
      'Chant Om Namah Shivaya or Maha Mrityunjaya Mantra 108 times every Monday morning',
      'Offer raw milk and bilva leaves to a Shivalinga on Mondays and Pradosham days',
      'Keep a peaceful peacock feather (Mayura Pankha) in the home altar and recite Shiva Panchakshara Stotram',
    ],
    danamOfferings: [
      'Black urad dal, blue cloth, and coconut to temple priests or needy families on Saturdays',
      'Feed birds and ants with sesame-rice mix; donate Annadanam on Nag Panchami',
    ],
    templeIds: ['srikalahasti', 'trimbakeshwar', 'kukke-subrahmanya', 'mangalnath-ujjain'],
  },
  {
    id: 'kuja-manglik',
    name: 'Kuja / Manglik Dosha',
    sanskritName: 'कुज / मांगलिक दोष',
    category: 'Marriage & Vivaha',
    rulingGrahaOrDeity: 'Mangala (Mars) · Lord Subrahmanya & Lord Hanuman',
    recommendedSound: 'sri-anjaneyam',
    overview:
      'Occurs when Mars (Kuja / Angaraka) occupies the 1st, 2nd (South Indian tradition), 4th, 7th, 8th, or 12th house from Lagna, Moon, or Venus without classical cancellation (Manglik Bhanga). Shastras prescribe pacifying fiery Martian energy into courage, devotion, and marital harmony.',
    traditionalIndications: [
      'Delays in marriage finalization or recurring misunderstandings in married life',
      'Sudden anger, impatience, or heated household disputes during Mars transit / Dasha',
      'Kundali matching showing uncancelled Kuja Dosha imbalance between partners',
    ],
    shantiMantraSanskrit: 'ॐ धरणीगर्भसम्भूतं विद्युत्कान्तिसमप्रभम् । कुमारं शक्तिहस्तं तं मङ्गलं प्रणमाम्यहम् ॥',
    shantiMantraTranslit: 'Om Dharanigarbha Sambhutam Vidyutkanti Samaprabham | Kumaram Shaktihastam Tam Mangalam Pranamamyaham ||',
    japaCount: '10,000 Angaraka Moola Mantra Japa (or 21 times every Tuesday)',
    pujas: [
      {
        name: 'Kuja / Angaraka Shanti Homam & Bhat Puja',
        sanskritName: 'कुज शान्ति होमम् एवं भात पूजा',
        duration: '2 to 3 hours',
        auspiciousDays: 'Tuesdays (Mangalavara), Angaraki Chaturthi, Krittika Nakshatra',
        procedureSummary:
          'Vedic invocation of Angaraka with Khadira (Acacia) samidha, red flowers, and 108/1008 ahutis of Kuja Gayatri; at Mangalnath Ujjain, cooling cooked rice (Bhat) is applied to the Shivalinga.',
        samagri: [
          'Red cloth (Rakta Vastra) & red oleander / hibiscus flowers',
          'Red lentils (Masoor dal) & Toor dal',
          'Khadira wood samidha, cow ghee & red sandalwood (Rakta Chandan)',
          'Copper kalasha, jaggery & betel nuts',
        ],
      },
      {
        name: 'Subrahmanya Abhishekam & Kumbha / Arka Vivaha (when prescribed)',
        sanskritName: 'सुब्रह्मण्य अभिषेक एवं कुम्भ विवाह',
        duration: '1.5 to 2.5 hours',
        auspiciousDays: 'Tuesdays & Skanda Shashti',
        procedureSummary:
          'Worship of Lord Kartikeya (overlord of Mars) with Skanda Sashti Kavacham, or traditional symbolic Kumbha Vivaha before marriage for severe uncancelled Kuja Dosha.',
        samagri: [
          'Panchamrita, Vibhuti & Kumkum',
          'Earthen kalasha (for Kumbha Vivaha) & mango leaves',
          'Turmeric, red flowers & sweet Pongal naivedyam',
        ],
      },
    ],
    homeRemedies: [
      'Recite Hanuman Chalisa or Subrahmanya Bhujangam every Tuesday',
      'Observe Tuesday partial fasting (Ekabhukta) and avoid harsh speech on Tuesdays',
      'Light a sesame or ghee lamp before Lord Hanuman / Lord Murugan at dusk',
    ],
    danamOfferings: [
      'Red masoor/toor dal, jaggery, red cloth, and copper vessel on Tuesdays',
      'Offer sweet boondi or sindoor-chameli oil at a Hanuman temple',
    ],
    templeIds: ['vaitheeswaran-koil', 'mangalnath-ujjain', 'kukke-subrahmanya', 'thirumanancheri'],
  },
  {
    id: 'pitru-dosha',
    name: 'Pitru Dosha',
    sanskritName: 'पितृ दोष',
    category: 'Ancestral & Pitru',
    rulingGrahaOrDeity: 'Pitru Devatas · Lord Vishnu (Gadadhara) & Lord Shiva',
    recommendedSound: 'om-namo-narayanaya',
    overview:
      'Indicated in Jyotisha when Sun or Moon is closely afflicted by Rahu/Ketu or Saturn in the 9th (Bhagya/Pitru) house, or when ancestral rites (Shraddha and Tarpanam) have been neglected across generations. Pitru Shanti honors departed ancestors with gratitude so their blessings protect the lineage.',
    traditionalIndications: [
      'Generational hurdles in progeny, family unity, or unexplained stagnation in ancestral home',
      'Chronic health or financial drain despite steady income and hard work',
      'Recurring dreams of ancestors asking for food, water, or peace',
    ],
    shantiMantraSanskrit: 'ॐ पितृदेवताभ्यो नमः । ॐ नमो भगवते वासुदेवाय । मम पितरः तृप्यन्ताम् ॥',
    shantiMantraTranslit: 'Om Pitru Devatabhyo Namah | Om Namo Bhagavate Vasudevaya | Mama Pitarah Tripyantam ||',
    japaCount: 'Recite Pitru Gayatri 108 times & Bhagavad Gita Chapter 15 on Amavasya',
    pujas: [
      {
        name: 'Narayan Nagbali & Tripindi Shraddha',
        sanskritName: 'नारायण नागबलि एवं त्रिपिण्डी श्राद्ध',
        duration: '1 day (Tripindi) to 3 days (Narayan Nagbali)',
        auspiciousDays: 'Amavasya, Pitru Paksha (Mahalaya), Ashtami, Chaturdashi',
        procedureSummary:
          'Vedic rites performed at sacred river tirthas invoking Lord Brahma, Vishnu, and Maheshwara to liberate unfulfilled ancestral souls and restore harmony to the family lineage.',
        samagri: [
          'Black sesame seeds (Krishna Tila) & Darbha grass (Kusha)',
          'Rice flour / barley flour for Pindas',
          'Ganga jal, honey, cow milk & white flowers',
          'Dhoti, towel, brass vessel & uncooked grains for Brahma-Bhojana',
        ],
      },
      {
        name: 'Thila Homam & Amavasya Tarpanam',
        sanskritName: 'तिल होमम् एवं अमावास्या तर्पणम्',
        duration: '2 hours',
        auspiciousDays: 'Every Amavasya, Mahalaya Amavasya, Solar Ingress (Sankranti)',
        procedureSummary:
          'Offering water mixed with black sesame seeds (Tila Tarpanam) along with Agni Homam for departed ancestors, followed by Vishnu Sahasranama and feeding crows/cows.',
        samagri: [
          'Black sesame, cooked rice & darba pavitram ring',
          'Copper/brass tamra patra plate & water kalasha',
          'Ghee, tulasi leaves & banana leaf for Annadanam',
        ],
      },
    ],
    homeRemedies: [
      'Offer water to the rising Sun (Surya Arghya) daily and bow to living elders with gratitude',
      'Feed crows, cows, and needy elders with sattvic freshly cooked food on every Amavasya',
      'Water a Peepal (Ashvattha) tree on Saturdays and light a ghee lamp beneath it in the evening',
    ],
    danamOfferings: [
      'Annadanam (feeding the hungry), white clothes, black sesame, and cow seva (Go-Danam / Go-Grasa)',
      'Donate clean drinking water or educational books in memory of ancestors',
    ],
    templeIds: ['gaya-vishnupad', 'rameswaram', 'trimbakeshwar'],
  },
  {
    id: 'rahu-ketu',
    name: 'Rahu & Ketu Graha Dosha',
    sanskritName: 'राहु–केतु ग्रह दोष',
    category: 'Serpent & Rahu-Ketu',
    rulingGrahaOrDeity: 'Rahu & Ketu · Goddess Durga & Lord Ganesha',
    recommendedSound: 'durga-mantra',
    overview:
      'Shadow planets (Chaya Grahas) Rahu and Ketu govern karmic desires and spiritual detachment. When poorly placed in 1st/7th, 2nd/8th, or during Rahu–Ketu transits (Peyarchi) and Mahadashas, they can cause confusion, sudden career shifts, or delays in marriage unless balanced through Devi and Ganapati worship.',
    traditionalIndications: [
      'Mental fog, overthinking, sudden fear, or misjudgments during Rahu Dasha',
      'Unexpected detachment, sudden travel/relocation, or subtle health mysteries during Ketu Dasha',
      'Recurring last-minute disruptions in partnerships or overseas plans',
    ],
    shantiMantraSanskrit: 'ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः ॥ ॐ स्रां स्रीं स्रौं सः केतवे नमः ॥',
    shantiMantraTranslit: 'Om Bhram Bhrim Bhraum Sah Rahave Namah || Om Sram Srim Sraum Sah Ketave Namah ||',
    japaCount: '18,000 Rahu Japa & 17,000 Ketu Japa (or 108 times during Rahu Kalam)',
    pujas: [
      {
        name: 'Rahu Kalam Durga Deepam & Milk Abhishekam',
        sanskritName: 'राहु काल दुर्गा दीपम् एवं दुग्धाभिषेक',
        duration: '1 to 2 hours',
        auspiciousDays: 'Tuesdays, Fridays & Sundays during Rahu Kalam',
        procedureSummary:
          'Lighting lemon-cup ghee lamps (Elumichai Deepam) to Goddess Durga during Rahu Kalam and performing milk abhishekam to Rahu Bhagavan (as at Thirunageswaram) alongside Ganapati archana for Ketu.',
        samagri: [
          'Fresh lemons (cut & inverted as lamp cups) & cow ghee',
          'Black gram (for Rahu) & horse gram (for Ketu)',
          'Blue & multi-colored flowers, Durva grass for Ganesha',
          'Raw cow milk & sandalwood paste',
        ],
      },
      {
        name: 'Chandi / Durga Saptashati & Ganapati Homam',
        sanskritName: 'दुर्गा सप्तशती एवं गणपति होमम्',
        duration: '2.5 to 3.5 hours',
        auspiciousDays: 'Ashtami, Navami, Sankashti Chaturthi',
        procedureSummary:
          'Invoking Goddess Durga (Adhi-Devata of Rahu) and Lord Ganesha (Adhi-Devata of Ketu) to transform shadow-node turbulence into sharp intuition and spiritual protection.',
        samagri: [
          'Durva grass (21 blades), modak/jaggery & red hibiscus',
          'Kumkum, turmeric, coconut & silk vastra',
          'Durva & Darbha samidha with pure ghee',
        ],
      },
    ],
    homeRemedies: [
      'Chant Durga Kavacham (for Rahu) and Sankata Nashana Ganesha Stotram (for Ketu)',
      'Keep the southwest and entrance of the home clean, clutter-free, and lit with a lamp at dusk',
      'Offer soaked horse gram or biscuits to stray dogs (traditional Ketu remedy) with kindness',
    ],
    danamOfferings: [
      'Black urad dal, coconut, and blue blanket (for Rahu); horse gram, sesame, and multi-colored cloth (for Ketu)',
    ],
    templeIds: ['srikalahasti', 'thirunageswaram', 'kukke-subrahmanya'],
  },
  {
    id: 'shani-sade-sati',
    name: 'Shani Sade Sati & Dhaiya Dosha',
    sanskritName: 'शनि साढ़ेसाती एवं ढैय्या दोष',
    category: 'Planetary & Graha',
    rulingGrahaOrDeity: 'Shani Bhagavan (Saturn) · Lord Shiva & Lord Hanuman',
    recommendedSound: 'shani-mantra',
    overview:
      'Sade Sati is the 7.5-year transit of Lord Shani across the 12th, 1st, and 2nd signs from one’s natal Moon (Janma Rashi); Ashtama Shani and Ardhashtama Shani (Dhaiya) are 2.5-year transits. Shani is Dharmaraja’s brother—a strict yet fair teacher rewarding discipline, humility, and service.',
    traditionalIndications: [
      'Heavy workload, slow recognition, or delays testing patience and perseverance',
      'Joint/knee fatigue, heavy responsibility toward family, or financial caution periods',
      'Karmic lessons pushing one toward honesty, humility, and structured daily sadhana',
    ],
    shantiMantraSanskrit: 'ॐ नीलाञ्जनसमाभासं रविपुत्रं यमाग्रजम् । छायामार्तण्डसम्भूतं तं नमामि शनैश्चरम् ॥',
    shantiMantraTranslit: 'Om Nilanjana Samabhasam Raviputram Yamagrajam | Chaya Martanda Sambhutam Tam Namami Shanaishcharam ||',
    japaCount: '23,000 Shani Moola Mantra Japa (or 108 times every Saturday)',
    pujas: [
      {
        name: 'Shani Tailabhishekam & Ellu Deepam',
        sanskritName: 'शनि तैलाभिषेक एवं तिल दीपम्',
        duration: '1 to 2 hours',
        auspiciousDays: 'Saturdays, Shani Trayodashi, Shani Amavasya',
        procedureSummary:
          'Bathing the Navagraha Shani vigraha or Swayambhu Shila with pure sesame oil, offering black sesame wrapped in blue cloth as a lamp (Ellu Deepam), and chanting Dasaratha Kruta Shani Stotram.',
        samagri: [
          'Pure black sesame oil (Til Tel) & whole black sesame seeds',
          'Dark blue/black cotton cloth & blue Aparajita flowers',
          'Shami tree leaves (Vanni patra) & iron/clay lamp',
          'Sesame rice (Ellu Sadam) naivedyam',
        ],
      },
      {
        name: 'Sundarakanda Parayanam & Hanuman Vada Mala Seva',
        sanskritName: 'सुन्दरकाण्ड पारायण एवं हनुमत् सेवा',
        duration: '2 to 3 hours',
        auspiciousDays: 'Saturdays & Tuesdays',
        procedureSummary:
          'Because Lord Shani vowed never to trouble sincere devotees of Lord Hanuman, reciting Sundarakanda or Hanuman Chalisa and offering betel-leaf / vada garlands brings swift relief.',
        samagri: [
          'Betel leaf garland (Vethalai Malai) or black-gram vada garland',
          'Sindoor, jasmine oil & tulasi mala',
          'Ghee lamp & jaggery-gram prasadam',
        ],
      },
    ],
    homeRemedies: [
      'Recite Dasaratha Kruta Shani Stotram and Hanuman Chalisa every Saturday evening',
      'Light a sesame-oil diya beneath a Peepal or Shami tree after sunset on Saturdays',
      'Treat elders, workers, and household helpers with deep respect and fair generosity',
    ],
    danamOfferings: [
      'Black sesame, sesame oil, iron utensil, dark blanket, footwear, or meals to laborers and elderly people on Saturdays',
    ],
    templeIds: ['thirunallar', 'shani-shingnapur', 'rameswaram'],
  },
  {
    id: 'sarpa-naga',
    name: 'Sarpa / Naga Dosha',
    sanskritName: 'सर्प / नाग दोष',
    category: 'Serpent & Rahu-Ketu',
    rulingGrahaOrDeity: 'Naga Devatas (Ananta, Vasuki, Subrahmanya)',
    recommendedSound: 'om-saravana-bhava',
    overview:
      'Distinct from full Kala Sarpa Yoga, Sarpa or Naga Dosha arises when Rahu or Ketu afflicts the 5th house (progeny/putra bhava), 7th house (marriage), or Lagna, or from karmic disturbance to serpent groves (Naga Kavu). Propitiating Lord Subrahmanya and the Ashtanagas dissolves this dosha.',
    traditionalIndications: [
      'Delays in childbirth (Putra Dosha) or recurring obstacles in family expansion',
      'Stubborn skin or nervous sensitivities and unexplained delays in domestic harmony',
      'Presence of Rahu/Ketu in 5th or 7th house in natal Kundali',
    ],
    shantiMantraSanskrit: 'ॐ अनन्ताय नमः । ॐ वासुकये नमः । ॐ शरवणभवाय नमः ॥',
    shantiMantraTranslit: 'Om Anantaya Namah | Om Vasukaye Namah | Om Sharavanabhavaya Namah ||',
    japaCount: 'Recite Navanaga Stotram 9 or 21 times on Tuesdays & Shashti',
    pujas: [
      {
        name: 'Ashlesha Bali & Sarpa Samskara',
        sanskritName: 'आश्लेषा बलि एवं सर्प संस्कार',
        duration: '2 hours (Ashlesha Bali) / 2 days (Sarpa Samskara)',
        auspiciousDays: 'Ashlesha (Ayilyam) Nakshatra, Nag Panchami, Subrahmanya Shashti',
        procedureSummary:
          'Sacred drawing of Sarpa Mandala using natural turmeric, rice, and kumkum powders, Vedic invocation of Naga Devatas, Noorum Palum offering, and Subrahmanya Archana.',
        samagri: [
          'Turmeric powder, rice flour, raw milk & tender coconut',
          'Areca nut flowers (Pingara / Kavungu poovu)',
          'Yellow cloth, banana & ghee lamps',
        ],
      },
      {
        name: 'Naga Prathishta (Consecration of Serpent Stone)',
        sanskritName: 'नाग प्रतिष्ठा',
        duration: '2 to 3 hours',
        auspiciousDays: 'Nagula Chavithi, Shashti, Ashlesha Nakshatra',
        procedureSummary:
          'Consecrating a carved stone Naga idol under an Ashvattha (Peepal) and Neem tree union at a temple kshetra with Prana Prathishta mantras.',
        samagri: [
          'Carved granite Naga vigraha (arranged at kshetra)',
          'Panchamrita, turmeric paste, kumkum & yellow thread',
          'Navadhanya & copper kalasha',
        ],
      },
    ],
    homeRemedies: [
      'Chant Navanaga Stotram ("Anantam Vasukim Shesham...") every morning',
      'Offer turmeric-water and milk to Nagadevata shrines on Nagula Chavithi / Nag Panchami',
      'Protect nature, trees, and reptiles—never harm a serpent',
    ],
    danamOfferings: [
      'Donate milk, turmeric, yellow garments, and silver/copper Naga offerings at Subrahmanya temples',
    ],
    templeIds: ['kukke-subrahmanya', 'mannarasala', 'srikalahasti'],
  },
  {
    id: 'navagraha-dosha',
    name: 'Navagraha Dosha',
    sanskritName: 'नवग्रह दोष',
    category: 'Planetary & Graha',
    rulingGrahaOrDeity: 'All Nine Grahas (Surya through Ketu)',
    recommendedSound: 'gayatri-mantra',
    overview:
      'Performed whenever multiple planets are debilitated, combust, retrograde in challenging houses, or during major Dasha-Sandhi (transition between planetary periods). Navagraha Shanti harmonizes all nine cosmic forces together before auspicious milestones like marriage, Griha Pravesh, or new ventures.',
    traditionalIndications: [
      'Multiple simultaneous challenges in health, finances, and career during Dasha Sandhi',
      'Preparation before marriage, housewarming, or starting a new dharmic endeavor',
      'General planetary imbalance across the natal Kundali',
    ],
    shantiMantraSanskrit: 'ॐ ब्रह्मा मुरारिस्त्रिपुरान्तकारी भानुः शशी भूमिसुतो बुधश्च । गुरुश्च शुक्रः शनिराहुकेतवः सर्वे ग्रहाः शान्तिकरा भवन्तु ॥',
    shantiMantraTranslit: 'Om Brahma Muraris Tripurantakari Bhanuh Shashi Bhumisuto Budhashcha | Gurushcha Shukrah Shani Rahu Ketavah Sarve Grahah Shantikara Bhavantu ||',
    japaCount: 'Recite Navagraha Peedahara Stotram daily; 108 Ahutis per Graha in Homam',
    pujas: [
      {
        name: 'Complete Navagraha Shanti Homam',
        sanskritName: 'सम्पूर्ण नवग्रह शान्ति होमम्',
        duration: '2.5 to 4 hours',
        auspiciousDays: 'Sundays, Ekadashi, Purnima, Birthday (Janma Nakshatra)',
        procedureSummary:
          'Kalasha Sthapana with nine colored vastras and nine sacred grains (Navadhanya), Vedic invocation of all nine Grahas with their specific nine samidha woods, and Purnahuti.',
        samagri: [
          'Navadhanya (Wheat, Rice, Toor, Moong, Chickpea, White Bean, Black Sesame, Urad, Horse Gram)',
          'Nine Samidha twigs (Arka, Palasha, Khadira, Apamarga, Peepal, Audumbara, Shami, Durva, Kusha)',
          'Nine colored cloths, pure cow ghee & havan samagri',
        ],
      },
    ],
    homeRemedies: [
      'Recite Adityahridayam or Gayatri Mantra at sunrise—Lord Surya harmonizes the entire Navagraha mandala',
      'Perform 9 clockwise pradakshinas around the Navagraha shrine on birthdays and auspicious days',
    ],
    danamOfferings: [
      'Navadhanya Danam (packet of all 9 sacred grains) with Dakshina and Annadanam',
    ],
    templeIds: ['vaitheeswaran-koil', 'thirunallar', 'thirunageswaram', 'alangudi-guru'],
  },
  {
    id: 'guru-chandal',
    name: 'Guru Chandal Dosha',
    sanskritName: 'गुरु चांडाल दोष',
    category: 'Planetary & Graha',
    rulingGrahaOrDeity: 'Brihaspati (Jupiter) & Rahu · Lord Dakshinamurthy & Lord Vishnu',
    recommendedSound: 'om-namo-venkatesaya',
    overview:
      'Occurs when Jupiter (Guru—significator of wisdom, dharma, teachers, and prosperity) is closely conjoined with Rahu or Ketu. Without mindful grounding, it can create confusion in life direction, skepticism toward mentors, or financial ups and downs; when channeled spiritually, it yields deep unconventional insight.',
    traditionalIndications: [
      'Sudden confusion in major decisions, education hurdles, or strain with mentors/elders',
      'Fluctuations in savings, reputation, or spiritual focus during Jupiter or Rahu periods',
    ],
    shantiMantraSanskrit: 'ॐ देवानां च ऋषीणां च गुरुं काञ्चनसन्निभम् । बुद्धिभूतं त्रिलोकेशं तं नमामि बृहस्पतिम् ॥',
    shantiMantraTranslit: 'Om Devanam Cha Rishinam Cha Gurum Kanchanasannibham | Buddhibhutam Trilokesham Tam Namami Brihaspatim ||',
    japaCount: '19,000 Brihaspati Japa (or 108 times every Thursday)',
    pujas: [
      {
        name: 'Guru Shanti Homam & Dakshinamurthy Archana',
        sanskritName: 'गुरु शान्ति होमम् एवं दक्षिणामूर्ति अर्चना',
        duration: '2 hours',
        auspiciousDays: 'Thursdays (Guruvara), Guru Purnima, Pushya Nakshatra',
        procedureSummary:
          'Invocation of Lord Brihaspati and Sri Dakshinamurthy with Peepal (Ashvattha) samidha, yellow flowers, chickpea garland, and Vishnu Sahasranama parayanam.',
        samagri: [
          'Yellow cloth (Peeta Vastra), turmeric & yellow flowers',
          'Chana dal (chickpeas) & saffron (kesar)',
          'Peepal samidha, ghee & sweet yellow laddu/kesari',
        ],
      },
    ],
    homeRemedies: [
      'Apply a gentle turmeric or saffron tilak on the forehead on Thursdays',
      'Recite Vishnu Sahasranama or Guru Stotram and honor teachers, parents, and elders',
      'Read a few verses of Bhagavad Gita daily to steady the intellect (Buddhi)',
    ],
    danamOfferings: [
      'Donate yellow clothes, chana dal, turmeric, bananas, or books to students and Vedic pathashalas on Thursdays',
    ],
    templeIds: ['alangudi-guru', 'srikalahasti'],
  },
  {
    id: 'nadi-bhakoot',
    name: 'Nadi & Bhakoot Vivaha Dosha',
    sanskritName: 'नाड़ी एवं भकूट विवाह दोष',
    category: 'Marriage & Vivaha',
    rulingGrahaOrDeity: 'Lord Shiva (Mrityunjaya) & Goddess Parvati (Kalyanasundari)',
    recommendedSound: 'maha-mrityunjaya',
    overview:
      'In 36-Guna Ashta Koota Kundali matching, Nadi Dosha (8 points, same Nadi—Adi, Madhya, or Antya) relates to health and progeny vitality, while Bhakoot Dosha (7 points, 6/8 or 2/12 Moon sign axis) relates to emotional and financial harmony. Classical texts specify numerous cancellations (Padabheda, Rashi-lord friendship) and Shanti pujas.',
    traditionalIndications: [
      'Same Nadi or 6/8 / 2/12 Rashi axis appearing in Ashta Koota marriage compatibility',
      'Delays in finding a harmonious partner or restoring warmth in marital life',
    ],
    shantiMantraSanskrit: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् । उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात् ॥',
    shantiMantraTranslit: 'Om Tryambakam Yajamahe Sugandhim Pushtivardhanam | Urvarukamiva Bandhanan Mrityor Mukshiya Mamritat ||',
    japaCount: '11,000 or 1,25,000 Maha Mrityunjaya Japam + Swayamvara Parvati Mantra',
    pujas: [
      {
        name: 'Maha Mrityunjaya & Swayamvara Parvati Homam',
        sanskritName: 'महामृत्युञ्जय एवं स्वयंवर पार्वती होमम्',
        duration: '2.5 to 3.5 hours',
        auspiciousDays: 'Mondays, Fridays, Pradosham & Panchami',
        procedureSummary:
          'Performed prior to or after marriage to invoke Shiva-Shakti grace for longevity, mutual affection, and healthy progeny, paired with Swarna/Anna Danam.',
        samagri: [
          'Two fresh wedding-style flower garlands',
          'Pure cow ghee, milk, honey & bilva leaves',
          'Turmeric, kumkum, mango leaves & red/yellow silk blouse piece',
        ],
      },
    ],
    homeRemedies: [
      'Chant Uma Maheshwara Stotram or Swayamvara Parvati Mantra ("Om Hreem Yoginim Yogini...") daily',
      'Practice shared prayers and evening lamp lighting together as a couple',
    ],
    danamOfferings: [
      'Swarna (symbolic gold), grains (Anna Danam), cow seva (Go-Danam), and clothes to a deserving married couple',
    ],
    templeIds: ['thirumanancheri', 'rameswaram', 'vaitheeswaran-koil'],
  },
  {
    id: 'chandra-kemadruma',
    name: 'Punarphoo / Kemadruma & Chandra Dosha',
    sanskritName: 'चन्द्र / केमद्रुम दोष',
    category: 'Planetary & Graha',
    rulingGrahaOrDeity: 'Chandra (Moon) · Lord Somnath (Shiva) & Goddess Lalita Devi',
    recommendedSound: 'lakshmi-mantram',
    overview:
      'Occurs when the Moon has no planets on either side (Kemadruma) or is closely conjoined with Saturn (Punarphoo) or Rahu/Ketu. Since Moon governs Manas (mind, emotion, peace), Chandra Shanti restores deep emotional calm, intuition, and maternal warmth.',
    traditionalIndications: [
      'Emotional fluctuations, anxiety, or restless sleep especially around Amavasya',
      'Feeling unsupported emotionally despite external achievements',
    ],
    shantiMantraSanskrit: 'ॐ दधिशङ्खतुषाराभं क्षीरोदार्णवसम्भवम् । नमामि शशिनं सोमं शम्भोर्मुकुटभूषणम् ॥',
    shantiMantraTranslit: 'Om Dadhi Shankha Tusharabham Kshirodarnava Sambhavam | Namami Shashinam Somam Shambhor Mukuta Bhushanam ||',
    japaCount: '11,000 Chandra Moola Mantra Japa (or 108 times every Monday)',
    pujas: [
      {
        name: 'Somavara Rudrabhishekam & Chandra Shanti Homam',
        sanskritName: 'सोमवार रुद्राभिषेक एवं चन्द्र शान्ति होमम्',
        duration: '1.5 to 2 hours',
        auspiciousDays: 'Mondays (Somavara), Purnima (Full Moon), Rohini Nakshatra',
        procedureSummary:
          'Lord Shiva wears Chandra upon His crown; offering cool raw milk abhishekam to Shivalinga and reciting Lalita Sahasranama or Sri Suktam brings immediate soothing peace.',
        samagri: [
          'Raw cow milk, white rice & white jasmine/lotus flowers',
          'White cloth, Palasha samidha & cow ghee',
          'Silver coin or white conch (Shankha) on altar',
        ],
      },
    ],
    homeRemedies: [
      'Drink water from a clean silver tumbler and practice gentle Chandra Bhedana / Anulom Vilom pranayama',
      'Seek blessings from mother or maternal elders and avoid wasting water',
      'Recite Sri Suktam or Lalita Sahasranama on Purnima evenings',
    ],
    danamOfferings: [
      'Donate white rice, milk, curd, sugar, and white garments on Mondays or Purnima',
    ],
    templeIds: ['somnath', 'rameswaram'],
  },
  {
    id: 'grahan-dosha',
    name: 'Grahan Dosha (Surya & Chandra Eclipse Dosha)',
    sanskritName: 'ग्रहण दोष (सूर्य / चन्द्र ग्रहण)',
    category: 'Planetary & Graha',
    rulingGrahaOrDeity: 'Surya, Chandra, Rahu & Ketu · Lord Shiva & Lord Surya',
    recommendedSound: 'surya-mantra',
    overview:
      'Formed when Sun (Surya) or Moon (Chandra) is closely conjoined with Rahu or Ketu in the natal chart, or when birth occurs near a solar/lunar eclipse. Surya Grahan Dosha can cloud confidence and fatherly harmony, while Chandra Grahan Dosha can affect peace of mind; classical Grahan Shanti restores radiance and inner clarity.',
    traditionalIndications: [
      'Self-doubt, recurring obstacles with authority figures or career recognition (Surya Grahan)',
      'Overthinking, emotional heaviness, or restless sleep during eclipses and Amavasya (Chandra Grahan)',
      'Sudden drops in vitality or delayed credit for sincere hard work',
    ],
    shantiMantraSanskrit: 'ॐ आदित्याय च सोमाय मङ्गलाय बुधाय च । ॐ ह्रीं सूर्याय नमः । ॐ सों सोमाय नमः ॥',
    shantiMantraTranslit: 'Om Adityaya Cha Somaya Mangalaya Budhaya Cha | Om Hreem Suryaya Namah | Om Som Somaya Namah ||',
    japaCount: '7,000 Surya or 11,000 Chandra Japa + 18,000 Rahu Japa (or 108 times on Sundays/Mondays)',
    pujas: [
      {
        name: 'Grahan Dosha Nivarana Shanti & Rudrabhishekam',
        sanskritName: 'ग्रहण दोष निवारण शान्ति एवं रुद्राभिषेक',
        duration: '2 to 3 hours',
        auspiciousDays: 'Sundays (for Surya Grahan), Mondays (for Chandra Grahan), Sankranti & Post-Eclipse Snanam',
        procedureSummary:
          'Holy river/theertha snanam, Kalasha Sthapana with Surya/Chandra and Rahu/Ketu pratimas, Adityahridayam & Sri Rudram chanting, milk/water abhishekam to Shivalinga, and Graha Shanti Homam.',
        samagri: [
          'Copper kalasha, wheat (for Surya) or white rice (for Chandra)',
          'Black sesame, urad dal & coconut (for Rahu–Ketu)',
          'Arka & Palasha samidha sticks, pure cow ghee & red/white flowers',
          'Raw cow milk, bilva leaves & sandalwood paste',
        ],
      },
    ],
    homeRemedies: [
      'Offer Surya Arghya (water from a copper vessel) at sunrise while reciting Gayatri Mantra or Adityahridayam',
      'Chant Om Namah Shivaya and Maha Mrityunjaya Mantra peacefully during solar and lunar eclipses',
      'Respect both parents daily and take a purifying bath immediately after any eclipse concludes',
    ],
    danamOfferings: [
      'Wheat, jaggery, and copper vessel on Sundays (Surya Grahan); white rice, milk, and silver/white cloth on Mondays (Chandra Grahan)',
      'Black urad, sesame, and Annadanam after eclipse',
    ],
    templeIds: ['srikalahasti', 'somnath', 'rameswaram', 'thirunageswaram'],
  },
  {
    id: 'putra-dosha',
    name: 'Putra / Santana Dosha (Progeny Blessings)',
    sanskritName: 'पुत्र / सन्तान दोष निवारण',
    category: 'Ancestral & Pitru',
    rulingGrahaOrDeity: 'Lord Balagopala (Santana Gopala), Lord Subrahmanya & Pitru Devatas',
    recommendedSound: 'sri-krishna-govind',
    overview:
      'Indicated in Vedic Jyotisha when the 5th house (Putra Bhava), 5th lord, or Jupiter (Putrakaraka) is afflicted by malefics, Sarpa Yoga, or Pitru Dosha. Traditional Santana Gopala and Naga-Subrahmanya worship removes unseen karmic blocks and invokes divine grace for healthy, virtuous progeny.',
    traditionalIndications: [
      'Prolonged delays or medical/unexplained hurdles in conceiving children',
      '5th house affliction by Rahu, Ketu, or Saturn in either spouse’s Kundali',
      'Family vows to Kuladevata or Naga Devatas left unfulfilled across generations',
    ],
    shantiMantraSanskrit: 'ॐ देवकीसुत गोविन्द वासुदेव जगत्पते । देहि मे तनयं कृष्ण त्वामहं शरणं गतः ॥',
    shantiMantraTranslit: 'Om Devakisuta Govinda Vasudeva Jagatpate | Dehi Me Tanayam Krishna Tvamaham Sharanam Gatah ||',
    japaCount: '108 times daily together as a couple (or 1,00,000 Santana Gopala Purascharana)',
    pujas: [
      {
        name: 'Santana Gopala Homam & Archana',
        sanskritName: 'सन्तान गोपाल होमम् एवं अर्चना',
        duration: '2.5 to 3.5 hours',
        auspiciousDays: 'Thursdays, Rohini Nakshatra, Ekadashi & Janmashtami',
        procedureSummary:
          'Invocation of Lord Balakrishna with Santana Gopala Yantra, milk-butter-tulasi abhishekam, 1,008 ahutis of Santana Gopala Mantra, and offering butter-sugar (Makhan-Mishri) prasadam to the couple.',
        samagri: [
          'Santana Gopala brass idol or Yantra & fresh Tulasi leaves',
          'Unsalted white butter (Makhan), rock sugar (Mishri) & cow milk',
          'Yellow silk cloth, turmeric, sandalwood & yellow flowers',
          'Peepal samidha, cow ghee & dry fruits for Purnahuti',
        ],
      },
      {
        name: 'Uruli Kamazhthal & Ashlesha Bali (if Sarpa-linked)',
        sanskritName: 'उरुलि कमळ्तल् एवं आश्लेषा बलि',
        duration: '2 hours',
        auspiciousDays: 'Ayilyam (Ashlesha) Nakshatra & Subrahmanya Shashti',
        procedureSummary:
          'Traditional vow of placing an inverted bell-metal vessel (Uruli) before Lord Nagaraja at Mannarasala or performing Ashlesha Bali at Kukke Subrahmanya.',
        samagri: [
          'Bronze Uruli vessel (available at temple counter), turmeric & milk',
          'Tender coconut, banana & yellow cotton cloth',
        ],
      },
    ],
    homeRemedies: [
      'Both spouses recite Santana Gopala Mantra 21 or 108 times together every morning before a lamp',
      'Feed cows with soaked chickpeas (chana dal) and jaggery on Thursdays and care for young children kindly',
      'Offer fresh butter and Tulasi to Balakrishna on Thursdays and Ekadashi',
    ],
    danamOfferings: [
      'Donate milk, nutritious food, books, or clothes to orphanages and expectant mothers; sponsor temple Annadanam',
    ],
    templeIds: ['guruvayur-krishna', 'mannarasala', 'kukke-subrahmanya', 'rameswaram', 'udupi-krishna'],
  },
  {
    id: 'gandmool-dosha',
    name: 'Gandmool / Moola Nakshatra Dosha',
    sanskritName: 'गण्डमूल / मूल नक्षत्र दोष',
    category: 'Planetary & Graha',
    rulingGrahaOrDeity: 'Nakshatra Devatas (Mercury & Ketu Junction) · Lord Shiva & Goddess Parvati',
    recommendedSound: 'om',
    overview:
      'Occurs when a child is born with the Moon in one of the six Gandmool Nakshatras—Ashwini, Ashlesha, Magha, Jyeshtha, Moola, or Revati—marking sensitive junctions (Gandanta) between water and fire signs. Performing traditional Gandmool Shanti on the 27th day (or later in life if missed) harmonizes health, parents’ well-being, and destiny.',
    traditionalIndications: [
      'Birth in Ashwini, Ashlesha, Magha, Jyeshtha, Moola, or Revati Nakshatra (especially critical padas)',
      'Childhood health sensitivity or turbulent transitions during Ketu / Mercury periods when left unpacified',
    ],
    shantiMantraSanskrit: 'ॐ नक्षत्रदेवताभ्यो नमः । ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् । उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात् ॥',
    shantiMantraTranslit: 'Om Nakshatra Devatabhyo Namah | Om Tryambakam Yajamahe Sugandhim Pushtivardhanam | Urvarukamiva Bandhanan Mrityor Mukshiya Mamritat ||',
    japaCount: '27,000 Nakshatra / Maha Mrityunjaya Japa (performed during 27-Herb Shanti Puja)',
    pujas: [
      {
        name: 'Saptavimshati (27-Well & 27-Leaf) Gandmool Shanti Puja',
        sanskritName: 'सप्तविंशति गण्डमूल शान्ति विधानम्',
        duration: '3 to 4 hours',
        auspiciousDays: '27th day after birth when the same Nakshatra returns, or any returning Janma Nakshatra',
        procedureSummary:
          'Water collected from 27 sacred sources (or Ganga/theertha water), leaves of 27 auspicious trees, and 27 medicinal herbs are sanctified in a perforated pot (Sahasra-dhara) for sacred Abhishekam of the native and parents, followed by Nakshatra & Rudra Homam.',
        samagri: [
          'Saptavimshati Aushadhi (27 herbs & 27 leaves packet) & Ganga jal',
          'Copper kalasha with perforated abhishekam vessel, Navadhanya & Panchagavya',
          'White/yellow new clothes, coconut, cow ghee & black sesame',
        ],
      },
    ],
    homeRemedies: [
      'Worship the specific ruling tree and deity of one’s Janma Nakshatra on every monthly Nakshatra return',
      'Recite Ganesha Atharvashirsha and Maha Mrityunjaya Mantra 11 times daily',
      'Perform Chaya Patra Danam (looking into a bowl of ghee/sesame oil before donating it) on birthdays',
    ],
    danamOfferings: [
      'Donate green moong (for Mercury Nakshatras), sesame/blanket (for Ketu Nakshatras), ghee, and Annadanam to Vedic scholars',
    ],
    templeIds: ['srisailam-mallikarjuna', 'rameswaram', 'udupi-krishna', 'mangalnath-ujjain'],
  },
  {
    id: 'shrapit-dosha',
    name: 'Vish / Shrapit Dosha (Shani–Rahu / Shani–Chandra)',
    sanskritName: 'विष / श्रापित दोष निवारण',
    category: 'Planetary & Graha',
    rulingGrahaOrDeity: 'Shani, Rahu & Chandra · Lord Shiva (Mahamrityunjaya) & Lord Hanuman',
    recommendedSound: 'maha-mrityunjaya',
    overview:
      'Shrapit Yoga forms when Saturn (Shani) and Rahu conjoin or mutually aspect in the Kundali, while Vish Yoga occurs when Saturn and Moon unite closely. Both create heavy karmic tests, emotional fatigue, or delayed fruits of effort—transformed into deep resilience through Rudra, Shani, and Hanuman worship.',
    traditionalIndications: [
      'Feeling blocked despite strong talent, or sudden reversals right when success is near',
      'Deep melancholy, over-responsibility, or chronic family/financial heaviness during Shani or Rahu periods',
    ],
    shantiMantraSanskrit: 'ॐ शं शनैश्चराय नमः । ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः । ॐ हौं जूं सः ॐ भूर्भुवः स्वः त्र्यम्बकं यजामहे ॥',
    shantiMantraTranslit: 'Om Sham Shanaishcharaya Namah | Om Bhram Bhrim Bhraum Sah Rahave Namah | Om Haum Jum Sah Tryambakam Yajamahe ||',
    japaCount: '108 times each on Saturdays + Rudra Namakam Chamakam chanting',
    pujas: [
      {
        name: 'Shrapit Dosha Nivarana & Maha Mrityunjaya Rudrabhishekam',
        sanskritName: 'श्रापित दोष निवारण एवं महामृत्युञ्जय रुद्राभिषेक',
        duration: '2.5 to 3.5 hours',
        auspiciousDays: 'Shani Amavasya, Shani Trayodashi, Pradosham & Shravana Saturdays',
        procedureSummary:
          'Combined pacification of Saturn and Rahu through Tailabhishekam, raw milk + black sesame Rudrabhishekam to Jyotirlinga, and Maha Mrityunjaya Homam with Shami & Durva samidha.',
        samagri: [
          'Sesame oil, black sesame, black urad dal & raw cow milk',
          'Shami leaves, Durva grass, Bilva patra & blue flowers',
          'Dark blue cloth, iron lamp & cow ghee',
        ],
      },
    ],
    homeRemedies: [
      'Offer water mixed with a few drops of milk and black sesame to a Peepal tree on Saturdays',
      'Recite Sundarakanda or Bajrang Baan / Hanuman Chalisa every Tuesday and Saturday dusk',
      'Feed cooked rice mixed with curd or sesame to crows, dogs, and cows with compassion',
    ],
    danamOfferings: [
      'Donate sesame oil, black urad, warm blankets, footwear, and freshly cooked food to elderly or underprivileged workers on Saturdays',
    ],
    templeIds: ['thirunallar', 'trimbakeshwar', 'omkareshwar-jyotirlinga', 'srikalahasti', 'shani-shingnapur'],
  },
  {
    id: 'angarak-dosha',
    name: 'Angarak Dosha (Mars–Rahu / Mars–Ketu Yoga)',
    sanskritName: 'अङ्गारक दोष (मङ्गल–राहु योग)',
    category: 'Planetary & Graha',
    rulingGrahaOrDeity: 'Mangala (Mars) & Rahu/Ketu · Lord Hanuman, Lord Kartikeya & Goddess Durga',
    recommendedSound: 'sri-anjaneyam',
    overview:
      'Formed when fiery Mars (Angaraka) conjoins amplifying Rahu or Ketu in any house of the horoscope. Unchecked, it can manifest as impulsiveness, accidents, litigation, or sudden conflicts; when disciplined via cooling worship and devotion, it turns into extraordinary courage and leadership.',
    traditionalIndications: [
      'Sudden temper flare-ups, impulsive financial/career risks, or property/legal disputes',
      'Blood-pressure, heat-related sensitivity, or sharp clashes with siblings/partners during Mars or Rahu Dasha',
    ],
    shantiMantraSanskrit: 'ॐ अङ्गारकाय विद्महे शक्तिहस्ताय धीमहि । तन्नो भौमः प्रचोदयात् ॥ ॐ हं हनुमते रुद्रात्मकाय हुं फट् ॥',
    shantiMantraTranslit: 'Om Angarakaya Vidmahe Shaktihastaya Dhimahi | Tanno Bhaumah Prachodayat || Om Ham Hanumate Rudratmakaya Hum Phat ||',
    japaCount: '10,000 Mangala Japa + 18,000 Rahu Japa (or Hanuman Chalisa 7 times on Tuesdays)',
    pujas: [
      {
        name: 'Angarak Dosha Shanti Homam & Bhat Puja',
        sanskritName: 'अङ्गारक दोष शान्ति होमम् एवं भात पूजा',
        duration: '2 to 3 hours',
        auspiciousDays: 'Tuesdays, Angaraki Chaturthi & Skanda Shashti',
        procedureSummary:
          'Cooling Bhat Puja (cooked rice paste lepanam) to Mangalnath Shivalinga or Angaraka & Rahu combined Homam using Khadira and Durva samidha, followed by Hanuman Sindoor & Subrahmanya abhishekam.',
        samagri: [
          'Red lentils (Masoor dal), black urad, red sandalwood & cooling curd/rice',
          'Khadira & Durva samidha, red hibiscus flowers & jasmine oil',
          'Copper kalasha, jaggery & sindoor',
        ],
      },
    ],
    homeRemedies: [
      'Recite Hanuman Chalisa and Rinamochaka Mangala Stotram every Tuesday morning',
      'Wear calm breathing discipline—pause 10 breaths before speaking during moments of anger',
      'Offer sweet jaggery-chana or cool buttermilk to birds and travelers in summer',
    ],
    danamOfferings: [
      'Red masoor dal, jaggery, red cloth, copper item, and sweet boondi at Hanuman or Subrahmanya temples on Tuesdays',
    ],
    templeIds: ['mangalnath-ujjain', 'vaitheeswaran-koil', 'kanaka-durga-vijayawada', 'srikalahasti', 'kukke-subrahmanya'],
  },
  {
    id: 'kalathra-dosha',
    name: 'Kalathra & Shukra Vivaha Delay Dosha',
    sanskritName: 'कलत्र एवं शुक्र विवाह दोष',
    category: 'Marriage & Vivaha',
    rulingGrahaOrDeity: 'Shukra (Venus) & 7th House Lord · Goddess Parvati (Kokilambal) & Goddess Mahalakshmi',
    recommendedSound: 'lakshmi-mantram',
    overview:
      'Arises when the 7th house (Kalathra Bhava), 7th lord, or Venus (Shukra—significator of love, marriage, and harmony) is debilitated, combust, or afflicted by Saturn/Rahu/Ketu. Propitiating Goddess Parvati, Lord Kalyanasundareswarar, and Shukra Bhagavan removes marriage delays and nurtures lifelong conjugal grace.',
    traditionalIndications: [
      'Repeated near-finalized marriage proposals falling through at the last minute',
      'Emotional distance, lack of harmony, or delayed auspicious wedding muhurta',
    ],
    shantiMantraSanskrit: 'ॐ ह्रीं योगिनीं योगिनी योगेश्वरी योगभयङ्करी सकलस्थावरजङ्गमस्य मुखहृदयं मम वशमाकर्षयाकर्षय स्वाहा ॥',
    shantiMantraTranslit: 'Om Hreem Yoginim Yogini Yogeshwari Yogabhayankari Sakala Sthavara Jangamasya Mukha Hridayam Mama Vasham Akarshaya Akarshaya Svaha ||',
    japaCount: '16,000 Shukra Japa or 108 times daily Swayamvara Parvati / Katyayani Mantra on Fridays',
    pujas: [
      {
        name: 'Swayamvara Parvati Homam & Vivaha Prarthana Archana',
        sanskritName: 'स्वयंवर पार्वती होमम् एवं विवाह प्रार्थना अर्चना',
        duration: '2 to 3 hours',
        auspiciousDays: 'Fridays (Shukravara), Mondays, Pradosham, Panchami & Panguni Uthiram',
        procedureSummary:
          'Offering twin flower garlands to Lord Kalyanasundareswarar & Goddess Kokilambal (or Goddess Ranganayaki / Mahalakshmi), chanting Swayamvara Parvati and Katyayani mantras, and performing Shukra Shanti with Audumbara samidha.',
        samagri: [
          'Two fresh jasmine/rose wedding garlands & white silk vastra',
          'White kidney beans (Mochai / Avare), white rice, curd & sugar candy',
          'Turmeric, kumkum, bangles, Audumbara samidha & cow ghee',
        ],
      },
    ],
    homeRemedies: [
      'Recite Katyayani Mantra ("Katyayani Mahamaye...") or Lalita Sahasranama every Friday evening',
      'Light two cow-ghee lamps facing east on Fridays and offer fragrant white jasmine flowers to Devi',
      'Honor women in the family and keep the bedroom/home clean, bright, and fragrant',
    ],
    danamOfferings: [
      'Donate white clothes, rice, ghee, fragrant flowers, or contribute toward the wedding of an underprivileged bride (Kanyadanam seva)',
    ],
    templeIds: ['thirumanancheri', 'srirangam-ranganathaswamy', 'guruvayur-krishna', 'alangudi-guru'],
  },
  {
    id: 'vastu-dosha',
    name: 'Bhumi / Vastu & Griha Shanti Dosha',
    sanskritName: 'भूमि / वास्तु एवं गृह शान्ति दोष',
    category: 'Planetary & Graha',
    rulingGrahaOrDeity: 'Vastu Purusha · Lord Ganesha, Lord Narasimha & Goddess Durga',
    recommendedSound: 'om-gam-ganapataye',
    overview:
      'Occurs when a home, shop, or ancestral plot has directional elemental imbalances (such as blocked Northeast Ishanya water zone, kitchen/fire in Northeast, or unresolved land history). Vedic Vastu Shanti harmonizes the Pancha Mahabhutas (Earth, Water, Fire, Air, Space) without demolition, bringing serenity and abundance.',
    traditionalIndications: [
      'Unexplained heaviness, sleeplessness, or frequent minor quarrels specifically inside a new residence',
      'Recurring unexpected repair expenses or stalled prosperity after moving into a property',
    ],
    shantiMantraSanskrit: 'ॐ वास्तुपुरुषाय विद्महे योगमूर्तये धीमहि । तन्नो वास्तुः प्रचोदयात् ॥ ॐ श्रीं ह्रीं क्लीं वास्तुपुरुषाय नमः ॥',
    shantiMantraTranslit: 'Om Vastupurushaya Vidmahe Yogamurtaye Dhimahi | Tanno Vastuh Prachodayat || Om Shreem Hreem Kleem Vastupurushaya Namah ||',
    japaCount: '108 Ahutis of Vastu Purusha Mantra + Ganapati & Sudarshana Homam',
    pujas: [
      {
        name: 'Vastu Purusha Shanti & Sudarshana Narasimha Homam',
        sanskritName: 'वास्तु पुरुष शान्ति एवं सुदर्शन नरसिंह होमम्',
        duration: '3 to 4 hours',
        auspiciousDays: 'Griha Pravesh Muhurta, Ekadashi, Swati Nakshatra, Thursdays & Mondays',
        procedureSummary:
          'Ganapati Puja, Punyahavachanam (sanctification of every room with Kalasha water), Vastu Mandala worship with 45 Devatas, Navagraha & Sudarshana Homam, and symbolic installation of Vastu Pratima.',
        samagri: [
          'Copper Vastu Purusha pratima, Navaratna/Navadhanya & Kalasha',
          'Mango leaves, turmeric, kumkum, cow milk (for boiling) & Ganga jal',
          'Pure cow ghee, mango/peepal samidha, camphor & dhoop',
        ],
      },
    ],
    homeRemedies: [
      'Keep the Northeast (Ishanya) corner clutter-free, bright, and dedicated to prayer or clean water',
      'Light a cow-ghee lamp and natural dhoop/camphor every morning and dusk while playing sacred chants',
      'Install a sacred Swastika / Om with turmeric-kumkum at the main threshold on auspicious days',
    ],
    danamOfferings: [
      'Feed cows (Go-Puja) and offer Annadanam to priests, builders, and needy neighbors after Griha Shanti',
    ],
    templeIds: ['srisailam-mallikarjuna', 'kanaka-durga-vijayawada', 'srirangam-ranganathaswamy', 'tirumala-venkateswara'],
  },
];
