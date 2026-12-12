import type { SoundPreset } from '../types';
import type { SacredArtworkKey } from './sacredArtwork';

export type GitaThemeId = 'all' | 'karma' | 'bhakti' | 'dhyana' | 'jnana' | 'surrender';

export interface BhagavadGitaShloka {
  id: string;
  chapter: number;
  verse: string;
  chapterNameSanskrit: string;
  chapterNameEnglish: string;
  theme: Exclude<GitaThemeId, 'all'>;
  title: string;
  sanskrit: string;
  transliteration: string;
  wordMeanings: Array<{ word: string; meaning: string }>;
  translation: string;
  lifeApplication: string;
  artworkKey: SacredArtworkKey;
  figureCaption: string;
  recommendedInstrument: SoundPreset;
  bpm: number;
}

export const GITA_THEME_OPTIONS: Array<{
  id: GitaThemeId;
  label: string;
  sanskrit: string;
}> = [
  { id: 'all', label: 'All 18 Shlokas', sanskrit: 'संपूर्ण गीता सार' },
  { id: 'karma', label: 'Karma Yoga', sanskrit: 'कर्मयोग' },
  { id: 'bhakti', label: 'Bhakti Yoga', sanskrit: 'भक्तियोग' },
  { id: 'dhyana', label: 'Dhyana & Mind', sanskrit: 'ध्यानयोग' },
  { id: 'jnana', label: 'Jnana & Atman', sanskrit: 'ज्ञानयोग' },
  { id: 'surrender', label: 'Sharanagati', sanskrit: 'शरणागति' },
];

export const BHAGAVAD_GITA_SHLOKAS: BhagavadGitaShloka[] = [
  {
    id: 'gita-2-47',
    chapter: 2,
    verse: '2.47',
    chapterNameSanskrit: 'साङ्ख्ययोगः',
    chapterNameEnglish: 'Sankhya Yoga — The Yoga of Knowledge',
    theme: 'karma',
    title: 'Right to Action Alone, Never to Its Fruits',
    sanskrit: `कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।
मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥ २-४७ ॥`,
    transliteration: `Karmanye vadhikaraste ma phaleshu kadachana,
Ma karmaphala-hetur bhur ma te sango 'stv akarmani.`,
    wordMeanings: [
      { word: 'Karmanyeva', meaning: 'In action / duty alone' },
      { word: 'Adhikarah', meaning: 'Rightful authority' },
      { word: 'Ma Phaleshu', meaning: 'Never in the results' },
      { word: 'Akarmani', meaning: 'Toward inaction or lethargy' },
    ],
    translation:
      'You have a right to perform your prescribed duties alone, never to the fruits of your actions. Never consider yourself the sole cause of the results, nor ever be attached to inaction.',
    lifeApplication:
      'Pour wholehearted excellence and sincerity into today’s work while releasing anxiety over outcomes. Peace arrives the moment effort is offered without fear or clinging.',
    artworkKey: 'kurukshetra',
    figureCaption: 'Fig. 1 — Lord Krishna teaching Nishkama Karma Yoga to Arjuna at Kurukshetra.',
    recommendedInstrument: 'bansuri',
    bpm: 68,
  },
  {
    id: 'gita-2-20',
    chapter: 2,
    verse: '2.20',
    chapterNameSanskrit: 'साङ्ख्ययोगः',
    chapterNameEnglish: 'Sankhya Yoga — The Yoga of Knowledge',
    theme: 'jnana',
    title: 'The Eternal, Unborn Nature of the Soul',
    sanskrit: `न जायते म्रियते वा कदाचिन्
नायं भूत्वा भविता वा न भूयः ।
अजो नित्यः शाश्वतोऽयं पुराणो
न हन्यते हन्यमाने शरीरे ॥ २-२० ॥`,
    transliteration: `Na jayate mriyate va kadachin
Nayam bhutva bhavita va na bhuyah,
Ajo nityah shashvato 'yam purano
Na hanyate hanyamane sharire.`,
    wordMeanings: [
      { word: 'Na Jayate', meaning: 'Never is born' },
      { word: 'Ajo Nityah', meaning: 'Unborn and eternal' },
      { word: 'Shashvatah', meaning: 'Everlasting, changeless' },
      { word: 'Sharire', meaning: 'Even when the physical body perishes' },
    ],
    translation:
      'The Soul is neither born nor does it ever die; having come to be, it never ceases to exist. Unborn, eternal, permanent, and primeval, it is not slain when the body is slain.',
    lifeApplication:
      'In moments of grief, transition, or fear of loss, anchor your awareness in the timeless witness within that remains untouched by outer change.',
    artworkKey: 'vishwaroopam',
    figureCaption: 'Fig. 2 — Cosmic light of the immortal Atman illuminating the universe.',
    recommendedInstrument: 'om',
    bpm: 60,
  },
  {
    id: 'gita-2-22',
    chapter: 2,
    verse: '2.22',
    chapterNameSanskrit: 'साङ्ख्ययोगः',
    chapterNameEnglish: 'Sankhya Yoga — The Yoga of Knowledge',
    theme: 'jnana',
    title: 'Casting Off Worn Garments for the New',
    sanskrit: `वासांसि जीर्णानि यथा विहाय
नवानि गृह्णाति नरोऽपराणि ।
तथा शरीराणि विहाय जीर्णा-
न्यन्यानि संयाति नवानि देही ॥ २-२२ ॥`,
    transliteration: `Vasamsi jirnani yatha vihaya
Navani grihnati naro 'parani,
Tatha sharirani vihaya jirnany
Anyani samyati navani dehi.`,
    wordMeanings: [
      { word: 'Vasamsi Jirnani', meaning: 'Worn-out garments' },
      { word: 'Vihaya', meaning: 'Setting aside' },
      { word: 'Navani', meaning: 'Fresh and new ones' },
      { word: 'Dehi', meaning: 'The embodied eternal soul' },
    ],
    translation:
      'Just as a person casts off worn-out garments and puts on new ones, so too the embodied soul leaves behind aged bodies and enters new ones.',
    lifeApplication:
      'Embrace life’s changing seasons with grace and serenity, remembering that your deepest spirit endures beyond temporary chapters.',
    artworkKey: 'brahma',
    figureCaption: 'Fig. 3 — Eternal cycle of cosmic renewal guided by Vedic wisdom.',
    recommendedInstrument: 'tanpura',
    bpm: 62,
  },
  {
    id: 'gita-2-48',
    chapter: 2,
    verse: '2.48',
    chapterNameSanskrit: 'साङ्ख्ययोगः',
    chapterNameEnglish: 'Sankhya Yoga — The Yoga of Knowledge',
    theme: 'karma',
    title: 'Samatvam — Equanimity Is True Yoga',
    sanskrit: `योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय ।
सिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते ॥ २-४८ ॥`,
    transliteration: `Yogasthah kuru karmani sangam tyaktva Dhananjaya,
Siddhy-asiddhyoh samo bhutva samatvam yoga uchyate.`,
    wordMeanings: [
      { word: 'Yogasthah', meaning: 'Steadfast in union with the Divine' },
      { word: 'Sangam Tyaktva', meaning: 'Releasing selfish attachment' },
      { word: 'Siddhy-Asiddhyoh', meaning: 'In both success and setback' },
      { word: 'Samatvam', meaning: 'Evenness of mind (equanimity)' },
    ],
    translation:
      'Steadfast in Yoga, perform your duties while abandoning attachment, O Arjuna. Remaining balanced in both success and failure — such equanimity of mind is called Yoga.',
    lifeApplication:
      'True spiritual mastery shows not when everything goes smoothly, but when praise and criticism, gain and delay are met with calm steadiness.',
    artworkKey: 'kurukshetra',
    figureCaption: 'Fig. 4 — Steadfastness of mind amidst life’s battlefield at Kurukshetra.',
    recommendedInstrument: 'veena',
    bpm: 66,
  },
  {
    id: 'gita-3-19',
    chapter: 3,
    verse: '3.19',
    chapterNameSanskrit: 'कर्मयोगः',
    chapterNameEnglish: 'Karma Yoga — The Path of Selfless Action',
    theme: 'karma',
    title: 'Attaining the Supreme Through Detached Service',
    sanskrit: `तस्मादसक्तः सततं कार्यं कर्म समाचर ।
असक्तो ह्याचरन्कर्म परमाप्नोति पूरुषः ॥ ३-१९ ॥`,
    transliteration: `Tasmad asaktah satatam karyam karma samachara,
Asakto hy acharan karma param apnoti purushah.`,
    wordMeanings: [
      { word: 'Asaktah', meaning: 'Without selfish clinging' },
      { word: 'Satatam', meaning: 'Constantly and steadily' },
      { word: 'Karyam Karma', meaning: 'Rightful duty to be done' },
      { word: 'Param Apnoti', meaning: 'Attains the Supreme Goal' },
    ],
    translation:
      'Therefore, without attachment, constantly perform the duty that ought to be done; for by acting without selfish attachment, a person indeed attains the Supreme.',
    lifeApplication:
      'Turn ordinary daily responsibilities — caring for family, craft, and community — into a quiet living temple offering.',
    artworkKey: 'rama',
    figureCaption: 'Fig. 5 — Shri Rama, ideal embodiment of Dharma and selfless Karma Yoga.',
    recommendedInstrument: 'sitar',
    bpm: 72,
  },
  {
    id: 'gita-4-7-8',
    chapter: 4,
    verse: '4.7–8',
    chapterNameSanskrit: 'ज्ञानकर्मसंन्यासयोगः',
    chapterNameEnglish: 'Jnana Karma Sanyasa Yoga — Wisdom in Action',
    theme: 'surrender',
    title: 'Whenever Dharma Declines, I Manifest Myself',
    sanskrit: `यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।
अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥ ४-७ ॥
परित्राणाय साधूनां विनाशाय च दुष्कृताम् ।
धर्मसंस्थापनार्थाय सम्भवामि युगे युगे ॥ ४-८ ॥`,
    transliteration: `Yada yada hi dharmasya glanir bhavati Bharata,
Abhyutthanam adharmasya tadatmanam srijamy aham.
Paritranaya sadhunam vinashaya cha dushkritam,
Dharma-samsthapanarthaya sambhavami yuge yuge.`,
    wordMeanings: [
      { word: 'Dharmasya Glanih', meaning: 'Decline of righteousness' },
      { word: 'Paritranaya Sadhunam', meaning: 'For the protection of the virtuous' },
      { word: 'Dharma-Samsthapana', meaning: 'To re-establish eternal Dharma' },
      { word: 'Yuge Yuge', meaning: 'From age to age' },
    ],
    translation:
      'Whenever righteousness declines and unrighteousness rises, O Arjuna, I manifest Myself. For the protection of the good, the transformation of wrongdoing, and the firm establishment of Dharma, I appear age after age.',
    lifeApplication:
      'Never lose hope in dark times: cosmic grace actively protects truth, compassion, and righteousness across every era.',
    artworkKey: 'vishwaroopam',
    figureCaption: 'Fig. 6 — Divine assurance of Dharma’s protection across all ages.',
    recommendedInstrument: 'shankha',
    bpm: 68,
  },
  {
    id: 'gita-5-18',
    chapter: 5,
    verse: '5.18',
    chapterNameSanskrit: 'कर्मसंन्यासयोगः',
    chapterNameEnglish: 'Karma Sanyasa Yoga — Renunciation in Action',
    theme: 'jnana',
    title: 'The Wise See the Same Divine Spark in All Beings',
    sanskrit: `विद्याविनयसम्पन्ने ब्राह्मणे गवि हस्तिनि ।
शुनि चैव श्वपाके च पण्डिताः समदर्शिनः ॥ ५-१८ ॥`,
    transliteration: `Vidya-vinaya-sampanne brahmane gavi hastini,
Shuni chaiva shvapake cha panditah samadarshinah.`,
    wordMeanings: [
      { word: 'Vidya-Vinaya', meaning: 'Endowed with wisdom and humility' },
      { word: 'Gavi Hastini', meaning: 'In a cow or a gentle elephant' },
      { word: 'Panditah', meaning: 'True sages of inner realization' },
      { word: 'Samadarshinah', meaning: 'Those with equal, compassionate vision' },
    ],
    translation:
      'The truly wise look with equal reverence upon a learned and humble sage, a cow, an elephant, a dog, and every living being — recognizing the same sacred Presence within all.',
    lifeApplication:
      'Practice seeing the indwelling spark of Divinity in everyone you encounter today, replacing judgment with humility and kindness.',
    artworkKey: 'devi',
    figureCaption: 'Fig. 7 — Universal compassion and equal vision radiating from Divine Mother.',
    recommendedInstrument: 'bansuri',
    bpm: 64,
  },
  {
    id: 'gita-6-5',
    chapter: 6,
    verse: '6.5',
    chapterNameSanskrit: 'आत्मसंयमयोगः',
    chapterNameEnglish: 'Dhyana Yoga — The Yoga of Meditation',
    theme: 'dhyana',
    title: 'Uplift Yourself by Your Own Mind',
    sanskrit: `उद्धरेदात्मनात्मानं नात्मानमवसादयेत् ।
आत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ॥ ६-५ ॥`,
    transliteration: `Uddhared atmanatmanam natmanam avasadayet,
Atmaiva hy atmano bandhur atmaiva ripur atmanah.`,
    wordMeanings: [
      { word: 'Uddharet', meaning: 'One should uplift and elevate' },
      { word: 'Na Avasadayet', meaning: 'Never degrade or discourage oneself' },
      { word: 'Atmanah Bandhuh', meaning: 'The mind is one’s greatest friend' },
      { word: 'Ripur Atmanah', meaning: 'Or an undisciplined mind is one’s adversary' },
    ],
    translation:
      'Let a person uplift themselves through their own disciplined mind and never let themselves sink in despair. For the mind alone is the friend of the self, and the mind alone can act as its foe.',
    lifeApplication:
      'Speak gently and courageously to yourself. A calm, trained mind transforms obstacles into stepping stones for inner growth.',
    artworkKey: 'shiva',
    figureCaption: 'Fig. 8 — Lord Mahadeva Shiva seated in mastery of inner stillness and Dhyana.',
    recommendedInstrument: 'om',
    bpm: 60,
  },
  {
    id: 'gita-6-26',
    chapter: 6,
    verse: '6.26',
    chapterNameSanskrit: 'आत्मसंयमयोगः',
    chapterNameEnglish: 'Dhyana Yoga — The Yoga of Meditation',
    theme: 'dhyana',
    title: 'Gently Returning the Wandering Mind to the Self',
    sanskrit: `यतो यतो निश्चरति मनश्चञ्चलमस्थिरम् ।
ततस्ततो नियम्यैतदात्मन्येव वशं नयेत् ॥ ६-२६ ॥`,
    transliteration: `Yato yato nishcharati manash chanchalam asthiram,
Tatas tato niyamyaitad atmany eva vasham nayet.`,
    wordMeanings: [
      { word: 'Yato Yatah', meaning: 'Wherever and whenever' },
      { word: 'Manash Chanchalam', meaning: 'The restless, flickering mind' },
      { word: 'Niyamya', meaning: 'Gently withdrawing and guiding back' },
      { word: 'Atmany Eva', meaning: 'Into the tranquil Self alone' },
    ],
    translation:
      'From whatever restless path the flickering and unsteady mind wanders away, gently restrain it from there and bring it back under the calm sovereignty of the Self.',
    lifeApplication:
      'In meditation or prayer, never fight stray thoughts with frustration — simply notice them and return softly to the breath and sacred name.',
    artworkKey: 'shiva',
    figureCaption: 'Fig. 9 — Tranquil meditative poise bringing the wandering mind home.',
    recommendedInstrument: 'tanpura',
    bpm: 58,
  },
  {
    id: 'gita-7-7',
    chapter: 7,
    verse: '7.7',
    chapterNameSanskrit: 'ज्ञानविज्ञानयोगः',
    chapterNameEnglish: 'Jnana Vijnana Yoga — Wisdom and Realization',
    theme: 'jnana',
    title: 'All Worlds Strung Like Pearls Upon the Divine Thread',
    sanskrit: `मत्तः परतरं नान्यत्किञ्चिदस्ति धनञ्जय ।
मयि सर्वमिदं प्रोतं सूत्रे मणिगणा इव ॥ ७-७ ॥`,
    transliteration: `Mattah parataram nanyat kinchid asti Dhananjaya,
Mayi sarvam idam protam sutre manigana iva.`,
    wordMeanings: [
      { word: 'Mattah Parataram', meaning: 'Higher than Me' },
      { word: 'Sarvam Idam', meaning: 'This entire manifest cosmos' },
      { word: 'Protam', meaning: 'Woven and held together' },
      { word: 'Sutre Maniganah', meaning: 'Like luminous pearls on a single thread' },
    ],
    translation:
      'There is nothing higher than Me, O Arjuna. All this universe is strung upon Me like clusters of luminous pearls upon a single unseen thread.',
    lifeApplication:
      'Behind every person, melody, mountain, and heartbeat runs one unifying sacred thread of Divine consciousness.',
    artworkKey: 'venkateswara',
    figureCaption: 'Fig. 10 — Lord Venkateswara, Supreme Sustainer uniting all creation.',
    recommendedInstrument: 'veena',
    bpm: 64,
  },
  {
    id: 'gita-8-7',
    chapter: 8,
    verse: '8.7',
    chapterNameSanskrit: 'अक्षरब्रह्मयोगः',
    chapterNameEnglish: 'Akshara Brahma Yoga — The Imperishable Absolute',
    theme: 'bhakti',
    title: 'Remember Me at All Times and Walk Courageously',
    sanskrit: `तस्मात्सर्वेषु कालेषु मामनुस्मर युध्य च ।
मय्यर्पितमनोबुद्धिर्मामेवैष्यस्यसंशयम् ॥ ८-७ ॥`,
    transliteration: `Tasmat sarveshu kaleshu mam anusmara yudhya cha,
Mayy arpita-mano-buddhir mam evaishyasy asamshayam.`,
    wordMeanings: [
      { word: 'Sarveshu Kaleshu', meaning: 'At all times and in every season' },
      { word: 'Mam Anusmara', meaning: 'Remember Me continuously' },
      { word: 'Arpita-Mano-Buddhih', meaning: 'With mind and intellect offered to Me' },
      { word: 'Asamshayam', meaning: 'Without any doubt' },
    ],
    translation:
      'Therefore, at all times remember Me and fulfill your courageous duty. With your mind and intellect dedicated to Me, you shall assuredly come to Me.',
    lifeApplication:
      'Devotion does not require fleeing the world — carry silent remembrance of the Divine right into every conversation and challenge.',
    artworkKey: 'hanuman',
    figureCaption: 'Fig. 11 — Fearless devotion of Shri Hanuman carrying Rama’s name in action.',
    recommendedInstrument: 'shankha',
    bpm: 70,
  },
  {
    id: 'gita-9-22',
    chapter: 9,
    verse: '9.22',
    chapterNameSanskrit: 'राजविद्याराजगुह्ययोगः',
    chapterNameEnglish: 'Raja Vidya Yoga — Sovereign Wisdom & Grace',
    theme: 'bhakti',
    title: 'Yogakshema — The Lord Personally Carries Your Welfare',
    sanskrit: `अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते ।
तेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम् ॥ ९-२२ ॥`,
    transliteration: `Ananyash chintayanto mam ye janah paryupasate,
Tesham nityabhiyuktanam yoga-kshemam vahamy aham.`,
    wordMeanings: [
      { word: 'Ananyah', meaning: 'With undivided, single-hearted love' },
      { word: 'Paryupasate', meaning: 'Worship and contemplate deeply' },
      { word: 'Yoga-Kshemam', meaning: 'Provision of what is needed & protection of what is held' },
      { word: 'Vahamy Aham', meaning: 'I Myself personally carry' },
    ],
    translation:
      'To those devotees who contemplate Me with undivided love and steadfast remembrance, I personally carry their welfare — providing what they lack and preserving what they possess.',
    lifeApplication:
      'Rest your burdened heart in trust: when you walk in sincere devotion and integrity, Divine grace watches over your path.',
    artworkKey: 'venkateswara',
    figureCaption: 'Fig. 12 — Lord Srinivasa Venkateswara bestowing Yogakshema upon devotees.',
    recommendedInstrument: 'nadaswaram',
    bpm: 66,
  },
  {
    id: 'gita-9-26',
    chapter: 9,
    verse: '9.26',
    chapterNameSanskrit: 'राजविद्याराजगुह्ययोगः',
    chapterNameEnglish: 'Raja Vidya Yoga — Sovereign Wisdom & Grace',
    theme: 'bhakti',
    title: 'A Leaf, a Flower, a Fruit, or Water Offered with Love',
    sanskrit: `पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति ।
तदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥ ९-२६ ॥`,
    transliteration: `Patram pushpam phalam toyam yo me bhaktya prayachchhati,
Tad aham bhakty-upahritam ashnami prayatatmanah.`,
    wordMeanings: [
      { word: 'Patram Pushpam', meaning: 'A simple leaf or flower' },
      { word: 'Phalam Toyam', meaning: 'A fruit or a sip of pure water' },
      { word: 'Bhaktya', meaning: 'With pure love and devotion' },
      { word: 'Ashnami', meaning: 'I lovingly accept and partake' },
    ],
    translation:
      'Whoever offers Me with true devotion a leaf, a flower, a fruit, or even pure water — that offering of a pure, loving heart I joyfully accept.',
    lifeApplication:
      'God never measures wealth or grandeur; a single tulsi leaf, a marigold blossom, or a heartfelt prayer offered in love is priceless.',
    artworkKey: 'ganesha',
    figureCaption: 'Fig. 13 — Auspicious simple offerings of lotus, lamps, and devotion.',
    recommendedInstrument: 'bells',
    bpm: 72,
  },
  {
    id: 'gita-11-12',
    chapter: 11,
    verse: '11.12',
    chapterNameSanskrit: 'विश्वरूपदर्शनयोगः',
    chapterNameEnglish: 'Vishwaroopa Darshana Yoga — The Cosmic Vision',
    theme: 'jnana',
    title: 'Splendor of a Thousand Suns Rising Together',
    sanskrit: `दिवि सूर्यसहस्रस्य भवेद्युगपदुत्थिता ।
यदि भाः सदृशी सा स्याद्भासस्तस्य महात्मनः ॥ ११-१२ ॥`,
    transliteration: `Divi surya-sahasrasya bhaved yugapad utthita,
Yadi bhah sadrishi sa syad bhasas tasya mahatmanah.`,
    wordMeanings: [
      { word: 'Divi', meaning: 'In the vast heavens' },
      { word: 'Surya-Sahasrasya', meaning: 'Of a thousand suns' },
      { word: 'Yugapad Utthita', meaning: 'Rising simultaneously together' },
      { word: 'Tasya Mahatmanah', meaning: 'The radiance of that Supreme Being' },
    ],
    translation:
      'If the brilliance of a thousand suns were to burst forth simultaneously in the sky, even that might scarcely resemble the majestic radiance of that Supreme Cosmic Being.',
    lifeApplication:
      'Pause in awe before the vastness of creation — feeling small before the infinite opens the doorway to deep reverence and humility.',
    artworkKey: 'vishwaroopam',
    figureCaption: 'Fig. 14 — Vishwaroopa Darshana glowing with the splendor of a thousand suns.',
    recommendedInstrument: 'om',
    bpm: 60,
  },
  {
    id: 'gita-12-13-14',
    chapter: 12,
    verse: '12.13–14',
    chapterNameSanskrit: 'भक्तियोगः',
    chapterNameEnglish: 'Bhakti Yoga — The Path of Loving Devotion',
    theme: 'bhakti',
    title: 'Who Is Truly Dear to the Lord?',
    sanskrit: `अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च ।
निर्ममो निरहङ्कारः समदुःखसुखः क्षमी ॥ १२-१३ ॥
सन्तुष्टः सततं योगी यतात्मा दृढनिश्चयः ।
मय्यर्पितमनोबुद्धिर्यो मद्भक्तः स मे प्रियः ॥ १२-१४ ॥`,
    transliteration: `Adveshta sarva-bhutanam maitrah karuna eva cha,
Nirmamo nirahankarah sama-duhkha-sukhah kshami.
Santushtah satatam yogi yatatma dridha-nishchayah,
Mayy arpita-mano-buddhir yo mad-bhaktah sa me priyah.`,
    wordMeanings: [
      { word: 'Adveshta', meaning: 'Free from ill-will toward any creature' },
      { word: 'Maitrah Karunah', meaning: 'Friendly and deeply compassionate' },
      { word: 'Kshami', meaning: 'Forgiving and patient' },
      { word: 'Sa Me Priyah', meaning: 'Such a devotee is dearest to Me' },
    ],
    translation:
      'One who bears no malice toward any being, who is friendly and compassionate, free from possessiveness and ego, forgiving, ever contented, steadfast, and dedicated to Me in mind and heart — such a devotee is dearest to Me.',
    lifeApplication:
      'Let friendliness, forgiveness, and quiet contentment be your daily temple bell — these are the qualities Krishna cherishes most.',
    artworkKey: 'devi',
    figureCaption: 'Fig. 15 — Gentle compassion, grace, and serenity of pure Bhakti.',
    recommendedInstrument: 'bansuri',
    bpm: 66,
  },
  {
    id: 'gita-15-15',
    chapter: 15,
    verse: '15.15',
    chapterNameSanskrit: 'पुरुषोत्तमयोगः',
    chapterNameEnglish: 'Purushottama Yoga — The Supreme Person',
    theme: 'jnana',
    title: 'Seated Within the Heart of Every Living Being',
    sanskrit: `सर्वस्य चाहं हृदि सन्निविष्टो
मत्तः स्मृतिर्ज्ञानमपोहनं च ।
वेदैश्च सर्वैरहमेव वेद्यो
वेदान्तकृद्वेदविदेव चाहम् ॥ १५-१५ ॥`,
    transliteration: `Sarvasya chaham hridi sannivishto
Mattah smritir jnanam apohanam cha,
Vedaish cha sarvair aham eva vedyo
Vedanta-krid veda-vid eva chaham.`,
    wordMeanings: [
      { word: 'Hridi Sannivishtah', meaning: 'Seated deep within the heart' },
      { word: 'Smritir Jnanam', meaning: 'Memory, clarity, and wisdom' },
      { word: 'Vedyah', meaning: 'That which is to be known through all Vedas' },
      { word: 'Vedanta-Krit', meaning: 'Author and knower of Vedanta' },
    ],
    translation:
      'I am seated within the heart of every being. From Me arise memory, wisdom, and the removal of confusion. I am the One to be known through all the Vedas, the author of Vedanta, and the true knower of the Vedas.',
    lifeApplication:
      'You never need to travel far to find sacred guidance — stillness reveals the Inner Teacher already dwelling inside your heart.',
    artworkKey: 'rama',
    figureCaption: 'Fig. 16 — Indwelling Lord worshipped in the sanctuary of the heart.',
    recommendedInstrument: 'santoor',
    bpm: 64,
  },
  {
    id: 'gita-18-66',
    chapter: 18,
    verse: '18.66',
    chapterNameSanskrit: 'मोक्षसंन्यासयोगः',
    chapterNameEnglish: 'Moksha Sanyasa Yoga — Liberation & Surrender',
    theme: 'surrender',
    title: 'Charama Shloka — Complete Refuge in Divine Grace',
    sanskrit: `सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।
अहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥ १८-६६ ॥`,
    transliteration: `Sarva-dharman parityajya mam ekam sharanam vraja,
Aham tvam sarva-papebhyo mokshayishyami ma shuchah.`,
    wordMeanings: [
      { word: 'Sarva-Dharman', meaning: 'All anxious striving and rigid burdens' },
      { word: 'Mam Ekam', meaning: 'In Me alone' },
      { word: 'Sharanam Vraja', meaning: 'Take wholehearted refuge' },
      { word: 'Ma Shuchah', meaning: 'Do not grieve or fear' },
    ],
    translation:
      'Setting aside all anxious striving, take refuge in Me alone with complete trust. I shall liberate you from every sorrow and imperfection — do not grieve.',
    lifeApplication:
      'The ultimate solace of the Bhagavad Gita: “Ma Shuchah — Do not fear.” Place your worries gently at the lotus feet of the Divine.',
    artworkKey: 'kurukshetra',
    figureCaption: 'Fig. 17 — The Charama Shloka: Krishna’s supreme promise of fearless refuge.',
    recommendedInstrument: 'bansuri',
    bpm: 62,
  },
  {
    id: 'gita-18-78',
    chapter: 18,
    verse: '18.78',
    chapterNameSanskrit: 'मोक्षसंन्यासयोगः',
    chapterNameEnglish: 'Moksha Sanyasa Yoga — Final Benediction',
    theme: 'surrender',
    title: 'Where Krishna and Courageous Action Unite, Victory Abides',
    sanskrit: `यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः ।
तत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम ॥ १८-७८ ॥`,
    transliteration: `Yatra Yogeshvarah Krishno yatra Partho dhanur-dharah,
Tatra shrir vijayo bhutir dhruva nitir matir mama.`,
    wordMeanings: [
      { word: 'Yogeshvarah Krishnah', meaning: 'Shri Krishna, Lord of Supreme Yoga' },
      { word: 'Partho Dhanur-Dharah', meaning: 'Arjuna, steadfast bow-wielding seeker' },
      { word: 'Shrir Vijayo Bhutih', meaning: 'Auspiciousness, victory, and flourishing' },
      { word: 'Dhruva Nitih', meaning: 'Unshakable righteousness and wisdom' },
    ],
    translation:
      'Wherever Lord Krishna, the Master of Yoga, is present, and wherever Arjuna, the resolute seeker of duty, stands ready — there dwell enduring grace, victory, prosperity, and unshakable righteousness.',
    lifeApplication:
      'When spiritual wisdom (Krishna) guides sincere, courageous effort (Arjuna), harmony and lasting auspiciousness naturally follow.',
    artworkKey: 'kurukshetra',
    figureCaption: 'Fig. 18 — Closing benediction of the Shrimad Bhagavad Gita.',
    recommendedInstrument: 'shehnai',
    bpm: 72,
  },
];
