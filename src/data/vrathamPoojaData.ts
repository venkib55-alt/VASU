import type { Deity, SoundPreset } from '../types';
import type { SacredArtworkKey } from './sacredArtwork';

export type VrathamCategory =
  | 'Trimurti & Avataras'
  | 'Devi & Shakti'
  | 'Ganesha, Murugan & Guardians'
  | 'Surya, Guru & Navagraha';

export interface PoojaStep {
  stepNumber: number;
  upacharaSanskrit: string;
  upacharaName: string;
  mantraSanskrit: string;
  transliteration: string;
  actionGuide: string;
}

export interface VrathamPoojaSpec {
  id: string;
  order: number;
  deity: Deity;
  vrathamName: string;
  sanskritName: string;
  deityTitle: string;
  category: VrathamCategory;
  sacredDay: string;
  auspiciousTiming: string;
  duration: string;
  recommendedInstrument: SoundPreset;
  artworkKey: SacredArtworkKey;
  spiritualSignificance: string;
  upavasaNiyama: string;
  samagriList: string[];
  naivedyamPrasadam: string;
  sankalpamSanskrit: string;
  sankalpamTransliteration: string;
  sankalpamMeaning: string;
  shodashopacharaSteps: PoojaStep[];
  vrathaKathaTitle: string;
  vrathaKathaParagraphs: string[];
  udyapanamAndPhalashruti: string;
}

interface DeityRitualSeeds {
  deitySanskritDative: string; // e.g., "श्रीसत्यनारायणस्वामिने"
  deityTranslitDative: string; // e.g., "Śrī Satyanārāyaṇasvāmine"
  deityDisplay: string;
  dhyanamSanskrit: string;
  dhyanamTranslit: string;
  dhyanamAction: string;
  avahanamNote: string;
  snanamNote: string;
  vastramNote: string;
  gandhamPushpamNote: string;
  archanaMantrasSanskrit: string;
  archanaMantrasTranslit: string;
  archanaAction: string;
  naivedyamOffering: string;
  aartiSanskrit: string;
  aartiTranslit: string;
  prarthanaSanskrit: string;
  prarthanaTranslit: string;
}

/**
 * Builds the complete authentic 16-step Shodashopachara Pooja Vidhanam tailored to each deity's
 * Dhyana shloka, Archana namavali, Naivedyam, and Prarthana mantras.
 */
function buildShodashopacharaSteps(s: DeityRitualSeeds): PoojaStep[] {
  return [
    {
      stepNumber: 1,
      upacharaSanskrit: 'आचमनम् एवं ध्यानम्',
      upacharaName: 'Achamanam & Dhyanam (Purification & Meditation)',
      mantraSanskrit: s.dhyanamSanskrit,
      transliteration: s.dhyanamTranslit,
      actionGuide: `Take three small sips of clean water with a copper spoon (Achamanam), sit facing East or North on a clean mat, close your eyes, and meditate on ${s.deityDisplay}. ${s.dhyanamAction}`,
    },
    {
      stepNumber: 2,
      upacharaSanskrit: 'आवाहनम्',
      upacharaName: 'Avahanam (Sacred Invocation)',
      mantraSanskrit: `ॐ आगच्छ देवदेवेश तेजोराशे जगत्पते । क्रियमाणां मया पूजां गृहाण सुरसत्तम ॥\n${s.deitySanskritDative} नमः आवाहयामि ॥`,
      transliteration: `Om Āgaccha Devadeveśa Tejorāśe Jagatpate | Kriyamāṇāṁ Mayā Pūjāṁ Gṛhāṇa Surasattama || ${s.deityTranslitDative} Namaḥ Āvāhayāmi ||`,
      actionGuide: `Hold fresh flowers and turmeric-coated Akshata (unbroken rice) in joined palms, invite ${s.deityDisplay} into the Kalasha or murti, and place the flowers gently at the altar. ${s.avahanamNote}`,
    },
    {
      stepNumber: 3,
      upacharaSanskrit: 'आसनम्',
      upacharaName: 'Asanam (Offering the Sacred Seat)',
      mantraSanskrit: `नानारत्नसमायुक्तं कार्तस्वरविभूषितम् । आसनं देवदेवेश प्रीत्यर्थं प्रतिगृह्यताम् ॥\n${s.deitySanskritDative} नमः नवरत्नखचित सिंहासनं समर्पयामि ॥`,
      transliteration: `Nānāratna-Samāyuktaṁ Kārtasvara-Vibhūṣitam | Āsanaṁ Devadeveśa Prītyarthaṁ Pratigṛhyatām || ${s.deityTranslitDative} Namaḥ Navaratna-Khacita Siṁhāsanaṁ Samarpayāmi ||`,
      actionGuide: `Offer Akshata and a fresh flower beneath the murti or Kalasha as a jeweled golden throne for ${s.deityDisplay}.`,
    },
    {
      stepNumber: 4,
      upacharaSanskrit: 'पाद्यम्',
      upacharaName: 'Padyam (Washing the Lotus Feet)',
      mantraSanskrit: `गङ्गादि सर्वतीर्थेभ्यः मया प्रार्थनयाहृतम् । तोयमेतत् सुखस्पर्शं पाद्यार्थं प्रतिगृह्यताम् ॥\n${s.deitySanskritDative} नमः पादयोः पाद्यं समर्पयामि ॥`,
      transliteration: `Gaṅgādi Sarvatīrthebhyaḥ Mayā Prārthanayāhṛtam | Toyametat Sukhasparśaṁ Pādyārthaṁ Pratigṛhyatām || ${s.deityTranslitDative} Namaḥ Pādayoḥ Pādyaṁ Samarpayāmi ||`,
      actionGuide: `Offer one spoon of fragrant pure water into the Arghya vessel (or sprinkle gently at the feet of the deity) with humility and devotion.`,
    },
    {
      stepNumber: 5,
      upacharaSanskrit: 'अर्घ्यम्',
      upacharaName: 'Arghyam (Offering Water for the Hands)',
      mantraSanskrit: `गन्धपुष्पाक्षतैर्युक्तम् अर्घ्यं सम्पादितं मया । गृहाण त्वं महादेव प्रसन्ना भव सर्वदा ॥\n${s.deitySanskritDative} नमः हस्तयोः अर्घ्यं समर्पयामि ॥`,
      transliteration: `Gandha-Puṣpākṣatair-Yuktam Arghyaṁ Sampāditaṁ Mayā | Gṛhāṇa Tvaṁ Mahādeva Prasannā Bhava Sarvadā || ${s.deityTranslitDative} Namaḥ Hastayoḥ Arghyaṁ Samarpayāmi ||`,
      actionGuide: `Offer water infused with a pinch of sandalwood paste and flower petals into the offering plate as a respectful welcome.`,
    },
    {
      stepNumber: 6,
      upacharaSanskrit: 'आचमनीयम्',
      upacharaName: 'Achamaniyam (Pure Water for Sipping)',
      mantraSanskrit: `कर्पूरेण सुगन्धेन वासितं स्वादु शीतलम् । तोयमाचमनीयार्थं गृहाण परमेश्वर ॥\n${s.deitySanskritDative} नमः मुखे शुद्ध आचमनीयं समर्पयामि ॥`,
      transliteration: `Karpūreṇa Sugandhena Vāsitaṁ Svādu Śītalam | Toyam-Ācamanīyārthaṁ Gṛhāṇa Parameśvara || ${s.deityTranslitDative} Namaḥ Mukhe Śuddha Ācamanīyaṁ Samarpayāmi ||`,
      actionGuide: `Offer a spoon of cool, pure water (optionally scented with edible camphor or tulasi/cardamom) for sacred sipping.`,
    },
    {
      stepNumber: 7,
      upacharaSanskrit: 'पञ्चामृत एवं शुद्धोदक स्नानम्',
      upacharaName: 'Snanam (Panchamrita & Pure Water Bath)',
      mantraSanskrit: `मन्दाकिन्यास्तु यद्वारि सर्वपापहरं शुभम् । तदिदं कल्पितं देव स्नानार्थं प्रतिगृह्यताम् ॥\n${s.deitySanskritDative} नमः पञ्चामृत एवं शुद्धोदक स्नानं समर्पयामि ॥`,
      transliteration: `Mandākinyāstu Yadvāri Sarvapāpaharaṁ Śubham | Tadidaṁ Kalpitaṁ Deva Snānārthaṁ Pratigṛhyatām || ${s.deityTranslitDative} Namaḥ Pañcāmṛta Evaṁ Śuddhodaka Snānaṁ Samarpayāmi ||`,
      actionGuide: `${s.snanamNote} If worshipping a framed picture or clay murti, gently sprinkle pure water with a flower petal (Prokshana) and wipe dry with a clean cloth.`,
    },
    {
      stepNumber: 8,
      upacharaSanskrit: 'वस्त्रम्',
      upacharaName: 'Vastram (Offering Sacred Attire)',
      mantraSanskrit: `सर्वभूषाधिके सौम्ये लोकलज्जा निवारणे । मयोपपादिते तुभ्यं वाससी प्रतिगृह्यताम् ॥\n${s.deitySanskritDative} नमः वस्त्रयुग्मं समर्पयामि ॥`,
      transliteration: `Sarvabhūṣādhike Saumye Lokalajjā Nivāraṇe | Mayopapādite Tubhyaṁ Vāsasī Pratigṛhyatām || ${s.deityTranslitDative} Namaḥ Vastrayugmaṁ Samarpayāmi ||`,
      actionGuide: `${s.vastramNote} Alternatively offer a sacred cotton Vastram garland (Gejje Vastra) dipped in turmeric and kumkum.`,
    },
    {
      stepNumber: 9,
      upacharaSanskrit: 'यज्ञोपवीतम् एवं आभरणम्',
      upacharaName: 'Yajnopavitam & Abharanam (Sacred Thread & Ornaments)',
      mantraSanskrit: `नवभिस्तन्तुभिर्युक्तं त्रिगुणं देवतामयम् । उपवीतं मया दत्तं गृहाण परमेश्वर ॥\n${s.deitySanskritDative} नमः यज्ञोपवीतं समर्पयामि ॥`,
      transliteration: `Navabhis-Tantubhir-Yuktaṁ Triguṇaṁ Devatāmayam | Upavītaṁ Mayā Dattaṁ Gṛhāṇa Parameśvara || ${s.deityTranslitDative} Namaḥ Yajñopavītaṁ Samarpayāmi ||`,
      actionGuide: `Offer a sacred cotton thread (Yajnopavitam) or turmeric-anointed Akshata and floral ornaments to ${s.deityDisplay}.`,
    },
    {
      stepNumber: 10,
      upacharaSanskrit: 'गन्धम्, हरिद्रा एवं कुङ्कुमम्',
      upacharaName: 'Gandham, Haldi & Kumkum (Sandalwood & Tilak)',
      mantraSanskrit: `श्रीखण्डं चन्दनं दिव्यं गन्धाढ्यं सुमनोहरम् । विलेपनं सुरश्रेष्ठ चन्दनं प्रतिगृह्यताम् ॥\n${s.deitySanskritDative} नमः दिव्य श्रीचन्दनं कुङ्कुमं समर्पयामि ॥`,
      transliteration: `Śrīkhaṇḍaṁ Candanaṁ Divyaṁ Gandhāḍhyaṁ Sumanoharam | Vilepanaṁ Suraśreṣṭha Candanaṁ Pratigṛhyatām || ${s.deityTranslitDative} Namaḥ Divya Śrīcandanaṁ Kuṅkumaṁ Samarpayāmi ||`,
      actionGuide: `${s.gandhamPushpamNote}`,
    },
    {
      stepNumber: 11,
      upacharaSanskrit: 'पुष्प एवं अष्टोत्तर अर्चना',
      upacharaName: 'Pushpa & Ashtottara Archana (Sacred Flowers & Names)',
      mantraSanskrit: s.archanaMantrasSanskrit,
      transliteration: s.archanaMantrasTranslit,
      actionGuide: `${s.archanaAction}`,
    },
    {
      stepNumber: 12,
      upacharaSanskrit: 'धूपम्',
      upacharaName: 'Dhupam (Fragrant Incense Offering)',
      mantraSanskrit: `वनस्पतिरसोद्भूतो गन्धाढ्यो गन्ध उत्तमः । आघ्रेयः सर्वदेवानां धूपोऽयं प्रतिगृह्यताम् ॥\n${s.deitySanskritDative} नमः धूपमाघ्रापयामि ॥`,
      transliteration: `Vanaspatirasodbhūto Gandhāḍhyo Gandha Uttamaḥ | Āghreyaḥ Sarvadevānāṁ Dhūpo'yaṁ Pratigṛhyatām || ${s.deityTranslitDative} Namaḥ Dhūpam-Āghrāpayāmi ||`,
      actionGuide: `Light natural sandalwood, sambrani, or dhoop incense, ring the temple bell softly with your left hand, and wave the fragrant smoke clockwise three times before ${s.deityDisplay}.`,
    },
    {
      stepNumber: 13,
      upacharaSanskrit: 'दीपम्',
      upacharaName: 'Deepam (Sacred Ghee or Sesame Lamp)',
      mantraSanskrit: `साज्यं च वर्तिसंयुक्तं वह्निना योजितं मया । दीपं गृहाण देवेश त्रैलोक्यतिमिरापहम् ॥\n${s.deitySanskritDative} नमः दीपं दर्शयामि ॥`,
      transliteration: `Sājyaṁ Ca Vartisaṁyuktaṁ Vahninā Yojitaṁ Mayā | Dīpaṁ Gṛhāṇa Deveśa Trailokyatimirāpaham || ${s.deityTranslitDative} Namaḥ Dīpaṁ Darśayāmi ||`,
      actionGuide: `Wave a lit single-wick or five-wick brass lamp (ghee or sesame oil) clockwise three times while ringing the bell, offering inner illumination to the Lord.`,
    },
    {
      stepNumber: 14,
      upacharaSanskrit: 'नैवेद्यम् एवं ताम्बूलम्',
      upacharaName: 'Naivedyam & Tambulam (Sacred Food & Betel Offering)',
      mantraSanskrit: `ॐ भूर्भुवः सुवः । तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि । धियो यो नः प्रचोदयात् ॥\nसत्यं त्वर्तेन परिषिञ्चामि । अमृतमस्तु अमृतोपस्तरणमसि । प्राणाय स्वाहा अपानाय स्वाहा व्यानाय स्वाहा उदानाय स्वाहा समानाय स्वाहा ॥\n${s.deitySanskritDative} नमः महानैवेद्यं ताम्बूलं च समर्पयामि ॥`,
      transliteration: `Om Bhūr Bhuvaḥ Suvaḥ | Tat Savitur Vareṇyaṁ Bhargo Devasya Dhīmahi | Dhiyo Yo Naḥ Pracodayāt || Satyaṁ Tvartena Pariṣiñcāmi | Prāṇāya Svāhā Apānāya Svāhā Vyānāya Svāhā Udānāya Svāhā Samānāya Svāhā || ${s.deityTranslitDative} Namaḥ Mahānaivedyaṁ Tāmbūlaṁ Ca Samarpayāmi ||`,
      actionGuide: `Place the freshly prepared offering (${s.naivedyamOffering}) along with fresh fruits, coconut, and betel leaves with areca nut (Tambulam) before the altar. Sprinkle water clockwise around the plate and gently wave your palm from the food toward the deity five times (Pancha Prana Mudra).`,
    },
    {
      stepNumber: 15,
      upacharaSanskrit: 'कर्पूर नीराजनम् (आरती)',
      upacharaName: 'Karpura Neerajanam (Camphor Aarti)',
      mantraSanskrit: s.aartiSanskrit,
      transliteration: s.aartiTranslit,
      actionGuide: `Light pure camphor on a brass aarti plate, stand respectfully, ring the bell, and wave the flame clockwise in circular motions from the deity's feet to crown. After waving, pass your palms gently over the warm flame and touch your eyes in reverence.`,
    },
    {
      stepNumber: 16,
      upacharaSanskrit: 'मन्त्रपुष्पम्, प्रदक्षिणा एवं क्षमाप्रार्थना',
      upacharaName: 'Mantrapushpam, Pradakshina & Kshama Prarthana (Closing Prayer)',
      mantraSanskrit: `${s.prarthanaSanskrit}\nयानि कानि च पापानि जन्मान्तरकृतानि च । तानि तानि विनश्यन्ति प्रदक्षिण पदे पदे ॥\nकायेन वाचा मनसेन्द्रियैर्वा बुद्ध्यात्मना वा प्रकृतेः स्वभावात् । करोमि यद्यत्सकलं परस्मै नारायणायेति समर्पयामि ॥`,
      transliteration: `${s.prarthanaTranslit} Yāni Kāni Ca Pāpāni Janmāntara-Kṛtāni Ca | Tāni Tāni Vinaśyanti Pradakṣiṇa Pade Pade || Kāyena Vācā Manasendriyair-Vā Buddhyātmanā Vā Prakṛteḥ Svabhāvāt | Karomi Yadyat Sakalaṁ Parasmai Nārāyaṇāyeti Samarpayāmi ||`,
      actionGuide: `Offer a handful of flowers (Mantrapushpam), turn clockwise three times in place (Atma Pradakshina), perform full prostration (Namaskaram), ask forgiveness for any inadvertent omissions, and distribute sacred Tirtham and Prasadam to all family members and guests.`,
    },
  ];
}

export const ALL_GODS_VRATHAM_POOJA: VrathamPoojaSpec[] = [
  {
    id: 'satyanarayana-vratham',
    order: 1,
    deity: 'Vishnu',
    vrathamName: 'Shri Satyanarayana Swamy Vratham',
    sanskritName: 'श्रीसत्यनारायणस्वामी व्रतम्',
    deityTitle: 'Lord Vishnu as Satyanarayana (Embodiment of Eternal Truth)',
    category: 'Trimurti & Avataras',
    sacredDay: 'Purnima (Full Moon), Ekadashi, Sankranti, or auspicious family milestones',
    auspiciousTiming: 'Pradosha twilight (evening) or clean morning before noon',
    duration: '60–90 minutes (including 5-chapter Katha)',
    recommendedInstrument: 'shankha',
    artworkKey: 'vrathamSatyanarayana',
    spiritualSignificance:
      'Prescribed by Lord Vishnu Himself to Sage Narada in the Reva Khanda of the Skanda Purana, Shri Satyanarayana Vratham is the premier household ritual of Kali Yuga. It invokes truth, family harmony, gratitude during new beginnings (housewarming, marriage, career, childbirth), and liberation from sorrow.',
    upavasaNiyama:
      'Observe a light sattvic fast (milk, fruits, or single sattvic meal) until the evening Vratha Katha and Aarti conclude. Speak truthfully, avoid anger, and share the Sapadabhaksha Prasadam generously with neighbors and relatives.',
    samagriList: [
      'Copper or brass Kalasha with 5 mango leaves & whole coconut',
      'Clean yellow or white altar cloth & rice for Ashtadala Padma (8-petal lotus)',
      'Shri Satyanarayana murti or picture + Shaligram shila (if available)',
      'Turmeric (Haldi), Kumkum, Sandalwood paste & Akshata',
      'Fresh Tulasi leaves, lotus, chrysanthemum, and marigold garlands',
      'Panchamrita (cow milk, curd, ghee, honey, jaggery/sugar)',
      'Sapadabhaksha (Sooji/Wheat Rava Kesari made with 1.25 measures of rava, ghee, milk, sugar, cardamom & banana)',
      'Betel leaves (Tambulam), areca nuts, 5 types of fruits, incense, brass lamp & pure camphor',
    ],
    naivedyamPrasadam:
      'Traditional Sapadabhaksha (Rava Kesari / Suji Halwa prepared in 1.25 proportions with cow ghee, milk, ripe banana, and cardamom), Panchamrita, and seasonal fruits.',
    sankalpamSanskrit:
      'ममोपात्त समस्त दुरितक्षयद्वारा श्रीपरमेश्वर प्रीत्यर्थं मम सकुटुम्बस्य क्षेमस्थैर्य विजयाभयायुरारोग्यैश्वर्याभिवृद्ध्यर्थं श्रीसत्यनारायणस्वामी व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mamopātta Samasta Duritakṣayadvārā Śrī Parameśvara Prītyarthaṁ Mama Sakuṭumbasya Kṣema-Sthairya-Vijayābhayāyur-Ārogyaiśvaryābhivṛddhyarthaṁ Śrī Satyanārāyaṇasvāmī Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For the removal of all inner obstacles, to please the Supreme Lord, and for the well-being, steadfastness, health, peace, and righteous prosperity of my entire family, I solemnly undertake Shri Satyanarayana Swamy Vratha Pooja.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीसत्यनारायणस्वामिने',
      deityTranslitDative: 'Śrī Satyanārāyaṇasvāmine',
      deityDisplay: 'Lord Shri Satyanarayana Swamy',
      dhyanamSanskrit:
        'ध्यायेत् सत्यं गुणातीतं गुणत्रयसमन्वितम् । लोकनाथं त्रिलोकेशं कौस्तुभाभरणं हरिम् ॥\nपीताम्बरं नीलवर्णं श्रीवत्सपदभूषितम् । गोविन्दं गोकुलानन्दं ब्रह्माद्यैरपि पूजितम् ॥',
      dhyanamTranslit:
        'Dhyāyet Satyaṁ Guṇātītaṁ Guṇatraya-Samanvitam | Lokanāthaṁ Trilokeśaṁ Kaustubhābharaṇaṁ Harim || Pītāmbaraṁ Nīlavarṇaṁ Śrīvatsa-Padabhūṣitam | Govindaṁ Gokulānandaṁ Brahmādyair-Api Pūjitam ||',
      dhyanamAction:
        'Visualize four-armed Lord Narayana adorned with the Kaustubha gem and golden Pitambara seated upon the lotus of your heart.',
      avahanamNote:
        'First worship Lord Ganesha (turmeric cone) for obstacle-free completion, then establish the Kalasha on raw rice and invoke Lord Satyanarayana.',
      snanamNote:
        'Bathe the Shaligram or brass murti first with Panchamrita and then with pure water while chanting Purusha Suktam or "Om Namo Narayanaya".',
      vastramNote:
        'Offer a clean yellow silk cloth or yellow Pitambara vastram to Lord Satyanarayana.',
      gandhamPushpamNote:
        'Apply fragrant sandalwood paste (Chandanam) and saffron-kumkum tilak to the deity and Kalasha.',
      archanaMantrasSanskrit:
        'ॐ सत्यदेवाय नमः । ॐ सत्यात्मने नमः । ॐ सत्यभूताय नमः । ॐ सत्यपुरुषाय नमः । ॐ सत्यनाथाय नमः । ॐ सत्यसाक्षिणे नमः । ॐ सत्यनारायणाय नमः ॥',
      archanaMantrasTranslit:
        'Om Satyadevāya Namaḥ | Om Satyātmane Namaḥ | Om Satyabhūtāya Namaḥ | Om Satyapuruṣāya Namaḥ | Om Satyanāthāya Namaḥ | Om Satyasākṣiṇe Namaḥ | Om Satyanārāyaṇāya Namaḥ ||',
      archanaAction:
        'Offer fresh Tulasi leaves and yellow/white flowers one by one while reciting Shri Satyanarayana Ashtottara Shatanamavali (108 Sacred Names).',
      naivedyamOffering: 'Sapadabhaksha (Saffron Rava Kesari Prasadam), Panchamrita & ripe bananas',
      aartiSanskrit:
        'ॐ जय लक्ष्मी रमणा स्वामी जय लक्ष्मी रमणा । सत्यनारायण स्वामी जन पातक हरणा ॥\nकर्पूरगौरं करुणावतारं संसारसारं भुजगेन्द्रहारम् । सदा वसन्तं हृदयारविन्दे भवं भवानीसहितं नमामि ॥',
      aartiTranslit:
        'Om Jaya Lakṣmī Ramaṇā Svāmī Jaya Lakṣmī Ramaṇā | Satyanārāyaṇa Svāmī Jana Pātaka Haraṇā ||',
      prarthanaSanskrit:
        'सत्यव्रतं सत्यपरं त्रिसत्यं सत्यस्य योनिं निहितं च सत्ये । सत्यस्य सत्यमृतसत्यनेत्रं सत्यात्मकं त्वां शरणं प्रपन्नाः ॥',
      prarthanaTranslit:
        'Satyavrataṁ Satyaparaṁ Trisatyaṁ Satyasya Yoniṁ Nihitaṁ Ca Satye | Satyasya Satyam-Ṛtasatyanetraṁ Satyātmakaṁ Tvāṁ Śaraṇaṁ Prapannāḥ ||',
    }),
    vrathaKathaTitle: 'The Five Chapters of Shri Satyanarayana Vratha Katha (Skanda Purana)',
    vrathaKathaParagraphs: [
      'Chapter 1 & 2: Seeing humanity burdened by sorrow in Kali Yuga, Sage Narada approached Lord Vishnu in Vaikuntha. The Lord revealed the simple yet supreme Satyanarayana Vratham. On earth, the humble Brahmin Shatananda of Kashi and a poor woodcutter performed the vratham with pure devotion and simple offerings, attaining peace, prosperity, and liberation.',
      'Chapter 3 & 4: Merchant Sadhu vowed to perform the Vratham if blessed with a child, yet forgot his promise after his daughter Kalavati was born. Facing shipwreck and false imprisonment, Sadhu remembered his vow, repented with sincerity, and performed the worship; his ships were restored and filled with treasure. When Kalavati rushed to meet her husband without partaking of the sacred Prasadam, the vessel vanished until she returned, honored the Prasadam with reverence, and saw her husband safely restored.',
      'Chapter 5: King Tungadhwaja once ignored cowherds performing the Satyanarayana Vratham in the forest out of pride and suffered great loss until he humbly joined the villagers, partook of the Prasadam, and recognized that the Lord values heartfelt devotion above royal status. Hearing all five chapters teaches us humility, keeping our word, and never disrespecting sacred grace.',
    ],
    udyapanamAndPhalashruti:
      'After the five-chapter Katha and Camphor Aarti, all family members must partake of the Sapadabhaksha Prasadam before breaking their fast. The next morning, perform a brief Punah Pooja (offer flowers, incense, lamp, and milk/fruit), chant "Yathasthanam Praveshayami" to move the Kalasha slightly north, and sprinkle the sacred Kalasha water throughout the home for lasting peace and abundance.',
  },
  {
    id: 'varalakshmi-vratham',
    order: 2,
    deity: 'Lakshmi',
    vrathamName: 'Shri Varalakshmi Vratham',
    sanskritName: 'श्रीवरलक्ष्मी व्रतम्',
    deityTitle: 'Goddess Varalakshmi (Bestower of Eightfold Auspicious Boons)',
    category: 'Devi & Shakti',
    sacredDay: 'Second Friday of Shravana Shukla Paksha (Friday preceding Shravana Purnima)',
    auspiciousTiming: 'Morning Brahma/Abhijit Muhurtam or Evening Pradosha',
    duration: '60–75 minutes',
    recommendedInstrument: 'veena',
    artworkKey: 'vrathamVaralakshmi',
    spiritualSignificance:
      'Taught by Lord Shiva to Goddess Parvati in the Bhavishyottara Purana, Varalakshmi Vratham worships Goddess Mahalakshmi in her boon-bestowing form encompassing all Ashta Lakshmis: Adi, Dhana, Dhanya, Gaja, Santana, Veera, Vijaya, and Vidya Lakshmi.',
    upavasaNiyama:
      'Rise before dawn, take a purifying bath, decorate the doorstep with Kolam/Rangoli and mango leaf Toranam, observe a light sattvic fast until Pooja completion, and invite Suvasinis (married women/elders) to share Tambulam and blessings.',
    samagriList: [
      'Silver or brass Kalasha with Devi Mukham (Lakshmi face) or turmeric coconut',
      'New crimson/gold blouse piece or silk sari drape for the Kalasha',
      'Sacred yellow cotton Toram thread with 9 knots (Nava Granthi Toram)',
      'Pink lotus flowers, white jasmine veni, red hibiscus, and marigold garlands',
      'Turmeric, Kumkum, Sandalwood, Akshata, raw rice & dry coins for Kalasha base',
      'Panchamrita, fresh fruits, coconut, betel leaves & areca nuts',
      'Traditional Naivedyam (Puran Poli / Bobbatlu, Payasam, Vada, Pulihora, or Pongal)',
      'Brass Kamakshi lamp, cow ghee, incense sticks & pure camphor',
    ],
    naivedyamPrasadam:
      'Puran Poli (Bobbatlu / Holige), Rice-Jaggery Payasam (Paramannam), Chitrannam/Pulihora, Garelu (Medhu Vada), and fresh lotus seeds or pomegranate.',
    sankalpamSanskrit:
      'मम सकुटुम्बस्य अष्टैश्वर्य दीर्घसौमङ्गल्य ज्ञानारोग्य सन्तति अभिवृद्ध्यर्थं श्रीवरलक्ष्मी देवता प्रीत्यर्थं श्रीवरलक्ष्मी व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Sakuṭumbasya Aṣṭaiśvarya Dīrghasaumaṅgalya Jñānārogya Santati Abhivṛddhyarthaṁ Śrī Varalakṣmī Devatā Prītyarthaṁ Śrī Varalakṣmī Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For the eightfold abundance, longevity, wisdom, health, and harmony of my family and to receive the compassionate grace of Goddess Varalakshmi, I undertake this sacred Varalakshmi Vratham.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीवरलक्ष्मीदेव्यै',
      deityTranslitDative: 'Śrī Varalakṣmīdevyai',
      deityDisplay: 'Goddess Shri Varalakshmi Devi',
      dhyanamSanskrit:
        'पद्मासने पद्मकरे सर्वलोकैकपूजिते । नारायणप्रिये देवि सुप्रीता भव सर्वदा ॥\nलक्ष्मीं क्षीरसमुद्रराजतनयां श्रीरङ्गधामेश्वरीम् । दासीभूतसमस्तदेववनितां लोकैकदीपाङ्कुराम् ॥',
      dhyanamTranslit:
        'Padmāsane Padmakare Sarvalokaikapūjite | Nārāyaṇapriye Devi Suprītā Bhava Sarvadā || Lakṣmīṁ Kṣīrasamudra-Rājatanayāṁ Śrīraṅga-Dhāmeśvarīm ||',
      dhyanamAction:
        'Meditate on radiant Mother Varalakshmi seated upon a blooming pink lotus, glowing with compassion and holding two lotuses in her upper hands.',
      avahanamNote:
        'Place the Kalasha filled with water, coins, cardamom, and mango leaves upon a mound of raw rice and invoke Mother Mahalakshmi with gentle devotion.',
      snanamNote:
        'Perform Prokshana (sprinkling pure water with a flower) on the Kalasha or bathe a small bronze Lakshmi vigraha with Panchamrita and rosewater.',
      vastramNote:
        'Drape the Kalasha gracefully in a folded crimson, gold, or emerald silk cloth and offer floral garlands.',
      gandhamPushpamNote:
        'Offer fragrant turmeric (Haridra), vermilion Kumkum, and sandalwood paste to the Devi Kalasha and the sacred 9-knot yellow Toram thread.',
      archanaMantrasSanskrit:
        'ॐ प्रकृत्यै नमः । ॐ विकृत्यै नमः । ॐ विद्यायै नमः । ॐ सर्वभूतहितप्रदायै नमः । ॐ श्रद्धायै नमः । ॐ विभूत्यै नमः । ॐ श्रीवरलक्ष्म्यै नमः ॥',
      archanaMantrasTranslit:
        'Om Prakṛtyai Namaḥ | Om Vikṛtyai Namaḥ | Om Vidyāyai Namaḥ | Om Sarvabhūtahitapradāyai Namaḥ | Om Śraddhāyai Namaḥ | Om Vibhūtyai Namaḥ | Om Śrī Varalakṣmyai Namaḥ ||',
      archanaAction:
        'Perform Kumkumarchana and lotus petal Archana chanting Shri Lakshmi Ashtottara Shatanamavali and the 9-knot Doragranthi Pooja (worshipping Kamala, Rama, Lokamata, Vishwajanani, Mahalakshmi, Kshirabdhitanaya, Vishwasakshini, Chandrasahodari, and Harivallabha).',
      naivedyamOffering: 'Paramannam (Payasam), Puran Poli (Bobbatlu), Vada & fresh fruits',
      aartiSanskrit:
        'ॐ जय लक्ष्मी माता मैया जय लक्ष्मी माता । तुमको निशदिन सेवत हर विष्णु विधाता ॥\nमाङ्गल्यं तन्तुनानेन मम जीवनहेतुना । श्रिये जात श्रिय अनिरियाय श्रियं वयो जरितृभ्यो दधाति ॥',
      aartiTranslit:
        'Om Jaya Lakṣmī Mātā Maiyā Jaya Lakṣmī Mātā | Tumko Niśadina Sevata Hara Viṣṇu Vidhātā ||',
      prarthanaSanskrit:
        'बध्नामि दक्षिणे हस्ते नवसूत्रं शुभप्रदम् । पुत्रपौत्राभिवृद्धिं च सौभाग्यं देहि मे रमे ॥',
      prarthanaTranslit:
        'Badhnāmi Dakṣiṇe Haste Navasūtraṁ Śubhapradam | Putrapautrābhivṛddhiṁ Ca Saubhāgyaṁ Dehi Me Rame ||',
    }),
    vrathaKathaTitle: 'The Sacred Story of Devout Charumati (Bhavishyottara Purana)',
    vrathaKathaParagraphs: [
      'In the ancient city of Kundinapura lived a noble, compassionate woman named Charumati who cared selflessly for her parents, elders, and guests. Pleased by her pure heart and selfless dharma, Goddess Mahalakshmi appeared in Charumati’s dream and instructed her to worship Her as Varalakshmi on the auspicious Friday preceding the full moon of Shravana month.',
      'Awakening with joy, Charumati shared the divine dream with her family and neighboring women. Together they prepared a sacred Kalasha adorned with mango leaves, lotus blooms, and a nine-knotted turmeric thread, offered traditional sweets, and chanted the Goddess’s sacred names.',
      'As they completed their three circumambulations around the Kalasha, divine grace manifested immediately—their homes were blessed with lasting peace, prosperity, wisdom, and harmony. Since that day, devotees perform Varalakshmi Vratham every Shravana Friday to invite both inner serenity and outer auspiciousness.',
    ],
    udyapanamAndPhalashruti:
      'Tie the sanctified 9-knot yellow Toram around your right wrist while reciting the Toram mantra, offer Vayanam (Tambulam, turmeric, kumkum, flowers, and sweets) to elders or guests, and perform Punah Pooja on Saturday morning before moving the Kalasha slightly North and storing the rice in your kitchen grain container for unending Annapurna abundance.',
  },
  {
    id: 'vinayaka-chavithi-vratham',
    order: 3,
    deity: 'Ganesha',
    vrathamName: 'Shri Vinayaka Chavithi & Sankashti Chaturthi Vratham',
    sanskritName: 'श्रीविनायक चतुर्थी व्रतम्',
    deityTitle: 'Lord Shri Siddhi Vinayaka (Remover of Obstacles & Lord of Wisdom)',
    category: 'Ganesha, Murugan & Guardians',
    sacredDay: 'Bhadrapada Shukla Chaturthi (Ganesh Chaturthi) & Monthly Sankashti Chaturthi',
    auspiciousTiming: 'Madhyahna (midday) for Vinayaka Chavithi; Moonrise (Chandrodaya) for Sankashti',
    duration: '50–75 minutes',
    recommendedInstrument: 'bells',
    artworkKey: 'ganesha',
    spiritualSignificance:
      'Lord Ganesha is the Prathama Pujya—worshipped first before every Vedic rite. Vinayaka Vratham removes inner doubts and external obstacles, sharpens intellect (Buddhi), and brings steady success (Siddhi) in studies, work, and spiritual life.',
    upavasaNiyama:
      'Use an eco-friendly natural clay (Matti) Ganesha murti. On Vinayaka Chavithi, avoid looking directly at the moon before hearing the Syamantaka Mani Katha (and sprinkle Akshata on your head after listening). On Sankashti, break fast after moon darshan.',
    samagriList: [
      'Eco-friendly clay Ganesha idol (or turmeric Ganesha cone)',
      '21 Sacred Patri (leaves) including Durva grass (Garika), Bilva, Tulasi, Shami, and Mango',
      'Red hibiscus flowers, marigold garlands & white Calotropis (Jilledu) garland',
      '21 Modakas / Undrallu / Kudumulu, Vadapappu & Panakam',
      'Turmeric, Kumkum, Red Chandanam (Rakta Chandana) & Akshata',
      'Sacred Yajnopavitam (cotton thread), small umbrella (Chhatra) & sugarcane piece',
      'Brass lamp with cow ghee, incense, coconut, betel leaves & camphor',
    ],
    naivedyamPrasadam:
      '21 Steamed Modakas (Undrallu / Kudumulu) stuffed with coconut-jaggery, Sesame Laddoos, Vadapappu (soaked moong dal), Panakam, and ripe bananas.',
    sankalpamSanskrit:
      'मम सकल विघ्ननिवारणार्थं विद्याबुद्धि सिद्ध्यर्थं सर्वकार्य विजयार्थं श्रीवरसिद्धि विनायकस्वामी व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Sakala Vighnanivāraṇārthaṁ Vidyābuddhi Siddhyarthaṁ Sarvakārya Vijayārthaṁ Śrī Varasiddhi Vināyakasvāmī Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For the removal of all obstacles, clarity of intellect, wisdom, and righteous success in every endeavor, I perform Shri Varasiddhi Vinayaka Vratha Pooja.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीवरसिद्धिविनायकाय',
      deityTranslitDative: 'Śrī Varasiddhi-Vināyakāya',
      deityDisplay: 'Lord Shri Varasiddhi Vinayaka',
      dhyanamSanskrit:
        'शुक्लाम्बरधरं विष्णुं शशिवर्णं चतुर्भुजम् । प्रसन्नवदनं ध्यायेत् सर्वविघ्नोपशान्तये ॥\nवक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
      dhyanamTranslit:
        'Śuklāmbaradharaṁ Viṣṇuṁ Śaśivarṇaṁ Caturbhujam | Prasannavadanaṁ Dhyāyet Sarvavighnopaśāntaye || Vakratuṇḍa Mahākāya Sūryakoṭi Samaprabha | Nirvighnaṁ Kuru Me Deva Sarvakāryeṣu Sarvadā ||',
      dhyanamAction:
        'Meditate on smiling, radiant Lord Ganesha holding the noose, goad, sweet modaka, and showing the Abhaya blessing mudra.',
      avahanamNote:
        'Seat the clay murti on a wooden peetham spread with raw rice and offer fresh Durva grass blades (Garika) in pairs.',
      snanamNote:
        'For a clay idol, gently sprinkle pure water (Prokshana) with a Durva blade so the clay remains intact; for a metal idol, bathe with Panchamrita.',
      vastramNote:
        'Offer red silk cloth or a turmeric-anointed cotton Vastram garland to Lord Ganesha.',
      gandhamPushpamNote:
        'Apply sandalwood paste and red Kumkum tilak on Ganesha’s forehead and offer red hibiscus flowers.',
      archanaMantrasSanskrit:
        'ॐ सुमुखाय नमः माचीपत्रं पूजयामि । ॐ गणाधिपाय नमः बृहतीपत्रं पूजयामि । ॐ उमापुत्राय नमः बिल्वपत्रं पूजयामि । ॐ गजाननाय नमः दूर्वायुग्मं पूजयामि । ॐ सिद्धिविनायकाय नमः ॥',
      archanaMantrasTranslit:
        'Om Sumukhāya Namaḥ Mācīpatraṁ Pūjayāmi | Om Gaṇādhipāya Namaḥ Bṛhatīpatraṁ Pūjayāmi | Om Umāputrāya Namaḥ Bilvapatraṁ Pūjayāmi | Om Gajānānāya Namaḥ Dūrvāyugmaṁ Pūjayāmi | Om Siddhivināyakāya Namaḥ ||',
      archanaAction:
        'Offer the 21 Sacred Leaves (Ekavimshati Patra Pooja) and Durva grass while reciting the 21 Names and Ganesha Ashtottara Shatanamavali.',
      naivedyamOffering: '21 Modakas / Kudumulu, Undrallu, Vadapappu & Panakam',
      aartiSanskrit:
        'जय गणेश जय गणेश जय गणेश देवा । माता जाकी पार्वती पिता महादेवा ॥\nएकदन्त दयावन्त चार भुजा धारी । माथे पर तिलक सोहे मूसे की सवारी ॥',
      aartiTranslit:
        'Jaya Gaṇeśa Jaya Gaṇeśa Jaya Gaṇeśa Devā | Mātā Jākī Pārvatī Pitā Mahādevā ||',
      prarthanaSanskrit:
        'सिंहः प्रसेनमवधीत् सिंहो जाम्बवता हतः । सुकुमारक मा रोदीः तव ह्येष स्यमन्तकः ॥\nगजाननं भूतगणादिसेवितं कपित्थजम्बूफलसारभक्षितम् । उमासुतं शोकविनाशकारकं नमामि विघ्नेश्वरपादपङ्कजम् ॥',
      prarthanaTranslit:
        'Siṁhaḥ Prasenam-Avadhīt Siṁho Jāmbavatā Hataḥ | Sukumāraka Mā Rodīḥ Tava Hyeṣa Syamantakaḥ || Gajānanaṁ Bhūtagaṇādi-Sevitaṁ Kapittha-Jambū-Phalasāra-Bhakṣitam ||',
    }),
    vrathaKathaTitle: 'The Birth of Vinayaka & The Syamantaka Mani Story',
    vrathaKathaParagraphs: [
      'Goddess Parvati fashioned young Ganesha from sacred turmeric paste and blessed him with life to guard her chamber. When Lord Shiva restored his life with the noble elephant head, all the Devas blessed Ganesha as Ganapati—the commander of the divine hosts and the first Lord to be invoked in every prayer.',
      'Once, seeing Lord Ganesha stumble playfully after a grand feast, Chandra (the Moon) laughed in pride. Ganesha gently humbled him, teaching that no one should mock another, and ordained that those who see the Chaturthi moon unmindfully may face false blame—unless they listen faithfully to the Syamantaka Mani Vratha Katha.',
      'Even Lord Krishna Himself honored this Vratham after being falsely accused of taking King Satrajit’s radiant Syamantaka gem. After retrieving the jewel from Jambavan and restoring it honorably to Satrajit, Krishna demonstrated that performing Vinayaka Vratham and listening to the story clears every misunderstanding and crowns righteous effort with peace.',
    ],
    udyapanamAndPhalashruti:
      'Keep Akshata on your head after listening to the Katha to receive Vinayaka’s blessing. After 1, 3, 5, or 9 days, perform Punah Pooja and gently immerse the natural clay murti in a clean vessel of water at home (using the water to nourish garden plants), honoring Ganesha’s return to the cosmic elements.',
  },
  {
    id: 'maha-shivaratri-pradosha-vratham',
    order: 4,
    deity: 'Shiva',
    vrathamName: 'Maha Shivaratri, Pradosha & Somavara Vratham',
    sanskritName: 'महाशिवरात्रि एवं प्रदोष व्रतम्',
    deityTitle: 'Lord Shri Mahadeva Shiva (Supreme Auspiciousness & Adiyogi)',
    category: 'Trimurti & Avataras',
    sacredDay: 'Magha/Phalguna Krishna Chaturdashi (Maha Shivaratri), Trayodashi (Pradosha) & Mondays',
    auspiciousTiming: 'Pradosha evening (1.5 hrs around sunset) & Nishitha Kala (midnight) on Shivaratri',
    duration: '45–90 minutes (or 4-Yama night vigil on Maha Shivaratri)',
    recommendedInstrument: 'om',
    artworkKey: 'shiva',
    spiritualSignificance:
      'Extolled in the Shiva Purana and Skanda Purana, Maha Shivaratri and Pradosha Vratham dissolve deep-rooted karma, calm turbulent thoughts, and awaken fearless inner stillness through Abhishekam, Bilva offering, and Panchakshari Mantra Japa.',
    upavasaNiyama:
      'Fast on fruits, milk, or water during the day (Nirjala or Phalahara according to health). Spend the evening and Nishitha Kala in quiet meditation, chanting "Om Namah Shivaya" and Rudram. Break the fast after morning Pooja and charity.',
    samagriList: [
      'Shivalinga (Narmadeshwara, Sphatika, brass, or freshly shaped clay Parthiva Linga)',
      'Fresh three-leafed Bilva (Bael) leaves (undamaged & washed)',
      'Abhishekam liquids: pure water, raw cow milk, curd, honey, ghee, sugarcane juice & rosewater',
      'Sacred Vibhuti (Bhasma), white sandalwood paste & Rudraksha mala',
      'White flowers (Tummi/Leucas, Jasmine, Datura, Calotropis) & unbroken Akshata',
      'Sesame/cow ghee brass lamp, dhoop incense, camphor & temple bell',
      'Naivedyam: fruits (ber/jujube, banana, apple), dry fruits, kheer or sweet pongal',
    ],
    naivedyamPrasadam:
      'Panchamrita, warm Milk Kheer (Payasam), seasonal fruits (especially jujube/ber & banana), soaked almonds, and tender coconut water.',
    sankalpamSanskrit:
      'मम सकल पापक्षयार्थं चित्तशुद्ध्यर्थं आयुरारोग्य अभय मोक्षप्राप्त्यर्थं साम्बसदाशिव प्रीत्यर्थं शिवरात्रि प्रदोष व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Sakala Pāpakṣayārthaṁ Cittaśuddhyarthaṁ Āyurārogya Abhaya Mokṣaprāptyarthaṁ Sāmbasadāśiva Prītyarthaṁ Śivarātri Pradoṣa Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For purification of heart, freedom from fear, health, inner awakening, and the grace of Lord Samba Sadashiva, I perform this sacred Shiva Vratha Pooja.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीसाम्बसदाशिवाय',
      deityTranslitDative: 'Śrī Sāmbasadāśivāya',
      deityDisplay: 'Lord Shri Samba Sadashiva',
      dhyanamSanskrit:
        'ध्यायेन्नित्यं महेशं रजतगिरिनिभं चारुचन्द्रावतंसम् । रत्नाकल्पोज्ज्वलाङ्गं परशुमृगवराभीतिहस्तं प्रसन्नम् ॥\nपद्मासीनं समन्तात् स्तुतममरगणैर्व्याघ्रकृत्तिं वसानम् । विश्वाद्यं विश्वबीजं निखिलभयहरं पञ्चवक्त्रं त्रिनेत्रम् ॥',
      dhyanamTranslit:
        'Dhyāyen-Nityaṁ Maheśaṁ Rajatagirinibhaṁ Cārucandrāvatamsam | Ratnākalpojjvalāṅgaṁ Paraśu-Mṛga-Varābhīti-Hastaṁ Prasannam ||',
      dhyanamAction:
        'Meditate on luminous silver-hued Mahadeva crowned with the crescent moon, serene and compassionate, radiating stillness across all worlds.',
      avahanamNote:
        'Place the Shivalinga on an Abhishekam plate with the Yonipeetha spout facing North and offer Bilva leaves at its base.',
      snanamNote:
        'Perform Rudrabhishekam slowly pouring water, cow milk, curd, honey, ghee, and pure water in an unbroken stream while chanting "Om Namah Shivaya" or Shri Rudram.',
      vastramNote:
        'Wipe the Shivalinga dry gently and offer a clean white cloth or sacred cotton Vastram.',
      gandhamPushpamNote:
        'Apply three horizontal stripes of sacred Vibhuti (Tripundra) and sandalwood paste upon the Shivalinga, with a small kumkum bindu at the center.',
      archanaMantrasSanskrit:
        'त्रिदलं त्रिगुणाकारं त्रिनेत्रं च त्रयायुधम् । त्रिजन्मपापसंहारम् एकबिल्वं शिवार्पणम् ॥\nॐ शिवाय नमः । ॐ महेश्वराय नमः । ॐ शम्भवे नमः । ॐ पिनाकिने नमः । ॐ शशिशेखराय नमः । ॐ महादेवाय नमः ॥',
      archanaMantrasTranslit:
        'Tridalaṁ Triguṇākāraṁ Trinetraṁ Ca Trayāyudham | Trijanma-Pāpasaṁhāram Ekabilvaṁ Śivārpaṇam || Om Śivāya Namaḥ | Om Maheśvarāya Namaḥ | Om Śambhave Namaḥ | Om Mahādevāya Namaḥ ||',
      archanaAction:
        'Place fresh three-leafed Bilva leaves face-down onto the Shivalinga with white flowers while reciting Bilvashtakam and Shiva Ashtottara Shatanamavali.',
      naivedyamOffering: 'Warm Milk Payasam, Panchamrita, fruits & tender coconut',
      aartiSanskrit:
        'ॐ जय शिव ओंकारा स्वामी जय शिव ओंकारा । ब्रह्मा विष्णु सदाशिव अर्द्धाङ्गी धारा ॥\nकर्पूरगौरं करुणावतारं संसारसारं भुजगेन्द्रहारम् । सदा वसन्तं हृदयारविन्दे भवं भवानीसहितं नमामि ॥',
      aartiTranslit:
        'Om Jaya Śiva Oṁkārā Svāmī Jaya Śiva Oṁkārā | Brahmā Viṣṇu Sadāśiva Arddhāṅgī Dhārā ||',
      prarthanaSanskrit:
        'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् । उर्वारुकमिव बन्धनान् मृत्योर्मुक्षीय मामृतात् ॥\nनमस्ते अस्तु भगवन् विश्वेश्वराय महादेवाय त्र्यम्बकाय त्रिपुरान्तकाय सदाशिवाय नमः ॥',
      prarthanaTranslit:
        'Om Tryambakaṁ Yajāmahe Sugandhiṁ Puṣṭivardhanam | Urvārukam-Iva Bandhanān Mṛtyormukṣīya Māmṛtāt ||',
    }),
    vrathaKathaTitle: 'The Legend of Lubdhaka the Hunter & Lingodbhava (Shiva Purana)',
    vrathaKathaParagraphs: [
      'On the dark fourteenth night of Magha, a poor hunter named Lubdhaka climbed a tall Bilva tree to stay safe from wild animals in the forest. Unable to sleep through the cold night, he plucked Bilva leaves one by one to stay awake, unknowingly dropping them directly upon a hidden Shivalinga nestled beneath the roots, along with drops of dew and tears of compassion.',
      'Four times during the night, gentle deer came to the spring below, yet each time Lubdhaka chose mercy over harm and spared their lives—awakening pure Ahimsa (non-violence) in his heart. Though his fasting, night vigil, and Bilva offering began unintentionally, his spontaneous compassion transformed him completely.',
      'At dawn, Lord Shiva appeared in radiant grace before Lubdhaka, revealing that sincere kindness, vigil, and remembrance of the Divine on Shivaratri purify lifetimes of karma and grant supreme peace.',
    ],
    udyapanamAndPhalashruti:
      'On Maha Shivaratri, perform Abhishekam across the four Yamas (6 PM, 9 PM, Midnight, 3 AM) if possible, or complete one heartfelt Shodashopachara Pooja. The following morning, offer charity (Annadanam or fruit) before breaking your fast.',
  },
  {
    id: 'venkateswara-shanivara-vratham',
    order: 5,
    deity: 'Venkateswara',
    vrathamName: 'Shri Venkateswara Swamy Shanivara & Vaikuntha Ekadashi Vratham',
    sanskritName: 'श्रीवेङ्कटेश्वरस्वामी शनिवार व्रतम्',
    deityTitle: 'Lord Shri Srinivasa Balaji (Kaliyuga Pratyaksha Daivam)',
    category: 'Trimurti & Avataras',
    sacredDay: 'Saturdays (especially Purattasi / Shravana Saturdays) & Vaikuntha Ekadashi',
    auspiciousTiming: 'Early morning Brahma Muhurtam (Suprabhatam) or morning before 10 AM',
    duration: '45–60 minutes',
    recommendedInstrument: 'nadaswaram',
    artworkKey: 'venkateswara',
    spiritualSignificance:
      'Lord Shri Venkateswara of Tirumala is revered as Kaliyuga Pratyaksha Daivam—the ever-present protector who answers sincere prayers swiftly. Observing Shanivara Vratham or Ekadashi Vratham clears debts, anxiety, and planetary difficulties while anchoring the mind in Govinda Nama.',
    upavasaNiyama:
      'Wake early, listen to or recite Venkateswara Suprabhatam, light a pure sesame or cow-ghee lamp (Pindi Deepam made from rice flour and jaggery on Shravana/Purattasi Saturdays), and chant "Om Namo Venkatesaya" 108 times.',
    samagriList: [
      'Shri Venkateswara Swamy murti or Tirumala Balaji picture',
      'Fresh Tulasi leaves & garlands, jasmine, and yellow chrysanthemum flowers',
      'Namam (white Tiruman & red Srichurnam / Kumkum), Pachakarpooram (edible camphor)',
      'Pindi Deepam (rice flour, jaggery & milk lamp filled with cow ghee)',
      'Chakrapongali / Sweet Pongal, Pulihora, or Tirupati-style Laddoo Naivedyam',
      'Copper Kalasha, Panchamrita, betel leaves, bananas & camphor',
    ],
    naivedyamPrasadam:
      'Chakrapongali (Sweet Saffron Rice Pongal with cashews & edible camphor), Tamarind Pulihora, Curd Rice (Daddojanam), or Besan/Boondi Laddoo.',
    sankalpamSanskrit:
      'मम सकुटुम्बस्य ऋणरोगशोक निवारणार्थं सर्वसम्पत् अभिवृद्ध्यर्थं श्रीपद्मावतीसमेत श्रीवेङ्कटेश्वरस्वामी प्रीत्यर्थं शनिवार व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Sakuṭumbasya Ṛṇa-Roga-Śoka Nivāraṇārthaṁ Sarvasampat Abhivṛddhyarthaṁ Śrī Padmāvatīsameta Śrī Veṅkaṭeśvarasvāmī Prītyarthaṁ Śanivāra Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For freedom from burdens, sorrow, and ill health, and for spiritual upliftment and abundance through the grace of Shri Padmavati and Lord Venkateswara, I perform this sacred Vratham.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीवेङ्कटेश्वरस्वामिने',
      deityTranslitDative: 'Śrī Veṅkaṭeśvarasvāmine',
      deityDisplay: 'Lord Shri Venkateswara Swamy',
      dhyanamSanskrit:
        'कौसल्या सुप्रजा राम पूर्वा सन्ध्या प्रवर्तते । उत्तिष्ठ नरशार्दूल कर्तव्यं दैवमाह्निकम् ॥\nशान्ताकारं भुजगशयनं पद्मनाभं सुरेशं । वेङ्कटाद्रिसमं स्थानं ब्रह्माण्डे नास्ति किञ्चन । वेङ्कटेशसमो देवो न भूतो न भविष्यति ॥',
      dhyanamTranslit:
        'Kausalyā Suprajā Rāma Pūrvā Sandhyā Pravartate | Veṅkaṭādri-Samaṁ Sthānaṁ Brahmāṇḍe Nāsti Kiñcana | Veṅkaṭeśa-Samo Devo Na Bhūto Na Bhaviṣyati ||',
      dhyanamAction:
        'Visualize Lord Srinivasa standing gracefully on the Seven Hills of Tirumala, holding Shankha and Chakra, pointing His right hand toward His refuge-giving lotus feet (Varada & Katyavalambita).',
      avahanamNote:
        'Offer Tulasi leaves and call upon Lord Govinda with joyful chants of "Govinda, Govinda, Srinivasa Govinda".',
      snanamNote:
        'Bathe a metal Venkateswara or Shaligram vigraha with Panchamrita and pure water scented with Pachakarpooram (edible camphor).',
      vastramNote: 'Offer golden-yellow silk Pitambara or a bright turmeric cotton vastram.',
      gandhamPushpamNote:
        'Apply sacred sandalwood paste mixed with a tiny pinch of edible camphor and saffron to the Lord’s forehead.',
      archanaMantrasSanskrit:
        'ॐ श्रीवेङ्कटेशाय नमः । ॐ श्रीनिवासाय नमः । ॐ लक्ष्मीपतये नमः । ॐ अनामयाय नमः । ॐ अमृतांशाय नमः । ॐ जगद्वन्द्याय नमः । ॐ गोविन्दाय नमः ॥',
      archanaMantrasTranslit:
        'Om Śrī Veṅkaṭeśāya Namaḥ | Om Śrīnivāsāya Namaḥ | Om Lakṣmīpataye Namaḥ | Om Anāmayāya Namaḥ | Om Amṛtāṁśāya Namaḥ | Om Jagadvandyāya Namaḥ | Om Govindāya Namaḥ ||',
      archanaAction:
        'Offer fresh green Tulasi leaves while chanting Shri Venkateswara Ashtottara Shatanamavali (108 Names) and Govinda Namalu.',
      naivedyamOffering: 'Chakrapongali (Sweet Pongal), Pulihora, Laddoo & bananas',
      aartiSanskrit:
        'मङ्गलं कोसलेन्द्राय महनीयगुणात्मने । चक्रवर्तितनूजाय सार्वभौमाय मङ्गलम् ॥\nश्रियः कान्ताय कल्याणनिधये निधयेऽर्थिनाम् । श्रीवेङ्कटनिवासाय श्रीनिवासाय मङ्गलम् ॥',
      aartiTranslit:
        'Śriyaḥ Kāntāya Kalyāṇa-Nidhaye Nidhaye\'rthinām | Śrī Veṅkaṭa-Nivāsāya Śrīnivāsāya Maṅgalam ||',
      prarthanaSanskrit:
        'विना वेङ्कटेशं न नाथो न नाथः । सदा वेङ्कटेशं स्मरामि स्मरामि ॥\nहरे वेङ्कटेश प्रसीद प्रसीद । प्रियं वेङ्कटेश प्रयच्छ प्रयच्छ ॥',
      prarthanaTranslit:
        'Vinā Veṅkaṭeśaṁ Na Nātho Na Nāthaḥ | Sadā Veṅkaṭeśaṁ Smarāmi Smarāmi || Hare Veṅkaṭeśa Prasīda Prasīda | Priyaṁ Veṅkaṭeśa Prayaccha Prayaccha ||',
    }),
    vrathaKathaTitle: 'Shri Srinivasa & Bhakta Bhimanna / Tirumala Mahatmyam',
    vrathaKathaParagraphs: [
      'When Kali Yuga began, Lord Vishnu descended onto the sacred Seven Hills (Seshachala) as Shri Venkateswara to become an accessible refuge for all devotees. Sage Bhrugu’s test, the compassionate marriage of Lord Srinivasa and Goddess Padmavati, and the Lord’s eternal presence on Tirumala remind devotees that the Lord Himself walks beside those who call His name with love.',
      'Devotees such as Kurumbarutha Nambi (a humble potter who offered clay flowers from his heart) and Saint Annamacharya (who composed 32,000 Sankirtanas) demonstrated that Lord Venkateswara delights not in wealth, but in unbroken love and sincere Govinda Nama.',
      'Observing seven consecutive Saturdays (Edushani / Sapta Shanivara Vratham) with Pindi Deepam, Tulasi Archana, and Govinda Namalu brings remarkable clarity, relief from hardship, and enduring grace.',
    ],
    udyapanamAndPhalashruti:
      'On completion of 7 Saturdays (or on Vaikuntha Ekadashi), prepare Pindi Deepam, offer Chakrapongali and Tulasi garland, donate food to those in need, and chant Venkateswara Mangalasasanam.',
  },
  {
    id: 'durga-navaratri-kumkumarchana-vratham',
    order: 6,
    deity: 'Devi',
    vrathamName: 'Shri Durga Devi Navaratri & Lalita Kumkumarchana Vratham',
    sanskritName: 'श्रीदुर्गा नवरात्रि एवं कुङ्कुमार्चना व्रतम्',
    deityTitle: 'Goddess Maa Durga / Shri Lalita Tripurasundari (Divine Mother)',
    category: 'Devi & Shakti',
    sacredDay: 'Sharad & Vasanta Navaratri (9 Nights), Ashtami, Tuesdays & Fridays',
    auspiciousTiming: 'Morning Abhijit or Evening Sandhya (especially Rahu Kala / Deepa time)',
    duration: '50–75 minutes',
    recommendedInstrument: 'tanpura',
    artworkKey: 'devi',
    spiritualSignificance:
      'Celebrated in the Devi Mahatmyam (Markandeya Purana) and Lalita Sahasranama, Durga Navaratri & Kumkumarchana awaken inner courage (Shakti), protection from negativity, emotional strength, and spiritual illumination.',
    upavasaNiyama:
      'Maintain a spotless lamp (Akhanda Jyoti or morning-evening ghee lamp), practice speech restraint and kindness, honor young girls (Kumari Pooja) on Ashtami/Navami, and recite Durga Saptashati or Lalita Sahasranama.',
    samagriList: [
      'Maa Durga / Shri Chakra Meru / Devi murti & Kalasha',
      'Pure organic red Kumkum (for Kumkumarchana) & Haldi (turmeric)',
      'Red hibiscus, rose, lotus, and jasmine flowers',
      'Red silk Chunari / blouse piece & glass bangles',
      'Fresh lemon (optional for lemon lamp on Tuesdays/Fridays), coconut & betel leaves',
      'Naivedyam: Sweet Pongal, Chickpea Sundal, Pulihora, or Kheer/Halwa',
      'Ghee lamp, Sambrani dhoop, temple bell & camphor',
    ],
    naivedyamPrasadam:
      'Sweet Jaggery Pongal (Chakkara Pongal), Spiced Chickpea Sundal, Lemon Rice, Rava Halwa (Kesari), and Pomegranate.',
    sankalpamSanskrit:
      'मम सकुटुम्बस्य सर्वबाधा प्रशमनार्थं अभय आरोग्य ऐश्वर्य ज्ञानसिद्ध्यर्थं श्रीमहाललिता दुर्गापरमेश्वरी प्रीत्यर्थं नवरात्रि कुङ्कुमार्चना व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Sakuṭumbasya Sarvabādhā Praśamanārthaṁ Abhaya Ārogya Aiśvarya Jñānasiddhyarthaṁ Śrī Mahālalitā Durgāparameśvarī Prītyarthaṁ Navarātri Kuṅkumārcanā Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For protection from all fear and distress, and for health, wisdom, and blessings through the grace of Divine Mother Durga Parameshwari, I perform this sacred Devi Vratham.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीदुर्गापरमेश्वर्यै',
      deityTranslitDative: 'Śrī Durgāparameśvaryai',
      deityDisplay: 'Divine Mother Shri Durga Parameshwari',
      dhyanamSanskrit:
        'सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके । शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते ॥\nया देवी सर्वभूतेषु शक्तिरूपेण संस्थिता । नमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः ॥',
      dhyanamTranslit:
        'Sarvamaṅgala-Māṅgalye Śive Sarvārtha-Sādhike | Śaraṇye Tryambake Gauri Nārāyaṇi Namo\'stu Te || Yā Devī Sarvabhūteṣu Śaktirūpeṇa Saṁsthitā | Namastasyai Namastasyai Namastasyai Namo Namaḥ ||',
      dhyanamAction:
        'Visualize radiant Mother Durga clad in crimson silk, smiling serenely upon her lion, bestowing fearlessness and motherly warmth.',
      avahanamNote:
        'Invoke Adi Parashakti into the Devi Kalasha or Sri Chakra with red flowers and Akshata.',
      snanamNote:
        'Bathe a bronze Devi idol or Sri Chakra with rosewater and pure water (or perform Prokshana on framed Devi image).',
      vastramNote: 'Offer a crimson or saffron silk cloth (Chunari) to the Divine Mother.',
      gandhamPushpamNote:
        'Offer fragrant turmeric, pure red Kumkum, and red hibiscus blossoms at the Mother’s lotus feet.',
      archanaMantrasSanskrit:
        'ॐ श्रीमात्रे नमः । ॐ श्रीमहाराज्ञ्यै नमः । ॐ श्रीमत्सिंहासनेश्वर्यै नमः । ॐ दुर्गायै नमः । ॐ कात्यायन्यै नमः । ॐ महागौर्यै नमः । ॐ सिद्धिदात्र्यै नमः ॥',
      archanaMantrasTranslit:
        'Om Śrīmātre Namaḥ | Om Śrīmahārājñyai Namaḥ | Om Śrīmat-Siṁhāsaneśvaryai Namaḥ | Om Durgāyai Namaḥ | Om Kātyāyanyai Namaḥ | Om Mahāgauryai Namaḥ | Om Siddhidātryai Namaḥ ||',
      archanaAction:
        'Perform sacred Kumkumarchana by offering pinches of pure Kumkum with your ring finger and thumb while reciting Shri Lalita Sahasranama or Durga Ashtottara Shatanamavali.',
      naivedyamOffering: 'Sweet Pongal, Chickpea Sundal, Kheer & fresh fruits',
      aartiSanskrit:
        'जय अम्बे गौरी मैया जय श्यामा गौरी । तुमको निशदिन ध्यावत हरि ब्रह्मा शिवरी ॥\nअयि गिरिनन्दिनि नन्दितमेदिनि विश्वविनोदिनि नन्दिनुते । जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥',
      aartiTranslit:
        'Jaya Ambe Gaurī Maiyā Jaya Śyāmā Gaurī | Ayi Girinandini Nanditamedini Viśvavinodini Nandinute | Jaya Jaya He Mahiṣāsuramardini Ramyakapardini Śailasute ||',
      prarthanaSanskrit:
        'शरणागतदीनार्तपरित्राणपरायणे । सर्वस्यार्तिहरे देवि नारायणि नमोऽस्तु ते ॥',
      prarthanaTranslit:
        'Śaraṇāgata-Dīnārta-Paritrāṇa-Parāyaṇe | Sarvasyārtihare Devi Nārāyaṇi Namo\'stu Te ||',
    }),
    vrathaKathaTitle: 'The Victory of Adi Shakti & Nine Forms of Navadurga (Devi Mahatmyam)',
    vrathaKathaParagraphs: [
      'When ego and darkness—embodied by Mahishasura, Shumbha, and Nishumbha—overwhelmed cosmic harmony, the united radiance of Brahma, Vishnu, Shiva, and all Devas manifested as Mother Mahishasuramardini Durga. Over nine sacred nights, she dismantled inertia (Tamas), restlessness (Rajas), and illusion, culminating in the triumph of luminous wisdom on Vijayadashami.',
      'During the nine nights of Navaratri, devotees honor her nine sacred manifestations: Shailaputri, Brahmacharini, Chandraghanta, Kushmanda, Skandamata, Katyayani, Kalaratri, Mahagauri, and Siddhidatri—representing the progressive ascent of human consciousness from steadfastness to supreme perfection.',
      'King Suratha and merchant Samadhi regained both inner peace and righteous clarity by hearing the Devi Mahatmyam from Sage Medhas and worshipping the Divine Mother with steady devotion.',
    ],
    udyapanamAndPhalashruti:
      'On Ashtami or Navami, honor young girls (Kumari Pooja) with food, flowers, and gifts, wear a pinch of the sanctified Archana Kumkum on your forehead daily, and conclude on Vijayadashami with Vidyarambham (new learning).',
  },
  {
    id: 'saraswati-vasanta-panchami-vratham',
    order: 7,
    deity: 'Saraswati',
    vrathamName: 'Shri Saraswati Devi & Vasanta Panchami Vratham',
    sanskritName: 'श्रीसरस्वती वसन्तपञ्चमी व्रतम्',
    deityTitle: 'Goddess Maa Saraswati (Sovereign of Wisdom, Arts, Speech & Learning)',
    category: 'Devi & Shakti',
    sacredDay: 'Magha Shukla Panchami (Vasanta Panchami), Moola Nakshatra in Navaratri & Thursdays',
    auspiciousTiming: 'Morning sunrise to midday (Purvahna Kala)',
    duration: '40–60 minutes',
    recommendedInstrument: 'veena',
    artworkKey: 'shastras',
    spiritualSignificance:
      'Goddess Saraswati embodies pure intellect (Medha), eloquent truthful speech (Vak), classical music, arts, and Vedic realization. This Vratham is deeply cherished by students, teachers, musicians, writers, and families initiating young children into Aksharabhyasam.',
    upavasaNiyama:
      'Dress in white or gentle saffron-yellow attire, place neatly arranged books, notebooks, pens, or musical instruments respectfully before the altar, observe silence or gentle speech, and offer white blossoms.',
    samagriList: [
      'Goddess Saraswati murti or picture + clean white silk altar cloth',
      'Sacred scriptures, study books, notebook, pen, or musical instrument (for Pustaka Pooja)',
      'White lotus, white jasmine (Malli), white oleander, or yellow marigold flowers',
      'Saffron-infused sandalwood paste, turmeric, kumkum & Akshata',
      'Yellow saffron rice (Kesaria Bhaat) or Milk Payasam & white fruits',
      'Raw rice spread in a copper plate (for Aksharabhyasam writing "Om Namah Shivaya / Shri Saraswatyai Namah")',
      'Brass ghee lamp, sandalwood incense & camphor',
    ],
    naivedyamPrasadam:
      'Warm Saffron Sweet Rice (Kesaria Bhaat), Milk Payasam (Kheer), Boondi/Besan Laddoo, honey, and white pears or bananas.',
    sankalpamSanskrit:
      'मम तथा मम सन्तानस्य विद्याबुद्धि मेधाशक्ति वाक्सिद्धि कलाकौशल्य अभिवृद्ध्यर्थं श्रीमहासरस्वती प्रीत्यर्थं सरस्वती व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Tathā Mama Santānasya Vidyābuddhi Medhāśakti Vāksiddhi Kalākauśalya Abhivṛddhyarthaṁ Śrī Mahāsarasvatī Prītyarthaṁ Sarasvatī Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For bright intelligence, clear memory, graceful speech, creative mastery, and lifelong wisdom for myself and my children, I perform Shri Saraswati Vratha Pooja.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीमहासरस्वत्यै',
      deityTranslitDative: 'Śrī Mahāsarasvatyai',
      deityDisplay: 'Goddess Shri Maha Saraswati',
      dhyanamSanskrit:
        'या कुन्देन्दुतुषारहारधवला या शुभ्रवस्त्रावृता । या वीणावरदण्डमण्डितकरा या श्वेतपद्मासना ॥\nया ब्रह्माच्युतशङ्करप्रभृतिभिर्देवैः सदा वन्दिता । सा मां पातु सरस्वती भगवती निःशेषजाड्यापहा ॥',
      dhyanamTranslit:
        'Yā Kundendu-Tuṣārahāra-Dhavalā Yā Śubhravastrāvṛtā | Yā Vīṇā-Varadaṇḍa-Maṇḍitakarā Yā Śvetapadmāsanā || Sā Māṁ Pātu Sarasvatī Bhagavatī Niḥśeṣa-Jāḍyāpahā ||',
      dhyanamAction:
        'Meditate on luminous Mother Saraswati dressed in pure white silk, playing the resonant Veena upon a white lotus, gently dissolving all dullness of mind.',
      avahanamNote:
        'Place white blossoms gently upon the arranged books, pens, or instruments as a sacred seat of Mother Saraswati.',
      snanamNote:
        'Sprinkle pure water (Prokshana) with a white jasmine bud upon the deity and softly bless the study desk.',
      vastramNote: 'Offer a spotless white or bright yellow silk cloth to Goddess Saraswati.',
      gandhamPushpamNote:
        'Apply white sandalwood paste and saffron-turmeric dots onto the deity and the covers of sacred books.',
      archanaMantrasSanskrit:
        'ॐ सरस्वत्यै नमः । ॐ महाभद्रायै नमः । ॐ महामायायै नमः । ॐ वरप्रदायै नमः । ॐ श्रीप्रदायै नमः । ॐ पद्मनिलयायै नमः । ॐ हंसवाहिन्यै नमः । ॐ वाग्देव्यै नमः ॥',
      archanaMantrasTranslit:
        'Om Sarasvatyai Namaḥ | Om Mahābhadrāyai Namaḥ | Om Varapradāyai Namaḥ | Om Padmanilayāyai Namaḥ | Om Haṁsavāhinyai Namaḥ | Om Vāgdevyai Namaḥ ||',
      archanaAction:
        'Offer white lotus or jasmine petals chanting Saraswati Ashtottara Shatanamavali and the Saraswati Vandana.',
      naivedyamOffering: 'Saffron Sweet Rice (Kesaria Bhaat), Milk Payasam & honey',
      aartiSanskrit:
        'जय सरस्वती माता मैया जय सरस्वती माता । सद्गुण वैभव शालिनी त्रिभुवन विख्याता ॥\nसरस्वति नमस्तुभ्यं वरदे कामरूपिणि । विद्यारम्भं करिष्यामि सिद्धिर्भवतु मे सदा ॥',
      aartiTranslit:
        'Jaya Sarasvatī Mātā Maiyā Jaya Sarasvatī Mātā | Sarasvati Namastubhyaṁ Varade Kāmarūpiṇi | Vidyārambhaṁ Kariṣyāmi Siddhirbhavatu Me Sadā ||',
      prarthanaSanskrit:
        'बुद्धिर्बलं यशो धैर्यं निर्भयत्वमरोगता । अजाड्यं वाक्पटुत्वं च सरस्वती स्मरणाद्भवेत् ॥',
      prarthanaTranslit:
        'Buddhir-Balaṁ Yaśo Dhairyaṁ Nirbhayatvam-Arogatā | Ajāḍyaṁ Vākpaṭutvaṁ Ca Sarasvatī Smaraṇād-Bhavet ||',
    }),
    vrathaKathaTitle: 'Sage Yajnavalkya, Kalidasa & The Awakening of Sacred Speech',
    vrathaKathaParagraphs: [
      'According to the Brahmavaivarta Purana, when Lord Brahma created the universe, it lay silent and motionless until Goddess Saraswati emerged with her celestial Veena. The first resonant note awakened life, rhythm, memory, and luminous language across creation.',
      'In ancient Bharat, the great poet Kalidasa and Sage Yajnavalkya attained matchless wisdom and eloquence through humble devotion to Mother Saraswati—reminding seekers that humility and reverent study invite grace far beyond mere ambition.',
      'During Vasanta Panchami and Navaratri Saraswati Pooja, families gently guide young children to trace the sacred syllable "Om" in a plate of raw rice (Aksharabhyasam), dedicating a lifetime of learning to truth and service.',
    ],
    udyapanamAndPhalashruti:
      'After Aarti, read a few sacred verses aloud or write one inspiring line in your notebook, share books or stationery with students in need (Vidya Danam), and keep the white flower prasadam respectfully at your study desk.',
  },
  {
    id: 'rama-navami-kalyana-vratham',
    order: 8,
    deity: 'Rama',
    vrathamName: 'Shri Rama Navami & Seetha Rama Kalyana Vratham',
    sanskritName: 'श्रीरामनवमी कल्याण व्रतम्',
    deityTitle: 'Lord Shri Ramachandra (Maryada Purushottama & Embodiment of Dharma)',
    category: 'Trimurti & Avataras',
    sacredDay: 'Chaitra Shukla Navami (Shri Rama Navami) & Punarvasu Nakshatra',
    auspiciousTiming: 'Abhijit Madhyahna Muhurtam (around 11:30 AM – 1:15 PM)',
    duration: '60 minutes',
    recommendedInstrument: 'veena',
    artworkKey: 'rama',
    spiritualSignificance:
      'Shri Rama Navami celebrates the divine advent and sacred wedding (Kalyanam) of Lord Shri Rama and Mother Sita. Worshipping Shri Rama strengthens integrity, family unity, peaceful resolve, and protection through the liberating Rama Taraka Mantra.',
    upavasaNiyama:
      'Observe a cool, refreshing sattvic fast, recite Sundarakanda or Bala Kanda excerpts, prepare traditional cooling Panakam and Vadapappu to share with all visitors, and chant "Shri Rama Jaya Rama Jaya Jaya Rama" 108 times.',
    samagriList: [
      'Shri Rama Pattabhisheka Darbar (Rama, Sita, Lakshmana & Hanuman) murti or picture',
      'Fresh Tulasi leaves, jasmine garlands & lotus/rose blooms',
      'Panakam (jaggery water spiced with dry ginger, black pepper & cardamom)',
      'Vadapappu (soaked yellow moong dal with grated coconut & pinch of salt/sugar)',
      'Chalimidi (sweet rice flour & jaggery offering)',
      'Turmeric, Kumkum, Sandalwood, Akshata (Talambralu), brass lamp & camphor',
    ],
    naivedyamPrasadam:
      'Cooling Jaggery-Cardamom Panakam, Vadapappu (soaked moong dal), Chalimidi, Sweet Pongal, and seasonal mangoes or bananas.',
    sankalpamSanskrit:
      'मम सकुटुम्बस्य धर्मार्थकाममोक्ष सिद्धिद्वारा श्रीसीतालक्ष्मणभरतशत्रुघ्न हनुमत्समेत श्रीरामचन्द्रस्वामी प्रीत्यर्थं श्रीरामनवमी व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Sakuṭumbasya Dharmārtha-Kāma-Mokṣa Siddhidvārā Śrī Sītā-Lakṣmaṇa-Bharata-Śatrughna Hanumatsameta Śrī Rāmacandrasvāmī Prītyarthaṁ Śrī Rāmanavamī Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For steadfast righteousness, harmonious family life, and spiritual fulfillment through the grace of Lord Shri Rama, Mother Sita, Lakshmana, and Hanuman, I perform Shri Rama Navami Vratha Pooja.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीसीतारामचन्द्रस्वामिने',
      deityTranslitDative: 'Śrī Sītārāmacandrasvāmine',
      deityDisplay: 'Lord Shri Seetha Ramachandra',
      dhyanamSanskrit:
        'नीलाम्बुजश्यामलकोमलाङ्गं सीतासमारोपितवामभागम् । पाणौ महासायकचारुचापं नमामि रामं रघुवंशनाथम् ॥\nआपदामपहर्तारं दातारं सर्वसम्पदाम् । लोकाभिरामं श्रीरामं भूयो भूयो नमाम्यहम् ॥',
      dhyanamTranslit:
        'Nīlāmbuja-Śyāmala-Komalāṅgaṁ Sītā-Samāropita-Vāmabhāgam | Pāṇau Mahāsāyaka-Cārucāpaṁ Namāmi Rāmaṁ Raghuvaṁśanātham || Āpadām-Apahartāraṁ Dātāraṁ Sarvasampadām | Lokābhirāmaṁ Śrī Rāmaṁ Bhūyo Bhūyo Namāmyaham ||',
      dhyanamAction:
        'Meditate on serene emerald-hued Lord Rama holding His bow Kodanda with Mother Sita at His side and devoted Hanuman folded in reverence at His lotus feet.',
      avahanamNote:
        'Invite Shri Rama, Mother Sita, Lakshmana, Bharata, Shatrughna, and Shri Hanuman into your home altar.',
      snanamNote:
        'Bathe the Shri Rama vigraha with Panchamrita and pure water while chanting Rama Ashtakam or Rama Raksha Stotram.',
      vastramNote: 'Offer golden-yellow Pitambara to Shri Rama and crimson/green silk vastram to Mother Sita.',
      gandhamPushpamNote:
        'Apply fragrant sandalwood paste and Kumkum tilak, and offer Tulasi and jasmine garlands.',
      archanaMantrasSanskrit:
        'ॐ श्रीरामाय नमः । ॐ रामभद्राय नमः । ॐ रामचन्द्राय नमः । ॐ शाश्वताय नमः । ॐ राजीवलोचनाय नमः । ॐ श्रीमते नमः । ॐ रघुपुङ्गवाय नमः । ॐ श्रीसीतापतये नमः ॥',
      archanaMantrasTranslit:
        'Om Śrī Rāmāya Namaḥ | Om Rāmabhadrāya Namaḥ | Om Rāmacandrāya Namaḥ | Om Rājīvalocanāya Namaḥ | Om Raghupuṅgavāya Namaḥ | Om Śrī Sītāpataye Namaḥ ||',
      archanaAction:
        'Offer fresh Tulasi leaves and turmeric Talambralu (sacred wedding rice) while chanting Shri Rama Ashtottara Shatanamavali and "Shri Rama Rama Rameti".',
      naivedyamOffering: 'Panakam, Vadapappu, Chalimidi & Sweet Pongal',
      aartiSanskrit:
        'श्रीरामचन्द्र कृपालु भजुमन हरण भवभय दारुणम् । नवकञ्ज लोचन कञ्ज मुख कर कञ्ज पद कञ्जारुणम् ॥\nमङ्गलं कोसलेन्द्राय महनीयगुणात्मने । चक्रवर्तितनूजाय सार्वभौमाय मङ्गलम् ॥',
      aartiTranslit:
        'Śrī Rāmacandra Kṛpālu Bhajumana Haraṇa Bhavabhaya Dāruṇam | Maṅgalaṁ Kosalendrāya Mahanīya-Guṇātmane ||',
      prarthanaSanskrit:
        'श्रीराम राम रामेति रमे रामे मनोरमे । सहस्रनाम तत्तुल्यं रामनाम वरानने ॥',
      prarthanaTranslit:
        'Śrī Rāma Rāma Rāmeti Rame Rāme Manorame | Sahasranāma Tattulyaṁ Rāmanāma Varānane ||',
    }),
    vrathaKathaTitle: 'The Birth of Shri Rama & The Grace of Shabari (Valmiki Ramayana)',
    vrathaKathaParagraphs: [
      'Born at golden midday on Chaitra Shukla Navami in Ayodhya to King Dasharatha and Queen Kausalya, Lord Shri Rama lived every role—devoted son, faithful spouse, loyal brother, compassionate friend, and just ruler—as a living beacon of Dharma.',
      'During His forest exile, Rama walked past grand palaces directly to the humble hermitage of elderly ascetic Shabari, accepting her lovingly tasted berries with tears of joy. Through her, Lord Rama proclaimed the ninefold path of devotion (Navavidha Bhakti), affirming that pure love transcends all social boundaries.',
      'Lord Shiva Himself tells Goddess Parvati that chanting the sacred name "Rama" with love carries the full spiritual radiance of reciting the entire Vishnu Sahasranama.',
    ],
    udyapanamAndPhalashruti:
      'Share cooling Panakam and Vadapappu generously with family, children, and neighbors (especially in summer heat), and conclude by writing "Shri Rama" (Rama Koti) 11 or 108 times in a devotional notebook.',
  },
  {
    id: 'krishna-janmashtami-ekadashi-vratham',
    order: 9,
    deity: 'Krishna',
    vrathamName: 'Shri Krishna Janmashtami & Ekadashi Vratham',
    sanskritName: 'श्रीकृष्ण जन्माष्टमी एवं एकादशी व्रतम्',
    deityTitle: 'Lord Shri Krishna (Yogeshwara & Beloved Govinda of Vrindavan)',
    category: 'Trimurti & Avataras',
    sacredDay: 'Shravana Krishna Ashtami (Janmashtami), Wednesdays & Ekadashi',
    auspiciousTiming: 'Nishitha Midnight (11:45 PM – 12:45 AM) on Janmashtami; morning for Ekadashi',
    duration: '50–75 minutes',
    recommendedInstrument: 'bansuri',
    artworkKey: 'kurukshetra',
    spiritualSignificance:
      'Celebrating the midnight birth of Lord Shri Krishna in Mathura and the sacred discipline of Ekadashi, this Vratham fills the home with playful joy, devotional surrender (Bhakti), and the timeless wisdom of the Bhagavad Gita.',
    upavasaNiyama:
      'Draw tiny footsteps of baby Krishna with rice-flour paste leading from the doorway into the puja room, fast lightly on fruits/milk until midnight darshan on Janmashtami (or grain-free on Ekadashi), and recite Bhagavad Gita Chapter 12 or 15.',
    samagriList: [
      'Bala Gopala / Laddu Gopal brass murti or Shri Krishna picture + small swing (Jhula)',
      'Fresh white unsalted butter (Navaneeta), rock candy (Mishri) & beaten rice (Poha / Atukulu)',
      'Fresh Tulasi leaves, peacock feather (Mayura Pichha) & yellow/white flower garlands',
      'Panchamrita for Bala Gopala midnight Abhishekam',
      'Yellow Pitambara cloth, flute (Bansuri), sandalwood paste & Kumkum',
      'Sweet Seedai / Murukku / Dhaniya Panjiri, ghee lamp, incense & camphor',
    ],
    naivedyamPrasadam:
      'Fresh White Butter with Mishri (Makhan-Mishri), Sweet Poha (Avalakki / Atukulu), Dhaniya Panjiri, Seedai / Murukku, and Milk Kheer.',
    sankalpamSanskrit:
      'मम सकुटुम्बस्य आनन्द भक्ति ज्ञानसम्पत् अभिवृद्ध्यर्थं श्रीरुक्मिणीसत्यभामा राधासमेत श्रीकृष्णपरमात्म प्रीत्यर्थं जन्माष्टमी व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Sakuṭumbasya Ānanda Bhakti Jñānasampat Abhivṛddhyarthaṁ Śrī Rukmiṇī-Satyabhāmā Rādhāsameta Śrī Kṛṣṇa-Paramātma Prītyarthaṁ Janmāṣṭamī Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For joy, loving devotion, spiritual wisdom, and protection for my entire family through the grace of Lord Shri Krishna, I perform this sacred Vratha Pooja.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीकृष्णपरमात्मने',
      deityTranslitDative: 'Śrī Kṛṣṇa-Paramātmane',
      deityDisplay: 'Lord Shri Krishna Paramatma',
      dhyanamSanskrit:
        'वसुदेवसुतं देवं कंसचाणूरमर्दनम् । देवकीपरमानन्दं कृष्णं वन्दे जगद्गुरुम् ॥\nकस्तूरीतिलकं ललाटपटले वक्षःस्थले कौस्तुभम् । नासाग्रे वरमौक्तिकं करतले वेणुं करे कङ्कणम् ॥',
      dhyanamTranslit:
        'Vasudevasutaṁ Devaṁ Kaṁsa-Cāṇūra-Mardanam | Devakī-Paramānandaṁ Kṛṣṇaṁ Vande Jagadgurum || Kastūrī-Tilakaṁ Lalāṭapaṭale Vakṣaḥsthale Kaustubham ||',
      dhyanamAction:
        'Meditate on smiling Shri Krishna crowned with a glowing peacock feather, holding His enchanting bamboo flute and filling every heart with selfless love.',
      avahanamNote:
        'Gently place Bala Gopala in a decorated cradle or upon fresh Tulasi leaves and rock the swing softly with affection.',
      snanamNote:
        'Bathe Laddu Gopal lovingly with warm Panchamrita and pure water while chanting "Om Namo Bhagavate Vasudevaya".',
      vastramNote: 'Dress Bala Gopala in bright yellow silk Pitambara and adorn Him with a tiny peacock feather.',
      gandhamPushpamNote:
        'Apply fragrant Gopichandanam / sandalwood paste and Kumkum tilak, and offer Tulasi and Parijata/jasmine blossoms.',
      archanaMantrasSanskrit:
        'ॐ कृष्णाय नमः । ॐ कमलनाथाय नमः । ॐ वासुदेवाय नमः । ॐ सनातनाय नमः । ॐ देवकीनन्दनाय नमः । ॐ गोपालाय नमः । ॐ मुरलीधराय नमः । ॐ योगेश्वराय नमः ॥',
      archanaMantrasTranslit:
        'Om Kṛṣṇāya Namaḥ | Om Kamalanāthāya Namaḥ | Om Vāsudevāya Namaḥ | Om Devakīnandanāya Namaḥ | Om Gopālāya Namaḥ | Om Muralīdharāya Namaḥ | Om Yogeśvarāya Namaḥ ||',
      archanaAction:
        'Offer fresh Tulasi leaves and fragrant yellow flowers while chanting Krishna Ashtottara Shatanamavali and "Hare Krishna" Maha Mantra.',
      naivedyamOffering: 'Fresh White Butter & Mishri, Sweet Poha (Atukulu), Panjiri & Milk Kheer',
      aartiSanskrit:
        'आरती कुञ्जबिहारी की श्रीगिरिधर कृष्णमुरारी की । गले में बैजन्ती माला बजावै मुरली मधुर बाला ॥\nकृष्णाय वासुदेवाय हरये परमात्मने । प्रणतः क्लेशनाशाय गोविन्दाय नमो नमः ॥',
      aartiTranslit:
        'Āratī Kuñjabihārī Kī Śrī Giridhara Kṛṣṇamurārī Kī | Kṛṣṇāya Vāsudevāya Haraye Paramātmane | Praṇataḥ Kleśanāśāya Govindāya Namo Namaḥ ||',
      prarthanaSanskrit:
        'त्वमेव माता च पिता त्वमेव । त्वमेव बन्धुश्च सखा त्वमेव । त्वमेव विद्या द्रविणं त्वमेव । त्वमेव सर्वं मम देव देव ॥',
      prarthanaTranslit:
        'Tvameva Mātā Ca Pitā Tvameva | Tvameva Bandhuśca Sakhā Tvameva | Tvameva Vidyā Draviṇaṁ Tvameva | Tvameva Sarvaṁ Mama Deva Deva ||',
    }),
    vrathaKathaTitle: 'The Midnight Advent of Shri Krishna & Sudama’s Handful of Poha (Bhagavatam)',
    vrathaKathaParagraphs: [
      'At the stroke of midnight on Shravana Krishna Ashtami, amid monsoon rain and darkness in Mathura’s prison, the Supreme Lord manifested before Devaki and Vasudeva as radiant Baby Krishna. Chains fell open, guards slumbered, and the swollen Yamuna parted softly as Vasudeva carried the newborn across to Gokula.',
      'Years later in Dwaraka, Krishna’s impoverished childhood friend Sudama arrived carrying only a humble cloth bundle of parched rice (Poha / Atukulu). Krishna leapt from His golden throne, washed Sudama’s dusty feet with His own tears, and ate two handfuls of Poha with supreme delight—silently transforming Sudama’s humble hut into a haven of abundance.',
      'This episode reveals the heart of Krishna Bhakti: a single leaf, flower, drop of water, or handful of simple food offered with pure love is more precious to the Lord than all the treasures of the cosmos.',
    ],
    udyapanamAndPhalashruti:
      'Sing a soothing lullaby (Lali) while rocking Bala Gopala’s cradle, share Makhan-Mishri and Panjiri Prasadam with children and family, and break the Ekadashi/Janmashtami fast the next morning (Parana) after offering Tulasi water.',
  },
  {
    id: 'hanuman-mangala-shaniwara-vratham',
    order: 10,
    deity: 'Hanuman',
    vrathamName: 'Shri Hanuman Mangala & Shaniwara Vada Mala Vratham',
    sanskritName: 'श्रीहनुमत् मङ्गलवार एवं शनिवार व्रतम्',
    deityTitle: 'Lord Shri Sankat Mochan Anjaneya (Embodiment of Courage, Strength & Bhakti)',
    category: 'Ganesha, Murugan & Guardians',
    sacredDay: 'Tuesdays, Saturdays & Hanuman Jayanti (Chaitra Purnima / Vaishakha Dashami)',
    auspiciousTiming: 'Early morning sunrise or evening twilight (Sandhya)',
    duration: '40–60 minutes',
    recommendedInstrument: 'shankha',
    artworkKey: 'hanuman',
    spiritualSignificance:
      'Worshipping Lord Hanuman dispels deep fear, obstacles, fatigue, and planetary hardships (including Sade Sati / Shani dosha), infusing the devotee with fearless strength (Bala), sharp intelligence (Buddhi), and selfless Rama Bhakti.',
    upavasaNiyama:
      'Observe celibacy and sattvic discipline (avoid salt or eat a single simple sattvic meal on Tuesdays), wear clean red or saffron attire, recite Hanuman Chalisa 7 or 11 times (or Sundarakanda), and offer Sindoora and betel leaves.',
    samagriList: [
      'Shri Hanuman murti or picture',
      'Fresh green Betel leaf garland (Tamalapatra Mala — 11, 21, or 108 leaves with "Shri Rama" written in sandalwood)',
      'Orange Sindoora (vermilion) mixed with jasmine oil (Chameli Tel)',
      'Red hibiscus / marigold flowers & fresh Tulasi leaves',
      'Vada Mala (unsalted crispy urad dal vadas) or Besan/Boondi Laddoo & jaggery-chana',
      'Jasmine oil or sesame oil brass lamp, dhoop incense & camphor',
    ],
    naivedyamPrasadam:
      'Boondi/Besan Laddoo, Roasted Bengal Gram with Jaggery (Gur-Chana), Crispy Vada Mala, Sweet Appalu, and ripe bananas.',
    sankalpamSanskrit:
      'मम सकल भय रोग बाधा शत्रुपीडा निवारणार्थं बल बुद्धि धैर्य रामभक्ति सिद्ध्यर्थं श्रीअञ्जनीपुत्र हनुमत्स्वामी प्रीत्यर्थं व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Sakala Bhaya Roga Bādhā Śatrupīḍā Nivāraṇārthaṁ Bala Buddhi Dhairya Rāmabhakti Siddhyarthaṁ Śrī Añjanīputra Hanumatsvāmī Prītyarthaṁ Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For freedom from fear, illness, and obstacles, and for strength, wisdom, courage, and steady devotion through the grace of Shri Hanuman, I perform this Vratha Pooja.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीहनुमते',
      deityTranslitDative: 'Śrī Hanumate',
      deityDisplay: 'Lord Shri Sankat Mochan Hanuman',
      dhyanamSanskrit:
        'मनोजवं मारुततुल्यवेगं जितेन्द्रियं बुद्धिमतां वरिष्ठम् । वातात्मजं वानरयूथमुख्यं श्रीरामदूतं शरणं प्रपद्ये ॥\nअतुलितबलधामं हेमशैलाभदेहं दनुजवनकृशानुं ज्ञानिनामग्रगण्यम् । सकलगुणनिधानं वानराणामधीशं रघुपतिप्रियभक्तं वातजातं नमामि ॥',
      dhyanamTranslit:
        'Manojavaṁ Mārutatulyavegaṁ Jitendriyaṁ Buddhimatāṁ Variṣṭham | Vātātmajaṁ Vānarayūthamukhyaṁ Śrī Rāmadūtaṁ Śaraṇaṁ Prapadye ||',
      dhyanamAction:
        'Meditate on radiant Lord Anjaneya glowing like a golden mountain, holding the Sanjeevani peak, whose heart echoes eternally with the name of Shri Rama.',
      avahanamNote:
        'First mentally bow to Lord Shri Rama and Mother Sita—wherever Rama’s name is sung, Hanuman arrives instantly with joy.',
      snanamNote:
        'Bathe a metal Hanuman vigraha with pure water and sesame/jasmine-scented water (or gently sprinkle water on framed picture).',
      vastramNote: 'Offer a bright red or saffron-orange cloth (Langoti / Vastram) to Lord Hanuman.',
      gandhamPushpamNote:
        'Offer orange Sindoora with a drop of jasmine oil, sandalwood paste, and fresh red flowers.',
      archanaMantrasSanskrit:
        'ॐ आञ्जनेयाय नमः । ॐ महावीराय नमः । ॐ हनुमते नमः । ॐ मारुतात्मजाय नमः । ॐ तत्त्वज्ञानप्रदाय नमः । ॐ सीतादेवीमुद्राप्रदायकाय नमः । ॐ रामभक्ताय नमः ॥',
      archanaMantrasTranslit:
        'Om Āñjaneyāya Namaḥ | Om Mahāvīrāya Namaḥ | Om Hanumate Namaḥ | Om Mārutātmajāya Namaḥ | Om Tattvajñānapradāya Namaḥ | Om Rāmabhaktāya Namaḥ ||',
      archanaAction:
        'Offer fresh Tulasi leaves and betel leaves while reciting Hanuman Ashtottara Shatanamavali and the complete Hanuman Chalisa.',
      naivedyamOffering: 'Boondi Laddoo, Jaggery with roasted chana, Vada Mala & bananas',
      aartiSanskrit:
        'आरती कीजै हनुमान लला की । दुष्ट दलन रघुनाथ कला की ॥\nबुद्धिर्बलं यशो धैर्यं निर्भयत्वमरोगता । अजाड्यं वाक्पटुत्वं च हनुमत्स्मरणाद्भवेत् ॥',
      aartiTranslit:
        'Āratī Kījai Hanumāna Lalā Kī | Duṣṭa Dalana Raghunātha Kalā Kī || Buddhir-Balaṁ Yaśo Dhairyaṁ Nirbhayatvam-Arogatā | Ajāḍyaṁ Vākpaṭutvaṁ Ca Hanumatsmaraṇād-Bhavet ||',
      prarthanaSanskrit:
        'यत्र यत्र रघुनाथकीर्तनं तत्र तत्र कृतमस्तकाञ्जलिम् । बाष्पवारिपरिपूर्णलोचनं मारुतिं नमत राक्षसान्तकम् ॥',
      prarthanaTranslit:
        'Yatra Yatra Raghunāthakīrtanaṁ Tatra Tatra Kṛtamastakāñjalim | Bāṣpavāriparipūrṇalocanaṁ Mārutiṁ Namata Rākṣasāntakam ||',
    }),
    vrathaKathaTitle: 'Why Lord Hanuman Wears Orange Sindoora & The Sanjeevani Leap',
    vrathaKathaParagraphs: [
      'One morning in Ayodhya, Hanuman saw Mother Sita applying a pinch of bright vermilion Sindoora to the parting of her hair. Curious, he asked why she wore it. Mother Sita smiled and replied, "This Sindoora is for the long life and well-being of Lord Shri Rama." Filled with boundless love, Hanuman covered his entire body from head to toe in bright Sindoora so his beloved Lord Rama would be immortal.',
      'In Lanka, when Lakshmana lay unconscious from Indrajit’s arrow, Hanuman flew across the subcontinent to the Himalayas in a single night, lifted the entire Dronagiri peak bearing the radiant Sanjeevani herb, and restored Lakshmana before sunrise—embodying total dedication without a trace of ego.',
      'Devotees observe 11 or 21 consecutive Tuesdays or Saturdays of Hanuman Vratham to overcome daunting obstacles, fear, and chronic worry.',
    ],
    udyapanamAndPhalashruti:
      'Apply a tiny dot of sanctified Sindoora from Hanuman’s lotus feet onto your forehead for fearless clarity, distribute Boondi Laddoo or bananas, and conclude an 11- or 21-week vow with Sundarakanda Parayana and Annadanam.',
  },
  {
    id: 'subrahmanya-skanda-sashti-vratham',
    order: 11,
    deity: 'Murugan',
    vrathamName: 'Shri Subrahmanya & Skanda Sashti Vratham',
    sanskritName: 'श्रीसुब्रह्मण्य स्कन्दषष्ठी व्रतम्',
    deityTitle: 'Lord Shri Murugan / Kartikeya (Commander of Light & Jnana Pandita)',
    category: 'Ganesha, Murugan & Guardians',
    sacredDay: 'Margashirsha / Kartika Shukla Sashti (Skanda Sashti), Monthly Sashti & Tuesdays',
    auspiciousTiming: 'Morning sunrise (Usha Kala) or Evening Sandhya',
    duration: '45–60 minutes',
    recommendedInstrument: 'nadaswaram',
    artworkKey: 'vrathamSubrahmanyaAyyappa',
    spiritualSignificance:
      'Lord Subrahmanya (Murugan / Shanmukha) embodies the union of Shiva’s wisdom and Shakti’s courage through His radiant spear, the Jnana Vel. Skanda Sashti Vratham removes negative karma, Sarpa/Kuja dosha, grants progeny blessings, and sharpens spiritual focus.',
    upavasaNiyama:
      'Fast on fruits, milk, or a single sattvic meal on Sashti (or 6 days from Prathama to Shashti during annual Skanda Sashti), recite Kanda Sashti Kavacham and Subrahmanya Bhujangam, and light a ghee lamp facing East.',
    samagriList: [
      'Lord Subrahmanya / Murugan murti or picture + brass Vel (spear) symbol',
      'Sacred Vibhuti (holy ash), Sandalwood paste & Kumkum',
      'Red oleander (Arali), red hibiscus, jasmine, and kadamba flowers',
      'Panchamritam (Palani-style banana, jaggery, dates, honey, cardamom & ghee) & raw milk',
      'Lemon, coconut, betel leaves, red silk cloth & brass ghee lamp',
    ],
    naivedyamPrasadam:
      'Palani-style Panchamritam, Millet & Honey Flour (Thinai Maavu), Sweet Pongal, and Lemon Rice.',
    sankalpamSanskrit:
      'मम सकल दोष निवारणार्थं सन्तान आरोग्य ज्ञान विजयसिद्ध्यर्थं श्रीवल्लीदेवसेनासमेत श्रीसुब्रह्मण्यस्वामी प्रीत्यर्थं स्कन्दषष्ठी व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Sakala Doṣa Nivāraṇārthaṁ Santāna Ārogya Jñāna Vijayasiddhyarthaṁ Śrī Vallī-Devasenā-Sameta Śrī Subrahmaṇyasvāmī Prītyarthaṁ Skandaṣaṣṭhī Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For the removal of all afflictions and for health, family blessings, courage, and wisdom through the grace of Lord Subrahmanya with Valli and Devasena, I perform Skanda Sashti Vratha Pooja.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीसुब्रह्मण्यस्वामिने',
      deityTranslitDative: 'Śrī Subrahmaṇyasvāmine',
      deityDisplay: 'Lord Shri Subrahmanya Swamy (Murugan)',
      dhyanamSanskrit:
        'षडाननं कुङ्कुमरक्तवर्णं महामतिं दिव्यमयूरवाहनम् । रुद्रस्य सूनुं सुरसैन्यनाथं गुहं सदाहं शरणं प्रपद्ये ॥\nशक्त्यायुधधरं देवं षण्मुखं शिखिवाहनम् । वल्लीदेवसेनायुक्तं सुब्रह्मण्यं नमाम्यहम् ॥',
      dhyanamTranslit:
        'Ṣaḍānanaṁ Kuṅkuma-Raktavarṇaṁ Mahāmatiṁ Divya-Mayūravāhanam | Rudrasya Sūnuṁ Surasainyanāthaṁ Guhaṁ Sadāhaṁ Śaraṇaṁ Prapadye ||',
      dhyanamAction:
        'Meditate on radiant six-faced Lord Shanmukha riding His celestial peacock and bearing the luminous Vel of Supreme Knowledge.',
      avahanamNote:
        'Invoke Lord Murugan alongside Valli and Devasena into the altar or brass Vel with red flowers.',
      snanamNote:
        'Perform gentle Abhishekam to the brass Vel or Murugan vigraha with milk, Panchamritam, and sandalwood water chanting "Om Saravana Bhava".',
      vastramNote: 'Offer bright crimson, saffron, or peacock-green silk cloth.',
      gandhamPushpamNote:
        'Apply sacred Vibhuti, fragrant sandalwood paste, and Kumkum onto the Vel and deity.',
      archanaMantrasSanskrit:
        'ॐ स्कन्दाय नमः । ॐ गुहाय नमः । ॐ षण्मुखाय नमः । ॐ कार्तिकेयाय नमः । ॐ शरवणभवाय नमः । ॐ मयूरवाहनाय नमः । ॐ श्रीसुब्रह्मण्याय नमः ॥',
      archanaMantrasTranslit:
        'Om Skandāya Namaḥ | Om Guhāya Namaḥ | Om Ṣaṇmukhāya Namaḥ | Om Kārtikeyāya Namaḥ | Om Śaravaṇabhavāya Namaḥ | Om Śrī Subrahmaṇyāya Namaḥ ||',
      archanaAction:
        'Offer red oleander and jasmine petals while chanting "Om Sharavanabhavaya Namah" 108 times and Kanda Sashti Kavacham.',
      naivedyamOffering: 'Palani Panchamritam, Thinai Maavu (Millet-Honey), Sweet Pongal & fruits',
      aartiSanskrit:
        'वेल् वेल् मुरुगा वेट्रिवेल् मुरुगा । अरोहरा स्वामिनाथाय मङ्गलम् ॥\nसदा बालरूपापि विघ्नाद्रिहन्त्री महद्दन्तिवक्त्रापि पञ्चास्यमान्या । श्रीसुब्रह्मण्यस्वामिने मङ्गलम् ॥',
      aartiTranslit:
        'Vel Vel Murugā Vetrivel Murugā | Śrī Subrahmaṇyasvāmine Maṅgalam ||',
      prarthanaSanskrit:
        'ज्ञानशक्तिधर स्कन्द वल्लीकल्याणसुन्दर । देवसेनामनःकान्त सुब्रह्मण्य नमोऽस्तु ते ॥',
      prarthanaTranslit:
        'Jñānaśaktidhara Skanda Vallī-Kalyāṇasundara | Devasenā-Manaḥkānta Subrahmaṇya Namo\'stu Te ||',
    }),
    vrathaKathaTitle: 'The Manifestation of Shanmukha & The Triumph of the Jnana Vel (Skanda Purana)',
    vrathaKathaParagraphs: [
      'Born from six luminous sparks of Lord Shiva’s third eye and nurtured by the six Krittika mothers in the reed forest of Saravana Poigai, young Kartikeya united into the radiant six-faced Shanmukha when Goddess Parvati embraced Him with boundless love.',
      'Receiving the invincible Jnana Vel (Spear of Wisdom) directly from Mother Shakti, Lord Subrahmanya confronted the demon Surapadma—representing deep-seated ego—on the sixth day (Sashti). Rather than destroying Surapadma in anger, Murugan’s Vel split his ego into two devoted beings: the majestic peacock (Mayura, His mount) and the rooster (Seval, His banner), turning pride into eternal service.',
      'Even Adi Shankaracharya composed the immortal Subrahmanya Bhujangam at Tiruchendur, experiencing immediate healing and spiritual radiance through Murugan’s grace.',
    ],
    udyapanamAndPhalashruti:
      'On the seventh morning (Saptami), perform Tirukalyanam (sacred wedding prayer of Valli-Devasena-Subrahmanya), share Palani Panchamritam Prasadam, and break your Sashti fast with gratitude.',
  },
  {
    id: 'ayyappa-mandala-vratham',
    order: 12,
    deity: 'Ayyappa',
    vrathamName: 'Shri Ayyappa Swamy Mandala & Makaravilakku Vratham',
    sanskritName: 'श्रीअय्यप्पस्वामी मण्डल दीक्षा व्रतम्',
    deityTitle: 'Lord Shri Hariharaputra Dharma Sastha (Sovereign of Sabarimala)',
    category: 'Ganesha, Murugan & Guardians',
    sacredDay: '41-Day Mandala Kala (Nov–Jan), Makara Sankranti (Jan 14) & Saturdays',
    auspiciousTiming: 'Early Brahma Muhurtam (5:00 AM) and Evening Sandhya Deeparadhana (6:30 PM)',
    duration: '45 minutes daily',
    recommendedInstrument: 'mridangam',
    artworkKey: 'vrathamSubrahmanyaAyyappa',
    spiritualSignificance:
      'Lord Ayyappa (Hariharaputra) unites the grace of both Lord Vishnu and Lord Shiva. The Ayyappa Mandala Vratham is one of India’s most transformative disciplines of equality, self-mastery, compassion, and seeing every living being as "Swami" (the indwelling Divine).',
    upavasaNiyama:
      'Observe strict sattvic simplicity: cold-water bath twice daily before sunrise and sunset, vegetarian food, celibacy, truthfulness, humility, abstaining from anger or harsh speech, wearing Tulasi/Rudraksha Mudra Mala, and chanting Sarana Gosha morning and evening.',
    samagriList: [
      'Lord Ayyappa murti or Sabarimala picture in Yogapatta posture',
      'Tulasi or Rudraksha Mudra Mala (for formal Deeksha)',
      'Pure Cow Ghee (for Neyyabhishekam), Vibhuti, Sandalwood & Kumkum',
      'Fresh Tulasi leaves, jasmine & blue/yellow flowers',
      'Aravana Payasam (brown rice, jaggery & ghee kheer) or Appam & Coconut',
      'Brass oil lamp, camphor, Sambrani incense & temple bell',
    ],
    naivedyamPrasadam:
      'Sabarimala Aravana Payasam (jaggery-rice-ghee kheer), Unniyappam (sweet rice-banana-jaggery fritters), Coconut, and Panchamrita.',
    sankalpamSanskrit:
      'मम चित्तशुद्धि इन्द्रियनिग्रह धर्मनिष्ठा आत्मज्ञान सिद्ध्यर्थं श्रीहरिहरपुत्र धर्मशास्ता अय्यप्पस्वामी प्रीत्यर्थं मण्डल व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Cittaśuddhi Indriyanigraha Dharmaniṣṭhā Ātmajñāna Siddhyarthaṁ Śrī Hariharaputra Dharmaśāstā Ayyappasvāmī Prītyarthaṁ Maṇḍala Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For inner purity, self-discipline, devotion to Dharma, and realization of "Tat Tvam Asi" through the grace of Lord Hariharaputra Ayyappa Swamy, I perform this sacred Vratha Pooja.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीधर्मशास्त्रे अय्यप्पस्वामिने',
      deityTranslitDative: 'Śrī Dharmaśāstre Ayyappasvāmine',
      deityDisplay: 'Lord Shri Dharma Sastha Ayyappa Swamy',
      dhyanamSanskrit:
        'भूतनाथ सदानन्द सर्वभूत दयापर । रक्ष रक्ष महाबाहो शास्त्रे तुभ्यं नमो नमः ॥\nलोकवीरं महापूज्यं सर्वरक्षाकरं विभुम् । पार्वतीहृदयानन्दं शास्तारं प्रणमाम्यहम् ॥',
      dhyanamTranslit:
        'Bhūtanātha Sadānanda Sarvabhūta Dayāpara | Rakṣa Rakṣa Mahābāho Śāstre Tubhyaṁ Namo Namaḥ || Lokavīraṁ Mahāpūjyaṁ Sarvarakṣākaraṁ Vibhum | Śāstāraṁ Praṇamāmyaham ||',
      dhyanamAction:
        'Meditate on radiant Lord Ayyappa seated in Chinmudra yoga posture atop the sacred 18 golden steps of Sabarimala beneath the eternal inscription "Tat Tvam Asi" (That Thou Art).',
      avahanamNote:
        'Call out joyfully "Swamiye Saranam Ayyappa" three times and invite Dharma Sastha into your home shrine.',
      snanamNote:
        'Offer pure cow ghee (Neyyabhishekam symbolizing surrendering the soul to the Supreme) followed by warm pure water on a metal Ayyappa vigraha.',
      vastramNote: 'Offer clean black, deep blue, or saffron vastram to Lord Ayyappa.',
      gandhamPushpamNote:
        'Apply sacred Vibhuti, cool sandalwood paste, and Kumkum tilak with calm devotion.',
      archanaMantrasSanskrit:
        'ॐ महाशास्त्रे नमः । ॐ विश्वशास्त्रे नमः । ॐ लोकशास्त्रे नमः । ॐ धर्मशास्त्रे नमः । ॐ हरिहरपुत्राय नमः । ॐ शबरीगिरिवासाय नमः । ॐ स्वामी शरणम् अय्यप्पा ॥',
      archanaMantrasTranslit:
        'Om Mahāśāstre Namaḥ | Om Dharmaśāstre Namaḥ | Om Hariharaputrāya Namaḥ | Om Śabarīgirivāsāya Namaḥ | Svāmī Śaraṇam Ayyappā ||',
      archanaAction:
        'Recite the 108 Saranam Ayyappa chants (Sharanu Gosha) and Shri Ayyappa Ashtottara Shatanamavali offering Tulasi and flowers.',
      naivedyamOffering: 'Aravana Payasam, Unniyappam, Panakam & fresh coconut',
      aartiSanskrit:
        'हरिवरासनं विश्वमोहनं हरिदधीश्वरं आराध्यपादुकाम् । अरिवैमर्दनं नित्यनर्तनं हरिहरात्मजं देवमाश्रये ॥',
      aartiTranslit:
        'Harivarāsanaṁ Viśvamohanaṁ Haridadhīśvaraṁ Ārādhyapādukām | Hariharātmajaṁ Devam-Āśraye ||',
      prarthanaSanskrit:
        'स्वामिये शरणम् अय्यप्पा । पल्लीकट्टु शबरीमलैक्कु । श्रीभूतनाथ सदानन्द शरणम् अय्यप्पा ॥',
      prarthanaTranslit:
        'Svāmiye Śaraṇam Ayyappā | Śrī Bhūtanātha Sadānanda Śaraṇam Ayyappā ||',
    }),
    vrathaKathaTitle: 'Prince Manikanta of Pandalam & The Eighteen Sacred Steps',
    vrathaKathaParagraphs: [
      'Found as a luminous infant wearing a golden bell around His neck (Manikanta) by the childless King Rajasekhara of Pandalam on the banks of the River Pampa, young Ayyappa grew in unmatched wisdom, humility, and martial brilliance.',
      'To heal the Queen’s feigned illness, twelve-year-old Manikanta ventured fearlessly into the deep forest, vanquished Mahishi—freeing the cursed celestial maiden Malikapurathamma—and rode back to Pandalam accompanied by fierce tigresses, revealing His divine identity as Hariharaputra.',
      'Before ascending to Sabarimala, Lord Ayyappa instructed His beloved father that any seeker who observes 41 days of pure Vratham, carries the Irumudi in humility, and ascends the eighteen sacred steps—representing mastery over the senses, passions, and gunas—will discover the ultimate Vedantic truth engraved over the sanctum: "Tat Tvam Asi" (You are That Divine Spirit).',
    ],
    udyapanamAndPhalashruti:
      'Conclude evening prayers by singing Harivarasanam peacefully while gently lowering the lamp. At the end of a 41-day Mandala Deeksha (or Saturday vow), perform Annadanam (feeding devotees) and remove the Mudra Mala respectfully with a Guruswami’s or elder’s blessing.',
  },
  {
    id: 'lakshmi-narasimha-swati-vratham',
    order: 13,
    deity: 'Narasimha',
    vrathamName: 'Shri Lakshmi Narasimha Swamy & Swati Nakshatra Vratham',
    sanskritName: 'श्रीलक्ष्मीनृसिंहस्वामी स्वाति व्रतम्',
    deityTitle: 'Lord Shri Ugra & Shanta Lakshmi Narasimha (Instant Protector of Devotees)',
    category: 'Trimurti & Avataras',
    sacredDay: 'Vaishakha Shukla Chaturdashi (Narasimha Jayanti) & Monthly Swati Nakshatra',
    auspiciousTiming: 'Sayahna Sandhya (twilight sunset — the exact hour of Lord Narasimha’s advent)',
    duration: '45–60 minutes',
    recommendedInstrument: 'shankha',
    artworkKey: 'vishnuShesha',
    spiritualSignificance:
      'Lord Lakshmi Narasimha is the swift guardian who manifested from a pillar at twilight to protect young Bhakta Prahlada. Swati Nakshatra & Narasimha Jayanti Vratham dissolve deep fear, debt, legal/health crises, and grant serene inner fearlessness.',
    upavasaNiyama:
      'Fast lightly during the day, prepare cooling jaggery-cardamom Panakam to soothe the Lord’s fiery grace, recite Narasimha Karavalamba Stotram and Runavimochana Narasimha Stotram at sunset, and share Panakam freely.',
    samagriList: [
      'Lord Lakshmi Narasimha murti, Shaligram, or picture',
      'Cooling Panakam (jaggery water with cardamom, dry ginger & tulasi)',
      'Fresh Tulasi leaves, red lotus/hibiscus & white jasmine flowers',
      'Turmeric, Kumkum, cooling Sandalwood paste (Chandanam) & Akshata',
      'Vadapappu (soaked moong dal), Curd Rice, or Sweet Pongal',
      'Brass ghee lamp, fragrant incense & pure camphor',
    ],
    naivedyamPrasadam:
      'Cooling Jaggery-Cardamom Panakam (beloved offering of Ahobilam & Mangalagiri Narasimha), Vadapappu, Curd Rice, and ripe bananas.',
    sankalpamSanskrit:
      'मम सकुटुम्बस्य सर्वभय ऋण रोग शत्रुबाधा निवारणार्थं श्रीलक्ष्मीनृसिंहस्वामी प्रीत्यर्थं स्वाति नक्षत्र व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Sakuṭumbasya Sarvabhaya Ṛṇa Roga Śatrubādhā Nivāraṇārthaṁ Śrī Lakṣmīnṛsiṁhasvāmī Prītyarthaṁ Svāti Nakṣatra Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For complete fearlessness, freedom from debt and distress, and spiritual protection through the grace of Shri Lakshmi Narasimha Swamy, I perform this sacred Vratham.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीलक्ष्मीनृसिंहस्वामिने',
      deityTranslitDative: 'Śrī Lakṣmīnṛsiṁhasvāmine',
      deityDisplay: 'Lord Shri Lakshmi Narasimha Swamy',
      dhyanamSanskrit:
        'उग्रं वीरं महाविष्णुं ज्वलन्तं सर्वतोमुखम् । नृसिंहं भीषणं भद्रं मृत्युमृत्युं नमाम्यहम् ॥\nश्रीमत्पयोनिधिनिकेतन चक्रपाणे भोगीन्द्रभोगमणिरञ्जितपुण्यमूर्ते । लक्ष्मीनृसिंह मम देहि करावलम्बम् ॥',
      dhyanamTranslit:
        'Ugraṁ Vīraṁ Mahāviṣṇuṁ Jvalantaṁ Sarvatomukham | Nṛsiṁhaṁ Bhīṣaṇaṁ Bhadraṁ Mṛtyumṛtyuṁ Namāmyaham || Lakṣmīnṛsiṁha Mama Dehi Karāvalambam ||',
      dhyanamAction:
        'Meditate on compassionate Lord Lakshmi Narasimha holding Mother Mahalakshmi tenderly upon His left lap, radiating protective serenity to His devotees.',
      avahanamNote:
        'Invite Lord Lakshmi Narasimha at twilight with Tulasi leaves and heartfelt surrender like young Prahlada.',
      snanamNote:
        'Offer cooling water, milk, and a spoon of Panakam Abhishekam to a metal Narasimha vigraha or Shaligram.',
      vastramNote: 'Offer bright saffron-yellow silk Pitambara and a crimson silk piece for Mother Lakshmi.',
      gandhamPushpamNote:
        'Apply generous cooling sandalwood paste (Chandanam) and red Kumkum to soothe and honor the Lord.',
      archanaMantrasSanskrit:
        'ॐ नारसिंहाय नमः । ॐ महासिंहाय नमः । ॐ दिव्यसिंहाय नमः । ॐ महाबलाय नमः । ॐ उग्रसिंहाय नमः । ॐ प्रह्लादवरदाय नमः । ॐ श्रीलक्ष्मीनृसिंहाय नमः ॥',
      archanaMantrasTranslit:
        'Om Nārasiṁhāya Namaḥ | Om Mahāsiṁhāya Namaḥ | Om Divyasiṁhāya Namaḥ | Om Prahlādavaradāya Namaḥ | Om Śrī Lakṣmīnṛsiṁhāya Namaḥ ||',
      archanaAction:
        'Offer Tulasi leaves and red/white flowers while chanting Narasimha Ashtottara Shatanamavali and Adi Shankara’s Lakshmi Narasimha Karavalamba Stotram.',
      naivedyamOffering: 'Cooling Jaggery Panakam, Vadapappu & Curd Rice',
      aartiSanskrit:
        'जय नरसिंह हरे स्वामी जय नरसिंह हरे । प्रह्लाद हितकारी भक्तन दुःख हरे ॥\nप्रह्लादहृदयाह्लादं भक्ताविद्याविदारणम् । शरदिन्दुरुचिं वन्दे पारिन्द्रवदनं हरिम् ॥',
      aartiTranslit:
        'Jaya Narasiṁha Hare Svāmī Jaya Narasiṁha Hare | Prahlāda-Hṛdayāhlādaṁ Bhaktāvidyā-Vidāraṇam ||',
      prarthanaSanskrit:
        'माता नृसिंहश्च पिता नृसिंहः भ्राता नृसिंहश्च सखा नृसिंहः । विद्या नृसिंहो द्रविणं नृसिंहः स्वामी नृसिंहः सकलं नृसिंहः ॥',
      prarthanaTranslit:
        'Mātā Nṛsiṁhaśca Pitā Nṛsiṁhaḥ Bhrātā Nṛsiṁhaśca Sakhā Nṛsiṁhaḥ | Svāmī Nṛsiṁhaḥ Sakalaṁ Nṛsiṁhaḥ ||',
    }),
    vrathaKathaTitle: 'Young Prahlada’s Unshakeable Faith & The Pillar of Grace (Srimad Bhagavatam)',
    vrathaKathaParagraphs: [
      'Born to the arrogant king Hiranyakashipu, little Prahlada absorbed unshakeable devotion to Lord Narayana even from his mother Kayadhu’s womb while listening to Sage Narada’s teachings. Neither fire, poison, elephants, nor mountain cliffs could shake Prahlada’s serene smile.',
      'When Hiranyakashipu struck a palace pillar in fury demanding, "Is your Hari inside this pillar too?", the stone split open with cosmic thunder at twilight, and Lord Narasimha manifested instantly—fulfilling every condition of Brahma’s boon while proving that God dwells in every atom of creation.',
      'Even the Devas trembled before the Lord’s fierce radiance until five-year-old Prahlada stepped forward fearlessly, bowed at His feet, and sang words of pure love—instantly softening the Lord into the tender, compassionate Lakshmi Narasimha.',
    ],
    udyapanamAndPhalashruti:
      'Offer cooling Panakam generously to guests and neighbors after sunset Aarti. Observing 9 or 16 Swati Nakshatras brings profound peace, resilience, and swift relief from chronic burdens.',
  },
  {
    id: 'surya-ratha-saptami-vratham',
    order: 14,
    deity: 'Surya',
    vrathamName: 'Shri Surya Narayana Ratha Saptami & Ravivara Vratham',
    sanskritName: 'श्रीसूर्यनारायण रथसप्तमी एवं रविवार व्रतम्',
    deityTitle: 'Lord Shri Surya Narayana (Visible Cosmic Eye & Bestower of Vitality)',
    category: 'Surya, Guru & Navagraha',
    sacredDay: 'Magha Shukla Saptami (Ratha Saptami) & Sundays (especially Magha Sundays)',
    auspiciousTiming: 'Dawn sunrise (Arunodaya & Suryodaya Kala)',
    duration: '40–50 minutes',
    recommendedInstrument: 'shehnai',
    artworkKey: 'suryaChariot',
    spiritualSignificance:
      'Lord Surya is Pratyaksha Daivam—the visible divinity nourishing all life on earth. Ratha Saptami marks the Sun turning northward on His seven-horse golden chariot. This Vratham grants radiant health (Arogya), clear eyesight, immunity, and leadership clarity.',
    upavasaNiyama:
      'On Ratha Saptami, take an Arunodaya (pre-dawn) bath placing 7 Arka (Jilledu / Calotropis) leaves with a pinch of turmeric and Akshata on your head and shoulders. Avoid salt or eat one light sattvic meal before sunset on Ravivara Vratham.',
    samagriList: [
      'Copper Kalasha & copper Arghya plate (for Surya Arghyam)',
      '7 Arka (Jilledu) leaves & 7 Chikkudu (Broad bean) leaves (for Ratha Saptami)',
      'Red hibiscus, red lotus, or red rose flowers & Rakta Chandanam (red sandalwood)',
      'Sweet Milk Pongal / Paramannam cooked in new milk with jaggery & wheat/rice',
      'Cow ghee brass lamp, incense, kumkum & camphor',
    ],
    naivedyamPrasadam:
      'Freshly boiled Milk-Jaggery Paramannam (Ksheerannam / Payasam offered on Chikkudu leaves), Wheat Halwa, and red pomegranates.',
    sankalpamSanskrit:
      'मम सकुटुम्बस्य आरोग्य ऐश्वर्य नेत्रबल तेजः अभिवृद्ध्यर्थं श्रीछायासञ्ज्ञासमेत श्रीसूर्यनारायणस्वामी प्रीत्यर्थं रथसप्तमी व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Sakuṭumbasya Ārogya Aiśvarya Netrabala Tejaḥ Abhivṛddhyarthaṁ Śrī Chāyā-Sañjñāsameta Śrī Sūryanārāyaṇasvāmī Prītyarthaṁ Rathasaptamī Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For vibrant health, clarity of vision, vitality, and illumination through the grace of Lord Surya Narayana, I perform this sacred Ratha Saptami & Ravivara Vratha Pooja.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीसूर्यनारायणस्वामिने',
      deityTranslitDative: 'Śrī Sūryanārāyaṇasvāmine',
      deityDisplay: 'Lord Shri Surya Narayana',
      dhyanamSanskrit:
        'ध्येयः सदा सवितृमण्डलमध्यवर्ती नारायणः सरसिजासनसन्निविष्टः । केयूरवान् मकरकुण्डलवान् किरीटी हारी हिरण्मयवपुर्धृतशङ्खचक्रः ॥\nजपाकुसुमसङ्काशं काश्यपेयं महाद्युतिम् । तमोऽरिं सर्वपापघ्नं प्रणतोऽस्मि दिवाकरम् ॥',
      dhyanamTranslit:
        'Dhyeyaḥ Sadā Savitṛmaṇḍala-Madhyavartī Nārāyaṇaḥ Sarasijāsana-Sanniviṣṭaḥ | Japākusuma-Saṅkāśaṁ Kāśyapeyaṁ Mahādyutim | Tamo\'riṁ Sarvapāpaghnaṁ Praṇato\'smi Divākaram ||',
      dhyanamAction:
        'Face the rising golden Sun in the East, breathe deeply, and meditate upon Lord Surya Narayana shining at the center of the solar orb.',
      avahanamNote:
        'Draw a simple Chariot (Ratha) kolam in the sunlit courtyard or altar and offer red flowers in reverence.',
      snanamNote:
        'Offer Surya Arghyam by pouring water gently from a copper vessel while gazing through the shimmering stream toward the rising Sun.',
      vastramNote: 'Offer bright crimson or golden-orange cloth to Lord Surya.',
      gandhamPushpamNote:
        'Offer red sandalwood paste (Rakta Chandanam), Kumkum, and fresh red hibiscus blooms.',
      archanaMantrasSanskrit:
        'ॐ मित्राय नमः । ॐ रवये नमः । ॐ सूर्याय नमः । ॐ भानवे नमः । ॐ खगाय नमः । ॐ पूष्णे नमः । ॐ हिरण्यगर्भाय नमः । ॐ आदित्याय नमः । ॐ सवित्रे नमः । ॐ अर्काय नमः । ॐ भास्कराय नमः ॥',
      archanaMantrasTranslit:
        'Om Mitrāya Namaḥ | Om Ravaye Namaḥ | Om Sūryāya Namaḥ | Om Bhānave Namaḥ | Om Khagāya Namaḥ | Om Pūṣṇe Namaḥ | Om Hiraṇyagarbhāya Namaḥ | Om Ādityāya Namaḥ | Om Savitre Namaḥ | Om Arkāya Namaḥ | Om Bhāskarāya Namaḥ ||',
      archanaAction:
        'Chant the 12 Sacred Names of Surya (Dvadasa Nama) alongside Aditya Hridayam and 12 rounds of Gayatri Mantra.',
      naivedyamOffering: 'Warm Milk-Jaggery Paramannam (Ksheerannam) & wheat-jaggery halwa',
      aartiSanskrit:
        'ॐ जय कश्यप नन्दन प्रभु जय अदिति नन्दन । त्रिभुवन तिमिर निकन्दन भक्त हृदय चन्दन ॥\nसप्तसप्ति वहप्रीत सप्तलोकप्रदीपन । सप्तम्यां हि नमस्तुभ्यं सप्तमीसहिताय च ॥',
      aartiTranslit:
        'Saptasapti Vahaprīta Saptaloka-Pradīpana | Saptamyāṁ Hi Namastubhyaṁ Saptamīsahitāya Ca ||',
      prarthanaSanskrit:
        'यद्यत् कर्म कृतं किञ्चित् सप्तजन्मसु सङ्कितम् । तन्मे रोगं च शोकं च माकरी हन्तु सप्तमी ॥',
      prarthanaTranslit:
        'Yadyat Karma Kṛtaṁ Kiñcit Saptajanmasu Saṅkitam | Tanme Rogaṁ Ca Śokaṁ Ca Mākarī Hantu Saptamī ||',
    }),
    vrathaKathaTitle: 'Sage Agastya’s Gift of Aditya Hridayam & King Yashovarma’s Healing',
    vrathaKathaParagraphs: [
      'In the Bhavishya Purana, noble King Yashovarma was deeply saddened when his son grew weak and afflicted by chronic illness. Following a sage’s counsel, the prince performed Ratha Saptami Vratham with Arunodaya Snanam, copper-vessel Surya Arghyam, and selfless charity—rapidly regaining radiant health and vitality.',
      'In the Yuddha Kanda of the Ramayana, Sage Agastya imparted the immortal Aditya Hridayam hymn to Lord Shri Rama on the battlefield. Reciting Surya’s glories awakened boundless energy, clarity, and triumph.',
      'Honoring Surya on Ratha Saptami and Sundays harmonizes our circadian rhythm, strengthens eyesight and vitality, and fills daily work with luminous clarity.',
    ],
    udyapanamAndPhalashruti:
      'Share warm Paramannam Prasadam with family and donate wheat, jaggery, or copper/red cloth to those in need before sunset.',
  },
  {
    id: 'dattatreya-guruvara-vratham',
    order: 15,
    deity: 'Dattatreya',
    vrathamName: 'Shri Dattatreya Guruvara & Datta Jayanti Vratham',
    sanskritName: 'श्रीदत्तात्रेय गुरुवार एवं दत्तजयन्ती व्रतम्',
    deityTitle: 'Lord Shri Dattatreya (Trimurti Incarnate & Eternal Jagadguru)',
    category: 'Surya, Guru & Navagraha',
    sacredDay: 'Margashirsha Purnima (Datta Jayanti) & Thursdays (Guruvara)',
    auspiciousTiming: 'Morning Guru Hora or Evening Pradosha twilight',
    duration: '45–60 minutes',
    recommendedInstrument: 'tanpura',
    artworkKey: 'brahma',
    spiritualSignificance:
      'Embodying the unified grace of Brahma, Vishnu, and Shiva, Lord Dattatreya is the Adi Guru (Primal Teacher) who discovered 24 teachers in nature itself. Guruvara & Datta Jayanti Vratham grant true spiritual guidance, inner peace, ancestral blessings (Pitru Shanti), and liberation from confusion.',
    upavasaNiyama:
      'Observe a calm, humble Thursday routine, read a chapter of Shri Guru Charitra or Avadhuta Gita, offer food to dogs and cows (symbolizing the four Vedas and Kamadhenu beside Lord Datta), and chant "Digambara Digambara Shripada Vallabha Digambara".',
    samagriList: [
      'Shri Dattatreya (Trimukha) murti or picture',
      'Yellow chrysanthemum, jasmine & fragrant marigold garlands',
      'Sacred Vibhuti, Sandalwood paste, Haldi & Kumkum',
      'Audumbara (Cluster Fig) leaves if available, or fresh Tulasi & Bilva leaves together',
      'Sweet Puran Poli, Besan Laddoo, or Milk Kheer & bananas',
      'Brass cow-ghee lamp, fragrant dhoop & camphor',
    ],
    naivedyamPrasadam:
      'Yellow Besan/Rava Laddoo, Puran Poli, Milk-Saffron Payasam, soaked Chana Dal with jaggery, and bananas.',
    sankalpamSanskrit:
      'मम सद्गुरुकृपा आत्मज्ञान पितृशान्ति सर्वकल्याण सिद्ध्यर्थं श्रीगुरुदेव दत्तात्रेयस्वामी प्रीत्यर्थं गुरुवार व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Sadgurukṛpā Ātmajñāna Pitṛśānti Sarvakalyāṇa Siddhyarthaṁ Śrī Gurudeva Dattātreyasvāmī Prītyarthaṁ Guruvāra Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For the grace of the True Guru, clarity of wisdom, ancestral peace, and family harmony through Lord Dattatreya, I perform this Guruvara Vratha Pooja.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीगुरुदेवदत्तात्रेयाय',
      deityTranslitDative: 'Śrī Gurudeva-Dattātreyāya',
      deityDisplay: 'Lord Shri Gurudeva Dattatreya',
      dhyanamSanskrit:
        'गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः । गुरुः साक्षात् परब्रह्म तस्मै श्रीगुरवे नमः ॥\nदिगम्बरं भस्मसुगन्धलेपनं चक्रं त्रिशूलं डमरुं गदायुधम् । पद्मासनं योगिमुनीन्द्रवन्दितं दत्तेति नामस्मरणेन नित्यम् ॥',
      dhyanamTranslit:
        'Gurur-Brahmā Gurur-Viṣṇuḥ Gurur-Devo Maheśvaraḥ | Guruḥ Sākṣāt Parabrahma Tasmai Śrī Gurave Namaḥ || Digambaraṁ Bhasma-Sugandha-Lepanaṁ Dattaṁ Sadāhaṁ Śaraṇaṁ Prapadye ||',
      dhyanamAction:
        'Meditate on radiant three-faced Lord Dattatreya uniting Creator, Preserver, and Transformer beneath the sacred Audumbara tree.',
      avahanamNote:
        'Offer both Tulasi and Bilva leaves together, honoring the complete unity of Vishnu, Shiva, and Brahma in Lord Datta.',
      snanamNote:
        'Bathe a bronze Dattatreya or Paduka vigraha with Panchamrita and pure water chanting "Om Dram Dattatreyaya Namah".',
      vastramNote: 'Offer clean saffron or golden-yellow cloth to Shri Gurudeva Dattatreya.',
      gandhamPushpamNote:
        'Apply sandalwood paste, Vibhuti, and saffron tilak gently to the Guru Padukas and deity.',
      archanaMantrasSanskrit:
        'ॐ दत्तात्रेयाय नमः । ॐ अत्रिपुत्राय नमः । ॐ अनसूयासूनवे नमः । ॐ अवधूताय नमः । ॐ दिगम्बराय नमः । ॐ श्रीपादवल्लभाय नमः । ॐ श्रीगुरुदेवाय नमः ॥',
      archanaMantrasTranslit:
        'Om Dattātreyāya Namaḥ | Om Atriputrāya Namaḥ | Om Anasūyāsūnave Namaḥ | Om Avadhūtāya Namaḥ | Om Digambarāya Namaḥ | Om Śrī Gurudevāya Namaḥ ||',
      archanaAction:
        'Offer fragrant yellow flowers while chanting Datta Stavam, Datta Bavani, or "Digambara Digambara Shripada Vallabha Digambara" 108 times.',
      naivedyamOffering: 'Yellow Besan Laddoo, Milk Payasam, Chana Dal with jaggery & bananas',
      aartiSanskrit:
        'त्रिगुणात्मक त्रैमूर्ती दत्त हा जाणा । त्रिभुवनी पाहता नाहीं आन दुजाणा ॥\nश्रीगुरुदेव दत्त । जय गुरुदेव दत्त ॥',
      aartiTranslit:
        'Triguṇātmaka Traimūrtī Datta Hā Jāṇā | Śrī Gurudeva Datta | Jaya Gurudeva Datta ||',
      prarthanaSanskrit:
        'स्मर्तव्यो ह्यनिशं दत्तः स्मृतिमात्रेण तुष्यति । दत्तात्रेयं महात्मानं वरदं भक्तवत्सलम् ॥',
      prarthanaTranslit:
        'Smartavyo Hyaniśaṁ Dattaḥ Smṛtimātreṇa Tuṣyati | Dattātreyaṁ Mahātmānaṁ Varadaṁ Bhaktavatsalam ||',
    }),
    vrathaKathaTitle: 'Sati Anasuya’s Pure Devotion & The 24 Teachers of Nature',
    vrathaKathaParagraphs: [
      'When Brahma, Vishnu, and Shiva came in disguise to test the hospitality and purity of Sage Atri’s consort, Mother Anasuya, her spotless maternal compassion transformed the three cosmic Lords into three smiling infants whom she lovingly cradled and fed.',
      'Deeply moved by her selfless love, the Trimurti united into a single radiant incarnation—Lord Dattatreya—gifting Himself ("Datta") as Atri and Anasuya’s son to guide humanity forever.',
      'In the Srimad Bhagavatam, Lord Dattatreya teaches King Yadu how he learned patience from the Earth, detachment from the Wind, clarity from Water, and sweet gathering of wisdom from the Honeybee—showing that an awake mind discovers the Guru everywhere.',
    ],
    udyapanamAndPhalashruti:
      'Perform 7 circumambulations around an Audumbara tree if nearby (or around your home shrine), feed cows, dogs, or guests with kindness, and conclude a 7-day Guru Charitra Saptaha with joyful Annadanam.',
  },
  {
    id: 'santoshi-mata-shukravara-vratham',
    order: 16,
    deity: 'Devi',
    vrathamName: 'Shri Santoshi Mata 16-Shukravara Vratham',
    sanskritName: 'श्रीसन्तोषीमाता षोडश शुक्रवार व्रतम्',
    deityTitle: 'Goddess Maa Santoshi (Mother of Contentment, Peace & Fulfilled Wishes)',
    category: 'Devi & Shakti',
    sacredDay: '16 Consecutive Fridays (Shukravara)',
    auspiciousTiming: 'Clean morning after bath (before noon)',
    duration: '35–45 minutes',
    recommendedInstrument: 'harmonium',
    artworkKey: 'vrathamHero',
    spiritualSignificance:
      'Revered as the compassionate daughter of Lord Ganesha (representing contentment born from wisdom and prosperity), Maa Santoshi’s 16-Friday Vratham heals household discord, lifts anxiety, and fills the home with gentle joy and contentment (Santosha).',
    upavasaNiyama:
      'The signature rule of Santoshi Mata Vratham is strict avoidance of all sour foods (no lemon, tamarind, pickles, sour curd, tomatoes, or vinegar) on Fridays—neither eaten nor served to family members on that day. Offer only sweet Gur (jaggery) and roasted Chana.',
    samagriList: [
      'Maa Santoshi murti or picture + clean red altar cloth',
      'Small brass Kalasha filled with clean water topped with a bowl of Gur (jaggery) & roasted Chana (chickpeas)',
      'Fresh red rose or marigold flowers, Haldi, Kumkum & Akshata',
      'Brass ghee lamp, dhoop incense & pure camphor',
      'Santoshi Mata Vratha Katha booklet (provided below for reading or listening aloud)',
    ],
    naivedyamPrasadam:
      'Natural Jaggery (Gur) & Roasted Chickpeas (Bhuna Chana) placed atop the Kalasha, plus sweet Kheer or banana (strictly no sour ingredients).',
    sankalpamSanskrit:
      'मम सकुटुम्बस्य सन्तोष शान्ति सौभाग्य मनोकामना सिद्ध्यर्थं श्रीसन्तोषीमाता प्रीत्यर्थं षोडश शुक्रवार व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Sakuṭumbasya Santoṣa Śānti Saubhāgya Manokāmanā Siddhyarthaṁ Śrī Santoṣīmātā Prītyarthaṁ Ṣoḍaśa Śukravāra Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For deep contentment, household harmony, and fulfillment of righteous wishes through the grace of Mother Santoshi, I observe this sacred Friday Vratha Pooja.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीसन्तोषीमात्रे',
      deityTranslitDative: 'Śrī Santoṣīmātre',
      deityDisplay: 'Divine Mother Shri Santoshi Mata',
      dhyanamSanskrit:
        'शान्तं पद्मासनस्थं सुमुखकरुणापूर्णमातास्वरूपम् । सन्तोषं सर्वलोके वितरति सततं श्रीगणेशात्मजां ताम् ॥\nॐ श्रीसन्तोषी महामाया गजानन्दमयी प्रिये । सर्वसन्तोषदात्रीं त्वां प्रणमामि सदा शुभे ॥',
      dhyanamTranslit:
        'Om Śrī Santoṣī Mahāmāyā Gajānandamayī Priye | Sarvasantoṣadātrīṁ Tvāṁ Praṇamāmi Sadā Śubhe ||',
      dhyanamAction:
        'Meditate on serene, smiling Maa Santoshi radiating peaceful contentment and tender grace into every corner of your home.',
      avahanamNote:
        'Place the brass Kalasha filled with pure water before the Mother and rest a small steel/brass bowl of jaggery and roasted chana right on top of the Kalasha.',
      snanamNote:
        'Gently sprinkle pure water (Prokshana) with a red rose petal toward Maa Santoshi’s image.',
      vastramNote: 'Offer a clean crimson or pink silk cloth (Chunari) to Mother Santoshi.',
      gandhamPushpamNote:
        'Apply turmeric, bright red Kumkum, and offer fragrant roses or marigolds.',
      archanaMantrasSanskrit:
        'ॐ श्रीसन्तोषीमात्रे नमः । ॐ आनन्ददायिन्यै नमः । ॐ शान्तिप्रदायै नमः । ॐ सुखसौभाग्यदायिन्यै नमः । ॐ गणेशपुत्र्यै नमः ॥',
      archanaMantrasTranslit:
        'Om Śrī Santoṣīmātre Namaḥ | Om Ānandadāyinyai Namaḥ | Om Śāntipradāyai Namaḥ | Om Sukhasaubhāgyadāyinyai Namaḥ | Om Gaṇeśaputryai Namaḥ ||',
      archanaAction:
        'Hold a few pieces of jaggery and roasted chana in your palm while listening to or reading the Santoshi Mata Vratha Katha, chanting "Jai Santoshi Mata" joyfully.',
      naivedyamOffering: 'Natural Jaggery (Gur), Roasted Chickpeas (Chana) & sweet Milk Kheer (no sour items)',
      aartiSanskrit:
        'मैं तो आरती उतारूँ रे सन्तोषी माता की । जय जय सन्तोषी माता जय जय माँ ॥\nबड़ी ममता है बड़ा प्यार माँ की आँखों में । बड़ी करुणा माया दुलार माँ की आँखों में ॥',
      aartiTranslit:
        'Maiṁ To Āratī Utārūṁ Re Santoṣī Mātā Kī | Jaya Jaya Santoṣī Mātā Jaya Jaya Māṁ ||',
      prarthanaSanskrit:
        'सन्तोषं देहि मे मातः शान्तिं कुरु गृहे सदा । सर्वसङ्कटनाशिन्यै सन्तोषीमात्रे नमो नमः ॥',
      prarthanaTranslit:
        'Santoṣaṁ Dehi Me Mātaḥ Śāntiṁ Kuru Gṛhe Sadā | Sarvasaṅkaṭanāśinyai Santoṣīmātre Namo Namaḥ ||',
    }),
    vrathaKathaTitle: 'The Devotion of the Humble Daughter-in-Law (Santoshi Mata Katha)',
    vrathaKathaParagraphs: [
      'Once lived an elderly mother with seven sons. The youngest son, simple and gentle, traveled afar to earn an honest livelihood while his patient wife bore every hardship at home with quiet dignity, gathering firewood in the forest.',
      'One Friday, seeing village women worshipping Maa Santoshi with simple jaggery and roasted chickpeas, she joined them with a full heart, vowed to observe sixteen Fridays strictly avoiding sour food, and prayed with total sincerity rather than bitterness.',
      'Maa Santoshi appeared in her husband’s dream, blessed his honest trade with prosperity, and reunited the family in joy. When envious relatives once slipped sour food into the celebratory Udyapanam feast by mistake, sincere repentance and a pure re-observance immediately restored harmony—teaching that purity of intent and gentle contentment conquer all obstacles.',
    ],
    udyapanamAndPhalashruti:
      'After Aarti each Friday, sprinkle the sacred Kalasha water around the home and pour the remainder at a Tulasi plant; offer the jaggery-chana to a cow or share as Prasadam. On the 16th Friday (Udyapanam), prepare sweet Kheer, Puri, and Chana Curry (strictly no sour items) and joyfully feed 8 children (especially boys/girls) with fruit and blessings.',
  },
  {
    id: 'navagraha-shanti-shani-trayodashi-vratham',
    order: 17,
    deity: 'Navagraha',
    vrathamName: 'Shri Navagraha Shanti & Shani Trayodashi Vratham',
    sanskritName: 'श्रीनवग्रह शान्ति एवं शनि त्रयोदशी व्रतम्',
    deityTitle: 'The Nine Sacred Cosmic Planets (Surya, Chandra, Mangala, Budha, Guru, Shukra, Shani, Rahu, Ketu)',
    category: 'Surya, Guru & Navagraha',
    sacredDay: 'Shani Trayodashi, Saturdays, Sundays, Graha Transitions & Auspicious Home Shanti',
    auspiciousTiming: 'Morning Sunrise or Pradosha Twilight',
    duration: '50–65 minutes',
    recommendedInstrument: 'om',
    artworkKey: 'suryaChariot',
    spiritualSignificance:
      'Composed by Maharishi Veda Vyasa, the Navagraha Shanti Vratham harmonizes the nine celestial influences governing karmic cycles, health, career, and peace of mind—invoking Lord Surya at the center and the eight surrounding Grahas with gratitude rather than fear.',
    upavasaNiyama:
      'Light a pure sesame oil lamp (Til Tel Deepam) on Saturdays/Shani Trayodashi, practice patience and truthfulness, help elders or physically challenged individuals, and offer Navadhanya (nine sacred grains).',
    samagriList: [
      'Navagraha Yantra / sacred diagram drawn with rice or Navadhanya on clean white cloth',
      'Navadhanya (9 sacred grains: Wheat, Rice, Toor Dal, Green Moong, Chana Dal, White Beans, Black Sesame, Black Urad, Horse Gram)',
      'Assorted colorful flowers (red, white, yellow, blue) & Akshata',
      'Sesame oil brass lamp (for Shani Shanti) & cow-ghee lamp (for Surya/Guru)',
      'Sandalwood paste, turmeric, kumkum, incense, coconut & camphor',
      'Naivedyam: Sesame-Jaggery Rice (Nuvvula Annam / Ellu Sadam) & Sweet Pongal',
    ],
    naivedyamPrasadam:
      'Black Sesame & Jaggery Rice (Ellu Sadam / Nuvvula Pulihora), Sweet Pongal, and nine seasonal fruits or dry fruits.',
    sankalpamSanskrit:
      'मम जन्मराशि लग्नवशात् सकल ग्रहदोष शान्त्यर्थं अनुकूल ग्रहबल आयुरारोग्य अभिवृद्ध्यर्थं श्रीआदित्यादि नवग्रह देवता प्रीत्यर्थं नवग्रह शान्ति व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Janmarāśi Lagnavasāt Sakala Grahadoṣa Śāntyarthaṁ Anukūla Grahabala Āyurārogya Abhivṛddhyarthaṁ Śrī Ādityādi Navagraha Devatā Prītyarthaṁ Navagraha Śānti Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For harmonizing all planetary influences according to my birth chart, pacifying difficulties, and inviting health, clarity, and grace from Surya and all Nine Grahas, I perform Navagraha Shanti Vratha Pooja.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीआदित्यादि नवग्रहदेवताभ्यः',
      deityTranslitDative: 'Śrī Ādityādi Navagraha-Devatābhyaḥ',
      deityDisplay: 'Lord Surya and the Nine Sacred Navagrahas',
      dhyanamSanskrit:
        'आदित्याय च सोमाय मङ्गलाय बुधाय च । गुरुशुक्रशनिभ्यश्च राहवे केतवे नमः ॥\nनमः सूर्याय सोमाय मङ्गलाय बुधाय च । गुरुशुक्रशनिभ्यश्च राहवे केतवे नमः ॥',
      dhyanamTranslit:
        'Ādityāya Ca Somāya Maṅgalāya Budhāya Ca | Guru-Śukra-Śanibhyaśca Rāhave Ketave Namaḥ ||',
      dhyanamAction:
        'Visualize Lord Surya radiant at the center of the nine-square Mandala, surrounded harmoniously by Chandra, Mangala, Budha, Brihaspati, Shukra, Shani, Rahu, and Ketu.',
      avahanamNote:
        'Place tiny neat mounds of the nine Navadhanya grains on a clean cloth or copper plate and invoke each planet respectfully.',
      snanamNote:
        'Sprinkle pure water (Prokshana) gently over the Navagraha Yantra or Navadhanya plate with a flower petal.',
      vastramNote:
        'Offer colorful cotton Vastram threads (red, white, yellow, blue) representing the harmonies of the nine planets.',
      gandhamPushpamNote:
        'Offer sandalwood paste, turmeric, kumkum, and mixed flowers across all nine stations of the Mandala.',
      archanaMantrasSanskrit:
        'ॐ सूर्याय नमः । ॐ चन्द्राय नमः । ॐ अङ्गारकाय नमः । ॐ बुधाय नमः । ॐ बृहस्पतये नमः । ॐ शुक्राय नमः । ॐ शनैश्चराय नमः । ॐ राहवे नमः । ॐ केतवे नमः ॥',
      archanaMantrasTranslit:
        'Om Sūryāya Namaḥ | Om Candrāya Namaḥ | Om Aṅgārakāya Namaḥ | Om Budhāya Namaḥ | Om Bṛhaspataye Namaḥ | Om Śukrāya Namaḥ | Om Śanaiścarāya Namaḥ | Om Rāhave Namaḥ | Om Ketave Namaḥ ||',
      archanaAction:
        'Chant Maharishi Vyasa’s complete Navagraha Stotram (one verse for each of the 9 planets) while offering Akshata and flowers to each corresponding grain mound.',
      naivedyamOffering: 'Sesame-Jaggery Rice (Ellu Sadam), Sweet Pongal & fruits',
      aartiSanskrit:
        'नीलाञ्जनसमाभासं रविपुत्रं यमाग्रजम् । छायामार्तण्डसम्भूतं तं नमामि शनैश्चरम् ॥\nइति व्यासमुखोद्गीतं यः पठेत् सुसमाहितः । दिवा वा यदि वा रात्रौ विघ्नशान्तिर्भविष्यति ॥',
      aartiTranslit:
        'Nīlāñjana-Samābhāsaṁ Raviputraṁ Yamāgrajam | Chāyā-Mārtaṇḍa-Sambhūtaṁ Taṁ Namāmi Śanaiścaram ||',
      prarthanaSanskrit:
        'ब्रह्मा मुरारिस्त्रिपुरान्तकारी भानुः शशी भूमिसुतो बुधश्च । गुरुश्च शुक्रः शनिराहुकेतवः सर्वे ग्रहाः शान्तिकरा भवन्तु ॥',
      prarthanaTranslit:
        'Brahmā Murāris-Tripurāntakārī Bhānuḥ Śaśī Bhūmisuto Budhaśca | Guruśca Śukraḥ Śani-Rāhu-Ketavaḥ Sarve Grahāḥ Śāntikarā Bhavantu ||',
    }),
    vrathaKathaTitle: 'King Nala, Sage Pippalada & The Compassionate Wisdom of Shani Deva',
    vrathaKathaParagraphs: [
      'In the Mahabharata and Skanda Purana, Lord Shani (Saturn) is revered not as a punisher, but as the impartial cosmic magistrate of Dharma and Karma who refines gold in fire. When virtuous King Nala passed through his seven-and-a-half-year Sade Sati cycle with patience, honesty, and steadfast devotion, he emerged far wiser and stronger, and Shani Deva Himself blessed him.',
      'Similarly, Sage Pippalada’s devotion taught that humility, helping the elderly and underprivileged, lighting a sesame oil lamp on Shani Trayodashi, and chanting Vyasa’s Navagraha Stotram transform planetary trials into stepping stones of wisdom.',
      'Remembering that Brahma, Vishnu, and Shiva govern all nine celestial bodies keeps the devotee grounded in fearless faith.',
    ],
    udyapanamAndPhalashruti:
      'Perform 9 gentle clockwise circumambulations (Pradakshina) around the Navagraha shrine or in place, donate the Navadhanya grains or sesame-jaggery food respectfully to temple priests or needy families, and feed crows or birds with sesame rice.',
  },
  {
    id: 'annapurna-kedara-gauri-kartika-vratham',
    order: 18,
    deity: 'Annapurna',
    vrathamName: 'Shri Annapurna Devi, Kedara Gauri & Kartika Deepam Vratham',
    sanskritName: 'श्रीअन्नपूर्णा एवं केदारगौरी कार्तिक दीप व्रतम्',
    deityTitle: 'Goddess Maa Annapurna / Gauri & Lord Kedareswara (Nourisher of All Beings)',
    category: 'Devi & Shakti',
    sacredDay: 'Kartika Masam (Mondays & Kartika Purnima), Deepavali Amavasya & Margashirsha Purnima',
    auspiciousTiming: 'Evening Sandhya Deeparadhana (sunset lamp-lighting hour)',
    duration: '45–60 minutes',
    recommendedInstrument: 'bells',
    artworkKey: 'vrathamHero',
    spiritualSignificance:
      'Goddess Annapurna of Kashi is Mother Parvati as the eternal provider of both physical nourishment (Anna) and spiritual realization (Jnana-Vairagya). Combined with Kedara Gauri & Kartika Deeparadhana, this Vratham ensures that no one in the household ever lacks nourishment, warmth, or spiritual light.',
    upavasaNiyama:
      'Keep the kitchen clean and sacred as a temple of Annapurna, never waste food, light earthen cow-ghee lamps at dusk (365-wick lamp on Kartika Purnima), and feed at least one hungry person or animal with love.',
    samagriList: [
      'Maa Annapurna Devi / Gauri-Shankara murti or picture',
      'Clean brass bowl filled with raw rice (symbolizing unending Annapurna abundance)',
      'Earthen clay diyas with cow ghee (and 365-wick cotton bunch on Kartika Purnima)',
      'Fresh turmeric, Kumkum, sandalwood, jasmine & lotus/marigold flowers',
      '21-knot sacred yellow Kedara Nomu thread (for Kedara Gauri Vratham)',
      'Sweet Milk Payasam (Kheer), Cooked Rice with Ghee & Dal, coconut, betel leaves & camphor',
    ],
    naivedyamPrasadam:
      'Warm Saffron Milk Payasam (Kheer), Freshly Cooked White Rice with Cow Ghee and Dal, Sweet Appalu / Athirasam, and seasonal fruits.',
    sankalpamSanskrit:
      'मम गृहे अक्षयान्न समृद्ध्यर्थं ज्ञानवैराग्य सिद्ध्यर्थं श्रीविश्वेश्वरसमेत श्रीअन्नपूर्णेश्वरी प्रीत्यर्थं अन्नपूर्णा कार्तिक दीप व्रतपूजां करिष्ये ॥',
    sankalpamTransliteration:
      'Mama Gṛhe Akṣayānna Samṛddhyarthaṁ Jñāna-Vairāgya Siddhyarthaṁ Śrī Viśveśvarasameta Śrī Annapūrṇeśvarī Prītyarthaṁ Annapūrṇā Kārtika Dīpa Vrata-Pūjāṁ Kariṣye ||',
    sankalpamMeaning:
      'For inexhaustible nourishment, gratitude, wisdom, and harmony in my home through the grace of Lord Vishweshwara and Mother Annapurna, I perform this sacred Vratha Pooja.',
    shodashopacharaSteps: buildShodashopacharaSteps({
      deitySanskritDative: 'श्रीअन्नपूर्णेश्वर्यै',
      deityTranslitDative: 'Śrī Annapūrṇeśvaryai',
      deityDisplay: 'Divine Mother Shri Annapurna Devi',
      dhyanamSanskrit:
        'नित्यानन्दकरी वराभयकरी सौन्दर्यरत्नाकरी । निर्धूताखिलघोरपावनकरी प्रत्यक्षमाहेश्वरी ॥\nप्रालेयाचलवंशपावनकरी काशीपुराधीश्वरी । भिक्षां देहि कृपावलम्बनकरी मातान्नपूर्णेश्वरी ॥',
      dhyanamTranslit:
        'Nityānandakarī Varābhayakarī Saundaryaratnākarī | Prāleyācalavaṁśa-Pāvanakarī Kāśīpurādhīśvarī | Bhikṣāṁ Dehi Kṛpāvalambanakarī Mātānnapūrṇeśvarī ||',
      dhyanamAction:
        'Meditate on compassionate Mother Annapurna of Kashi holding the golden jeweled vessel of nectar-food and serving ladle, smiling serenely as Lord Shiva Himself receives alms from Her hand.',
      avahanamNote:
        'Seat Maa Annapurna beside a clean brass bowl overflowing with raw rice and invite Her auspicious presence into both your shrine and kitchen.',
      snanamNote:
        'Bathe a bronze Annapurna vigraha with pure water and rosewater (or gently sprinkle pure water with a flower).',
      vastramNote: 'Offer auspicious red, emerald-green, or saffron silk cloth to Mother Annapurna.',
      gandhamPushpamNote:
        'Offer fragrant Haldi, red Kumkum, sandalwood paste, and white jasmine blossoms.',
      archanaMantrasSanskrit:
        'ॐ अन्नपूर्णायै नमः । ॐ शिवायै नमः । ॐ देव्यै नमः । ॐ भीमायै नमः । ॐ पुष्ट्यै नमः । ॐ काशीपुराधीश्वर्यै नमः । ॐ ज्ञानवैराग्यदायिन्यै नमः ॥',
      archanaMantrasTranslit:
        'Om Annapūrṇāyai Namaḥ | Om Śivāyai Namaḥ | Om Devyai Namaḥ | Om Puṣṭyai Namaḥ | Om Kāśīpurādhīśvaryai Namaḥ | Om Jñāna-Vairāgyadāyinyai Namaḥ ||',
      archanaAction:
        'Recite Adi Shankaracharya’s complete Annapurna Stotram ("Nityanandakari Varabhayakari...") while offering Akshata and flowers.',
      naivedyamOffering: 'Warm Saffron Payasam (Kheer), Rice with Cow Ghee, Dal & Sweet Appalu',
      aartiSanskrit:
        'अन्नपूर्णे सदापूर्णे शङ्करप्राणवल्लभे । ज्ञानवैराग्यसिद्ध्यर्थं भिक्षां देहि च पार्वति ॥\nमाता च पार्वती देवी पिता देवो महेश्वरः । बान्धवाः शिवभक्ताश्च स्वदेशो भुवनत्रयम् ॥',
      aartiTranslit:
        'Annapūrṇe Sadāpūrṇe Śaṅkaraprāṇavallabhe | Jñāna-Vairāgyasiddhyarthaṁ Bhikṣāṁ Dehi Ca Pārvati || Mātā Ca Pārvatī Devī Pitā Devo Maheśvaraḥ ||',
      prarthanaSanskrit:
        'अन्नं ब्रह्मेति व्यजानात् । सर्वदा सर्वकार्येषु नास्ति तेषाममङ्गलम् । येषां हृदिस्थो भगवान् मङ्गलायतनं हरिः ॥',
      prarthanaTranslit:
        'Annaṁ Brahmeti Vyajānāt | Annapūrṇe Sadāpūrṇe Śaṅkaraprāṇavallabhe ||',
    }),
    vrathaKathaTitle: 'When Lord Shiva Asked Mother Annapurna for Bhiksha in Kashi',
    vrathaKathaParagraphs: [
      'Once during a playful philosophical dialogue on Mount Kailasa, Lord Shiva remarked that the material world—including food—is transient Maya. Smiling gently, Goddess Parvati withdrew Her nourishing energy for a moment so creation could realize that without Shakti, even sustenance and vitality vanish.',
      'Compassionately manifesting as Mother Annapurna in sacred Kashi, she opened a luminous kitchen feeding every hungry creature. Lord Shiva Himself walked to Her doorway with a begging bowl, acknowledging with joy that Spirit (Purusha) and Nourishing Nature (Prakriti) are inseparable.',
      'In His famous Annapurna Stotram, Adi Shankaracharya prays to Mother Annapurna not merely for material food, but for "Jnana-Vairagya Bhiksha"—the alms of illuminating wisdom and inner serenity.',
    ],
    udyapanamAndPhalashruti:
      'Light earthen ghee lamps at your doorstep and Tulasi courtyard at dusk, mix the blessed raw rice from the altar bowl back into your household rice container, and perform Annadanam (offering a warm meal to someone in need) as the highest culmination of this Vratham.',
  },
];

export const VRATHAM_CATEGORIES: Array<'All' | VrathamCategory> = [
  'All',
  'Trimurti & Avataras',
  'Devi & Shakti',
  'Ganesha, Murugan & Guardians',
  'Surya, Guru & Navagraha',
];
