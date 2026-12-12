import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  GitBranch,
  Layers,
  LayoutGrid,
  Link2,
  Search,
  Sparkles,
  Square,
  Table2,
  Users,
  Volume2,
} from 'lucide-react';
import type { LanguageCode } from '../i18n/translations';
import {
  ALL_MUKOTI_DEVATALU,
  ALLIED_MUKOTI_PANTHEON_ORDERS,
  COSMIC_INTERLINK_BRIDGES,
  MUKOTI_GROUP_META,
  MUKOTI_THIRTY_THREE_EXPANSION,
  VAMSHAM_GENERATIONS,
  type MukotiDevata,
  type MukotiGroupId,
} from '../data/mukotiDevataluData';
import {
  sacredSpeechReader,
  type SpeechReaderSnapshot,
} from '../utils/sacredSpeechReader';
import {
  getMukotiDevataArtwork,
  getMukotiOrderArtwork,
  MUKOTI_GROUP_ARTWORK_MAP,
  SACRED_ARTWORKS,
} from '../data/sacredArtwork';

interface MukotiDevataluTabProps {
  language: LanguageCode;
}

type MukotiViewTab = 'directory' | 'vamsham' | 'interlinks' | 'extended' | 'meaning';

const GROUP_ORDER: MukotiGroupId[] = ['aditya', 'rudra', 'vasu', 'ashwini'];

const GROUP_ACCENT_STYLES: Record<
  MukotiGroupId,
  {
    border: string;
    text: string;
    softBg: string;
    activeBg: string;
    svgStroke: string;
    svgFillLight: string;
    svgFillDark: string;
  }
> = {
  aditya: {
    border: 'border-amber-700/25 dark:border-amber-500/30',
    text: 'text-amber-800 dark:text-amber-300',
    softBg: 'bg-amber-50/60 dark:bg-amber-950/20',
    activeBg: 'bg-[#F5EBD9] dark:bg-[#2E2419] text-[#8B3E0E] dark:text-[#ECC28E] border-[#C9A679] dark:border-[#785C3A]',
    svgStroke: '#B45309',
    svgFillLight: '#FFFBEB',
    svgFillDark: '#2A1E10',
  },
  rudra: {
    border: 'border-rose-800/25 dark:border-rose-500/30',
    text: 'text-rose-800 dark:text-rose-300',
    softBg: 'bg-rose-50/55 dark:bg-rose-950/20',
    activeBg: 'bg-[#F5E6E7] dark:bg-[#2C1E21] text-[#842029] dark:text-[#E8A7AF] border-[#C99B9F] dark:border-[#6F474C]',
    svgStroke: '#9F1239',
    svgFillLight: '#FFF1F2',
    svgFillDark: '#2A1419',
  },
  vasu: {
    border: 'border-emerald-800/25 dark:border-emerald-500/30',
    text: 'text-emerald-800 dark:text-emerald-300',
    softBg: 'bg-emerald-50/55 dark:bg-emerald-950/20',
    activeBg: 'bg-[#E5F1EC] dark:bg-[#192822] text-[#175B43] dark:text-[#96D5BC] border-[#8FBCA9] dark:border-[#3A6554]',
    svgStroke: '#047857',
    svgFillLight: '#ECFDF5',
    svgFillDark: '#10261E',
  },
  ashwini: {
    border: 'border-indigo-800/25 dark:border-indigo-400/30',
    text: 'text-indigo-800 dark:text-indigo-300',
    softBg: 'bg-indigo-50/55 dark:bg-indigo-950/20',
    activeBg: 'bg-[#EAEBF7] dark:bg-[#1E2033] text-[#353380] dark:text-[#B4B9F2] border-[#9EA2CF] dark:border-[#494E82]',
    svgStroke: '#4338CA',
    svgFillLight: '#EEF2FF',
    svgFillDark: '#171930',
  },
};

const GROUP_SHORT_LABELS: Record<MukotiGroupId, string> = {
  aditya: '12 Adityas',
  rudra: '11 Rudras',
  vasu: '8 Vasus',
  ashwini: '2 Ashwini Kumaras',
};

export function MukotiDevataluTab({ language }: MukotiDevataluTabProps) {
  const [activeTab, setActiveTab] = useState<MukotiViewTab>('directory');
  const [directoryViewMode, setDirectoryViewMode] = useState<'inspector' | 'table'>('inspector');
  const [selectedGroup, setSelectedGroup] = useState<'all' | MukotiGroupId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDevataId, setSelectedDevataId] = useState<string>(
    ALL_MUKOTI_DEVATALU[0].id
  );
  const [highlightedMapClan, setHighlightedMapClan] = useState<'all' | MukotiGroupId>('all');
  const [copiedMantraId, setCopiedMantraId] = useState<string | null>(null);
  const [speechSnap, setSpeechSnap] = useState<SpeechReaderSnapshot>(() =>
    sacredSpeechReader.getSnapshot()
  );
  const detailPanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return sacredSpeechReader.subscribe((next) => setSpeechSnap(next));
  }, []);

  const devataById = useMemo(() => {
    const map: Record<string, MukotiDevata> = {};
    for (const d of ALL_MUKOTI_DEVATALU) {
      map[d.id] = d;
    }
    return map;
  }, []);

  const filteredDevatas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_MUKOTI_DEVATALU.filter((devata) => {
      if (selectedGroup !== 'all' && devata.group !== selectedGroup) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        String(devata.number),
        devata.name,
        devata.sanskrit,
        devata.telugu,
        devata.epithet,
        devata.domain,
        devata.monthOrElement,
        devata.fatherName,
        devata.fatherVamsham,
        devata.motherName,
        devata.motherVamsham,
        devata.consort,
        devata.progeny,
        devata.history,
        devata.scripturalSource,
        ...devata.interlinks.map((i) => `${i.targetLabel} ${i.relation} ${i.explanation}`),
      ]
        .join(' ')
        .toLowerCase();
      return q.split(/\s+/).every((tok) => haystack.includes(tok));
    });
  }, [selectedGroup, searchQuery]);

  const activeDevata: MukotiDevata = useMemo(() => {
    const foundInFiltered = filteredDevatas.find((d) => d.id === selectedDevataId);
    if (foundInFiltered) return foundInFiltered;
    return filteredDevatas[0] ?? ALL_MUKOTI_DEVATALU[0];
  }, [filteredDevatas, selectedDevataId]);

  const activeGroupMeta = MUKOTI_GROUP_META[activeDevata.group];
  const activeStyle = GROUP_ACCENT_STYLES[activeDevata.group];
  const activeDevataArtwork = getMukotiDevataArtwork(activeDevata.id, activeDevata.group);
  const cosmicAssemblyArtwork = SACRED_ARTWORKS.mukotiCosmicVamsham;

  const handleSelectDevata = (id: string, scrollOnMobile = true) => {
    setSelectedDevataId(id);
    if (scrollOnMobile && window.innerWidth < 1024 && detailPanelRef.current) {
      detailPanelRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToInterlinkedDevata = (targetId?: string) => {
    if (!targetId || !devataById[targetId]) return;
    setActiveTab('directory');
    setDirectoryViewMode('inspector');
    setSelectedGroup('all');
    setSearchQuery('');
    setSelectedDevataId(targetId);
    window.setTimeout(() => {
      detailPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleOpenGroupInDirectory = (group: MukotiGroupId) => {
    setActiveTab('directory');
    setSelectedGroup(group);
    setSearchQuery('');
    const first = ALL_MUKOTI_DEVATALU.find((d) => d.group === group);
    if (first) setSelectedDevataId(first.id);
  };

  const handleCopyMantra = async (devata: MukotiDevata) => {
    try {
      await navigator.clipboard.writeText(devata.mantra);
      setCopiedMantraId(devata.id);
      window.setTimeout(() => {
        setCopiedMantraId((curr) => (curr === devata.id ? null : curr));
      }, 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const historySpeechId = `mukoti-history-${activeDevata.id}-${language}`;
  const mantraSpeechId = `mukoti-mantra-${activeDevata.id}`;
  const isReadingHistory =
    speechSnap.isActive && speechSnap.sourceId === historySpeechId;
  const isChantingMantra =
    speechSnap.isActive && speechSnap.sourceId === mantraSpeechId;

  const handleToggleReadHistory = () => {
    if (isReadingHistory) {
      sacredSpeechReader.stop();
      return;
    }
    const narration = [
      `${activeDevata.name}. ${activeDevata.epithet}.`,
      `Group: ${activeGroupMeta.title}.`,
      `Father Lineage: ${activeDevata.fatherName}. ${activeDevata.fatherVamsham}.`,
      `Mother Lineage: ${activeDevata.motherName}. ${activeDevata.motherVamsham}.`,
      `Domain: ${activeDevata.domain}.`,
      `Puranic History: ${activeDevata.history}`,
    ].join('\n');

    sacredSpeechReader.readText({
      sourceId: historySpeechId,
      title: `${activeDevata.name} — Mukoti Devatalu`,
      text: narration,
      language,
    });
  };

  const handleToggleChantMantra = () => {
    if (isChantingMantra) {
      sacredSpeechReader.stop();
      return;
    }
    const cleanMantra = activeDevata.mantra
      .replace(/\s*[·•|/]\s*/g, ' ॥ ')
      .replace(/\s+/g, ' ')
      .trim();
    const chantScript = `${cleanMantra} ॥\n${cleanMantra} ॥\n${cleanMantra} ॥`;

    sacredSpeechReader.readText({
      sourceId: mantraSpeechId,
      title: `${activeDevata.name} Mantra`,
      text: chantScript,
      language: 'sa',
      recitationStyle: 'sanskrit-chant',
    });
  };

  const filteredInterlinkBridges = useMemo(() => {
    if (highlightedMapClan === 'all') return COSMIC_INTERLINK_BRIDGES;
    const matchToken: Record<MukotiGroupId, string> = {
      aditya: 'aditya',
      rudra: 'rudra',
      vasu: 'vasu',
      ashwini: 'ashwini',
    };
    const token = matchToken[highlightedMapClan];
    return COSMIC_INTERLINK_BRIDGES.filter((b) =>
      b.clansConnected.some((c) => c.toLowerCase().includes(token))
    );
  }, [highlightedMapClan]);

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      {/* Editorial Header */}
      <header className="pb-8 border-b border-[#E4DDD0] dark:border-[#2C2722] space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs tracking-[0.2em] uppercase text-[#9A3A14] dark:text-[#E0A36E] font-medium flex flex-wrap items-center gap-2">
              <span>Sanātana Dharma Vedic Archive</span>
              <span aria-hidden="true">·</span>
              <span lang="sa" className="normal-case tracking-normal text-sm">
                त्रयस्त्रिंशत् कोटि देवताः
              </span>
              <span aria-hidden="true">·</span>
              <span lang="te" className="normal-case tracking-normal text-sm">
                ముక్కోటి దేవతలు
              </span>
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-tight">
              Mukoti Devatalu — All 33 Koti Devatas, Vamsham &amp; Cosmic Interlinks
            </h1>
            <p className="text-sm sm:text-base text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
              Complete Vedic &amp; Puranic archive of all 33 Mukoti Devatalu (12 Adityas + 11 Rudras + 8 Vasus + 2 Ashwini Kumaras) — tracing every Devata’s sacred history, Father (Pitru) &amp; Mother (Matru) Vamsham genealogy, and how all lineages unite into one cosmic family tree.
            </p>
          </div>

          {/* Framed Sacred Cosmic Assembly Painting */}
          <figure className="lg:col-span-5 bg-[#FFFFFF] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] p-2">
            <div className="aspect-[16/9] overflow-hidden bg-[#F4EFE6] dark:bg-[#141210]">
              <img
                src={cosmicAssemblyArtwork.src}
                alt={cosmicAssemblyArtwork.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="px-2 pt-2 pb-1 text-[11px] text-[#6B6257] dark:text-[#A89E91] leading-snug">
              <span className="font-serif font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                {cosmicAssemblyArtwork.title}:
              </span>{' '}
              Brahma, Maharshi Kashyapa, Aditi Devi &amp; the 33 Mukoti Devatalu united around the sacred Kalpavriksha.
            </figcaption>
          </figure>
        </div>

        {/* 4-Clan Illustrated Gallery Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {GROUP_ORDER.map((gid) => {
            const meta = MUKOTI_GROUP_META[gid];
            const clanArt = SACRED_ARTWORKS[MUKOTI_GROUP_ARTWORK_MAP[gid]];
            const isSelected = activeTab === 'directory' && selectedGroup === gid;
            return (
              <button
                key={gid}
                type="button"
                onClick={() => handleOpenGroupInDirectory(gid)}
                className={`group text-left overflow-hidden border transition-colors ${
                  isSelected
                    ? 'bg-[#F6EFE2] dark:bg-[#26201A] border-[#C9A679] dark:border-[#785C3A]'
                    : 'bg-[#FFFFFF] dark:bg-[#1B1815] border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#C9A679] dark:hover:border-[#6A5640]'
                }`}
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#F4EFE6] dark:bg-[#141210]">
                  <img
                    src={clanArt.src}
                    alt={clanArt.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-3 flex items-baseline justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
                      {GROUP_SHORT_LABELS[gid]}
                    </div>
                    <div lang="te" className="text-[11px] text-[#78716C] dark:text-[#A8A095] truncate">
                      {meta.telugu}
                    </div>
                  </div>
                  <span className="font-serif text-lg font-semibold tabular-nums text-[#8A3210] dark:text-[#E8BE8B] shrink-0">
                    {meta.count}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Sub-navigation Tabs (Calm, Pleasant Warm Parchment Styling) */}
        <nav
          aria-label="Mukoti Devatalu sections"
          className="flex flex-wrap gap-2 pt-1"
        >
          {(
            [
              {
                id: 'directory',
                label: 'All 33 Devatalu & History',
                icon: BookOpen,
              },
              {
                id: 'vamsham',
                label: 'Father & Mother Vamsham Tree',
                icon: GitBranch,
              },
              {
                id: 'interlinks',
                label: 'Cosmic Interlink Map',
                icon: Link2,
              },
              {
                id: 'extended',
                label: 'Extended Pantheon Orders',
                icon: Layers,
              },
              {
                id: 'meaning',
                label: '33 Koti → 33 Crore Meaning',
                icon: Sparkles,
              },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border transition-colors ${
                  active
                    ? 'bg-[#F4EBD9] dark:bg-[#2A231C] text-[#8A3210] dark:text-[#ECC28E] border-[#C9A679] dark:border-[#785C3A] shadow-xs'
                    : 'bg-[#FFFFFF] dark:bg-[#1B1815] text-[#57534E] dark:text-[#C8BFB3] border-[#E4DDD0] dark:border-[#2C2722] hover:bg-[#FAF5EB] dark:hover:bg-[#231E19] hover:border-[#CBB089] dark:hover:border-[#5C4B38]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* ===================================================================== */}
      {/* TAB 1: ALL 33 MUKOTI DEVATALU DIRECTORY & DETAIL INSPECTOR             */}
      {/* ===================================================================== */}
      {activeTab === 'directory' && (
        <div className="space-y-6">
          {/* Search + Clan Filter Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any of the 33 Devatas, Sanskrit/Telugu name, Kashyapa, Aditi, Bhishma, Hanuman..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FFFFFF] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#78716C] focus:outline-none focus:border-[#B53708] dark:focus:border-[#E06A3B]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedGroup('all')}
                className={`px-3.5 py-2 text-xs font-medium uppercase tracking-wider border transition-colors ${
                  selectedGroup === 'all'
                    ? 'bg-[#1C1917] dark:bg-[#F4EFE6] text-white dark:text-[#141210] border-[#1C1917] dark:border-[#F4EFE6]'
                    : 'bg-[#FFFFFF] dark:bg-[#1B1815] text-[#57534E] dark:text-[#BDB5AA] border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]'
                }`}
              >
                All 33 ({ALL_MUKOTI_DEVATALU.length})
              </button>
              {GROUP_ORDER.map((gid) => {
                const isSelected = selectedGroup === gid;
                const style = GROUP_ACCENT_STYLES[gid];
                return (
                  <button
                    key={gid}
                    type="button"
                    onClick={() => setSelectedGroup(gid)}
                    className={`px-3.5 py-2 text-xs font-medium uppercase tracking-wider border transition-colors ${
                      isSelected
                        ? style.activeBg
                        : 'bg-[#FFFFFF] dark:bg-[#1B1815] text-[#57534E] dark:text-[#BDB5AA] border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]'
                    }`}
                  >
                    {GROUP_SHORT_LABELS[gid]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Group Overview Banner when filtered */}
          {selectedGroup !== 'all' && (
            <div className="p-5 bg-[#F9F6F0] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  {MUKOTI_GROUP_META[selectedGroup].title}
                </h2>
                <div className="flex items-center gap-3 text-sm text-[#78716C] dark:text-[#A8A095]">
                  <span lang="sa">{MUKOTI_GROUP_META[selectedGroup].sanskrit}</span>
                  <span aria-hidden="true">·</span>
                  <span lang="te">{MUKOTI_GROUP_META[selectedGroup].telugu}</span>
                </div>
              </div>
              <p className="text-sm text-[#44403C] dark:text-[#D6CFC4] leading-relaxed">
                {MUKOTI_GROUP_META[selectedGroup].summary}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="p-3 bg-[#FFFFFF] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722]">
                  <span className="uppercase tracking-wider font-semibold text-[#B53708] dark:text-[#E06A3B] block mb-1">
                    Pitru (Father) Vamsham
                  </span>
                  <span className="text-[#44403C] dark:text-[#D6CFC4]">
                    {MUKOTI_GROUP_META[selectedGroup].fatherLineage}
                  </span>
                </div>
                <div className="p-3 bg-[#FFFFFF] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722]">
                  <span className="uppercase tracking-wider font-semibold text-[#B53708] dark:text-[#E06A3B] block mb-1">
                    Matru (Mother) Vamsham
                  </span>
                  <span className="text-[#44403C] dark:text-[#D6CFC4]">
                    {MUKOTI_GROUP_META[selectedGroup].motherLineage}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* View Mode Bar: Inspector vs Master Table of All 33 */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
              Showing <strong className="text-[#1C1917] dark:text-[#F4EFE6]">{filteredDevatas.length}</strong> of 33 Mukoti Devatalu
            </p>
            <div className="inline-flex border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FFFFFF] dark:bg-[#1B1815]">
              <button
                type="button"
                onClick={() => setDirectoryViewMode('inspector')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors ${
                  directoryViewMode === 'inspector'
                    ? 'bg-[#F4EBD9] dark:bg-[#2A231C] text-[#8A3210] dark:text-[#ECC28E]'
                    : 'text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Detailed Inspector</span>
              </button>
              <button
                type="button"
                onClick={() => setDirectoryViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border-l border-[#E4DDD0] dark:border-[#2C2722] transition-colors ${
                  directoryViewMode === 'table'
                    ? 'bg-[#F4EBD9] dark:bg-[#2A231C] text-[#8A3210] dark:text-[#ECC28E]'
                    : 'text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                <span>All 33 Master Table</span>
              </button>
            </div>
          </div>

          {directoryViewMode === 'table' ? (
            <div className="overflow-x-auto bg-[#FFFFFF] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#141210] text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                    <th className="py-3 px-3.5 font-semibold">#</th>
                    <th className="py-3 px-3.5 font-semibold">Devata Name (Sanskrit / Telugu)</th>
                    <th className="py-3 px-3.5 font-semibold">Clan</th>
                    <th className="py-3 px-3.5 font-semibold">Father (Pitru)</th>
                    <th className="py-3 px-3.5 font-semibold">Mother (Matru)</th>
                    <th className="py-3 px-3.5 font-semibold">Domain</th>
                    <th className="py-3 px-3.5 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EAE0] dark:divide-[#2C2722] text-xs">
                  {filteredDevatas.map((devata) => {
                    const gStyle = GROUP_ACCENT_STYLES[devata.group];
                    const rowArt = getMukotiDevataArtwork(devata.id, devata.group);
                    return (
                      <tr
                        key={devata.id}
                        className="hover:bg-[#FAF7F2]/70 dark:hover:bg-[#141210]/60 transition-colors"
                      >
                        <td className="py-3 px-3.5 font-mono tabular-nums text-[#78716C] dark:text-[#A8A095]">
                          {String(devata.number).padStart(2, '0')}
                        </td>
                        <td className="py-3 px-3.5 min-w-[240px]">
                          <div className="flex items-center gap-3">
                            <img
                              src={rowArt.src}
                              alt={devata.name}
                              loading="lazy"
                              className="w-11 h-11 object-cover border border-[#E4DDD0] dark:border-[#2C2722] shrink-0"
                            />
                            <div>
                              <div className="font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                                {devata.name}
                              </div>
                              <div className="text-[11px] text-[#78716C] dark:text-[#A8A095] flex flex-wrap gap-1.5 mt-0.5">
                                <span lang="sa">{devata.sanskrit}</span>
                                <span aria-hidden="true">·</span>
                                <span lang="te">{devata.telugu}</span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className={`py-3 px-3.5 font-semibold whitespace-nowrap ${gStyle.text}`}>
                          {GROUP_SHORT_LABELS[devata.group]}
                        </td>
                        <td className="py-3 px-3.5 text-[#44403C] dark:text-[#D6CFC4] min-w-[150px]">
                          {devata.fatherName}
                        </td>
                        <td className="py-3 px-3.5 text-[#44403C] dark:text-[#D6CFC4] min-w-[150px]">
                          {devata.motherName}
                        </td>
                        <td className="py-3 px-3.5 text-[#57534E] dark:text-[#BDB5AA] min-w-[200px]">
                          {devata.domain}
                        </td>
                        <td className="py-3 px-3.5 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedDevataId(devata.id);
                              setDirectoryViewMode('inspector');
                              window.setTimeout(() => {
                                detailPanelRef.current?.scrollIntoView({
                                  behavior: 'smooth',
                                  block: 'start',
                                });
                              }, 60);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium bg-[#FAF7F2] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#B53708] dark:text-[#E06A3B] hover:border-[#B53708]"
                          >
                            <span>Full History</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            /* Split Master-Detail Grid */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Roster: All Matching Mukoti Devatalu */}
            <div className="lg:col-span-5 space-y-2 max-h-[820px] overflow-y-auto pr-1">
              <div className="flex items-center justify-between px-1 pb-1 text-xs uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                <span>Showing {filteredDevatas.length} of 33 Mukoti Devatalu</span>
                <span>Select to inspect</span>
              </div>

              {filteredDevatas.length === 0 ? (
                <div className="p-8 text-center bg-[#FFFFFF] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] space-y-2">
                  <p className="text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                    No Mukoti Devata matched “{searchQuery}”
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedGroup('all');
                    }}
                    className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B] underline"
                  >
                    Reset search and view all 33 Devatalu
                  </button>
                </div>
              ) : (
                filteredDevatas.map((devata) => {
                  const isCurrent = devata.id === activeDevata.id;
                  const gStyle = GROUP_ACCENT_STYLES[devata.group];
                  const thumbArt = getMukotiDevataArtwork(devata.id, devata.group);
                  return (
                    <button
                      key={devata.id}
                      type="button"
                      onClick={() => handleSelectDevata(devata.id)}
                      className={`w-full text-left p-3.5 border transition-colors ${
                        isCurrent
                          ? 'bg-[#FAF5EB] dark:bg-[#251F19] border-[#C9A679] dark:border-[#785C3A]'
                          : 'bg-[#FFFFFF] dark:bg-[#1B1815] border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#CBB089] dark:hover:border-[#5C4B38]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={thumbArt.src}
                          alt={devata.name}
                          loading="lazy"
                          className="w-14 h-14 object-cover border border-[#E4DDD0] dark:border-[#2C2722] shrink-0"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs font-semibold tabular-nums text-[#78716C] dark:text-[#A8A095]">
                                  #{String(devata.number).padStart(2, '0')}
                                </span>
                                <span
                                  className={`text-[11px] uppercase tracking-wider font-semibold ${gStyle.text}`}
                                >
                                  {GROUP_SHORT_LABELS[devata.group]}
                                </span>
                              </div>
                              <h3 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
                                {devata.name}
                              </h3>
                            </div>
                            <div className="text-right shrink-0 space-y-0.5">
                              <div
                                lang="sa"
                                className="text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6]"
                              >
                                {devata.sanskrit}
                              </div>
                              <div
                                lang="te"
                                className="text-[11px] text-[#78716C] dark:text-[#A8A095]"
                              >
                                {devata.telugu}
                              </div>
                            </div>
                          </div>
                          <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] line-clamp-1">
                            {devata.epithet}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2.5 pt-2 border-t border-[#F0EAE0] dark:border-[#2C2722] flex items-center justify-between gap-2 text-[11px] text-[#78716C] dark:text-[#A8A095]">
                        <span className="truncate">
                          Father: {devata.fatherName} · Mother: {devata.motherName}
                        </span>
                        <span className="shrink-0 font-medium text-[#8A3210] dark:text-[#E8BE8B]">
                          {devata.interlinks.length} links
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Right Inspector: Complete Profile, Artwork, Pitru/Matru Vamsham, History & Interlinks */}
            <div
              ref={detailPanelRef}
              className="lg:col-span-7 bg-[#FFFFFF] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] overflow-hidden lg:sticky lg:top-24"
            >
              {/* Framed Sacred Painting Banner for Active Devata */}
              <figure className="border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#141210]">
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={activeDevataArtwork.src}
                    alt={`${activeDevata.name} — ${activeDevataArtwork.alt}`}
                    className={`w-full h-full object-cover ${activeDevataArtwork.objectPosition || 'object-center'}`}
                  />
                </div>
                <figcaption className="px-6 py-2.5 text-[11px] text-[#6B6257] dark:text-[#A89E91] flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong className="font-serif font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {activeDevata.name}
                    </strong>{' '}
                    — {activeDevataArtwork.caption}
                  </span>
                </figcaption>
              </figure>

              <div className="p-6 sm:p-8 space-y-6">
              {/* Title Strip */}
              <div className="pb-5 border-b border-[#E4DDD0] dark:border-[#2C2722] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] font-semibold">
                    <span className="tabular-nums text-[#78716C] dark:text-[#A8A095]">
                      Devata {String(activeDevata.number).padStart(2, '0')} / 33
                    </span>
                    <span aria-hidden="true" className="text-[#D6CFC4]">
                      ·
                    </span>
                    <span className={activeStyle.text}>{activeGroupMeta.title}</span>
                  </div>

                  {/* Audio Action Buttons */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleToggleChantMantra}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors ${
                        isChantingMantra
                          ? 'bg-[#F4EBD9] dark:bg-[#2A231C] text-[#8A3210] dark:text-[#ECC28E] border-[#C9A679] dark:border-[#785C3A]'
                          : 'bg-[#FAF7F2] dark:bg-[#141210] text-[#1C1917] dark:text-[#F4EFE6] border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#C9A679]'
                      }`}
                    >
                      {isChantingMantra ? (
                        <Square className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>{isChantingMantra ? 'Stop Chant' : 'Chant Mantra (3×)'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleToggleReadHistory}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors ${
                        isReadingHistory
                          ? 'bg-[#F4EBD9] dark:bg-[#2A231C] text-[#8A3210] dark:text-[#ECC28E] border-[#C9A679] dark:border-[#785C3A]'
                          : 'bg-[#FAF7F2] dark:bg-[#141210] text-[#1C1917] dark:text-[#F4EFE6] border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#C9A679]'
                      }`}
                    >
                      {isReadingHistory ? (
                        <Square className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>{isReadingHistory ? 'Stop Reading' : 'Read History'}</span>
                    </button>
                  </div>
                </div>

                <div>
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    {activeDevata.name}
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-base">
                    <span
                      lang="sa"
                      className="font-medium text-[#B53708] dark:text-[#E06A3B]"
                    >
                      {activeDevata.sanskrit}
                    </span>
                    <span aria-hidden="true" className="text-[#D6CFC4]">
                      ·
                    </span>
                    <span
                      lang="te"
                      className="font-medium text-[#44403C] dark:text-[#D6CFC4]"
                    >
                      {activeDevata.telugu}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#57534E] dark:text-[#BDB5AA] italic">
                    {activeDevata.epithet}
                  </p>
                </div>
              </div>

              {/* Father (Pitru) & Mother (Matru) Vamsham Panels */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-[#FAF7F2] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#B53708] dark:text-[#E06A3B]">
                    <Users className="w-3.5 h-3.5" />
                    <span>Father (Pitru) Vamsham</span>
                  </div>
                  <div className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    {activeDevata.fatherName}
                  </div>
                  <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                    {activeDevata.fatherVamsham}
                  </p>
                </div>

                <div className="p-4 bg-[#FAF7F2] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#B53708] dark:text-[#E06A3B]">
                    <Users className="w-3.5 h-3.5" />
                    <span>Mother (Matru) Vamsham</span>
                  </div>
                  <div className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    {activeDevata.motherName}
                  </div>
                  <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                    {activeDevata.motherVamsham}
                  </p>
                </div>
              </div>

              {/* Sacred Domain, Month/Element, Consort & Progeny */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-y border-[#E4DDD0] dark:border-[#2C2722] py-4">
                <div>
                  <dt className="text-[11px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#A8A095]">
                    Cosmic Domain
                  </dt>
                  <dd className="mt-1 text-[#1C1917] dark:text-[#F4EFE6]">
                    {activeDevata.domain}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#A8A095]">
                    Presiding Month / Tattva
                  </dt>
                  <dd className="mt-1 text-[#1C1917] dark:text-[#F4EFE6]">
                    {activeDevata.monthOrElement}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#A8A095]">
                    Consort (Shakti)
                  </dt>
                  <dd className="mt-1 text-[#1C1917] dark:text-[#F4EFE6]">
                    {activeDevata.consort}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#A8A095]">
                    Progeny &amp; Lineage Continuation
                  </dt>
                  <dd className="mt-1 text-[#1C1917] dark:text-[#F4EFE6]">
                    {activeDevata.progeny}
                  </dd>
                </div>
              </dl>

              {/* Puranic History */}
              <div className="space-y-2">
                <h3 className="text-xs uppercase tracking-[0.18em] font-semibold text-[#78716C] dark:text-[#A8A095]">
                  Vedic &amp; Puranic History
                </h3>
                <p className="text-sm sm:text-base text-[#292524] dark:text-[#E7E2DA] leading-relaxed">
                  {activeDevata.history}
                </p>
                <p className="text-xs text-[#78716C] dark:text-[#A8A095] pt-1">
                  <strong className="font-semibold text-[#44403C] dark:text-[#D6CFC4]">
                    Scriptural Sources:
                  </strong>{' '}
                  {activeDevata.scripturalSource}
                </p>
              </div>

              {/* Sacred Mantra Plaque */}
              <div className={`p-4 border ${activeStyle.border} ${activeStyle.softBg} flex flex-wrap items-center justify-between gap-3`}>
                <div>
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#A8A095] mb-1">
                    Sacred Invocation Mantra
                  </div>
                  <div
                    lang="sa"
                    className="font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]"
                  >
                    {activeDevata.mantra}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyMantra(activeDevata)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#FFFFFF] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors"
                >
                  {copiedMantraId === activeDevata.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Mantra</span>
                    </>
                  )}
                </button>
              </div>

              {/* Direct Cosmic Interlinks */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs uppercase tracking-[0.18em] font-semibold text-[#B53708] dark:text-[#E06A3B] flex items-center gap-1.5">
                    <Link2 className="w-3.5 h-3.5" />
                    <span>Interlinked Devatas &amp; Shared Lineages</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab('interlinks')}
                    className="text-xs font-medium text-[#57534E] dark:text-[#BDB5AA] hover:text-[#B53708] underline"
                  >
                    Open Full Interlink Map
                  </button>
                </div>

                <div className="space-y-2.5">
                  {activeDevata.interlinks.map((link, idx) => {
                    const isClickable = Boolean(link.targetId && devataById[link.targetId]);
                    return (
                      <div
                        key={`${activeDevata.id}-link-${idx}`}
                        className="p-3.5 bg-[#FAF7F2] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-serif font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                              {link.targetLabel}
                            </span>
                            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#B53708] dark:text-[#E06A3B]">
                              · {link.relation}
                            </span>
                          </div>
                          <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                            {link.explanation}
                          </p>
                        </div>

                        {isClickable && (
                          <button
                            type="button"
                            onClick={() => handleJumpToInterlinkedDevata(link.targetId)}
                            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#FFFFFF] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] hover:text-[#B53708] transition-colors self-start sm:self-center"
                          >
                            <span>Inspect</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
              </div>
            </div>
          </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: FATHER (PITRU) & MOTHER (MATRU) VAMSHAM TREE                    */}
      {/* ===================================================================== */}
      {activeTab === 'vamsham' && (
        <div className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Complete 5-Generation Pitru (Father) &amp; Matru (Mother) Vamshavali
            </h2>
            <p className="text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
              Every single Devata among the 33 Mukoti Devatalu traces their paternal lineage back to Lord Brahma’s Manasaputras (Marichi → Kashyapa, Dharma, and Nilalohita Rudra) and their maternal lineage back to Daksha Prajapati’s sacred daughters (Aditi, Vasu, Surabhi, Sati) — uniting all four clans as one extended Vedic family.
            </p>
          </div>

          {/* 5-Generation Vertical Timeline */}
          <div className="space-y-4">
            {VAMSHAM_GENERATIONS.map((gen) => (
              <article
                key={gen.generation}
                className="bg-[#FFFFFF] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-[#F0EAE0] dark:border-[#2C2722]">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest px-2.5 py-1 bg-[#FAF7F2] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#B53708] dark:text-[#E06A3B]">
                      Gen {gen.generation}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {gen.title}
                    </h3>
                  </div>
                  <span
                    lang="sa"
                    className="text-sm font-medium text-[#78716C] dark:text-[#A8A095]"
                  >
                    {gen.sanskrit}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-[#FAF7F2] dark:bg-[#141210] border-l-2 border-[#B53708] dark:border-[#E06A3B] space-y-1.5">
                    <div className="text-[11px] uppercase tracking-wider font-semibold text-[#B53708] dark:text-[#E06A3B]">
                      Pitru Vamsham (Father’s Lineage)
                    </div>
                    <p className="text-sm text-[#292524] dark:text-[#E7E2DA] leading-relaxed">
                      {gen.pitruBranch}
                    </p>
                  </div>

                  <div className="p-4 bg-[#FAF7F2] dark:bg-[#141210] border-l-2 border-amber-700 dark:border-amber-400 space-y-1.5">
                    <div className="text-[11px] uppercase tracking-wider font-semibold text-amber-800 dark:text-amber-300">
                      Matru Vamsham (Mother’s Lineage)
                    </div>
                    <p className="text-sm text-[#292524] dark:text-[#E7E2DA] leading-relaxed">
                      {gen.matruBranch}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <p className="text-[#44403C] dark:text-[#D6CFC4]">
                    <strong className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      Lineage Outcome:
                    </strong>{' '}
                    {gen.progenyOutcome}
                  </p>
                  <span className="shrink-0 text-[#78716C] dark:text-[#A8A095]">
                    {gen.keyScripture}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* 4-Clan Comparison Matrix */}
          <div className="space-y-4 pt-4">
            <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Four Clans — Side-by-Side Father &amp; Mother Vamsham Matrix
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {GROUP_ORDER.map((gid) => {
                const meta = MUKOTI_GROUP_META[gid];
                const style = GROUP_ACCENT_STYLES[gid];
                const clanArt = SACRED_ARTWORKS[MUKOTI_GROUP_ARTWORK_MAP[gid]];
                return (
                  <div
                    key={gid}
                    className="bg-[#FFFFFF] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/9] overflow-hidden border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F4EFE6] dark:bg-[#141210]">
                        <img
                          src={clanArt.src}
                          alt={clanArt.alt}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-5 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className={`text-xs uppercase tracking-wider font-semibold ${style.text}`}>
                            {meta.count} Devatalu
                          </div>
                          <h4 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                            {meta.title}
                          </h4>
                        </div>
                        <div className="text-right text-xs text-[#78716C] dark:text-[#A8A095]">
                          <div lang="sa">{meta.sanskrit}</div>
                          <div lang="te">{meta.telugu}</div>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="p-2.5 bg-[#FAF7F2] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722]">
                          <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                            Father Lineage:{' '}
                          </span>
                          <span className="text-[#57534E] dark:text-[#BDB5AA]">
                            {meta.fatherLineage}
                          </span>
                        </div>
                        <div className="p-2.5 bg-[#FAF7F2] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722]">
                          <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                            Mother Lineage:{' '}
                          </span>
                          <span className="text-[#57534E] dark:text-[#BDB5AA]">
                            {meta.motherLineage}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                        {meta.summary}
                      </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => handleOpenGroupInDirectory(gid)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-[#FAF7F2] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#C9A679] hover:text-[#8A3210] transition-colors"
                    >
                      <span>Explore all {meta.count} in Directory</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: COSMIC INTERLINK MAP (INTERACTIVE SVG + 6 GRAND BRIDGES)        */}
      {/* ===================================================================== */}
      {activeTab === 'interlinks' && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                How All 33 Mukoti Devatalu Interlink Together
              </h2>
              <p className="text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                Click any clan node in the sacred lineage map below to filter the interlink bridges connecting Adityas, Rudras, Vasus, Ashwini Kumaras, and the Ramayana &amp; Mahabharata dynasties.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setHighlightedMapClan('all')}
                className={`px-3 py-1.5 text-xs font-medium border transition-colors ${
                  highlightedMapClan === 'all'
                    ? 'bg-[#F4EBD9] dark:bg-[#2A231C] text-[#8A3210] dark:text-[#ECC28E] border-[#C9A679] dark:border-[#785C3A]'
                    : 'bg-[#FFFFFF] dark:bg-[#1B1815] text-[#57534E] dark:text-[#BDB5AA] border-[#E4DDD0] dark:border-[#2C2722]'
                }`}
              >
                All Interlinks
              </button>
              {GROUP_ORDER.map((gid) => (
                <button
                  key={gid}
                  type="button"
                  onClick={() => setHighlightedMapClan(gid)}
                  className={`px-3 py-1.5 text-xs font-medium border transition-colors ${
                    highlightedMapClan === gid
                      ? GROUP_ACCENT_STYLES[gid].activeBg
                      : 'bg-[#FFFFFF] dark:bg-[#1B1815] text-[#57534E] dark:text-[#BDB5AA] border-[#E4DDD0] dark:border-[#2C2722]'
                  }`}
                >
                  {GROUP_SHORT_LABELS[gid]}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Cosmic Lineage Diagram */}
          <div className="bg-[#FFFFFF] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] p-4 sm:p-6 overflow-x-auto">
            <svg
              viewBox="0 0 840 445"
              className="w-full min-w-[680px] h-auto select-none"
              role="img"
              aria-label="Interactive Mukoti Devatalu Father and Mother Vamsham Interlink Diagram"
            >
              <defs>
                <marker
                  id="mukoti-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#B53708" />
                </marker>
              </defs>

              {/* Connecting Lines: Brahma -> Pitru & Matru Roots */}
              <path
                d="M 420 62 C 330 78, 260 88, 225 112"
                fill="none"
                stroke="#B53708"
                strokeWidth="1.8"
                markerEnd="url(#mukoti-arrow)"
              />
              <path
                d="M 420 62 C 510 78, 580 88, 615 112"
                fill="none"
                stroke="#B45309"
                strokeWidth="1.8"
                markerEnd="url(#mukoti-arrow)"
              />

              {/* Pitru & Matru -> 4 Mukoti Clans */}
              {/* To 12 Adityas */}
              <path
                d="M 190 174 C 150 198, 120 212, 112 232"
                fill="none"
                stroke="#B45309"
                strokeWidth={highlightedMapClan === 'all' || highlightedMapClan === 'aditya' ? 2.2 : 1}
                opacity={highlightedMapClan === 'all' || highlightedMapClan === 'aditya' ? 1 : 0.25}
              />
              <path
                d="M 555 174 C 420 202, 220 210, 145 232"
                fill="none"
                stroke="#B45309"
                strokeDasharray="5 4"
                strokeWidth={highlightedMapClan === 'all' || highlightedMapClan === 'aditya' ? 1.8 : 1}
                opacity={highlightedMapClan === 'all' || highlightedMapClan === 'aditya' ? 0.9 : 0.2}
              />

              {/* To 11 Rudras */}
              <path
                d="M 420 62 C 420 140, 330 185, 316 232"
                fill="none"
                stroke="#9F1239"
                strokeWidth={highlightedMapClan === 'all' || highlightedMapClan === 'rudra' ? 2.2 : 1}
                opacity={highlightedMapClan === 'all' || highlightedMapClan === 'rudra' ? 1 : 0.25}
              />
              <path
                d="M 585 174 C 495 204, 385 212, 345 232"
                fill="none"
                stroke="#9F1239"
                strokeDasharray="5 4"
                strokeWidth={highlightedMapClan === 'all' || highlightedMapClan === 'rudra' ? 1.8 : 1}
                opacity={highlightedMapClan === 'all' || highlightedMapClan === 'rudra' ? 0.9 : 0.2}
              />

              {/* To 8 Vasus */}
              <path
                d="M 270 174 C 360 202, 465 212, 500 232"
                fill="none"
                stroke="#047857"
                strokeWidth={highlightedMapClan === 'all' || highlightedMapClan === 'vasu' ? 2.2 : 1}
                opacity={highlightedMapClan === 'all' || highlightedMapClan === 'vasu' ? 1 : 0.25}
              />
              <path
                d="M 615 174 C 595 200, 560 212, 535 232"
                fill="none"
                stroke="#047857"
                strokeDasharray="5 4"
                strokeWidth={highlightedMapClan === 'all' || highlightedMapClan === 'vasu' ? 1.8 : 1}
                opacity={highlightedMapClan === 'all' || highlightedMapClan === 'vasu' ? 0.9 : 0.2}
              />

              {/* Adityas -> Ashwini Kumaras (Surya + Samjna daughter of Tvashta) */}
              <path
                d="M 205 268 C 360 326, 560 326, 650 268"
                fill="none"
                stroke="#4338CA"
                strokeWidth={highlightedMapClan === 'all' || highlightedMapClan === 'ashwini' || highlightedMapClan === 'aditya' ? 2 : 1}
                opacity={highlightedMapClan === 'all' || highlightedMapClan === 'ashwini' || highlightedMapClan === 'aditya' ? 0.95 : 0.25}
                markerEnd="url(#mukoti-arrow)"
              />
              <text
                x="420"
                y="324"
                textAnchor="middle"
                className="fill-[#4338CA] dark:fill-indigo-300 text-[10px] font-semibold"
              >
                Surya (Aditya #6) + Samjna (daughter of Aditya #7 Tvashta) → 2 Ashwini Kumaras
              </text>

              {/* Clans -> Epic Lineages Row */}
              <path
                d="M 115 298 L 155 362"
                fill="none"
                stroke="#B45309"
                strokeWidth="1.6"
                markerEnd="url(#mukoti-arrow)"
              />
              <path
                d="M 520 298 L 420 362"
                fill="none"
                stroke="#047857"
                strokeWidth="1.6"
                markerEnd="url(#mukoti-arrow)"
              />
              <path
                d="M 320 298 C 430 336, 595 344, 675 362"
                fill="none"
                stroke="#9F1239"
                strokeWidth="1.5"
                markerEnd="url(#mukoti-arrow)"
              />
              <path
                d="M 555 298 L 690 362"
                fill="none"
                stroke="#047857"
                strokeWidth="1.5"
                markerEnd="url(#mukoti-arrow)"
              />
              <path
                d="M 725 298 C 660 338, 520 348, 455 362"
                fill="none"
                stroke="#4338CA"
                strokeDasharray="4 3"
                strokeWidth="1.5"
                markerEnd="url(#mukoti-arrow)"
              />

              {/* NODE 0: Adi Moola */}
              <g>
                <rect
                  x="275"
                  y="10"
                  width="290"
                  height="52"
                  rx="2"
                  className="fill-[#FAF7F2] dark:fill-[#141210] stroke-[#B53708] dark:stroke-[#E06A3B]"
                  strokeWidth="1.8"
                />
                <text
                  x="420"
                  y="32"
                  textAnchor="middle"
                  className="fill-[#1C1917] dark:fill-[#F4EFE6] text-[13px] font-semibold font-serif"
                >
                  Adi Moola · Parabrahman &amp; Trimurti
                </text>
                <text
                  x="420"
                  y="50"
                  textAnchor="middle"
                  className="fill-[#78716C] dark:fill-[#A8A095] text-[10.5px]"
                >
                  Lord Brahma · Maha Vishnu · Sadashiva &amp; Adi Shakti
                </text>
              </g>

              {/* NODE 1A: Pitru Root */}
              <g>
                <rect
                  x="70"
                  y="112"
                  width="300"
                  height="62"
                  rx="2"
                  className="fill-[#FFFFFF] dark:fill-[#141210] stroke-[#B53708] dark:stroke-[#E06A3B]"
                  strokeWidth="1.4"
                />
                <text
                  x="220"
                  y="134"
                  textAnchor="middle"
                  className="fill-[#B53708] dark:fill-[#E06A3B] text-[10px] font-semibold uppercase tracking-wider"
                >
                  PITRU (FATHER) ROOT
                </text>
                <text
                  x="220"
                  y="151"
                  textAnchor="middle"
                  className="fill-[#1C1917] dark:fill-[#F4EFE6] text-[12px] font-semibold font-serif"
                >
                  Marichi → Kashyapa · Dharma · Shiva
                </text>
                <text
                  x="220"
                  y="166"
                  textAnchor="middle"
                  className="fill-[#78716C] dark:fill-[#A8A095] text-[10px]"
                >
                  Fathers of Adityas, Vasus &amp; Rudras
                </text>
              </g>

              {/* NODE 1B: Matru Root */}
              <g>
                <rect
                  x="470"
                  y="112"
                  width="300"
                  height="62"
                  rx="2"
                  className="fill-[#FFFFFF] dark:fill-[#141210] stroke-[#B45309] dark:stroke-amber-400"
                  strokeWidth="1.4"
                />
                <text
                  x="620"
                  y="134"
                  textAnchor="middle"
                  className="fill-[#B45309] dark:fill-amber-300 text-[10px] font-semibold uppercase tracking-wider"
                >
                  MATRU (MOTHER) UNIFYING ROOT
                </text>
                <text
                  x="620"
                  y="151"
                  textAnchor="middle"
                  className="fill-[#1C1917] dark:fill-[#F4EFE6] text-[12px] font-semibold font-serif"
                >
                  Daksha Prajapati + Prasuti / Asikni
                </text>
                <text
                  x="620"
                  y="166"
                  textAnchor="middle"
                  className="fill-[#78716C] dark:fill-[#A8A095] text-[10px]"
                >
                  Daughters: Aditi · Vasu · Surabhi · Sati · 27 Nakshatras
                </text>
              </g>

              {/* ROW 2: 4 CLICKABLE CLAN NODES */}
              {(
                [
                  {
                    gid: 'aditya' as MukotiGroupId,
                    x: 22,
                    title: '12 Adityas',
                    sub1: 'Kashyapa + Aditi',
                    sub2: 'Indra · Surya · Vishnu',
                  },
                  {
                    gid: 'rudra' as MukotiGroupId,
                    x: 224,
                    title: '11 Rudras',
                    sub1: 'Shiva / Kashyapa + Surabhi',
                    sub2: '10 Pranas + 1 Atman',
                  },
                  {
                    gid: 'vasu' as MukotiGroupId,
                    x: 426,
                    title: '8 Vasus',
                    sub1: 'Dharma + Vasu Devi',
                    sub2: 'Soma · Vayu · Agni · Prabhasa',
                  },
                  {
                    gid: 'ashwini' as MukotiGroupId,
                    x: 628,
                    title: '2 Ashwini Kumaras',
                    sub1: 'Surya + Samjna',
                    sub2: 'Nasatya & Dasra',
                  },
                ] as const
              ).map((node) => {
                const isActive =
                  highlightedMapClan === 'all' || highlightedMapClan === node.gid;
                const stroke = GROUP_ACCENT_STYLES[node.gid].svgStroke;
                return (
                  <g
                    key={node.gid}
                    onClick={() =>
                      setHighlightedMapClan((curr) =>
                        curr === node.gid ? 'all' : node.gid
                      )
                    }
                    className="cursor-pointer"
                    opacity={isActive ? 1 : 0.4}
                  >
                    <rect
                      x={node.x}
                      y="232"
                      width="190"
                      height="66"
                      rx="2"
                      className="fill-[#FAF7F2] dark:fill-[#141210]"
                      stroke={stroke}
                      strokeWidth={highlightedMapClan === node.gid ? 2.6 : 1.6}
                    />
                    <text
                      x={node.x + 95}
                      y="254"
                      textAnchor="middle"
                      className="fill-[#1C1917] dark:fill-[#F4EFE6] text-[13px] font-semibold font-serif"
                    >
                      {node.title}
                    </text>
                    <text
                      x={node.x + 95}
                      y="271"
                      textAnchor="middle"
                      className="fill-[#57534E] dark:fill-[#BDB5AA] text-[10.5px]"
                    >
                      {node.sub1}
                    </text>
                    <text
                      x={node.x + 95}
                      y="287"
                      textAnchor="middle"
                      className="fill-[#78716C] dark:fill-[#A8A095] text-[10px]"
                    >
                      {node.sub2}
                    </text>
                  </g>
                );
              })}

              {/* ROW 3: LIVING EPIC INTERLINKS */}
              <g>
                <rect
                  x="30"
                  y="364"
                  width="235"
                  height="64"
                  rx="2"
                  className="fill-[#FFFFFF] dark:fill-[#141210] stroke-[#E4DDD0] dark:stroke-[#2C2722]"
                  strokeWidth="1.4"
                />
                <text
                  x="147"
                  y="386"
                  textAnchor="middle"
                  className="fill-[#1C1917] dark:fill-[#F4EFE6] text-[12px] font-semibold font-serif"
                >
                  Surya Vamsha · Lord Sri Rama
                </text>
                <text
                  x="147"
                  y="404"
                  textAnchor="middle"
                  className="fill-[#78716C] dark:fill-[#A8A095] text-[10px]"
                >
                  Vivasvan → Vaivasvata Manu → Ikshvaku
                </text>
                <text
                  x="147"
                  y="418"
                  textAnchor="middle"
                  className="fill-[#B45309] dark:fill-amber-300 text-[9.5px] font-medium"
                >
                  Ila unites Surya &amp; Chandra Vamshas
                </text>
              </g>

              <g>
                <rect
                  x="295"
                  y="364"
                  width="250"
                  height="64"
                  rx="2"
                  className="fill-[#FFFFFF] dark:fill-[#141210] stroke-[#E4DDD0] dark:stroke-[#2C2722]"
                  strokeWidth="1.4"
                />
                <text
                  x="420"
                  y="386"
                  textAnchor="middle"
                  className="fill-[#1C1917] dark:fill-[#F4EFE6] text-[12px] font-semibold font-serif"
                >
                  Chandra Vamsha · Krishna &amp; Pandavas
                </text>
                <text
                  x="420"
                  y="404"
                  textAnchor="middle"
                  className="fill-[#78716C] dark:fill-[#A8A095] text-[10px]"
                >
                  Soma (Vasu #3) → Budha + Ila → Yadu &amp; Kuru
                </text>
                <text
                  x="420"
                  y="418"
                  textAnchor="middle"
                  className="fill-[#047857] dark:fill-emerald-300 text-[9.5px] font-medium"
                >
                  Pandavas = Dharma, Vayu, Indra, Ashwinis
                </text>
              </g>

              <g>
                <rect
                  x="575"
                  y="364"
                  width="235"
                  height="64"
                  rx="2"
                  className="fill-[#FFFFFF] dark:fill-[#141210] stroke-[#E4DDD0] dark:stroke-[#2C2722]"
                  strokeWidth="1.4"
                />
                <text
                  x="692"
                  y="386"
                  textAnchor="middle"
                  className="fill-[#1C1917] dark:fill-[#F4EFE6] text-[12px] font-semibold font-serif"
                >
                  Bhishma &amp; Lord Hanuman
                </text>
                <text
                  x="692"
                  y="404"
                  textAnchor="middle"
                  className="fill-[#78716C] dark:fill-[#A8A095] text-[10px]"
                >
                  Prabhasa (Vasu #8) → Bhishma Pitamaha
                </text>
                <text
                  x="692"
                  y="418"
                  textAnchor="middle"
                  className="fill-[#9F1239] dark:fill-rose-300 text-[9.5px] font-medium"
                >
                  11th Rudra + Vayu (Vasu #5) → Hanuman
                </text>
              </g>
            </svg>
          </div>

          {/* 6 Grand Cosmic Interlink Bridge Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredInterlinkBridges.map((bridge) => (
              <article
                key={bridge.id}
                className="bg-[#FFFFFF] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] p-6 space-y-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      lang="sa"
                      className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B]"
                    >
                      {bridge.sanskrit}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                      {bridge.clansConnected.join(' · ')}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    {bridge.title}
                  </h3>
                </div>

                <p className="text-sm text-[#44403C] dark:text-[#D6CFC4] leading-relaxed">
                  {bridge.summary}
                </p>

                {/* Step-by-step Lineage Chain */}
                <div className="p-3.5 bg-[#FAF7F2] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] space-y-1.5">
                  <div className="text-[10.5px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#A8A095]">
                    Verified Lineage Chain
                  </div>
                  <ol className="space-y-1 text-xs text-[#1C1917] dark:text-[#F4EFE6]">
                    {bridge.lineageChain.map((step, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono text-[#B53708] dark:text-[#E06A3B] font-semibold">
                          {i + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] border-t border-[#F0EAE0] dark:border-[#2C2722] pt-3">
                  <strong className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    Epic &amp; Scriptural Unification:
                  </strong>{' '}
                  {bridge.epicConnection}
                </p>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: EXTENDED MUKOTI PANTHEON ORDERS & CROSS-LINEAGE LINKS          */}
      {/* ===================================================================== */}
      {activeTab === 'extended' && (
        <div className="space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Extended Mukoti Pantheon — Navagrahas, Dikpalas, 49 Maruts, Sapta Rishis, Nagas &amp; Shakti Orders
            </h2>
            <p className="text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
              Every major Vedic &amp; Puranic celestial order branches directly from the exact same Pitru &amp; Matru Vamsham (Brahma, Kashyapa, Dharma, and Daksha’s daughters) and interlinks directly with the 33 Mukoti Devatalu.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {ALLIED_MUKOTI_PANTHEON_ORDERS.map((order) => {
              const orderArt = getMukotiOrderArtwork(order.id);
              return (
              <article
                key={order.id}
                className="bg-[#FFFFFF] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/9] overflow-hidden border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F4EFE6] dark:bg-[#141210]">
                    <img
                      src={orderArt.src}
                      alt={order.orderName}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                  <div className="pb-3 border-b border-[#F0EAE0] dark:border-[#2C2722]">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="uppercase tracking-wider font-semibold text-[#8A3210] dark:text-[#E8BE8B]">
                        {order.countLabel}
                      </span>
                      <div className="flex items-center gap-2 text-[#78716C] dark:text-[#A8A095]">
                        <span lang="sa">{order.sanskrit}</span>
                        <span aria-hidden="true">·</span>
                        <span lang="te">{order.telugu}</span>
                      </div>
                    </div>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {order.orderName}
                    </h3>
                  </div>

                  <div>
                    <div className="text-[10.5px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#A8A095] mb-1.5">
                      Members Included
                    </div>
                    <p className="text-xs sm:text-sm text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                      {order.members.join(' · ')}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 text-xs">
                    <div className="p-3 bg-[#FAF7F2] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722]">
                      <span className="font-semibold text-[#B53708] dark:text-[#E06A3B] block uppercase tracking-wider text-[10px] mb-0.5">
                        Father (Pitru) Vamsham
                      </span>
                      <span className="text-[#44403C] dark:text-[#D6CFC4]">
                        {order.fatherVamsham}
                      </span>
                    </div>
                    <div className="p-3 bg-[#FAF7F2] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722]">
                      <span className="font-semibold text-amber-800 dark:text-amber-300 block uppercase tracking-wider text-[10px] mb-0.5">
                        Mother (Matru) Vamsham
                      </span>
                      <span className="text-[#44403C] dark:text-[#D6CFC4]">
                        {order.motherVamsham}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[#44403C] dark:text-[#D6CFC4] leading-relaxed">
                    {order.history}
                  </p>

                  <div className="p-3 bg-[#F9F6F0] dark:bg-[#141210] border-l-2 border-[#C9A679] dark:border-[#785C3A] text-xs text-[#292524] dark:text-[#E7E2DA]">
                    <strong className="font-semibold text-[#8A3210] dark:text-[#E8BE8B]">
                      Direct Interlink to the 33 Mukoti Devatalu:{' '}
                    </strong>
                    {order.interlinkTo33Mukoti}
                  </div>
                  </div>
                </div>

                <div className="px-6 py-3.5 border-t border-[#F0EAE0] dark:border-[#2C2722] bg-[#FAF7F2]/60 dark:bg-[#141210]/40 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
                    {order.scripturalSource}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {order.linkedDevataIds.map((devId) => {
                      const target = devataById[devId];
                      if (!target) return null;
                      return (
                        <button
                          key={devId}
                          type="button"
                          onClick={() => handleJumpToInterlinkedDevata(devId)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium bg-[#FFFFFF] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#C9A679] hover:text-[#8A3210] transition-colors"
                        >
                          <span>{target.name.split(' (')[0]}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 5: 33 KOTI -> 33 CRORE UPANISHADIC MEANING                         */}
      {/* ===================================================================== */}
      {activeTab === 'meaning' && (
        <div className="space-y-6">
          <div className="bg-[#FFFFFF] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] p-6 sm:p-8 space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B53708] dark:text-[#E06A3B]">
              Brihadaranyaka Upanishad (3.9.1 – 3.9.9) · Sage Yajnavalkya &amp; Vidagdha Shakalya
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Why Are They Called “Mukoti Devatalu” (33 Koti Devatas)?
            </h2>
            <p className="text-sm sm:text-base text-[#44403C] dark:text-[#D6CFC4] leading-relaxed max-w-4xl">
              In the sacred dialogue of the <em>Brihadaranyaka Upanishad</em>, when Sage Shakalya asks Maharshi Yajnavalkya, “How many Devatas are there?”, Yajnavalkya answers first with cosmic multitudes, then distills them precisely to <strong>33 (Trayastrimshat)</strong> — <strong>12 Adityas + 11 Rudras + 8 Vasus + 2 Ashwini Kumaras</strong> — and finally reveals that all 33 resolve into <strong>ONE Supreme Prana / Parabrahman</strong>. In Sanskrit, <em>Koti (कोटि)</em> means both <strong>Supreme Category / Class</strong> and <strong>Ten Million (Crore)</strong>, harmonizing Vedic precision with devotional infinitude!
            </p>
          </div>

          <div className="overflow-x-auto bg-[#FFFFFF] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#141210] text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                  <th className="py-3.5 px-4 font-semibold">Category</th>
                  <th className="py-3.5 px-4 font-semibold">Count</th>
                  <th className="py-3.5 px-4 font-semibold">Vedic &amp; Upanishadic Meaning</th>
                  <th className="py-3.5 px-4 font-semibold">Cosmic Expansion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EAE0] dark:divide-[#2C2722] text-sm">
                {MUKOTI_THIRTY_THREE_EXPANSION.map((row, idx) => (
                  <tr key={idx} className="align-top">
                    <td className="py-4 px-4 font-serif font-semibold text-[#1C1917] dark:text-[#F4EFE6] min-w-[200px]">
                      {row.category}
                    </td>
                    <td className="py-4 px-4 font-mono text-xs font-semibold tabular-nums text-[#B53708] dark:text-[#E06A3B] whitespace-nowrap">
                      {row.count}
                    </td>
                    <td className="py-4 px-4 text-[#44403C] dark:text-[#D6CFC4] leading-relaxed">
                      {row.scripturalMeaning}
                    </td>
                    <td className="py-4 px-4 text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                      {row.cosmicExpansion}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
