export interface CatalogGroup<T> {
  group: string;
  items: T[];
}

export interface RagamOption {
  value: string;
  label: string;
  tradition: 'Carnatic & Hindustani' | 'Carnatic' | 'Hindustani';
  rasa: string;
}

export interface TalamOption {
  value: string;
  label: string;
  beats: string;
  tradition: 'Carnatic' | 'Hindustani' | 'Universal';
}

export type VocalAgeId =
  | 'auto'
  | 'child-balaka'
  | 'teen-kishora'
  | 'young-adult'
  | 'mature-classical'
  | 'elder-sage'
  | 'multi-generational';

export interface VocalAgeOption {
  id: VocalAgeId;
  label: string;
  ageRange: string;
  promptCue: string;
}

export type VocalStyleId =
  | 'msSubbulakshmi'
  | 'yesudas'
  | 'spb'
  | 'ghantasala'
  | 'pSusheelaLata'
  | 'bhimsenJasraj'
  | 'bombayJayashri'
  | 'anupJalota'
  | 'hariharanShankar'
  | 'vaishnavaKirtan'
  | 'vedicGhanapatha'
  | 'folkAbhangHarikatha'
  | 'femaleBhakti'
  | 'maleClassical'
  | 'duet'
  | 'templeChorus'
  | 'meditativeSolo';

export interface VocalStyleOption {
  id: VocalStyleId;
  label: string;
  shortHint: string;
  group: 'legendary' | 'traditional';
  promptCue: string;
}

export const RAGAM_GROUPS: CatalogGroup<RagamOption>[] = [
  {
    group: 'Dawn & Morning (Suprabhatam / Prarthana)',
    items: [
      {
        value: 'Raga Bhupalam (Hindustani: Bhupal Todi)',
        label: 'Bhupalam / Bhupal Todi — Dawn Suprabhatam',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Sacred Awakening',
      },
      {
        value: 'Raga Bhairav (Carnatic: Mayamalavagowla)',
        label: 'Bhairav / Mayamalavagowla — Temple Dawn',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Solemn Reverence',
      },
      {
        value: 'Raga Ahir Bhairav (Carnatic: Chakravakam)',
        label: 'Ahir Bhairav / Chakravakam — Serene Morning',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Tender Compassion',
      },
      {
        value: 'Raga Bilahari (Hindustani: Alhaiya Bilawal)',
        label: 'Bilahari / Alhaiya Bilawal — Radiant Sunrise',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Joyful Clarity',
      },
      {
        value: 'Raga Bowli (Revagupti / Hindustani: Bibhas)',
        label: 'Bowli / Revagupti (Bibhas) — Pre-Dawn Temple Chime',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Brahma Muhurta Peace',
      },
      {
        value: 'Raga Todi (Carnatic: Shubhapantuvarali)',
        label: 'Miyan Ki Todi / Shubhapantuvarali — Deep Surrender',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Humble Supplication',
      },
      {
        value: 'Raga Lalit',
        label: 'Lalit — Pre-Dawn Contemplation',
        tradition: 'Hindustani',
        rasa: 'Mystical Stillness',
      },
      {
        value: 'Raga Deshkar (Carnatic: Mohanam Shade)',
        label: 'Deshkar — Luminous Morning Sunlight',
        tradition: 'Hindustani',
        rasa: 'Pure Upliftment',
      },
    ],
  },
  {
    group: 'Auspicious & Evergreen Bhakti',
    items: [
      {
        value: 'Raga Kalyani (Hindustani: Yaman)',
        label: 'Kalyani / Yaman — Luminous Evening Bhakti',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Grace & Serenity',
      },
      {
        value: 'Raga Mohanam (Hindustani: Bhupali)',
        label: 'Mohanam / Bhupali — Pure Devotional Bliss',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Peaceful Radiance',
      },
      {
        value: 'Raga Hamsadhwani',
        label: 'Hamsadhwani — Auspicious Ganesha & Opening',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Festive Invocation',
      },
      {
        value: 'Raga Shankarabharanam (Hindustani: Bilawal)',
        label: 'Shankarabharanam / Bilawal — Majestic Praise',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Grand & Uplifting',
      },
      {
        value: 'Raga Madhyamavati (Hindustani: Megh / Sarang)',
        label: 'Madhyamavati / Brindavani Sarang — Mangalam & Peace',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Auspicious Calm',
      },
      {
        value: 'Raga Shuddha Saveri (Hindustani: Durga)',
        label: 'Shuddha Saveri / Durga — Devi Shakti & Courage',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Sacred Strength',
      },
      {
        value: 'Raga Abhogi',
        label: 'Abhogi — Focused Heartfelt Bhakti',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Centered Devotion',
      },
      {
        value: 'Raga Saraswati',
        label: 'Saraswati — Wisdom & Sacred Learning',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Luminous Intellect',
      },
      {
        value: 'Raga Yamuna Kalyani',
        label: 'Yamuna Kalyani — Krishna & Rama Grace',
        tradition: 'Carnatic',
        rasa: 'Sweet Tranquility',
      },
      {
        value: 'Raga Khamaj (Carnatic: Harikambhoji)',
        label: 'Khamaj / Harikambhoji — Graceful Vrindavan Bhakti',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Warm Devotion',
      },
      {
        value: 'Raga Desh',
        label: 'Desh — Joyful Festive Sankirtan',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Celebratory Grace',
      },
    ],
  },
  {
    group: 'Soul-Touching, Surrender & Night Dhyana',
    items: [
      {
        value: 'Raga Sindhubhairavi (Hindustani: Bhairavi)',
        label: 'Sindhubhairavi / Bhairavi — Eternal Bhakti & Surrender',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Deep Sharanagati',
      },
      {
        value: 'Raga Shivaranjani',
        label: 'Shivaranjani — Soulful Shiva & Viraha Longing',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Poignant Yearning',
      },
      {
        value: 'Raga Revati (Hindustani: Bairagi Bhairav)',
        label: 'Revati / Bairagi Bhairav — Ascetic Shiva Stillness',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Vairagya & Depth',
      },
      {
        value: 'Raga Kiravani',
        label: 'Kiravani — Haunting Heartfelt Devotion',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Emotional Depth',
      },
      {
        value: 'Raga Charukesi',
        label: 'Charukesi — Tearful Compassion & Prayer',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Karuna Rasa',
      },
      {
        value: 'Raga Kapi (Hindustani: Pilu)',
        label: 'Kapi / Pilu — Expressive Krishna & Meera Bhakti',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Sweet Longing',
      },
      {
        value: 'Raga Pahadi',
        label: 'Pahadi — Himalayan & Vrindavan Flute Serenity',
        tradition: 'Hindustani',
        rasa: 'Tender Folk Bliss',
      },
      {
        value: 'Raga Darbari Kanada',
        label: 'Darbari Kanada — Midnight Majesty & Gravity',
        tradition: 'Hindustani',
        rasa: 'Gambhira Dhyana',
      },
      {
        value: 'Raga Malkauns (Carnatic: Hindolam)',
        label: 'Malkauns / Hindolam — Deep Midnight Meditation',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Cosmic Stillness',
      },
      {
        value: 'Raga Bageshri',
        label: 'Bageshri — Quiet Night Devotional Longing',
        tradition: 'Hindustani',
        rasa: 'Tranquil Yearning',
      },
      {
        value: 'Raga Jonpuri',
        label: 'Jonpuri — Soulful Supplication & Pathos',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Humble Prayer',
      },
    ],
  },
  {
    group: 'Grand Temple Kritis, Shakti & Lullaby (Ekanta Seva)',
    items: [
      {
        value: 'Raga Shanmukhapriya',
        label: 'Shanmukhapriya — Intense Murugan & Devi Stotra',
        tradition: 'Carnatic',
        rasa: 'Sacred Intensity',
      },
      {
        value: 'Raga Kambhoji',
        label: 'Kambhoji — Grand Classical Temple Kriti',
        tradition: 'Carnatic',
        rasa: 'Regal Bhakti',
      },
      {
        value: 'Raga Kharaharapriya (Hindustani: Kafi)',
        label: 'Kharaharapriya / Kafi — Classic Rama & Saint Tyagaraja',
        tradition: 'Carnatic & Hindustani',
        rasa: 'Profound Devotion',
      },
      {
        value: 'Raga Simhendramadhyamam',
        label: 'Simhendramadhyamam — Powerful Devi & Stotra',
        tradition: 'Carnatic',
        rasa: 'Dramatic Grace',
      },
      {
        value: 'Raga Ananda Bhairavi',
        label: 'Ananda Bhairavi — Auspicious Goddess & Healing',
        tradition: 'Carnatic',
        rasa: 'Soothing Blessing',
      },
      {
        value: 'Raga Neelambari',
        label: 'Neelambari — Temple Lullaby (Lali / Ekanta Seva)',
        tradition: 'Carnatic',
        rasa: 'Peaceful Slumber',
      },
      {
        value: 'Raga Kurinji',
        label: 'Kurinji — Tirumala Annamacharya & Murugan Bhakti',
        tradition: 'Carnatic',
        rasa: 'Sweet Hill-Temple Grace',
      },
      {
        value: 'Raga Ragamalika (Multi-Raga Garland)',
        label: 'Ragamalika — Garland of Ragas (M.S. Subbulakshmi Style)',
        tradition: 'Carnatic',
        rasa: 'Grand Stotra Garland',
      },
    ],
  },
];

export const RAGAM_SUGGESTIONS: string[] = RAGAM_GROUPS.flatMap((g) =>
  g.items.map((item) => item.value)
);

export const TALAM_GROUPS: CatalogGroup<TalamOption>[] = [
  {
    group: 'Carnatic Classical & Temple Talams',
    items: [
      {
        value: 'Adi Tala (8 beats · Chatusra Triputa)',
        label: 'Adi Tala (8 beats) — Classic Carnatic Kriti & Bhajan',
        beats: '8 beats',
        tradition: 'Carnatic',
      },
      {
        value: 'Rupaka Tala (3 / 6 beats)',
        label: 'Rupaka Tala (3 / 6 beats) — Graceful Stotra & Kriti',
        beats: '3 / 6 beats',
        tradition: 'Carnatic',
      },
      {
        value: 'Misra Chapu Tala (7 beats · 3+4)',
        label: 'Misra Chapu Tala (7 beats · 3+4) — Lilting Temple Devotion',
        beats: '7 beats',
        tradition: 'Carnatic',
      },
      {
        value: 'Khanda Chapu Tala (5 beats · 2+3)',
        label: 'Khanda Chapu Tala (5 beats · 2+3) — Energetic Murugan / Devi',
        beats: '5 beats',
        tradition: 'Carnatic',
      },
      {
        value: 'Tisra Eka Tala (3 beats)',
        label: 'Tisra Eka Tala (3 beats) — Gentle Swaying Lullaby & Nama Japa',
        beats: '3 beats',
        tradition: 'Carnatic',
      },
      {
        value: 'Chatusra Eka Tala (4 beats)',
        label: 'Chatusra Eka Tala (4 beats) — Crisp Temple Processional',
        beats: '4 beats',
        tradition: 'Carnatic',
      },
      {
        value: 'Adi Tala — Tisra Nadai (24 pulses)',
        label: 'Adi Tala Tisra Nadai — Triplet Carnatic Flow',
        beats: '8×3 pulses',
        tradition: 'Carnatic',
      },
      {
        value: 'Jhampa Tala (10 beats · 7+1+2)',
        label: 'Jhampa Tala (10 beats) — Contemplative Classical Kriti',
        beats: '10 beats',
        tradition: 'Carnatic',
      },
      {
        value: 'Ata Tala (14 beats · 5+5+2+2)',
        label: 'Ata Tala (14 beats) — Grand Varnam & Classical Recital',
        beats: '14 beats',
        tradition: 'Carnatic',
      },
      {
        value: 'Desadi / Madhyadi Tala (8 beats)',
        label: 'Desadi / Madhyadi Tala (8 beats) — Tyagaraja Kriti Cadence',
        beats: '8 beats',
        tradition: 'Carnatic',
      },
    ],
  },
  {
    group: 'Hindustani Classical & Bhajan Talas',
    items: [
      {
        value: 'Keherwa Tal (8 beats)',
        label: 'Keherwa Tal (8 beats) — Classic Bhajan & Aarti',
        beats: '8 beats',
        tradition: 'Hindustani',
      },
      {
        value: 'Bhajani Theka (8 beats · Flowing)',
        label: 'Bhajani Theka (8 beats) — Soulful Temple Bhajan Sway',
        beats: '8 beats',
        tradition: 'Hindustani',
      },
      {
        value: 'Dadra Tal (6 beats · 3+3)',
        label: 'Dadra Tal (6 beats) — Tender Soul-Touching Bhajan',
        beats: '6 beats',
        tradition: 'Hindustani',
      },
      {
        value: 'Rupak Tal (7 beats · 3+2+2)',
        label: 'Rupak Tal (7 beats) — Poignant Meditative Devotion',
        beats: '7 beats',
        tradition: 'Hindustani',
      },
      {
        value: 'Deepchandi Tal (14 beats · 3+4+3+4)',
        label: 'Deepchandi Tal (14 beats) — Krishna Thumri & Meera Bhajan',
        beats: '14 beats',
        tradition: 'Hindustani',
      },
      {
        value: 'Jhaptaal (10 beats · 2+3+2+3)',
        label: 'Jhaptaal (10 beats) — Serene Classical Composition',
        beats: '10 beats',
        tradition: 'Hindustani',
      },
      {
        value: 'Ektaal (12 beats)',
        label: 'Ektaal (12 beats) — Vilambit / Drut Khayal Bhakti',
        beats: '12 beats',
        tradition: 'Hindustani',
      },
      {
        value: 'Teental (16 beats · 4+4+4+4)',
        label: 'Teental (16 beats) — Grand Hindustani Classical',
        beats: '16 beats',
        tradition: 'Hindustani',
      },
      {
        value: 'Chautal (12 beats · Dhrupad)',
        label: 'Chautal (12 beats) — Ancient Dhrupad & Pakhawaj Temple Chant',
        beats: '12 beats',
        tradition: 'Hindustani',
      },
      {
        value: 'Dhamar Tal (14 beats · Haveli Sangeet)',
        label: 'Dhamar Tal (14 beats) — Vrindavan Haveli Sangeet & Holi Bhakti',
        beats: '14 beats',
        tradition: 'Hindustani',
      },
      {
        value: 'Khemta / Garba Tal (6 / 8 beats)',
        label: 'Khemta / Garba Tal — Joyful Sankirtan & Devi Utsav',
        beats: '6 / 8 beats',
        tradition: 'Hindustani',
      },
    ],
  },
  {
    group: 'Free Rhythm & Vedic Meter',
    items: [
      {
        value: 'Free Rhythm (Alap / Viruttam / Shloka Chandas)',
        label: 'Free Rhythm — Suprabhatam, Viruttam, Alap & Vedic Shloka Meter',
        beats: 'Free meter',
        tradition: 'Universal',
      },
    ],
  },
];

export const TALAM_SUGGESTIONS: string[] = TALAM_GROUPS.flatMap((g) =>
  g.items.map((item) => item.value)
);

export const VOCAL_AGE_OPTIONS: VocalAgeOption[] = [
  {
    id: 'auto',
    label: 'Auto / Natural for Selected Style',
    ageRange: 'Matched automatically',
    promptCue: '',
  },
  {
    id: 'child-balaka',
    label: 'Child Devotional Voice (Age 6–11 · Bala Bhakti)',
    ageRange: 'Age 6–11',
    promptCue:
      'Pure innocent child treble voice (age 6-11, Bala Bhakti clarity, bright sweet timbre, clear syllable pronunciation, gentle temple warmth)',
  },
  {
    id: 'teen-kishora',
    label: 'Youth / Teen Classical Voice (Age 12–19 · Kishora)',
    ageRange: 'Age 12–19',
    promptCue:
      'Fresh radiant youthful teenage devotional voice (age 12-19, crisp diction, pure uplifting energy, emerging classical grace)',
  },
  {
    id: 'young-adult',
    label: 'Young Adult Voice (Age 20–35 · Yuva Bhakti)',
    ageRange: 'Age 20–35',
    promptCue:
      'Luminous expressive young adult devotional voice (age 20-35, clear resonant tone, agile gamakas, heartfelt warmth)',
  },
  {
    id: 'mature-classical',
    label: 'Mature Classical Maestro (Age 36–55 · Vidwan / Vidushi)',
    ageRange: 'Age 36–55',
    promptCue:
      'Rich seasoned mature classical concert voice (age 36-55, effortless breath control, deep bhava, refined gamakas and shruti purity)',
  },
  {
    id: 'elder-sage',
    label: 'Elder Sage / Grandparent Voice (Age 60+ · Vriddha / Acharya)',
    ageRange: 'Age 60+',
    promptCue:
      'Deeply comforting elder sage devotional voice (age 60+, warm weathered serenity, unhurried meditative gravitas, tender grandfather/grandmother blessings)',
  },
  {
    id: 'multi-generational',
    label: 'Family & Temple Multi-Age Chorus (All Ages)',
    ageRange: 'Children, Adults & Elders',
    promptCue:
      'Multi-generational temple family chorus blending children, women, men, and elders in authentic sandhya prayer harmony',
  },
];

export const VOCAL_STYLE_OPTIONS: VocalStyleOption[] = [
  // Group 1: Iconic Classical & Devotional Singing Traditions (M.S. Subbulakshmi & Legends)
  {
    id: 'msSubbulakshmi',
    label: 'M.S. Subbulakshmi Style (Carnatic Suprabhatam & Pure Bhakti)',
    shortHint: 'Crystal Sanskrit clarity, luminous high register, serene Carnatic gamakas',
    group: 'legendary',
    promptCue:
      'Luminous female Carnatic classical devotional soprano inspired by M.S. Subbulakshmi tradition — crystal-clear Sanskrit & Tamil diction, serene unhurried Suprabhatam phrasing, pure shruti alignment, delicate authentic gamakas, and tear-inducing temple surrender',
  },
  {
    id: 'yesudas',
    label: 'K.J. Yesudas Style (Gandharva Velvet Classical)',
    shortHint: 'Silky soothing male classical baritone-tenor, Harivarasanam serenity',
    group: 'legendary',
    promptCue:
      'Velvety, deeply soothing classical male baritone-tenor inspired by K.J. Yesudas (Gana Gandharvan) tradition — silken sustained notes, pristine Sanskrit & South Indian pronunciation, serene nocturnal temple lullaby grace',
  },
  {
    id: 'spb',
    label: 'S.P. Balasubrahmanyam Style (Expressive Melodic Devotion)',
    shortHint: 'Warm radiant phrasing, effortless Annamacharya & Telugu/Tamil bhakti',
    group: 'legendary',
    promptCue:
      'Warm, emotionally expressive male devotional voice inspired by S.P. Balasubrahmanyam tradition — radiant melodic clarity, heartfelt Annamacharya & sankirtana phrasing, joyful yet tender bhava',
  },
  {
    id: 'ghantasala',
    label: 'Ghantasala Style (Majestic Classical & Bhagavad Gita)',
    shortHint: 'Resonant classical baritone, grand Sanskrit shloka & padya poise',
    group: 'legendary',
    promptCue:
      'Majestic resonant classical male baritone inspired by Ghantasala tradition — authoritative yet tender Bhagavad Gita shloka recitation, pristine classical cadence, deep poetic gravitas',
  },
  {
    id: 'pSusheelaLata',
    label: 'Lata Mangeshkar / P. Susheela Style (Crystalline Nightingale)',
    shortHint: 'Pure silvery high soprano, delicate sweetness & timeless aarti grace',
    group: 'legendary',
    promptCue:
      'Pure silvery high-register female devotional soprano inspired by Lata Mangeshkar and P. Susheela traditions — crystalline sweetness, delicate classical murkis, effortless breath, timeless prayer purity',
  },
  {
    id: 'bhimsenJasraj',
    label: 'Pt. Bhimsen Joshi / Pt. Jasraj Style (Hindustani Khayal & Abhang)',
    shortHint: 'Soul-stirring Hindustani meend, rich tanpura depth, Haveli & Abhang',
    group: 'legendary',
    promptCue:
      'Powerful soul-stirring Hindustani classical vocal inspired by Pt. Bhimsen Joshi and Pt. Jasraj traditions — rich tanpura-anchored alap, soaring expressive meend and taans, ecstatic Sant Abhang and Haveli Sangeet intensity',
  },
  {
    id: 'bombayJayashri',
    label: 'Bombay Jayashri / Sudha Ragunathan Style (Silken Modern Carnatic)',
    shortHint: 'Velvety intimate South Indian female classical with fluid gamakas',
    group: 'legendary',
    promptCue:
      'Velvety, intimate South Indian female Carnatic classical vocal inspired by Bombay Jayashri and Sudha Ragunathan traditions — silken mid-to-low register warmth, fluid meditative gamakas, tranquil temple acoustics',
  },
  {
    id: 'anupJalota',
    label: 'Anup Jalota / Jagjit Singh Style (Intimate Bhajan Samrat)',
    shortHint: 'Warm acoustic harmonium & tabla bhajan clarity with tender storytelling',
    group: 'legendary',
    promptCue:
      'Warm, velvety, conversational male devotional bhajan vocal inspired by Anup Jalota and Jagjit Singh traditions — intimate poetic lyric clarity, soft harmonium and tabla accompaniment, soothing heart-to-heart bhakti',
  },
  {
    id: 'hariharanShankar',
    label: 'Hariharan / Shankar Mahadevan Style (Power Classical & Stotra)',
    shortHint: 'Dynamic classical mastery, soaring high-energy stotra & Shiv Tandav vigour',
    group: 'legendary',
    promptCue:
      'Dynamic classical-fusion male devotional powerhouse inspired by Hariharan and Shankar Mahadevan traditions — agile sargam improvisations, soaring dramatic crescendo, crisp rapid-fire stotra & Hanuman/Shiva vigour',
  },
  {
    id: 'vaishnavaKirtan',
    label: 'Vrindavan & Vaishnava Sankirtan Style (Call-and-Response)',
    shortHint: 'Joyful lead kirtaniya + mridanga/khol & kartal congregation response',
    group: 'legendary',
    promptCue:
      'Ecstatic Vrindavan & Gaudiya Vaishnava Sankirtan vocals — passionate lead kirtaniya answered by warm devotional chorus, rising rhythmic energy with khol/dholak and brass kartals',
  },
  {
    id: 'vedicGhanapatha',
    label: 'Vedic Ghanapatha & Temple Priest Chanting',
    shortHint: 'Authentic Sanskrit swara cadence (Udatta, Anudatta, Svarita)',
    group: 'legendary',
    promptCue:
      'Authentic Vedic priest Sanskrit chanting in traditional Udatta-Anudatta-Svarita pitch cadence — deep resonant male sanctum unison, unhurried sacred pronunciation, natural stone temple reverb',
  },
  {
    id: 'folkAbhangHarikatha',
    label: 'Folk Bhakti, Varkari Abhang & Baul Devotional',
    shortHint: 'Earthy, raw spiritual sincerity with dholak, ektara & manjira warmth',
    group: 'legendary',
    promptCue:
      'Earthy, heartfelt Indian folk-devotional singing in Varkari Abhang, Meera Rajasthani, and Baul traditions — open-throated raw sincerity, rustic acoustic warmth, rhythmic clapping and manjira',
  },

  // Group 2: Core Devotional Formats (preserved for full backward compatibility)
  {
    id: 'femaleBhakti',
    label: 'Female Soulful Bhakti Solo',
    shortHint: 'Warm, expressive solo female devotional singing',
    group: 'traditional',
    promptCue: 'Soulful Female Bhakti Devotional Vocal with warm classical expression',
  },
  {
    id: 'maleClassical',
    label: 'Male Classical Devotional Solo',
    shortHint: 'Resonant expressive solo male Indian classical vocal',
    group: 'traditional',
    promptCue: 'Expressive Male Indian Classical Devotional Vocal with deep resonance',
  },
  {
    id: 'duet',
    label: 'Devotional Duet (Male & Female · Yugala Bhakti)',
    shortHint: 'Interweaving male & female Radha-Krishna / Shiva-Shakti vocal duet',
    group: 'traditional',
    promptCue:
      'Heartfelt Male and Female Devotional Duet (Yugala Bhakti) weaving tender harmonies and alternating verses',
  },
  {
    id: 'templeChorus',
    label: 'Temple Chorus & Group Kirtan',
    shortHint: 'Congregational aarti & bhajan mandali chorus',
    group: 'traditional',
    promptCue: 'Sacred Temple Chorus & Group Kirtan Vocals with uplifting evening aarti warmth',
  },
  {
    id: 'meditativeSolo',
    label: 'Soft Meditative Whisper & Dhyana Vocal',
    shortHint: 'Hushed, breathy, deeply tranquil solo for meditation & sleep',
    group: 'traditional',
    promptCue: 'Soft Meditative Contemplative Solo Vocal with hushed breathy stillness for dhyana',
  },
];

export const LEGENDARY_VOCAL_STYLES = VOCAL_STYLE_OPTIONS.filter((v) => v.group === 'legendary');
export const TRADITIONAL_VOCAL_STYLES = VOCAL_STYLE_OPTIONS.filter(
  (v) => v.group === 'traditional'
);

export function getVocalStylePrompt(id: VocalStyleId): string {
  return (
    VOCAL_STYLE_OPTIONS.find((v) => v.id === id)?.promptCue ||
    'Soulful Indian Classical Devotional Vocal'
  );
}

export function getVocalAgePrompt(id: VocalAgeId): string {
  return VOCAL_AGE_OPTIONS.find((v) => v.id === id)?.promptCue || '';
}

export function buildCombinedVocalDirection(
  styleId: VocalStyleId,
  ageId: VocalAgeId
): string {
  const styleCue = getVocalStylePrompt(styleId);
  const ageCue = getVocalAgePrompt(ageId);
  if (!ageCue) return styleCue;
  return `${ageCue}; singing style: ${styleCue}`;
}

export interface TempoGuideOption {
  value: string;
  label: string;
}

export interface TuningGuideOption {
  value: string;
  label: string;
}

export const DEFAULT_TEMPO_GUIDE =
  'Slow to medium, allowing the philosophical meaning to unfold.';

export const DEFAULT_TUNING_GUIDE =
  'Standard Carnatic pitch; no special tuning is required.';

export const TEMPO_GUIDE_OPTIONS: TempoGuideOption[] = [
  {
    value: DEFAULT_TEMPO_GUIDE,
    label: 'Slow to medium — allowing the philosophical meaning to unfold',
  },
  {
    value: 'Very slow (Ati-Vilambit), deeply meditative and unhurried with spacious breath pauses.',
    label: 'Very slow (Ati-Vilambit) — deep meditation & dhyana stillness',
  },
  {
    value: 'Slow and serene (Vilambit), ideal for Suprabhatam, dawn prayers, and lullaby devotion.',
    label: 'Slow & serene (Vilambit) — Suprabhatam & dawn devotion',
  },
  {
    value: 'Steady medium pace (Madhya Laya), flowing naturally for classic temple bhajans and kritis.',
    label: 'Steady medium (Madhya Laya) — classic flowing bhajan & kriti',
  },
  {
    value: 'Medium to brisk (Madhya–Drut), building uplifting congregational kirtan and aarti energy.',
    label: 'Medium to brisk (Madhya–Drut) — uplifting aarti & sankirtan',
  },
  {
    value: 'Brisk and energetic (Drut Laya), vigorous rhythmic drive for stotras and festive chanting.',
    label: 'Brisk & vigorous (Drut Laya) — energetic stotra & Tandav',
  },
  {
    value: 'Free unmeasured rhythm (Alap / Viruttam / Shloka meter), following poetic Sanskrit cadence.',
    label: 'Free rhythm (Alap / Viruttam / Shloka) — poetic cadence',
  },
];

export const TUNING_GUIDE_OPTIONS: TuningGuideOption[] = [
  {
    value: DEFAULT_TUNING_GUIDE,
    label: 'Standard Carnatic pitch — no special tuning is required',
  },
  {
    value: 'Carnatic Male Concert Shruti (1 to 1.5 Katta · C / C#), anchored by steady Sa–Pa–Sa tanpura.',
    label: 'Carnatic Male Shruti (1–1.5 Katta · C / C#)',
  },
  {
    value: 'Carnatic Female Concert Shruti (4.5 to 5.5 Katta · F# / G), crystal clear upper register.',
    label: 'Carnatic Female Shruti (4.5–5.5 Katta · F# / G)',
  },
  {
    value: 'Standard Hindustani Concert Pitch (C# / Kali 1 or D / Safed 2) with natural harmonic tanpura.',
    label: 'Standard Hindustani Concert Pitch (C# / D · Tanpura)',
  },
  {
    value: 'Just Intonation (Shuddha Swara / 22-Shruti alignment) for pure classical gamakas and resonance.',
    label: 'Just Intonation (Shuddha Swara · 22-Shruti)',
  },
  {
    value: '432 Hz Warm Meditative Tuning for gentle, calming devotional resonance.',
    label: '432 Hz Warm Meditative Tuning',
  },
  {
    value: '136.1 Hz Vedic Om Pitch (C# cosmic drone) for mantras and deep contemplation.',
    label: '136.1 Hz Vedic Om Pitch (Mantras & Dhyana)',
  },
];

