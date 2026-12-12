import { useMemo, useState } from 'react';
import {
  BedDouble,
  Bus,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ClipboardList,
  Clock,
  ExternalLink,
  Flame,
  Globe,
  HeartHandshake,
  IndianRupee,
  Info,
  ListOrdered,
  MapPin,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
  Square,
  Ticket,
  Train,
  UtensilsCrossed,
  Volume2,
} from 'lucide-react';
import {
  DOSHA_NIVARANA_LIST,
  DOSHA_NIVARANA_TEMPLES,
  type DoshaCategory,
  type DoshaNivaranaItem,
  type DoshaNivaranaTemple,
} from '../data/doshaNivaranaData';
import {
  DOSHA_PUJA_DETAILED_GUIDES,
  DOSHA_TEMPLE_BOOKING_GUIDES,
} from '../data/doshaPujaBookingDetails';
import { TEERTHAYATRA_TEMPLES } from '../data/teerthayatraData';
import { TEERTHAYATRA_SCHEDULES } from '../data/teerthayatraSchedules';
import { TEERTHAYATRA_PILGRIM_GUIDES } from '../data/teerthayatraPilgrimGuide';
import type { SoundPreset } from '../types';
import type { LanguageCode } from '../i18n/translations';
import { sacredSpeechReader } from '../utils/sacredSpeechReader';

interface DoshaNivaranaTabProps {
  language: LanguageCode;
  onPlaySound?: (preset: SoundPreset) => void;
  onOpenTempleInTeerthayatra?: (teerthayatraId: string) => void;
}

const CATEGORIES: DoshaCategory[] = [
  'All',
  'Serpent & Rahu-Ketu',
  'Planetary & Graha',
  'Marriage & Vivaha',
  'Ancestral & Pitru',
];

export function DoshaNivaranaTab({
  language,
  onPlaySound,
  onOpenTempleInTeerthayatra,
}: DoshaNivaranaTabProps) {
  const [viewMode, setViewMode] = useState<'doshas' | 'temples' | 'booking-directory'>('doshas');
  const [selectedCategory, setSelectedCategory] = useState<DoshaCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoshaId, setSelectedDoshaId] = useState<string>(DOSHA_NIVARANA_LIST[0].id);
  const [checkedSamagri, setCheckedSamagri] = useState<Record<string, boolean>>({});
  const [expandedSamagri, setExpandedSamagri] = useState<Record<string, boolean>>({});
  const [speakingMantraId, setSpeakingMantraId] = useState<string | null>(null);
  const [templeRegionFilter, setTempleRegionFilter] = useState<string>('All');

  const filteredDoshas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DOSHA_NIVARANA_LIST.filter((d) => {
      const catMatch = selectedCategory === 'All' || d.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.sanskritName.toLowerCase().includes(q) ||
        d.rulingGrahaOrDeity.toLowerCase().includes(q) ||
        d.overview.toLowerCase().includes(q) ||
        d.pujas.some((p, pIdx) => {
          const guide = DOSHA_PUJA_DETAILED_GUIDES[`${d.id}::${pIdx}`];
          return (
            p.name.toLowerCase().includes(q) ||
            Boolean(guide?.priceSummary.toLowerCase().includes(q)) ||
            Boolean(guide?.timings.dailySlots.toLowerCase().includes(q))
          );
        })
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeDosha: DoshaNivaranaItem = useMemo(() => {
    return (
      filteredDoshas.find((d) => d.id === selectedDoshaId) ||
      filteredDoshas[0] ||
      DOSHA_NIVARANA_LIST[0]
    );
  }, [filteredDoshas, selectedDoshaId]);

  const linkedTemples: DoshaNivaranaTemple[] = useMemo(() => {
    return activeDosha.templeIds
      .map((id) => DOSHA_NIVARANA_TEMPLES.find((t) => t.id === id))
      .filter((t): t is DoshaNivaranaTemple => Boolean(t));
  }, [activeDosha]);

  const filteredTemples = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DOSHA_NIVARANA_TEMPLES.filter((temple) => {
      const regionMatch =
        templeRegionFilter === 'All' || temple.region === templeRegionFilter;
      if (!regionMatch) return false;
      if (!q) return true;
      const bookingRef = DOSHA_TEMPLE_BOOKING_GUIDES[temple.id];
      return (
        temple.name.toLowerCase().includes(q) ||
        temple.state.toLowerCase().includes(q) ||
        temple.presidingDeity.toLowerCase().includes(q) ||
        temple.doshasAddressed.some((d) => d.toLowerCase().includes(q)) ||
        temple.signaturePujas.some((p) => p.toLowerCase().includes(q)) ||
        Boolean(bookingRef?.priceRangeBadge.toLowerCase().includes(q)) ||
        Boolean(bookingRef?.ticketPrices.some((tp) => tp.sevaName.toLowerCase().includes(q))) ||
        Boolean(bookingRef?.officialLinks.some((l) => l.label.toLowerCase().includes(q) || l.url.toLowerCase().includes(q)))
      );
    });
  }, [templeRegionFilter, searchQuery]);

  const handleToggleMantraSpeech = (dosha: DoshaNivaranaItem) => {
    const sourceId = `dosha-mantra-${dosha.id}`;
    const snap = sacredSpeechReader.getSnapshot();
    if (snap.isActive && snap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      setSpeakingMantraId(null);
      return;
    }
    setSpeakingMantraId(dosha.id);
    sacredSpeechReader.readText({
      sourceId,
      title: `${dosha.name} Shanti Mantra`,
      text: dosha.shantiMantraSanskrit,
      language: 'sa',
      recitationStyle: 'sanskrit-chant',
    });
  };

  const toggleSamagriItem = (key: string) => {
    setCheckedSamagri((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleSamagriSection = (key: string) => {
    setExpandedSamagri((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  void language;

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Editorial Header */}
      <header className="pb-6 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B53708] dark:text-[#E06A3B] font-medium">
            दोष निवारण एवं शान्ति विधानम् · Vedic Shanti, Ticket Prices &amp; Official Portals
          </p>
          <h1 className="font-serif font-semibold text-[#1C1917] dark:text-[#F4EFE6] tracking-tight">
            Dosha Nivarana Pujas, Timings &amp; Official Booking Guide
          </h1>
          <p className="text-sm sm:text-[15px] text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
            Explore authentic Vedic remedies for {DOSHA_NIVARANA_LIST.length} major planetary, serpent, ancestral, progeny, marital, and Vastu doshas—complete with temple seva ticket prices, step-by-step puja processes, daily puja batch timings, booking instructions, and verified official Devasthanam &amp; government portal links across {DOSHA_NIVARANA_TEMPLES.length} revered Indian Kshetras.
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="inline-flex flex-wrap rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FAF4E8] dark:bg-[#1B1713] p-1 gap-1 shrink-0 self-start lg:self-end">
          <button
            type="button"
            onClick={() => setViewMode('doshas')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-serif font-semibold transition-colors cursor-pointer ${
              viewMode === 'doshas'
                ? 'bg-[#B53708] text-white shadow-xs'
                : 'text-[#57534E] dark:text-[#C5BCAE] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
            }`}
          >
            Doshas &amp; Pujas ({DOSHA_NIVARANA_LIST.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode('booking-directory')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-serif font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              viewMode === 'booking-directory'
                ? 'bg-[#B53708] text-white shadow-xs'
                : 'text-[#57534E] dark:text-[#C5BCAE] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
            }`}
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>Tickets &amp; Official Links</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('temples')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-serif font-semibold transition-colors cursor-pointer ${
              viewMode === 'temples'
                ? 'bg-[#B53708] text-white shadow-xs'
                : 'text-[#57534E] dark:text-[#C5BCAE] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
            }`}
          >
            All Temples ({DOSHA_NIVARANA_TEMPLES.length})
          </button>
        </div>
      </header>

      {/* Search & Category / Region Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              viewMode === 'doshas'
                ? 'Search dosha, puja, price or timing (e.g. Kala Sarpa, Rahu Kalam, Bhat)...'
                : 'Search temple, seva ticket, state, or official portal (e.g. Sri Kalahasti, Kukke)...'
            }
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#1B1713] text-sm text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#8C8378] focus:outline-2 focus:outline-[#B53708]"
          />
        </div>

        {viewMode === 'doshas' ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#B53708] text-white border-[#B53708]'
                      : 'bg-[#FFFDF9] dark:bg-[#1B1713] border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D1C9BE] hover:border-[#B53708]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            {['All', 'South', 'West', 'Central', 'East', 'North'].map((reg) => {
              const active = templeRegionFilter === reg;
              return (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setTempleRegionFilter(reg)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#B53708] text-white border-[#B53708]'
                      : 'bg-[#FFFDF9] dark:bg-[#1B1713] border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D1C9BE] hover:border-[#B53708]'
                  }`}
                >
                  {reg === 'All' ? 'All Regions' : `${reg} India`}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* MODE 1: DOSHAS & SHANTI PUJAS MASTER-DETAIL VIEW */}
      {viewMode === 'doshas' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Index List */}
          <aside className="lg:col-span-4 space-y-2 lg:sticky lg:top-24">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#78716C] dark:text-[#A8A095] font-medium px-1">
              Select a Vedic Dosha ({filteredDoshas.length})
            </p>
            <div className="space-y-2 lg:max-h-[75vh] lg:overflow-y-auto lg:pr-1">
              {filteredDoshas.map((dosha) => {
                const isSelected = activeDosha.id === dosha.id;
                const firstGuide = DOSHA_PUJA_DETAILED_GUIDES[`${dosha.id}::0`];
                return (
                  <button
                    key={dosha.id}
                    type="button"
                    onClick={() => setSelectedDoshaId(dosha.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-br from-[#FFFBF2] to-[#F6E8CE] dark:from-[#2B2016] dark:to-[#1F1812] border-[#C69338] dark:border-[#8C6432] shadow-xs'
                        : 'bg-[#FFFDF9] dark:bg-[#191613] border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#C69338]/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-serif text-sm sm:text-[15px] font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                          {dosha.name}
                        </p>
                        <p className="text-xs text-[#9A3412] dark:text-[#E8A57E] font-serif mt-0.5">
                          {dosha.sanskritName}
                        </p>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 mt-0.5 shrink-0 transition-transform ${
                          isSelected
                            ? 'text-[#B53708] dark:text-[#E8A55A] translate-x-0.5'
                            : 'text-[#A8A095]'
                        }`}
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] text-[#6B6257] dark:text-[#A89E91]">
                      {dosha.rulingGrahaOrDeity}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#78716C] dark:text-[#A8A095] tabular-nums">
                      <span>{dosha.pujas.length} Shanti {dosha.pujas.length > 1 ? 'Pujas' : 'Puja'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{dosha.templeIds.length} Kshetras</span>
                      {firstGuide && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#9A2E07] dark:text-[#F0B46B]">
                            {firstGuide.ticketTiers[0]?.price}
                          </span>
                        </>
                      )}
                    </div>
                  </button>
                );
              })}

              {filteredDoshas.length === 0 && (
                <div className="p-6 rounded-xl border border-dashed border-[#DFC9A4] dark:border-[#3A2E22] text-center text-sm text-[#78716C] dark:text-[#A8A095]">
                  No matching Dosha found. Try clearing your search filter.
                </div>
              )}
            </div>
          </aside>

          {/* Right Detailed Dosha Nivarana Dossier */}
          <article className="lg:col-span-8 space-y-6">
            {/* Overview & Mantra Banner */}
            <div className="rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#B53708] dark:text-[#E06A3B] font-medium">
                    {activeDosha.category} · {activeDosha.rulingGrahaOrDeity}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    {activeDosha.name}{' '}
                    <span className="text-lg sm:text-xl font-normal text-[#9A3412] dark:text-[#E8A57E]">
                      ({activeDosha.sanskritName})
                    </span>
                  </h2>
                </div>

                {onPlaySound && (
                  <button
                    type="button"
                    onClick={() => onPlaySound(activeDosha.recommendedSound)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#DFC9A4] dark:border-[#4A3A28] bg-[#FAF4E8] dark:bg-[#231D16] text-[#9A2E07] dark:text-[#F0B46B] hover:border-[#B53708] transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Play Associated Sacred Chant</span>
                  </button>
                )}
              </div>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#44403C] dark:text-[#D1C9BE]">
                {activeDosha.overview}
              </p>

              {/* Traditional Jyotisha Indications */}
              <div className="pt-2">
                <h3 className="text-xs uppercase tracking-[0.16em] text-[#78716C] dark:text-[#A8A095] font-semibold mb-2.5">
                  Traditional Jyotisha Indications
                </h3>
                <ul className="space-y-1.5">
                  {activeDosha.traditionalIndications.map((ind, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#44403C] dark:text-[#D1C9BE]"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#B53708] dark:bg-[#E06A3B] shrink-0" />
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sacred Shanti Mantra Box */}
              <div className="rounded-xl border border-[#E6D5B8] dark:border-[#3D3124] bg-[#FAF4E8]/85 dark:bg-[#221C15] p-4 sm:p-5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#9A3412] dark:text-[#E8A57E] font-semibold">
                    Prescribed Vedic Shanti Mantra
                  </p>
                  <button
                    type="button"
                    onClick={() => handleToggleMantraSpeech(activeDosha)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer"
                  >
                    {speakingMantraId === activeDosha.id ? (
                      <>
                        <Square className="w-3 h-3 fill-current" />
                        <span>Stop Recitation</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Listen Sanskrit Mantra</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="font-serif text-base sm:text-lg text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                  {activeDosha.shantiMantraSanskrit}
                </p>
                <p className="font-serif italic text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA]">
                  {activeDosha.shantiMantraTranslit}
                </p>
                <p className="text-xs text-[#78716C] dark:text-[#A8A095] pt-1 border-t border-[#E6D5B8]/70 dark:border-[#3D3124]">
                  <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    Recommended Japa Sankhya:
                  </span>{' '}
                  {activeDosha.japaCount}
                </p>
              </div>
            </div>

            {/* Prescribed Dosha Nivarana Pujas — Ticket Prices, Timings, Step-by-Step Process, Booking & Official Links */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    Prescribed Dosha Nivarana Pujas, Ticket Prices &amp; Detailed Vidhanam
                  </h3>
                </div>
                <span className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
                  Indicative official temple &amp; Vedic purohit slabs
                </span>
              </div>

              {activeDosha.pujas.map((puja, pIdx) => {
                const guide = DOSHA_PUJA_DETAILED_GUIDES[`${activeDosha.id}::${pIdx}`];
                const samagriKey = `${activeDosha.id}-${pIdx}`;
                const isSamagriOpen = expandedSamagri[samagriKey] ?? false;

                return (
                  <div
                    key={pIdx}
                    className="rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] overflow-hidden"
                  >
                    {/* Puja Title & Quick Summary Header */}
                    <div className="p-5 sm:p-6 bg-gradient-to-br from-[#FFFBF3] to-[#FAF1E0]/75 dark:from-[#241C14] dark:to-[#1B1612] border-b border-[#EAE0CE] dark:border-[#2F271F] space-y-3">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h4 className="font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                            {puja.name}
                          </h4>
                          <p className="text-xs font-serif text-[#9A3412] dark:text-[#E8A57E] mt-0.5">
                            {puja.sanskritName}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs tabular-nums">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFFDF9] dark:bg-[#191613] border border-[#DFC9A4] dark:border-[#3F3224] text-[#57534E] dark:text-[#D1C9BE] font-medium">
                            <Clock className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                            {puja.duration}
                          </span>
                          {guide && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#B53708]/10 dark:bg-[#E06A3B]/15 border border-[#B53708]/30 dark:border-[#E06A3B]/35 text-[#9A2E07] dark:text-[#F0B46B] font-semibold">
                              <IndianRupee className="w-3.5 h-3.5" />
                              {guide.ticketTiers[0]?.price}
                              {guide.ticketTiers.length > 1 ? '+' : ''}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-sm text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                        {puja.procedureSummary}
                      </p>
                    </div>

                    <div className="p-5 sm:p-6 space-y-6">
                      {/* 1. TICKET PRICE TIERS & 2. PUJA TIMINGS */}
                      {guide && (
                        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                          {/* Ticket Price Breakdown */}
                          <div className="xl:col-span-7 rounded-xl border border-[#EAE0CE] dark:border-[#2E2720] bg-[#FAF6EE]/70 dark:bg-[#1F1A15] p-4 space-y-3">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A3412] dark:text-[#E8A57E] font-semibold inline-flex items-center gap-1.5">
                                <Ticket className="w-3.5 h-3.5" />
                                <span>Puja Ticket Prices &amp; Seva Slabs</span>
                              </p>
                              <span className="text-[10px] text-[#78716C] dark:text-[#A8A095]">
                                INR (₹)
                              </span>
                            </div>
                            <div className="divide-y divide-[#E7DEC9] dark:divide-[#2E2720]">
                              {guide.ticketTiers.map((tier, tIdx) => (
                                <div key={tIdx} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                                    <p className="text-xs sm:text-[13px] font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                                      {tier.tier}
                                    </p>
                                    <span className="text-xs sm:text-sm font-bold text-[#B53708] dark:text-[#F0B46B] tabular-nums shrink-0">
                                      {tier.price}
                                    </span>
                                  </div>
                                  <p className="text-[11px] sm:text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                                    {tier.includes}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Timings & Auspicious Muhurta */}
                          <div className="xl:col-span-5 rounded-xl border border-[#EAE0CE] dark:border-[#2E2720] bg-[#FAF6EE]/70 dark:bg-[#1F1A15] p-4 space-y-3">
                            <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A3412] dark:text-[#E8A57E] font-semibold inline-flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5" />
                              <span>Puja Timings &amp; Schedule</span>
                            </p>
                            <div className="space-y-2.5 text-xs text-[#44403C] dark:text-[#D1C9BE] tabular-nums">
                              <div>
                                <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                                  Daily Batch Timings
                                </p>
                                <p className="mt-0.5 leading-relaxed">{guide.timings.dailySlots}</p>
                              </div>
                              <div className="pt-2 border-t border-[#E7DEC9] dark:border-[#2E2720]">
                                <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                                  Reporting Time
                                </p>
                                <p className="mt-0.5 leading-relaxed">{guide.timings.reportingTime}</p>
                              </div>
                              <div className="pt-2 border-t border-[#E7DEC9] dark:border-[#2E2720]">
                                <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                                  Auspicious Days / Muhurta
                                </p>
                                <p className="mt-0.5 leading-relaxed">{guide.timings.bestMuhurta}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 3. IN-DETAILED STEP-BY-STEP PUJA PROCESS */}
                      {guide && (
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A3412] dark:text-[#E8A57E] font-semibold inline-flex items-center gap-1.5">
                              <ListOrdered className="w-3.5 h-3.5" />
                              <span>In-Detailed Step-by-Step Puja Process ({guide.detailedProcess.length} Stages)</span>
                            </p>
                          </div>

                          <ol className="space-y-2.5">
                            {guide.detailedProcess.map((stage) => (
                              <li
                                key={stage.step}
                                className="flex items-start gap-3 p-3 rounded-xl border border-[#EFE7D8] dark:border-[#2C251E] bg-[#FFFDF9] dark:bg-[#171411]"
                              >
                                <span className="w-6 h-6 rounded-lg bg-[#B53708] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                                  {stage.step}
                                </span>
                                <div className="min-w-0 flex-1 space-y-1">
                                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                                    <p className="text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                                      {stage.title}{' '}
                                      <span className="font-serif font-normal text-[#9A3412] dark:text-[#E8A57E] text-xs">
                                        ({stage.sanskritTerm})
                                      </span>
                                    </p>
                                    <span className="text-[11px] font-medium text-[#78716C] dark:text-[#A8A095] tabular-nums">
                                      {stage.durationNote}
                                    </span>
                                  </div>
                                  <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                                    {stage.details}
                                  </p>
                                </div>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}

                      {/* 4. BOOKING PROCESS & 5. VERIFIED OFFICIAL WEBSITE LINKS */}
                      {guide && (
                        <div className="rounded-xl border border-[#DFC9A4] dark:border-[#3D3124] bg-gradient-to-br from-[#FAF5EA] to-[#FFFDF8] dark:from-[#211B14] dark:to-[#181410] p-4 sm:p-5 space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A3412] dark:text-[#E8A57E] font-semibold inline-flex items-center gap-1.5">
                              <ClipboardList className="w-3.5 h-3.5" />
                              <span>Booking Process &amp; Official Website Links</span>
                            </p>
                            <span className="text-[11px] font-semibold text-[#15803D] dark:text-[#86EFAC] inline-flex items-center gap-1">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              {guide.bookingProcess.mode}
                            </span>
                          </div>

                          <ol className="space-y-1.5 text-xs text-[#44403C] dark:text-[#D1C9BE]">
                            {guide.bookingProcess.steps.map((bStep, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-2 leading-relaxed">
                                <span className="font-bold text-[#B53708] dark:text-[#E06A3B] shrink-0 tabular-nums">
                                  {bIdx + 1}.
                                </span>
                                <span>{bStep}</span>
                              </li>
                            ))}
                          </ol>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#E6D9C0] dark:border-[#33291F] text-[11px] sm:text-xs text-[#57534E] dark:text-[#BDB5AA]">
                            <p>
                              <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Required ID &amp; Docs:</strong>{' '}
                              {guide.bookingProcess.requiredIdAndDocs}
                            </p>
                            <p>
                              <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Dress Code:</strong>{' '}
                              {guide.bookingProcess.dressCode}
                            </p>
                          </div>

                          <p className="text-[11px] text-[#78716C] dark:text-[#A8A095] flex items-start gap-1.5">
                            <Info className="w-3.5 h-3.5 mt-0.5 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                            <span>
                              <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Pilgrim Tip:</strong>{' '}
                              {guide.bookingProcess.advanceTip}
                            </span>
                          </p>

                          {/* Official Website Links */}
                          <div className="pt-2 border-t border-[#E6D9C0] dark:border-[#33291F] space-y-2">
                            <p className="text-[10px] uppercase tracking-[0.16em] text-[#78716C] dark:text-[#A8A095] font-semibold">
                              Related Official Temple &amp; Government Booking Portals
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {guide.officialLinks.map((link, lIdx) => (
                                <a
                                  key={lIdx}
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] transition-colors"
                                >
                                  <Globe className="w-3.5 h-3.5 shrink-0" />
                                  <span>{link.label}</span>
                                  <span className="text-[10px] text-white/80 font-normal">
                                    ({link.authority})
                                  </span>
                                  <ExternalLink className="w-3 h-3 shrink-0" />
                                </a>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* 6. Interactive Puja Samagri Checklist (Collapsible to keep layout crisp) */}
                      <div className="pt-2 border-t border-[#EFE8DC] dark:border-[#2A241E]">
                        <button
                          type="button"
                          onClick={() => toggleSamagriSection(samagriKey)}
                          className="w-full flex items-center justify-between gap-2 py-1 text-left cursor-pointer group"
                        >
                          <p className="text-[11px] uppercase tracking-[0.16em] text-[#78716C] dark:text-[#A8A095] group-hover:text-[#B53708] dark:group-hover:text-[#E06A3B] font-semibold transition-colors">
                            Interactive Puja Samagri Checklist ({puja.samagri.length} items)
                          </p>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B53708] dark:text-[#E06A3B]">
                            <span>{isSamagriOpen ? 'Hide Checklist' : 'Open Checklist'}</span>
                            {isSamagriOpen ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </span>
                        </button>

                        {isSamagriOpen && (
                          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {puja.samagri.map((item, sIdx) => {
                              const key = `${activeDosha.id}-${pIdx}-${sIdx}`;
                              const checked = Boolean(checkedSamagri[key]);
                              return (
                                <button
                                  key={key}
                                  type="button"
                                  onClick={() => toggleSamagriItem(key)}
                                  className={`flex items-start gap-2.5 p-2 rounded-lg text-left text-xs border transition-colors cursor-pointer ${
                                    checked
                                      ? 'bg-[#F0FDF4] dark:bg-[#14291C] border-[#86EFAC] dark:border-[#22613A] text-[#166534] dark:text-[#86EFAC]'
                                      : 'bg-[#FAF7F0] dark:bg-[#211C17] border-[#E8E0D2] dark:border-[#312A22] text-[#44403C] dark:text-[#D1C9BE] hover:border-[#C69338]'
                                  }`}
                                >
                                  <span
                                    className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                                      checked
                                        ? 'bg-[#15803D] border-[#15803D] text-white'
                                        : 'border-[#B8AFA2] dark:border-[#5C5347]'
                                    }`}
                                  >
                                    {checked && <Check className="w-3 h-3" />}
                                  </span>
                                  <span className={checked ? 'line-through opacity-80' : ''}>
                                    {item}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Home Sadhana & Danam Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FFFDF9] dark:bg-[#191613] p-5 space-y-2.5">
                <h4 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  Daily Devotional Home Remedies
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-[#44403C] dark:text-[#D1C9BE]">
                  {activeDosha.homeRemedies.map((rem, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C69338] shrink-0" />
                      <span>{rem}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FFFDF9] dark:bg-[#191613] p-5 space-y-2.5">
                <h4 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6] inline-flex items-center gap-1.5">
                  <HeartHandshake className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                  <span>Recommended Danam (Charity)</span>
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-[#44403C] dark:text-[#D1C9BE]">
                  {activeDosha.danamOfferings.map((dan, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#B53708] dark:bg-[#E06A3B] shrink-0" />
                      <span>{dan}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sacred Temples Performing This Dosha Nivarana Puja */}
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    Sacred Temples Performing {activeDosha.name} Pujas
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setViewMode('booking-directory')}
                  className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
                >
                  Compare all {DOSHA_NIVARANA_TEMPLES.length} temple ticket prices &amp; portals →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {linkedTemples.map((temple) => {
                  const travelRef = TEERTHAYATRA_TEMPLES.find((t) => t.id === temple.teerthayatraId);
                  const schedRef = TEERTHAYATRA_SCHEDULES[temple.teerthayatraId];
                  const pilgrimRef = TEERTHAYATRA_PILGRIM_GUIDES[temple.teerthayatraId];
                  const bookingRef = DOSHA_TEMPLE_BOOKING_GUIDES[temple.id];
                  const topTrains = schedRef?.trains.slice(0, 2) ?? [];
                  const topBus = schedRef?.buses[0];

                  return (
                    <div
                      key={temple.id}
                      className="rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] p-4 sm:p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[11px] uppercase tracking-wider font-semibold text-[#B53708] dark:text-[#E06A3B]">
                            {temple.state} · {temple.region} India
                          </p>
                          {bookingRef && (
                            <span className="text-[11px] font-bold text-[#9A2E07] dark:text-[#F0B46B] tabular-nums shrink-0">
                              {bookingRef.priceRangeBadge}
                            </span>
                          )}
                        </div>
                        <div>
                          <h4 className="font-serif text-base sm:text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
                            {temple.name}
                          </h4>
                          <p className="text-xs font-serif text-[#8C6A3D] dark:text-[#C9A875] mt-0.5">
                            {temple.sanskritEpithet}
                          </p>
                        </div>

                        {/* Ticket Prices & Timings Summary */}
                        {bookingRef && (
                          <div className="rounded-xl border border-[#EAE0CE] dark:border-[#2E2720] bg-[#FAF6EE]/80 dark:bg-[#201B16] p-3 space-y-2 text-[11px]">
                            <p className="font-semibold uppercase tracking-[0.14em] text-[#9A3412] dark:text-[#E8A57E] flex items-center gap-1">
                              <Ticket className="w-3 h-3" />
                              <span>Puja Tickets &amp; Timings</span>
                            </p>
                            <ul className="space-y-1 text-[#44403C] dark:text-[#D1C9BE] tabular-nums">
                              {bookingRef.ticketPrices.slice(0, 3).map((tp, tpIdx) => (
                                <li key={tpIdx} className="flex items-baseline justify-between gap-2">
                                  <span className="truncate">{tp.sevaName}</span>
                                  <span className="font-semibold text-[#B53708] dark:text-[#F0B46B] shrink-0">
                                    {tp.price}
                                  </span>
                                </li>
                              ))}
                            </ul>
                            <p className="pt-1.5 border-t border-[#E6DAC4] dark:border-[#2E2720] text-[#57534E] dark:text-[#BDB5AA] tabular-nums">
                              <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Puja Timings:</strong>{' '}
                              {bookingRef.doshaPujaTimings}
                            </p>
                            <p className="text-[#57534E] dark:text-[#BDB5AA]">
                              <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Booking:</strong>{' '}
                              {bookingRef.bookingMode}
                            </p>
                          </div>
                        )}

                        <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                          <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                            Seva Protocol:
                          </span>{' '}
                          {temple.sevaProtocol}
                        </p>

                        {/* Embedded Total Travel, Dormitory & Annaprasadam Summary */}
                        {travelRef && (
                          <div className="pt-2.5 border-t border-[#EAE2D3] dark:border-[#2C2722] space-y-1.5 text-[11px] text-[#44403C] dark:text-[#D1C9BE]">
                            <p className="text-[10px] uppercase tracking-[0.15em] font-semibold text-[#9A3412] dark:text-[#E8A57E]">
                              Total Travel &amp; Pilgrim Stay Guide
                            </p>
                            <p className="flex items-start gap-1.5">
                              <Train className="w-3.5 h-3.5 mt-0.5 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                              <span className="tabular-nums">
                                <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Rail:</strong>{' '}
                                {travelRef.railGuide.nearestJunction} ({travelRef.railGuide.stationCode})
                                {topTrains.length > 0
                                  ? ` · Trains: ${topTrains
                                      .map((tr) => `${tr.trainNumber} ${tr.trainName} (${tr.departure})`)
                                      .join('; ')}`
                                  : ''}
                              </span>
                            </p>
                            {topBus && (
                              <p className="flex items-start gap-1.5">
                                <Bus className="w-3.5 h-3.5 mt-0.5 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                                <span className="tabular-nums">
                                  <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Bus:</strong>{' '}
                                  From {topBus.startBusStand} → {topBus.endPoint} ({topBus.timings})
                                </span>
                              </p>
                            )}
                            <p className="flex items-start gap-1.5">
                              <Plane className="w-3.5 h-3.5 mt-0.5 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                              <span>
                                <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Air:</strong>{' '}
                                {travelRef.airGuide.nearestAirport}
                              </span>
                            </p>
                            {pilgrimRef && (
                              <>
                                <p className="flex items-start gap-1.5">
                                  <BedDouble className="w-3.5 h-3.5 mt-0.5 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                                  <span className="tabular-nums">
                                    <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Stay &amp; Max Checkout:</strong>{' '}
                                    {pilgrimRef.accommodation.maxCheckoutTimings}
                                  </span>
                                </p>
                                <p className="flex items-start gap-1.5">
                                  <UtensilsCrossed className="w-3.5 h-3.5 mt-0.5 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                                  <span className="tabular-nums">
                                    <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Annaprasadam:</strong>{' '}
                                    {pilgrimRef.annaprasadam.hallName} ({pilgrimRef.annaprasadam.timings})
                                  </span>
                                </p>
                              </>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        {bookingRef && (
                          <div className="flex flex-wrap gap-1.5">
                            {bookingRef.officialLinks.map((link, lIdx) => (
                              <a
                                key={lIdx}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-semibold border border-[#C69338] dark:border-[#7A592A] bg-[#FAF4E8] dark:bg-[#241C14] text-[#9A2E07] dark:text-[#F0B46B] hover:bg-[#B53708] hover:text-white hover:border-[#B53708] transition-colors"
                              >
                                <Globe className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate">{link.label}</span>
                                <ExternalLink className="w-3 h-3 shrink-0" />
                              </a>
                            ))}
                          </div>
                        )}

                        {onOpenTempleInTeerthayatra && (
                          <button
                            type="button"
                            onClick={() => onOpenTempleInTeerthayatra(temple.teerthayatraId)}
                            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer"
                          >
                            <MapPin className="w-3.5 h-3.5" />
                            <span>Open Live Map, Full Timetables &amp; Stay Guide</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </article>
        </div>
      )}

      {/* MODE 2: OFFICIAL TICKET PRICES, TIMINGS & BOOKING PORTAL DIRECTORY */}
      {viewMode === 'booking-directory' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FAF4E8]/80 dark:bg-[#1E1812] p-4 flex flex-wrap items-start gap-3 text-xs text-[#44403C] dark:text-[#D1C9BE]">
            <ShieldCheck className="w-4 h-4 text-[#15803D] dark:text-[#86EFAC] mt-0.5 shrink-0" />
            <p className="leading-relaxed">
              <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Official Devasthanam &amp; Government Portals Only:</strong>{' '}
              Ticket prices shown below are standard temple Devasthanam / Trust / HR&amp;CE / authorized Vedic purohit slabs in INR (₹) and may be updated periodically during festivals or planetary transits. Always book exclusively through the official portals or temple office counters linked below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredTemples.map((temple) => {
              const bookingRef = DOSHA_TEMPLE_BOOKING_GUIDES[temple.id];
              if (!bookingRef) return null;

              return (
                <article
                  key={temple.id}
                  className="rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] p-5 sm:p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.15em] font-semibold text-[#B53708] dark:text-[#E06A3B]">
                          {temple.state} · {bookingRef.bookingMode}
                        </p>
                        <h3 className="mt-1 font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
                          {temple.name}
                        </h3>
                        <p className="mt-1 text-xs text-[#78716C] dark:text-[#A8A095]">
                          Doshas: <span className="text-[#9A2E07] dark:text-[#F0B46B] font-medium">{temple.doshasAddressed.join(' · ')}</span>
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-[#B53708]/10 dark:bg-[#E06A3B]/15 border border-[#B53708]/25 text-xs font-bold text-[#9A2E07] dark:text-[#F0B46B] tabular-nums shrink-0">
                        {bookingRef.priceRangeBadge}
                      </span>
                    </div>

                    {/* Ticket Prices Table */}
                    <div className="rounded-xl border border-[#EAE0CE] dark:border-[#2E2720] bg-[#FAF6EE]/70 dark:bg-[#1F1A15] p-3.5 space-y-2">
                      <p className="text-[11px] uppercase tracking-[0.15em] font-semibold text-[#9A3412] dark:text-[#E8A57E] flex items-center gap-1.5">
                        <IndianRupee className="w-3.5 h-3.5" />
                        <span>Dosha Puja Ticket Prices</span>
                      </p>
                      <div className="divide-y divide-[#E7DEC9] dark:divide-[#2E2720]">
                        {bookingRef.ticketPrices.map((tp, idx) => (
                          <div key={idx} className="py-2 first:pt-0 last:pb-0">
                            <div className="flex items-baseline justify-between gap-2 text-xs">
                              <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                                {tp.sevaName}
                              </span>
                              <span className="font-bold text-[#B53708] dark:text-[#F0B46B] tabular-nums shrink-0">
                                {tp.price}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#57534E] dark:text-[#BDB5AA] mt-0.5">
                              {tp.notes}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Timings Block */}
                    <div className="space-y-1.5 text-xs text-[#44403C] dark:text-[#D1C9BE] tabular-nums">
                      <p className="flex items-start gap-2">
                        <Clock className="w-3.5 h-3.5 mt-0.5 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                        <span>
                          <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Darshan Hours:</strong>{' '}
                          {bookingRef.darshanTimings}
                        </span>
                      </p>
                      <p className="pl-5.5">
                        <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Dosha Puja Batches:</strong>{' '}
                        {bookingRef.doshaPujaTimings}
                      </p>
                      <p className="pl-5.5">
                        <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Reporting:</strong>{' '}
                        {bookingRef.reportingGuidance}
                      </p>
                    </div>

                    {/* Step-by-Step Booking Process */}
                    <div className="pt-3 border-t border-[#EFE8DC] dark:border-[#2A241E] space-y-2">
                      <p className="text-[11px] uppercase tracking-[0.15em] font-semibold text-[#9A3412] dark:text-[#E8A57E] flex items-center gap-1.5">
                        <ClipboardList className="w-3.5 h-3.5" />
                        <span>How to Book (Step-by-Step)</span>
                      </p>
                      <ol className="space-y-1 text-xs text-[#44403C] dark:text-[#D1C9BE]">
                        {bookingRef.bookingSteps.map((step, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2 leading-relaxed">
                            <span className="font-bold text-[#B53708] dark:text-[#E06A3B] shrink-0 tabular-nums">
                              {sIdx + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                      <p className="text-[11px] text-[#57534E] dark:text-[#BDB5AA] pt-1">
                        <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Dress Code &amp; ID:</strong>{' '}
                        {bookingRef.dressCodeAndId}
                      </p>
                      <p className="text-[11px] text-[#78716C] dark:text-[#A8A095] italic">
                        {bookingRef.advisoryNote}
                      </p>
                    </div>
                  </div>

                  {/* Official Website Links + Teerthayatra Map Action */}
                  <div className="pt-3 border-t border-[#EFE8DC] dark:border-[#2A241E] space-y-2">
                    <div className="flex flex-wrap gap-2">
                      {bookingRef.officialLinks.map((link, lIdx) => (
                        <a
                          key={lIdx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-[#B53708] text-white hover:bg-[#962D06] transition-colors"
                        >
                          <Globe className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{link.label}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      ))}
                    </div>

                    {onOpenTempleInTeerthayatra && (
                      <button
                        type="button"
                        onClick={() => onOpenTempleInTeerthayatra(temple.teerthayatraId)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FAF4E8] dark:bg-[#221C15] text-[#57534E] dark:text-[#D1C9BE] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#F0B46B] transition-colors cursor-pointer"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        <span>View Temple Map, Train/Bus Timetables &amp; Stay Guide</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}

            {filteredTemples.length === 0 && (
              <div className="lg:col-span-2 p-8 rounded-2xl border border-dashed border-[#DFC9A4] dark:border-[#3A2E22] text-center text-sm text-[#78716C] dark:text-[#A8A095]">
                No temples match your current search or region filter.
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE 3: COMPLETE DIRECTORY OF ALL DOSHA NIVARANA TEMPLES IN INDIA */}
      {viewMode === 'temples' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredTemples.map((temple) => {
            const travelRef = TEERTHAYATRA_TEMPLES.find((t) => t.id === temple.teerthayatraId);
            const schedRef = TEERTHAYATRA_SCHEDULES[temple.teerthayatraId];
            const pilgrimRef = TEERTHAYATRA_PILGRIM_GUIDES[temple.teerthayatraId];
            const bookingRef = DOSHA_TEMPLE_BOOKING_GUIDES[temple.id];
            const topTrains = schedRef?.trains.slice(0, 2) ?? [];
            const topBus = schedRef?.buses[0];

            return (
              <article
                key={temple.id}
                className="rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#B53708] dark:text-[#E06A3B]">
                      {temple.state} · {temple.region} India
                    </span>
                    <span className="text-xs font-serif text-[#8C6A3D] dark:text-[#C9A875]">
                      {temple.sanskritEpithet}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {temple.name}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA]">
                      {temple.presidingDeity}
                    </p>
                  </div>

                  {/* Clean unboxed typographic metadata for addressed doshas */}
                  <p className="text-xs font-medium text-[#9A2E07] dark:text-[#F0B46B]">
                    <span className="text-[#78716C] dark:text-[#A8A095] font-normal">Doshas Addressed: </span>
                    {temple.doshasAddressed.join(' · ')}
                  </p>

                  {/* Ticket Prices, Timings & Booking Summary */}
                  {bookingRef && (
                    <div className="rounded-xl border border-[#EAE0CE] dark:border-[#2E2720] bg-[#FAF6EE]/80 dark:bg-[#1F1A15] p-3.5 space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#9A3412] dark:text-[#E8A57E] flex items-center gap-1.5">
                          <Ticket className="w-3.5 h-3.5" />
                          <span>Puja Ticket Prices &amp; Timings</span>
                        </p>
                        <span className="font-bold text-[#B53708] dark:text-[#F0B46B] tabular-nums">
                          {bookingRef.priceRangeBadge}
                        </span>
                      </div>
                      <ul className="space-y-1 text-[#44403C] dark:text-[#D1C9BE] tabular-nums">
                        {bookingRef.ticketPrices.map((tp, idx) => (
                          <li key={idx} className="flex items-baseline justify-between gap-2">
                            <span>• {tp.sevaName}</span>
                            <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6] shrink-0">
                              {tp.price}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <p className="pt-1.5 border-t border-[#E6DAC4] dark:border-[#2E2720] text-[#44403C] dark:text-[#D1C9BE] tabular-nums">
                        <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Darshan:</strong>{' '}
                        {bookingRef.darshanTimings}
                      </p>
                      <p className="text-[#44403C] dark:text-[#D1C9BE] tabular-nums">
                        <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Dosha Pujas:</strong>{' '}
                        {bookingRef.doshaPujaTimings}
                      </p>
                      <p className="text-[#57534E] dark:text-[#BDB5AA]">
                        <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Booking Mode:</strong>{' '}
                        {bookingRef.bookingMode}
                      </p>
                    </div>
                  )}

                  <div className="pt-2 border-t border-[#EFE8DC] dark:border-[#2A241E] space-y-2 text-xs text-[#44403C] dark:text-[#D1C9BE]">
                    <div>
                      <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6] mb-1">
                        Dosha Nivarana Pujas Performed Here:
                      </p>
                      <ul className="space-y-1">
                        {temple.signaturePujas.map((puja, idx) => (
                          <li key={idx}>• {puja}</li>
                        ))}
                      </ul>
                    </div>
                    <p>
                      <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        Auspicious Timings:
                      </span>{' '}
                      {temple.auspiciousDays}
                    </p>
                    <p className="leading-relaxed">
                      <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        Devotee Seva Protocol:
                      </span>{' '}
                      {temple.sevaProtocol}
                    </p>
                  </div>

                  {/* Complete Travel, Dormitory Checkout & Annaprasadam Guide */}
                  {travelRef && (
                    <div className="pt-3 border-t border-[#EFE8DC] dark:border-[#2A241E] space-y-1.5 text-xs text-[#44403C] dark:text-[#D1C9BE]">
                      <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#9A3412] dark:text-[#E8A57E]">
                        Total Travel, Dormitory &amp; Annaprasadam Guide
                      </p>
                      <p className="tabular-nums">
                        <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Nearest Railway:</strong>{' '}
                        {travelRef.railGuide.nearestJunction} ({travelRef.railGuide.stationCode})
                        {topTrains.length > 0
                          ? ` — ${topTrains.map((tr) => `${tr.trainNumber} ${tr.trainName} (${tr.departure}→${tr.arrival})`).join(' | ')}`
                          : ''}
                      </p>
                      {topBus && (
                        <p className="tabular-nums">
                          <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Key Bus Route:</strong>{' '}
                          {topBus.startBusStand} → {topBus.endPoint} via {topBus.viaRoute} ({topBus.timings})
                        </p>
                      )}
                      <p>
                        <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Nearest Airport:</strong>{' '}
                        {travelRef.airGuide.nearestAirport}
                      </p>
                      {pilgrimRef && (
                        <>
                          <p className="tabular-nums">
                            <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Dormitory / Stay &amp; Max Checkout:</strong>{' '}
                            {pilgrimRef.accommodation.dormitoriesAndGuestHouses} —{' '}
                            <span className="font-medium text-[#9A2E07] dark:text-[#F0B46B]">
                              {pilgrimRef.accommodation.maxCheckoutTimings}
                            </span>
                          </p>
                          <p className="tabular-nums">
                            <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Annaprasadam:</strong>{' '}
                            {pilgrimRef.annaprasadam.hallName} · {pilgrimRef.annaprasadam.timings}
                          </p>
                        </>
                      )}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  {bookingRef && (
                    <div className="flex flex-wrap gap-1.5">
                      {bookingRef.officialLinks.map((link, lIdx) => (
                        <a
                          key={lIdx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-[#C69338] dark:border-[#7A592A] bg-[#FAF4E8] dark:bg-[#241C14] text-[#9A2E07] dark:text-[#F0B46B] hover:bg-[#B53708] hover:text-white hover:border-[#B53708] transition-colors"
                        >
                          <Globe className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{link.label}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      ))}
                    </div>
                  )}

                  {onOpenTempleInTeerthayatra && (
                    <button
                      type="button"
                      onClick={() => onOpenTempleInTeerthayatra(temple.teerthayatraId)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Open Live Map, Full Train/Bus Tables &amp; Nearby Places</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}

          {filteredTemples.length === 0 && (
            <div className="md:col-span-2 p-8 rounded-2xl border border-dashed border-[#DFC9A4] dark:border-[#3A2E22] text-center text-sm text-[#78716C] dark:text-[#A8A095]">
              No Dosha Nivarana temples match your current filter.
            </div>
          )}
        </div>
      )}
    </section>
  );
}
