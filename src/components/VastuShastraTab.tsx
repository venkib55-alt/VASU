import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Compass,
  Flame,
  Home,
  Info,
  Layers,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import {
  VASTU_AUDIT_ROOMS,
  VASTU_DOSHA_SOLUTIONS,
  VASTU_LIFECYCLE_STAGES,
  VASTU_MANDALA_ZONES,
  VASTU_ROOM_GUIDES,
  VASTU_SHANTI_MANTRA,
  type VastuDirectionId,
  type VastuDoshaSolution,
} from '../data/vastuShastraData';
import type { LanguageCode } from '../i18n/translations';

interface VastuShastraTabProps {
  language: LanguageCode;
  onNavigateDoshaNivarana?: () => void;
}

type VastuSubTab = 'mandala' | 'audit' | 'guide' | 'solutions';

const DIRECTION_OPTIONS: Array<{ id: VastuDirectionId; label: string }> = [
  { id: 'NE', label: 'North-East (Ishanya)' },
  { id: 'N', label: 'North (Uttara)' },
  { id: 'E', label: 'East (Purva)' },
  { id: 'SE', label: 'South-East (Agneya)' },
  { id: 'S', label: 'South (Dakshina)' },
  { id: 'SW', label: 'South-West (Nairutya)' },
  { id: 'W', label: 'West (Paschima)' },
  { id: 'NW', label: 'North-West (Vayavya)' },
  { id: 'CENTER', label: 'Center (Brahmasthan)' },
];

const DOSHA_CATEGORIES: Array<'All' | VastuDoshaSolution['category']> = [
  'All',
  'Entrance & Structure',
  'Kitchen & Water',
  'Toilet & Corners',
  'Bedrooms & Interior',
];

export function VastuShastraTab({
  language,
  onNavigateDoshaNivarana,
}: VastuShastraTabProps) {
  const [activeSubTab, setActiveSubTab] = useState<VastuSubTab>('mandala');
  const [selectedZoneId, setSelectedZoneId] = useState<VastuDirectionId>('NE');
  const [selectedRoomId, setSelectedRoomId] = useState<string>(VASTU_ROOM_GUIDES[0].id);

  // Interactive Home Vastu Audit state
  const [auditPlacements, setAuditPlacements] = useState<Record<string, VastuDirectionId>>({
    entrance: 'E',
    pooja: 'NE',
    kitchen: 'SE',
    'master-bed': 'SW',
    toilet: 'NW',
    staircase: 'S',
    water: 'NE',
    center: 'CENTER',
  });

  // Dosha Solutions filters & unified Vastu top search
  const [doshaQuery, setDoshaQuery] = useState('');
  const [globalVastuQuery, setGlobalVastuQuery] = useState('');
  const [doshaCategory, setDoshaCategory] = useState<'All' | VastuDoshaSolution['category']>('All');

  const selectedZone = useMemo(
    () =>
      VASTU_MANDALA_ZONES.find((z) => z.id === selectedZoneId) ??
      VASTU_MANDALA_ZONES[2],
    [selectedZoneId]
  );

  const selectedRoom = useMemo(
    () =>
      VASTU_ROOM_GUIDES.find((r) => r.id === selectedRoomId) ??
      VASTU_ROOM_GUIDES[0],
    [selectedRoomId]
  );

  const auditReport = useMemo(() => {
    let totalPoints = 0;
    const maxPoints = VASTU_AUDIT_ROOMS.length * 100;

    const evaluated = VASTU_AUDIT_ROOMS.map((room) => {
      const chosen = auditPlacements[room.id] ?? room.ideal[0];
      const isIdeal = room.ideal.includes(chosen);
      const isAcceptable = !isIdeal && room.acceptable.includes(chosen);
      const status: 'ideal' | 'acceptable' | 'remedy' = isIdeal
        ? 'ideal'
        : isAcceptable
          ? 'acceptable'
          : 'remedy';
      const points = isIdeal ? 100 : isAcceptable ? 72 : 30;
      totalPoints += points;
      return {
        room,
        chosen,
        status,
        points,
      };
    });

    const scorePercent = Math.round((totalPoints / maxPoints) * 100);
    const verdict =
      scorePercent >= 85
        ? 'Auspicious & Well-Balanced Home (Uttama Vastu)'
        : scorePercent >= 65
          ? 'Moderately Balanced — Minor Non-Demolition Tuning Advised'
          : 'Elemental Imbalance Detected — Apply Priority Remedies Below';

    return {
      scorePercent,
      verdict,
      evaluated,
      priorityFixes: evaluated.filter((item) => item.status === 'remedy'),
    };
  }, [auditPlacements]);

  const filteredDoshas = useMemo(() => {
    const q = doshaQuery.trim().toLowerCase();
    return VASTU_DOSHA_SOLUTIONS.filter((item) => {
      if (doshaCategory !== 'All' && item.category !== doshaCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.sanskritName.toLowerCase().includes(q) ||
        item.whatHappens.toLowerCase().includes(q) ||
        item.nonDemolitionSolutions.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [doshaQuery, doshaCategory]);

  const globalVastuResults = useMemo(() => {
    const q = globalVastuQuery.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{
      id: string;
      label: string;
      meta: string;
      action: () => void;
    }> = [];

    for (const z of VASTU_MANDALA_ZONES) {
      if (
        `${z.directionName} ${z.sanskritName} ${z.rulingDeity} ${z.element} ${z.idealPlacements.join(' ')} ${z.avoidPlacements.join(' ')}`
          .toLowerCase()
          .includes(q)
      ) {
        results.push({
          id: `vz-${z.id}`,
          label: `${z.directionName} (${z.sanskritName}) — ${z.rulingDeity} · ${z.element}`,
          meta: '9-Zone Mandala',
          action: () => {
            setSelectedZoneId(z.id);
            setActiveSubTab('mandala');
            setGlobalVastuQuery('');
          },
        });
      }
    }

    for (const r of VASTU_ROOM_GUIDES) {
      if (
        `${r.roomName} ${r.sanskritName} ${r.idealDirections.join(' ')} ${r.keyGuidelines.join(' ')} ${r.nonDemolitionFixes.join(' ')}`
          .toLowerCase()
          .includes(q)
      ) {
        results.push({
          id: `vr-${r.id}`,
          label: `${r.roomName} — Ideal: ${r.idealDirections.join(', ')}`,
          meta: 'Room Blueprint',
          action: () => {
            setSelectedRoomId(r.id);
            setActiveSubTab('guide');
            setGlobalVastuQuery('');
          },
        });
      }
    }

    for (const st of VASTU_LIFECYCLE_STAGES) {
      if (
        `${st.title} ${st.sanskritTitle} ${st.summary} ${st.keyRules.join(' ')} ${st.practicalChecklist.join(' ')}`
          .toLowerCase()
          .includes(q)
      ) {
        results.push({
          id: `vst-${st.stageNumber}`,
          label: `Stage ${st.stageNumber}: ${st.title}`,
          meta: 'End-to-End Guide',
          action: () => {
            setActiveSubTab('guide');
            setGlobalVastuQuery('');
          },
        });
      }
    }

    for (const d of VASTU_DOSHA_SOLUTIONS) {
      if (
        `${d.title} ${d.sanskritName} ${d.category} ${d.whatHappens} ${d.nonDemolitionSolutions.join(' ')}`
          .toLowerCase()
          .includes(q)
      ) {
        results.push({
          id: `vd-${d.id}`,
          label: `${d.title} (${d.sanskritName})`,
          meta: 'Dosha Solution',
          action: () => {
            setDoshaQuery(d.title.split('(')[0].trim());
            setDoshaCategory('All');
            setActiveSubTab('solutions');
            setGlobalVastuQuery('');
          },
        });
      }
    }

    return results.slice(0, 8);
  }, [globalVastuQuery]);

  void language;

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Editorial Header */}
      <header className="pb-6 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B53708] dark:text-[#E06A3B] font-medium">
            वास्तुशास्त्र सम्पूर्ण मार्गदर्शिका एवं समाधान · Classical Vedic Architecture
          </p>
          <h1 className="font-serif font-semibold text-[#1C1917] dark:text-[#F4EFE6] tracking-tight">
            Vastu Shastra — Complete End-to-End Guide &amp; Practical Solutions
          </h1>
          <p className="text-sm sm:text-[15px] text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
            Harmonize the five classical elements (Pancha Mahabhutas — Earth, Water, Fire, Air, Space) across your plot, home, pooja room, and workplace. Explore the 9-zone Vastu Purusha Mandala, run an instant Home Vastu Harmony Audit, follow the 6-stage Plot-to-Griha-Pravesh blueprint, and apply proven non-demolition remedies.
          </p>
        </div>

        {onNavigateDoshaNivarana && (
          <button
            type="button"
            onClick={onNavigateDoshaNivarana}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FAF4E8] dark:bg-[#1B1713] text-[#9A2E07] dark:text-[#F0B46B] hover:border-[#B53708] transition-colors cursor-pointer shrink-0 self-start lg:self-end"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Explore Vastu &amp; Graha Shanti Pujas</span>
          </button>
        )}
      </header>

      {/* Unified Vastu Search Bar across all 4 Vastu Sub-Tabs */}
      <div className="relative max-w-2xl">
        <Search
          aria-hidden="true"
          className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
        />
        <label htmlFor="vastu-global-search" className="sr-only">
          Search Vastu zones, rooms, Griha Pravesh steps, or dosha remedies
        </label>
        <input
          id="vastu-global-search"
          type="search"
          value={globalVastuQuery}
          onChange={(e) => setGlobalVastuQuery(e.target.value)}
          placeholder="Search any Vastu topic: North-East Ishanya, Pooja Room, Kitchen, Toilet Dosha, Staircase, Griha Pravesh..."
          className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#8C8378] focus:outline-none focus:border-[#B53708]"
        />
        {globalVastuQuery && (
          <button
            type="button"
            aria-label="Clear Vastu search"
            onClick={() => setGlobalVastuQuery('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
        {globalVastuQuery.trim() && (
          <div className="mt-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] divide-y divide-[#E4DDD0]/75 dark:divide-[#2C2722] shadow-sm overflow-hidden">
            {globalVastuResults.length === 0 ? (
              <p className="px-4 py-3 text-xs text-[#78716C] dark:text-[#A8A095]">
                No Vastu zone, room guide, or solution matched “{globalVastuQuery}”.
              </p>
            ) : (
              globalVastuResults.map((res) => (
                <button
                  key={res.id}
                  type="button"
                  onClick={res.action}
                  className="w-full px-4 py-2.5 text-left flex items-center justify-between gap-3 hover:bg-[#FAF4E8] dark:hover:bg-[#231D16] transition-colors cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6] truncate">
                    {res.label}
                  </span>
                  <span className="text-[11px] font-medium text-[#B53708] dark:text-[#E06A3B] whitespace-nowrap shrink-0">
                    {res.meta} →
                  </span>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* Glowing Sub-Tab Rail */}
      <div
        role="tablist"
        aria-label="Vastu Shastra sections"
        className="flex flex-wrap items-center gap-2"
      >
        {(
          [
            { id: 'mandala', label: '9-Zone Mandala', icon: Compass },
            { id: 'audit', label: 'Home Vastu Audit & Score', icon: ShieldCheck },
            { id: 'guide', label: 'End-to-End Plot & Room Guide', icon: Home },
            { id: 'solutions', label: 'Dosha Solutions (No Demolition)', icon: Wrench },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveSubTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-serif font-semibold border transition-all cursor-pointer ${
                active
                  ? 'bg-[#B53708] text-white border-[#B53708] dark:bg-[#C94414] dark:border-[#E8A55A]'
                  : 'bg-[#FFFDF9] dark:bg-[#191613] text-[#44403C] dark:text-[#D1C9BE] border-[#DFC9A4] dark:border-[#3A2E22] hover:text-[#9A2E07] dark:hover:text-[#F0B46B]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: INTERACTIVE 9-ZONE VASTU PURUSHA MANDALA */}
      {activeSubTab === 'mandala' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 3x3 Interactive Vastu Compass Grid */}
            <div className="lg:col-span-5 rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#B53708] dark:text-[#E06A3B] font-semibold">
                    Vastu Purusha Mandala
                  </p>
                  <h2 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    Tap Any Direction to Inspect
                  </h2>
                </div>
                <span className="text-[11px] font-semibold text-[#78716C] dark:text-[#A8A095]">
                  ↑ True North
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {VASTU_MANDALA_ZONES.map((zone) => {
                  const isSelected = zone.id === selectedZone.id;
                  const isCenter = zone.id === 'CENTER';
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelectedZoneId(zone.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between min-h-[104px] ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#B53708] to-[#8F2805] text-white border-[#C69338] shadow-md'
                          : isCenter
                            ? 'bg-[#FAF1DF] dark:bg-[#241C14] border-[#D4B072] dark:border-[#6B4F28] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708]'
                            : 'bg-[#FAF7F0] dark:bg-[#141210] border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#C69338]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`text-[11px] font-bold tracking-wider ${
                            isSelected
                              ? 'text-[#FDE68A]'
                              : 'text-[#B53708] dark:text-[#E8A55A]'
                          }`}
                        >
                          {zone.shortLabel}
                        </span>
                        <span
                          className={`text-[10px] truncate ${
                            isSelected
                              ? 'text-white/85'
                              : 'text-[#78716C] dark:text-[#A8A095]'
                          }`}
                        >
                          {zone.element.split(' ')[0]}
                        </span>
                      </div>

                      <div className="mt-2">
                        <p className="font-serif text-xs sm:text-[13px] font-semibold leading-tight">
                          {zone.directionName}
                        </p>
                        <p
                          className={`mt-0.5 text-[10px] leading-snug line-clamp-2 ${
                            isSelected
                              ? 'text-white/85'
                              : 'text-[#6B6257] dark:text-[#A89E91]'
                          }`}
                        >
                          {zone.rulingDeity.split('(')[0].trim()}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="text-[11px] text-[#6B6257] dark:text-[#A89E91] leading-relaxed">
                Stand at the geometric center of your home with a magnetic compass to identify exact True North before mapping rooms onto this 9-zone Mandala.
              </p>
            </div>

            {/* Selected Zone Deep Details */}
            <div className="lg:col-span-7 rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] p-5 sm:p-6 space-y-5">
              <div className="pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-serif text-[#B53708] dark:text-[#E8A55A] font-semibold">
                    {selectedZone.sanskritName}
                  </p>
                  <h2 className="mt-0.5 font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    {selectedZone.directionName} Zone
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA]">
                    {selectedZone.energyNature}
                  </p>
                </div>

                <div className="text-right text-xs space-y-1">
                  <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    Element: <span className="text-[#B53708] dark:text-[#F0B46B]">{selectedZone.element}</span>
                  </p>
                  <p className="text-[#57534E] dark:text-[#BDB5AA]">
                    Deity: {selectedZone.rulingDeity}
                  </p>
                  <p className="text-[#78716C] dark:text-[#A8A095]">
                    Graha: {selectedZone.rulingGraha}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#15803D]/25 dark:border-[#4ADE80]/25 bg-[#F0FDF4]/60 dark:bg-[#142018] p-4 space-y-2">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-[#15803D] dark:text-[#4ADE80] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Ideal Placements</span>
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#1C1917] dark:text-[#E7E0D5]">
                    {selectedZone.idealPlacements.map((item, i) => (
                      <li key={i} className="leading-relaxed">• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#B53708]/25 dark:border-[#E06A3B]/30 bg-[#FEF2F2]/60 dark:bg-[#241614] p-4 space-y-2">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-[#B53708] dark:text-[#F09A73] flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Avoid Placing Here</span>
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#1C1917] dark:text-[#E7E0D5]">
                    {selectedZone.avoidPlacements.map((item, i) => (
                      <li key={i} className="leading-relaxed">• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-xs sm:text-sm">
                <div className="p-3.5 rounded-xl bg-[#FAF7F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722]">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#A8A095]">
                    Harmonious Wall Colors
                  </p>
                  <p className="mt-1 font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                    {selectedZone.recommendedColors.join(' · ')}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#FAF7F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722]">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#A8A095]">
                    Balancing Element / Support
                  </p>
                  <p className="mt-1 font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                    {selectedZone.sacredRemedyElement}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF1DF]/75 dark:bg-[#221B13] border border-[#D4B072]/60 dark:border-[#5C4426] flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#9A2E07] dark:text-[#F0B46B]">
                  Zone Invocation Mantra
                </span>
                <span className="font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  {selectedZone.zoneMantra}
                </span>
              </div>
            </div>
          </div>

          {/* Classical Vastu Shanti Mantra Banner */}
          <div className="rounded-2xl border border-[#D4B072]/80 dark:border-[#5C4426] bg-gradient-to-br from-[#FFFDF7] to-[#FAF0DC] dark:from-[#211A13] dark:to-[#17130F] p-5 sm:p-6 space-y-2.5">
            <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#B53708] dark:text-[#E8A55A]">
              Sacred Vastu Gayatri &amp; Vastu Purusha Prarthana
            </p>
            <p className="font-serif text-base sm:text-lg text-[#9A3412] dark:text-[#F3C282] whitespace-pre-line leading-relaxed">
              {VASTU_SHANTI_MANTRA.sanskrit}
            </p>
            <p className="font-serif italic text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA] whitespace-pre-line">
              {VASTU_SHANTI_MANTRA.transliteration}
            </p>
            <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D1C9BE] pt-1">
              {VASTU_SHANTI_MANTRA.meaning}
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE HOME VASTU AUDIT & HARMONY SCORE */}
      {activeSubTab === 'audit' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Room Placement Selectors */}
          <div className="lg:col-span-7 rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] p-5 sm:p-6 space-y-5">
            <div className="pb-3 border-b border-[#E4DDD0] dark:border-[#2C2722]">
              <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                Configure Your Home’s Current Room Directions
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA]">
                Select where each key space currently sits relative to the center of your home to compute your Vastu Harmony Score and custom non-demolition remedies.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {VASTU_AUDIT_ROOMS.map((room) => {
                const current = auditPlacements[room.id] ?? room.ideal[0];
                const isIdeal = room.ideal.includes(current);
                const isAcceptable = !isIdeal && room.acceptable.includes(current);
                return (
                  <div
                    key={room.id}
                    className="p-3.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F0] dark:bg-[#141210] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor={`vastu-audit-${room.id}`}
                        className="text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6]"
                      >
                        {room.label}
                      </label>
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-wider ${
                          isIdeal
                            ? 'text-[#15803D] dark:text-[#4ADE80]'
                            : isAcceptable
                              ? 'text-[#B45309] dark:text-[#FBBF24]'
                              : 'text-[#B53708] dark:text-[#F09A73]'
                        }`}
                      >
                        {isIdeal ? 'Ideal' : isAcceptable ? 'Acceptable' : 'Remedy Needed'}
                      </span>
                    </div>

                    <select
                      id={`vastu-audit-${room.id}`}
                      value={current}
                      onChange={(e) =>
                        setAuditPlacements((prev) => ({
                          ...prev,
                          [room.id]: e.target.value as VastuDirectionId,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#DFC9A4] dark:border-[#3A2E22] bg-white dark:bg-[#1B1713] text-xs text-[#1C1917] dark:text-[#F4EFE6] focus:outline-2 focus:outline-[#B53708]"
                    >
                      {DIRECTION_OPTIONS.map((dir) => (
                        <option key={dir.id} value={dir.id}>
                          {dir.label}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Live Score & Personalized Non-Demolition Action Plan */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-[#D4B072] dark:border-[#6B4F28] bg-gradient-to-br from-[#FFFDF7] to-[#FAF0DC] dark:from-[#231B13] dark:to-[#181410] p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#B53708] dark:text-[#E8A55A] font-semibold">
                    Home Vastu Harmony Score
                  </p>
                  <p className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-[#1C1917] dark:text-[#F4EFE6] tabular-nums">
                    {auditReport.scorePercent}%
                  </p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-[#B53708]/12 dark:bg-[#E06A3B]/20 text-[#B53708] dark:text-[#F0B46B] flex items-center justify-center shrink-0">
                  <Sparkles className="w-7 h-7" />
                </div>
              </div>

              <div className="h-2.5 w-full rounded-full bg-[#E6D6BC] dark:bg-[#332A20] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#B53708] via-[#D97706] to-[#15803D] transition-all duration-300"
                  style={{ width: `${auditReport.scorePercent}%` }}
                />
              </div>

              <p className="text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                {auditReport.verdict}
              </p>

              <div className="pt-3 border-t border-[#E4DDD0] dark:border-[#332A20] space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                  Personalized Action Plan ({auditReport.priorityFixes.length} priority{' '}
                  {auditReport.priorityFixes.length === 1 ? 'correction' : 'corrections'})
                </p>

                {auditReport.priorityFixes.length === 0 ? (
                  <div className="p-3.5 rounded-xl bg-[#F0FDF4] dark:bg-[#142018] border border-[#15803D]/30 text-xs text-[#166534] dark:text-[#86EFAC] leading-relaxed">
                    Every checked room aligns with classical ideal or acceptable Vastu zones. Maintain cleanliness in North-East, light a dusk lamp, and keep the central Brahmasthan open.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {auditReport.priorityFixes.map(({ room, chosen }) => (
                      <div
                        key={room.id}
                        className="p-3.5 rounded-xl bg-white/90 dark:bg-[#17130F] border border-[#E4DDD0] dark:border-[#2C2722] space-y-1"
                      >
                        <p className="text-xs font-semibold text-[#9A2E07] dark:text-[#F0B46B]">
                          {room.label} (Currently {chosen} · Ideal: {room.ideal.join('/')})
                        </p>
                        <p className="text-xs text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                          {room.remedyIfSuboptimal}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: COMPLETE END-TO-END PLOT, CONSTRUCTION & ROOM-BY-ROOM GUIDE */}
      {activeSubTab === 'guide' && (
        <div className="space-y-8">
          {/* Part A: 6-Stage End-to-End Lifecycle Guide */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
              <h2 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                End-to-End Vastu Lifecycle: From Plot Selection to Griha Pravesh
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {VASTU_LIFECYCLE_STAGES.map((stage) => (
                <article
                  key={stage.stageNumber}
                  className="rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] p-5 space-y-3.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#B53708] dark:text-[#E8A55A]">
                        Stage 0{stage.stageNumber} · {stage.sanskritTitle}
                      </p>
                      <h3 className="mt-0.5 font-serif text-base sm:text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        {stage.title}
                      </h3>
                    </div>
                    <Building2 className="w-4 h-4 text-[#C69338] shrink-0 mt-1" />
                  </div>

                  <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                    {stage.summary}
                  </p>

                  <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#292524] dark:text-[#E5DDD2]">
                    {stage.keyRules.map((rule, idx) => (
                      <li key={idx} className="leading-relaxed">• {rule}</li>
                    ))}
                  </ul>

                  <div className="pt-3 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-1">
                    <p className="text-[10px] uppercase tracking-wider font-semibold text-[#15803D] dark:text-[#4ADE80]">
                      Practical Checklist
                    </p>
                    {stage.practicalChecklist.map((chk, idx) => (
                      <p key={idx} className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                        ✓ {chk}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Part B: Interactive Room-by-Room Blueprint */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Home className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
              <h2 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                Room-by-Room Placement Blueprint ({VASTU_ROOM_GUIDES.length} Spaces)
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-4 space-y-1.5">
                {VASTU_ROOM_GUIDES.map((room) => {
                  const active = room.id === selectedRoom.id;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`w-full text-left px-3.5 py-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        active
                          ? 'bg-gradient-to-r from-[#FFFBF2] to-[#F5E6CC] dark:from-[#2B2016] dark:to-[#1F1812] border-[#C69338] text-[#9A2E07] dark:text-[#F0B46B]'
                          : 'bg-[#FFFDF9] dark:bg-[#191613] border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#C69338]/70'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="font-serif text-sm font-semibold truncate">
                          {room.roomName}
                        </p>
                        <p className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
                          Ideal: {room.idealDirections.join(', ')}
                        </p>
                      </div>
                      <span className="text-[10px] font-semibold text-[#15803D] dark:text-[#4ADE80] shrink-0">
                        {room.idealDirections[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-8 rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] p-5 sm:p-6 space-y-4">
                <div className="pb-3.5 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-serif font-semibold text-[#B53708] dark:text-[#E8A55A]">
                      {selectedRoom.sanskritName}
                    </p>
                    <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {selectedRoom.roomName}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded-lg bg-[#F0FDF4] dark:bg-[#142018] border border-[#15803D]/30 text-[#15803D] dark:text-[#4ADE80] font-semibold">
                      Ideal: {selectedRoom.idealDirections.join(', ')}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#FEF2F2] dark:bg-[#241614] border border-[#B53708]/30 text-[#B53708] dark:text-[#F09A73] font-semibold">
                      Avoid: {selectedRoom.avoidDirections.join(', ')}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="p-3.5 rounded-xl bg-[#FAF7F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722]">
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#A8A095]">
                      Best Orientation / Facing
                    </p>
                    <p className="mt-1 text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                      {selectedRoom.facingOrOrientation}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FAF7F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722]">
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-[#78716C] dark:text-[#A8A095]">
                      Recommended Colors
                    </p>
                    <p className="mt-1 text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                      {selectedRoom.idealColors}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#9A2E07] dark:text-[#F0B46B]">
                    Core Classical Guidelines
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#292524] dark:text-[#E5DDD2]">
                    {selectedRoom.keyGuidelines.map((line, i) => (
                      <li key={i} className="leading-relaxed">• {line}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF1DF]/70 dark:bg-[#221B13] border border-[#D4B072]/60 dark:border-[#5C4426] space-y-1.5">
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#15803D] dark:text-[#4ADE80]">
                    Practical Non-Demolition Solutions
                  </h4>
                  {selectedRoom.nonDemolitionFixes.map((fix, i) => (
                    <p key={i} className="text-xs sm:text-sm text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                      ✓ {fix}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: VASTU DOSHA DIAGNOSTIC & NON-DEMOLITION SOLUTIONS */}
      {activeSubTab === 'solutions' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={doshaQuery}
                  onChange={(e) => setDoshaQuery(e.target.value)}
                  placeholder="Search Vastu problems (e.g. North-East toilet, South-West entrance, kitchen, staircase, mirror)..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F0] dark:bg-[#141210] text-xs sm:text-sm text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#8C8378] focus:outline-2 focus:outline-[#B53708]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {DOSHA_CATEGORIES.map((cat) => {
                  const active = doshaCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setDoshaCategory(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#B53708] text-white border-[#B53708]'
                          : 'bg-[#FAF7F0] dark:bg-[#141210] border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D1C9BE] hover:border-[#B53708]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-[#6B6257] dark:text-[#A89E91] flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E8A55A] shrink-0" />
              <span>
                Every remedy below emphasizes practical elemental balancing, light, hygiene, and traditional prayer—no structural demolition required.
              </span>
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredDoshas.map((dosha) => (
              <article
                key={dosha.id}
                className="rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] p-5 space-y-3.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-serif font-semibold text-[#B53708] dark:text-[#E8A55A]">
                      {dosha.sanskritName} · {dosha.category}
                    </p>
                    <h3 className="mt-0.5 font-serif text-base sm:text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {dosha.title}
                    </h3>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-lg text-[10px] font-semibold uppercase tracking-wider shrink-0 ${
                      dosha.severity === 'High'
                        ? 'bg-[#FEF2F2] dark:bg-[#2B1614] text-[#B53708] dark:text-[#F09A73] border border-[#B53708]/30'
                        : dosha.severity === 'Moderate'
                          ? 'bg-[#FFFBEB] dark:bg-[#2A2112] text-[#B45309] dark:text-[#FBBF24] border border-[#D97706]/30'
                          : 'bg-[#F0FDF4] dark:bg-[#142018] text-[#15803D] dark:text-[#4ADE80] border border-[#15803D]/30'
                    }`}
                  >
                    {dosha.severity} Priority
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                  {dosha.whatHappens}
                </p>

                <div className="space-y-1.5">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[#15803D] dark:text-[#4ADE80]">
                    Non-Demolition Solutions
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#1C1917] dark:text-[#E7E0D5]">
                    {dosha.nonDemolitionSolutions.map((step, i) => (
                      <li key={i} className="leading-relaxed">✓ {step}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-1.5 text-xs">
                  <p className="text-[#9A2E07] dark:text-[#F0B46B]">
                    <strong className="font-semibold">Vedic Practice:</strong> {dosha.vedicRemedy}
                  </p>
                  <p className="text-[#6B6257] dark:text-[#A89E91]">
                    <strong className="font-semibold">Avoid:</strong> {dosha.avoidList}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {filteredDoshas.length === 0 && (
            <div className="p-8 rounded-2xl border border-dashed border-[#DFC9A4] dark:border-[#3A2E22] text-center text-sm text-[#78716C] dark:text-[#A8A095]">
              No Vastu solutions match your search. Try searching “toilet”, “kitchen”, “entrance”, or switch to All categories.
            </div>
          )}
        </div>
      )}
    </section>
  );
}
