import type { SoundPreset } from '../types';
import type { SacredArtworkKey } from './sacredArtwork';

export interface GitaChapterShloka {
  verseRef: string;
  title: string;
  sanskrit: string;
  transliteration: string;
  meaning: string;
  reflection: string;
}

export interface GitaChapterEpisode {
  chapter: number;
  sanskritTitle: string;
  englishTitle: string;
  verseCount: number;
  yogaPath: 'Karma Yoga' | 'Bhakti Yoga' | 'Jnana Yoga' | 'Dhyana Yoga' | 'Vishwaroopa & Surrender';
  setting: string;
  artworkKey: SacredArtworkKey;
  recommendedInstrument: SoundPreset;
  episodeHeading: string;
  fullEpisode: string[];
  keyTeachings: string[];
  shlokas: GitaChapterShloka[];
}

export const BHAGAVAD_GITA_CHAPTERS: GitaChapterEpisode[] = [
  {
    chapter: 1,
    sanskritTitle: 'अर्जुनविषादयोगः',
    englishTitle: 'Arjuna Vishada Yoga · The Yoga of Arjuna’s Grief',
    verseCount: 47,
    yogaPath: 'Karma Yoga',
    setting: 'The sacred plain of Kurukshetra at dawn, between the Pandava and Kaurava hosts.',
    artworkKey: 'kurukshetra',
    recommendedInstrument: 'shankha',
    episodeHeading: 'The Blowing of the Conches & Arjuna’s Moral Collapse',
    fullEpisode: [
      'In the blind king Dhritarashtra’s court at Hastinapura, the sage-minister Sanjaya — blessed by Maharshi Vyasa with divine vision — narrates the opening moments on Dharmakshetra Kurukshetra. Duryodhana surveys the Pandava army arrayed in the Vajra formation and approaches Guru Dronacharya to stir the Kaurava warriors. Grandsire Bhishma roars like a lion and blows his conch, triggering a thunderous symphony of kettledrums, trumpets, and war horns across the plain.',
      'Across the field, Lord Shri Krishna and Arjuna stand upon a radiant white chariot yoked to four celestial steeds. Krishna sounds His conch Panchajanya, Arjuna blows Devadatta, Bhima sounds Paundra, and Yudhishthira blows Anantavijaya, shaking heaven and earth. Arjuna asks Krishna to drive the chariot into the open space between both armies so he may behold those eager for battle. Krishna brings the chariot to a halt directly before Bhishma, Drona, and the assembled kinsmen.',
      'Seeing grandfathers, teachers, uncles, cousins, and companions arrayed to kill or be killed, Arjuna is overwhelmed by compassion and sorrow. His limbs tremble, his mouth parches, his skin burns, and the mighty Gandiva bow slips from his grasp. Declaring that victory stained with the blood of kinsmen brings only ruin and the decay of family Dharma, Arjuna sinks onto the chariot seat in despair, laying down his weapons before the war has even begun.',
    ],
    keyTeachings: [
      'Honest spiritual crisis is the doorway to sacred wisdom — Arjuna’s grief opens him to become a true disciple.',
      'Attachment disguised as compassion clouds discernment when faced with difficult duty.',
      'True peace cannot be found by fleeing responsibility, but by understanding the eternal ground of action.',
    ],
    shlokas: [
      {
        verseRef: '1.1',
        title: 'The Sacred Field of Dharma',
        sanskrit:
          'धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः ।\nमामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय ॥',
        transliteration:
          'dharma-kṣetre kuru-kṣetre samavetā yuyutsavaḥ |\nmāmakāḥ pāṇḍavāś caiva kim akurvata sañjaya ||',
        meaning:
          'Dhritarashtra asked: O Sanjaya, gathered on the sacred field of Kurukshetra, the field of Dharma, eager for battle, what did my sons and the sons of Pandu do?',
        reflection:
          'Every human heart is a Dharmakshetra where selfish attachment ("my own") contends with righteous duty.',
      },
      {
        verseRef: '1.28–29',
        title: 'Arjuna’s Trembling Heart',
        sanskrit:
          'दृष्ट्वेमं स्वजनं कृष्ण युयुत्सुं समुपस्थितम् ।\nसीदन्ति मम गात्राणि मुखं च परिशुष्यति ॥',
        transliteration:
          'dṛṣṭvemaṁ svajanaṁ kṛṣṇa yuyutsuṁ samupasthitam |\nsīdanti mama gātrāṇi mukhaṁ ca pariśuṣyati ||',
        meaning:
          'O Krishna, beholding my own kinsmen assembled here eager for battle, my limbs give way and my mouth becomes completely parched.',
        reflection:
          'Emotional overwhelm is human; bringing that raw vulnerability before the Divine is the beginning of clarity.',
      },
      {
        verseRef: '1.47',
        title: 'Setting Down the Gandiva',
        sanskrit:
          'एवमुक्त्वार्जुनः सङ्ख्ये रथोपस्थ उपाविशत् ।\nविसृज्य सशरं चापं शोकसंविग्नमानसः ॥',
        transliteration:
          'evam uktvārjunaḥ saṅkhye rathopastha upāviśat |\nvisṛjya saśaraṁ cāpaṁ śoka-saṁvigna-mānasaḥ ||',
        meaning:
          'Having spoken thus on the battlefield, Arjuna cast aside his bow and arrows and sank down upon the chariot seat, his mind overwhelmed with grief.',
        reflection:
          'When ego-driven strength collapses, the space opens for higher grace and steady wisdom to enter.',
      },
    ],
  },
  {
    chapter: 2,
    sanskritTitle: 'साङ्ख्ययोगः',
    englishTitle: 'Sankhya Yoga · The Yoga of Eternal Knowledge',
    verseCount: 72,
    yogaPath: 'Jnana Yoga',
    setting: 'Upon the chariot between the two armies as Arjuna surrenders to Krishna as his Guru.',
    artworkKey: 'kurukshetra',
    recommendedInstrument: 'veena',
    episodeHeading: 'Surrender to the Guru, Immortality of the Atman & the Ideal of Sthitaprajna',
    fullEpisode: [
      'Krishna gently rebukes Arjuna’s faintheartedness as unworthy of a noble warrior, urging him to rise above petty weakness of heart. Yet Arjuna confesses that his mind is bewildered about Dharma itself: how could he shoot arrows at revered Bhishma and Drona? Folding his hands in complete humility, Arjuna stops arguing and declares, "I am Your disciple — teach me, who have taken refuge in You."',
      'Smiling gently between the two armies, Lord Krishna begins the immortal discourse of the Bhagavad Gita. He reveals the highest truth of Sankhya: the wise grieve neither for the living nor the dead, for the indwelling Atman is unborn, eternal, indestructible, and untouched by fire, water, wind, or weapons. Just as a person casts off worn-out garments to put on new ones, the embodied Soul transitions smoothly across bodies.',
      'From eternal knowledge, Krishna bridges seamlessly into Karma Yoga — the art of acting without bondage. Perform your prescribed duty wholeheartedly, He teaches, without clinging to fruits or slipping into inaction. When Arjuna asks how a person of steady wisdom (Sthitaprajna) walks, speaks, and sits, Krishna paints the serene portrait of one unshaken by sorrow or craving, absorbing desires like the vast ocean absorbs rivers while remaining calm and unmoved.',
    ],
    keyTeachings: [
      'The true Self (Atman) is never born and never dies; bodies change like garments.',
      'You hold sovereignty over your effort, never over anxious attachment to outcomes.',
      'Equanimity in gain and loss, praise and blame, is the living hallmark of Yoga.',
    ],
    shlokas: [
      {
        verseRef: '2.7',
        title: 'Arjuna’s Surrender as Disciple',
        sanskrit:
          'कार्पण्यदोषोपहतस्वभावः पृच्छामि त्वां धर्मसम्मूढचेताः ।\nयच्छ्रेयः स्यान्निश्चितं ब्रूहि तन्मे शिष्यस्तेऽहं शाधि मां त्वां प्रपन्नम् ॥',
        transliteration:
          'kārpaṇya-doṣopahata-svabhāvaḥ pṛcchāmi tvāṁ dharma-sammūḍha-cetāḥ |\nyac chreyaḥ syān niścitaṁ brūhi tan me śiṣyas te’haṁ śādhi māṁ tvāṁ prapannam ||',
        meaning:
          'My nature overwhelmed by faintheartedness and my mind confused regarding Dharma, I ask You: tell me decisively what is truly good for me. I am Your disciple; instruct me, who have surrendered to You.',
        reflection:
          'True learning begins the moment we trade prideful certainty for humble receptivity.',
      },
      {
        verseRef: '2.20',
        title: 'The Unborn, Eternal Atman',
        sanskrit:
          'न जायते म्रियते वा कदाचिन्नायं भूत्वा भविता वा न भूयः ।\nअजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे ॥',
        transliteration:
          'na jāyate mriyate vā kadācin nāyaṁ bhūtvā bhavitā vā na bhūyaḥ |\najo nityaḥ śāśvato’yaṁ purāṇo na hanyate hanyamāne śarīre ||',
        meaning:
          'The Soul is never born, nor does It ever die; having come into being, It never ceases to be. Unborn, eternal, permanent, and primeval, It is not slain when the body is slain.',
        reflection:
          'Remembering your deathless nature dissolves existential fear and steadies every decision.',
      },
      {
        verseRef: '2.47',
        title: 'The Golden Law of Karma Yoga',
        sanskrit:
          'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥',
        transliteration:
          'karmaṇy evādhikāras te mā phaleṣu kadācana |\nmā karma-phala-hetur bhūr mā te saṅgo’stv akarmaṇi ||',
        meaning:
          'You have a right to action alone, never to its fruits. Let not the fruit of action be your motive, nor let your attachment be to inaction.',
        reflection:
          'Pour complete excellence into the present task and release the outcome into the hands of Dharma.',
      },
    ],
  },
  {
    chapter: 3,
    sanskritTitle: 'कर्मयोगः',
    englishTitle: 'Karma Yoga · The Yoga of Selfless Action',
    verseCount: 43,
    yogaPath: 'Karma Yoga',
    setting: 'Dialogue deepens as Arjuna asks why he must fight if knowledge is superior to action.',
    artworkKey: 'vedaYajna',
    recommendedInstrument: 'tabla',
    episodeHeading: 'Action as Cosmic Yajna, Leadership by Example & Conquering Desire',
    fullEpisode: [
      'Puzzled by Krishna’s simultaneous praise of wisdom and action, Arjuna asks plainly: "If You consider knowledge superior to action, why are You urging me into this terrible battle?" Krishna clarifies that from the beginning of creation, two harmonious paths have existed — Jnana Yoga for the contemplative and Karma Yoga for the active — yet no embodied being can remain without action even for a single instant.',
      'Krishna unveils the sacred wheel of cosmic interdependence (Yajna Chakra): rains nourish food, food sustains beings, and selfless offering (Yajna) sustains cosmic harmony. He invokes King Janaka, who attained perfection through righteous governance, and declares that even the Lord Himself works tirelessly to uphold the worlds — for whatever noble leaders do, humanity follows (Lokasangraha).',
      'When Arjuna asks what unseen force compels people to commit wrong even against their better judgment, Krishna identifies it unmistakably: selfish desire (Kama) and its twin, anger (Krodha), born of Rajas. Like smoke veiling fire or dust clouding a mirror, desire obscures native wisdom. By mastering the senses first and anchoring the intellect in the higher Self, the seeker conquers this formidable inner enemy.',
    ],
    keyTeachings: [
      'Work offered for the welfare of all (Lokasangraha) purifies the heart into a temple.',
      'Better is one’s own authentic duty (Svadharma), even imperfectly done, than imitating another’s path.',
      'Selfless dedication transforms ordinary labor into sacred Yajna.',
    ],
    shlokas: [
      {
        verseRef: '3.19',
        title: 'Attaining the Supreme Through Detached Action',
        sanskrit:
          'तस्मादसक्तः सततं कार्यं कर्म समाचर ।\nअसक्तो ह्याचरन्कर्म परमाप्नोति पूरुषः ॥',
        transliteration:
          'tasmād asaktaḥ satataṁ kāryaṁ karma samācara |\nasakto hy ācaran karma param āpnoti pūruṣaḥ ||',
        meaning:
          'Therefore, constantly perform your rightful duty without attachment; for by acting without selfish clinging, a person attains the Supreme.',
        reflection:
          'Freedom does not require escaping the world; it flowers through unselfish action inside the world.',
      },
      {
        verseRef: '3.21',
        title: 'The Responsibility of Noble Example',
        sanskrit:
          'यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः ।\nस यत्प्रमाणं कुरुते लोकस्तदनुवर्तते ॥',
        transliteration:
          'yad yad ācarati śreṣṭhas tat tad evetaro janaḥ |\nsa yat pramāṇaṁ kurute lokas tad anuvartate ||',
        meaning:
          'Whatever a noble person does, others follow; whatever standard they establish, the world walks by it.',
        reflection:
          'Integrity in private and public action silently uplifts everyone watching.',
      },
      {
        verseRef: '3.35',
        title: 'The Dignity of Svadharma',
        sanskrit:
          'श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात् ।\nस्वधर्मे निधनं श्रेयः परधर्मो भयावहः ॥',
        transliteration:
          'śreyān sva-dharmo viguṇaḥ para-dharmāt sv-anuṣṭhitāt |\nsva-dharme nidhanaṁ śreyaḥ para-dharmo bhayāvahaḥ ||',
        meaning:
          'Better is one’s own duty, though imperfectly performed, than the duty of another well executed. Even death in one’s own Dharma is blessed; another’s path invites peril.',
        reflection:
          'Honor your authentic calling and inner nature rather than living someone else’s borrowed script.',
      },
    ],
  },
  {
    chapter: 4,
    sanskritTitle: 'ज्ञानकर्मसंन्यासयोगः',
    englishTitle: 'Jnana Karma Sannyasa Yoga · Wisdom & Divine Incarnation',
    verseCount: 42,
    yogaPath: 'Jnana Yoga',
    setting: 'Krishna unveils His timeless lineage and the mystery of Divine Avatars.',
    artworkKey: 'vishwaroopam',
    recommendedInstrument: 'veena',
    episodeHeading: 'The Eternal Lineage, the Avatar Promise & the Fire of Knowledge',
    fullEpisode: [
      'Krishna reveals a breathtaking secret: this imperishable Yoga was first taught by Him to Vivasvan, the Sun God, who passed it to Manu and the royal sage Ikshvaku, until it faded with the passage of long ages. Astonished, Arjuna asks how Krishna — born in the present era — could have instructed the ancient Sun God. Krishna replies that both of them have lived through countless births; Arjuna has forgotten them, while the Lord remembers all.',
      'Then rings forth one of the most cherished declarations in all scripture: whenever Dharma declines and unrighteousness rises, the unborn, changeless Lord manifests Himself age after age to protect the virtuous, neutralize destructive forces, and re-establish righteousness. Knowing the divine mystery of the Lord’s birth and action liberates the seeker from rebirth.',
      'Krishna explains how wise souls see stillness inside intense activity and dynamic wisdom inside silence. Every disciplined offering — of breath, senses, wealth, austerity, or study — becomes a sacred Yajna when offered into Brahman. Above all stands the Yajna of Knowledge (Jnana Yajna): like a blazing fire turning firewood to ashes, true insight burns away karmic bondage and carries even the heaviest heart safely across the ocean of sorrow.',
    ],
    keyTeachings: [
      'Divine grace intervenes in history whenever Dharma is threatened (Sambhavami Yuge Yuge).',
      'True renunciation is inner non-doership, seeing Brahman in the offering, the offerer, and the goal.',
      'Approach the realized with reverence, inquiry, and service; wisdom burns away all doubt.',
    ],
    shlokas: [
      {
        verseRef: '4.7–8',
        title: 'The Promise of the Divine Avatar',
        sanskrit:
          'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥\nपरित्राणाय साधूनां विनाशाय च दुष्कृताम् ।\nधर्मसंस्थापनार्थाय सम्भवामि युगे युगे ॥',
        transliteration:
          'yadā yadā hi dharmasya glānir bhavati bhārata |\nabhyutthānam adharmasya tadātmānaṁ sṛjāmy aham ||\nparitrāṇāya sādhūnāṁ vināśāya ca duṣkṛtām |\ndharma-saṁsthāpanārthāya sambhavāmi yuge yuge ||',
        meaning:
          'Whenever Dharma declines and Adharma rises, O Bharata, I manifest Myself. For the protection of the good, the destruction of evil, and the firm re-establishment of Dharma, I appear age after age.',
        reflection:
          'Cosmic order is never abandoned; aligning with truth places us in harmony with the restoring power of grace.',
      },
      {
        verseRef: '4.24',
        title: 'Brahmarpanam · Seeing Brahman in Every Offering',
        sanskrit:
          'ब्रह्मार्पणं ब्रह्म हविर्ब्रह्माग्नौ ब्रह्मणा हुतम् ।\nब्रह्मैव तेन गन्तव्यं ब्रह्मकर्मसमाधिना ॥',
        transliteration:
          'brahmārpaṇaṁ brahma havir brahmāgnau brahmaṇā hutam |\nbrahmaiva tena gantavyaṁ brahma-karma-samādhinā ||',
        meaning:
          'The ladle is Brahman, the oblation is Brahman, offered by Brahman into the fire of Brahman; Brahman alone is attained by one absorbed in seeing every act as Brahman.',
        reflection:
          'Chanted traditionally before meals, this verse sanctifies even daily nourishment into worship.',
      },
      {
        verseRef: '4.38',
        title: 'Nothing Purifies Like Wisdom',
        sanskrit:
          'न हि ज्ञानेन सदृशं पवित्रमिह विद्यते ।\nतत्स्वयं योगसंसिद्धः कालेनात्मनि विन्दति ॥',
        transliteration:
          'na hi jñānena sadṛśaṁ pavitram iha vidyate |\ntat svayaṁ yoga-saṁsiddhaḥ kālenātmani vindati ||',
        meaning:
          'Verily, there is nothing in this world as purifying as spiritual wisdom. One perfected in Yoga discovers that illumination within oneself in due time.',
        reflection:
          'Patient practice matures silently until clarity dawns from within.',
      },
    ],
  },
  {
    chapter: 5,
    sanskritTitle: 'कर्मसंन्यासयोगः',
    englishTitle: 'Karma Sannyasa Yoga · Renunciation & Selfless Action',
    verseCount: 29,
    yogaPath: 'Karma Yoga',
    setting: 'Arjuna asks Krishna to choose definitively between renouncing work and practicing Karma Yoga.',
    artworkKey: 'upanishads',
    recommendedInstrument: 'bansuri',
    episodeHeading: 'The Lotus Leaf Unstained by Water & the Equal Vision of the Sage',
    fullEpisode: [
      'Hearing Krishna praise both renunciation of actions (Sannyasa) and active Yoga, Arjuna asks which single path is truly superior. Krishna answers clearly: both lead to supreme liberation, yet Karma Yoga — selfless action in the world — is easier, safer, and nobler for most seekers than outward withdrawal without inner maturity.',
      'A true renunciate, Krishna explains, is not someone who merely abandons fires or duties, but one who neither hates nor craves, free from dualities. One who dedicates every action to Brahman without attachment remains untouched by sin or anxiety, just as a shimmering lotus leaf resting upon a pond is never wetted by the water beneath it.',
      'In luminous verses, Krishna describes the enlightened sage’s equal vision (Samadarshana): seeing the exact same indwelling Divinity in a learned humble scholar, a cow, an elephant, a dog, and an outcaste. Concluding the chapter, He offers the "Peace Formula" (Shanti Sutra): knowing the Lord as the ultimate recipient of all sacrifices, the sovereign ruler of all worlds, and the selfless friend of every living being brings unshakable peace.',
    ],
    keyTeachings: [
      'Live in the world like a lotus leaf upon water — fully engaged, yet unstained by clinging.',
      'Equal vision recognizes the same sacred Consciousness across every creature.',
      'Peace flowers when we recognize the Divine as the dear friend (Suhrid) of all beings.',
    ],
    shlokas: [
      {
        verseRef: '5.10',
        title: 'Like a Lotus Leaf Upon Water',
        sanskrit:
          'ब्रह्मण्याधाय कर्माणि सङ्गं त्यक्त्वा करोति यः ।\nलिप्यते न स पापेन पद्मपत्रमिवाम्भसा ॥',
        transliteration:
          'brahmaṇy ādhāya karmāṇi saṅgaṁ tyaktvā karoti yaḥ |\nlipyate na sa pāpena padma-patram ivāmbhasā ||',
        meaning:
          'One who performs actions offering them to Brahman and abandoning selfish attachment is untouched by sin, just as a lotus leaf remains untouched by water.',
        reflection:
          'Detachment is not coldness; it is the purity that lets you serve wholeheartedly without inner residue.',
      },
      {
        verseRef: '5.18',
        title: 'The Equal Vision of the Wise',
        sanskrit:
          'विद्याविनयसम्पन्ने ब्राह्मणे गवि हस्तिनि ।\nशुनि चैव श्वपाके च पण्डिताः समदर्शिनः ॥',
        transliteration:
          'vidyā-vinaya-sampanne brāhmaṇe gavi hastini |\nśuni caiva śvapāke ca paṇḍitāḥ sama-darśinaḥ ||',
        meaning:
          'The truly wise see with equal vision a learned and humble scholar, a cow, an elephant, a dog, and an outcaste.',
        reflection:
          'True spirituality dissolves hierarchy and awakens reverence for every spark of life.',
      },
      {
        verseRef: '5.29',
        title: 'The Great Peace Formula',
        sanskrit:
          'भोक्तारं यज्ञतपसां सर्वलोकमहेश्वरम् ।\nसुहृदं सर्वभूतानां ज्ञात्वा मां शान्तिमृच्छति ॥',
        transliteration:
          'bhoktāraṁ yajña-tapasāṁ sarva-loka-maheśvaram |\nsuhṛdaṁ sarva-bhūtānāṁ jñātvā māṁ śāntim ṛcchati ||',
        meaning:
          'Knowing Me as the enjoyer of all sacrifices and austerities, the Supreme Lord of all worlds, and the selfless friend of all beings, one attains lasting peace.',
        reflection:
          'When you trust that the universe is held by a compassionate friend, restless striving softens into peace.',
      },
    ],
  },
  {
    chapter: 6,
    sanskritTitle: 'आत्मसंयमयोगः',
    englishTitle: 'Dhyana Yoga · The Yoga of Meditation & Mind Mastery',
    verseCount: 47,
    yogaPath: 'Dhyana Yoga',
    setting: 'Krishna teaches the inner science of posture, moderation, stillness, and steadying the restless mind.',
    artworkKey: 'upanishadDhyana',
    recommendedInstrument: 'om',
    episodeHeading: 'Befriending the Mind, the Unflickering Lamp & the Assurance to Every Seeker',
    fullEpisode: [
      'Krishna opens the chapter on meditation by declaring a timeless psychological law: "Let a person uplift the self by the self; let one never degrade the self. For the mind alone is one’s truest friend, and the mind alone can be one’s fiercest enemy." One who has mastered the restless mind remains serene through heat and cold, honor and dishonor.',
      'With gentle precision, Krishna guides the practice of Dhyana: choose a clean, quiet seat neither too high nor too low, keep spine, neck, and head steady, and practice moderation in eating, sleeping, working, and rest. In deep absorption, the mind becomes as calm as the flame of a lamp sheltered in a windless place, tasting an inner joy beyond the senses that no sorrow can shake.',
      'Arjuna voices the honest struggle of every meditator throughout history: "O Krishna, the mind is restless, turbulent, stubborn, and as difficult to restrain as the wind!" Krishna agrees warmly — yes, the mind is restless — yet assures Arjuna it can surely be steadied through patient Practice (Abhyasa) and Non-attachment (Vairagya). And when Arjuna asks what happens to a sincere seeker who falls short before perfection, Krishna gives one of the Gita’s tenderest promises: no spiritual effort is ever lost; the seeker continues smoothly forward until reaching the supreme goal.',
    ],
    keyTeachings: [
      'Yoga is harmony and balance — moderation in nourishment, work, recreation, and rest.',
      'A restless mind is tamed not by harsh force, but by steady practice (Abhyasa) and gentle letting go (Vairagya).',
      'No sincere step on the spiritual path is ever wasted or lost.',
    ],
    shlokas: [
      {
        verseRef: '6.5',
        title: 'Uplift Yourself by Yourself',
        sanskrit:
          'उद्धरेदात्मनात्मानं नात्मानमवसादयेत् ।\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ॥',
        transliteration:
          'uddhared ātmanātmānaṁ nātmānam avasādayet |\nātmaiva hy ātmano bandhur ātmaiva ripur ātmanaḥ ||',
        meaning:
          'Let a person uplift oneself by one’s own self, and never degrade oneself; for the self alone is one’s friend, and the self alone is one’s enemy.',
        reflection:
          'Self-compassion paired with inner discipline turns your own mind into your strongest ally.',
      },
      {
        verseRef: '6.19',
        title: 'The Flame in a Windless Place',
        sanskrit:
          'यथा दीपो निवातस्थो नेङ्गते सोपमा स्मृता ।\nयोगिनो यतचित्तस्य युञ्जतो योगमात्मनः ॥',
        transliteration:
          'yathā dīpo nivāta-stho neṅgate sopamā smṛtā |\nyogino yata-cittasya yuñjato yogam ātmanaḥ ||',
        meaning:
          'Just as a lamp in a windless place does not flicker, so is the disciplined mind of a Yogi absorbed in meditation upon the Self.',
        reflection:
          'Stillness is not emptiness; it is steady, luminous presence.',
      },
      {
        verseRef: '6.35',
        title: 'Taming the Mind Through Abhyasa & Vairagya',
        sanskrit:
          'असंशयं महाबाहो मनो दुर्निग्रहं चलम् ।\nअभ्यासेन तु कौन्तेय वैराग्येण च गृह्यते ॥',
        transliteration:
          'asaṁśayaṁ mahā-bāho mano durnigrahaṁ calam |\nabhyāsena tu kaunteya vairāgyeṇa ca gṛhyate ||',
        meaning:
          'Undoubtedly, O mighty-armed Arjuna, the mind is restless and difficult to restrain; yet by consistent practice and detachment, O son of Kunti, it is surely mastered.',
        reflection:
          'Every time you gently bring wandering attention back to the sacred, you strengthen inner freedom.',
      },
    ],
  },
  {
    chapter: 7,
    sanskritTitle: 'ज्ञानविज्ञानयोगः',
    englishTitle: 'Jnana Vijnana Yoga · Wisdom & Realized Experience',
    verseCount: 30,
    yogaPath: 'Bhakti Yoga',
    setting: 'The middle six chapters (Bhakti Shatkam) begin as Krishna reveals His immanent presence throughout creation.',
    artworkKey: 'vishnuShesha',
    recommendedInstrument: 'bansuri',
    episodeHeading: 'Pearls Strung on a Single Thread & the Four Kinds of Devotees',
    fullEpisode: [
      'Transitioning from individual discipline to cosmic devotion, Krishna promises to reveal both theoretical Knowledge (Jnana) and direct Experiential Realization (Vijnana), knowing which nothing else remains to be known. He explains His twofold Prakriti: the lower eightfold material nature (earth, water, fire, air, ether, mind, intellect, and ego) and the higher living consciousness that sustains the entire universe.',
      'In radiant poetic images, Krishna reveals Himself woven intimately through all existence: He is the pure taste in water, the radiance of the sun and moon, the sacred syllable Om in all the Vedas, the sound in space, the fragrance in earth, the brilliance in fire, and the intelligence of the wise. Everything in creation rests upon Him like gleaming pearls strung upon an unseen golden thread.',
      'Although the three Gunas of Maya weave a captivating veil, Krishna assures Arjuna that those who take refuge in Him cross easily beyond illusion. He warmly welcomes four types of noble seekers — the distressed, the curious seeker of truth, the seeker of worldly fulfillment, and the wise sage — declaring that while all four are noble, the wise devotee who sees Vasudeva everywhere is His very own Self.',
    ],
    keyTeachings: [
      'The Divine is not distant from nature, but its living taste, light, fragrance, and unifying thread.',
      'Devotion welcomes seekers at every stage — whether turning to God in sorrow, wonder, need, or wisdom.',
      'The summit of realization is beholding Vasudeva present in all beings (Vasudevah Sarvam Iti).',
    ],
    shlokas: [
      {
        verseRef: '7.7',
        title: 'Pearls Strung Upon a Thread',
        sanskrit:
          'मत्तः परतरं नान्यत्किञ्चिदस्ति धनञ्जय ।\nमयि सर्वमिदं प्रोतं सूत्रे मणिगणा इव ॥',
        transliteration:
          'mattaḥ parataraṁ nānyat kiñcid asti dhanañjaya |\nmayi sarvam idaṁ protaṁ sūtre maṇi-gaṇā iva ||',
        meaning:
          'There is nothing higher than Me, O Dhananjaya. All this universe is strung upon Me like clusters of pearls upon a thread.',
        reflection:
          'Beneath the surface diversity of life runs one unbroken golden thread of Divinity.',
      },
      {
        verseRef: '7.14',
        title: 'Crossing the Ocean of Maya',
        sanskrit:
          'दैवी ह्येषा गुणमयी मम माया दुरत्यया ।\nमामेव ये प्रपद्यन्ते मायामेतां तरन्ति ते ॥',
        transliteration:
          'daivī hy eṣā guṇa-mayī mama māyā duratyayā |\nmām eva ye prapadyante māyām etāṁ taranti te ||',
        meaning:
          'This divine Maya of Mine, woven of the three Gunas, is indeed difficult to cross; yet those who take refuge in Me alone easily cross beyond this illusion.',
        reflection:
          'Humility and trust accomplish gracefully what ego-effort struggles to force.',
      },
      {
        verseRef: '7.19',
        title: 'Vasudeva Is Everything',
        sanskrit:
          'बहूनां जन्मनामन्ते ज्ञानवान्मां प्रपद्यते ।\nवासुदेवः सर्वमिति स महात्मा सुदुर्लभः ॥',
        transliteration:
          'bahūnāṁ janmanām ante jñānavān māṁ prapadyate |\nvāsudevaḥ sarvam iti sa mahātmā sudurlabhaḥ ||',
        meaning:
          'At the end of many births, the wise person takes refuge in Me, realizing that Vasudeva is all that exists; such a great soul is exceedingly rare.',
        reflection:
          'Practice seeing the sacred presence smiling back through every person and moment today.',
      },
    ],
  },
  {
    chapter: 8,
    sanskritTitle: 'अक्षरब्रह्मयोगः',
    englishTitle: 'Akshara Brahma Yoga · The Yoga of the Imperishable Absolute',
    verseCount: 28,
    yogaPath: 'Dhyana Yoga',
    setting: 'Arjuna asks seven penetrating questions about Brahman, Karma, and the moment of departure.',
    artworkKey: 'suryaChariot',
    recommendedInstrument: 'om',
    episodeHeading: 'Remembering the Lord Always & Cosmic Cycles of Day and Night',
    fullEpisode: [
      'Arjuna asks seven crisp, foundational questions: What is Brahman? What is Adhyatma? What is Karma? What is Adhibhuta, Adhidaiva, and Adhiyajna? And how is the Lord known at the final hour of life? Krishna answers each clearly: Brahman is the Supreme Imperishable, Adhyatma is one’s own essential nature, Karma is the creative force bringing beings forth, and the Lord Himself abides as Adhiyajna within every body.',
      'Addressing the sacred mystery of life’s final breath, Krishna explains a profound law of consciousness: whatever state of being a person remembers at the moment of departure, that very state they attain — because final remembrance reflects the deepest habit of a lifetime. Therefore, Krishna urges Arjuna: "At all times remember Me, and fight!" Do not wait until the end of life to cultivate remembrance; weave steady devotion into daily duty right now.',
      'Krishna then opens a sweeping cosmic vista of Brahma’s Day and Night — a thousand Mahayugas of cosmic manifestation followed by a thousand Mahayugas of quiet rest — pointing beyond all cycles of creation and dissolution to the supreme Unmanifest Abode (Param Dhama), attained through unbroken love and absorption in the single sacred syllable Om.',
    ],
    keyTeachings: [
      'What we dwell upon daily shapes our character and our ultimate destination.',
      'Spirituality is not postponed for retirement — remember the Divine at all times while fulfilling your duties.',
      'Beyond the vast rise and rest of cosmic epochs shines the Imperishable Abode of peace.',
    ],
    shlokas: [
      {
        verseRef: '8.6',
        title: 'The Law of Final Remembrance',
        sanskrit:
          'यं यं वापि स्मरन्भावं त्यजत्यन्ते कलेवरम् ।\nतं तमेवैति कौन्तेय सदा तद्भावभावितः ॥',
        transliteration:
          'yaṁ yaṁ vāpi smaran bhāvaṁ tyajaty ante kalevaram |\ntaṁ tam evaiti kaunteya sadā tad-bhāva-bhāvitaḥ ||',
        meaning:
          'Whatever state of being one remembers upon leaving the body at the end, O son of Kunti, to that very state one goes, shaped by constant absorption in that thought.',
        reflection:
          'Every repeated thought today quietly writes the melody of your inner future.',
      },
      {
        verseRef: '8.7',
        title: 'Remember Me & Fulfill Your Duty',
        sanskrit:
          'तस्मात्सर्वेषु कालेषु मामनुस्मर युध्य च ।\nमय्यर्पितमनोबुद्धिर्मामेवैष्यस्यसंशयम् ॥',
        transliteration:
          'tasmāt sarveṣu kāleṣu mām anusmara yudhya ca |\nmayy arpita-mano-buddhir mām evaiṣyasy asaṁśayam ||',
        meaning:
          'Therefore, at all times remember Me and fight; with mind and intellect dedicated to Me, you shall surely come to Me without doubt.',
        reflection:
          'Keep your hands active in your responsibilities and your heart anchored in remembrance.',
      },
      {
        verseRef: '8.13',
        title: 'Uttering the Sacred Syllable Om',
        sanskrit:
          'ओमित्येकाक्षरं ब्रह्म व्याहरन्मामनुस्मरन् ।\nयः प्रयाति त्यजन्देहं स याति परमां गतिम् ॥',
        transliteration:
          'om ity ekākṣaraṁ brahma vyāharan mām anusmaran |\nyaḥ prayāti tyajan dehaṁ sa yāti paramāṁ gatim ||',
        meaning:
          'Uttering the single-syllable Brahman, Om, and remembering Me as one departs from the body, that soul attains the Supreme Goal.',
        reflection:
          'Chanting Om gathers scattered awareness into luminous stillness.',
      },
    ],
  },
  {
    chapter: 9,
    sanskritTitle: 'राजविद्याराजगुह्ययोगः',
    englishTitle: 'Raja Vidya Raja Guhya Yoga · Sovereign Wisdom & Unconditional Grace',
    verseCount: 34,
    yogaPath: 'Bhakti Yoga',
    setting: 'Krishna shares the Royal Secret of intimate, accessible devotion open to every human being.',
    artworkKey: 'venkateswara',
    recommendedInstrument: 'bansuri',
    episodeHeading: 'Yoga-Kshema Promise & the Offering of a Leaf, Flower, Fruit, or Water',
    fullEpisode: [
      'Addressing Arjuna as one free from envy and cynicism, Krishna unveils the "Sovereign Knowledge and Sovereign Secret" (Raja Vidya, Raja Guhya) — directly experienceable, righteous, joyful to practice, and imperishable. Like the mighty wind moving endlessly within boundless space without ever staining space, all beings abide in the Lord, while He remains transcendent and completely free.',
      'Then come two of the most beloved promises of divine tenderness in all world literature. First, for devotees who worship Him with steady, undivided heart, Krishna pledges: "I Myself carry what they need and protect what they have" (Yoga-Kshema). Second, dismantling every barrier of wealth or status, He declares that even a simple leaf, a single flower, a fruit, or a spoonful of water offered with pure devotion is lovingly accepted by Him.',
      'Extending boundless grace to all humanity without exception, Krishna declares Himself utterly impartial to every creature yet intimately present within anyone who turns toward Him in love. Even one who has stumbled badly in the past quickly becomes righteous upon resolving to love the Divine wholeheartedly — "Declare boldly, O Arjuna, that My devotee never perishes."',
    ],
    keyTeachings: [
      'God looks at the sincerity of the heart, not the cost of the offering — a leaf or drop of water suffices.',
      'The Divine carries the burdens and safeguards the welfare (Yoga-Kshema) of trusting hearts.',
      'No past mistake disqualifies anyone from turning back to grace.',
    ],
    shlokas: [
      {
        verseRef: '9.22',
        title: 'The Promise of Yoga-Kshema',
        sanskrit:
          'अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते ।\nतेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम् ॥',
        transliteration:
          'ananyāś cintayanto māṁ ye janāḥ paryupāsate |\nteṣāṁ nityābhiyuktānāṁ yoga-kṣemaṁ vahāmy aham ||',
        meaning:
          'For those who worship Me with undivided devotion, ever steadfast in remembrance, I personally provide what they lack and preserve what they have.',
        reflection:
          'Trusting the Lord frees the heart from anxious hoarding and awakens fearless generosity.',
      },
      {
        verseRef: '9.26',
        title: 'A Leaf, a Flower, a Fruit, or Water',
        sanskrit:
          'पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति ।\nतदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥',
        transliteration:
          'patraṁ puṣpaṁ phalaṁ toyaṁ yo me bhaktyā prayacchati |\ntad ahaṁ bhakty-upahṛtam aśnāmi prayatātmanaḥ ||',
        meaning:
          'Whoever offers Me with devotion a leaf, a flower, a fruit, or water — that offering of love from a pure heart I lovingly accept.',
        reflection:
          'Simple, sincere gratitude offered each morning is the richest temple worship.',
      },
      {
        verseRef: '9.27',
        title: 'Turning All Life Into Sacred Offering',
        sanskrit:
          'यत्करोषि यदश्नासि यज्जुहोषि ददासि यत् ।\nयत्तपस्यसि कौन्तेय तत्कुरुष्व मदर्पणम् ॥',
        transliteration:
          'yat karoṣi yad aśnāsi yaj juhoṣi dadāsi yat |\nyat tapasyasi kaunteya tat kuruṣva mad-arpaṇam ||',
        meaning:
          'Whatever you do, whatever you eat, whatever you offer in sacrifice, whatever you give in charity, and whatever austerity you practice, O Kaunteya, do that as an offering to Me.',
        reflection:
          'Every ordinary act — cooking, studying, speaking kindly — becomes worship when dedicated to the Divine.',
      },
    ],
  },
  {
    chapter: 10,
    sanskritTitle: 'विभूतियोगः',
    englishTitle: 'Vibhuti Yoga · The Yoga of Divine Glories',
    verseCount: 42,
    yogaPath: 'Bhakti Yoga',
    setting: 'Awed by Krishna’s words, Arjuna begs to hear how he can perceive Divine radiance across creation.',
    artworkKey: 'rama',
    recommendedInstrument: 'veena',
    episodeHeading: 'The Four Seed Verses (Chatuhshloki Gita) & Glimpses of Divine Splendor',
    fullEpisode: [
      'Deeply moved, Krishna shares the renowned Chatuhshloki Gita (verses 10.8–10.11) — the four seed verses summarizing the entire scripture. Realizing that the Lord is the source of all creation, wise devotees converse happily about Him, enlightening one another, and to those united in steady love, Krishna Himself lights the shining lamp of wisdom within their hearts to dispel all darkness.',
      'Filled with wonder, Arjuna acclaims Krishna as Parabrahman, the Supreme Abode, and asks Him to describe His divine glories (Vibhutis) so he may contemplate the Lord wherever beauty, majesty, or power appears in the world. Smiling, Krishna notes that His manifestations are infinite, yet offers a dazzling garland of sacred emblems across the cosmos.',
      'Among the Vedas, He is the melodic Samaveda; among luminaries, the radiant Sun; among mountains, the Himalayas; among trees, the sacred Ashvattha; among rivers, the purifying Ganga; among letters, the primal vowel "A"; among seasons, blossoming spring; among warriors, Rama; among Pandavas, Arjuna Himself; and among sages, Vyasa. Summarizing all grandeur in one unforgettable verse, Krishna declares that every spark of splendor, beauty, or strength anywhere in the universe is born of a single fraction of His radiance.',
    ],
    keyTeachings: [
      'Devotion and wisdom are partners — love draws forth the inner lamp of Buddhi Yoga.',
      'Whatever fills you with awe in nature, art, music, or courage is a window into Divine glory.',
      'The entire universe is upheld by a single spark of infinite Consciousness.',
    ],
    shlokas: [
      {
        verseRef: '10.10–11',
        title: 'Lighting the Shining Lamp of Wisdom',
        sanskrit:
          'तेषां सततयुक्तानां भजतां प्रीतिपूर्वकम् ।\nददामि बुद्धियोगं तं येन मामुपयान्ति ते ॥',
        transliteration:
          'teṣāṁ satata-yuktānāṁ bhajatāṁ prīti-pūrvakam |\ndadāmi buddhi-yogaṁ taṁ yena mām upayānti te ||',
        meaning:
          'To those who are ever steadfast and worship Me with love, I bestow the Yoga of discerning wisdom, by which they come unto Me.',
        reflection:
          'Devotion never asks you to abandon intelligence; it illuminates intelligence from within.',
      },
      {
        verseRef: '10.20',
        title: 'The Self Seated in Every Heart',
        sanskrit:
          'अहमात्मा गुडाकेश सर्वभूताशयस्थितः ।\nअहमादिश्च मध्यं च भूतानामन्त एव च ॥',
        transliteration:
          'aham ātmā guḍākeśa sarva-bhūtāśaya-sthitaḥ |\naham ādiś ca madhyaṁ ca bhūtānām anta eva ca ||',
        meaning:
          'I am the Self, O Gudakesha, seated in the hearts of all beings; I am the beginning, the middle, and also the end of all creatures.',
        reflection:
          'The sanctuary you search for afar is quietly beating inside your own heart.',
      },
      {
        verseRef: '10.41',
        title: 'Every Spark of Beauty Reflects the Divine',
        sanskrit:
          'यद्यद्विभूतिमत्सत्त्वं श्रीमदूर्जितमेव वा ।\nतत्तदेवावगच्छ त्वं मम तेजोंऽशसम्भवम् ॥',
        transliteration:
          'yad yad vibhūtimat sattvaṁ śrīmad ūrjitam eva vā |\ntat tad evāvagaccha tvaṁ mama tejo’ṁśa-sambhavam ||',
        meaning:
          'Whatever being is endowed with glory, grace, or radiant strength, know that to be sprung from a fraction of My splendor.',
        reflection:
          'Let every sunrise, melody, and act of kindness remind you of its infinite Source.',
      },
    ],
  },
  {
    chapter: 11,
    sanskritTitle: 'विश्वरूपदर्शनयोगः',
    englishTitle: 'Vishwaroopa Darshana Yoga · The Vision of the Cosmic Form',
    verseCount: 55,
    yogaPath: 'Vishwaroopa & Surrender',
    setting: 'The dramatic climax of the Gita — Krishna grants Arjuna divine eyes to behold the entire universe in one Form.',
    artworkKey: 'vishwaroopam',
    recommendedInstrument: 'shankha',
    episodeHeading: 'Radiance of a Thousand Suns & Becoming an Instrument of Dharma',
    fullEpisode: [
      'Hearing of Krishna’s immanent glories, Arjuna asks with trembling reverence: "If You deem me able to behold it, O Master of Yoga, reveal to me Your imperishable Cosmic Form!" Because mortal eyes cannot bear infinite reality, Krishna blesses Arjuna with Divine Vision (Divya Chakshu) and unveils His breathtaking Vishwaroopam right there upon the field of Kurukshetra.',
      'Sanjaya reports in awe that if the brilliance of a thousand suns burst simultaneously into the sky, it might barely approach the radiance of that Supreme Form. Within the single body of the Lord, Arjuna beholds the entire universe with all its galaxies, gods, sages, Brahma upon the lotus, luminous garlands, and infinite arms and eyes — yet also the awesome, fiery jaws of Cosmic Time (Kala) into which armies rush like rivers pouring into the sea.',
      'Overwhelmed with reverence and trembling awe, Arjuna apologizes for ever calling Krishna casually as "friend" or "comrade," bows in every direction, and asks who this tremendous Form is. Krishna replies: "I am mighty Time, the world-transformer; be merely My instrument (Nimitta-matram)." Then, seeing Arjuna’s awe, the compassionate Lord withdraws the cosmic majesty and reassures him in His familiar, gentle, four-armed and beloved human form, declaring that single-pointed devotion alone beholds Him truly.',
    ],
    keyTeachings: [
      'We are not the sole authors of history — humility invites us to act as clear instruments (Nimitta-matram) of Dharma.',
      'Cosmic majesty and tender personal intimacy belong to the same Divine Reality.',
      'Pure, enmity-free devotion (Ananya Bhakti) perceives what intellect alone cannot grasp.',
    ],
    shlokas: [
      {
        verseRef: '11.12',
        title: 'The Brilliance of a Thousand Suns',
        sanskrit:
          'दिवि सूर्यसहस्रस्य भवेद्युगपदुत्थिता ।\nयदि भाः सदृशी सा स्याद्भासस्तस्य महात्मनः ॥',
        transliteration:
          'divi sūrya-sahasrasya bhaved yugapad utthitā |\nyadi bhāḥ sadṛśī sā syād bhāsas tasya mahātmanaḥ ||',
        meaning:
          'If the splendor of a thousand suns were to blaze forth all at once in the sky, that might faintly resemble the radiance of that Supreme Being.',
        reflection:
          'Awe expands the narrow ego until it recognizes the vastness of sacred existence.',
      },
      {
        verseRef: '11.33',
        title: 'Be Merely My Instrument',
        sanskrit:
          'तस्मात्त्वमुत्तिष्ठ यशो लभस्व जित्वा शत्रून्भुङ्क्ष्व राज्यं समृद्धम् ।\nमयैवैते निहताः पूर्वमेव निमित्तमात्रं भव सव्यसाचिन् ॥',
        transliteration:
          'tasmāt tvam uttiṣṭha yaśo labhasva jitvā śatrūn bhuṅkṣva rājyaṁ samṛddham |\nmayāivaite nihatāḥ pūrvam eva nimitta-mātraṁ bhava savya-sācin ||',
        meaning:
          'Therefore arise and attain glory; conquer your foes and enjoy a prosperous kingdom. By Me they have already been overcome; be merely an instrument, O left-handed archer.',
        reflection:
          'Acting as an instrument removes both paralyzing anxiety and arrogant pride.',
      },
      {
        verseRef: '11.55',
        title: 'The Fivefold Essence of Devotion',
        sanskrit:
          'मत्कर्मकृन्मत्परमो मद्भक्तः सङ्गवर्जितः ।\nनिर्वैरः सर्वभूतेषु यः स मामेति पाण्डव ॥',
        transliteration:
          'mat-karma-kṛn mat-paramo mad-bhaktaḥ saṅga-varjitaḥ |\nnirvairaḥ sarva-bhūteṣu yaḥ sa mām eti pāṇḍava ||',
        meaning:
          'One who works for Me, holds Me as the supreme goal, is devoted to Me, is free from selfish clinging, and bears enmity toward no living being — that soul comes to Me, O Pandava.',
        reflection:
          'Absence of hatred toward any creature is the truest proof of loving God.',
      },
    ],
  },
  {
    chapter: 12,
    sanskritTitle: 'भक्तियोगः',
    englishTitle: 'Bhakti Yoga · The Yoga of Devotion & Beloved Virtues',
    verseCount: 20,
    yogaPath: 'Bhakti Yoga',
    setting: 'In the tender hush after the Vishwaroopam, Arjuna asks whether personal devotion or formless contemplation is better.',
    artworkKey: 'hanuman',
    recommendedInstrument: 'bansuri',
    episodeHeading: 'The Ladder of Practice & the 39 Qualities of a Dear Devotee',
    fullEpisode: [
      'Fresh from beholding both the awesome Cosmic Form and Krishna’s gentle smiling face, Arjuna asks a practical question shared by generations of seekers: "Who are superior Yogis — those who love You in personal form (Saguna), or those who meditate upon the Imperishable Unmanifest (Nirguna)?" Krishna assures him that both reach Him equally, yet the path of the Unmanifest is steeper for embodied beings, whereas those who offer their hearts to Him personally are swiftly lifted out of the ocean of mortal sorrow.',
      'With remarkable compassion, Krishna offers a four-step ladder of spiritual accessibility so no seeker ever feels left behind: Fix your mind steadily on Me; if you cannot, cultivate steady remembrance through Abhyasa Yoga; if even that feels difficult, dedicate your daily work to Me; and if even that feels hard, simply surrender the fruits of your actions with a calm, self-possessed heart.',
      'The closing eight verses (12.13–20) shine as one of the world’s purest portraits of spiritual character. Whom does the Lord call "exceedingly dear to Me" (Sa Me Priyah)? One who hates no being, is friendly and compassionate, free from possessiveness and ego, equal in joy and grief, forgiving, ever content, neither agitating the world nor agitated by the world, and steady in praise and blame alike.',
    ],
    keyTeachings: [
      'Spiritual practice meets you right where you are — from deep meditation down to humble dedication of daily results.',
      'The mark of true Bhakti is compassion, forgiveness, contentment, and freedom from bitterness.',
      'Neither troubling the world nor being disturbed by the world is the quiet strength of love.',
    ],
    shlokas: [
      {
        verseRef: '12.13–14',
        title: 'Friendly, Compassionate & Forgiving',
        sanskrit:
          'अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च ।\nनिर्ममो निरहङ्कारः समदुःखसुखः क्षमी ॥\nसन्तुष्टः सततं योगी यतात्मा दृढनिश्चयः ।\nमय्यर्पितमनोबुद्धिर्यो मद्भक्तः स मे प्रियः ॥',
        transliteration:
          'adveṣṭā sarva-bhūtānāṁ maitraḥ karuṇa eva ca |\nnirmamo nirahaṅkāraḥ sama-duḥkha-sukhaḥ kṣamī ||\nsantuṣṭaḥ satataṁ yogī yatātmā dṛḍha-niścayaḥ |\nmayy arpita-mano-buddhir yo mad-bhaktaḥ sa me priyaḥ ||',
        meaning:
          'One who bears malice toward no creature, is friendly and compassionate, free from possessiveness and ego, balanced in pain and pleasure, forgiving, ever content, self-restrained, firm in resolve, with mind and intellect offered to Me — such a devotee is dear to Me.',
        reflection:
          'True devotion shows up in how gently we treat the people right in front of us.',
      },
      {
        verseRef: '12.15',
        title: 'Undisturbed & Undisturbing',
        sanskrit:
          'यस्मान्नोद्विजते लोको लोकान्नोद्विजते च यः ।\nहर्षामर्षभयोद्वेगैर्मुक्तो यः स च मे प्रियः ॥',
        transliteration:
          'yasmān nodvijate loko lokān nodvijate ca yaḥ |\nharṣāmarṣa-bhayodvegair mukto yaḥ sa ca me priyaḥ ||',
        meaning:
          'One by whom the world is not agitated and who is not agitated by the world, free from wild elation, envy, fear, and anxiety — that person is dear to Me.',
        reflection:
          'Carry calm presence into tense rooms rather than adding noise to turbulence.',
      },
      {
        verseRef: '12.20',
        title: 'The Immortal Nectar of Dharma',
        sanskrit:
          'ये तु धर्म्यामृतमिदं यथोक्तं पर्युपासते ।\nश्रद्दधाना मत्परमा भक्तास्तेऽतीव मे प्रियाः ॥',
        transliteration:
          'ye tu dharmyāmṛtam idaṁ yathoktaṁ paryupāsate |\nśraddadhānā mat-paramā bhaktās te’tīva me priyāḥ ||',
        meaning:
          'Those devotees who faithfully live this immortal nectar of Dharma as spoken here, holding Me as supreme, are exceedingly dear to Me.',
        reflection:
          'Faith is living these virtues quietly every day, not merely reciting them.',
      },
    ],
  },
  {
    chapter: 13,
    sanskritTitle: 'क्षेत्रक्षेत्रज्ञविभागयोगः',
    englishTitle: 'Kshetra Kshetrajna Vibhaga Yoga · The Field & the Knower of the Field',
    verseCount: 34,
    yogaPath: 'Jnana Yoga',
    setting: 'The final six philosophical chapters (Jnana Shatkam) open with clear discrimination between body-mind and Consciousness.',
    artworkKey: 'shiva',
    recommendedInstrument: 'om',
    episodeHeading: 'Twenty Virtues of Wisdom & the Silent Witness Within Every Body',
    fullEpisode: [
      'Arjuna asks Krishna to illuminate six great terms of Vedanta: Prakriti (Nature), Purusha (Spirit), Kshetra (the Field), Kshetrajna (the Knower of the Field), Jnana (Knowledge), and Jneya (That which is to be known). Krishna begins with a lucid image: this body-mind complex — with its elements, senses, thoughts, desires, and joys — is the "Field" (Kshetra), while the silent Consciousness that knows it is the "Knower of the Field" (Kshetrajna).',
      'Rather than defining knowledge as dry intellectual data, Krishna defines true Jnana through twenty luminous ethical and spiritual virtues: humility (Amanitvam), sincerity, non-violence (Ahimsa), forbearance, uprightness, reverence for the teacher, inner purity, steadiness, self-control, non-attachment, and constant awareness of ultimate truth.',
      'He then describes the Supreme Witness seated equally in all bodies — without physical hands or feet, yet reaching everywhere; without physical eyes, yet witnessing all; indivisible, yet appearing divided among beings. Like the single sun lighting up the entire sky, or space pervading every vessel without ever being stained, the Knower of the Field illuminates every body without ever being harmed when bodies pass away.',
    ],
    keyTeachings: [
      'You are not the shifting weather of the body-mind (Kshetra); you are the luminous Witness (Kshetrajna).',
      'Authentic spiritual wisdom is inseparable from humility, Ahimsa, sincerity, and forbearance.',
      'Seeing the same Supreme Lord dwelling equally in all beings protects us from harming ourselves or others.',
    ],
    shlokas: [
      {
        verseRef: '13.2',
        title: 'The Body Is the Field, Consciousness Is the Knower',
        sanskrit:
          'इदं शरीरं कौन्तेय क्षेत्रमित्यभिधीयते ।\nएतद्यो वेत्ति तं प्राहुः क्षेत्रज्ञ इति तद्विदः ॥',
        transliteration:
          'idaṁ śarīraṁ kaunteya kṣetram ity abhidhīyate |\netad yo vetti taṁ prāhuḥ kṣetrajña iti tad-vidaḥ ||',
        meaning:
          'This body, O son of Kunti, is called the Field (Kshetra); the one who knows it is called the Knower of the Field (Kshetrajna) by the wise.',
        reflection:
          'Watch passing moods and worries as weather crossing a field — you are the open awareness observing them.',
      },
      {
        verseRef: '13.8',
        title: 'Humility & Non-Violence Are True Knowledge',
        sanskrit:
          'अमानित्वमदम्भित्वमहिंसा क्षान्तिरार्जवम् ।\nआचार्योपासनं शौचं स्थैर्यमात्मविनिग्रहः ॥',
        transliteration:
          'amānitvam adambhitvam ahiṁsā kṣāntir ārjavam |\nācāryopāsanaṁ śaucaṁ sthairyam ātma-vinigrahaḥ ||',
        meaning:
          'Humility, freedom from hypocrisy, non-violence, forgiveness, straightforwardness, service to the teacher, purity, steadiness, and self-mastery — these are declared to be true Knowledge.',
        reflection:
          'Measure spiritual growth by how humble, honest, and patient you are becoming.',
      },
      {
        verseRef: '13.28',
        title: 'Seeing the Same Lord Everywhere',
        sanskrit:
          'समं पश्यन्हि सर्वत्र समवस्थितमीश्वरम् ।\nन हिनस्त्यात्मनात्मानं ततो याति परां गतिम् ॥',
        transliteration:
          'samaṁ paśyan hi sarvatra samavasthitam īśvaram |\nna hinasty ātmanātmānaṁ tato yāti parāṁ gatim ||',
        meaning:
          'Seeing the same Supreme Lord dwelling equally everywhere, one does not injure the Self by the self, and thus attains the Supreme Goal.',
        reflection:
          'Kindness to another person is reverence offered directly to the indwelling Lord.',
      },
    ],
  },
  {
    chapter: 14,
    sanskritTitle: 'गुणत्रयविभागयोगः',
    englishTitle: 'Gunatraya Vibhaga Yoga · The Three Gunas & Rising Beyond Them',
    verseCount: 27,
    yogaPath: 'Jnana Yoga',
    setting: 'Krishna explains the three subtle energies of Nature — Sattva, Rajas, and Tamas — that shape human moods.',
    artworkKey: 'brahma',
    recommendedInstrument: 'veena',
    episodeHeading: 'Understanding Sattva, Rajas & Tamas and Stepping Into Gunatita Freedom',
    fullEpisode: [
      'Krishna reveals the hidden psychology of Nature through the three Gunas (strands) of Prakriti: Sattva (clarity, serenity, light, harmony), Rajas (passion, restlessness, craving, ceaseless ambition), and Tamas (inertia, heaviness, heedlessness, delusion). These three currents continuously weave and alternate within every mind — binding us respectively through attachment to comfort and knowledge, through restless desire, or through slumber and apathy.',
      'Knowing how to recognize each Guna in daily life empowers spiritual mastery: when the light of lucid understanding shines through the senses, Sattva prevails; when greed, agitation, and restless striving surge, Rajas dominates; when dullness, confusion, and negligence settle in, Tamas holds sway. Cultivating Sattva lifts consciousness upward, yet even golden chains remain chains until one witnesses all three Gunas calmly.',
      'Arjuna asks: "What are the signs of one who has transcended the three Gunas (Gunatita), and how does such a sage live?" Krishna responds that the Gunatita neither hates clarity, activity, nor rest when they arise, nor longs for them when they depart — remaining seated as a tranquil witness, steady through pleasure and pain, treating a clod of earth, a stone, and gold with inner poise, anchored in unswerving Bhakti Yoga.',
    ],
    keyTeachings: [
      'Recognize your mental weather as shifting Gunas (Sattva, Rajas, Tamas) rather than permanent identity.',
      'Transform inertia (Tamas) into purposeful energy (Rajas), refine energy into clarity (Sattva), and anchor clarity in Witness-awareness.',
      'Unwavering Bhakti naturally carries the seeker beyond the tug-of-war of the three Gunas.',
    ],
    shlokas: [
      {
        verseRef: '14.6',
        title: 'The Luminous Nature of Sattva',
        sanskrit:
          'तत्र सत्त्वं निर्मलत्वात्प्रकाशकमनामयम् ।\nसुखसङ्गेन बध्नाति ज्ञानसङ्गेन चानघ ॥',
        transliteration:
          'tatra sattvaṁ nirmalatvāt prakāśakam anāmayam |\nsukha-saṅgena badhnāti jñāna-saṅgena cānagha ||',
        meaning:
          'Among these, Sattva, being spotless, luminous, and free from affliction, binds through attachment to happiness and attachment to knowledge, O sinless one.',
        reflection:
          'Cultivate Sattva through clean nourishment, truthful speech, and serene company, without growing proud of your peace.',
      },
      {
        verseRef: '14.22–23',
        title: 'Seated Calmly as the Witness',
        sanskrit:
          'उदासीनवदासीनो गुणैर्यो न विचाल्यते ।\nगुणा वर्तन्त इत्येवं योऽवतिष्ठति नेङ्गते ॥',
        transliteration:
          'udāsīnavad āsīno guṇair yo na vicālyate |\nguṇā vartanta ity evaṁ yo’vatiṣṭhati neṅgate ||',
        meaning:
          'Seated like a serene observer, unshaken by the Gunas, knowing simply that "the Gunas are operating," one stands firm and unmoved.',
        reflection:
          'When restless emotions pass through, pause and whisper: "This is just a Guna moving; I remain steady."',
      },
      {
        verseRef: '14.26',
        title: 'Rising Beyond the Gunas Through Devotion',
        sanskrit:
          'मां च योऽव्यभिचारेण भक्तियोगेन सेवते ।\nस गुणान्समतीत्यैतान्ब्रह्मभूयाय कल्पते ॥',
        transliteration:
          'māṁ ca yo’vyabhicāreṇa bhakti-yogena sevate |\nsa guṇān samatītyaitān brahma-bhūyāya kalpate ||',
        meaning:
          'One who serves Me with unswerving Bhakti Yoga rises cleanly beyond these three Gunas and becomes fit for realization of Brahman.',
        reflection:
          'Devotion lifts the heart effortlessly where willpower alone grows tired.',
      },
    ],
  },
  {
    chapter: 15,
    sanskritTitle: 'पुरुषोत्तमयोगः',
    englishTitle: 'Purushottama Yoga · The Eternal Ashvattha Tree & the Supreme Person',
    verseCount: 20,
    yogaPath: 'Jnana Yoga',
    setting: 'In twenty crystalline verses — traditionally chanted before meals across India — Krishna summarizes all Vedanta.',
    artworkKey: 'upanishads',
    recommendedInstrument: 'om',
    episodeHeading: 'The Inverted Cosmic Banyan Tree & the Indwelling Fire of Life',
    fullEpisode: [
      'Krishna opens with a striking Upanishadic metaphor: the world of Samsara is like an eternal, inverted Ashvattha (banyan) tree whose roots reach upward into the Supreme Source and whose branches spread downward through the Vedas and the three Gunas. Entangled in its endless shoots of craving and habit, souls wander until they sever clinging with the firm axe of non-attachment and seek the primal Refuge from which creation flows.',
      'Describing that supreme sunlit Abode which neither sun, moon, nor fire can illuminate — for it is self-luminous Consciousness itself — Krishna reveals how every living creature is an eternal spark of His own Being (Mamaivamsho Jivaloke). Entering the earth, He sustains all beings by His vitality; becoming the nourishing moonlight, He ripens all medicinal herbs; and abiding as the digestive fire (Vaishvanara) inside every living body, He transforms fourfold food into life.',
      'Seated intimately inside every heart, Krishna declares Himself the source of memory, knowledge, and insight — the one Truth sought by all the Vedas, the author of Vedanta, and the knower of the Vedas. Transcending both the perishable material world (Kshara) and the changeless individual witness (Akshara), He reveals Himself as Purushottama — the Supreme Person — calling this compact chapter the "most secret scripture" of all.',
    ],
    keyTeachings: [
      'Every living being is an eternal spark (Amsha) of the Divine.',
      'The Divine sustains both outer nature and the quiet life-fire within our own bodies.',
      'Memory, clarity, and the deepest aspiration of all Vedas point to the Supreme Indweller.',
    ],
    shlokas: [
      {
        verseRef: '15.6',
        title: 'The Self-Luminous Supreme Abode',
        sanskrit:
          'न तद्भासयते सूर्यो न शशाङ्को न पावकः ।\nयद्गत्वा न निवर्तन्ते तद्धाम परमं मम ॥',
        transliteration:
          'na tad bhāsayate sūryo na śaśāṅko na pāvakaḥ |\nyad gatvā na nivartante tad dhāma paramaṁ mama ||',
        meaning:
          'Neither the sun, nor the moon, nor fire illumines That; having attained Which one never returns to sorrow — that is My Supreme Abode.',
        reflection:
          'Consciousness is the light by which even sun and stars are perceived.',
      },
      {
        verseRef: '15.14',
        title: 'Vaishvanara · The Sacred Fire Within',
        sanskrit:
          'अहं वैश्वानरो भूत्वा प्राणिनां देहमाश्रितः ।\nप्राणापानसमायुक्तः पचाम्यन्नं चतुर्विधम् ॥',
        transliteration:
          'ahaṁ vaiśvānaro bhūtvā prāṇināṁ deham āśritaḥ |\nprāṇāpāna-samāyuktaḥ pacāmy annaṁ catur-vidham ||',
        meaning:
          'Becoming the sacred fire Vaishvanara abiding in the bodies of living beings, united with the incoming and outgoing breaths, I digest the four kinds of food.',
        reflection:
          'Every breath and meal is a quiet miracle sustained by the Lord inside us.',
      },
      {
        verseRef: '15.15',
        title: 'Seated in the Hearts of All',
        sanskrit:
          'सर्वस्य चाहं हृदि सन्निविष्टो मत्तः स्मृतिर्ज्ञानमपोहनं च ।\nवेदैश्च सर्वैरहमेव वेद्यो वेदान्तकृद्वेदविदेव चाहम् ॥',
        transliteration:
          'sarvasya cāhaṁ hṛdi sanniviṣṭo mattaḥ smṛtir jñānam apohanaṁ ca |\nvedaiś ca sarvair aham eva vedyo vedānta-kṛd veda-vid eva cāham ||',
        meaning:
          'I am seated in the hearts of all; from Me arise memory, knowledge, and their removal. By all the Vedas I alone am to be known; I am indeed the author of Vedanta and the knower of the Vedas.',
        reflection:
          'Every scripture is a compass pointing inward to the Presence already seated in your heart.',
      },
    ],
  },
  {
    chapter: 16,
    sanskritTitle: 'दैवासुरसम्पद्विभागयोगः',
    englishTitle: 'Daivasura Sampad Vibhaga Yoga · Divine & Destructive Treasures',
    verseCount: 24,
    yogaPath: 'Karma Yoga',
    setting: 'Krishna lays out a crystal-clear ethical mirror distinguishing noble inner qualities from destructive ego impulses.',
    artworkKey: 'ganesha',
    recommendedInstrument: 'tabla',
    episodeHeading: 'The 26 Divine Virtues & Guarding Against the Three Gates of Ruin',
    fullEpisode: [
      'Krishna opens Chapter 16 with a magnificent catalogue of twenty-six Divine Qualities (Daivi Sampad), beginning with Fearlessness (Abhayam) and Purity of Heart (Sattva-Samshuddhi) — followed by charity, self-restraint, study, uprightness, non-violence, truthfulness, freedom from anger, tranquility, compassion to all creatures, gentleness, modesty, forgiveness, fortitude, and freedom from malice or arrogance. He warmly reassures Arjuna: "Grieve not, O Pandava, for you are born with these divine treasures."',
      'In vivid contrast, Krishna exposes the inner portrait of destructive arrogance (Asuri Sampad): hypocrisy, conceit, harshness, entitlement, insatiable greed, and the delusion that "I earned this all myself, I am lord, I shall crush my rivals." Such ego-driven minds trap themselves in endless nets of anxiety and delusion, mistaking domination for fulfillment.',
      'Delivering a crisp, unforgettable warning, Krishna names the three destructive gates that ruin the human soul: Lustful Craving (Kama), Anger (Krodha), and Greed (Lobha). Whoever turns away from these three gates walks cleanly toward inner welfare and the highest destiny, guided by timeless scriptural wisdom rather than restless impulse.',
    ],
    keyTeachings: [
      'Fearlessness and purity of heart stand at the head of all twenty-six divine virtues.',
      'Guard daily against the three gates of inner ruin: selfish craving (Kama), anger (Krodha), and greed (Lobha).',
      'Let timeless Dharma and conscience — not transient impulse — guide your choices.',
    ],
    shlokas: [
      {
        verseRef: '16.1–3',
        title: 'The Treasure of Divine Virtues',
        sanskrit:
          'अभयं सत्त्वसंशुद्धिर्ज्ञानयोगव्यवस्थितिः ।\nदानं दमश्च यज्ञश्च स्वाध्यायस्तप आर्जवम् ॥\nअहिंसा सत्यमक्रोधस्त्यागः शान्तिरपैशुनम् ।\nदया भूतेष्वलोलुप्त्वं मार्दवं ह्रीरचापलम् ॥',
        transliteration:
          'abhayaṁ sattva-saṁśuddhir jñāna-yoga-vyavasthitiḥ |\ndānaṁ damaś ca yajñaś ca svādhyāyas tapa ārjavam ||\nahiṁsā satyam akrodhas tyāgaḥ śāntir apaiśunam |\ndayā bhūteṣv aloluptvaṁ mārdavaṁ hrīr acāpalam ||',
        meaning:
          'Fearlessness, purity of heart, steadfastness in wisdom, charity, self-restraint, sacrifice, sacred study, austerity, uprightness, non-violence, truth, freedom from anger, renunciation, tranquility, refraining from slander, compassion for all beings, non-covetousness, gentleness, modesty, and steadiness.',
        reflection:
          'Pick one divine virtue each morning — such as non-anger or gentleness — and practice it consciously all day.',
      },
      {
        verseRef: '16.21',
        title: 'The Three Gates of Inner Ruin',
        sanskrit:
          'त्रिविधं नरकस्येदं द्वारं नाशनमात्मनः ।\nकामः क्रोधस्तथा लोभस्तस्मादेतत्त्रयं त्यजेत् ॥',
        transliteration:
          'tri-vidhaṁ narakasyedaṁ dvāraṁ nāśanam ātmanaḥ |\nkāmaḥ krodhas tathā lobhas tasmād etat trayaṁ tyajet ||',
        meaning:
          'Triple is the gate to hell, destructive of the soul: craving, anger, and greed. Therefore, one should renounce these three.',
        reflection:
          'Catching anger or greed early protects both your inner peace and every relationship around you.',
      },
      {
        verseRef: '16.24',
        title: 'Guided by Timeless Dharma',
        sanskrit:
          'तस्माच्छास्त्रं प्रमाणं ते कार्याकार्यव्यवस्थितौ ।\nज्ञात्वा शास्त्रविधानोक्तं कर्म कर्तुमिहार्हसि ॥',
        transliteration:
          'tasmāc chāstraṁ pramāṇaṁ te kāryākārya-vyavasthitau |\njñātvā śāstra-vidhānoktaṁ karma kartum ihārhasi ||',
        meaning:
          'Therefore let sacred wisdom be your guide in discerning what ought to be done and what ought not to be done; knowing its timeless principles, perform rightful action in this world.',
        reflection:
          'Anchor major life choices in enduring principles rather than momentary mood swings.',
      },
    ],
  },
  {
    chapter: 17,
    sanskritTitle: 'श्रद्धात्रयविभागयोगः',
    englishTitle: 'Shraddhatraya Vibhaga Yoga · Threefold Faith, Food, Speech & Charity',
    verseCount: 28,
    yogaPath: 'Karma Yoga',
    setting: 'Arjuna asks about sincere people who worship with faith without knowing formal scriptures.',
    artworkKey: 'fourVedas',
    recommendedInstrument: 'veena',
    episodeHeading: 'You Are Your Faith · Sattvika Diet, Gentle Speech & Om Tat Sat',
    fullEpisode: [
      'Arjuna raises a warmly practical question: "What is the spiritual standing of people who worship sincerely with faith, yet do not follow formal scriptural injunctions?" Krishna answers with a profound psychological insight: "Every human being is made of their deepest faith (Shraddhamayo’yam Purushah); whatever a person’s faith is, that very thing they become."',
      'With astonishing everyday practicality, Krishna maps how Sattva, Rajas, and Tamas express themselves in four daily arenas: food (fresh, wholesome, nourishing Sattvika food sustains vitality and cheerfulness), sacrifice (offering without showmanship), austerity of body, speech, and mind, and charity (giving at the right time and place to a worthy recipient with zero expectation of return).',
      'Particularly cherished is Krishna’s definition of the Austerity of Speech (Vangmayam Tapah): words that cause no distress, are truthful, pleasant, and beneficial, combined with sacred recitation. He concludes by unveiling the Vedic threefold benediction — "Om Tat Sat" — invoking the Absolute in every noble sacrifice, gift, and endeavor so it is purified and blessed.',
    ],
    keyTeachings: [
      'We become what we deeply trust and cherish (Shraddha).',
      'True austerity of speech unites four standards: non-hurting, truthful, pleasant, and beneficial.',
      'Pure charity is given quietly at the right moment with no expectation of applause or payback.',
    ],
    shlokas: [
      {
        verseRef: '17.3',
        title: 'We Are Shaped by Our Faith',
        sanskrit:
          'सत्त्वानुरूपा सर्वस्य श्रद्धा भवति भारत ।\nश्रद्धामयोऽयं पुरुषो यो यच्छ्रद्धः स एव सः ॥',
        transliteration:
          'sattvānurūpā sarvasya śraddhā bhavati bhārata |\nśraddhā-mayo’yaṁ puruṣo yo yac-chraddhaḥ sa eva saḥ ||',
        meaning:
          'The faith of every individual accords with their inner nature, O Bharata. A person is made of their faith; whatever their faith is, that verily they are.',
        reflection:
          'Nurture faith in what uplifts your character, for your deepest convictions quietly sculpt your life.',
      },
      {
        verseRef: '17.15',
        title: 'The Sacred Discipline of Speech',
        sanskrit:
          'अनुद्वेगकरं वाक्यं सत्यं प्रियहितं च यत् ।\nस्वाध्यायाभ्यसनं चैव वाङ्मयं तप उच्यते ॥',
        transliteration:
          'anudvega-karaṁ vākyaṁ satyaṁ priya-hitaṁ ca yat |\nsvādhyāyābhyasanaṁ caiva vāṅ-mayaṁ tapa ucyate ||',
        meaning:
          'Speech that causes no agitation, is truthful, pleasant, and beneficial, along with the practice of sacred study — this is called the austerity of speech.',
        reflection:
          'Before speaking difficult words, pass them through the Gita’s fourfold filter: gentle, true, kind, and helpful.',
      },
      {
        verseRef: '17.23',
        title: 'Om Tat Sat · The Threefold Vedic Benediction',
        sanskrit:
          'ॐ तत्सदिति निर्देशो ब्रह्मणस्त्रिविधः स्मृतः ।\nब्राह्मणास्तेन वेदाश्च यज्ञाश्च विहिताः पुरा ॥',
        transliteration:
          'om tat sad iti nirdeśo brahmaṇas tri-vidhaḥ smṛtaḥ |\nbrāhmaṇās tena vedāś ca yajñāś ca vihitāḥ purā ||',
        meaning:
          '"Om Tat Sat" has been declared the threefold designation of Brahman; by that were created the knowers of truth, the Vedas, and sacred sacrifices of old.',
        reflection:
          'Invoking Om Tat Sat aligns every honest effort with eternal reality.',
      },
    ],
  },
  {
    chapter: 18,
    sanskritTitle: 'मोक्षसंन्यासयोगः',
    englishTitle: 'Moksha Sannyasa Yoga · Liberation, Freedom & Ultimate Surrender',
    verseCount: 78,
    yogaPath: 'Vishwaroopa & Surrender',
    setting: 'The grand finale of the Gita: Krishna synthesizes all 17 chapters, honors Arjuna’s free will, and Arjuna rises renewed.',
    artworkKey: 'kurukshetra',
    recommendedInstrument: 'shankha',
    episodeHeading: 'The Ultimate Secret (Charama Shloka), Free Will & Arjuna Rising to Action',
    fullEpisode: [
      'In the grand 78-verse synthesis of the Bhagavad Gita, Arjuna asks for the exact distinction between Sannyasa (renunciation) and Tyaga (relinquishment). Krishna settles the timeless debate cleanly: noble actions of sacrifice, charity, and self-discipline should never be abandoned, for they purify the wise — true Tyaga is relinquishing selfish clinging to their fruits while performing duty with joy and devotion.',
      'Drawing every thread of Karma, Jnana, and Bhakti together, Krishna reveals that worshiping the Lord through the sincere excellence of one’s own natural vocation (Svakarma) leads directly to perfection. Then, after honoring Arjuna’s sacred freedom of choice — "Reflect deeply upon all I have shared, and act as you choose" (Yathecchasi Tatha Kuru) — Krishna offers His most tender, supreme assurance, the Charama Shloka: "Abandoning all anxious calculations, take refuge in Me alone; I shall liberate you from all sorrow — grieve not."',
      'At last, the clouds of despair lift completely from Arjuna’s brow. Standing tall upon the chariot and lifting his mighty Gandiva bow once more, Arjuna declares: "My delusion is destroyed, O Achyuta! By Your grace I have regained clarity and stand firm, free from doubt; I shall act according to Your word." Sanjaya concludes the Gita with an immortal prophecy: wherever stand Krishna, the Lord of Yoga, and Arjuna, the archer of righteous action, there dwell unwavering fortune, victory, prosperity, and eternal Dharma.',
    ],
    keyTeachings: [
      'Excellence in your own daily work offered to the Divine is itself a complete path to liberation.',
      'True spiritual teaching never coerces — Krishna honors Arjuna’s reflection and free will.',
      'Where Divine wisdom (Krishna) unites with courageous righteous effort (Arjuna), lasting well-being and Dharma prevail.',
    ],
    shlokas: [
      {
        verseRef: '18.63',
        title: 'Reflect Deeply & Choose Freely',
        sanskrit:
          'इति ते ज्ञानमाख्यातं गुह्याद्गुह्यतरं मया ।\nविमृश्यैतदशेषेण यथेच्छसि तथा कुरु ॥',
        transliteration:
          'iti te jñānam ākhyātaṁ guhyād guhyataraṁ mayā |\nvimṛśyaitad aśeṣeṇa yathecchasi tathā kuru ||',
        meaning:
          'Thus has wisdom more secret than all secrets been declared to you by Me. Reflecting upon it fully, act as you choose.',
        reflection:
          'The Gita respects human dignity and invites mature, wakeful choice rather than blind obedience.',
      },
      {
        verseRef: '18.66',
        title: 'The Charama Shloka · Ultimate Refuge',
        sanskrit:
          'सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।\nअहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥',
        transliteration:
          'sarva-dharmān parityajya mām ekaṁ śaraṇaṁ vraja |\nahaṁ tvāṁ sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ ||',
        meaning:
          'Abandoning all anxious reliance on lesser paths, take refuge in Me alone. I shall liberate you from all sins and sorrows; do not grieve.',
        reflection:
          'When you have done your honest best, lay down the heavy armor of fear and rest in grace.',
      },
      {
        verseRef: '18.73 & 18.78',
        title: 'Delusion Destroyed · Victory of Yoga & Action',
        sanskrit:
          'नष्टो मोहः स्मृतिर्लब्धा त्वत्प्रसादान्मयाच्युत ।\nस्थितोऽस्मि गतसन्देहः करिष्ये वचनं तव ॥\nयत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः ।\nतत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम ॥',
        transliteration:
          'naṣṭo mohaḥ smṛtir labdhā tvat-prasādān mayācyuta |\nsthito’smi gata-sandehaḥ kariṣye vacanaṁ tava ||\nyatra yogeśvaraḥ kṛṣṇo yatra pārtho dhanur-dharaḥ |\ntatra śrīr vijayo bhūtir dhruvā nītir matir mama ||',
        meaning:
          'Arjuna said: Destroyed is my delusion and clarity is regained through Your grace, O Achyuta. I stand firm, free from doubt, and shall act according to Your word. Sanjaya said: Wherever stands Krishna, the Lord of Yoga, and Arjuna, the wielder of the bow, there abide fortune, victory, abundance, and steadfast righteousness.',
        reflection:
          'Bring together clear contemplation and decisive righteous action, and harmony follows.',
      },
    ],
  },
];
