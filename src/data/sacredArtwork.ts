import gitaKrishnaArjunaImg from '../assets/images/gita_krishna_arjuna_1796179955723.jpg';
import gitaVishwaroopamImg from '../assets/images/gita_vishwaroopam_1796179956837.jpg';
import deityRamaDarbarImg from '../assets/images/deity_rama_darbar_1796179956798.jpg';
import deityGaneshaLotusImg from '../assets/images/deity_ganesha_lotus_1796179957992.jpg';
import deityDeviLakshmiImg from '../assets/images/deity_devi_lakshmi_1796179960536.jpg';
import deityHanumanBhaktiImg from '../assets/images/deity_hanuman_bhakti_1796179964879.jpg';
import shivaStatueImg from '../assets/images/shiva_statue_header_1796120375045.jpg';
import venkateswaraStatueImg from '../assets/images/venkateswara_statue_header_1796120373956.jpg';
import brahmaStatueImg from '../assets/images/brahma_statue_header_1796120376122.jpg';
import scripturesFourVedasImg from '../assets/images/scriptures_four_vedas_1796183268678.jpg';
import scripturesUpanishadsImg from '../assets/images/scriptures_upanishads_gurukul_1796183273247.jpg';
import scripturesPuranasImg from '../assets/images/scriptures_puranas_vyasa_1796183276417.jpg';
import scripturesShastrasImg from '../assets/images/scriptures_shastras_saraswati_1796183277884.jpg';
import vedaYajnaAgniImg from '../assets/images/veda_yajna_agni_1796185556080.jpg';
import upanishadDhyanaOmImg from '../assets/images/upanishad_dhyana_om_1796185556895.jpg';
import puranaVishnuSheshaImg from '../assets/images/purana_dashavatara_vishnu_1796185558250.jpg';
import puranaSuryaChariotImg from '../assets/images/purana_surya_navagraha_1796185559571.jpg';
import shastraAyurvedaImg from '../assets/images/shastra_ayurveda_dhanvantari_1796185559291.jpg';
import shastraVastuNatyaImg from '../assets/images/shastra_temple_vastu_natya_1796185560195.jpg';
import puranaMatsyaDelugeImg from '../assets/images/purana_matsya_deluge_1796186788402.jpg';
import puranaVarahaEarthImg from '../assets/images/purana_varaha_earth_1796186788405.jpg';
import puranaKurmaSamudraImg from '../assets/images/purana_kurma_samudra_1796186787609.jpg';
import puranaVamanaTrivikramaImg from '../assets/images/purana_vamana_trivikrama_1796186789023.jpg';
import puranaGarudaNarayanaImg from '../assets/images/purana_garuda_narayana_1796186792441.jpg';
import shastraChanakyaScrollsImg from '../assets/images/shastra_chanakya_scrolls_1796186793996.jpg';
import vrathamKalashaHeroImg from '../assets/images/vratham_kalasha_puja_hero_1796208784056.jpg';
import vrathamSatyanarayanaImg from '../assets/images/vratham_satyanarayana_altar_1796208787492.jpg';
import vrathamVaralakshmiImg from '../assets/images/vratham_varalakshmi_kalasha_1796208790745.jpg';
import vrathamSubrahmanyaAyyappaImg from '../assets/images/vratham_subrahmanya_ayyappa_shrine_1796208788924.jpg';
import epicRamayanaSetuImg from '../assets/images/epic_ramayana_setu_darbar_1796212901997.jpg';
import epicMahabharataKurukshetraImg from '../assets/images/epic_mahabharata_kurukshetra_scroll_1796212903723.jpg';
import epicDeviMahatmyamImg from '../assets/images/epic_devi_mahatmyam_shakti_1796212904051.jpg';
import epicBhagavatamKrishnaImg from '../assets/images/epic_bhagavatam_krishna_vrindavan_1796212908153.jpg';
import mukotiAdityasImg from '../assets/images/mukoti_adityas_surya_1797085633080.jpg';
import mukotiRudrasImg from '../assets/images/mukoti_ekadasha_rudras_1797085633558.jpg';
import mukotiVasusImg from '../assets/images/mukoti_ashta_vasus_1797085633316.jpg';
import mukotiAshwiniImg from '../assets/images/mukoti_ashwini_kumaras_1797085635969.jpg';
import mukotiCosmicVamshamImg from '../assets/images/mukoti_cosmic_vamsham_1797085635535.jpg';
import type { Deity } from '../types';

export type SacredArtworkKey =
  | 'kurukshetra'
  | 'vishwaroopam'
  | 'rama'
  | 'ganesha'
  | 'devi'
  | 'hanuman'
  | 'shiva'
  | 'venkateswara'
  | 'brahma'
  | 'fourVedas'
  | 'upanishads'
  | 'puranas'
  | 'shastras'
  | 'vedaYajna'
  | 'upanishadDhyana'
  | 'vishnuShesha'
  | 'suryaChariot'
  | 'ayurvedaDhanvantari'
  | 'vastuNatya'
  | 'matsyaDeluge'
  | 'varahaEarth'
  | 'kurmaSamudra'
  | 'vamanaTrivikrama'
  | 'garudaNarayana'
  | 'chanakyaScrolls'
  | 'vrathamHero'
  | 'vrathamSatyanarayana'
  | 'vrathamVaralakshmi'
  | 'vrathamSubrahmanyaAyyappa'
  | 'epicRamayana'
  | 'epicMahabharata'
  | 'epicDeviMahatmyam'
  | 'epicBhagavatam'
  | 'mukotiAdityas'
  | 'mukotiRudras'
  | 'mukotiVasus'
  | 'mukotiAshwini'
  | 'mukotiCosmicVamsham';

export interface SacredArtworkSpec {
  key: SacredArtworkKey;
  src: string;
  title: string;
  caption: string;
  alt: string;
  objectPosition?: string;
}

export const SACRED_ARTWORKS: Record<SacredArtworkKey, SacredArtworkSpec> = {
  kurukshetra: {
    key: 'kurukshetra',
    src: gitaKrishnaArjunaImg,
    title: 'Gita Upadesha at Kurukshetra',
    caption: 'Lord Shri Krishna imparts the eternal wisdom of the Bhagavad Gita to Arjuna upon the golden chariot at sunrise.',
    alt: 'Classical Indian painting of Lord Krishna teaching the Bhagavad Gita to Arjuna on a golden chariot drawn by white horses',
    objectPosition: 'object-center',
  },
  vishwaroopam: {
    key: 'vishwaroopam',
    src: gitaVishwaroopamImg,
    title: 'Vishwaroopa Darshana',
    caption: 'Cosmic manifestation of Lord Krishna radiant with the brilliance of a thousand rising suns.',
    alt: 'Classical Indian devotional painting of Lord Krishna Vishwaroopa cosmic form with golden halo and celestial radiance',
    objectPosition: 'object-center',
  },
  rama: {
    key: 'rama',
    src: deityRamaDarbarImg,
    title: 'Shri Rama Pattabhisheka Darbar',
    caption: 'Maryada Purushottama Shri Rama with Mother Sita, Lakshmana, and devoted Hanuman in temple sanctum.',
    alt: 'Traditional South Indian temple painting of Shri Rama with bow Kodanda, Sita, Lakshmana, and Hanuman',
    objectPosition: 'object-top',
  },
  ganesha: {
    key: 'ganesha',
    src: deityGaneshaLotusImg,
    title: 'Shri Siddhi Vinayaka',
    caption: 'Lord Ganesha seated upon a blooming pink lotus surrounded by auspicious temple lamps and marigold garlands.',
    alt: 'Traditional Mysore style painting of Lord Ganesha seated on a pink lotus with brass temple oil lamps',
    objectPosition: 'object-top',
  },
  devi: {
    key: 'devi',
    src: deityDeviLakshmiImg,
    title: 'Maa Mahalakshmi & Adi Shakti',
    caption: 'Divine Mother seated upon sacred temple lotuses radiating grace, abundance, and auspicious protection.',
    alt: 'Traditional classical Indian devotional painting of Goddess Mahalakshmi and Shakti Devi on blooming temple lotuses',
    objectPosition: 'object-top',
  },
  hanuman: {
    key: 'hanuman',
    src: deityHanumanBhaktiImg,
    title: 'Shri Sankat Mochan Hanuman',
    caption: 'Lord Anjaneya bearing the radiant Sanjeevani mountain and golden mace in fearless devotion.',
    alt: 'Traditional Indian devotional painting of Lord Hanuman carrying the glowing Sanjeevani mountain at sunrise',
    objectPosition: 'object-top',
  },
  shiva: {
    key: 'shiva',
    src: shivaStatueImg,
    title: 'Lord Mahadeva Shiva',
    caption: 'Adiyogi Shri Shiva in serene contemplation with crescent moon, sacred rudraksha, and trishula.',
    alt: 'Sacred temple darshan image of Lord Shiva in tranquil meditation',
    objectPosition: 'object-top',
  },
  venkateswara: {
    key: 'venkateswara',
    src: venkateswaraStatueImg,
    title: 'Lord Shri Venkateswara',
    caption: 'Tirumala Govinda adorned in golden temple regalia bestowing grace and peace upon devotees.',
    alt: 'Sacred temple darshan statue of Lord Venkateswara adorned in golden garlands',
    objectPosition: 'object-top',
  },
  brahma: {
    key: 'brahma',
    src: brahmaStatueImg,
    title: 'Vedic Creator Lord Brahma',
    caption: 'Chaturmukha Brahma holding the four sacred Vedas and lotus of eternal cosmic wisdom.',
    alt: 'Sacred temple sculpture of Lord Brahma holding the Vedas upon a lotus',
    objectPosition: 'object-top',
  },
  fourVedas: {
    key: 'fourVedas',
    src: scripturesFourVedasImg,
    title: 'Chaturveda Palm-Leaf Sanctuary',
    caption: 'Illuminated Sanskrit manuscripts of the Rigveda, Yajurveda, Samaveda, and Atharvaveda resting beside a morning temple lamp and copper kalasha.',
    alt: 'Classical editorial painting of ancient Sanskrit palm-leaf manuscripts of the Four Vedas on a carved lectern with a glowing brass diya and lotus petals',
    objectPosition: 'object-center',
  },
  upanishads: {
    key: 'upanishads',
    src: scripturesUpanishadsImg,
    title: 'Upanishadic Gurukul Lineage',
    caption: 'Sitting near the enlightened master beneath a Himalayan banyan tree at dawn to receive the secret knowledge of Brahman and Atman.',
    alt: 'Classical Indian painting of a Vedic sage beneath a banyan tree teaching Upanishadic wisdom to disciples beside a Himalayan river at sunrise',
    objectPosition: 'object-center',
  },
  puranas: {
    key: 'puranas',
    src: scripturesPuranasImg,
    title: 'Maharshi Vyasa & Shri Ganesha Inscribing the Puranas',
    caption: 'In the tranquil Badarikashrama sanctuary, Maharshi Veda Vyasa recites the eighteen Mahapuranas as Lord Ganesha inscribes them onto palm leaves.',
    alt: 'Classical Indian devotional painting of Sage Veda Vyasa dictating the Puranas while Lord Ganesha writes on palm leaves in a Himalayan temple cave',
    objectPosition: 'object-center',
  },
  shastras: {
    key: 'shastras',
    src: scripturesShastrasImg,
    title: 'Maa Saraswati & The Sacred Shastras',
    caption: 'Goddess Saraswati playing the sacred Veena beside palm-leaf treatises of philosophy, astronomy, music, medicine, and temple architecture.',
    alt: 'Classical South Indian painting of Goddess Saraswati playing the Veena on a white lotus surrounded by palm-leaf Shastras and an astronomical armillary sphere',
    objectPosition: 'object-center',
  },
  vedaYajna: {
    key: 'vedaYajna',
    src: vedaYajnaAgniImg,
    title: 'Sacred Vedic Agni Yajna',
    caption: 'Vedic priests offering oblations into the geometric brick fire altar at sunrise while chanting hymns of the Rigveda and Yajurveda.',
    alt: 'Classical Indian painting of Vedic priests performing a sacred Agni Yajna around a geometric brick fire altar in a sunlit temple courtyard',
    objectPosition: 'object-center',
  },
  upanishadDhyana: {
    key: 'upanishadDhyana',
    src: upanishadDhyanaOmImg,
    title: 'Himalayan Dhyana & Self-Realization',
    caption: 'A serene Vedic sage immersed in still Padmasana meditation beside a tranquil Himalayan alpine lake at dawn.',
    alt: 'Classical Indian painting of a Himalayan sage meditating in lotus posture beside a peaceful alpine lake at sunrise',
    objectPosition: 'object-center',
  },
  vishnuShesha: {
    key: 'vishnuShesha',
    src: puranaVishnuSheshaImg,
    title: 'Anantashayana Lord Maha Vishnu',
    caption: 'Lord Maha Vishnu reclining upon celestial Adishesha across the Cosmic Ocean of Milk with Goddess Lakshmi and Lord Brahma upon the golden lotus.',
    alt: 'Traditional South Indian temple painting of Lord Maha Vishnu reclining on Adishesha on the cosmic ocean with Goddess Lakshmi and Brahma on a golden lotus',
    objectPosition: 'object-center',
  },
  suryaChariot: {
    key: 'suryaChariot',
    src: puranaSuryaChariotImg,
    title: 'Lord Surya & Vedic Jyotisha Cosmos',
    caption: 'Radiant Lord Surya ascending across the crimson dawn sky upon His golden chariot amid sacred celestial constellations.',
    alt: 'Classical Indian painting of Lord Surya Deva riding a golden chariot drawn by white horses across a crimson dawn sky with constellations',
    objectPosition: 'object-center',
  },
  ayurvedaDhanvantari: {
    key: 'ayurvedaDhanvantari',
    src: shastraAyurvedaImg,
    title: 'Lord Dhanvantari & Ayurveda Shastra',
    caption: 'Divine patron of Ayurveda holding the golden Amrita Kalasha and sacred herbs beside Charaka manuscripts and healing botanicals.',
    alt: 'Classical Indian painting of Lord Dhanvantari holding a golden Amrita pot and medicinal herbs in a sunlit botanical pavilion with Ayurvedic scrolls',
    objectPosition: 'object-center',
  },
  vastuNatya: {
    key: 'vastuNatya',
    src: shastraVastuNatyaImg,
    title: 'Vastu Mandapa & Natya Shastra',
    caption: 'Sunlight streaming across sacred Vastu geometric temple stone carvings as a classical dancer performs a devotional Natya Shastra mudra.',
    alt: 'Classical painting of an ancient carved South Indian granite temple mandapa with brass bells, oil lamps, and a classical dancer performing a Natya mudra',
    objectPosition: 'object-center',
  },
  matsyaDeluge: {
    key: 'matsyaDeluge',
    src: puranaMatsyaDelugeImg,
    title: 'Lord Matsya Rescuing Manu & the Four Vedas',
    caption: 'Lord Vishnu in His radiant Matsya Avatar guides King Manu, the Saptarishis, and the glowing Vedas safely across the Great Deluge.',
    alt: 'Classical Mysore painting of Lord Matsya Avatar guiding King Manu and the glowing Vedas in an ornate boat across ocean waves at sunrise',
    objectPosition: 'object-center',
  },
  varahaEarth: {
    key: 'varahaEarth',
    src: puranaVarahaEarthImg,
    title: 'Lord Varaha Uplifting Mother Earth Bhudevi',
    caption: 'Majestic Lord Varaha rises from the primordial ocean cradling Mother Earth Bhudevi in lotus radiance and protective grace.',
    alt: 'Traditional Indian museum devotional painting of Lord Varaha lifting Mother Earth Bhudevi upon His tusks amid blooming lotuses',
    objectPosition: 'object-center',
  },
  kurmaSamudra: {
    key: 'kurmaSamudra',
    src: puranaKurmaSamudraImg,
    title: 'Lord Kurma & Samudra Manthan',
    caption: 'The Cosmic Tortoise Avatar upholds Mount Mandara while Devas and Asuras churn the luminous Ocean of Milk for divine Amrita.',
    alt: 'Classical Indian temple mural painting of Lord Kurma supporting Mount Mandara during the Churning of the Cosmic Ocean of Milk',
    objectPosition: 'object-center',
  },
  vamanaTrivikrama: {
    key: 'vamanaTrivikrama',
    src: puranaVamanaTrivikramaImg,
    title: 'Lord Trivikrama Vamana & King Mahabali',
    caption: 'Lord Vamana expands into cosmic Trivikrama measuring the three worlds as humble King Mahabali bows in devotion.',
    alt: 'Classical Indian painting of Lord Trivikrama Vamana raising His foot toward the starlit sky while King Mahabali bows in a golden temple courtyard',
    objectPosition: 'object-center',
  },
  garudaNarayana: {
    key: 'garudaNarayana',
    src: puranaGarudaNarayanaImg,
    title: 'Pakshiraja Garuda & Lord Narayana',
    caption: 'Golden-winged Garuda soars above sunlit Himalayan clouds carrying serene four-armed Lord Maha Vishnu.',
    alt: 'Classical devotional painting of golden-winged Garuda soaring over Himalayan clouds carrying Lord Maha Vishnu',
    objectPosition: 'object-center',
  },
  chanakyaScrolls: {
    key: 'chanakyaScrolls',
    src: shastraChanakyaScrollsImg,
    title: 'Acharya Chanakya & Takshashila Shastra Hall',
    caption: 'Acharya Kautilya composing statecraft and jurisprudence scrolls beside brass scales of justice and ancient library manuscripts.',
    alt: 'Classical editorial painting of Acharya Chanakya writing on palm-leaf manuscripts beside brass scales and scrolls in Takshashila hall',
    objectPosition: 'object-center',
  },
  vrathamHero: {
    key: 'vrathamHero',
    src: vrathamKalashaHeroImg,
    title: 'Sacred Shodashopachara Kalasha & Vratham Altar',
    caption: 'Traditional brass Purnakumbha Kalasha crowned with coconut, mango leaves, glowing pancha-arati lamps, fresh jasmine, and lotus blossoms prepared for auspicious Vratham worship.',
    alt: 'Classical museum devotional painting of a sacred brass Kalasha puja altar with coconut, mango leaves, lit brass oil lamps, turmeric, kumkum, and flower garlands',
    objectPosition: 'object-center',
  },
  vrathamSatyanarayana: {
    key: 'vrathamSatyanarayana',
    src: vrathamSatyanarayanaImg,
    title: 'Shri Satyanarayana Swamy Purnima Vratham',
    caption: 'Sacred Purnima mandapa adorned with banana stalks, mango toranam, brass Kalasha, Shankha, and warm golden Sooji Halwa prasadam before Lord Maha Vishnu.',
    alt: 'Traditional South Indian devotional painting of a Satyanarayana Vratham altar with Lord Vishnu, sacred Kalasha, banana stems, and lamps',
    objectPosition: 'object-center',
  },
  vrathamVaralakshmi: {
    key: 'vrathamVaralakshmi',
    src: vrathamVaralakshmiImg,
    title: 'Shri Varalakshmi Shravana Vratham',
    caption: 'Silver Lakshmi Kalasha adorned in crimson Kanjeevaram silk, golden lotus blossoms, yellow Toram sacred threads, and auspicious temple lamps on Shravana Friday.',
    alt: 'Classical devotional painting of a Varalakshmi Vratham silver Kalasha decorated with silk saree, lotus flowers, golden coins, and glowing lamps',
    objectPosition: 'object-center',
  },
  vrathamSubrahmanyaAyyappa: {
    key: 'vrathamSubrahmanyaAyyappa',
    src: vrathamSubrahmanyaAyyappaImg,
    title: 'Shri Subrahmanya Vel & Sabarimala Jyothi Shrine',
    caption: 'Luminous golden Vel spear flanked by peacock feathers and glowing Sabarimala temple lamps honoring Lord Kartikeya and Swami Ayyappa.',
    alt: 'Classical South Indian temple painting of Lord Subrahmanya golden Vel spear, peacock feathers, and glowing Sabarimala oil lamps',
    objectPosition: 'object-center',
  },
  epicRamayana: {
    key: 'epicRamayana',
    src: epicRamayanaSetuImg,
    title: 'Shrimad Valmiki Ramayana — Shri Rama, Sita, Lakshmana & Hanuman',
    caption: 'Maryada Purushottama Shri Rama with Mother Sita, devoted Lakshmana, and kneeling Hanuman overlooking the sacred Rama Setu ocean bridge at sunrise.',
    alt: 'Classical Indian temple painting of Lord Shri Rama, Mother Sita, Lakshmana, and Hanuman overlooking the sacred Rama Setu ocean bridge at golden sunrise',
    objectPosition: 'object-center',
  },
  epicMahabharata: {
    key: 'epicMahabharata',
    src: epicMahabharataKurukshetraImg,
    title: 'Vyasa Mahabharata — Kurukshetra & Panchajanya Shankha',
    caption: 'Lord Shri Krishna blowing the sacred Panchajanya conch aboard the golden chariot with Arjuna at Kurukshetra dawn.',
    alt: 'Classical Indian museum painting of the Mahabharata with Lord Krishna blowing the conch beside Arjuna on a golden chariot drawn by white horses at dawn',
    objectPosition: 'object-center',
  },
  epicDeviMahatmyam: {
    key: 'epicDeviMahatmyam',
    src: epicDeviMahatmyamImg,
    title: 'Devi Mahatmyam — Maa Durga Mahishasura Mardini',
    caption: 'Radiant Mother Durga enthroned upon Her golden lion amidst glowing temple lamps and Himalayan peaks protecting cosmic Dharma.',
    alt: 'Classical South Indian temple painting of Goddess Durga on a golden lion with trident, conch, lotus flowers, and brass oil lamps against Himalayan mountains',
    objectPosition: 'object-center',
  },
  epicBhagavatam: {
    key: 'epicBhagavatam',
    src: epicBhagavatamKrishnaImg,
    title: 'Shrimad Bhagavatam — Shri Krishna in Vrindavan',
    caption: 'Lord Shri Krishna playing the golden bansuri beneath a blossoming Kadamba tree beside the lotus-strewn Yamuna river at twilight.',
    alt: 'Classical Indian museum painting of Lord Krishna playing the flute under a flowering Kadamba tree beside the Yamuna river with white cows and peacocks',
    objectPosition: 'object-center',
  },
  mukotiAdityas: {
    key: 'mukotiAdityas',
    src: mukotiAdityasImg,
    title: 'Dwadasha Adityas — The Twelve Solar Devas',
    caption: 'The Twelve Adityas born of Maharshi Kashyapa and Aditi Devi, led by Surya Deva upon his seven-horse golden chariot and King Indra.',
    alt: 'Classical South Indian Mysore painting of the Twelve Adityas with Surya Deva on a seven-horse golden chariot and Indra',
    objectPosition: 'object-center',
  },
  mukotiRudras: {
    key: 'mukotiRudras',
    src: mukotiRudrasImg,
    title: 'Ekadasha Rudras — The Eleven Forms of Lord Shiva',
    caption: 'Eleven radiant manifestations of Lord Mahadeva Rudra seated in meditative splendor around snow-clad Mount Kailasa.',
    alt: 'Classical Indian temple mural of the Eleven Rudras seated on lotuses around Mount Kailasa under eleven crescent moons',
    objectPosition: 'object-center',
  },
  mukotiVasus: {
    key: 'mukotiVasus',
    src: mukotiVasusImg,
    title: 'Ashta Vasus — The Eight Elemental Pillars of Existence',
    caption: 'The Eight Elemental Vasus born of Dharma Prajapati and Vasu Devi, sustaining Earth, Water, Fire, Wind, Sky, Dawn, Moon, and Pole Star.',
    alt: 'Classical Mysore painting of the Eight Elemental Vasus standing above sacred clouds and a tranquil lotus river',
    objectPosition: 'object-center',
  },
  mukotiAshwini: {
    key: 'mukotiAshwini',
    src: mukotiAshwiniImg,
    title: 'Ashwini Kumaras — Twin Celestial Physicians Nasatya & Dasra',
    caption: 'The radiant twin sons of Surya Deva and Samjna riding their golden dawn chariot bearing Amrita healing vessels and medicinal herbs.',
    alt: 'Classical Mysore painting of the twin Ashwini Kumaras riding a golden dawn chariot drawn by white horses with Amrita vessels',
    objectPosition: 'object-center',
  },
  mukotiCosmicVamsham: {
    key: 'mukotiCosmicVamsham',
    src: mukotiCosmicVamshamImg,
    title: 'Cosmic Assembly of the 33 Mukoti Devatalu & Kalpavriksha Vamsham',
    caption: 'Lord Brahma, Maharshi Kashyapa, and Aditi Devi surrounded by all 33 Mukoti Devatalu united around the luminous Kalpavriksha lotus tree.',
    alt: 'Classical Indian temple painting of Lord Brahma, Maharshi Kashyapa, Aditi Devi, and the 33 Mukoti Devatalu gathered around a golden lotus tree',
    objectPosition: 'object-center',
  },
};

export const DEITY_ARTWORK_MAP: Record<Deity, SacredArtworkKey> = {
  Krishna: 'epicBhagavatam',
  Shiva: 'shiva',
  Rama: 'rama',
  Devi: 'epicDeviMahatmyam',
  Hanuman: 'hanuman',
  Ganesha: 'ganesha',
  Vishnu: 'vishnuShesha',
  Lakshmi: 'devi',
  Saraswati: 'shastras',
  Murugan: 'vrathamSubrahmanyaAyyappa',
  Ayyappa: 'vrathamSubrahmanyaAyyappa',
  Surya: 'suryaChariot',
  Narasimha: 'vishwaroopam',
  Venkateswara: 'venkateswara',
  Dattatreya: 'brahma',
  Kali: 'epicDeviMahatmyam',
  Gayatri: 'fourVedas',
  Annapurna: 'devi',
  Navagraha: 'suryaChariot',
  Brahma: 'brahma',
  Parvati: 'epicDeviMahatmyam',
  Radha: 'epicBhagavatam',
  Sita: 'epicRamayana',
  Shani: 'suryaChariot',
  Dhanvantari: 'ayurvedaDhanvantari',
  Hayagriva: 'shastras',
  Varaha: 'varahaEarth',
  Vamana: 'vamanaTrivikrama',
  Parashurama: 'vishwaroopam',
  Jagannath: 'vrathamSatyanarayana',
  Vitthala: 'venkateswara',
  Bhairava: 'shiva',
  Lalita: 'vrathamVaralakshmi',
  Meenakshi: 'devi',
  Ganga: 'upanishadDhyana',
  Universal: 'kurukshetra',
};

export function getDeityArtwork(deity: Deity): SacredArtworkSpec {
  return SACRED_ARTWORKS[DEITY_ARTWORK_MAP[deity] || 'kurukshetra'];
}

export const MUKOTI_GROUP_ARTWORK_MAP: Record<
  'aditya' | 'rudra' | 'vasu' | 'ashwini',
  SacredArtworkKey
> = {
  aditya: 'mukotiAdityas',
  rudra: 'mukotiRudras',
  vasu: 'mukotiVasus',
  ashwini: 'mukotiAshwini',
};

const MUKOTI_DEVATA_SPECIFIC_ARTWORK: Record<string, SacredArtworkKey> = {
  'aditya-dhata': 'brahma',
  'aditya-aryaman': 'mukotiAdityas',
  'aditya-mitra': 'mukotiAdityas',
  'aditya-varuna': 'kurmaSamudra',
  'aditya-indra': 'mukotiAdityas',
  'aditya-vivasvan': 'suryaChariot',
  'aditya-tvashta': 'vastuNatya',
  'aditya-vishnu': 'vamanaTrivikrama',
  'aditya-amshuman': 'suryaChariot',
  'aditya-bhaga': 'vrathamVaralakshmi',
  'aditya-pushan': 'mukotiAdityas',
  'aditya-parjanya': 'matsyaDeluge',
  'rudra-kapali': 'mukotiRudras',
  'rudra-pingala': 'mukotiRudras',
  'rudra-bhima': 'shiva',
  'rudra-virupaksha': 'mukotiRudras',
  'rudra-vilohita': 'mukotiRudras',
  'rudra-shasta': 'vrathamSubrahmanyaAyyappa',
  'rudra-ajapada': 'upanishadDhyana',
  'rudra-ahirbudhnya': 'vishnuShesha',
  'rudra-shambhu': 'shiva',
  'rudra-chanda': 'mukotiRudras',
  'rudra-bhava': 'shiva',
  'vasu-apa': 'matsyaDeluge',
  'vasu-dhruva': 'mukotiVasus',
  'vasu-soma': 'mukotiVasus',
  'vasu-dhara': 'varahaEarth',
  'vasu-anila': 'hanuman',
  'vasu-anala': 'vedaYajna',
  'vasu-pratyusha': 'mukotiVasus',
  'vasu-prabhasa': 'epicMahabharata',
  'ashwini-nasatya': 'mukotiAshwini',
  'ashwini-dasra': 'ayurvedaDhanvantari',
};

export function getMukotiDevataArtwork(
  devataId: string,
  group: 'aditya' | 'rudra' | 'vasu' | 'ashwini'
): SacredArtworkSpec {
  const key = MUKOTI_DEVATA_SPECIFIC_ARTWORK[devataId] || MUKOTI_GROUP_ARTWORK_MAP[group];
  return SACRED_ARTWORKS[key];
}

const MUKOTI_ORDER_ARTWORK_MAP: Record<string, SacredArtworkKey> = {
  'order-navagrahas': 'suryaChariot',
  'order-dikpalas': 'vastuNatya',
  'order-maruts': 'mukotiAdityas',
  'order-sapta-rishis': 'upanishads',
  'order-kashyapa-wings': 'garudaNarayana',
  'order-shakti-matrikas': 'epicDeviMahatmyam',
};

export function getMukotiOrderArtwork(orderId: string): SacredArtworkSpec {
  return SACRED_ARTWORKS[MUKOTI_ORDER_ARTWORK_MAP[orderId] || 'mukotiCosmicVamsham'];
}
