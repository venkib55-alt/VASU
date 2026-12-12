import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Maximize2,
  Play,
  Search,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import {
  ALL_18_MAHAPURANAS,
  ALL_18_UPAPURANAS,
  ALL_FOUR_VEDAS,
  ALL_SHASTRAS,
  BESPOKE_SHASTRA_SVG_MAP,
  MUKHYA_UPANISHADS,
  MUKTIKA_108_UPANISHADS,
  SCRIPTURE_ARTWORK_MAP,
  SHASTRA_FAMILIES,
  UPAPURANA_ARTWORK_BY_NUMBER,
  type BespokeFolioSvgId,
  type MahapuranaEntry,
  type MukhyaUpanishadEntry,
  type PuranaGunaGroup,
  type ScripturePillarId,
  type ShastraEntry,
  type ShastraFamilyId,
  type UpanishadCanonItem,
  type VedaAffiliation,
  type VedaEntry,
} from '../data/vedicScripturesData';
import {
  SACRED_ARTWORKS,
  type SacredArtworkKey,
  type SacredArtworkSpec,
} from '../data/sacredArtwork';
import { DeitySacredIcon } from '../data/deitySacredSymbols';
import {
  sacredSpeechReader,
  type SpeechReaderSnapshot,
} from '../utils/sacredSpeechReader';
import {
  VEDAS_AND_UPANISHADS_STUDIES,
  type ScriptureFullStudy,
} from '../data/vedasUpanishadsEpisodes';
import { PURANAS_STUDIES } from '../data/puranasEpisodes';
import { MAHAPURANA_ADDITIONAL_EPISODES } from '../data/puranasFullEpisodesExpanded';
import { UPAPURANAS_STUDIES } from '../data/upapuranasEpisodes';
import { UPANISHAD_ADDITIONAL_EPISODES } from '../data/upanishadsFullDetails';
import { SHASTRAS_STUDIES } from '../data/shastrasEpisodes';
import { SHASTRA_ADDITIONAL_EPISODES } from '../data/shastrasFullDetailsB';
import {
  ScriptureStudyModal,
  type ActiveScriptureStudyItem,
} from './ScriptureStudyModal';
import { PuranaFullEpisodesLibrary } from './PuranaFullEpisodesLibrary';
import { UpanishadsFullTeachingsLibrary } from './UpanishadsFullTeachingsLibrary';
import { ShastrasFullLibrary } from './ShastrasFullLibrary';
import type { LanguageCode } from '../i18n/translations';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import type { SoundPreset } from '../types';

const EXPANDED_VEDAS_AND_UPANISHADS_STUDIES: Record<string, ScriptureFullStudy> = Object.fromEntries(
  Object.entries(VEDAS_AND_UPANISHADS_STUDIES).map(([id, study]) => [
    id,
    {
      ...study,
      episodes: [...study.episodes, ...(UPANISHAD_ADDITIONAL_EPISODES[id] || [])],
    },
  ])
);

const EXPANDED_PURANAS_STUDIES: Record<string, ScriptureFullStudy> = Object.fromEntries(
  Object.entries(PURANAS_STUDIES).map(([id, study]) => [
    id,
    {
      ...study,
      episodes: [...study.episodes, ...(MAHAPURANA_ADDITIONAL_EPISODES[id] || [])],
    },
  ])
);

const EXPANDED_SHASTRAS_STUDIES: Record<string, ScriptureFullStudy> = Object.fromEntries(
  Object.entries(SHASTRAS_STUDIES).map(([id, study]) => [
    id,
    {
      ...study,
      episodes: [...study.episodes, ...(SHASTRA_ADDITIONAL_EPISODES[id] || [])],
    },
  ])
);

const ALL_SCRIPTURE_STUDIES: Record<string, ScriptureFullStudy> = {
  ...EXPANDED_VEDAS_AND_UPANISHADS_STUDIES,
  ...EXPANDED_PURANAS_STUDIES,
  ...UPAPURANAS_STUDIES,
  ...EXPANDED_SHASTRAS_STUDIES,
};

const TOTAL_PURANA_EPISODES =
  Object.values(EXPANDED_PURANAS_STUDIES).reduce((sum, s) => sum + s.episodes.length, 0) +
  Object.values(UPAPURANAS_STUDIES).reduce((sum, s) => sum + s.episodes.length, 0);

const TOTAL_UPANISHAD_TEACHINGS = Object.entries(EXPANDED_VEDAS_AND_UPANISHADS_STUDIES)
  .filter(([id]) => id.includes('upanishad'))
  .reduce((sum, [, s]) => sum + s.episodes.length, 0);

const TOTAL_SHASTRA_EPISODES = Object.values(EXPANDED_SHASTRAS_STUDIES).reduce(
  (sum, s) => sum + s.episodes.length,
  0
);

interface SacredScripturesTabProps {
  language: LanguageCode;
  ext: ExtendedUITranslations;
  onPlayInstrument: (preset: SoundPreset, bpm?: number) => void;
}

const PILLAR_META: Record<
  ScripturePillarId,
  {
    label: string;
    sanskrit: string;
    countLabel: string;
    artwork: SacredArtworkSpec;
    kicker: string;
    heading: string;
    description: string;
    highlights: string;
    heroChantTitle: string;
    heroChantSanskrit: string;
    heroChantLabel: string;
    heroInstrument: SoundPreset;
  }
> = {
  vedas: {
    label: '4 Vedas',
    sanskrit: 'चतुर्वेदाः',
    countLabel: '4 Unique Paintings',
    artwork: SACRED_ARTWORKS.fourVedas,
    kicker: 'Shruti · Eternal Cosmic Revelation',
    heading: 'The Four Sacred Vedas (Chaturveda)',
    description:
      'The foundational hymns, rituals, melodies, and wisdom of Sanātana Dharma — Rigveda, Yajurveda, Samaveda, and Atharvaveda — each paired with its own dedicated painting, Mahavakya, and fourfold structure.',
    highlights: 'Rigveda · Yajurveda · Samaveda · Atharvaveda · 4 Mahavakyas',
    heroChantTitle: 'Vedic Universal Shanti Patha',
    heroChantSanskrit:
      'ॐ सह नाववतु । सह नौ भुनक्तु । सह वीर्यं करवावहै । तेजस्वि नावधीतमस्तु मा विद्विषावहै ॥ ॐ शान्तिः शान्तिः शान्तिः ॥',
    heroChantLabel: 'Chant Vedic Shanti Mantra',
    heroInstrument: 'veena',
  },
  upanishads: {
    label: 'Upanishads',
    sanskrit: 'उपनिषदः',
    countLabel: `13 Mukhya · ${TOTAL_UPANISHAD_TEACHINGS} Teachings · 108 Canon`,
    artwork: SACRED_ARTWORKS.upanishads,
    kicker: 'Vedanta · Full Doctrines, Dialogues & Mahavakyas',
    heading: '13 Mukhya Upanishads & Complete 108 Canon Teachings',
    description:
      'Derived from Upa-ni-shad ("sitting attentively near the illuminated teacher"), explore complete Vedantic doctrines, Rishi-Shishya dialogues, contemplation practices, Sanskrit mantras, and teachings across all 108 Upanishads.',
    highlights: '13 Principal Upanishad Monographs · Core Doctrines & Mahavakyas · 7 Traditions of All 108 Upanishads',
    heroChantTitle: 'Brihadaranyaka Pavamana Mantra',
    heroChantSanskrit:
      'ॐ असतो मा सद्गमय । तमसो मा ज्योतिर्गमय । मृत्योर्मामृतं गमय ॥ ॐ शान्तिः शान्तिः शान्तिः ॥',
    heroChantLabel: 'Chant Asato Ma Sadgamaya',
    heroInstrument: 'om',
  },
  puranas: {
    label: '18 Puranas',
    sanskrit: 'अष्टादश महापुराणानि',
    countLabel: `36 Books · ${TOTAL_PURANA_EPISODES} Episodes`,
    artwork: SACRED_ARTWORKS.puranas,
    kicker: 'Smriti · Full Sacred Narratives, Cosmology & Bhakti',
    heading: 'All Eighteen Mahapuranas & Eighteen Upapuranas',
    description:
      'Attributed to Maharshi Veda Vyasa and inscribed by Lord Ganesha, read complete multi-episode sacred narratives and Sanskrit shlokas across all 18 Mahapuranas and 18 Upapuranas, each paired with its own unique classical painting.',
    highlights: '6 Sattvika (Vaishnava) · 6 Rajasika (Brahma) · 6 Tamasika (Shaiva) · 18 Upapuranas · Full Episodes',
    heroChantTitle: 'Puranic Vyasa Invocation',
    heroChantSanskrit:
      'नारायणं नमस्कृत्य नरं चैव नरोत्तमम् । देवीं सरस्वतीं व्यासं ततो जयमुदीरयेत् ॥',
    heroChantLabel: 'Chant Puranic Invocation',
    heroInstrument: 'bansuri',
  },
  shastras: {
    label: 'All Shastras',
    sanskrit: 'सर्वशास्त्राणि',
    countLabel: `26 Disciplines · ${TOTAL_SHASTRA_EPISODES} Episodes`,
    artwork: SACRED_ARTWORKS.shastras,
    kicker: 'Vidyasthana · Full Treatises, Principles & Sciences',
    heading: 'The Complete Sanātana Shastra Tradition',
    description:
      'Study full details, classical lineages, canonical treatises, core principles, historical episodes, and Sanskrit sutras across all 26 Shastra disciplines — 6 Darshanas, 6 Vedangas, 4 Upavedas, Dharma & Niti, sacred arts, Rasashastra, Agamas, and Itihasas.',
    highlights: '6 Darshanas · 6 Vedangas · 4 Upavedas · Dharma & Niti · Arts & Sciences · Agamas & Itihasa',
    heroChantTitle: 'Saraswati Shastra Invocation',
    heroChantSanskrit:
      'सरस्वति नमस्तुभ्यं वरदे कामरूपिणि । विद्यारम्भं करिष्यामि सिद्धिर्भवतु मे सदा ॥',
    heroChantLabel: 'Chant Saraswati Vandana',
    heroInstrument: 'veena',
  },
};

const VEDA_AFFILIATION_FILTERS: Array<{ id: VedaAffiliation | 'all'; label: string }> = [
  { id: 'all', label: 'All Vedas (108)' },
  { id: 'Rigveda', label: 'Rigveda (10)' },
  { id: 'Shukla Yajurveda', label: 'Shukla Yajurveda (19)' },
  { id: 'Krishna Yajurveda', label: 'Krishna Yajurveda (32)' },
  { id: 'Samaveda', label: 'Samaveda (16)' },
  { id: 'Atharvaveda', label: 'Atharvaveda (31)' },
];

const PURANA_GUNA_FILTERS: Array<{ id: PuranaGunaGroup | 'all'; label: string }> = [
  { id: 'all', label: 'All 18 Mahapuranas' },
  { id: 'Sattvika (Vaishnava)', label: 'Sattvika · Vaishnava (6)' },
  { id: 'Rajasika (Brahma)', label: 'Rajasika · Brahma (6)' },
  { id: 'Tamasika (Shaiva)', label: 'Tamasika · Shaiva (6)' },
];

function getArtworkForScripture(id: string, fallback: SacredArtworkKey): SacredArtworkSpec {
  const key = SCRIPTURE_ARTWORK_MAP[id] || fallback;
  return SACRED_ARTWORKS[key] || SACRED_ARTWORKS[fallback];
}

export function SacredScripturesTab({
  language,
  ext,
  onPlayInstrument,
}: SacredScripturesTabProps) {
  const [activePillar, setActivePillar] = useState<ScripturePillarId>('vedas');
  const [searchQuery, setSearchQuery] = useState('');
  const [upanishadVedaFilter, setUpanishadVedaFilter] = useState<VedaAffiliation | 'all'>('all');
  const [puranaGunaFilter, setPuranaGunaFilter] = useState<PuranaGunaGroup | 'all'>('all');
  const [shastraFamilyFilter, setShastraFamilyFilter] = useState<ShastraFamilyId | 'all'>('all');
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({
    rigveda: true,
    'isha-upanishad': true,
    'bhagavata-purana': true,
    'yoga-shastra': true,
  });
  const [upanishadViewMode, setUpanishadViewMode] = useState<'teachings' | 'cards'>('teachings');
  const [puranaViewMode, setPuranaViewMode] = useState<'episodes' | 'cards'>('episodes');
  const [shastraViewMode, setShastraViewMode] = useState<'reader' | 'cards'>('reader');
  const [showAll108Index, setShowAll108Index] = useState(true);
  const [showUpapuranas, setShowUpapuranas] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxArtwork, setLightboxArtwork] = useState<{
    art: SacredArtworkSpec;
    subtitle?: string;
  } | null>(null);
  const [studyModalQueue, setStudyModalQueue] = useState<ActiveScriptureStudyItem[]>([]);
  const [studyModalIndex, setStudyModalIndex] = useState<number>(-1);

  const [speechSnap, setSpeechSnap] = useState<SpeechReaderSnapshot>(() =>
    sacredSpeechReader.getSnapshot()
  );

  useEffect(() => sacredSpeechReader.subscribe((next) => setSpeechSnap(next)), []);

  useEffect(() => {
    if (!lightboxArtwork) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxArtwork(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxArtwork]);

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const toggleExpand = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleChant = (sourceId: string, title: string, sanskritText: string) => {
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    sacredSpeechReader.readText({
      sourceId,
      title,
      text: sanskritText,
      language: 'sa',
      recitationStyle: 'sanskrit-chant',
    });
  };

  const handleToggleReadSummary = (sourceId: string, title: string, text: string) => {
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    sacredSpeechReader.readText({
      sourceId,
      title,
      text,
      language,
      recitationStyle: 'standard',
    });
  };

  const handleCopyText = async (id: string, payload: string) => {
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredVedas = useMemo(() => {
    if (!normalizedQuery) return ALL_FOUR_VEDAS;
    return ALL_FOUR_VEDAS.filter(
      (v) =>
        v.name.toLowerCase().includes(normalizedQuery) ||
        v.sanskritName.toLowerCase().includes(normalizedQuery) ||
        v.epithet.toLowerCase().includes(normalizedQuery) ||
        v.mahavakyaTranslit.toLowerCase().includes(normalizedQuery) ||
        v.overview.toLowerCase().includes(normalizedQuery) ||
        v.keyHymns.some((h) => h.toLowerCase().includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const filteredMukhyaUpanishads = useMemo(() => {
    return MUKHYA_UPANISHADS.filter((u) => {
      if (upanishadVedaFilter !== 'all' && u.veda !== upanishadVedaFilter) return false;
      if (!normalizedQuery) return true;
      return (
        u.name.toLowerCase().includes(normalizedQuery) ||
        u.sanskritName.toLowerCase().includes(normalizedQuery) ||
        u.veda.toLowerCase().includes(normalizedQuery) ||
        u.centralTheme.toLowerCase().includes(normalizedQuery) ||
        u.overview.toLowerCase().includes(normalizedQuery) ||
        u.shantiOrKeyVerseTranslit.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [upanishadVedaFilter, normalizedQuery]);

  const filtered108Upanishads = useMemo(() => {
    return MUKTIKA_108_UPANISHADS.filter((item) => {
      if (upanishadVedaFilter !== 'all' && item.veda !== upanishadVedaFilter) return false;
      if (!normalizedQuery) return true;
      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.sanskritName.toLowerCase().includes(normalizedQuery) ||
        item.veda.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [upanishadVedaFilter, normalizedQuery]);

  const filteredPuranas = useMemo(() => {
    return ALL_18_MAHAPURANAS.filter((p) => {
      if (puranaGunaFilter !== 'all' && p.gunaGroup !== puranaGunaFilter) return false;
      if (!normalizedQuery) return true;
      const study = EXPANDED_PURANAS_STUDIES[p.id];
      return (
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.sanskritName.toLowerCase().includes(normalizedQuery) ||
        p.presidingDeity.toLowerCase().includes(normalizedQuery) ||
        p.summary.toLowerCase().includes(normalizedQuery) ||
        p.majorEpisodes.some((ep) => ep.toLowerCase().includes(normalizedQuery)) ||
        Boolean(
          study?.episodes.some(
            (ep) =>
              ep.title.toLowerCase().includes(normalizedQuery) ||
              ep.spiritualTakeaway.toLowerCase().includes(normalizedQuery) ||
              ep.narrative.some((pText) => pText.toLowerCase().includes(normalizedQuery))
          )
        )
      );
    });
  }, [puranaGunaFilter, normalizedQuery]);

  const filteredUpapuranas = useMemo(() => {
    if (!normalizedQuery) return ALL_18_UPAPURANAS;
    return ALL_18_UPAPURANAS.filter((u) => {
      const study = UPAPURANAS_STUDIES[`upapurana-${u.number}`];
      return (
        u.name.toLowerCase().includes(normalizedQuery) ||
        u.sanskritName.toLowerCase().includes(normalizedQuery) ||
        u.tradition.toLowerCase().includes(normalizedQuery) ||
        u.focus.toLowerCase().includes(normalizedQuery) ||
        Boolean(
          study?.episodes.some(
            (ep) =>
              ep.title.toLowerCase().includes(normalizedQuery) ||
              ep.spiritualTakeaway.toLowerCase().includes(normalizedQuery) ||
              ep.narrative.some((pText) => pText.toLowerCase().includes(normalizedQuery))
          )
        )
      );
    });
  }, [normalizedQuery]);

  const filteredShastras = useMemo(() => {
    return ALL_SHASTRAS.filter((s) => {
      if (shastraFamilyFilter !== 'all' && s.family !== shastraFamilyFilter) return false;
      if (!normalizedQuery) return true;
      return (
        s.name.toLowerCase().includes(normalizedQuery) ||
        s.sanskritName.toLowerCase().includes(normalizedQuery) ||
        s.familyLabel.toLowerCase().includes(normalizedQuery) ||
        s.founderOrAuthor.toLowerCase().includes(normalizedQuery) ||
        s.domain.toLowerCase().includes(normalizedQuery) ||
        s.summary.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [shastraFamilyFilter, normalizedQuery]);

  const currentPillar = PILLAR_META[activePillar];
  const heroArt = currentPillar.artwork;
  const heroChantId = `scriptures-hero-${activePillar}`;
  const isHeroChanting = speechSnap.isActive && speechSnap.sourceId === heroChantId;

  const handlePillarSwitch = (pillar: ScripturePillarId) => {
    setActivePillar(pillar);
    setSearchQuery('');
  };

  const openVedaStudy = (vedaId: string) => {
    const queue: ActiveScriptureStudyItem[] = filteredVedas
      .filter((v) => Boolean(ALL_SCRIPTURE_STUDIES[v.id]))
      .map((v) => ({
        id: v.id,
        title: v.name,
        sanskritName: v.sanskritName,
        categoryLabel: `Chaturveda · Veda 0${v.order}`,
        subtitle: `${v.epithet} · Mahavakya: ${v.mahavakyaTranslit}`,
        artwork: getArtworkForScripture(v.id, 'vedaYajna'),
        recommendedInstrument: v.recommendedInstrument,
        instrumentLabel: ext.instrumentLabels[v.recommendedInstrument] || v.recommendedInstrument,
        study: ALL_SCRIPTURE_STUDIES[v.id],
      }));
    const idx = queue.findIndex((item) => item.id === vedaId);
    if (idx >= 0) {
      setStudyModalQueue(queue);
      setStudyModalIndex(idx);
    }
  };

  const openUpanishadStudy = (upId: string) => {
    const queue: ActiveScriptureStudyItem[] = filteredMukhyaUpanishads
      .filter((u) => Boolean(ALL_SCRIPTURE_STUDIES[u.id]))
      .map((u) => ({
        id: u.id,
        title: u.name,
        sanskritName: u.sanskritName,
        categoryLabel: `Mukhya Upanishad · ${u.veda}`,
        subtitle: `${u.centralTheme} · ${u.chaptersSummary}`,
        artwork: getArtworkForScripture(u.id, 'upanishadDhyana'),
        recommendedInstrument: u.recommendedInstrument,
        instrumentLabel: ext.instrumentLabels[u.recommendedInstrument] || u.recommendedInstrument,
        study: ALL_SCRIPTURE_STUDIES[u.id],
      }));
    const idx = queue.findIndex((item) => item.id === upId);
    if (idx >= 0) {
      setStudyModalQueue(queue);
      setStudyModalIndex(idx);
    }
  };

  const openPuranaStudy = (puranaId: string) => {
    const queue: ActiveScriptureStudyItem[] = filteredPuranas
      .filter((p) => Boolean(ALL_SCRIPTURE_STUDIES[p.id]))
      .map((p) => ({
        id: p.id,
        title: p.name,
        sanskritName: p.sanskritName,
        categoryLabel: `Mahapurana ${String(p.order).padStart(2, '0')} · ${p.gunaGroup}`,
        subtitle: `${p.presidingDeity} · ${p.verseCount}`,
        artwork: getArtworkForScripture(p.id, 'vishnuShesha'),
        recommendedInstrument: p.recommendedInstrument,
        instrumentLabel: ext.instrumentLabels[p.recommendedInstrument] || p.recommendedInstrument,
        study: ALL_SCRIPTURE_STUDIES[p.id],
      }));
    const idx = queue.findIndex((item) => item.id === puranaId);
    if (idx >= 0) {
      setStudyModalQueue(queue);
      setStudyModalIndex(idx);
    }
  };

  const openUpapuranaStudy = (upNumber: number) => {
    const queue: ActiveScriptureStudyItem[] = filteredUpapuranas
      .filter((u) => Boolean(ALL_SCRIPTURE_STUDIES[`upapurana-${u.number}`]))
      .map((u) => {
        const key = `upapurana-${u.number}`;
        const artKey = UPAPURANA_ARTWORK_BY_NUMBER[u.number] || 'puranas';
        const instrument: SoundPreset = u.tradition.toLowerCase().includes('shiva') ? 'om' : 'veena';
        return {
          id: key,
          title: u.name,
          sanskritName: u.sanskritName,
          categoryLabel: `Upapurana ${String(u.number).padStart(2, '0')} · ${u.tradition}`,
          subtitle: u.focus,
          artwork: SACRED_ARTWORKS[artKey],
          recommendedInstrument: instrument,
          instrumentLabel: ext.instrumentLabels[instrument] || instrument,
          study: ALL_SCRIPTURE_STUDIES[key],
        };
      });
    const idx = queue.findIndex((item) => item.id === `upapurana-${upNumber}`);
    if (idx >= 0) {
      setStudyModalQueue(queue);
      setStudyModalIndex(idx);
    }
  };

  const openShastraStudy = (shastraId: string) => {
    const queue: ActiveScriptureStudyItem[] = filteredShastras
      .filter((s) => Boolean(ALL_SCRIPTURE_STUDIES[s.id]))
      .map((s) => ({
        id: s.id,
        title: s.name,
        sanskritName: s.sanskritName,
        categoryLabel: `Shastra ${String(s.order).padStart(2, '0')} · ${s.familyLabel}`,
        subtitle: `${s.founderOrAuthor} · ${s.domain}`,
        artwork: BESPOKE_SHASTRA_SVG_MAP[s.id]
          ? undefined
          : getArtworkForScripture(s.id, 'chanakyaScrolls'),
        recommendedInstrument: s.recommendedInstrument,
        instrumentLabel: ext.instrumentLabels[s.recommendedInstrument] || s.recommendedInstrument,
        study: ALL_SCRIPTURE_STUDIES[s.id],
      }));
    const idx = queue.findIndex((item) => item.id === shastraId);
    if (idx >= 0) {
      setStudyModalQueue(queue);
      setStudyModalIndex(idx);
    }
  };

  const activeStudyItem =
    studyModalIndex >= 0 && studyModalIndex < studyModalQueue.length
      ? studyModalQueue[studyModalIndex]
      : null;

  const handleNavigateStudy = (direction: 'prev' | 'next') => {
    if (studyModalQueue.length <= 1) return;
    setStudyModalIndex((prev) =>
      direction === 'prev'
        ? (prev - 1 + studyModalQueue.length) % studyModalQueue.length
        : (prev + 1) % studyModalQueue.length
    );
  };

  return (
    <section
      aria-label="Sanatana Dharma Vedas, Upanishads, Puranas, and Shastras Sanctuary"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 lg:py-12 space-y-8"
    >
      {/* Dynamic Per-Pillar Exhibition Hero Banner (Never Duplicated on Cards Below) */}
      <div className="rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815]">
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-[#1C1611] overflow-hidden">
          {!failedImages[`hero-${activePillar}`] ? (
            <img
              key={heroArt.key}
              src={heroArt.src}
              alt={heroArt.alt}
              referrerPolicy="no-referrer"
              onError={() => markImageFailed(`hero-${activePillar}`)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-[#E8C57B] p-6">
              <DeitySacredIcon deity="Saraswati" className="w-12 h-12" />
              <p className="font-serif text-lg">{heroArt.title}</p>
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/42 to-black/15"
          />

          <button
            type="button"
            onClick={() =>
              setLightboxArtwork({
                art: heroArt,
                subtitle: `${currentPillar.sanskrit} · ${currentPillar.label}`,
              })
            }
            aria-label={`View ${heroArt.title} in full frame`}
            className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/55 text-[#F9F6F0] text-xs font-medium hover:bg-black/75 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>View Full Picture</span>
          </button>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10 text-[#F9F6F0]">
            <p className="text-xs tracking-widest uppercase text-[#F3D18E] mb-2">
              {currentPillar.sanskrit} · {currentPillar.kicker}
            </p>
            <h1 className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-semibold leading-tight max-w-3xl [text-wrap:balance]">
              {currentPillar.heading}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#EAE3D8] max-w-2xl leading-relaxed">
              {currentPillar.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  handleToggleChant(
                    heroChantId,
                    currentPillar.heroChantTitle,
                    currentPillar.heroChantSanskrit
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B53708] text-white text-xs sm:text-sm font-medium hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
              >
                {isHeroChanting ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>Stop Chanting</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" />
                    <span>{currentPillar.heroChantLabel}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => onPlayInstrument(currentPillar.heroInstrument, 64)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 text-white text-xs sm:text-sm font-medium hover:bg-white/25 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5" />
                <span>
                  Play {ext.instrumentLabels[currentPillar.heroInstrument] || currentPillar.heroInstrument}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Clean Operational Index Ribbon */}
        <div className="px-5 sm:px-8 py-4 border-t border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E] dark:text-[#BDB5AA]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
            <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">4 Vedas</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              108 Upanishads (13 Mukhya)
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              18 Mahapuranas &amp; 18 Upapuranas
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              26 Shastra Disciplines
            </span>
          </div>
          <span className="text-[#78716C] dark:text-[#A8A095]">
            Unique Dedicated Artwork on Every Entry
          </span>
        </div>
      </div>

      {/* 4-Pillar Curated Scripture Switcher */}
      <div
        role="tablist"
        aria-label="Sacred scripture categories"
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {(Object.keys(PILLAR_META) as ScripturePillarId[]).map((pillarId) => {
          const meta = PILLAR_META[pillarId];
          const active = activePillar === pillarId;
          return (
            <button
              key={pillarId}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handlePillarSwitch(pillarId)}
              className={`text-left px-4 py-3.5 rounded-xl border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708] ${
                active
                  ? 'border-[#B53708] dark:border-[#E06A3B] bg-[#B53708] text-white'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] dark:hover:border-[#E06A3B]'
              }`}
            >
              <p
                className={`text-[11px] font-medium whitespace-nowrap truncate ${
                  active ? 'text-[#FDE6D8]' : 'text-[#B53708] dark:text-[#E06A3B]'
                }`}
              >
                {meta.sanskrit}
              </p>
              <p className="mt-0.5 font-serif text-base sm:text-lg font-semibold whitespace-nowrap truncate">
                {meta.label}
              </p>
              <p
                className={`mt-0.5 text-xs tabular-nums whitespace-nowrap truncate ${
                  active ? 'text-white/85' : 'text-[#78716C] dark:text-[#A8A095]'
                }`}
              >
                {meta.countLabel}
              </p>
            </button>
          );
        })}
      </div>

      {/* Clean Search & Sub-Category Filter Toolbar */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activePillar === 'vedas'
                  ? 'Search Rigveda, Yajurveda, Samaveda, Atharvaveda, Gayatri, Mahavakya...'
                  : activePillar === 'upanishads'
                    ? 'Search any of the 108 Upanishads (Katha, Mandukya, Taittiriya, Satyameva Jayate...)'
                    : activePillar === 'puranas'
                      ? 'Search all 18 Mahapuranas or Upapuranas (Bhagavata, Shiva, Matsya, Varaha, Kurma...)'
                      : 'Search Nyaya, Yoga, Patanjali, Panini, Ayurveda, Vastu, Natya, Arthashastra...'
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#78716C] focus:outline-none focus:border-[#B53708] dark:focus:border-[#E06A3B]"
            />
          </div>
          <p className="text-xs text-[#78716C] dark:text-[#A8A095] whitespace-nowrap">
            {currentPillar.highlights}
          </p>
        </div>

        {activePillar === 'upanishads' && (
          <div className="flex flex-wrap items-center gap-1.5">
            {VEDA_AFFILIATION_FILTERS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setUpanishadVedaFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  upanishadVedaFilter === opt.id
                    ? 'bg-[#B53708] text-white'
                    : 'bg-[#F2EDE3] dark:bg-[#24201C] text-[#44403C] dark:text-[#D6CFC5] hover:text-[#B53708]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {activePillar === 'puranas' && (
          <div className="flex flex-wrap items-center gap-1.5">
            {PURANA_GUNA_FILTERS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPuranaGunaFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  puranaGunaFilter === opt.id
                    ? 'bg-[#B53708] text-white'
                    : 'bg-[#F2EDE3] dark:bg-[#24201C] text-[#44403C] dark:text-[#D6CFC5] hover:text-[#B53708]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {activePillar === 'shastras' && (
          <div className="flex flex-wrap items-center gap-1.5">
            {SHASTRA_FAMILIES.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setShastraFamilyFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  shastraFamilyFilter === opt.id
                    ? 'bg-[#B53708] text-white'
                    : 'bg-[#F2EDE3] dark:bg-[#24201C] text-[#44403C] dark:text-[#D6CFC5] hover:text-[#B53708]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* PILLAR 1: ALL FOUR VEDAS (4/4 UNIQUE PAINTINGS, NONE REPEATING HERO) */}
      {activePillar === 'vedas' && (
        <div className="space-y-6">
          {filteredVedas.length === 0 ? (
            <EmptySearchState onReset={() => setSearchQuery('')} />
          ) : (
            filteredVedas.map((veda) => {
              const artwork = getArtworkForScripture(veda.id, 'vedaYajna');
              const study = ALL_SCRIPTURE_STUDIES[veda.id];
              return (
                <VedaCard
                  key={veda.id}
                  veda={veda}
                  artwork={artwork}
                  imageFailed={!!failedImages[`card-${veda.id}`]}
                  onImageError={() => markImageFailed(`card-${veda.id}`)}
                  onInspectArtwork={() =>
                    setLightboxArtwork({
                      art: artwork,
                      subtitle: `${veda.name} (${veda.sanskritName}) · ${veda.epithet}`,
                    })
                  }
                  expanded={!!expandedCards[veda.id]}
                  onToggleExpand={() => toggleExpand(veda.id)}
                  speechSnap={speechSnap}
                  copied={copiedId === veda.id}
                  ext={ext}
                  onChant={handleToggleChant}
                  onReadSummary={handleToggleReadSummary}
                  onCopy={handleCopyText}
                  onPlayInstrument={onPlayInstrument}
                  episodeCount={study?.episodes.length || 0}
                  shlokaCount={study?.shlokas.length || 0}
                  onOpenFullStudy={() => openVedaStudy(veda.id)}
                />
              );
            })
          )}
        </div>
      )}

      {/* PILLAR 2: UPANISHADS (FULL TEACHINGS READER + 13/13 UNIQUE PAINTINGS + 108 CANON) */}
      {activePillar === 'upanishads' && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4DDD0] dark:border-[#2C2722] pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setUpanishadViewMode('teachings')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  upanishadViewMode === 'teachings'
                    ? 'bg-[#B53708] text-white'
                    : 'bg-white dark:bg-[#1B1815] text-[#57534E] dark:text-[#BDB5AA] border border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Full Upanishads Teachings Reader (13 Principal · 108 Canon)</span>
              </button>
              <button
                type="button"
                onClick={() => setUpanishadViewMode('cards')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  upanishadViewMode === 'cards'
                    ? 'bg-[#B53708] text-white'
                    : 'bg-white dark:bg-[#1B1815] text-[#57534E] dark:text-[#BDB5AA] border border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]'
                }`}
              >
                <Maximize2 className="w-4 h-4" />
                <span>Illustrated Cards &amp; 108 Seal Directory</span>
              </button>
            </div>
            <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
              Core doctrines, Mahavakyas, Rishi dialogues, daily contemplation &amp; Sanskrit mantras
            </p>
          </div>

          {upanishadViewMode === 'teachings' ? (
            <UpanishadsFullTeachingsLibrary
              upanishads={filteredMukhyaUpanishads}
              studiesById={ALL_SCRIPTURE_STUDIES}
              speechSnap={speechSnap}
              ext={ext}
              onChant={handleToggleChant}
              onReadNarrative={handleToggleReadSummary}
              onPlayInstrument={onPlayInstrument}
              onInspectArtwork={(art, subtitle) => setLightboxArtwork({ art, subtitle })}
            />
          ) : (
            <div className="space-y-10">
              <div className="space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E4DDD0] dark:border-[#2C2722] pb-3">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      Principal Mukhya Upanishads ({filteredMukhyaUpanishads.length})
                    </h3>
                    <p className="text-xs text-[#78716C] dark:text-[#A8A095] mt-0.5">
                      Thirteen distinct devotional paintings — open any card for full teachings, dialogues &amp; Sanskrit mantras
                    </p>
                  </div>
                </div>

            {filteredMukhyaUpanishads.length === 0 ? (
              <EmptySearchState
                onReset={() => {
                  setSearchQuery('');
                  setUpanishadVedaFilter('all');
                }}
              />
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredMukhyaUpanishads.map((up) => {
                  const artwork = getArtworkForScripture(up.id, 'upanishadDhyana');
                  const study = ALL_SCRIPTURE_STUDIES[up.id];
                  return (
                    <UpanishadCard
                      key={up.id}
                      upanishad={up}
                      artwork={artwork}
                      imageFailed={!!failedImages[`card-${up.id}`]}
                      onImageError={() => markImageFailed(`card-${up.id}`)}
                      onInspectArtwork={() =>
                        setLightboxArtwork({
                          art: artwork,
                          subtitle: `${up.name} (${up.sanskritName}) · ${up.veda}`,
                        })
                      }
                      expanded={!!expandedCards[up.id]}
                      onToggleExpand={() => toggleExpand(up.id)}
                      speechSnap={speechSnap}
                      copied={copiedId === up.id}
                      ext={ext}
                      onChant={handleToggleChant}
                      onReadSummary={handleToggleReadSummary}
                      onCopy={handleCopyText}
                      onPlayInstrument={onPlayInstrument}
                      episodeCount={study?.episodes.length || 0}
                      shlokaCount={study?.shlokas.length || 0}
                      onOpenFullStudy={() => openUpanishadStudy(up.id)}
                    />
                  );
                })}
              </div>
            )}
          </div>

          {/* Complete 108 Muktikopanishad Canon Ledger with Individual Sacred Seal Medallions */}
          <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4DDD0] dark:border-[#2C2722] pb-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                  मुक्तिकोपनिषद् सूची · Illuminated Sacred Seal Directory
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  All 108 Upanishads ({filtered108Upanishads.length} Shown)
                </h3>
                <p className="mt-1 text-xs text-[#78716C] dark:text-[#A8A095]">
                  10 Rigveda · 19 Shukla Yajurveda · 32 Krishna Yajurveda · 16 Samaveda · 31 Atharvaveda — each styled with its tradition seal, Devanagari monogram, and instant Sanskrit chanting
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAll108Index((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
              >
                {showAll108Index ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    <span>Collapse 108 Index</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    <span>Show All 108 Upanishads</span>
                  </>
                )}
              </button>
            </div>

            {showAll108Index && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-3">
                {filtered108Upanishads.map((item) => {
                  const chantId = `canon-up-${item.number}`;
                  const isChanting =
                    speechSnap.isActive && speechSnap.sourceId === chantId;
                  return (
                    <div
                      key={item.number}
                      className="flex items-center justify-between gap-3 py-2.5 border-b border-[#E4DDD0]/70 dark:border-[#2C2722]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <UpanishadSealMedallion item={item} />
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-[11px] font-mono tabular-nums text-[#78716C] dark:text-[#A8A095]">
                              {String(item.number).padStart(3, '0')}.
                            </span>
                            <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
                              {item.name} Upanishad
                            </p>
                          </div>
                          <p className="mt-0.5 text-[11px] text-[#57534E] dark:text-[#BDB5AA] truncate">
                            {item.sanskritName} · {item.veda} · {item.category}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleToggleChant(
                            chantId,
                            `${item.name} Upanishad`,
                            `ॐ ${item.sanskritName} उपनिषद् । ॐ शान्तिः शान्तिः शान्तिः ॥`
                          )
                        }
                        aria-label={`Chant ${item.name} Upanishad invocation`}
                        className={`shrink-0 p-2 rounded-lg transition-colors cursor-pointer ${
                          isChanting
                            ? 'bg-[#B53708] text-white'
                            : 'text-[#78716C] hover:text-[#B53708] dark:hover:text-[#E06A3B] hover:bg-[#F9F6F0] dark:hover:bg-[#24201C]'
                        }`}
                      >
                        {isChanting ? (
                          <Square className="w-3.5 h-3.5 fill-current" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
          )}
        </div>
      )}

      {/* PILLAR 3: ALL 18 MAHAPURANAS (18/18 UNIQUE) + 18 UPAPURANAS (18/18 UNIQUE) */}
      {activePillar === 'puranas' && (
        <div className="space-y-8">
          {/* Puranas Reading Mode Switcher: Full Inline Episodes Reader vs Illustrated Cards */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4DDD0] dark:border-[#2C2722] pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setPuranaViewMode('episodes')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  puranaViewMode === 'episodes'
                    ? 'bg-[#B53708] text-white'
                    : 'bg-white dark:bg-[#1B1815] text-[#57534E] dark:text-[#BDB5AA] border border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Full Purana Episodes Reader (36 Books · {TOTAL_PURANA_EPISODES} Episodes)</span>
              </button>
              <button
                type="button"
                onClick={() => setPuranaViewMode('cards')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  puranaViewMode === 'cards'
                    ? 'bg-[#B53708] text-white'
                    : 'bg-white dark:bg-[#1B1815] text-[#57534E] dark:text-[#BDB5AA] border border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]'
                }`}
              >
                <Maximize2 className="w-4 h-4" />
                <span>Illustrated Purana Cards &amp; Directory</span>
              </button>
            </div>
            <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
              All 18 Mahapuranas (4–5 full episodes each) &amp; all 18 Upapuranas with Sanskrit shlokas
            </p>
          </div>

          {puranaViewMode === 'episodes' ? (
            <PuranaFullEpisodesLibrary
              mahapuranas={filteredPuranas}
              upapuranas={filteredUpapuranas}
              studiesById={ALL_SCRIPTURE_STUDIES}
              speechSnap={speechSnap}
              ext={ext}
              onChant={handleToggleChant}
              onReadNarrative={handleToggleReadSummary}
              onPlayInstrument={onPlayInstrument}
              onInspectArtwork={(art, subtitle) => setLightboxArtwork({ art, subtitle })}
            />
          ) : (
            <div className="space-y-10">
              <div className="space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E4DDD0] dark:border-[#2C2722] pb-3">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      All Eighteen Mahapuranas ({filteredPuranas.length})
                    </h3>
                    <p className="text-xs text-[#78716C] dark:text-[#A8A095] mt-0.5">
                      Eighteen distinct classical paintings — open any Purana card to read all 4–5 full episodes &amp; Sanskrit shlokas
                    </p>
                  </div>
                </div>

                {filteredPuranas.length === 0 ? (
                  <EmptySearchState
                    onReset={() => {
                      setSearchQuery('');
                      setPuranaGunaFilter('all');
                    }}
                  />
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {filteredPuranas.map((purana) => {
                      const artwork = getArtworkForScripture(purana.id, 'vishnuShesha');
                      const study = ALL_SCRIPTURE_STUDIES[purana.id];
                      return (
                        <PuranaCard
                          key={purana.id}
                          purana={purana}
                          artwork={artwork}
                          imageFailed={!!failedImages[`card-${purana.id}`]}
                          onImageError={() => markImageFailed(`card-${purana.id}`)}
                          onInspectArtwork={() =>
                            setLightboxArtwork({
                              art: artwork,
                              subtitle: `${purana.name} (${purana.sanskritName}) · ${purana.presidingDeity}`,
                            })
                          }
                          expanded={!!expandedCards[purana.id]}
                          onToggleExpand={() => toggleExpand(purana.id)}
                          speechSnap={speechSnap}
                          copied={copiedId === purana.id}
                          ext={ext}
                          onChant={handleToggleChant}
                          onReadSummary={handleToggleReadSummary}
                          onCopy={handleCopyText}
                          onPlayInstrument={onPlayInstrument}
                          episodeCount={study?.episodes.length || 0}
                          shlokaCount={study?.shlokas.length || 0}
                          onOpenFullStudy={() => openPuranaStudy(purana.id)}
                        />
                      );
                    })}
                  </div>
                )}
              </div>

              {/* All 18 Upapuranas Directory (18/18 Unique Thumbnails + Full Episodes Modal) */}
              <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4DDD0] dark:border-[#2C2722] pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                      अष्टादश उपपुराणानि · Companion Puranic Treasury
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      All 18 Upapuranas ({filteredUpapuranas.length})
                    </h3>
                    <p className="mt-1 text-xs text-[#78716C] dark:text-[#A8A095]">
                      Every single Upapurana paired with its own unique miniature plate, full episodes, and Sanskrit shlokas
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowUpapuranas((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {showUpapuranas ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        <span>Collapse Upapuranas</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        <span>Show All 18 Upapuranas</span>
                      </>
                    )}
                  </button>
                </div>

                {showUpapuranas && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                    {filteredUpapuranas.map((up) => {
                      const artKey = UPAPURANA_ARTWORK_BY_NUMBER[up.number] || 'puranas';
                      const art = SACRED_ARTWORKS[artKey];
                      const failKey = `upapurana-${up.number}`;
                      const upStudy = ALL_SCRIPTURE_STUDIES[`upapurana-${up.number}`];
                      return (
                        <div
                          key={up.number}
                          className="flex items-start gap-3.5 py-3 border-b border-[#E4DDD0]/75 dark:border-[#2C2722]"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxArtwork({
                                art,
                                subtitle: `${up.name} (${up.sanskritName}) · ${up.tradition}`,
                              })
                            }
                            aria-label={`View painting for ${up.name}`}
                            className="w-16 h-16 rounded-xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-[#1C1611] shrink-0 cursor-pointer hover:border-[#B53708] transition-colors"
                          >
                            {!failedImages[failKey] ? (
                              <img
                                src={art.src}
                                alt={`${up.name} classical artwork`}
                                referrerPolicy="no-referrer"
                                onError={() => markImageFailed(failKey)}
                                className={`w-full h-full object-cover ${art.objectPosition || 'object-center'}`}
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[#E8C57B]">
                                <BookOpen className="w-5 h-5" />
                              </div>
                            )}
                          </button>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-xs font-mono tabular-nums text-[#78716C] dark:text-[#A8A095]">
                                {String(up.number).padStart(2, '0')}.
                              </span>
                              <h4 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
                                {up.name}
                              </h4>
                            </div>
                            <p className="mt-0.5 text-xs text-[#B53708] dark:text-[#E06A3B]">
                              {up.sanskritName} · {up.tradition}
                            </p>
                            <p className="mt-1 text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                              {up.focus}
                            </p>
                            {upStudy && (
                              <button
                                type="button"
                                onClick={() => openUpapuranaStudy(up.number)}
                                className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
                              >
                                <BookOpen className="w-3.5 h-3.5" />
                                <span>
                                  Read Full Episodes ({upStudy.episodes.length}) &amp; Shlokas ({upStudy.shlokas.length})
                                </span>
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* PILLAR 4: ALL 26 SHASTRAS (FULL DETAILS READER + 26 ILLUSTRATED CARDS) */}
      {activePillar === 'shastras' && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4DDD0] dark:border-[#2C2722] pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShastraViewMode('reader')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  shastraViewMode === 'reader'
                    ? 'bg-[#B53708] text-white'
                    : 'bg-white dark:bg-[#1B1815] text-[#57534E] dark:text-[#BDB5AA] border border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Full Shastras Details Reader (26 Disciplines · {TOTAL_SHASTRA_EPISODES} Episodes)</span>
              </button>
              <button
                type="button"
                onClick={() => setShastraViewMode('cards')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  shastraViewMode === 'cards'
                    ? 'bg-[#B53708] text-white'
                    : 'bg-white dark:bg-[#1B1815] text-[#57534E] dark:text-[#BDB5AA] border border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]'
                }`}
              >
                <Maximize2 className="w-4 h-4" />
                <span>Illustrated Shastras Cards</span>
              </button>
            </div>
            <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
              Lineages, canonical treatises, core principles, full episodes &amp; Sanskrit sutras
            </p>
          </div>

          {shastraViewMode === 'reader' ? (
            <ShastrasFullLibrary
              shastras={filteredShastras}
              studiesById={ALL_SCRIPTURE_STUDIES}
              speechSnap={speechSnap}
              ext={ext}
              onChant={handleToggleChant}
              onReadNarrative={handleToggleReadSummary}
              onPlayInstrument={onPlayInstrument}
              onInspectArtwork={(art, subtitle) => setLightboxArtwork({ art, subtitle })}
            />
          ) : (
            <div className="space-y-6">
              {filteredShastras.length === 0 ? (
                <EmptySearchState
                  onReset={() => {
                    setSearchQuery('');
                    setShastraFamilyFilter('all');
                  }}
                />
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {filteredShastras.map((shastra) => {
                    const artwork = getArtworkForScripture(shastra.id, 'chanakyaScrolls');
                    const bespokeSvgId = BESPOKE_SHASTRA_SVG_MAP[shastra.id];
                    const study = ALL_SCRIPTURE_STUDIES[shastra.id];
                    return (
                      <ShastraCard
                        key={shastra.id}
                        shastra={shastra}
                        bespokeSvgId={bespokeSvgId}
                        artwork={artwork}
                        imageFailed={!!failedImages[`card-${shastra.id}`]}
                        onImageError={() => markImageFailed(`card-${shastra.id}`)}
                        onInspectArtwork={() =>
                          setLightboxArtwork({
                            art: artwork,
                            subtitle: `${shastra.name} (${shastra.sanskritName}) · ${shastra.founderOrAuthor}`,
                          })
                        }
                        expanded={!!expandedCards[shastra.id]}
                        onToggleExpand={() => toggleExpand(shastra.id)}
                        speechSnap={speechSnap}
                        copied={copiedId === shastra.id}
                        ext={ext}
                        onChant={handleToggleChant}
                        onReadSummary={handleToggleReadSummary}
                        onCopy={handleCopyText}
                        onPlayInstrument={onPlayInstrument}
                        episodeCount={study?.episodes.length || 0}
                        shlokaCount={study?.shlokas.length || 0}
                        onOpenFullStudy={() => openShastraStudy(shastra.id)}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Full-Screen Sacred Artwork Lightbox */}
      {lightboxArtwork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxArtwork.art.title}
          onClick={() => setLightboxArtwork(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-2xl overflow-hidden border border-[#C69338]/40 bg-[#181411] text-[#F9F6F0] shadow-2xl"
          >
            <div className="relative bg-black max-h-[72vh] overflow-hidden flex items-center justify-center">
              <img
                src={lightboxArtwork.art.src}
                alt={lightboxArtwork.art.alt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[72vh] object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxArtwork(null)}
                aria-label="Close full-screen artwork"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/65 text-white hover:bg-black/85 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6">
              {lightboxArtwork.subtitle && (
                <p className="text-xs uppercase tracking-wider text-[#F3D18E] mb-1">
                  {lightboxArtwork.subtitle}
                </p>
              )}
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F9F6F0]">
                {lightboxArtwork.art.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#D6CFC5] leading-relaxed">
                {lightboxArtwork.art.caption}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Full Episodes & Sanskrit Shlokas Reader Modal */}
      {activeStudyItem && (
        <ScriptureStudyModal
          item={activeStudyItem}
          currentIndex={studyModalIndex}
          totalCount={studyModalQueue.length}
          onClose={() => {
            setStudyModalIndex(-1);
            setStudyModalQueue([]);
          }}
          onNavigate={handleNavigateStudy}
          speechSnap={speechSnap}
          onChant={handleToggleChant}
          onReadNarrative={handleToggleReadSummary}
          onPlayInstrument={onPlayInstrument}
        />
      )}
    </section>
  );
}

/**
 * Unique illuminated seal medallion for each of the 108 Upanishads in the
 * Muktikopanishad directory (distinct geometric motif + tradition tint + Devanagari monogram).
 */
function UpanishadSealMedallion({ item }: { item: UpanishadCanonItem }) {
  const paletteByCategory: Record<
    UpanishadCanonItem['category'],
    { bg: string; ring: string; ink: string; petals: number }
  > = {
    Mukhya: { bg: '#2C1B12', ring: '#E5B45B', ink: '#F9E7C4', petals: 12 },
    'Samanya Vedanta': { bg: '#251D17', ring: '#C98A4B', ink: '#F5DFC6', petals: 8 },
    Yoga: { bg: '#1B2524', ring: '#7EB8A4', ink: '#DFF4EC', petals: 6 },
    Sannyasa: { bg: '#2E1C14', ring: '#E07A48', ink: '#FCE2D4', petals: 10 },
    Shaiva: { bg: '#1D222B', ring: '#9AB4D6', ink: '#E3EEF9', petals: 5 },
    Vaishnava: { bg: '#1E2333', ring: '#E3B963', ink: '#FBF0D5', petals: 12 },
    Shakta: { bg: '#30171D', ring: '#E38B9A', ink: '#FDE4E9', petals: 9 },
  };
  const style = paletteByCategory[item.category];
  const initial = item.sanskritName.trim().charAt(0) || 'ॐ';
  const rotation = (item.number * 15) % 90;

  return (
    <div
      aria-hidden="true"
      className="w-11 h-11 rounded-xl shrink-0 overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722]"
      style={{ backgroundColor: style.bg }}
    >
      <svg viewBox="0 0 44 44" className="w-full h-full">
        <circle
          cx="22"
          cy="22"
          r="18.5"
          fill="none"
          stroke={style.ring}
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <g transform={`rotate(${rotation} 22 22)`} stroke={style.ring} strokeOpacity="0.32" fill="none">
          {Array.from({ length: style.petals }).map((_, idx) => {
            const angle = (idx * 360) / style.petals;
            return (
              <ellipse
                key={idx}
                cx="22"
                cy="9.5"
                rx="2.3"
                ry="5"
                transform={`rotate(${angle} 22 22)`}
                strokeWidth="0.8"
              />
            );
          })}
        </g>
        <circle
          cx="22"
          cy="22"
          r="11.5"
          fill={style.bg}
          stroke={style.ring}
          strokeOpacity="0.7"
          strokeWidth="0.9"
        />
        <text
          x="22"
          y="26.5"
          textAnchor="middle"
          fill={style.ink}
          fontSize="13"
          fontFamily="serif"
          fontWeight="600"
        >
          {initial}
        </text>
      </svg>
    </div>
  );
}

/**
 * Museum-grade bespoke inline SVG manuscript folio plates for Shastras
 * centered on sacred mathematical & yantric geometry (Chandas Meru Prastara & Agama Sri Chakra).
 */
function BespokeShastraFolioPlate({
  svgId,
  captionLeft,
  captionRight,
}: {
  svgId: BespokeFolioSvgId;
  captionLeft: string;
  captionRight: string;
}) {
  return (
    <div className="relative aspect-[16/9] w-full bg-[#1C1510] overflow-hidden">
      {svgId === 'chandas-meru' ? (
        <svg
          viewBox="0 0 640 360"
          role="img"
          aria-label="Pingala Chandas Shastra Meru Prastara sacred prosody manuscript diagram"
          className="w-full h-full"
        >
          <defs>
            <radialGradient id="chandasGlow" cx="50%" cy="42%" r="60%">
              <stop offset="0%" stopColor="#4A2E14" />
              <stop offset="65%" stopColor="#24170D" />
              <stop offset="100%" stopColor="#140D08" />
            </radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#chandasGlow)" />
          <rect x="18" y="18" width="604" height="324" rx="12" fill="none" stroke="#D8A756" strokeOpacity="0.35" strokeWidth="1.2" />
          <rect x="26" y="26" width="588" height="308" rx="8" fill="none" stroke="#D8A756" strokeOpacity="0.2" strokeWidth="1" />
          {/* Golden Meru Prastara (Pingala's Combinatorial Pyramid) */}
          {[
            ['1'],
            ['1', '1'],
            ['1', '2', '1'],
            ['1', '3', '3', '1'],
            ['1', '4', '6', '4', '1'],
            ['1', '5', '10', '10', '5', '1'],
          ].map((row, rowIdx) => {
            const y = 66 + rowIdx * 40;
            const spacing = 54;
            const startX = 320 - ((row.length - 1) * spacing) / 2;
            return (
              <g key={rowIdx}>
                {row.map((val, colIdx) => {
                  const x = startX + colIdx * spacing;
                  return (
                    <g key={colIdx}>
                      <polygon
                        points={`${x},${y - 16} ${x + 22},${y} ${x},${y + 16} ${x - 22},${y}`}
                        fill="#2E1D0F"
                        stroke="#E3B562"
                        strokeOpacity="0.72"
                        strokeWidth="1.2"
                      />
                      <text
                        x={x}
                        y={y + 4.5}
                        textAnchor="middle"
                        fill="#F9E8C6"
                        fontSize="13"
                        fontFamily="serif"
                        fontWeight="600"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
          {/* Laghu & Guru Vedic Meter Symbols */}
          <text x="64" y="110" fill="#E3B562" fillOpacity="0.78" fontSize="14" fontFamily="serif">
            लघु ( | ) · गुरु ( S )
          </text>
          <text x="488" y="110" fill="#E3B562" fillOpacity="0.78" fontSize="14" fontFamily="serif">
            मेरुप्रस्तारः
          </text>
        </svg>
      ) : (
        <svg
          viewBox="0 0 640 360"
          role="img"
          aria-label="Sacred Sri Chakra Yantra and Temple Agama geometric folio plate"
          className="w-full h-full"
        >
          <defs>
            <radialGradient id="agamaGlow" cx="50%" cy="48%" r="55%">
              <stop offset="0%" stopColor="#5C2014" />
              <stop offset="55%" stopColor="#2A120E" />
              <stop offset="100%" stopColor="#140A08" />
            </radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#agamaGlow)" />
          {/* Bhupura Temple Enclosure */}
          <g stroke="#E7B963" strokeOpacity="0.55" fill="none" strokeWidth="1.3">
            <rect x="190" y="34" width="260" height="260" />
            <rect x="200" y="44" width="240" height="240" />
            <circle cx="320" cy="164" r="108" />
            <circle cx="320" cy="164" r="92" strokeOpacity="0.7" />
          </g>
          {/* 16-Petal & 8-Petal Lotus Rings */}
          <g stroke="#E7B963" strokeOpacity="0.45" fill="none">
            {Array.from({ length: 16 }).map((_, i) => (
              <ellipse
                key={i}
                cx="320"
                cy="66"
                rx="9"
                ry="16"
                transform={`rotate(${i * 22.5} 320 164)`}
              />
            ))}
          </g>
          {/* Interlocking Shiva-Shakti Triangles of Sri Yantra */}
          <g stroke="#F6D58E" strokeWidth="1.4" fill="#D98A3A" fillOpacity="0.08">
            <polygon points="320,84 244,208 396,208" />
            <polygon points="320,244 244,120 396,120" />
            <polygon points="320,104 262,196 378,196" />
            <polygon points="320,224 262,132 378,132" />
            <polygon points="320,126 284,184 356,184" />
            <polygon points="320,202 284,144 356,144" />
          </g>
          {/* Central Bindu */}
          <circle cx="320" cy="164" r="4.5" fill="#FBE6B2" />
          <text x="58" y="168" fill="#F3D18E" fillOpacity="0.7" fontSize="14" fontFamily="serif">
            आगम · श्रीचक्रम्
          </text>
          <text x="488" y="168" fill="#F3D18E" fillOpacity="0.7" fontSize="14" fontFamily="serif">
            ज्ञान · क्रिया · योग
          </text>
        </svg>
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 px-4 py-2.5 flex items-baseline justify-between gap-2 text-[#F9F6F0]">
        <p className="text-xs font-medium truncate">{captionLeft}</p>
        <p className="text-[11px] text-[#F3D18E] whitespace-nowrap shrink-0">
          {captionRight}
        </p>
      </div>
    </div>
  );
}

function EmptySearchState({ onReset }: { onReset: () => void }) {
  return (
    <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-10 text-center space-y-3">
      <p className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
        No matching scriptures found
      </p>
      <p className="text-sm text-[#78716C] dark:text-[#A8A095]">
        Try clearing your search query or switching filters to view the full canon.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="px-4 py-2 rounded-xl bg-[#B53708] text-white text-xs font-medium hover:bg-[#962D06] transition-colors cursor-pointer"
      >
        Reset Filters
      </button>
    </div>
  );
}

interface SharedCardActionProps {
  artwork: SacredArtworkSpec;
  imageFailed: boolean;
  onImageError: () => void;
  onInspectArtwork: () => void;
  expanded: boolean;
  onToggleExpand: () => void;
  speechSnap: SpeechReaderSnapshot;
  copied: boolean;
  ext: ExtendedUITranslations;
  onChant: (sourceId: string, title: string, sanskritText: string) => void;
  onReadSummary: (sourceId: string, title: string, text: string) => void;
  onCopy: (id: string, payload: string) => void;
  onPlayInstrument: (preset: SoundPreset, bpm?: number) => void;
  episodeCount: number;
  shlokaCount: number;
  onOpenFullStudy: () => void;
}

function CardArtworkBanner({
  artwork,
  failed,
  onError,
  onInspect,
  captionLeft,
  captionRight,
}: {
  artwork: SacredArtworkSpec;
  failed: boolean;
  onError: () => void;
  onInspect: () => void;
  captionLeft: string;
  captionRight?: string;
}) {
  return (
    <div className="relative aspect-[16/9] w-full bg-[#1C1611] overflow-hidden group">
      {!failed ? (
        <img
          src={artwork.src}
          alt={artwork.alt}
          referrerPolicy="no-referrer"
          onError={onError}
          className={`w-full h-full object-cover ${artwork.objectPosition || 'object-center'} transition-transform duration-500 group-hover:scale-[1.03]`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#E8C57B] p-4">
          <BookOpen className="w-8 h-8" />
          <p className="font-serif text-sm text-center">{artwork.title}</p>
        </div>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
      />
      <button
        type="button"
        onClick={onInspect}
        aria-label={`View full artwork for ${captionLeft}`}
        className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/55 text-[#F9F6F0] text-[11px] font-medium hover:bg-black/80 transition-colors cursor-pointer"
      >
        <Maximize2 className="w-3 h-3" />
        <span>View</span>
      </button>
      <div className="absolute inset-x-0 bottom-0 px-4 py-2.5 flex items-baseline justify-between gap-2 text-[#F9F6F0]">
        <p className="text-xs font-medium truncate">{captionLeft}</p>
        {captionRight && (
          <p className="text-[11px] text-[#F3D18E] whitespace-nowrap shrink-0">
            {captionRight}
          </p>
        )}
      </div>
    </div>
  );
}

function VedaCard({
  veda,
  artwork,
  imageFailed,
  onImageError,
  onInspectArtwork,
  expanded,
  onToggleExpand,
  speechSnap,
  copied,
  ext,
  onChant,
  onReadSummary,
  onCopy,
  onPlayInstrument,
  episodeCount,
  shlokaCount,
  onOpenFullStudy,
}: { veda: VedaEntry } & SharedCardActionProps) {
  const chantId = `veda-chant-${veda.id}`;
  const readId = `veda-read-${veda.id}`;
  const isChanting = speechSnap.isActive && speechSnap.sourceId === chantId;
  const isReading = speechSnap.isActive && speechSnap.sourceId === readId;

  return (
    <article className="rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815]">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Framed Classical Painting Left Column */}
        <div className="lg:col-span-4 relative bg-[#1C1611] min-h-[240px] overflow-hidden group">
          {!imageFailed ? (
            <img
              src={artwork.src}
              alt={`${veda.name} — ${artwork.alt}`}
              referrerPolicy="no-referrer"
              onError={onImageError}
              className={`w-full h-full object-cover ${artwork.objectPosition || 'object-center'} transition-transform duration-500 group-hover:scale-[1.03]`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#E8C57B] p-6">
              <BookOpen className="w-10 h-10" />
              <p className="font-serif text-base text-center">{veda.name}</p>
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
          />
          <button
            type="button"
            onClick={onInspectArtwork}
            aria-label={`Inspect painting for ${veda.name}`}
            className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-black/55 text-[#F9F6F0] text-xs font-medium hover:bg-black/80 transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Inspect</span>
          </button>
          <div className="absolute inset-x-0 bottom-0 p-4 text-[#F9F6F0]">
            <p className="text-[11px] uppercase tracking-wider text-[#F3D18E]">
              Mahavakya · {veda.mahavakyaSource}
            </p>
            <p className="mt-0.5 font-serif text-lg font-semibold">
              {veda.mahavakyaSanskrit}
            </p>
            <p className="text-xs text-[#EAE3D8]">
              {veda.mahavakyaTranslit} — {veda.mahavakyaMeaning}
            </p>
          </div>
        </div>

        {/* Editorial Study Content Right Column */}
        <div className="lg:col-span-8 p-6 sm:p-8 space-y-5">
          <div className="space-y-1.5">
            <p className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
              <span className="font-semibold text-[#B53708] dark:text-[#E06A3B]">
                Veda 0{veda.order}
              </span>
              <span aria-hidden="true"> · </span>
              <span>{veda.structureSummary}</span>
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              {veda.name}{' '}
              <span className="font-normal text-[#B53708] dark:text-[#E06A3B]">
                {veda.sanskritName}
              </span>
            </h3>
            <p className="text-sm text-[#57534E] dark:text-[#BDB5AA]">
              {veda.epithet} · Priest: {veda.priest} · Upaveda: {veda.upaveda}
            </p>
          </div>

          <p className="text-sm sm:text-[15px] text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
            {veda.overview}
          </p>

          {/* Sacred Mantra Pull-Quote */}
          <div className="py-4 border-y border-[#E4DDD0] dark:border-[#2C2722] space-y-2">
            <p className="text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
              {veda.mantraCitation}
            </p>
            <p className="font-serif text-lg sm:text-xl text-[#1C1917] dark:text-[#F4EFE6] whitespace-pre-line leading-relaxed">
              {veda.sacredMantraSanskrit}
            </p>
            <p className="text-xs italic text-[#78716C] dark:text-[#A8A095] whitespace-pre-line">
              {veda.sacredMantraTranslit}
            </p>
            <p className="text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
              {veda.sacredMantraMeaning}
            </p>
          </div>

          {/* Action Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            {episodeCount > 0 && (
              <button
                type="button"
                onClick={onOpenFullStudy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#B53708] text-white text-xs font-medium hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>
                  Full Episodes &amp; Shlokas ({episodeCount} · {shlokaCount})
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onChant(chantId, `${veda.name} Sacred Mantra`, veda.sacredMantraSanskrit)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#B53708]/40 dark:border-[#E06A3B]/40 text-[#B53708] dark:text-[#E06A3B] text-xs font-medium hover:bg-[#B53708] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              {isChanting ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Stop Chanting</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Chant Mantra</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                onReadSummary(
                  readId,
                  `${veda.name} Overview`,
                  `${veda.name}. ${veda.epithet}. Mahavakya: ${veda.mahavakyaTranslit}, meaning ${veda.mahavakyaMeaning} ${veda.overview}`
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isReading ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Stop Reading</span>
                </>
              ) : (
                <>
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Listen to Overview</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onPlayInstrument(veda.recommendedInstrument, 64)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{ext.instrumentLabels[veda.recommendedInstrument] || veda.recommendedInstrument}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onCopy(
                  veda.id,
                  `${veda.name} (${veda.sanskritName})\nMahavakya: ${veda.mahavakyaSanskrit} (${veda.mahavakyaTranslit}) — ${veda.mahavakyaMeaning}\n\n${veda.sacredMantraSanskrit}\n${veda.sacredMantraTranslit}\nMeaning: ${veda.sacredMantraMeaning}`
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Verse'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleExpand}
              className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
            >
              <span>{expanded ? 'Hide Structure' : 'Shakhas & Structure'}</span>
              {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Archival Metadata */}
      {expanded && (
        <div className="px-6 sm:px-8 py-5 border-t border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#171411] grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <dl className="space-y-2.5">
            <div className="pb-2 border-b border-[#E4DDD0]/70 dark:border-[#2C2722]">
              <dt className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">Samhita (Mantras)</dt>
              <dd className="mt-0.5 text-[#57534E] dark:text-[#BDB5AA]">{veda.fourDivisions.samhita}</dd>
            </div>
            <div className="pb-2 border-b border-[#E4DDD0]/70 dark:border-[#2C2722]">
              <dt className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">Brahmana (Ritual Prose)</dt>
              <dd className="mt-0.5 text-[#57534E] dark:text-[#BDB5AA]">{veda.fourDivisions.brahmana}</dd>
            </div>
            <div className="pb-2 border-b border-[#E4DDD0]/70 dark:border-[#2C2722]">
              <dt className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">Aranyaka (Forest Contemplation)</dt>
              <dd className="mt-0.5 text-[#57534E] dark:text-[#BDB5AA]">{veda.fourDivisions.aranyaka}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">Upanishads (Vedanta)</dt>
              <dd className="mt-0.5 text-[#57534E] dark:text-[#BDB5AA]">{veda.fourDivisions.upanishad}</dd>
            </div>
          </dl>

          <div className="space-y-4">
            <div>
              <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                Principal Suktas &amp; Hymns
              </p>
              <ul className="mt-1.5 space-y-1 text-[#57534E] dark:text-[#BDB5AA] list-disc pl-4">
                {veda.keyHymns.map((hymn) => (
                  <li key={hymn}>{hymn}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                Recensions (Shakhas)
              </p>
              <p className="mt-1 text-[#57534E] dark:text-[#BDB5AA]">
                {veda.shakhas.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

function UpanishadCard({
  upanishad,
  artwork,
  imageFailed,
  onImageError,
  onInspectArtwork,
  expanded,
  onToggleExpand,
  speechSnap,
  copied,
  ext,
  onChant,
  onReadSummary,
  onCopy,
  onPlayInstrument,
  episodeCount,
  shlokaCount,
  onOpenFullStudy,
}: { upanishad: MukhyaUpanishadEntry } & SharedCardActionProps) {
  const chantId = `up-chant-${upanishad.id}`;
  const readId = `up-read-${upanishad.id}`;
  const isChanting = speechSnap.isActive && speechSnap.sourceId === chantId;
  const isReading = speechSnap.isActive && speechSnap.sourceId === readId;

  return (
    <article className="rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] flex flex-col justify-between">
      <div>
        <CardArtworkBanner
          artwork={artwork}
          failed={imageFailed}
          onError={onImageError}
          onInspect={onInspectArtwork}
          captionLeft={artwork.title}
          captionRight={upanishad.veda}
        />

        <div className="p-6 space-y-3">
          <p className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
            <span className="font-semibold text-[#B53708] dark:text-[#E06A3B]">
              {String(upanishad.order).padStart(2, '0')}
            </span>
            <span aria-hidden="true"> · </span>
            <span>{upanishad.veda}</span>
            <span aria-hidden="true"> · </span>
            <span>{upanishad.chaptersSummary}</span>
          </p>

          <div>
            <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              {upanishad.name}
            </h4>
            <p className="text-sm text-[#B53708] dark:text-[#E06A3B] mt-0.5">
              {upanishad.sanskritName}
            </p>
          </div>

          <p className="text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
            {upanishad.overview}
          </p>

          <div className="py-3.5 border-y border-[#E4DDD0] dark:border-[#2C2722] space-y-1.5">
            <p className="font-serif text-base text-[#1C1917] dark:text-[#F4EFE6] whitespace-pre-line leading-relaxed">
              {upanishad.shantiOrKeyVerseSanskrit}
            </p>
            <p className="text-xs italic text-[#78716C] dark:text-[#A8A095] whitespace-pre-line">
              {upanishad.shantiOrKeyVerseTranslit}
            </p>
            <p className="text-xs text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
              {upanishad.shantiOrKeyVerseMeaning}
            </p>
          </div>

          {expanded && (
            <div className="pt-1 space-y-2 text-xs">
              <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                Core Theme: {upanishad.centralTheme}
              </p>
              <ul className="space-y-1 text-[#57534E] dark:text-[#BDB5AA] list-disc pl-4">
                {upanishad.keyTeachings.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 pb-6 flex flex-wrap items-center gap-2">
        {episodeCount > 0 && (
          <button
            type="button"
            onClick={onOpenFullStudy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B53708] text-white text-xs font-medium hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>
              Full Episodes &amp; Shlokas ({episodeCount} · {shlokaCount})
            </span>
          </button>
        )}
        <button
          type="button"
          onClick={() => onChant(chantId, upanishad.name, upanishad.shantiOrKeyVerseSanskrit)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#B53708]/40 dark:border-[#E06A3B]/40 text-[#B53708] dark:text-[#E06A3B] text-xs font-medium hover:bg-[#B53708] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
        >
          {isChanting ? <Square className="w-3 h-3 fill-current" /> : <Volume2 className="w-3.5 h-3.5" />}
          <span>{isChanting ? 'Stop' : 'Chant'}</span>
        </button>
        <button
          type="button"
          onClick={() =>
            onReadSummary(
              readId,
              upanishad.name,
              `${upanishad.name} from ${upanishad.veda}. ${upanishad.overview} Meaning of key verse: ${upanishad.shantiOrKeyVerseMeaning}`
            )
          }
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
        >
          {isReading ? <Square className="w-3 h-3 fill-current" /> : <BookOpen className="w-3.5 h-3.5" />}
          <span>{isReading ? 'Stop' : 'Listen'}</span>
        </button>
        <button
          type="button"
          onClick={() => onPlayInstrument(upanishad.recommendedInstrument, 64)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Play className="w-3 h-3" />
          <span>{ext.instrumentLabels[upanishad.recommendedInstrument] || upanishad.recommendedInstrument}</span>
        </button>
        <button
          type="button"
          onClick={() =>
            onCopy(
              upanishad.id,
              `${upanishad.name} (${upanishad.sanskritName})\n${upanishad.shantiOrKeyVerseSanskrit}\n${upanishad.shantiOrKeyVerseTranslit}\nMeaning: ${upanishad.shantiOrKeyVerseMeaning}`
            )
          }
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
        <button
          type="button"
          onClick={onToggleExpand}
          className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
        >
          <span>{expanded ? 'Less' : 'Teachings'}</span>
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>
    </article>
  );
}

function PuranaCard({
  purana,
  artwork,
  imageFailed,
  onImageError,
  onInspectArtwork,
  expanded,
  onToggleExpand,
  speechSnap,
  copied,
  ext,
  onChant,
  onReadSummary,
  onCopy,
  onPlayInstrument,
  episodeCount,
  shlokaCount,
  onOpenFullStudy,
}: { purana: MahapuranaEntry } & SharedCardActionProps) {
  const chantId = `purana-chant-${purana.id}`;
  const readId = `purana-read-${purana.id}`;
  const isChanting = speechSnap.isActive && speechSnap.sourceId === chantId;
  const isReading = speechSnap.isActive && speechSnap.sourceId === readId;

  return (
    <article className="rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] flex flex-col justify-between">
      <div>
        <CardArtworkBanner
          artwork={artwork}
          failed={imageFailed}
          onError={onImageError}
          onInspect={onInspectArtwork}
          captionLeft={purana.presidingDeity}
          captionRight={purana.verseCount}
        />

        <div className="p-6 space-y-3">
          <p className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
            <span className="font-semibold text-[#B53708] dark:text-[#E06A3B]">
              Purana {String(purana.order).padStart(2, '0')}
            </span>
            <span aria-hidden="true"> · </span>
            <span>{purana.gunaGroup}</span>
            <span aria-hidden="true"> · </span>
            <span>{purana.verseCount}</span>
          </p>

          <div>
            <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              {purana.name}
            </h4>
            <p className="text-sm text-[#B53708] dark:text-[#E06A3B] mt-0.5">
              {purana.sanskritName} · {purana.presidingDeity}
            </p>
          </div>

          <p className="text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
            {purana.summary}
          </p>

          <div className="py-3.5 border-y border-[#E4DDD0] dark:border-[#2C2722] space-y-1.5">
            <p className="font-serif text-base text-[#1C1917] dark:text-[#F4EFE6] whitespace-pre-line leading-relaxed">
              {purana.sacredVerseSanskrit}
            </p>
            <p className="text-xs italic text-[#78716C] dark:text-[#A8A095] whitespace-pre-line">
              {purana.sacredVerseTranslit}
            </p>
            <p className="text-xs text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
              {purana.sacredVerseMeaning}
            </p>
          </div>

          {expanded && (
            <div className="pt-1 space-y-1.5 text-xs">
              <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                Major Sacred Episodes &amp; Highlights
              </p>
              <ul className="space-y-1 text-[#57534E] dark:text-[#BDB5AA] list-disc pl-4">
                {purana.majorEpisodes.map((ep) => (
                  <li key={ep}>{ep}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 pb-6 flex flex-wrap items-center gap-2">
        {episodeCount > 0 && (
          <button
            type="button"
            onClick={onOpenFullStudy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B53708] text-white text-xs font-medium hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>
              Full Episodes &amp; Shlokas ({episodeCount} · {shlokaCount})
            </span>
          </button>
        )}
        <button
          type="button"
          onClick={() => onChant(chantId, purana.name, purana.sacredVerseSanskrit)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#B53708]/40 dark:border-[#E06A3B]/40 text-[#B53708] dark:text-[#E06A3B] text-xs font-medium hover:bg-[#B53708] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
        >
          {isChanting ? <Square className="w-3 h-3 fill-current" /> : <Volume2 className="w-3.5 h-3.5" />}
          <span>{isChanting ? 'Stop' : 'Chant'}</span>
        </button>
        <button
          type="button"
          onClick={() =>
            onReadSummary(
              readId,
              purana.name,
              `${purana.name}, dedicated to ${purana.presidingDeity}. ${purana.summary}`
            )
          }
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
        >
          {isReading ? <Square className="w-3 h-3 fill-current" /> : <BookOpen className="w-3.5 h-3.5" />}
          <span>{isReading ? 'Stop' : 'Listen'}</span>
        </button>
        <button
          type="button"
          onClick={() => onPlayInstrument(purana.recommendedInstrument, 64)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Play className="w-3 h-3" />
          <span>{ext.instrumentLabels[purana.recommendedInstrument] || purana.recommendedInstrument}</span>
        </button>
        <button
          type="button"
          onClick={() =>
            onCopy(
              purana.id,
              `${purana.name} (${purana.sanskritName})\n${purana.sacredVerseSanskrit}\n${purana.sacredVerseTranslit}\nMeaning: ${purana.sacredVerseMeaning}`
            )
          }
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
        <button
          type="button"
          onClick={onToggleExpand}
          className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
        >
          <span>{expanded ? 'Less' : 'Episodes'}</span>
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>
    </article>
  );
}

function ShastraCard({
  shastra,
  bespokeSvgId,
  artwork,
  imageFailed,
  onImageError,
  onInspectArtwork,
  expanded,
  onToggleExpand,
  speechSnap,
  copied,
  ext,
  onChant,
  onReadSummary,
  onCopy,
  onPlayInstrument,
  episodeCount,
  shlokaCount,
  onOpenFullStudy,
}: {
  shastra: ShastraEntry;
  bespokeSvgId?: BespokeFolioSvgId;
} & SharedCardActionProps) {
  const chantId = `shastra-chant-${shastra.id}`;
  const readId = `shastra-read-${shastra.id}`;
  const isChanting = speechSnap.isActive && speechSnap.sourceId === chantId;
  const isReading = speechSnap.isActive && speechSnap.sourceId === readId;

  return (
    <article className="rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] flex flex-col justify-between">
      <div>
        {bespokeSvgId ? (
          <BespokeShastraFolioPlate
            svgId={bespokeSvgId}
            captionLeft={
              bespokeSvgId === 'chandas-meru'
                ? 'Pingala Meru Prastara & Vedic Prosody'
                : 'Sri Chakra Yantra & Agama Consecration'
            }
            captionRight={shastra.founderOrAuthor}
          />
        ) : (
          <CardArtworkBanner
            artwork={artwork}
            failed={imageFailed}
            onError={onImageError}
            onInspect={onInspectArtwork}
            captionLeft={artwork.title}
            captionRight={shastra.founderOrAuthor}
          />
        )}

        <div className="p-6 space-y-3">
          <p className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
            <span className="font-semibold text-[#B53708] dark:text-[#E06A3B]">
              {String(shastra.order).padStart(2, '0')}
            </span>
            <span aria-hidden="true"> · </span>
            <span>{shastra.familyLabel}</span>
          </p>

          <div>
            <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              {shastra.name}
            </h4>
            <p className="text-sm text-[#B53708] dark:text-[#E06A3B] mt-0.5">
              {shastra.sanskritName} · {shastra.founderOrAuthor}
            </p>
          </div>

          <p className="text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
            {shastra.summary}
          </p>

          <div className="py-3.5 border-y border-[#E4DDD0] dark:border-[#2C2722] space-y-1.5">
            <p className="font-serif text-base text-[#1C1917] dark:text-[#F4EFE6] whitespace-pre-line leading-relaxed">
              {shastra.signatureSutraSanskrit}
            </p>
            <p className="text-xs italic text-[#78716C] dark:text-[#A8A095] whitespace-pre-line">
              {shastra.signatureSutraTranslit}
            </p>
            <p className="text-xs text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
              {shastra.signatureSutraMeaning}
            </p>
          </div>

          {expanded && (
            <div className="pt-1 space-y-3 text-xs">
              <div>
                <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  Core Principles ({shastra.domain})
                </p>
                <ul className="mt-1 space-y-1 text-[#57534E] dark:text-[#BDB5AA] list-disc pl-4">
                  {shastra.keyPrinciples.map((kp) => (
                    <li key={kp}>{kp}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  Foundational Treatises
                </p>
                <p className="mt-0.5 text-[#57534E] dark:text-[#BDB5AA]">
                  {shastra.foundationalTexts.join(' · ')}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 pb-6 flex flex-wrap items-center gap-2">
        {episodeCount > 0 && (
          <button
            type="button"
            onClick={onOpenFullStudy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B53708] text-white text-xs font-medium hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>
              Full Episodes &amp; Shlokas ({episodeCount} · {shlokaCount})
            </span>
          </button>
        )}
        <button
          type="button"
          onClick={() => onChant(chantId, shastra.name, shastra.signatureSutraSanskrit)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#B53708]/40 dark:border-[#E06A3B]/40 text-[#B53708] dark:text-[#E06A3B] text-xs font-medium hover:bg-[#B53708] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
        >
          {isChanting ? <Square className="w-3 h-3 fill-current" /> : <Volume2 className="w-3.5 h-3.5" />}
          <span>{isChanting ? 'Stop' : 'Chant Sutra'}</span>
        </button>
        <button
          type="button"
          onClick={() =>
            onReadSummary(
              readId,
              shastra.name,
              `${shastra.name} by ${shastra.founderOrAuthor}. ${shastra.summary}`
            )
          }
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
        >
          {isReading ? <Square className="w-3 h-3 fill-current" /> : <BookOpen className="w-3.5 h-3.5" />}
          <span>{isReading ? 'Stop' : 'Listen'}</span>
        </button>
        <button
          type="button"
          onClick={() => onPlayInstrument(shastra.recommendedInstrument, 64)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Play className="w-3 h-3" />
          <span>{ext.instrumentLabels[shastra.recommendedInstrument] || shastra.recommendedInstrument}</span>
        </button>
        <button
          type="button"
          onClick={() =>
            onCopy(
              shastra.id,
              `${shastra.name} (${shastra.sanskritName}) — ${shastra.founderOrAuthor}\n${shastra.signatureSutraSanskrit}\n${shastra.signatureSutraTranslit}\nMeaning: ${shastra.signatureSutraMeaning}`
            )
          }
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
        <button
          type="button"
          onClick={onToggleExpand}
          className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
        >
          <span>{expanded ? 'Less' : 'Details'}</span>
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>
    </article>
  );
}
