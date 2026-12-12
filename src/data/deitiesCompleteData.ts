import type { Deity, SoundPreset } from '../types';

export type DeityCategory =
  | 'Trimurti & Cosmic'
  | 'Adi Shakti & Devi'
  | 'Vaishnava & Avatars'
  | 'Shaiva & Guardians'
  | 'Vedic & Navagraha';

export interface CompleteDeityProfile {
  deity: Deity;
  fullName: string;
  sanskritName: string;
  title: string;
  category: DeityCategory;
  epithets: string[];
  tattvaAndDomain: string;
  abode: string;
  familyAndLineage: string;
  avatarsOrForms: string[];
  moolaMantra: {
    devanagari: string;
    transliteration: string;
    meaning: string;
  };
  gayatriMantra: {
    devanagari: string;
    transliteration: string;
  };
  sacredDay: string;
  majorFestivals: string[];
  sacredOfferings: {
    flowers: string;
    naivedyam: string;
    sacredItems: string;
  };
  majorTemples: string[];
  scripturalSources: string[];
  spiritualBenefits: string;
  recommendedSound: SoundPreset;
}

export const DEITY_CATEGORIES: Array<'All' | DeityCategory> = [
  'All',
  'Trimurti & Cosmic',
  'Adi Shakti & Devi',
  'Vaishnava & Avatars',
  'Shaiva & Guardians',
  'Vedic & Navagraha',
];

export const COMPLETE_DEITY_PROFILES: Record<Deity, CompleteDeityProfile> = {
  Shiva: {
    deity: 'Shiva',
    fullName: 'Lord Mahadeva Shiva',
    sanskritName: 'भगवान् महादेव शिवः',
    title: 'Adiyogi · Destroyer of Ignorance · Sovereign of Stillness',
    category: 'Trimurti & Cosmic',
    epithets: ['Mahadeva', 'Neelakantha', 'Nataraja', 'Chandrashekhara', 'Pashupatinath', 'Vishwanatha'],
    tattvaAndDomain:
      'Supreme Consciousness (Shiva Tattva) within the Trimurti governing cosmic dissolution, renewal, yoga, meditation, and liberation (Moksha).',
    abode: 'Mount Kailash (Kailasa Parvata)',
    familyAndLineage: 'Consort: Maa Parvati (Adi Shakti); Sons: Lord Ganesha & Lord Kartikeya (Murugan); Devoted Attendant: Nandi',
    avatarsOrForms: ['Nataraja', 'Dakshinamurthy', 'Ardhanarishvara', 'Kala Bhairava', 'Veerabhadra', '12 Jyotirlingas'],
    moolaMantra: {
      devanagari: 'ॐ नमः शिवाय',
      transliteration: 'Om Namah Shivaya',
      meaning: 'I bow in surrender to the auspicious, pure consciousness that is Lord Shiva.',
    },
    gayatriMantra: {
      devanagari: 'ॐ तत्पुरुषाय विद्महे महादेवाय धीमहि तन्नो रुद्रः प्रचोदयात्',
      transliteration: 'Om Tatpurushaya Vidmahe Mahadevaya Dhimahi Tanno Rudrah Prachodayat',
    },
    sacredDay: 'Monday (Somavara) & Pradosham (13th lunar day)',
    majorFestivals: ['Maha Shivaratri', 'Shravana Somavara', 'Kartika Masa', 'Arudra Darshanam'],
    sacredOfferings: {
      flowers: 'Bilva (Bael) trifoliate leaves, Datura, Arka (Madar), White Jasmine',
      naivedyam: 'Panchamrit, raw cow milk, tender coconut, white rice kheer, fruits',
      sacredItems: 'Vibhuti (sacred ash), Rudraksha, Ganga Jal, Sandalwood paste',
    },
    majorTemples: [
      'Kashi Vishwanath (Varanasi)',
      'Somnath (Gujarat)',
      'Mallikarjuna Srisailam (AP)',
      'Kedarnath (Uttarakhand)',
      'Ramanathaswamy Rameswaram (TN)',
      'Arunachaleswarar Tiruvannamalai (TN)',
    ],
    scripturalSources: ['Yajurveda (Sri Rudram)', 'Shiva Purana', 'Linga Purana', 'Shvetashvatara Upanishad', 'Shiva Mahimna Stotra'],
    spiritualBenefits:
      'Cultivates fearless inner stillness, dissolves past karmic impressions, awakens meditative clarity, and grants spiritual liberation.',
    recommendedSound: 'om-namah-shivaya',
  },

  Vishnu: {
    deity: 'Vishnu',
    fullName: 'Lord Maha Vishnu (Narayana)',
    sanskritName: 'भगवान् महाविष्णुः (नारायणः)',
    title: 'Preserver of the Cosmos · Protector of Dharma',
    category: 'Trimurti & Cosmic',
    epithets: ['Narayana', 'Hari', 'Padmanabha', 'Madhusudana', 'Anantashayana', 'Vaikunthanatha'],
    tattvaAndDomain:
      'All-pervading Preserver within the Trimurti who sustains cosmic order (Rta and Dharma) and descends in every Yuga to protect righteousness.',
    abode: 'Vaikuntha Loka & Ksheera Sagara (Ocean of Milk upon Adishesha)',
    familyAndLineage: 'Consort: Goddess Mahalakshmi (Sri Devi & Bhu Devi); Navel Lotus: Lord Brahma; Vahana: Garuda',
    avatarsOrForms: ['Dashavatara (Matsya, Kurma, Varaha, Narasimha, Vamana, Parashurama, Rama, Krishna, Buddha/Balarama, Kalki)'],
    moolaMantra: {
      devanagari: 'ॐ नमो नारायणाय',
      transliteration: 'Om Namo Narayanaya',
      meaning: 'I offer my complete salutations to Lord Narayana, the supreme refuge of all beings.',
    },
    gayatriMantra: {
      devanagari: 'ॐ नारायणाय विद्महे वासुदेवाय धीमहि तन्नो विष्णुः प्रचोदयात्',
      transliteration: 'Om Narayanaya Vidmahe Vasudevaya Dhimahi Tanno Vishnuh Prachodayat',
    },
    sacredDay: 'Thursday (Guruvara) & Ekadashi (11th lunar day)',
    majorFestivals: ['Vaikunta Ekadashi', 'Devshayani & Devutthana Ekadashi', 'Ananta Chaturdashi', 'Satyanarayana Purnima'],
    sacredOfferings: {
      flowers: 'Fresh Tulasi (Holy Basil) leaves, Lotus, Champaka, Parijata, Yellow Marigold',
      naivedyam: 'Payasam / Kheer, Panchamrit, Poha, Sooji Halwa, Yellow fruits',
      sacredItems: 'Gopichandan, Pitambara (yellow silk), Dakshinavarti Shankha, Camphor',
    },
    majorTemples: [
      'Sri Ranganathaswamy (Srirangam)',
      'Badrinath Dham (Uttarakhand)',
      'Sri Padmanabhaswamy (Thiruvananthapuram)',
      'Tirumala Tirupati (AP)',
      'Guruvayur (Kerala)',
      '108 Divya Desams',
    ],
    scripturalSources: ['Rigveda (Vishnu Suktam)', 'Vishnu Purana', 'Shrimad Bhagavatam', 'Vishnu Sahasranama (Mahabharata)'],
    spiritualBenefits:
      'Bestows inner peace, stability, auspiciousness in family life, protection from adversity, and steadfast devotion.',
    recommendedSound: 'om-namo-narayanaya',
  },

  Brahma: {
    deity: 'Brahma',
    fullName: 'Lord Chaturmukha Brahma',
    sanskritName: 'भगवान् चतुर्मुख ब्रह्मा',
    title: 'Vedic Creator · Guardian of the Four Vedas & Cosmic Wisdom',
    category: 'Trimurti & Cosmic',
    epithets: ['Pitamaha (Grandfather)', 'Hiranyagarbha', 'Prajapati', 'Chaturmukha', 'Vedanatha', 'Kamalasana'],
    tattvaAndDomain:
      'Creator aspect of the Trimurti whose four faces represent the four Vedas (Rig, Yajur, Sama, Atharva) and the four Yugas of cosmic time.',
    abode: 'Satyaloka (Brahmaloka) — highest celestial realm of truth',
    familyAndLineage: 'Consort: Goddess Saraswati (Vagdevi) & Gayatri; Mind-born Sons: Saptarishis, Narada Muni, Sanatkumaras',
    avatarsOrForms: ['Hiranyagarbha (Golden Cosmic Womb)', 'Prajapati', 'Chaturmukha Vidhata'],
    moolaMantra: {
      devanagari: 'ॐ नमो ब्रह्मणे',
      transliteration: 'Om Namo Brahmane',
      meaning: 'Salutations to Lord Brahma, the source of sacred Vedic knowledge and creation.',
    },
    gayatriMantra: {
      devanagari: 'ॐ वेदात्मने विद्महे हिरण्यगर्भाय धीमहि तन्नो ब्रह्म प्रचोदयात्',
      transliteration: 'Om Vedatmane Vidmahe Hiranyagarbhaya Dhimahi Tanno Brahma Prachodayat',
    },
    sacredDay: 'Brahma Muhurta (daily pre-dawn) & Kartika Purnima',
    majorFestivals: ['Kartika Purnima (Pushkar Mela)', 'Vasant Panchami', 'Vastu & Griha Pravesh Pujas'],
    sacredOfferings: {
      flowers: 'Pink & White Lotus, Marigold, White Jasmine',
      naivedyam: 'Sweet rice kheer, honey, cow ghee, seasonal fruits',
      sacredItems: 'Sacred Akshamala (rosary), Kamandalu water, Vedic texts, Sandalwood',
    },
    majorTemples: [
      'Jagatpita Brahma Mandir (Pushkar, Rajasthan)',
      'Asotra Brahma Temple (Barmer, Rajasthan)',
      'Thirupattur Brahmapureeswarar (Tamil Nadu)',
      'Kumbakonam Brahma Shrine (Tamil Nadu)',
    ],
    scripturalSources: ['Rigveda (Hiranyagarbha Suktam)', 'Brahma Purana', 'Brahmanda Purana', 'Padma Purana'],
    spiritualBenefits:
      'Awakens creative brilliance, clarity in Vedic study, auspicious beginnings in new ventures, and harmony in architectural spaces.',
    recommendedSound: 'om',
  },

  Krishna: {
    deity: 'Krishna',
    fullName: 'Lord Shri Krishna (Yogeshwara)',
    sanskritName: 'भगवान् श्रीकृष्णः (योगेश्वरः)',
    title: 'Purna Avatar · Speaker of Bhagavad Gita · Lord of Prema Bhakti',
    category: 'Vaishnava & Avatars',
    epithets: ['Govinda', 'Gopala', 'Vasudeva', 'Muralidhara', 'Madhava', 'Parthasarathi', 'Dwarkadhish'],
    tattvaAndDomain:
      'Eighth and complete incarnation (Purna Avatar) of Lord Vishnu revealing the unity of Bhakti, Karma, and Jnana Yoga through the Bhagavad Gita.',
    abode: 'Goloka Vrindavan, Mathura & Golden Dwarka',
    familyAndLineage: 'Divine Consorts: Shri Radha Rani (Hladini Shakti) & Devi Rukmini; Parents: Devaki-Vasudeva & Yashoda-Nanda; Brother: Balarama',
    avatarsOrForms: ['Bala Gopala (Laddu Gopal)', 'Venugopala', 'Govardhanadhari', 'Parthasarathi', 'Vishwaroopa', 'Dwarkadhish'],
    moolaMantra: {
      devanagari: 'ॐ नमो भगवते वासुदेवाय',
      transliteration: 'Om Namo Bhagavate Vasudevaya',
      meaning: 'I surrender to the Supreme Lord Vasudeva who dwells within all beings.',
    },
    gayatriMantra: {
      devanagari: 'ॐ देवकीनन्दनाय विद्महे वासुदेवाय धीमहि तन्नो कृष्णः प्रचोदयात्',
      transliteration: 'Om Devakinandanaya Vidmahe Vasudevaya Dhimahi Tanno Krishnah Prachodayat',
    },
    sacredDay: 'Wednesday (Budhavara) & Ashtami (8th lunar day)',
    majorFestivals: ['Shri Krishna Janmashtami', 'Govardhan Puja', 'Holi (Lathmar & Phoolon ki Holi)', 'Gita Jayanti', 'Sharad Purnima'],
    sacredOfferings: {
      flowers: 'Tulasi Manjari, Kadamba, Parijata, Vaijayanti garland, Yellow flowers',
      naivedyam: 'Makhan-Mishri (fresh white butter & rock sugar), Panjiri, Chappan Bhog, Milk sweets',
      sacredItems: 'Peacock feather (Mayura Pankha), Bamboo Bansuri, Gopichandan, Yellow Pitambara',
    },
    majorTemples: [
      'Krishna Janmabhoomi (Mathura)',
      'Banke Bihari Mandir (Vrindavan)',
      'Dwarkadhish Temple (Dwarka)',
      'Udupi Sri Krishna Matha (Karnataka)',
      'Guruvayur Sri Krishna (Kerala)',
      'Nathdwara Shrinathji (Rajasthan)',
    ],
    scripturalSources: ['Shrimad Bhagavad Gita', 'Shrimad Bhagavata Purana (10th Skandha)', 'Mahabharata', 'Gita Govinda'],
    spiritualBenefits:
      'Fills the heart with unconditional joy, emotional clarity amidst life’s dilemmas, fearless detachment in duty, and sweet divine love.',
    recommendedSound: 'sri-krishna-govind',
  },

  Rama: {
    deity: 'Rama',
    fullName: 'Lord Shri Ramachandra',
    sanskritName: 'भगवान् श्रीरामचन्द्रः',
    title: 'Maryada Purushottama · Seventh Dashavatara · Embodiment of Dharma',
    category: 'Vaishnava & Avatars',
    epithets: ['Raghava', 'Raghunandan', 'Kausalya Nandana', 'Kodandapani', 'Janaki Vallabha', 'Sitaram'],
    tattvaAndDomain:
      'Seventh incarnation of Lord Vishnu exemplifying truth, filial devotion, righteous governance (Rama Rajya), compassion, and unshakable equanimity.',
    abode: 'Saketa Loka & Sacred Ayodhya Dham',
    familyAndLineage: 'Consort: Maa Sita (Janaki); Parents: King Dasharatha & Queen Kausalya; Brothers: Lakshmana, Bharata, Shatrughna; Sons: Lava & Kusha',
    avatarsOrForms: ['Bala Rama', 'Kodanda Rama', 'Pattabhisheka Rama Darbar', 'Kalyana Rama'],
    moolaMantra: {
      devanagari: 'श्री राम जय राम जय जय राम',
      transliteration: 'Sri Ram Jaya Ram Jaya Jaya Ram',
      meaning: 'Victory to the auspicious Lord Rama, eternal radiance of truth and inner peace.',
    },
    gayatriMantra: {
      devanagari: 'ॐ दाशरथाय विद्महे सीतावल्लभाय धीमहि । तन्नो रामः प्रचोदयात् ॥',
      transliteration: 'Om Dasharathaya Vidmahe Sitavallabhaya Dhimahi, Tanno Ramah Prachodayat',
    },
    sacredDay: 'Sunday, Tuesday & Navami (9th lunar day)',
    majorFestivals: ['Shri Rama Navami', 'Vijayadashami (Dussehra)', 'Deepavali', 'Vivaha Panchami'],
    sacredOfferings: {
      flowers: 'Tulasi garland, Red & Yellow Lotus, Jasmine, Marigold',
      naivedyam: 'Panakam (jaggery-cardamom drink), Vadapappu (soaked moong dal), Kheer, Fruits',
      sacredItems: 'Rama Raksha Kavacham, Sandalwood, Saffron Tilak, Pure Ghee lamp',
    },
    majorTemples: [
      'Shri Ram Janmabhoomi Mandir (Ayodhya)',
      'Bhadrachalam Sri Sitaramachandra Swamy (Telangana)',
      'Kalaram Temple (Nashik)',
      'Triprayar Sri Rama Temple (Kerala)',
      'Kodandarama Temple (Vontimitta, AP)',
    ],
    scripturalSources: ['Valmiki Ramayana', 'Ramcharitmanas (Tulsidas)', 'Adhyatma Ramayana', 'Rama Raksha Stotra', 'Yoga Vasistha'],
    spiritualBenefits:
      'Strengthens moral courage, family harmony, inner peace, liberation through Taraka Nama, and steadfast protection.',
    recommendedSound: 'sri-ram-jaya-ram',
  },

  Devi: {
    deity: 'Devi',
    fullName: 'Maa Durga Devi (Adi Parashakti)',
    sanskritName: 'माँ दुर्गा देवी (आदिपराशक्ति)',
    title: 'Invincible Divine Mother · Slayer of Mahishasura · Protector of Dharma',
    category: 'Adi Shakti & Devi',
    epithets: ['Mahishasura Mardini', 'Bhavani', 'Ambika', 'Jagadamba', 'Chamundeshwari', 'Katyayani'],
    tattvaAndDomain:
      'Dynamic cosmic energy (Shakti) born from the combined radiance of all Devas to vanquish negative tendencies and shelter devotees.',
    abode: 'Manidvipa & Vindhyachal / Himalayan Peaks',
    familyAndLineage: 'Supreme Manifestation of Adi Parashakti; Nine Forms: Navadurga; Consort aspect: Lord Shiva',
    avatarsOrForms: ['Navadurga (Shailaputri to Siddhidatri)', 'Mahishasura Mardini', 'Vaishno Devi', 'Kanaka Durga', 'Chamundeshwari'],
    moolaMantra: {
      devanagari: 'ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे',
      transliteration: 'Om Aim Hrim Klim Chamundayai Vicche',
      meaning: 'Navarna Mahamantra invoking Mahasaraswati, Mahalakshmi, and Mahakali to cut away ignorance.',
    },
    gayatriMantra: {
      devanagari: 'ॐ कात्यायन्यै विद्महे कन्याकुमार्यै धीमहि । तन्नो दुर्गिः प्रचोदयात् ॥',
      transliteration: 'Om Katyayanyai Vidmahe Kanyakumaryai Dhimahi, Tanno Durgih Prachodayat',
    },
    sacredDay: 'Tuesday, Friday & Ashtami / Navami',
    majorFestivals: ['Sharad Navaratri & Durga Puja', 'Chaitra Navaratri', 'Vijayadashami', 'Shakambhari Purnima'],
    sacredOfferings: {
      flowers: 'Red Hibiscus (Japa Pushpa), Red Rose, Lotus, Marigold',
      naivedyam: 'Halwa-Puri-Chana, Pongal, Pomegranate, Coconut, Lemon garland',
      sacredItems: 'Red Chunri, Kumkum, Haldi, Camphor, Brass Diya',
    },
    majorTemples: [
      'Vaishno Devi (Jammu)',
      'Kanaka Durga Indrakeeladri (Vijayawada)',
      'Kamakhya Shakti Peetha (Assam)',
      'Chamundeshwari Hills (Mysuru)',
      'Vindhyavasini (Mirzapur)',
    ],
    scripturalSources: ['Devi Mahatmyam (Durga Saptashati)', 'Devi Bhagavata Purana', 'Rigveda (Devi Suktam)', 'Argala Stotram'],
    spiritualBenefits:
      'Grants fearlessness, inner resilience, victory over obstacles, family protection, and spiritual awakening.',
    recommendedSound: 'durga-mantra',
  },

  Hanuman: {
    deity: 'Hanuman',
    fullName: 'Lord Shri Hanuman (Anjaneya)',
    sanskritName: 'भगवान् श्रीहनुमान् (आञ्जनेयः)',
    title: 'Chiranjeevi · Rudra Avatar · Supreme Ideal of Bhakti & Strength',
    category: 'Shaiva & Guardians',
    epithets: ['Anjaneya', 'Maruti', 'Pavanaputra', 'Bajrangbali', 'Sankat Mochan', 'Mahavira', 'Chiranjeevi'],
    tattvaAndDomain:
      'Eleventh Rudra Avatar of Lord Shiva incarnated as the son of Vayu Deva and Anjana Devi, embodying fearless service (Dasya Bhakti), celibate vigor, and wisdom.',
    abode: 'Gandhamadana Mountain & wherever Rama Nama is chanted',
    familyAndLineage: 'Parents: Mata Anjana & Kesari (Spiritual Father: Vayu Deva); Guru: Lord Surya; Eternal Master: Shri Rama',
    avatarsOrForms: ['Panchamukha Hanuman', 'Veera Hanuman', 'Bhakta Hanuman', 'Bala Hanuman', 'Sankat Mochan'],
    moolaMantra: {
      devanagari: 'ॐ श्री हनुमते नमः',
      transliteration: 'Om Sri Hanumate Namah',
      meaning: 'I bow to Lord Hanuman, bestower of courage, strength, devotion, and swift protection.',
    },
    gayatriMantra: {
      devanagari: 'ॐ आञ्जनेयाय विद्महे वायुपुत्राय धीमहि तन्नो हनुमत् प्रचोदयात्',
      transliteration: 'Om Anjaneyaya Vidmahe Vayuputraya Dhimahi Tanno Hanumat Prachodayat',
    },
    sacredDay: 'Tuesday (Mangalavara) & Saturday (Shanivara)',
    majorFestivals: ['Hanuman Jayanti (Chaitra Purnima & Vaishakha)', 'Bada Mangal', 'Sundara Kanda Parayana'],
    sacredOfferings: {
      flowers: 'Vada Mala, Betel leaf garland (Tamalapatra), Red Hibiscus, Jasmine',
      naivedyam: 'Boondi Laddu, Besan Laddu, Roasted Chana-Jaggery, Banana',
      sacredItems: 'Orange Sindoor mixed with Jasmine (Chameli) oil, Rama Nama writing',
    },
    majorTemples: [
      'Hanuman Garhi (Ayodhya)',
      'Sankat Mochan Mandir (Varanasi)',
      'Salasar Balaji (Rajasthan)',
      'Mehandipur Balaji (Rajasthan)',
      'Namakkal Anjaneyar (Tamil Nadu)',
      'Karmanghat Hanuman (Hyderabad)',
    ],
    scripturalSources: ['Valmiki Ramayana (Sundara Kanda)', 'Hanuman Chalisa (Tulsidas)', 'Hanuman Bahuk', 'Shiva Purana'],
    spiritualBenefits:
      'Removes fear, anxiety, negative energies, and planetary afflictions (Mangal & Shani doshas); grants vitality and unwavering focus.',
    recommendedSound: 'sri-anjaneyam',
  },

  Ganesha: {
    deity: 'Ganesha',
    fullName: 'Lord Shri Siddhi Vinayaka Ganesha',
    sanskritName: 'भगवान् श्रीगणेशः (विघ्नहर्ता)',
    title: 'Prathama Pujya · Remover of Obstacles · Lord of Wisdom & Beginnings',
    category: 'Shaiva & Guardians',
    epithets: ['Ganapati', 'Vinayaka', 'Vighnaharta', 'Lambodara', 'Ekadanta', 'Gajanana', 'Maha Ganapati'],
    tattvaAndDomain:
      'First-worshipped deity in all Vedic rituals (Prathama Pujya), presiding over Muladhara Chakra, intellect (Buddhi), writing, arts, and auspicious beginnings.',
    abode: 'Swananda Loka & Mount Kailash',
    familyAndLineage: 'Parents: Lord Shiva & Maa Parvati; Brother: Lord Murugan; Consorts: Riddhi (Prosperity) & Siddhi (Attainment); Sons: Shubha & Labha',
    avatarsOrForms: ['Ashtavinayaka (8 Forms)', 'Siddhi Vinayaka', 'Bala Ganapati', 'Ucchishta Ganapati', 'Heramba Ganapati'],
    moolaMantra: {
      devanagari: 'ॐ गं गणपतये नमः',
      transliteration: 'Om Gam Ganapataye Namah',
      meaning: 'Salutations to Lord Ganapati, awakener of wisdom and remover of every obstacle.',
    },
    gayatriMantra: {
      devanagari: 'ॐ एकदन्ताय विद्महे वक्रतुण्डाय धीमहि तन्नो दन्तिः प्रचोदयात्',
      transliteration: 'Om Ekadantaya Vidmahe Vakratundaya Dhimahi Tanno Dantih Prachodayat',
    },
    sacredDay: 'Wednesday (Budhavara) & Sankashti / Vinayaka Chaturthi',
    majorFestivals: ['Ganesh Chaturthi', 'Maghi Ganesh Jayanti', 'Angarki Sankashti Chaturthi'],
    sacredOfferings: {
      flowers: '21 blades of fresh Durva grass, Red Hibiscus, Marigold',
      naivedyam: 'Ukadiche Modak, Motichoor Laddu, Jaggery-Coconut Poha, Banana',
      sacredItems: 'Red Sindoor, Janeu (sacred thread), Coconut, Supari',
    },
    majorTemples: [
      'Siddhivinayak Temple (Mumbai)',
      'Dagadusheth Halwai Ganapati (Pune)',
      'Kanipakam Varasiddhi Vinayaka (AP)',
      'Ashtavinayaka Circuit (Maharashtra)',
      'Pillaiyarpatti Karpaga Vinayagar (TN)',
    ],
    scripturalSources: ['Ganapati Atharvashirsha (Atharvaveda)', 'Ganesha Purana', 'Mudgala Purana', 'Sankata Nashana Ganesha Stotra'],
    spiritualBenefits:
      'Clears hurdles in education, business, and spiritual practice; bestows sharp discernment, grounding, and joyful auspiciousness.',
    recommendedSound: 'om-gam-ganapataye',
  },

  Lakshmi: {
    deity: 'Lakshmi',
    fullName: 'Goddess Shri Mahalakshmi',
    sanskritName: 'देवी श्रीमहालक्ष्मीः',
    title: 'Goddess of Fortune, Purity, Grace & Eightfold Abundance',
    category: 'Adi Shakti & Devi',
    epithets: ['Sri Devi', 'Padmavati', 'Kamala', 'Vaishnavi', 'Bhargavi', 'Indira', 'Ashtalakshmi'],
    tattvaAndDomain:
      'Eternal consort of Lord Vishnu who emerged from the Churning of the Cosmic Ocean (Samudra Manthan), governing material and spiritual prosperity (Aishwarya).',
    abode: 'Vaikuntha & Lord Vishnu’s heart (Vakshasthala)',
    familyAndLineage: 'Consort: Lord Maha Vishnu; Incarnations: Maa Sita, Devi Rukmini, Maa Padmavati (Alamelu Manga)',
    avatarsOrForms: ['Ashtalakshmi (Adi, Dhana, Dhanya, Gaja, Santana, Veera, Vijaya, Vidya Lakshmi)', 'Varalakshmi', 'Gajalakshmi'],
    moolaMantra: {
      devanagari: 'ॐ श्रीं ह्रीं श्रीं कमले कमलालये प्रसीद प्रसीद ॐ श्रीं ह्रीं श्रीं महालक्ष्म्यै नमः',
      transliteration: 'Om Shrim Hrim Shrim Kamale Kamalalaye Prasida Prasida Om Shrim Hrim Shrim Mahalakshmyai Namah',
      meaning: 'O Goddess dwelling upon the lotus, shower Your eternal grace, purity, and auspicious abundance.',
    },
    gayatriMantra: {
      devanagari: 'ॐ महालक्ष्म्यै च विद्महे विष्णुपत्न्यै च धीमहि तन्नो लक्ष्मीः प्रचोदयात्',
      transliteration: 'Om Mahalakshmyai Cha Vidmahe Vishnupatnyai Cha Dhimahi Tanno Lakshmih Prachodayat',
    },
    sacredDay: 'Friday (Shukravara) & Purnima',
    majorFestivals: ['Deepavali Lakshmi Puja', 'Varalakshmi Vratham', 'Akshaya Tritiya', 'Sharad Purnima (Kojagiri)'],
    sacredOfferings: {
      flowers: 'Pink & Red Lotus (Kamala), Rose, Jasmine, Marigold',
      naivedyam: 'Rice Kheer with Saffron, Coconut Barfi, Makhana, Pomegranate, Sugarcane',
      sacredItems: 'Gomati Chakra, Cowrie shells, Turmeric-Kumkum, Pure Ghee lamp, Sri Yantra',
    },
    majorTemples: [
      'Mahalakshmi Ambabai (Kolhapur, Maharashtra)',
      'Sri Padmavathi Ammavari (Tiruchanur, AP)',
      'Mahalakshmi Temple (Mumbai)',
      'Ashtalakshmi Temple (Chennai & Hyderabad)',
      'Sripuram Golden Temple (Vellore)',
    ],
    scripturalSources: ['Rigveda (Sri Suktam)', 'Kanakadhara Stotram (Adi Shankaracharya)', 'Mahalakshmi Ashtakam', 'Vishnu Purana'],
    spiritualBenefits:
      'Attracts ethical prosperity, domestic serenity, generosity, gratitude, and freedom from scarcity.',
    recommendedSound: 'lakshmi-mantram',
  },

  Saraswati: {
    deity: 'Saraswati',
    fullName: 'Goddess Shri Saraswati (Vagdevi)',
    sanskritName: 'देवी श्रीसरस्वती (वाग्देवी)',
    title: 'Goddess of Wisdom, Sacred Music, Speech & Learning',
    category: 'Adi Shakti & Devi',
    epithets: ['Sharada', 'Vagdevi', 'Veenapani', 'Bharati', 'Hamsavahini', 'Mahasaraswati'],
    tattvaAndDomain:
      'Pure Sattvic Shakti governing speech (Vak), intellect, music (Nada Brahma), poetry, sciences, and spiritual discrimination (Viveka).',
    abode: 'Satyaloka & Luminous White Lotus',
    familyAndLineage: 'Consort: Lord Brahma; Vedic River Form: Sacred Saraswati River; Vahana: White Swan (Hamsa) & Peacock',
    avatarsOrForms: ['Sharada Devi (Sringeri)', 'Veenapani Saraswati', 'Neela Saraswati', 'Gnana Saraswati'],
    moolaMantra: {
      devanagari: 'ॐ ऐं सरस्वत्यै नमः',
      transliteration: 'Om Aim Saraswatyai Namah',
      meaning: 'I bow to Goddess Saraswati, invoking the seed syllable Aim of illumination and eloquence.',
    },
    gayatriMantra: {
      devanagari: 'ॐ वाग्देव्यै च विद्महे कामराजाय धीमहि तन्नो देवी प्रचोदयात्',
      transliteration: 'Om Vagdevyai Cha Vidmahe Kamarajaya Dhimahi Tanno Devi Prachodayat',
    },
    sacredDay: 'Thursday, Wednesday & Panchami',
    majorFestivals: ['Vasant Panchami (Saraswati Puja)', 'Sharad Navaratri (Ayudha & Saraswati Puja)', 'Vidyarambham (Vijayadashami)'],
    sacredOfferings: {
      flowers: 'White Lotus, White Jasmine, Yellow Marigold, Palash',
      naivedyam: 'Saffron Sweet Rice (Meethe Chawal), Boondi, Milk-Honey, White fruits',
      sacredItems: 'White or Yellow cloth, Books, Veena/Instruments, Pen & Slate for Vidyarambham',
    },
    majorTemples: [
      'Gnana Saraswati Temple (Basar, Telangana)',
      'Sringeri Sharada Peetham (Karnataka)',
      'Koothanur Maha Saraswathi (Tamil Nadu)',
      'Panachikkadu Dakshina Mookambika (Kerala)',
      'Maihar Sharda Devi (MP)',
    ],
    scripturalSources: ['Rigveda (Saraswati Suktam)', 'Saraswati Rahasya Upanishad', 'Devi Bhagavata Purana', 'Saraswati Stotram (Agastya)'],
    spiritualBenefits:
      'Sharpens memory, eloquence, artistic mastery, academic excellence, and truthful, melodious speech.',
    recommendedSound: 'saraswati-mantra',
  },

  Murugan: {
    deity: 'Murugan',
    fullName: 'Lord Shri Subrahmanya Murugan (Kartikeya)',
    sanskritName: 'भगवान् श्रीसुब्रह्मण्यः (कार्तिकेयः)',
    title: 'Devasenapati · Bearer of Shakti Vel · Guru of Pranava Om',
    category: 'Shaiva & Guardians',
    epithets: ['Kartikeya', 'Skanda', 'Shanmukha', 'Subrahmanya', 'Guha', 'Velava', 'Swaminatha'],
    tattvaAndDomain:
      'Commander of the celestial forces and embodiment of youthful vigor, wisdom (Jnana Shakti), Kundalini mastery, and triumph over ego.',
    abode: 'Arupadai Veedu (Six Sacred Hill Abodes) & Mount Kailash',
    familyAndLineage: 'Parents: Lord Shiva & Maa Parvati; Raised by: Six Krittika Mothers; Brother: Lord Ganesha; Consorts: Valli & Devasena',
    avatarsOrForms: ['Bala Murugan', 'Dandayudhapani (Palani)', 'Swaminatha (Guru to Shiva)', 'Shanmukha (Six-faced)', 'Senthil Andavar'],
    moolaMantra: {
      devanagari: 'ॐ शरवण भवाय नमः',
      transliteration: 'Om Saravana Bhavaya Namah',
      meaning: 'Salutations to Lord Kartikeya born in the sacred reed grove of Saravana.',
    },
    gayatriMantra: {
      devanagari: 'ॐ तत्पुरुषाय विद्महे महासेनाय धीमहि तन्नो षण्मुखः प्रचोदयात्',
      transliteration: 'Om Tatpurushaya Vidmahe Mahasenaya Dhimahi Tanno Shanmukhah Prachodayat',
    },
    sacredDay: 'Tuesday (Mangalavara) & Shashthi (6th lunar day)',
    majorFestivals: ['Thaipusam', 'Skanda Shashthi', 'Panguni Uthiram', 'Vaikasi Visakam', 'Karthigai Deepam'],
    sacredOfferings: {
      flowers: 'Red Oleander (Arali), Kadamba, Jasmine, Hibiscus',
      naivedyam: 'Panchamirtham (Palani), Thinai Maavu (millet & honey), Payasam, Coconut',
      sacredItems: 'Vibhuti, Sandalwood, Golden/Copper Vel, Peacock feather',
    },
    majorTemples: [
      'Palani Dandayudhapani (TN)',
      'Tiruchendur Subrahmanya (TN)',
      'Swamimalai Swaminatha (TN)',
      'Kukke Subrahmanya (Karnataka)',
      'Mopidevi Subrahmanyeswara (AP)',
      'Marudhamalai (Coimbatore)',
    ],
    scripturalSources: ['Skanda Purana', 'Kanda Shashti Kavacham', 'Tiruppugazh (Arunagirinathar)', 'Subrahmanya Bhujangam (Adi Shankara)'],
    spiritualBenefits:
      'Grants fearless courage, clarity of intellect, victory in righteous efforts, and relief from Kuja (Mars) & Sarpa afflictions.',
    recommendedSound: 'om-saravana-bhava',
  },

  Ayyappa: {
    deity: 'Ayyappa',
    fullName: 'Lord Swami Ayyappa (Dharma Sastha)',
    sanskritName: 'भगवान् स्वामि अय्यप्पः (धर्मशास्ता)',
    title: 'Hariharaputra · Lord of Sabarimala · Embodiment of Truth & Discipline',
    category: 'Shaiva & Guardians',
    epithets: ['Dharma Sastha', 'Manikandan', 'Hariharaputra', 'Bhutanatha', 'Sabarigirisha', 'Kaliyuga Varada'],
    tattvaAndDomain:
      'Sacred union of Hari (Vishnu) and Hara (Shiva), guiding devotees through 41-day Mandala Vratham toward self-restraint, equality, and Tat Tvam Asi.',
    abode: 'Sabarimala Sannidhanam (Eighteen Sacred Steps, Kerala)',
    familyAndLineage: 'Divine Parents: Lord Shiva & Lord Vishnu (Mohini); Foster Father: King Rajasekhara of Pandalam',
    avatarsOrForms: ['Bala Sastha (Kulathupuzha)', 'Grihastha Sastha (Aryankavu)', 'Vanaprastha Sastha (Achankovil)', 'Yogi Ayyappa (Sabarimala)'],
    moolaMantra: {
      devanagari: 'स्वामिये शरणम् अय्यप्पा',
      transliteration: 'Swamiye Sharanam Ayyappa',
      meaning: 'O Supreme Lord Ayyappa, I take complete refuge at Your lotus feet.',
    },
    gayatriMantra: {
      devanagari: 'ॐ भूतनाथाय विद्महे भवपुत्राय धीमहि तन्नो शास्ता प्रचोदयात्',
      transliteration: 'Om Bhutanathaya Vidmahe Bhavaputraya Dhimahi Tanno Shasta Prachodayat',
    },
    sacredDay: 'Saturday (Shanivara) & Uthram Nakshatra',
    majorFestivals: ['Mandala Puja (41-day Vratham)', 'Makaravilakku / Makara Jyothi', 'Pankuni Uthram', 'Vishu'],
    sacredOfferings: {
      flowers: 'Tulasi, Jasmine, Marigold, Neela (Blue) flowers',
      naivedyam: 'Aravana Payasam, Unniyappam, Ghee-filled Coconut (Neyyabhishekam)',
      sacredItems: 'Irumudi Kettu, Tulasi/Rudraksha Mala, Black/Blue traditional attire, Camphor',
    },
    majorTemples: [
      'Sabarimala Sree Dharma Sastha (Kerala)',
      'Kulathupuzha Sastha (Kerala)',
      'Aryankavu Sastha (Kerala)',
      'Achankovil Sastha (Kerala)',
      'Erumeli Sree Dharma Sastha (Kerala)',
    ],
    scripturalSources: ['Bhutanatha Upakhyanam (Brahmanda Purana)', 'Harivarasanam', 'Ayyappa Suprabhatam', 'Sastha Ashtottaram'],
    spiritualBenefits:
      'Cultivates iron self-discipline, humility, universal brotherhood, Shani Graha peace, and deep spiritual resilience.',
    recommendedSound: 'swamiye-sharanam-ayyappa',
  },

  Surya: {
    deity: 'Surya',
    fullName: 'Lord Surya Narayana (Aditya)',
    sanskritName: 'भगवान् सूर्यनारायणः (आदित्यः)',
    title: 'Pratyaksha Devata · Soul of the Universe · Source of Life & Light',
    category: 'Vedic & Navagraha',
    epithets: ['Aditya', 'Bhaskara', 'Savitur', 'Ravi', 'Divakara', 'Prabhakara', 'Arka'],
    tattvaAndDomain:
      'Visible Cosmic Deity (Pratyaksha Brahman) and king of the Navagrahas, sustaining all life, vision, prana, health, and the rhythm of seasons.',
    abode: 'Surya Loka & Golden Seven-Horse Chariot driven by Aruna',
    familyAndLineage: 'Parents: Maharshi Kashyapa & Aditi; Consorts: Sanjna & Chhaya; Children: Yama, Yamuna, Shani Dev, Ashwini Kumaras, Manu',
    avatarsOrForms: ['Dwadasha Adityas (12 Solar Forms)', 'Surya Narayana', 'Savitur'],
    moolaMantra: {
      devanagari: 'ॐ घृणिः सूर्याय नमः',
      transliteration: 'Om Ghrinih Suryaya Namah',
      meaning: 'I bow to the radiant, compassionate Sun God who illuminates all worlds.',
    },
    gayatriMantra: {
      devanagari: 'ॐ आदित्याय विद्महे मार्तण्डाय धीमहि तन्नो सूर्यः प्रचोदयात्',
      transliteration: 'Om Adityaya Vidmahe Martandaya Dhimahi Tanno Suryah Prachodayat',
    },
    sacredDay: 'Sunday (Ravivara) & Dawn Sunrise',
    majorFestivals: ['Makara Sankranti / Pongal', 'Ratha Saptami', 'Chhath Puja', 'Surya Grahanam Shanti'],
    sacredOfferings: {
      flowers: 'Red Hibiscus, Red Lotus, Kaner (Oleander)',
      naivedyam: 'Wheat & Jaggery Sweet Pongal, Pomegranate, Red fruits',
      sacredItems: 'Copper Lota water offering (Surya Arghya), Red Chandan, Ruby (Manikya)',
    },
    majorTemples: [
      'Konark Sun Temple (Odisha)',
      'Arasavalli Surya Narayana (Andhra Pradesh)',
      'Modhera Sun Temple (Gujarat)',
      'Suryanar Kovil (Tamil Nadu)',
      'Martand Sun Temple (Kashmir)',
    ],
    scripturalSources: ['Rigveda (Surya Suktam)', 'Aditya Hridaya Stotra (Valmiki Ramayana)', 'Samba Purana', 'Surya Upanishad'],
    spiritualBenefits:
      'Restores physical vitality, eyesight, leadership confidence, mental radiance, and relief from fatigue or lethargy.',
    recommendedSound: 'surya-mantra',
  },

  Narasimha: {
    deity: 'Narasimha',
    fullName: 'Lord Shri Lakshmi Narasimha Swamy',
    sanskritName: 'भगवान् श्रीलक्ष्मीनृसिंहस्वामी',
    title: 'Fourth Dashavatara · Fearless Protector of Devotees',
    category: 'Vaishnava & Avatars',
    epithets: ['Ugra Narasimha', 'Lakshmi Narasimha', 'Yoga Narasimha', 'Prahlada Varada', 'Jwala Narasimha', 'Ahobila Narasimha'],
    tattvaAndDomain:
      'Fourth incarnation of Lord Vishnu who emerged from a stone pillar at twilight to protect child devotee Prahlada and demonstrate God’s omnipresence.',
    abode: 'Ahobilam (Nava Narasimha), Yadadri & Vaikuntha',
    familyAndLineage: 'Consort: Goddess Chenchu Lakshmi / Mahalakshmi; Foremost Devotee: Bhakta Prahlada',
    avatarsOrForms: ['Nava Narasimha (9 Forms of Ahobilam)', 'Yoga Narasimha', 'Ugra Narasimha', 'Lakshmi Narasimha', 'Varaha Narasimha'],
    moolaMantra: {
      devanagari: 'उग्रं वीरं महाविष्णुं ज्वलन्तं सर्वतोमुखम् । नृसिंहं भीषणं भद्रं मृत्युमृत्युं नमाम्यहम् ॥',
      transliteration: 'Ugram Viram Mahavishnum Jvalantam Sarvatomukham, Nrisimham Bhishanam Bhadram Mrityumrityum Namamyaham',
      meaning: 'I bow to the heroic, luminous, auspicious Lord Narasimha, who is death even unto death itself.',
    },
    gayatriMantra: {
      devanagari: 'ॐ वज्रनखाय विद्महे तीक्ष्णदंष्ट्राय धीमहि तन्नो नारसिंहः प्रचोदयात्',
      transliteration: 'Om Vajranakhaya Vidmahe Tikshnadamshtraya Dhimahi Tanno Narasimhah Prachodayat',
    },
    sacredDay: 'Saturday, Tuesday & Swati Nakshatra (Pradosham twilight)',
    majorFestivals: ['Narasimha Jayanti (Vaishakha Shukla Chaturdashi)', 'Swati Nakshatra Abhishekam', 'Chandanotsavam (Simhachalam)'],
    sacredOfferings: {
      flowers: 'Red Lotus, Tulasi leaves, Red Hibiscus, Marigold',
      naivedyam: 'Panakam (jaggery-pepper water — specially beloved at Mangalagiri), Vadapappu, Sweet Pongal',
      sacredItems: 'Sandalwood paste (Chandanam), Camphor, Pure Ghee lamp',
    },
    majorTemples: [
      'Ahobilam Nava Narasimha (Andhra Pradesh)',
      'Simhachalam Varaha Lakshmi Narasimha (AP)',
      'Yadadri (Yadagirigutta, Telangana)',
      'Mangalagiri Panakala Narasimha (AP)',
      'Sholinghur Yoga Narasimha (Tamil Nadu)',
    ],
    scripturalSources: ['Shrimad Bhagavatam (7th Skandha)', 'Narasimha Purana', 'Nrisimha Tapaniya Upanishad', 'Lakshmi Narasimha Karavalamba Stotram'],
    spiritualBenefits:
      'Provides immediate spiritual armor against fear, debts, ill-will, and deep inner obstacles; turns crises into grace.',
    recommendedSound: 'om-narasimhaya',
  },

  Venkateswara: {
    deity: 'Venkateswara',
    fullName: 'Lord Shri Venkateswara Swamy (Srinivasa Balaji)',
    sanskritName: 'भगवान् श्रीवेङ्कटेश्वरस्वामी (श्रीनिवासः)',
    title: 'Kaliyuga Pratyaksha Daivam · Sovereign of the Seven Hills',
    category: 'Vaishnava & Avatars',
    epithets: ['Srinivasa', 'Balaji', 'Govinda', 'Tirumalaiyappan', 'Yedukondalavada', 'Venkataramana', 'Perumal'],
    tattvaAndDomain:
      'Self-manifested (Swayambhu) form of Lord Maha Vishnu descending to Tirumala to burn away sins (Ven = sins, Kata = destroyer) and rescue humanity in Kali Yuga.',
    abode: 'Tirumala Seshachalam Seven Hills (Bhuloka Vaikuntha, Andhra Pradesh)',
    familyAndLineage: 'Consorts: Goddess Mahalakshmi (residing on His chest) & Goddess Padmavathi (Alamelu Manga); Foster Mother: Vakula Devi',
    avatarsOrForms: ['Ananda Nilaya Swayambhu Murti', 'Malayappa Swamy (Utsava Murti)', 'Kalyana Venkateswara'],
    moolaMantra: {
      devanagari: 'ॐ नमो वेङ्कटेशाय',
      transliteration: 'Om Namo Venkatesaya',
      meaning: 'I surrender with devotion to Lord Venkateswara, destroyer of sorrows and bestower of grace.',
    },
    gayatriMantra: {
      devanagari: 'ॐ निरञ्जनाय विद्महे निरापाशाय धीमहि तन्नो श्रीनिवासः प्रचोदयात्',
      transliteration: 'Om Niranjanaya Vidmahe Nirapashaya Dhimahi Tanno Srinivasah Prachodayat',
    },
    sacredDay: 'Saturday (Shanivara) & Shravana Nakshatra',
    majorFestivals: ['Srivari Salakatla Brahmotsavam', 'Vaikunta Ekadashi', 'Ratha Saptami', 'Vasanthotsavam'],
    sacredOfferings: {
      flowers: 'Fresh Tulasi garland, Lotus, Jasmine, Shenbagam, Rose',
      naivedyam: 'Tirupati Srivari Laddu, Chakkara Pongal, Pulihora, Curd Rice',
      sacredItems: 'Pachai Karpooram (Edible Camphor), Tirunamam, Silk Vastra, Govinda Nama',
    },
    majorTemples: [
      'Tirumala Sri Venkateswara Swamy (AP)',
      'Dwaraka Tirumala (Chinna Tirupati, AP)',
      'Chilkur Balaji (Telangana)',
      'Birla Mandir Venkateswara (Hyderabad)',
      'Balaji Temple (Ketkawale, Pune)',
    ],
    scripturalSources: ['Venkatachala Mahatmyam (Skanda, Padma & Bhavishyottara Puranas)', 'Sri Venkateswara Suprabhatam', 'Annamacharya Sankeertanas'],
    spiritualBenefits:
      'Grants peace of mind, debt relief, family prosperity, fulfillment of sincere vows, and eternal refuge in Kali Yuga.',
    recommendedSound: 'om-namo-venkatesaya',
  },

  Dattatreya: {
    deity: 'Dattatreya',
    fullName: 'Lord Shri Dattatreya (Avadhoota Sadguru)',
    sanskritName: 'भगवान् श्रीदत्तात्रेयः (अवधूत सद्गुरुः)',
    title: 'Unified Trimurti Incarnation · Adi Guru of Yoga & Detachment',
    category: 'Trimurti & Cosmic',
    epithets: ['Digambara', 'Avadhoota', 'Trimurti Swaroopa', 'Atriputra', 'Anasuya Nandana', 'Guru Datta'],
    tattvaAndDomain:
      'Combined incarnation of Brahma, Vishnu, and Shiva embodying the eternal Sadguru who learned 24 spiritual lessons directly from nature.',
    abode: 'Mount Girnar, Sahyadri & Audumbara (Sacred Fig) Tree',
    familyAndLineage: 'Parents: Maharshi Atri & Sati Anasuya Devi; Brothers: Chandra & Durvasa; Lineage: Shripada Shrivallabha, Narasimha Saraswati, Swami Samarth',
    avatarsOrForms: ['Trimukha Dattatreya', 'Ekamukha Datta', 'Shripada Shrivallabha', 'Narasimha Saraswati'],
    moolaMantra: {
      devanagari: 'ॐ द्रां दत्तात्रेयाय नमः · दिगंबरा दिगंबरा श्रीपाद वल्लभ दिगंबरा',
      transliteration: 'Om Dram Dattatreyaya Namah · Digambara Digambara Shripada Vallabha Digambara',
      meaning: 'I bow to Lord Dattatreya, the boundless sky-clad Sadguru who grants liberation.',
    },
    gayatriMantra: {
      devanagari: 'ॐ दिगम्बराय विद्महे योगीश्वराय धीमहि तन्नो दत्तः प्रचोदयात्',
      transliteration: 'Om Digambaraya Vidmahe Yogishwaraya Dhimahi Tanno Dattah Prachodayat',
    },
    sacredDay: 'Thursday (Guruvara) & Margashirsha Purnima',
    majorFestivals: ['Datta Jayanti', 'Guru Purnima', 'Shripada Shrivallabha Jayanti'],
    sacredOfferings: {
      flowers: 'Yellow Marigold, Jasmine, Tulasi, Audumbara leaves',
      naivedyam: 'Besan Laddu, Puran Poli, Sweet Milk, Yellow Banana',
      sacredItems: 'Yellow flowers, Sandalwood, Vibhuti, Guru Charitra Parayana',
    },
    majorTemples: [
      'Gangapur Dattatreya (Karnataka)',
      'Narsobawadi & Audumbar (Maharashtra)',
      'Pithapuram Shripada Shrivallabha (AP)',
      'Girnar Datta Paduka (Gujarat)',
      'Kuravapur Kshetra (Karnataka)',
    ],
    scripturalSources: ['Avadhoota Gita', 'Tripura Rahasya', 'Shri Guru Charitra', 'Dattatreya Upanishad', 'Shrimad Bhagavatam (11th Skandha)'],
    spiritualBenefits:
      'Attracts authentic spiritual guidance (Sadguru Kripa), heals ancestral/Pitru unrest, and awakens fearless non-attachment.',
    recommendedSound: 'tanpura',
  },

  Kali: {
    deity: 'Kali',
    fullName: 'Maa Mahakali (Dakshina Kali)',
    sanskritName: 'माँ महाकाली (दक्षिणकाली)',
    title: 'First Mahavidya · Sovereign of Time (Kala) & Liberation',
    category: 'Adi Shakti & Devi',
    epithets: ['Mahakali', 'Bhadrakali', 'Dakshina Kali', 'Kalika', 'Shyama', 'Adya Kali'],
    tattvaAndDomain:
      'First of the Dasha Mahavidyas representing primordial Time (Kala) and fearless compassion that severs ego, illusion, and darkness.',
    abode: 'Shmashana (transcending attachment), Kalighat & Dakshineswar',
    familyAndLineage: 'Supreme Shakti of Lord Shiva (Mahakala); Foremost Saint: Shri Ramakrishna Paramahamsa & Ramprasad Sen',
    avatarsOrForms: ['Dakshina Kali', 'Bhadrakali', 'Chamunda', 'Maha Kali', 'Guhya Kali'],
    moolaMantra: {
      devanagari: 'ॐ क्रीं कालिकायै नमः',
      transliteration: 'Om Krim Kalikayai Namah',
      meaning: 'I bow to Mother Kalika, awakening transformative Shakti that cuts away ignorance and fear.',
    },
    gayatriMantra: {
      devanagari: 'ॐ कालिकायै च विद्महे श्मशानवासिन्यै धीमहि तन्नो अघोरा प्रचोदयात्',
      transliteration: 'Om Kalikayai Cha Vidmahe Shmashanavasinyai Dhimahi Tanno Aghora Prachodayat',
    },
    sacredDay: 'Tuesday, Saturday & Amavasya (New Moon)',
    majorFestivals: ['Kali Puja (Deepavali Amavasya)', 'Gupt Navaratri', 'Phalaharini Kali Puja'],
    sacredOfferings: {
      flowers: 'Crimson Red Hibiscus (Jaba Phool) garland, Red Rose',
      naivedyam: 'Khichdi, Sweet Payesh, Pomegranate, Jaggery sweets',
      sacredItems: 'Red Sindoor, Mustard oil lamp, Red Chunri, Camphor',
    },
    majorTemples: [
      'Dakshineswar Kali Temple (Kolkata)',
      'Kalighat Shakti Peetha (Kolkata)',
      'Bhadrakali Temple (Warangal, Telangana)',
      'Mahakali Temple (Pavagadh, Gujarat)',
      'Kalika Mata (Ujjain)',
    ],
    scripturalSources: ['Devi Mahatmyam (Charita I & III)', 'Mahanirvana Tantra', 'Karpooradi Stotra', 'Kalika Purana'],
    spiritualBenefits:
      'Destroys deep-seated fear, grants rapid spiritual breakthroughs, protects from negativity, and awakens total inner freedom.',
    recommendedSound: 'durga-mantra',
  },

  Gayatri: {
    deity: 'Gayatri',
    fullName: 'Maa Veda Mata Gayatri',
    sanskritName: 'माँ वेदमाता गायत्री',
    title: 'Mother of the Four Vedas · Radiant Savitur Consciousness',
    category: 'Adi Shakti & Devi',
    epithets: ['Veda Mata', 'Savitri', 'Saraswati-Gayatri', 'Panchamukhi Gayatri', 'Sandhya Devi'],
    tattvaAndDomain:
      'Personification of the supreme Vedic Gayatri Mahamantra (24 syllables) illuminating the human intellect (Dhi) with divine solar wisdom.',
    abode: 'Solar Mandala (Savitur Tejas) & Sacred Lotus',
    familyAndLineage: 'Divine Mother of the Four Vedas; Consort of Lord Brahma; Invoked daily during Sandhyavandanam (Dawn, Noon, Dusk)',
    avatarsOrForms: ['Gayatri (Morning/Rigveda)', 'Savitri (Noon/Yajurveda)', 'Saraswati (Evening/Samaveda)', 'Panchamukhi Gayatri'],
    moolaMantra: {
      devanagari: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्',
      transliteration: 'Om Bhur Bhuvah Svah Tat Savitur Varenyam Bhargo Devasya Dhimahi Dhiyo Yo Nah Prachodayat',
      meaning: 'We meditate upon the adorable spiritual radiance of the Divine Creator Savitur; may That illuminate our intellect.',
    },
    gayatriMantra: {
      devanagari: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्',
      transliteration: 'Om Bhur Bhuvah Svah Tat Savitur Varenyam Bhargo Devasya Dhimahi Dhiyo Yo Nah Prachodayat',
    },
    sacredDay: 'Sunday, Thursday & Daily Sandhya Hours (Sunrise & Sunset)',
    majorFestivals: ['Gayatri Jayanti (Jyeshtha Shukla Ekadashi)', 'Shravana Purnima (Upakarma)', 'Navaratri'],
    sacredOfferings: {
      flowers: 'Red & White Lotus, Yellow Marigold, Jasmine',
      naivedyam: 'Milk Kheer, Fruits, Honey, Cow Ghee Ahuti',
      sacredItems: 'Copper Kalasha, Ghee Diya, Tulasi/Chandan Mala, Vedic Havan Samagri',
    },
    majorTemples: [
      'Shantikunj Gayatri Teerth (Haridwar)',
      'Gayatri Mata Temple (Pushkar, Rajasthan)',
      'Gayatri Shakti Peeth (Mathura)',
    ],
    scripturalSources: ['Rigveda (3.62.10)', 'Yajurveda', 'Devi Bhagavata Purana (12th Skandha)', 'Gayatri Rahasya Upanishad'],
    spiritualBenefits:
      'Purifies thoughts, elevates intuition and memory, heals emotional unrest, and harmonizes body, mind, and soul.',
    recommendedSound: 'gayatri-mantra',
  },

  Annapurna: {
    deity: 'Annapurna',
    fullName: 'Maa Annapurneshwari (Kashi Annapurna)',
    sanskritName: 'माँ अन्नपूर्णेश्वरी (काशी अन्नपूर्णा)',
    title: 'Goddess of Nourishment, Gratitude & Spiritual Sustenance',
    category: 'Adi Shakti & Devi',
    epithets: ['Annapurneshwari', 'Annada', 'Kashi Puradhishwari', 'Visalakshi', 'Bhavani'],
    tattvaAndDomain:
      'Compassionate form of Maa Parvati who sustains all living beings with food (Anna) and imparts the realization that spiritual wisdom (Jnana) is true nourishment.',
    abode: 'Kashi (Varanasi) beside Lord Vishwanath & Horanadu',
    familyAndLineage: 'Incarnation of Maa Parvati; Consort of Lord Kashi Vishwanath (who humbly received bhiksha from Her)',
    avatarsOrForms: ['Kashi Annapurna (holding golden bowl & ladle)', 'Horanadu Adi Shaktyatmaka Annapurneshwari'],
    moolaMantra: {
      devanagari: 'ॐ ह्रीं श्रीं क्लीं नमो भगवति माहेश्वरि अन्नपूर्णे स्वाहा',
      transliteration: 'Om Hrim Shrim Klim Namo Bhagavati Maheshwari Annapurne Swaha',
      meaning: 'Salutations to Mother Annapurna, Empress of nourishment and inexhaustible grace.',
    },
    gayatriMantra: {
      devanagari: 'ॐ भगवत्यै विद्महे माहेश्वर्यै धीमहि तन्नो अन्नपूर्णा प्रचोदयात्',
      transliteration: 'Om Bhagavatyai Vidmahe Maheshwaryai Dhimahi Tanno Annapurna Prachodayat',
    },
    sacredDay: 'Friday, Monday & Annakut (Kartika Shukla Pratipada)',
    majorFestivals: ['Annapurna Jayanti (Margashirsha Purnima)', 'Annakut (Govardhan)', 'Akshaya Tritiya', 'Navaratri'],
    sacredOfferings: {
      flowers: 'Lotus, Red Hibiscus, Jasmine, Marigold',
      naivedyam: 'Freshly cooked Rice, Dal, Kheer, Annadanam (feeding the hungry)',
      sacredItems: 'Akshata (unbroken rice), Turmeric, Brass vessel, Pure Ghee lamp in kitchen',
    },
    majorTemples: [
      'Annapurna Devi Mandir (Varanasi, UP)',
      'Horanadu Annapurneshwari Temple (Karnataka)',
      'Annapurna Temple (Indore, MP)',
    ],
    scripturalSources: ['Annapurna Stotram (Adi Shankaracharya)', 'Annapurna Upanishad', 'Skanda Purana (Kashi Khanda)'],
    spiritualBenefits:
      'Ensures abundance in the home kitchen, cultivates gratitude before meals, removes poverty, and nurtures selfless charity (Annadanam).',
    recommendedSound: 'bansuri',
  },

  Navagraha: {
    deity: 'Navagraha',
    fullName: 'Shri Navagraha Devatas (Nine Celestial Grahas)',
    sanskritName: 'श्री नवग्रह देवताः',
    title: 'Nine Cosmic Timekeepers · Administrators of Karma & Jyotisha',
    category: 'Vedic & Navagraha',
    epithets: ['Surya', 'Chandra', 'Mangala', 'Budha', 'Brihaspati (Guru)', 'Shukra', 'Shani', 'Rahu', 'Ketu'],
    tattvaAndDomain:
      'Nine celestial forces in Vedic Jyotisha (Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, Ketu) administering karmic timing and life cycles.',
    abode: 'Celestial Ecliptic (Jyotish Chakra) & Nine Navagraha Temples of Tamil Nadu',
    familyAndLineage: 'Guided by Lord Surya at the center, harmonizing all twelve Rasis and twenty-seven Nakshatras',
    avatarsOrForms: ['Surya (Sun)', 'Chandra (Moon)', 'Mangala (Mars)', 'Budha (Mercury)', 'Guru (Jupiter)', 'Shukra (Venus)', 'Shani (Saturn)', 'Rahu & Ketu'],
    moolaMantra: {
      devanagari: 'ॐ ब्रह्मा मुरारिस्त्रिपुरान्तकारी भानुः शशी भूमिसुतो बुधश्च । गुरुश्च शुक्रः शनिराहुकेतवः सर्वे ग्रहाः शान्तिकरा भवन्तु ॥',
      transliteration: 'Om Brahma Muraris Tripurantakari Bhanuh Shashi Bhumisuto Budhashcha, Gurushcha Shukrah Shani Rahu Ketavah Sarve Grahah Shantikara Bhavantu',
      meaning: 'May Brahma, Vishnu, Shiva and all nine celestial Grahas bestow lasting peace and harmony.',
    },
    gayatriMantra: {
      devanagari: 'ॐ नवग्रहेभ्यो विद्महे कालचक्राय धीमहि तन्नो ग्रहाः प्रचोदयात्',
      transliteration: 'Om Navagrahebhyo Vidmahe Kalachakraya Dhimahi Tanno Grahah Prachodayat',
    },
    sacredDay: 'Each day of the week rules its corresponding Graha; Saturday & Sunday for collective Shanti',
    majorFestivals: ['Makara Sankranti', 'Navagraha Shanti Homam', 'Shani Trayodashi', 'Guru Purnima'],
    sacredOfferings: {
      flowers: 'Nine varied seasonal flowers (Red, White, Yellow, Blue)',
      naivedyam: 'Navadhanya (nine sacred grains: wheat, rice, toor, moong, chana, bean, sesame, urad, horse gram)',
      sacredItems: 'Nine colored clothes, Sesame oil & Ghee lamps, Navagraha Yantra',
    },
    majorTemples: [
      'Kumbakonam Navagraha Circuit (9 Temples, Tamil Nadu)',
      'Navagraha Temple (Guwahati, Assam)',
      'Thirunallar Shani & Suryanar Kovil (TN)',
    ],
    scripturalSources: ['Navagraha Stotram (Maharshi Veda Vyasa)', 'Brihat Parashara Hora Shastra', 'Matsya Purana', 'Yajnavalkya Smriti'],
    spiritualBenefits:
      'Pacifies challenging planetary transits (Dasha/Sade Sati/Doshas) and aligns daily actions with auspicious cosmic timing.',
    recommendedSound: 'tanpura',
  },

  Parvati: {
    deity: 'Parvati',
    fullName: 'Goddess Maa Parvati (Uma Gauri)',
    sanskritName: 'माँ पार्वती देवी (उमा गौरी)',
    title: 'Adi Parashakti · Mother of the Universe · Ideal of Tapasya & Grace',
    category: 'Adi Shakti & Devi',
    epithets: ['Uma', 'Gauri', 'Haimavati', 'Shailaputri', 'Aparna', 'Shivani', 'Maheshwari'],
    tattvaAndDomain:
      'Gentle yet omnipotent embodiment of Adi Parashakti, daughter of King Himavan, representing steadfast devotion (Tapasya), nurturing motherhood, and marital harmony.',
    abode: 'Mount Kailash alongside Lord Shiva',
    familyAndLineage: 'Parents: King Himavan & Queen Menavati; Consort: Lord Shiva; Sons: Lord Ganesha & Lord Murugan; Brother: Lord Vishnu (Narayana)',
    avatarsOrForms: ['Gauri', 'Annapurna', 'Meenakshi', 'Kamakshi', 'Lalita Tripurasundari', 'Navadurga', 'Ardhanarishvara'],
    moolaMantra: {
      devanagari: 'ॐ श्रीं उमायै पार्वत्यै नमः',
      transliteration: 'Om Shrim Umayai Parvatyai Namah',
      meaning: 'I bow to Mother Uma Parvati, embodiment of serene radiance and cosmic grace.',
    },
    gayatriMantra: {
      devanagari: 'ॐ गिरिजायै च विद्महे शिवप्रियायै च धीमहि तन्नो दुर्गा प्रचोदयात्',
      transliteration: 'Om Girijayai Cha Vidmahe Shivapriyayai Cha Dhimahi Tanno Durga Prachodayat',
    },
    sacredDay: 'Monday (Somavara) & Tritiya (3rd lunar day)',
    majorFestivals: ['Hartalika Teej', 'Gauri Habba / Swarna Gauri Vratham', 'Maha Shivaratri', 'Mangala Gauri Vrat'],
    sacredOfferings: {
      flowers: 'Red Rose, Jasmine, Lotus, Bilva leaves',
      naivedyam: 'Kheer, Sweet Pongal, Coconut, Fruits, Halwa',
      sacredItems: 'Haldi-Kumkum, Green/Red Bangles, Alta, Silk Saree, Camphor',
    },
    majorTemples: [
      'Kamakshi Amman (Kanchipuram)',
      'Srisailam Bhramaramba (AP)',
      'Kashi Vishalakshi (Varanasi)',
      'Kanyakumari Bhagavathy Amman (TN)',
    ],
    scripturalSources: ['Shiva Purana (Parvati Khanda)', 'Kena Upanishad (Uma Haimavati)', 'Kumarasambhavam (Kalidasa)', 'Saundarya Lahari'],
    spiritualBenefits:
      'Blesses devotees with harmonious relationships, compassionate strength, steadfast determination, and maternal shelter.',
    recommendedSound: 'durga-mantra',
  },

  Radha: {
    deity: 'Radha',
    fullName: 'Shri Radha Rani (Vrindavaneshwari)',
    sanskritName: 'श्रीमती राधारानी (वृन्दावनेश्वरी)',
    title: 'Hladini Shakti · Queen of Vrindavan · Essence of Pure Prema Bhakti',
    category: 'Adi Shakti & Devi',
    epithets: ['Radhika', 'Vrindavaneshwari', 'Kishori Ju', 'Barsane Wali', 'Krishnapriya', 'Madhavi'],
    tattvaAndDomain:
      'Internal bliss potency (Hladini Shakti) of Lord Shri Krishna, representing the pinnacle of selfless, ecstatic, and tender divine love (Prema Bhakti).',
    abode: 'Goloka Vrindavan, Barsana & Nidhivan',
    familyAndLineage: 'Parents: King Vrishabhanu & Queen Kirtida; Eternal Divine Beloved: Lord Shri Krishna; Sakhis: Lalita, Vishakha (Ashtasakhis)',
    avatarsOrForms: ['Kishori Radha', 'Radha-Madhava', 'Radha-Vallabha', 'Mahabhava Swaroopini'],
    moolaMantra: {
      devanagari: 'ॐ श्रीं राधिकायै नमः · राधे राधे',
      transliteration: 'Om Shrim Radhikayai Namah · Radhe Radhe',
      meaning: 'Salutations to Shri Radhika, the compassionate ocean of supreme devotion.',
    },
    gayatriMantra: {
      devanagari: 'ॐ वृषभानुजायै विद्महे कृष्णप्रियायै धीमहि तन्नो राधा प्रचोदयात्',
      transliteration: 'Om Vrishabhanujayai Vidmahe Krishnapriyayai Dhimahi Tanno Radha Prachodayat',
    },
    sacredDay: 'Wednesday, Friday & Ashtami',
    majorFestivals: ['Radhashtami (Bhadrapada Shukla Ashtami)', 'Lathmar Holi (Barsana)', 'Sharad Purnima', 'Jhulan Yatra'],
    sacredOfferings: {
      flowers: 'Pink Lotus, Kadamba, Chameli (Jasmine), Rose petals',
      naivedyam: 'Arbi-Puri, Malpua, Makhan-Mishri, Kesar Kheer, Rabri',
      sacredItems: 'Pink/Yellow silk Chunri, Tulasi, Chandan, Bansuri offering',
    },
    majorTemples: [
      'Shri Radha Rani Mandir (Barsana, UP)',
      'Radha Raman Temple (Vrindavan)',
      'Radha Vallabh Mandir (Vrindavan)',
      'Prem Mandir (Vrindavan)',
    ],
    scripturalSources: ['Brahma Vaivarta Purana', 'Garga Samhita', 'Narada Pancharatra', 'Gita Govinda (Jayadeva)', 'Radha Kripa Kataksha Stotram'],
    spiritualBenefits:
      'Melts hardness of heart, awakens pure devotion (Krishna Prema), brings emotional healing, sweetness, and serene joy.',
    recommendedSound: 'bansuri',
  },

  Sita: {
    deity: 'Sita',
    fullName: 'Goddess Maa Sita (Janaki Devi)',
    sanskritName: 'माँ सीता देवी (जानकी)',
    title: 'Incarnation of Mahalakshmi · Daughter of Earth · Ideal of Truth & Strength',
    category: 'Adi Shakti & Devi',
    epithets: ['Janaki', 'Vaidehi', 'Maithili', 'Bhumija', 'Ramapriya', 'Avanija'],
    tattvaAndDomain:
      'Incarnation of Goddess Mahalakshmi born from Mother Earth (Bhudevi), embodying quiet inner power, unshakable loyalty, forgiveness, and noble grace.',
    abode: 'Saketa Loka, Mithila (Janakpur) & Ayodhya',
    familyAndLineage: 'Foster Parents: King Janaka & Queen Sunaina of Mithila; Eternal Consort: Lord Shri Rama; Sons: Lava & Kusha',
    avatarsOrForms: ['Bhumija Sita', 'Janaki Devi', 'Sita-Rama (Unified Prakriti & Purusha)'],
    moolaMantra: {
      devanagari: 'ॐ श्री सीतायै नमः · श्री सीतारामाभ्यां नमः',
      transliteration: 'Om Sri Sitayai Namah · Sri Sitaramabhyam Namah',
      meaning: 'I bow with reverence to Mother Sita and Lord Rama, the eternal unity of grace and dharma.',
    },
    gayatriMantra: {
      devanagari: 'ॐ जनकनन्दिन्यै विद्महे भूमिजायै धीमहि तन्नो सीता प्रचोदयात्',
      transliteration: 'Om Janakanandinyai Vidmahe Bhumijayai Dhimahi Tanno Sita Prachodayat',
    },
    sacredDay: 'Tuesday, Friday & Navami',
    majorFestivals: ['Sita Navami (Vaishakha Shukla Navami)', 'Vivaha Panchami', 'Rama Navami', 'Deepavali'],
    sacredOfferings: {
      flowers: 'Yellow & Pink Lotus, Jasmine, Marigold, Tulasi',
      naivedyam: 'Kheer, Seasonal Fruits, Panchamrit, Sweet Rice',
      sacredItems: 'Sindoor, Yellow/Red silk Vastra, Sandalwood, Pure Ghee lamp',
    },
    majorTemples: [
      'Janaki Mandir (Janakpur Dham)',
      'Punaura Dham (Sitamarhi, Bihar)',
      'Kanak Bhawan (Ayodhya)',
      'Bhadrachalam Sita Rama Temple (Telangana)',
    ],
    scripturalSources: ['Valmiki Ramayana', 'Adhyatma Ramayana', 'Sita Upanishad (Atharvaveda)', 'Ramcharitmanas'],
    spiritualBenefits:
      'Nurtures dignity, inner resilience through trials, domestic peace, compassion, and steadfast truthfulness.',
    recommendedSound: 'sri-ram-jaya-ram',
  },

  Shani: {
    deity: 'Shani',
    fullName: 'Lord Shani Dev (Shanaischara)',
    sanskritName: 'भगवान् शनिदेवः (शनैश्चरः)',
    title: 'Karma Phala Data · Lord of Justice, Patience & Discipline',
    category: 'Vedic & Navagraha',
    epithets: ['Shanaischara (Slow-Moving)', 'Chhayaputra', 'Suryaputra', 'Karmaphaladata', 'Mandaga', 'Krishnadeha'],
    tattvaAndDomain:
      'Just and impartial magistrate among the Navagrahas who rewards honest effort, humility, charity, and endurance while teaching detachment through discipline.',
    abode: 'Shani Loka (Saturnian Orbit) & Sacred Peepal Tree',
    familyAndLineage: 'Parents: Lord Surya & Goddess Chhaya; Elder Brother: Yama Dharma Raja; Sister: River Yamuna; Supreme Guru: Lord Shiva',
    avatarsOrForms: ['Swayambhu Shila (Shani Shingnapur)', 'Anugraha Murti (Thirunallar)'],
    moolaMantra: {
      devanagari: 'ॐ शं शनैश्चराय नमः',
      transliteration: 'Om Sham Shanaishcharaya Namah',
      meaning: 'I bow humbly to Lord Shanaischara, praying for patience, righteous conduct, and karmic peace.',
    },
    gayatriMantra: {
      devanagari: 'ॐ काकध्वजाय विद्महे खड्गहस्ताय धीमहि तन्नो मन्दः प्रचोदयात्',
      transliteration: 'Om Kakadhwajaya Vidmahe Khadgahastaya Dhimahi Tanno Mandah Prachodayat',
    },
    sacredDay: 'Saturday (Shanivara) & Shani Trayodashi / Amavasya',
    majorFestivals: ['Shani Jayanti (Jyeshtha Amavasya)', 'Shani Amavasya', 'Shani Pradosham'],
    sacredOfferings: {
      flowers: 'Blue Aparajita (Shankhapushpi), Blue Lotus, Shami leaves',
      naivedyam: 'Black Sesame (Til) Laddu, Urad Dal Khichdi, Mustard Oil lamp',
      sacredItems: 'Sesame oil (Til Tel), Black/Blue cloth, Iron horseshoe, Charity to laborers & elders',
    },
    majorTemples: [
      'Shani Shingnapur (Maharashtra)',
      'Thirunallar Dharbaranyeswarar Shani Temple (Puducherry)',
      'Mandapalli Mandeswara Swamy (Andhra Pradesh)',
      'Kokilavan Dham Shani Mandir (Mathura, UP)',
    ],
    scripturalSources: ['Dasharatha Krita Shani Stotram (Padma Purana)', 'Skanda Purana', 'Navagraha Stotram', 'Brihat Parashara Hora Shastra'],
    spiritualBenefits:
      'Eases Sade Sati and Dhaiya challenges, develops perseverance, ethical wealth, longevity, and humility.',
    recommendedSound: 'shani-mantra',
  },

  Dhanvantari: {
    deity: 'Dhanvantari',
    fullName: 'Lord Shri Dhanvantari',
    sanskritName: 'भगवान् श्रीधन्वन्तरिः',
    title: 'Divine Physician · Incarnation of Vishnu · Father of Ayurveda',
    category: 'Vaishnava & Avatars',
    epithets: ['Adideva of Ayurveda', 'Amritakalasha Dhari', 'Arogya Data', 'Sudhapani', 'Divodasa'],
    tattvaAndDomain:
      'Incarnation of Lord Maha Vishnu who emerged from the Churning of the Ocean of Milk holding the golden pot of Amrita (nectar of immortality) and revealed Ayurveda.',
    abode: 'Vaikuntha & Sacred Herbal Sanctuaries',
    familyAndLineage: 'Twelfth of the 24 Avatars of Lord Vishnu (Bhagavatam); Later incarnated as King Divodasa of Kashi teaching Sushruta',
    avatarsOrForms: ['Four-armed Amrita Kalasha Dhanvantari', 'King Divodasa Dhanvantari of Kashi'],
    moolaMantra: {
      devanagari: 'ॐ नमो भगवते वासुदेवाय धन्वन्तरये अमृतकलशहस्ताय सर्वामयविनाशनाय त्रैलोक्यनाथाय श्रीमहाविष्णवे नमः',
      transliteration: 'Om Namo Bhagavate Vasudevaya Dhanvantaraye Amritakalasha Hastaya Sarvamaya Vinashanaya Trailokyanathaya Sri Mahavishnave Namah',
      meaning: 'Salutations to Lord Dhanvantari, holder of the nectar pot, remover of all ailments, and Lord of the three worlds.',
    },
    gayatriMantra: {
      devanagari: 'ॐ तत्पुरुषाय विद्महे अमृतकलशहस्ताय धीमहि । तन्नो धन्वन्तरिः प्रचोदयात् ॥',
      transliteration: 'Om Tatpurushaya Vidmahe Amritakalashahastaya Dhimahi, Tanno Dhanvantarih Prachodayat',
    },
    sacredDay: 'Thursday & Trayodashi (13th lunar day)',
    majorFestivals: ['Dhanteras (Dhanvantari Trayodashi)', 'National Ayurveda Day'],
    sacredOfferings: {
      flowers: 'Tulasi leaves, Lotus, Neem & Medicinal blossoms',
      naivedyam: 'Honey-infused herbal water, Pure Cow Ghee, Butter, Seasonal Fruits',
      sacredItems: 'Brass/Copper Kalasha, Tulasi, Turmeric, Ayurvedic herbs',
    },
    majorTemples: [
      'Thottuva Dhanwanthari Temple (Kerala)',
      'Nelluvai Dhanwanthari Temple (Thrissur, Kerala)',
      'Walajapet Sri Dhanvantari Arogya Peedam (Tamil Nadu)',
      'Srirangam Dhanvantari Sannidhi (Tamil Nadu)',
    ],
    scripturalSources: ['Shrimad Bhagavatam (8th Skandha)', 'Sushruta Samhita', 'Brahmanda Purana', 'Vishnu Purana'],
    spiritualBenefits:
      'Invokes holistic physical, mental, and pranic healing, longevity, immunity, and compassion for healers.',
    recommendedSound: 'maha-mrityunjaya',
  },

  Hayagriva: {
    deity: 'Hayagriva',
    fullName: 'Lord Shri Lakshmi Hayagriva',
    sanskritName: 'भगवान् श्रीलक्ष्मीहयग्रीवः',
    title: 'Protector of the Vedas · Source of Pure Knowledge & Intellect',
    category: 'Vaishnava & Avatars',
    epithets: ['Hayavadana', 'Vagishwara', 'Jnananandamaya', 'Vedarakshaka', 'Lakshmi Hayagriva'],
    tattvaAndDomain:
      'Radiant white horse-headed incarnation of Lord Vishnu who rescued the stolen Vedas from Madhu-Kaitabha and imparts supreme clarity of intellect and speech.',
    abode: 'Vaikuntha & Oushadhagiri (Tiruvaheendrapuram)',
    familyAndLineage: 'Consort: Goddess Mahalakshmi; Foremost Worshipper: Swami Vedanta Desika & Goddess Saraswati herself',
    avatarsOrForms: ['Yoga Hayagriva', 'Lakshmi Hayagriva', 'Abhaya Hayagriva'],
    moolaMantra: {
      devanagari: 'ज्ञानानन्दमयं देवं निर्मलस्फटिकाकृतिम् । आधारं सर्वविद्यानां हयग्रीवमुपास्महे ॥',
      transliteration: 'Jnananandamayam Devam Nirmala Sphatikakritim, Adharam Sarvavidyanam Hayagrivam Upasmahe',
      meaning: 'We meditate upon Lord Hayagriva, pure as crystal, embodiment of knowledge and bliss, and foundation of all learning.',
    },
    gayatriMantra: {
      devanagari: 'ॐ वागीश्वराय विद्महे हयग्रीवाय धीमहि तन्नो हंसः प्रचोदयात्',
      transliteration: 'Om Vagishwaraya Vidmahe Hayagrivaya Dhimahi Tanno Hamsah Prachodayat',
    },
    sacredDay: 'Thursday & Shravana Purnima (Hayagriva Jayanti)',
    majorFestivals: ['Hayagriva Jayanti (Shravana Purnima)', 'Vijayadashami Vidyarambham', 'Shravana Nakshatra'],
    sacredOfferings: {
      flowers: 'White Lotus, Tulasi, Cardamom Garland (Elakkai Malai), Jasmine',
      naivedyam: 'Hayagriva Maddi (Chana dal, jaggery, coconut & ghee sweet), Milk Kheer',
      sacredItems: 'Cardamom garland, Sacred books, Pure Ghee lamp, White silk',
    },
    majorTemples: [
      'Tiruvaheendrapuram Hayagriva Hill (Tamil Nadu)',
      'Chettipunyam Yoga Hayagriva (Tamil Nadu)',
      'Parakala Matha Hayagriva (Mysuru, Karnataka)',
      'Hayagriva Madhava Temple (Hajo, Assam)',
    ],
    scripturalSources: ['Hayagriva Stotram (Swami Vedanta Desika)', 'Hayagriva Upanishad', 'Devi Bhagavatam', 'Mahabharata (Shanti Parva)'],
    spiritualBenefits:
      'Bestows photographic memory, mastery over complex studies, eloquence in debate, and spiritual enlightenment.',
    recommendedSound: 'veena',
  },

  Varaha: {
    deity: 'Varaha',
    fullName: 'Lord Shri Bhu Varaha Swamy',
    sanskritName: 'भगवान् श्रीभूवराहस्वामी',
    title: 'Third Dashavatara · Rescuer of Mother Earth (Bhudevi)',
    category: 'Vaishnava & Avatars',
    epithets: ['Yajna Varaha', 'Adi Varaha', 'Bhu Varaha', 'Shweta Varaha', 'Dharani Dhara'],
    tattvaAndDomain:
      'Third incarnation of Lord Vishnu who plunged into the cosmic ocean to vanquish Hiranyaksha and gently lifted Mother Earth (Bhudevi) back into her orbit.',
    abode: 'Tirumala Swami Pushkarini North Bank (Adi Varaha Kshetra) & Srimushnam',
    familyAndLineage: 'Consort: Mother Earth (Bhudevi); Revered as Kshetra Palaka of Tirumala (devotees visit Varaha Swamy before Venkateswara)',
    avatarsOrForms: ['Adi Varaha', 'Yajna Varaha', 'Pralaya Varaha', 'Lakshmi Varaha'],
    moolaMantra: {
      devanagari: 'ॐ नमो भगवते वराहरूपाय भूर्भुवः स्वः स्यात्पतये भूपतित्वं देह्येतद् दापय स्वाहा',
      transliteration: 'Om Namo Bhagavate Varaharupaya Bhur Bhuvah Svah Syatpataye Bhupatitvam Dehyetad Dapaya Swaha',
      meaning: 'Salutations to Lord Varaha, sovereign protector of Earth and bestower of stability and prosperity.',
    },
    gayatriMantra: {
      devanagari: 'ॐ धनुर्धराय विद्महे वक्रदंष्ट्राय धीमहि तन्नो वराहः प्रचोदयात्',
      transliteration: 'Om Dhanurdharaya Vidmahe Vakradamshtraya Dhimahi Tanno Varahah Prachodayat',
    },
    sacredDay: 'Wednesday, Saturday & Tritiya',
    majorFestivals: ['Varaha Jayanti (Bhadrapada Shukla Tritiya)', 'Tirumala Varaha Swamy Abhishekam'],
    sacredOfferings: {
      flowers: 'Tulasi, Yellow Marigold, Lotus',
      naivedyam: 'Sweet Pongal, Musta (Cyperus root), Coconut, Fruits',
      sacredItems: 'Earth/Bhumi Puja Samagri, Sandalwood, Camphor, Yellow cloth',
    },
    majorTemples: [
      'Sri Bhu Varaha Swamy (Tirumala, AP)',
      'Srimushnam Bhu Varaha Swamy (Tamil Nadu)',
      'Varaha Lakshmi Narasimha (Simhachalam, AP)',
      'Thiruvidanthai Nithya Kalyana Perumal (TN)',
    ],
    scripturalSources: ['Varaha Purana', 'Shrimad Bhagavatam (3rd Skandha)', 'Varaha Upanishad', 'Vishnu Purana'],
    spiritualBenefits:
      'Brings stability in property, home, and Vastu harmony; lifts devotees out of crises and grants grounding strength.',
    recommendedSound: 'om-namo-narayanaya',
  },

  Vamana: {
    deity: 'Vamana',
    fullName: 'Lord Shri Trivikrama Vamana',
    sanskritName: 'भगवान् श्रीवामनः (त्रिविक्रमः)',
    title: 'Fifth Dashavatara · Cosmic Measurer of the Three Worlds',
    category: 'Vaishnava & Avatars',
    epithets: ['Trivikrama', 'Urukrama', 'Upendra', 'Ulagalantha Perumal', 'Balibandhana'],
    tattvaAndDomain:
      'Fifth incarnation of Lord Vishnu appearing as a radiant Brahmachari before noble King Mahabali, expanding into cosmic Trivikrama to humble ego and bless total surrender.',
    abode: 'Vaikuntha & Thrikkakara / Kanchipuram',
    familyAndLineage: 'Parents: Maharshi Kashyapa & Aditi; Blessed Devotee: King Mahabali (made eternal guardian of Sutala)',
    avatarsOrForms: ['Vamana Brahmachari (with umbrella & kamandalu)', 'Trivikrama (measuring earth, sky & cosmos)'],
    moolaMantra: {
      devanagari: 'ॐ नमो भगवते त्रिविक्रमाय नमः',
      transliteration: 'Om Namo Bhagavate Trivikramaya Namah',
      meaning: 'I bow to Lord Trivikrama Vamana, whose three cosmic steps encompass all creation.',
    },
    gayatriMantra: {
      devanagari: 'ॐ वामनाय विद्महे त्रिविक्रमाय धीमहि तन्नो विष्णुः प्रचोदयात्',
      transliteration: 'Om Vamanaya Vidmahe Trivikramaya Dhimahi Tanno Vishnuh Prachodayat',
    },
    sacredDay: 'Thursday & Dwadashi (12th lunar day)',
    majorFestivals: ['Vamana Jayanti (Bhadrapada Shukla Dwadashi)', 'Onam (Thrikkakara, Kerala)'],
    sacredOfferings: {
      flowers: 'Tulasi, Thumba flowers, Marigold, Lotus',
      naivedyam: 'Payasam, Curd Rice, Banana, Sweet Jaggery rice',
      sacredItems: 'Sacred thread (Yajnopavita), Sandalwood, Umbrella charity (Chatra Daan)',
    },
    majorTemples: [
      'Thrikkakara Vamanamoorthy Temple (Kochi, Kerala)',
      'Ulagalantha Perumal (Kanchipuram, TN)',
      'Ulagalantha Perumal (Tirukoilur, TN)',
      'Vamana Temple (Khajuraho, MP)',
    ],
    scripturalSources: ['Rigveda (1.154 Vishnu Three Strides)', 'Vamana Purana', 'Shrimad Bhagavatam (8th Skandha)'],
    spiritualBenefits:
      'Cultivates genuine humility, generosity without pride, spiritual expansion, and protection from arrogance.',
    recommendedSound: 'om-namo-narayanaya',
  },

  Parashurama: {
    deity: 'Parashurama',
    fullName: 'Bhagavan Shri Parashurama',
    sanskritName: 'भगवान् श्रीपरशुरामः',
    title: 'Sixth Dashavatara · Chiranjeevi · Warrior-Sage of Dharma',
    category: 'Vaishnava & Avatars',
    epithets: ['Bhargava Rama', 'Jamadagnya', 'Chiranjeevi', 'Renuka Nandana', 'Parashudhara'],
    tattvaAndDomain:
      'Sixth Avesha Avatar of Lord Vishnu and immortal Chiranjeevi who balanced Brahminical austerity with fearless martial defense of the oppressed.',
    abode: 'Mahendragiri Mountain (Odisha) & Konkan-Kerala Coastal Belt',
    familyAndLineage: 'Parents: Maharshi Jamadagni & Devi Renuka; Supreme Guru: Lord Shiva (who gifted the Vidyudabhi Parashu axe); Disciples: Bhishma, Drona, Karna',
    avatarsOrForms: ['Bhargava Tapasvi', 'Parashu-bearing Dharma Rakshaka'],
    moolaMantra: {
      devanagari: 'ॐ नमो भगवते भार्गवरामाय नमः',
      transliteration: 'Om Namo Bhagavate Bhargavaramaya Namah',
      meaning: 'Salutations to Bhagavan Bhargava Parashurama, eternal guardian of righteousness and valor.',
    },
    gayatriMantra: {
      devanagari: 'ॐ जामदग्न्याय विद्महे महावीराय धीमहि तन्नो परशुरामः प्रचोदयात्',
      transliteration: 'Om Jamadagnyaya Vidmahe Mahaviraya Dhimahi Tanno Parashuramah Prachodayat',
    },
    sacredDay: 'Tuesday, Friday & Akshaya Tritiya',
    majorFestivals: ['Parashurama Jayanti (Akshaya Tritiya — Vaishakha Shukla Tritiya)'],
    sacredOfferings: {
      flowers: 'Red Lotus, Hibiscus, Tulasi, Bilva',
      naivedyam: 'Fruits, Sweet Payasam, Roasted grains, Coconut',
      sacredItems: 'Red Chandan, Vibhuti, Pure Ghee lamp',
    },
    majorTemples: [
      'Thiruvallam Sri Parasurama Swamy (Thiruvananthapuram, Kerala)',
      'Parshuram Temple (Chiplun, Maharashtra)',
      'Renuka & Parashurama Kshetra (Himachal Pradesh)',
      'Pajaka & Kumbhashi (Karnataka)',
    ],
    scripturalSources: ['Mahabharata', 'Brahmanda Purana', 'Shrimad Bhagavatam (9th Skandha)', 'Kalika Purana'],
    spiritualBenefits:
      'Awakens righteous courage, disciplined willpower, respect for teachers, and protection against injustice.',
    recommendedSound: 'shankha',
  },

  Jagannath: {
    deity: 'Jagannath',
    fullName: 'Lord Shri Jagannath (Mahaprabhu)',
    sanskritName: 'भगवान् श्रीजगन्नाथः (नीलाचलनाथः)',
    title: 'Lord of the Universe · Patitapavana of Puri Dham',
    category: 'Vaishnava & Avatars',
    epithets: ['Patitapavana (Savior of the Fallen)', 'Nilachalanatha', 'Darubrahma', 'Chakadola', 'Kalia Thakura'],
    tattvaAndDomain:
      'Compassionate cosmic form of Lord Krishna worshipped alongside Elder Brother Balabhadra and Sister Subhadra as Darubrahma (sacred neem wood), welcoming all humanity equally.',
    abode: 'Shri Purushottama Kshetra (Puri, Odisha) — One of the Char Dhams',
    familyAndLineage: 'Worshipped together with Lord Balabhadra, Devi Subhadra & Sudarshana; Consort: Goddess Mahalakshmi',
    avatarsOrForms: ['Darubrahma Chaturdha Murti', 'Suna Besha (Golden Attire)', 'Gajanana Besha', 'Ratha Yatra Nandighosha'],
    moolaMantra: {
      devanagari: 'ॐ नीलाचलनिवासाय नित्याय परमात्मने । बलभद्रसुभद्राभ्यां जगन्नाथाय ते नमः ॥',
      transliteration: 'Om Nilachala Nivasaya Nityaya Paramatmane, Balabhadra Subhadrabhyam Jagannathaya Te Namah',
      meaning: 'Salutations to eternal Supreme Lord Jagannath of Nilachala, worshipped with Balabhadra and Subhadra.',
    },
    gayatriMantra: {
      devanagari: 'ॐ जगन्नाथाय विद्महे नीलाद्रिनाथाय धीमहि तन्नो कृष्णः प्रचोदयात्',
      transliteration: 'Om Jagannathaya Vidmahe Niladrinathaya Dhimahi Tanno Krishnah Prachodayat',
    },
    sacredDay: 'Thursday, Ekadashi & Ashadha Shukla Dwitiya',
    majorFestivals: ['Puri Ratha Yatra', 'Snana Purnima', 'Bahuda Yatra', 'Chandan Yatra', 'Nabakalebara'],
    sacredOfferings: {
      flowers: 'Tulasi, Dayana, Padma (Lotus), Champaka, Jasmine',
      naivedyam: 'Mahaprasad (Abadha — 56 Sattvic dishes cooked in earthen pots), Khaja, Poda Pitha',
      sacredItems: 'Kasturi, Sandalwood, Silk Patta cloth, Camphor',
    },
    majorTemples: [
      'Shree Jagannath Mandir (Puri, Odisha)',
      'Jagannath Temple (Ahmedabad, Gujarat)',
      'Jagannath Temple (Hyderabad, Telangana)',
      'Jagannath Temple (Ranchi, Jharkhand)',
    ],
    scripturalSources: ['Skanda Purana (Purushottama Kshetra Mahatmyam)', 'Brahma Purana', 'Jagannathashtakam (Adi Shankaracharya)'],
    spiritualBenefits:
      'Dissolves pride and social barriers, showers boundless compassion, and grants blissful universal fellowship.',
    recommendedSound: 'khol',
  },

  Vitthala: {
    deity: 'Vitthala',
    fullName: 'Lord Shri Panduranga Vitthala (Vithoba)',
    sanskritName: 'भगवान् श्रीपाण्डुरङ्ग विठ्ठलः',
    title: 'Lord of Pandharpur · Beloved of the Warkari Saints',
    category: 'Vaishnava & Avatars',
    epithets: ['Panduranga', 'Vithoba', 'Vithu Mauli', 'Rakhumai Vallabha', 'Pundalika Varada'],
    tattvaAndDomain:
      'Tender form of Lord Krishna standing patiently upon a brick (Veet) with hands resting on His hips, honoring Bhakta Pundalika’s devotion to his elderly parents.',
    abode: 'Pandharpur on the banks of Chandrabhaga (Bhima) River, Maharashtra',
    familyAndLineage: 'Consort: Goddess Rakhumai (Rukmini); Beloved Saints: Sant Dnyaneshwar, Sant Namdev, Sant Tukaram, Sant Eknath, Sant Chokhamela',
    avatarsOrForms: ['Panduranga standing on the sacred brick', 'Vithoba-Rakhumai'],
    moolaMantra: {
      devanagari: 'पुण्डलीक वरदा हरी विठ्ठल · राम कृष्ण हरी',
      transliteration: 'Pundalika Varada Hari Vitthala · Ram Krishna Hari',
      meaning: 'O Lord Hari Vitthala, granter of boons to devoted Pundalika — Rama, Krishna, Hari!',
    },
    gayatriMantra: {
      devanagari: 'ॐ पाण्डुरङ्गाय विद्महे विठ्ठलाय धीमहि तन्नो कृष्णः प्रचोदयात्',
      transliteration: 'Om Pandurangaya Vidmahe Vitthalaya Dhimahi Tanno Krishnah Prachodayat',
    },
    sacredDay: 'Ekadashi (especially Ashadhi & Kartiki Ekadashi)',
    majorFestivals: ['Ashadhi Ekadashi Wari', 'Kartiki Ekadashi', 'Maghi & Chaitri Ekadashi'],
    sacredOfferings: {
      flowers: 'Tulasi Mala (108-bead Tulasi garland), Marigold, Jasmine',
      naivedyam: 'Poha, Dahi-Kala, Pedha, Sabudana Khichdi (on Ekadashi)',
      sacredItems: 'Abir-Bukka (fragrant dark powder), Gopichandan, Saffron Warkari flag, Mridanga & Tal',
    },
    majorTemples: [
      'Shri Vitthal-Rukmini Mandir (Pandharpur, Maharashtra)',
      'Alandi & Dehu Warkari Kshetras (Maharashtra)',
      'Vittala Temple (Hampi, Karnataka)',
    ],
    scripturalSources: ['Panduranga Ashtakam (Adi Shankaracharya)', 'Abhanga Gatha (Sant Tukaram & Namdev)', 'Padma Purana (Panduranga Mahatmyam)'],
    spiritualBenefits:
      'Inspires deep filial love for parents, humble egalitarian devotion, simplicity, and joyful community kirtan.',
    recommendedSound: 'manjira',
  },

  Bhairava: {
    deity: 'Bhairava',
    fullName: 'Lord Shri Kala Bhairava',
    sanskritName: 'भगवान् श्रीकालभैरवः',
    title: 'Fierce Aspect of Shiva · Guardian of Time, Kashi & Sacred Directions',
    category: 'Shaiva & Guardians',
    epithets: ['Kala Bhairava', 'Batuka Bhairava', 'Swarnakarshana Bhairava', 'Kashi Kotwal', 'Kshetrapala'],
    tattvaAndDomain:
      'Powerful protective manifestation of Lord Shiva who governs Time (Kala), guards all Shakti Peethas and sacred Kashi, and shields sincere seekers from fear and deceit.',
    abode: 'Kashi (Varanasi — Kotwal of Kashi) & Ujjain',
    familyAndLineage: 'Fierce form of Lord Mahadeva Shiva; Consort: Maa Bhairavi; Eight Forms: Ashta Bhairava; Vahana: Sacred Dog (Shwana)',
    avatarsOrForms: ['Kala Bhairava', 'Batuka Bhairava (benevolent youthful form)', 'Swarnakarshana Bhairava', 'Ashta Bhairava'],
    moolaMantra: {
      devanagari: 'ॐ कालभैरवाय नमः',
      transliteration: 'Om Kalabhairavaya Namah',
      meaning: 'I bow to Lord Kala Bhairava, Master of Time and fearless guardian of dharma.',
    },
    gayatriMantra: {
      devanagari: 'ॐ कालकालाय विद्महे कालातीताय धीमहि तन्नो कालभैरवः प्रचोदयात्',
      transliteration: 'Om Kalakalaya Vidmahe Kalatitaya Dhimahi Tanno Kalabhairavah Prachodayat',
    },
    sacredDay: 'Sunday, Tuesday & Kalashtami (Krishna Paksha Ashtami)',
    majorFestivals: ['Kalabhairava Jayanti (Margashirsha Krishna Ashtami)', 'Monthly Kalashtami'],
    sacredOfferings: {
      flowers: 'Red Hibiscus, Bilva leaves, Cashew/Vada garland',
      naivedyam: 'Urad Dal Vada, Jalebi, Sweet Pongal, Feeding stray dogs with kindness',
      sacredItems: 'Mustard oil lamp, Black sesame, Vibhuti, Red thread',
    },
    majorTemples: [
      'Kaal Bhairav Mandir (Varanasi, UP)',
      'Kaal Bhairav Temple (Ujjain, MP)',
      'Kalabhairaveshwara (Adichunchanagiri, Karnataka)',
      'Sirkazhi Sattainathar (Tamil Nadu)',
    ],
    scripturalSources: ['Kalabhairava Ashtakam (Adi Shankaracharya)', 'Shiva Purana', 'Rudrayamala Tantra', 'Skanda Purana'],
    spiritualBenefits:
      'Instills mastery over time, removes chronic fear, legal/travel hurdles, and protects the household with vigilant grace.',
    recommendedSound: 'maha-mrityunjaya',
  },

  Lalita: {
    deity: 'Lalita',
    fullName: 'Goddess Shri Lalita Maha Tripurasundari',
    sanskritName: 'श्रीललिता महात्रिपुरसुन्दरी',
    title: 'Empress of Sri Chakra · Sovereign of Sri Vidya & Cosmic Beauty',
    category: 'Adi Shakti & Devi',
    epithets: ['Rajarajeshwari', 'Tripurasundari', 'Shodashi', 'Kamakshi', 'Kameshwari', 'Shri Mata'],
    tattvaAndDomain:
      'Third Mahavidya and Supreme Empress of the Sri Vidya tradition residing at the Bindu of the Sri Chakra, uniting bliss, beauty, wisdom, and non-dual liberation.',
    abode: 'Chintamani Griha in Manidvipa & Sri Chakra Bindu',
    familyAndLineage: 'Consort: Lord Kameshwara (Shiva); Ministers: Mantrini (Shyamala/Raja Matangi) & Dandanatha (Varahi); Sons: Ganesha & Skanda',
    avatarsOrForms: ['Bala Tripurasundari', 'Shodashi', 'Rajarajeshwari', 'Kanchi Kamakshi'],
    moolaMantra: {
      devanagari: 'ॐ श्रीं ह्रीं क्लीं ऐं सौः ॐ श्री ललिता महात्रिपुरसुन्दर्यै नमः',
      transliteration: 'Om Shrim Hrim Klim Aim Sauh Om Sri Lalita Maha Tripurasundaryai Namah',
      meaning: 'Salutations to the Supreme Mother Lalita Tripurasundari, radiant Empress of the three worlds.',
    },
    gayatriMantra: {
      devanagari: 'ॐ ऐं त्रिपुरादेव्यै विद्महे क्लीं कामेश्वर्यै धीमहि सौः तन्नः क्लिन्ना प्रचोदयात्',
      transliteration: 'Om Aim Tripuradevyai Vidmahe Klim Kameshvaryai Dhimahi Sauh Tannah Klinna Prachodayat',
    },
    sacredDay: 'Friday (Shukravara) & Purnima',
    majorFestivals: ['Lalita Panchami (Navaratri Day 5)', 'Sharad Navaratri', 'Vasant Navaratri', 'Purnima Sri Chakra Puja'],
    sacredOfferings: {
      flowers: 'Red Lotus, Jasmine, Hibiscus, Sugarcane blossoms',
      naivedyam: 'Saffron Payasam, Sugarcane juice, Pomegranate, Coconut',
      sacredItems: 'Kumkum Archana, Sri Yantra / Meru, Pure Ghee lamp, Silk red vastra',
    },
    majorTemples: [
      'Kanchi Kamakshi Amman (Tamil Nadu)',
      'Sringeri Sharada & Sri Chakra Peetham (Karnataka)',
      'Thirumeeyachur Lalithambigai (Tamil Nadu)',
      'Devipuram Sahasrakshi Meru (Andhra Pradesh)',
    ],
    scripturalSources: ['Lalita Sahasranama (Brahmanda Purana)', 'Lalita Trishati', 'Saundarya Lahari', 'Tripura Rahasya'],
    spiritualBenefits:
      'Harmonizes material fulfillment (Bhoga) with spiritual liberation (Moksha), cultivating serenity, grace, and inner radiance.',
    recommendedSound: 'durga-mantra',
  },

  Meenakshi: {
    deity: 'Meenakshi',
    fullName: 'Goddess Shri Meenakshi Amman (Tadataka)',
    sanskritName: 'माँ मीनाक्षी देवी (मदुरै ईश्वरी)',
    title: 'Emerald Empress of Madurai · Fish-Eyed Sovereign of Watchful Compassion',
    category: 'Adi Shakti & Devi',
    epithets: ['Angayarkanni', 'Tadataka Pirattiyar', 'Maragathavalli', 'Madurai Arasi', 'Shyamala'],
    tattvaAndDomain:
      'Incarnation of Maa Parvati who emerged from King Malayadwaja Pandya’s sacred fire; like a fish nurturing its young through constant loving gaze, She watches over every devotee.',
    abode: 'Madurai Meenakshi Sundareswarar Temple (Tamil Nadu)',
    familyAndLineage: 'Foster Parents: King Malayadwaja Pandya & Queen Kanchanamala; Consort: Lord Sundareswarar (Shiva); Brother: Lord Kallazhagar (Vishnu)',
    avatarsOrForms: ['Emerald-hued Meenakshi holding lotus & parrot', 'Pattabhisheka Queen of Madurai'],
    moolaMantra: {
      devanagari: 'ॐ श्री मीनाक्षी देव्यै नमः',
      transliteration: 'Om Sri Meenakshi Devyai Namah',
      meaning: 'I bow to Goddess Meenakshi, whose compassionate gaze nurtures and protects all worlds.',
    },
    gayatriMantra: {
      devanagari: 'ॐ उन्निद्रायै विद्महे श्रीमीनाक्ष्यै धीमहि तन्नो देवी प्रचोदयात्',
      transliteration: 'Om Unnidrayai Vidmahe Sri Meenakshyai Dhimahi Tanno Devi Prachodayat',
    },
    sacredDay: 'Friday & Chitra Purnima',
    majorFestivals: ['Chithirai Thiruvizha (Meenakshi Thirukalyanam)', 'Navaratri', 'Aadi Pooram'],
    sacredOfferings: {
      flowers: 'Madurai Malli (Jasmine), Lotus, Red Rose, Vilvam',
      naivedyam: 'Sweet Pongal, Payasam, Banana, Coconut',
      sacredItems: 'Green silk saree, Haldi-Kumkum, Jasmine garland, Camphor',
    },
    majorTemples: [
      'Arulmigu Meenakshi Sundareswarar Temple (Madurai, Tamil Nadu)',
    ],
    scripturalSources: ['Meenakshi Pancharatnam (Adi Shankaracharya)', 'Tiruvilaiyadal Puranam', 'Halasya Mahatmyam (Skanda Purana)'],
    spiritualBenefits:
      'Brings marital harmony, courageous leadership, artistic grace, and the constant shelter of Divine Motherhood.',
    recommendedSound: 'durga-mantra',
  },

  Ganga: {
    deity: 'Ganga',
    fullName: 'Goddess Maa Ganga (Bhagirathi)',
    sanskritName: 'माँ गङ्गा देवी (भागीरथी)',
    title: 'Celestial Purifier · River of Moksha · Flowing Grace of Heaven',
    category: 'Adi Shakti & Devi',
    epithets: ['Bhagirathi', 'Jahnavi', 'Vishnupadi', 'Tripathaga (Flowing in Three Worlds)', 'Alakananda', 'Mandakini'],
    tattvaAndDomain:
      'Living celestial river goddess brought from heaven to earth through King Bhagiratha’s penance and cushioned by Lord Shiva’s matted locks to purify and liberate humanity.',
    abode: 'Gomukh (Gangotri), Haridwar, Prayagraj & Kashi Ghats',
    familyAndLineage: 'Parents: King Himavan & Menavati; Elder Sister of Maa Parvati; Flowed from Lord Vishnu’s feet through Lord Shiva’s Jata; Mother of Bhishma',
    avatarsOrForms: ['Tripathaga (Mandakini in Heaven, Ganga on Earth, Bhogavati in Netherworlds)', 'Gangotri Bhagirathi'],
    moolaMantra: {
      devanagari: 'ॐ नमो गङ्गायै विश्वरूपिण्यै नारायण्यै नमो नमः',
      transliteration: 'Om Namo Gangayai Vishwarupinyai Narayanyai Namo Namah',
      meaning: 'Salutations again and again to Mother Ganga, universal purifier and living grace of Narayana.',
    },
    gayatriMantra: {
      devanagari: 'ॐ त्रिपथगामिन्यै विद्महे रुद्रपत्न्यै धीमहि तन्नो गङ्गा प्रचोदयात्',
      transliteration: 'Om Tripathagaminyai Vidmahe Rudrapatnyai Dhimahi Tanno Ganga Prachodayat',
    },
    sacredDay: 'Daily Twilight (Ganga Aarti) & Jyeshtha Shukla Dashami',
    majorFestivals: ['Ganga Dussehra', 'Ganga Saptami', 'Maha Kumbh & Magh Mela', 'Dev Deepavali'],
    sacredOfferings: {
      flowers: 'Marigold & Rose floating Leaf Diya (Deepdaan)',
      naivedyam: 'Milk, Fruits, Mishri, Pure Water Arghya',
      sacredItems: 'Copper Kalasha of Ganga Jal, Camphor, Brass Aarti lamps',
    },
    majorTemples: [
      'Gangotri Dham (Uttarakhand)',
      'Har Ki Pauri (Haridwar)',
      'Dashashwamedh Ghat (Varanasi)',
      'Triveni Sangam (Prayagraj)',
      'Gangasagar (West Bengal)',
    ],
    scripturalSources: ['Ganga Stotram (Adi Shankaracharya)', 'Valmiki Ramayana (Bala Kanda)', 'Skanda Purana', 'Ganga Lahari'],
    spiritualBenefits:
      'Cleanses inner negativity, brings peace to ancestors (Pitru Tarpana), fosters purity of mind, and inspires serene flow in life.',
    recommendedSound: 'bells',
  },

  Universal: {
    deity: 'Universal',
    fullName: 'Parabrahman · Universal Sanatana Dharma',
    sanskritName: 'परब्रह्म · सर्वदेवता एकत्वम्',
    title: 'Ekam Sat Vipra Bahudha Vadanti · One Supreme Truth in Many Forms',
    category: 'Trimurti & Cosmic',
    epithets: ['Parabrahman', 'Paramatman', 'Omkara (Pranava)', 'Sat-Chit-Ananda', 'Ishvara', 'Antaryami'],
    tattvaAndDomain:
      'The non-dual, all-pervading Infinite Consciousness celebrated in the Rigveda ("Truth is One; the wise call It by many names") uniting all paths, deities, and beings.',
    abode: 'Hridayakasha (The Sacred Space of the Heart) & Every Atom of Creation',
    familyAndLineage: 'Source of the Trimurti, Adi Shakti, all Avatars, Rishis, and the eternal Vasudhaiva Kutumbakam (One World Family)',
    avatarsOrForms: ['Nirguna Brahman (Formless)', 'Saguna Ishvara (Every Chosen Ishta Devata)', 'Pranava Om'],
    moolaMantra: {
      devanagari: 'ॐ सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः । सर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत् ॥',
      transliteration: 'Om Sarve Bhavantu Sukhinah Sarve Santu Niramayah, Sarve Bhadrani Pashyantu Ma Kashchid Duhkhabhag Bhavet',
      meaning: 'May all beings everywhere be happy, healthy, see auspiciousness, and be free from suffering.',
    },
    gayatriMantra: {
      devanagari: 'ॐ पूर्णमदः पूर्णमिदं पूर्णात्पूर्णमुदच्यते । पूर्णस्य पूर्णमादाय पूर्णमेवावशिष्यते ॥',
      transliteration: 'Om Purnamadah Purnamidam Purnat Purnamudachyate, Purnasya Purnamadaya Purnamevavashishyate',
    },
    sacredDay: 'Every Day — Especially Brahma Muhurta & Sandhya Twilight',
    majorFestivals: ['Guru Purnima', 'Deepavali', 'Makar Sankranti', 'Daily Sandhya Prarthana'],
    sacredOfferings: {
      flowers: 'Pure Love, Gratitude, Fresh Seasonal Blossoms',
      naivedyam: 'Sattvic Food shared in gratitude (Prasadam)',
      sacredItems: 'Sacred Diya, Incense, Silence, Seva (Selfless Service)',
    },
    majorTemples: [
      'The Sanctuary of One’s Own Heart (Atma Linga)',
      'Every Home Pooja Altar & Sacred Pilgrimage across Bharat',
    ],
    scripturalSources: ['Rigveda (1.164.46)', 'Isha & Mandukya Upanishads', 'Shrimad Bhagavad Gita', 'Shanti Mantras'],
    spiritualBenefits:
      'Cultivates universal harmony, inner equanimity, boundless compassion, and direct realization of peace.',
    recommendedSound: 'om',
  },
};

export const ALL_COMPLETE_DEITIES: CompleteDeityProfile[] = Object.values(COMPLETE_DEITY_PROFILES);
