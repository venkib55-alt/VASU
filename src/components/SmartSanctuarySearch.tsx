import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Filter,
  Flame,
  Home as HomeIcon,
  MapPin,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type { Bhajan, Deity, NavSection } from '../types';
import { ALL_COMPLETE_DEITIES } from '../data/deitiesCompleteData';
import { TEERTHAYATRA_TEMPLES } from '../data/teerthayatraData';
import { DOSHA_NIVARANA_LIST } from '../data/doshaNivaranaData';
import { DOSHA_PUJA_DETAILED_GUIDES } from '../data/doshaPujaBookingDetails';
import { BHAGAVAD_GITA_SHLOKAS } from '../data/bhagavadGitaData';
import { ALL_GODS_VRATHAM_POOJA } from '../data/vrathamPoojaData';
import {
  VASTU_DOSHA_SOLUTIONS,
  VASTU_LIFECYCLE_STAGES,
  VASTU_MANDALA_ZONES,
  VASTU_ROOM_GUIDES,
} from '../data/vastuShastraData';
import { RAMAYANA_KANDAS } from '../data/ramayanaData';
import {
  MAHABHARATA_PARVAS,
  OTHER_SACRED_EPICS,
} from '../data/mahabharataAndEpicsData';
import {
  ALL_18_MAHAPURANAS,
  ALL_FOUR_VEDAS,
  ALL_SHASTRAS,
  MUKHYA_UPANISHADS,
} from '../data/vedicScripturesData';
import { VEDIC_MEDICINE_REMEDIES } from '../data/vedicMedicineData';
import { YOGA_MUDRAS } from '../data/yogaMudrasData';
import {
  ALL_MUKOTI_DEVATALU,
  ALLIED_MUKOTI_PANTHEON_ORDERS,
} from '../data/mukotiDevataluData';

type SearchCategory =
  | 'all'
  | 'deities'
  | 'bhajans'
  | 'temples'
  | 'vastu'
  | 'doshas'
  | 'scriptures'
  | 'tools';

interface SmartSearchItem {
  id: string;
  category: Exclude<SearchCategory, 'all'>;
  title: string;
  subtitle: string;
  deity?: string;
  meta: string;
  keywords: string;
  targetSection: NavSection;
  bhajan?: Bhajan;
  templeId?: string;
  deityId?: Deity;
}

interface SmartSanctuarySearchProps {
  allBhajans: Bhajan[];
  onNavigate: (section: NavSection) => void;
  onOpenBhajan: (bhajan: Bhajan) => void;
  onSelectDeity?: (deity: Deity) => void;
  onSelectTemple?: (templeId: string) => void;
  onResultSelected?: () => void;
  autoFocus?: boolean;
  compactModal?: boolean;
}

const VEDIC_TOOL_ITEMS: SmartSearchItem[] = [
  {
    id: 'tool-rasi-calc',
    category: 'tools',
    title: 'Rasi & Nakshatra Calculator',
    subtitle: 'Find your Vedic Moon Sign, Janma Nakshatra & Pada from DOB, Time & Place',
    meta: 'Astrology Tool',
    keywords: 'rasi nakshatra janma kundali horoscope astrology calculator moon sign pada',
    targetSection: 'rasi-phalalu',
  },
  {
    id: 'tool-japa-mala',
    category: 'tools',
    title: 'Interactive 108-Bead Japa Mala Counter',
    subtitle: 'Guided Rudraksha bead chanting with acoustic click & round tracker',
    meta: 'Sadhana Tool',
    keywords: 'japa mala 108 beads mantra counter meditation chant rudraksha',
    targetSection: 'rasi-phalalu',
  },
  {
    id: 'tool-dob-future',
    category: 'tools',
    title: 'DOB Personal Future Predictions',
    subtitle: 'Career, marriage, health, finance & lucky periods by Date of Birth',
    meta: 'Jyotisha Forecast',
    keywords: 'dob date of birth future predictions career marriage finance horoscope',
    targetSection: 'rasi-phalalu',
  },
  {
    id: 'tool-numerology',
    category: 'tools',
    title: 'Vedic Numerology & Lucky Number Finder',
    subtitle: 'Mulank, Bhagyank, lucky colors, auspicious days & name vibration',
    meta: 'Numerology',
    keywords: 'numerology lucky number mulank bhagyank destiny name vibration',
    targetSection: 'rasi-phalalu',
  },
  {
    id: 'tool-gemstone',
    category: 'tools',
    title: 'Best-Suit Ratna (Gemstone) Recommender',
    subtitle: 'Vedic planetary gemstone, metal, finger & mantra energizing guide',
    meta: 'Ratna Shastra',
    keywords: 'gemstone ratna ruby pearl emerald yellow sapphire diamond blue sapphire hessonite',
    targetSection: 'rasi-phalalu',
  },
  {
    id: 'tool-kundali-match',
    category: 'tools',
    title: 'Kundali Matching (36 Gunas Ashta Koota)',
    subtitle: 'Full marriage compatibility score, Manglik Dosha & Nadi/Bhakoot check',
    meta: 'Marriage Match',
    keywords: 'kundali matching 36 gunas ashta koota marriage compatibility manglik nadi',
    targetSection: 'kundali-matching',
  },
  {
    id: 'tool-vastu-audit',
    category: 'tools',
    title: 'Interactive Home Vastu Shastra Audit & Score',
    subtitle: 'Check Entrance, Kitchen, Puja Room & Bedroom directions with instant remedies',
    meta: 'Vastu Tool',
    keywords: 'vastu shastra audit home score direction remedies entrance kitchen bedroom puja',
    targetSection: 'vastu-shastra',
  },
  {
    id: 'tool-sound-studio',
    category: 'tools',
    title: 'Indian Classical Solo Instruments & 136.1 Hz Om Studio',
    subtitle: '44 authentic sounds: Om, Tanpura, Shruti Box, Swarmandal, Bansuri, Sitar, Veena, Tabla & more',
    meta: 'Sacred Sound Studio',
    keywords: 'om 136.1 hz classical instruments tanpura shruti box swarmandal bansuri sitar veena tabla mridangam santoor flute shehnai nadaswaram harmonium',
    targetSection: 'visualizer',
  },
  {
    id: 'tool-visualizer',
    category: 'tools',
    title: 'Sacred Sound Visualizer & Lotus Bloom Studio',
    subtitle: 'Real-time audio-reactive Lotus Bloom, Sri Yantra, Mandala & Om visualizers',
    meta: 'Visualizer Studio',
    keywords: 'visualizer lotus bloom sri yantra mandala om audio reactive',
    targetSection: 'visualizer',
  },
  {
    id: 'tool-ai-studio',
    category: 'tools',
    title: 'AI Devotional Composer & Bhajan Studio',
    subtitle: 'Compose original hymns, stotras, and multi-language devotional lyrics',
    meta: 'Creator Studio',
    keywords: 'ai devotional composer write bhajan stotra lyrics generator studio',
    targetSection: 'ai-studio',
  },
  {
    id: 'tool-vedic-medicine',
    category: 'tools',
    title: 'Vedic Medicine & Ayurveda Remedies',
    subtitle: 'Classical Ayurvedic herbs, Kadha & home remedies for holistic balance',
    meta: 'Ayurveda',
    keywords: 'ayurveda vedic medicine herbs remedies health immunity digestion sleep',
    targetSection: 'vedic-medicine',
  },
  {
    id: 'tool-yoga-mudras',
    category: 'tools',
    title: 'Yoga Asanas, Pranayama & Hasta Mudras',
    subtitle: 'Guided hand mudras, breathing techniques & natural yoga postures',
    meta: 'Yoga & Mudras',
    keywords: 'yoga mudra pranayama asana meditation gyan apana prana surya breathing',
    targetSection: 'yoga-mudras',
  },
];

const QUICK_DEITY_FILTERS = [
  'All',
  'Shiva',
  'Vishnu',
  'Venkateswara',
  'Krishna',
  'Rama',
  'Hanuman',
  'Ganesha',
  'Durga',
  'Lakshmi',
  'Saraswati',
  'Murugan',
  'Ayyappa',
  'Narasimha',
  'Kali',
  'Surya',
];

const QUICK_POPULAR_SEARCHES = [
  'Tirupati',
  'Vastu Kitchen',
  'Shiva',
  'Bhagavad Gita',
  'Manglik Dosha',
  'Ramayana',
  'Hanuman Chalisa',
  'Japa Mala',
];

export function SmartSanctuarySearch({
  allBhajans,
  onNavigate,
  onOpenBhajan,
  onSelectDeity,
  onSelectTemple,
  onResultSelected,
  autoFocus = false,
  compactModal = false,
}: SmartSanctuarySearchProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<SearchCategory>('all');
  const [deityFilter, setDeityFilter] = useState<string>('All');
  const [showAllResults, setShowAllResults] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (autoFocus) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [autoFocus]);

  const allItems = useMemo<SmartSearchItem[]>(() => {
    const list: SmartSearchItem[] = [];

    // 1. All 36 Gods & Goddesses
    for (const d of ALL_COMPLETE_DEITIES) {
      list.push({
        id: `deity-${d.deity}`,
        category: 'deities',
        title: `${d.fullName} (${d.sanskritName})`,
        subtitle: d.title,
        deity: d.deity,
        deityId: d.deity,
        meta: `${d.category} · ${d.sacredDay}`,
        keywords: `${d.deity} ${d.fullName} ${d.sanskritName} ${d.title} ${d.epithets.join(' ')} ${d.tattvaAndDomain} ${d.abode} ${d.moolaMantra.transliteration} ${d.gayatriMantra.transliteration} ${d.majorFestivals.join(' ')} ${d.majorTemples.join(' ')} ${d.avatarsOrForms.join(' ')}`,
        targetSection: 'deities',
      });
    }

    // 2. All Bhajans & Stotras
    for (const b of allBhajans) {
      list.push({
        id: `bhajan-${b.id}`,
        category: 'bhajans',
        title: b.title,
        subtitle: b.openingVerse || b.subtitle,
        deity: b.deity,
        meta: `${b.deity} · ${b.category} · ${b.poet}`,
        keywords: `${b.title} ${b.subtitle} ${b.deity} ${b.category} ${b.poet} ${b.language} ${b.mood} ${b.openingVerse}`,
        targetSection: 'library',
        bhajan: b,
      });
    }

    // 3. All 40 Sacred India Temples
    for (const t of TEERTHAYATRA_TEMPLES) {
      list.push({
        id: `temple-${t.id}`,
        category: 'temples',
        title: t.name,
        subtitle: `${t.state} — ${t.presidingDeity}`,
        deity: t.deityCategory,
        templeId: t.id,
        meta: `${t.circuit} · ${t.state}`,
        keywords: `${t.name} ${t.sanskritName} ${t.presidingDeity} ${t.deityCategory} ${t.searchQuery} ${t.state} ${t.region} ${t.circuit} ${t.doshaNivaranaNote || ''} ${t.sacredSignificance} ${t.prasadam}`,
        targetSection: 'teerthayatra',
      });
    }

    // 4. Complete Vastu Shastra Guide (9 Mandala Zones, Rooms, Dosha Solutions, Lifecycle Stages)
    for (const z of VASTU_MANDALA_ZONES) {
      list.push({
        id: `vastu-zone-${z.id}`,
        category: 'vastu',
        title: `Vastu ${z.directionName} (${z.sanskritName})`,
        subtitle: `Ruled by ${z.rulingDeity} · ${z.element} · Ideal: ${z.idealPlacements.slice(0, 2).join(', ')}`,
        meta: `Vastu Zone · ${z.shortLabel}`,
        keywords: `vastu shastra ${z.directionName} ${z.sanskritName} ${z.shortLabel} ${z.rulingDeity} ${z.element} ${z.rulingGraha} ${z.idealPlacements.join(' ')} ${z.avoidPlacements.join(' ')} ${z.sacredRemedyElement}`,
        targetSection: 'vastu-shastra',
      });
    }
    for (const r of VASTU_ROOM_GUIDES) {
      list.push({
        id: `vastu-room-${r.id}`,
        category: 'vastu',
        title: `Vastu for ${r.roomName} (${r.sanskritName})`,
        subtitle: `Best: ${r.idealDirections.join(', ')} · Avoid: ${r.avoidDirections.join(', ')}`,
        meta: `Vastu Room Guide`,
        keywords: `vastu room ${r.roomName} ${r.sanskritName} ${r.idealDirections.join(' ')} ${r.facingOrOrientation} ${r.idealColors} ${r.keyGuidelines.join(' ')} ${r.nonDemolitionFixes.join(' ')}`,
        targetSection: 'vastu-shastra',
      });
    }
    for (const sol of VASTU_DOSHA_SOLUTIONS) {
      list.push({
        id: `vastu-remedy-${sol.id}`,
        category: 'vastu',
        title: `Vastu Remedy: ${sol.title}`,
        subtitle: sol.nonDemolitionSolutions[0] || sol.vedicRemedy,
        meta: `Vastu Dosha · ${sol.severity}`,
        keywords: `vastu dosha remedy solution fix ${sol.title} ${sol.sanskritName} ${sol.category} ${sol.whatHappens} ${sol.nonDemolitionSolutions.join(' ')} ${sol.vedicRemedy}`,
        targetSection: 'vastu-shastra',
      });
    }
    for (const stage of VASTU_LIFECYCLE_STAGES) {
      list.push({
        id: `vastu-stage-${stage.stageNumber}`,
        category: 'vastu',
        title: `Vastu Stage ${stage.stageNumber}: ${stage.title}`,
        subtitle: stage.summary,
        meta: 'Plot-to-Griha Pravesh',
        keywords: `vastu stage ${stage.title} ${stage.sanskritTitle} ${stage.summary} ${stage.keyRules.join(' ')}`,
        targetSection: 'vastu-shastra',
      });
    }

    // 5. All Dosha Nivarana Remedies (with Ticket Prices, Timings, Process & Official Booking Links)
    for (const dosha of DOSHA_NIVARANA_LIST) {
      const pujaGuides = dosha.pujas
        .map((_, pIdx) => DOSHA_PUJA_DETAILED_GUIDES[`${dosha.id}::${pIdx}`])
        .filter(Boolean);
      const firstPrice = pujaGuides[0]?.ticketTiers[0]?.price;
      const guideKeywords = pujaGuides
        .map(
          (g) =>
            `${g.priceSummary} ${g.timings.dailySlots} ${g.bookingProcess.mode} ${g.officialLinks
              .map((l) => `${l.label} ${l.url}`)
              .join(' ')}`,
        )
        .join(' ');
      list.push({
        id: `dosha-${dosha.id}`,
        category: 'doshas',
        title: `${dosha.name} (${dosha.sanskritName})`,
        subtitle: firstPrice
          ? `Tickets from ${firstPrice} · ${dosha.pujas.map((p) => p.name).join(' / ')}`
          : dosha.homeRemedies[0] || dosha.overview,
        deity: dosha.rulingGrahaOrDeity,
        meta: `${dosha.category} · ${dosha.pujas.length} Puja${dosha.pujas.length > 1 ? 's' : ''} & Official Booking`,
        keywords: `ticket price timings booking process official website ${dosha.name} ${dosha.sanskritName} ${dosha.category} ${dosha.rulingGrahaOrDeity} ${dosha.shantiMantraTranslit} ${dosha.pujas.map((p) => p.name).join(' ')} ${guideKeywords} ${dosha.homeRemedies.join(' ')} ${dosha.danamOfferings.join(' ')} ${dosha.overview} ${dosha.traditionalIndications.join(' ')}`,
        targetSection: 'dosha-nivarana',
      });
    }

    // 5b. All 33 Mukoti Devatalu + Vamsham + Extended Pantheon Orders
    list.push({
      id: 'mukoti-devatalu-overview',
      category: 'deities',
      title: 'Mukoti Devatalu (All 33 Koti Devatas, Father & Mother Vamsham & Interlinks)',
      subtitle: '12 Adityas, 11 Rudras, 8 Vasus, 2 Ashwini Kumaras + Navagrahas, Dikpalas, 49 Maruts & Sapta Rishis',
      meta: 'Complete Vedic Genealogy Archive',
      keywords: 'mukoti devatalu 33 koti crore adityas rudras vasus ashwini kumaras father mother vamsham kashyapa aditi daksha dharma interlink lineage tree',
      targetSection: 'mukoti-devatalu',
    });
    for (const m of ALL_MUKOTI_DEVATALU) {
      list.push({
        id: `mukoti-${m.id}`,
        category: 'deities',
        title: `${m.name} (${m.sanskrit} · ${m.telugu})`,
        subtitle: `${m.epithet} · Father: ${m.fatherName} · Mother: ${m.motherName}`,
        meta: `Mukoti Devata #${m.number} · ${m.group.toUpperCase()}`,
        keywords: `mukoti devatalu 33 koti ${m.name} ${m.sanskrit} ${m.telugu} ${m.group} ${m.epithet} ${m.domain} ${m.fatherName} ${m.fatherVamsham} ${m.motherName} ${m.motherVamsham} ${m.consort} ${m.progeny} ${m.history}`,
        targetSection: 'mukoti-devatalu',
      });
    }
    for (const order of ALLIED_MUKOTI_PANTHEON_ORDERS) {
      list.push({
        id: `mukoti-order-${order.id}`,
        category: 'deities',
        title: `${order.orderName} (${order.sanskrit})`,
        subtitle: order.interlinkTo33Mukoti,
        meta: `Mukoti Pantheon · ${order.countLabel}`,
        keywords: `mukoti devatalu vamsham interlink ${order.orderName} ${order.sanskrit} ${order.telugu} ${order.members.join(' ')} ${order.fatherVamsham} ${order.motherVamsham} ${order.history}`,
        targetSection: 'mukoti-devatalu',
      });
    }

    // 6. All Scriptures: Bhagavad Gita, Vratham & Pooja, Ramayana, Mahabharata & Epics, Vedas, Upanishads, Puranas & Shastras
    for (const g of BHAGAVAD_GITA_SHLOKAS) {
      list.push({
        id: `gita-${g.id}`,
        category: 'scriptures',
        title: `Bhagavad Gita ${g.chapter}.${g.verse} — ${g.title}`,
        subtitle: g.translation,
        deity: 'Krishna',
        meta: `Chapter ${g.chapter} · ${g.chapterNameEnglish}`,
        keywords: `bhagavad gita krishna arjuna ${g.chapter}.${g.verse} ${g.title} ${g.chapterNameEnglish} ${g.theme} ${g.translation} ${g.transliteration} ${g.lifeApplication}`,
        targetSection: 'bhagavad-gita',
      });
    }
    for (const v of ALL_GODS_VRATHAM_POOJA) {
      list.push({
        id: `vratham-${v.id}`,
        category: 'scriptures',
        title: `${v.vrathamName} (${v.deityTitle})`,
        subtitle: `${v.sacredDay} · ${v.sanskritName}`,
        deity: v.deity,
        meta: 'Vratham & Pooja Vidhanam',
        keywords: `vratham pooja vidhanam ${v.vrathamName} ${v.deityTitle} ${v.deity} ${v.sacredDay} ${v.sankalpamTransliteration} ${v.naivedyamPrasadam} ${v.spiritualSignificance}`,
        targetSection: 'vratham-pooja',
      });
    }
    for (const kanda of RAMAYANA_KANDAS) {
      list.push({
        id: `ramayana-${kanda.id}`,
        category: 'scriptures',
        title: `Ramayana — ${kanda.title} (${kanda.sanskritTitle})`,
        subtitle: kanda.subtitle,
        deity: 'Rama',
        meta: `Valmiki Ramayana · ${kanda.sargasOrChapters}`,
        keywords: `ramayana rama sita hanuman valmiki ${kanda.title} ${kanda.sanskritTitle} ${kanda.subtitle} ${kanda.keyCharacters.join(' ')} ${kanda.sacredGeography} ${kanda.overview}`,
        targetSection: 'itihasas-epics',
      });
    }
    for (const parva of MAHABHARATA_PARVAS) {
      list.push({
        id: `mahabharata-${parva.id}`,
        category: 'scriptures',
        title: `Mahabharata — ${parva.title} (${parva.sanskritTitle})`,
        subtitle: parva.subtitle,
        deity: 'Krishna',
        meta: `Vyasa Mahabharata · ${parva.sargasOrChapters}`,
        keywords: `mahabharata krishna arjuna pandavas vyasa ${parva.title} ${parva.sanskritTitle} ${parva.subtitle} ${parva.keyCharacters.join(' ')} ${parva.overview}`,
        targetSection: 'itihasas-epics',
      });
    }
    for (const epic of OTHER_SACRED_EPICS) {
      list.push({
        id: `epic-${epic.id}`,
        category: 'scriptures',
        title: `${epic.title} (${epic.sanskritTitle})`,
        subtitle: epic.subtitle,
        meta: `Sacred Epic · ${epic.composer}`,
        keywords: `epic purana kavya ${epic.title} ${epic.sanskritTitle} ${epic.subtitle} ${epic.composer} ${epic.keyCharacters.join(' ')} ${epic.overview}`,
        targetSection: 'itihasas-epics',
      });
    }
    for (const veda of ALL_FOUR_VEDAS) {
      list.push({
        id: `veda-${veda.id}`,
        category: 'scriptures',
        title: `${veda.name} (${veda.sanskritName})`,
        subtitle: `${veda.epithet} · ${veda.mahavakyaTranslit}`,
        meta: `Veda · Upaveda: ${veda.upaveda}`,
        keywords: `veda shruti ${veda.name} ${veda.sanskritName} ${veda.epithet} ${veda.upaveda} ${veda.mahavakyaTranslit} ${veda.mahavakyaMeaning}`,
        targetSection: 'vedas-scriptures',
      });
    }
    for (const up of MUKHYA_UPANISHADS) {
      list.push({
        id: `upanishad-${up.id}`,
        category: 'scriptures',
        title: `${up.name} (${up.sanskritName})`,
        subtitle: up.centralTheme,
        meta: `Mukhya Upanishad · ${up.veda}`,
        keywords: `upanishad vedanta ${up.name} ${up.sanskritName} ${up.veda} ${up.centralTheme} ${up.overview} ${up.keyTeachings.join(' ')}`,
        targetSection: 'vedas-scriptures',
      });
    }
    for (const purana of ALL_18_MAHAPURANAS) {
      list.push({
        id: `purana-${purana.id}`,
        category: 'scriptures',
        title: `${purana.name} (${purana.sanskritName})`,
        subtitle: purana.summary,
        deity: purana.presidingDeity,
        meta: `Mahapurana · ${purana.presidingDeity}`,
        keywords: `mahapurana purana ${purana.name} ${purana.sanskritName} ${purana.presidingDeity} ${purana.summary} ${purana.majorEpisodes.join(' ')}`,
        targetSection: 'vedas-scriptures',
      });
    }
    for (const shastra of ALL_SHASTRAS) {
      list.push({
        id: `shastra-${shastra.id}`,
        category: 'scriptures',
        title: `${shastra.name} (${shastra.sanskritName})`,
        subtitle: shastra.summary,
        meta: `${shastra.familyLabel} · ${shastra.founderOrAuthor}`,
        keywords: `shastra darshana ${shastra.name} ${shastra.sanskritName} ${shastra.familyLabel} ${shastra.founderOrAuthor} ${shastra.domain} ${shastra.summary}`,
        targetSection: 'vedas-scriptures',
      });
    }

    // 7. Tools, Ayurveda Remedies & Yoga Mudras
    list.push(...VEDIC_TOOL_ITEMS);
    for (const med of VEDIC_MEDICINE_REMEDIES) {
      list.push({
        id: `ayurveda-${med.id}`,
        category: 'tools',
        title: `Ayurveda: ${med.disease} (${med.sanskritName})`,
        subtitle: `Herbs: ${med.keyHerbs.slice(0, 3).join(', ')}`,
        meta: `Vedic Medicine · ${med.dosha}`,
        keywords: `ayurveda medicine remedy herbs ${med.disease} ${med.sanskritName} ${med.dosha} ${med.summary} ${med.keyHerbs.join(' ')} ${med.classicalFormulations.join(' ')}`,
        targetSection: 'vedic-medicine',
      });
    }
    for (const mudra of YOGA_MUDRAS) {
      list.push({
        id: `mudra-${mudra.id}`,
        category: 'tools',
        title: `${mudra.name} (${mudra.sanskrit})`,
        subtitle: `${mudra.elementFocus} · ${mudra.usages[0] || ''}`,
        meta: `Yoga Hasta Mudra`,
        keywords: `yoga mudra hand gesture ${mudra.name} ${mudra.sanskrit} ${mudra.elementFocus} ${mudra.usages.join(' ')} ${mudra.goals.join(' ')}`,
        targetSection: 'yoga-mudras',
      });
    }

    return list;
  }, [allBhajans]);

  // Pre-filter by query & deity (for live category badge counts)
  const queryAndDeityMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    const deityQ = deityFilter.toLowerCase();

    const scored: Array<{ item: SmartSearchItem; score: number }> = [];

    for (const item of allItems) {
      if (deityFilter !== 'All') {
        const hay = `${item.deity || ''} ${item.title} ${item.keywords}`.toLowerCase();
        if (!hay.includes(deityQ)) continue;
      }

      if (tokens.length === 0) {
        scored.push({ item, score: 1 });
        continue;
      }

      const titleLower = item.title.toLowerCase();
      const subtitleLower = item.subtitle.toLowerCase();
      const hay = `${titleLower} ${subtitleLower} ${item.meta.toLowerCase()} ${item.keywords.toLowerCase()}`;
      if (!tokens.every((tok) => hay.includes(tok))) continue;

      // Relevance scoring: exact title prefix > word-boundary title > title substring > subtitle > keywords
      let score = 10;
      if (titleLower.startsWith(q)) score += 100;
      else if (titleLower.includes(q)) score += 60;
      else if (tokens.every((tok) => titleLower.includes(tok))) score += 45;
      else if (subtitleLower.includes(q)) score += 25;

      // Boost primary devotional entities slightly on broad single-word searches
      if (item.category === 'deities') score += 8;
      else if (item.category === 'bhajans') score += 6;
      else if (item.category === 'temples') score += 5;
      else if (item.category === 'vastu') score += 4;

      scored.push({ item, score });
    }

    if (tokens.length > 0) {
      scored.sort((a, b) => b.score - a.score);
    }

    return scored.map((entry) => entry.item);
  }, [allItems, query, deityFilter]);

  const categoryCounts = useMemo(() => {
    const counts: Record<SearchCategory, number> = {
      all: queryAndDeityMatches.length,
      deities: 0,
      bhajans: 0,
      temples: 0,
      vastu: 0,
      doshas: 0,
      scriptures: 0,
      tools: 0,
    };
    for (const item of queryAndDeityMatches) {
      counts[item.category] += 1;
    }
    return counts;
  }, [queryAndDeityMatches]);

  const filtered = useMemo(() => {
    if (category === 'all') return queryAndDeityMatches;
    return queryAndDeityMatches.filter((item) => item.category === category);
  }, [queryAndDeityMatches, category]);

  const hasActiveFilter =
    query.trim().length > 0 || category !== 'all' || deityFilter !== 'All';
  const defaultVisibleLimit = compactModal ? 18 : 12;
  const visibleResults = showAllResults
    ? filtered.slice(0, 60)
    : filtered.slice(0, defaultVisibleLimit);

  const handleOpenResult = (item: SmartSearchItem) => {
    if (item.bhajan) {
      onOpenBhajan(item.bhajan);
    } else if (item.templeId && onSelectTemple) {
      onSelectTemple(item.templeId);
    } else if (item.deityId && onSelectDeity) {
      onSelectDeity(item.deityId);
    } else {
      onNavigate(item.targetSection);
    }
    onResultSelected?.();
  };

  const categoryTabs: Array<{ id: SearchCategory; label: string }> = [
    { id: 'all', label: 'All' },
    { id: 'deities', label: 'Gods (36)' },
    { id: 'bhajans', label: 'Bhajans' },
    { id: 'temples', label: 'Temples (40)' },
    { id: 'vastu', label: 'Vastu' },
    { id: 'doshas', label: 'Doshas' },
    { id: 'scriptures', label: 'Scriptures' },
    { id: 'tools', label: 'Tools' },
  ];

  const getCategoryIcon = (cat: SmartSearchItem['category']) => {
    switch (cat) {
      case 'deities':
        return <Users className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />;
      case 'bhajans':
        return <BookOpen className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />;
      case 'temples':
        return <MapPin className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FBBF24]" />;
      case 'vastu':
        return <HomeIcon className="w-3.5 h-3.5 text-[#B45309] dark:text-[#F59E0B]" />;
      case 'doshas':
        return <Flame className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />;
      case 'scriptures':
        return <Sparkles className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FBBF24]" />;
      case 'tools':
        return <Compass className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />;
    }
  };

  return (
    <div
      className={
        compactModal
          ? 'space-y-4'
          : 'rounded-2xl border border-[#DFC9A4] dark:border-[#4A3A28] bg-white/95 dark:bg-[#1B1713]/95 p-4 sm:p-5 shadow-sm space-y-4'
      }
    >
      {/* Header Row + Smart Search Input */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-[#B53708]/10 dark:bg-[#E06A3B]/15 text-[#B53708] dark:text-[#E06A3B] flex items-center justify-center shrink-0">
            <Filter className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="font-serif text-base sm:text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-tight">
              Smart Devotional Search &amp; Filter
            </h2>
            <p className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
              Instantly search {ALL_COMPLETE_DEITIES.length} Gods &amp; Goddesses, {allBhajans.length} bhajans, {TEERTHAYATRA_TEMPLES.length} India temples, Vastu, dosha remedies, scriptures &amp; tools
            </p>
          </div>
        </div>

        {/* Search Box */}
        <div className="relative flex-1 max-w-xl">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <label htmlFor="smart-sanctuary-search-input" className="sr-only">
            Instantly search 36 Gods and Goddesses, bhajans, 40 India temples, Vastu, dosha remedies, scriptures and tools
          </label>
          <input
            ref={inputRef}
            id="smart-sanctuary-search-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowAllResults(false);
            }}
            placeholder="Search Tirupati, Vastu kitchen, Shiva, Gita, Ramayana, Manglik Dosha, Japa Mala..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-[#DFC9A4] dark:border-[#4A3A28] bg-[#FAF6EE] dark:bg-[#14110E] text-sm text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#78716C] dark:placeholder:text-[#A8A095] focus:outline-none focus:border-[#B53708] dark:focus:border-[#E06A3B]"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setShowAllResults(false);
              }}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs with Live Counts */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#E4DDD0]/75 dark:border-[#2C2722]">
        <div className="flex flex-wrap items-center gap-1.5">
          {categoryTabs.map((tab) => {
            const active = category === tab.id;
            const count = categoryCounts[tab.id];
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setCategory(tab.id);
                  setShowAllResults(false);
                }}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'golden-subtab-active bg-[#B53708] text-white border border-[#F59E0B]/70'
                    : 'golden-subtab-glow border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF6EE] dark:bg-[#161310] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#F0B46B]'
                }`}
              >
                <span>{tab.label}</span>
                {hasActiveFilter && (
                  <span
                    className={`text-[10px] tabular-nums ${
                      active ? 'text-white/90' : 'text-[#78716C] dark:text-[#A8A095]'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {hasActiveFilter && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('all');
              setDeityFilter('All');
              setShowAllResults(false);
            }}
            className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* Quick Deity Filter Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        <span className="text-[11px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] shrink-0 mr-1">
          Deity:
        </span>
        {QUICK_DEITY_FILTERS.map((d) => {
          const active = deityFilter === d;
          return (
            <button
              key={d}
              type="button"
              onClick={() => {
                setDeityFilter(d);
                setShowAllResults(false);
              }}
              aria-pressed={active}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#D97706] text-white shadow-xs'
                  : 'bg-[#F4EFE6] dark:bg-[#231E19] text-[#57534E] dark:text-[#C5BCAE] hover:bg-[#EADFC9] dark:hover:bg-[#312820]'
              }`}
            >
              {d}
            </button>
          );
        })}
      </div>

      {/* Quick Popular Instant Searches when empty */}
      {!hasActiveFilter && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px]">
          <span className="font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] mr-1">
            Try instant search:
          </span>
          {QUICK_POPULAR_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="px-2.5 py-1 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#161310] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>
      )}

      {/* Instant Smart Results Grid */}
      {hasActiveFilter && (
        <div className="pt-2 border-t border-[#E4DDD0]/75 dark:border-[#2C2722] space-y-3">
          <div className="flex items-center justify-between text-xs text-[#78716C] dark:text-[#A8A095]">
            <span>
              Showing <strong className="text-[#1C1917] dark:text-[#F4EFE6]">{visibleResults.length}</strong> of{' '}
              <strong className="text-[#1C1917] dark:text-[#F4EFE6]">{filtered.length}</strong> instant matches
            </span>
            {filtered.length > visibleResults.length && (
              <button
                type="button"
                onClick={() => setShowAllResults(true)}
                className="font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
              >
                Show more ({Math.min(60, filtered.length)})
              </button>
            )}
          </div>

          {visibleResults.length === 0 ? (
            <div className="py-8 text-center rounded-xl border border-dashed border-[#DFC9A4] dark:border-[#3A3026] bg-[#FAF6EE]/60 dark:bg-[#14110E]/60">
              <p className="font-serif text-base font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                No matches found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#78716C] dark:text-[#A8A095]">
                Try searching a deity (Shiva, Lakshmi, Murugan), temple (Tirupati, Kashi), Vastu room (Kitchen, Entrance), scripture (Gita, Ramayana, Rigveda), or tool (Japa Mala).
              </p>
            </div>
          ) : (
            <div
              className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 ${
                compactModal ? 'max-h-[54vh] overflow-y-auto pr-1' : ''
              }`}
            >
              {visibleResults.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleOpenResult(item)}
                  className="group text-left p-3 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2]/80 dark:bg-[#15120F] hover:border-[#B53708] dark:hover:border-[#E06A3B] hover:bg-white dark:hover:bg-[#1E1A16] transition-all cursor-pointer flex items-start justify-between gap-2.5"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-1.5">
                      {getCategoryIcon(item.category)}
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B53708] dark:text-[#F0B46B] truncate">
                        {item.meta}
                      </span>
                    </div>
                    <p className="font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6] group-hover:text-[#B53708] dark:group-hover:text-[#F0B46B] transition-colors line-clamp-1">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] line-clamp-1">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[#A8A095] group-hover:text-[#B53708] dark:group-hover:text-[#F0B46B] mt-0.5 transition-colors" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
