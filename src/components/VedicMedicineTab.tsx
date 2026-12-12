import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Flower2,
  Leaf,
  Loader2,
  Search,
  ShieldAlert,
  Sparkles,
  Square,
  Volume2,
  Wind,
  X,
} from 'lucide-react';
import {
  MEDICINE_SYSTEMS,
  VEDIC_MEDICINE_REMEDIES,
  type DoshaType,
  type MedicineSystemId,
  type VedicRemedy,
} from '../data/vedicMedicineData';
import type { LanguageCode } from '../i18n/translations';
import { getWellnessAndReaderCopy } from '../i18n/wellnessAndReaderTranslations';
import { useDynamicTranslations } from '../utils/batchTranslate';
import {
  sacredSpeechReader,
  type SpeechReaderSnapshot,
} from '../utils/sacredSpeechReader';

interface VedicMedicineTabProps {
  language: LanguageCode;
}

const DOSHA_FILTERS: Array<'All' | DoshaType> = [
  'All',
  'Vata',
  'Pitta',
  'Kapha',
  'Tridosha',
];

const HERB_SPOTLIGHT = [
  { id: 'herb-tulsi', name: 'Tulsi', sanskrit: 'तुलसी', role: 'Respiratory, immunity & sattvic clarity' },
  { id: 'herb-ashwagandha', name: 'Ashwagandha', sanskrit: 'अश्वगन्धा', role: 'Stress resilience, sleep & deep strength' },
  { id: 'herb-triphala', name: 'Triphala', sanskrit: 'त्रिफला', role: 'Gentle gut detox, eyes & Tridosha balance' },
  { id: 'herb-giloy', name: 'Giloy (Guduchi)', sanskrit: 'गुडूची', role: 'Fever recovery, liver & Ojas immunity' },
  { id: 'herb-haldi', name: 'Haldi (Turmeric)', sanskrit: 'हरिद्रा', role: 'Anti-inflammatory, blood & joint care' },
  { id: 'herb-amla', name: 'Amla (Amalaki)', sanskrit: 'आमलकी', role: 'Rasayana rejuvenation, hair, eyes & heart' },
];

export function VedicMedicineTab({ language }: VedicMedicineTabProps) {
  const copy = useMemo(() => getWellnessAndReaderCopy(language), [language]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSystem, setSelectedSystem] = useState<'all' | MedicineSystemId>('all');
  const [selectedDosha, setSelectedDosha] = useState<'All' | DoshaType>('All');
  const [expandedId, setExpandedId] = useState<string | null>(
    VEDIC_MEDICINE_REMEDIES[0]?.id || null
  );
  const [speechSnap, setSpeechSnap] = useState<SpeechReaderSnapshot>(() =>
    sacredSpeechReader.getSnapshot()
  );

  useEffect(() => {
    return sacredSpeechReader.subscribe((next) => setSpeechSnap(next));
  }, []);

  // Build translatable entries for all remedies + herb spotlight + system descriptions
  const translatableEntries = useMemo(() => {
    const remedyEntries = VEDIC_MEDICINE_REMEDIES.map((item) => ({
      id: item.id,
      fields: {
        disease: item.disease,
        summary: item.summary,
        keyHerbs: item.keyHerbs.join(' ||| '),
        homeRemedySteps: item.homeRemedySteps.join(' ||| '),
        timingAndAnupana: item.timingAndAnupana,
        classicalFormulations: item.classicalFormulations.join(' ||| '),
        pathyaDiet: item.pathyaDiet,
        apathyaAvoid: item.apathyaAvoid,
        pranayamaAndMantra: item.pranayamaAndMantra,
      },
    }));

    const herbEntries = HERB_SPOTLIGHT.map((h) => ({
      id: h.id,
      fields: {
        name: h.name,
        role: h.role,
      },
    }));

    const sysEntries = MEDICINE_SYSTEMS.map((sys) => ({
      id: `sys-${sys.id}`,
      fields: {
        label: sys.label,
        description: sys.description,
      },
    }));

    return [...herbEntries, ...sysEntries, ...remedyEntries];
  }, []);

  const priorityIds = useMemo(() => {
    const ids = HERB_SPOTLIGHT.map((h) => h.id);
    if (expandedId) ids.unshift(expandedId);
    return ids;
  }, [expandedId]);

  const { translatedMap, isTranslating } = useDynamicTranslations(
    'vedic-medicine-v1',
    language,
    translatableEntries,
    priorityIds
  );

  const getLocalizedRemedy = (item: VedicRemedy) => {
    const tr = language !== 'en' ? translatedMap[item.id] : undefined;
    const splitList = (val: string | undefined, fallback: string[]) => {
      if (!val || !val.trim()) return fallback;
      const parts = val
        .split('|||')
        .map((s) => s.trim())
        .filter(Boolean);
      return parts.length > 0 ? parts : fallback;
    };
    return {
      disease: tr?.disease || item.disease,
      summary: tr?.summary || item.summary,
      keyHerbs: splitList(tr?.keyHerbs, item.keyHerbs),
      homeRemedySteps: splitList(tr?.homeRemedySteps, item.homeRemedySteps),
      timingAndAnupana: tr?.timingAndAnupana || item.timingAndAnupana,
      classicalFormulations: splitList(
        tr?.classicalFormulations,
        item.classicalFormulations
      ),
      pathyaDiet: tr?.pathyaDiet || item.pathyaDiet,
      apathyaAvoid: tr?.apathyaAvoid || item.apathyaAvoid,
      pranayamaAndMantra: tr?.pranayamaAndMantra || item.pranayamaAndMantra,
    };
  };

  const filteredRemedies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VEDIC_MEDICINE_REMEDIES.filter((item) => {
      const matchSystem =
        selectedSystem === 'all' || item.system === selectedSystem;
      const matchDosha =
        selectedDosha === 'All' || item.dosha === selectedDosha;
      if (!q) return matchSystem && matchDosha;
      const tr = language !== 'en' ? translatedMap[item.id] : undefined;
      const matchQuery =
        item.disease.toLowerCase().includes(q) ||
        item.sanskritName.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.keyHerbs.some((h) => h.toLowerCase().includes(q)) ||
        item.classicalFormulations.some((f) => f.toLowerCase().includes(q)) ||
        (tr?.disease?.toLowerCase().includes(q) ?? false) ||
        (tr?.summary?.toLowerCase().includes(q) ?? false) ||
        (tr?.keyHerbs?.toLowerCase().includes(q) ?? false);
      return matchSystem && matchDosha && matchQuery;
    });
  }, [searchQuery, selectedSystem, selectedDosha, language, translatedMap]);

  const groupedRemedies = useMemo(() => {
    return MEDICINE_SYSTEMS.map((sys) => ({
      system: sys,
      items: filteredRemedies.filter((r) => r.system === sys.id),
    })).filter((g) => g.items.length > 0);
  }, [filteredRemedies]);

  const handleReadRemedy = (item: VedicRemedy) => {
    const sourceId = `vedic-remedy-${item.id}-${language}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    const loc = getLocalizedRemedy(item);
    const fullText = [
      `${loc.disease}. ${loc.summary}`,
      `${copy.medKeyHerbs}: ${loc.keyHerbs.join(', ')}.`,
      `${copy.medHomeRemediesTitle}: ${loc.homeRemedySteps.join(' ')}`,
      `${copy.medTimingAnupana}: ${loc.timingAndAnupana}.`,
      `${copy.medClassicalFormulations}: ${loc.classicalFormulations.join(', ')}.`,
      `${copy.medPathyaDiet}: ${loc.pathyaDiet}.`,
      `${copy.medApathyaAvoid}: ${loc.apathyaAvoid}.`,
      `${copy.medPranayamaPairing}: ${loc.pranayamaAndMantra}.`,
    ].join('\n\n');

    sacredSpeechReader.readText({
      sourceId,
      title: loc.disease,
      text: fullText,
      language,
    });
  };

  const handleReadOverview = () => {
    const sourceId = `vedic-overview-${language}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    const topItems = filteredRemedies
      .slice(0, 8)
      .map((item) => {
        const loc = getLocalizedRemedy(item);
        return `${loc.disease}: ${loc.summary}`;
      })
      .join('\n');

    sacredSpeechReader.readText({
      sourceId,
      title: copy.medTitle,
      text: `${copy.medTitle}.\n${copy.medSubtitle}\n\n${topItems}`,
      language,
    });
  };

  const renderRemedyCard = (item: VedicRemedy) => {
    const isExpanded = expandedId === item.id;
    const loc = getLocalizedRemedy(item);
    const sourceId = `vedic-remedy-${item.id}-${language}`;
    const isReadingThis =
      speechSnap.isActive && speechSnap.sourceId === sourceId;

    return (
      <article
        key={item.id}
        className={`rounded-2xl border bg-white dark:bg-[#1B1815] overflow-hidden transition-colors ${
          isReadingThis
            ? 'border-[#B53708] dark:border-[#E06A3B] ring-1 ring-[#B53708]/25'
            : 'border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]/60'
        }`}
      >
        <div className="px-5 py-4 sm:px-6 sm:py-5 flex items-start justify-between gap-3">
          <button
            type="button"
            onClick={() => setExpandedId(isExpanded ? null : item.id)}
            aria-expanded={isExpanded}
            className="min-w-0 flex-1 text-left space-y-1 cursor-pointer"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C] dark:text-[#A8A095]">
              <span className="font-medium text-[#B53708] dark:text-[#E06A3B]">
                {item.sanskritName}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {copy.medDoshaFocus}: {item.dosha}
              </span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
              {loc.disease}
            </h3>
            <p className="text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
              {loc.summary}
            </p>
            <p className="text-xs text-[#78716C] dark:text-[#A8A095] pt-1">
              <strong className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                {copy.medKeyHerbs}:
              </strong>{' '}
              {loc.keyHerbs.join(' · ')}
            </p>
          </button>

          <div className="flex items-center gap-1.5 shrink-0 mt-1">
            <button
              type="button"
              onClick={() => handleReadRemedy(item)}
              aria-label={isReadingThis ? copy.stopReading : copy.readAloud}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                isReadingThis
                  ? 'border-[#B53708] bg-[#B53708] text-white'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B]'
              }`}
            >
              {isReadingThis ? (
                <Square className="w-3 h-3 fill-current" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">
                {isReadingThis ? copy.stopReading : copy.readAloud}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setExpandedId(isExpanded ? null : item.id)}
              aria-label={isExpanded ? 'Collapse remedy' : 'Expand remedy'}
              className="p-2 rounded-lg text-[#78716C] dark:text-[#A8A095] hover:text-[#B53708] cursor-pointer"
            >
              {isExpanded ? (
                <ChevronUp className="w-5 h-5 text-[#B53708] dark:text-[#E06A3B]" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="px-5 pb-6 sm:px-6 pt-2 border-t border-[#E4DDD0]/70 dark:border-[#2C2722] space-y-5 bg-[#F9F6F0]/55 dark:bg-[#141210]/55">
            {/* Step-by-Step Traditional Home Remedies */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B] mb-2.5 flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5" />
                <span>{copy.medHomeRemediesTitle}</span>
              </h4>
              <ol className="space-y-2 text-sm text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed list-decimal list-inside">
                {loc.homeRemedySteps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
              <p className="mt-2.5 text-xs text-[#57534E] dark:text-[#BDB5AA]">
                <strong className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  {copy.medTimingAnupana}:
                </strong>{' '}
                {loc.timingAndAnupana}
              </p>
            </div>

            {/* Classical Ayurvedic Formulations */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-[#E4DDD0]/70 dark:border-[#2C2722]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] mb-1">
                  {copy.medClassicalFormulations}
                </p>
                <p className="text-xs sm:text-sm text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                  {loc.classicalFormulations.join(' · ')}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#166534] dark:text-[#4ADE80] mb-1">
                  {copy.medPathyaDiet}
                </p>
                <p className="text-xs sm:text-sm text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                  {loc.pathyaDiet}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A2E06] dark:text-[#FCA5A5] mb-1">
                  {copy.medApathyaAvoid}
                </p>
                <p className="text-xs sm:text-sm text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                  {loc.apathyaAvoid}
                </p>
              </div>
            </div>

            {/* Pranayama & Mudra Pairing */}
            <div className="flex items-start gap-2.5 pt-3 border-t border-[#E4DDD0]/70 dark:border-[#2C2722] text-xs sm:text-sm text-[#44403C] dark:text-[#D6CFC5]">
              <Wind className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0 mt-0.5" />
              <p>
                <strong className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  {copy.medPranayamaPairing}:
                </strong>{' '}
                {loc.pranayamaAndMantra}
              </p>
            </div>
          </div>
        )}
      </article>
    );
  };

  const overviewReading =
    speechSnap.isActive && speechSnap.sourceId === `vedic-overview-${language}`;

  return (
    <section
      aria-label={copy.medTitle}
      className="max-w-[1200px] mx-auto px-6 py-10 space-y-8"
    >
      {/* Editorial Section Header */}
      <div className="border-b border-[#E4DDD0] dark:border-[#2C2722] pb-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B53708] dark:text-[#E06A3B] flex items-center gap-2">
            <Flower2 className="w-4 h-4" />
            <span>{copy.medKicker}</span>
          </p>
          {language !== 'en' && isTranslating && (
            <span className="inline-flex items-center gap-1.5 text-xs text-[#B53708] dark:text-[#E06A3B]">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>{copy.medTranslatingNote}</span>
            </span>
          )}
        </div>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F4EFE6]">
              {copy.medTitle}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
              {copy.medSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleReadOverview}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                overviewReading
                  ? 'border-[#B53708] bg-[#B53708] text-white'
                  : 'border-[#B53708]/50 bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B]/50 dark:bg-[#E06A3B]/15 dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white'
              }`}
            >
              {overviewReading ? (
                <Square className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>{overviewReading ? copy.stopReading : copy.readPageAloud}</span>
            </button>
            <p className="text-xs text-[#78716C] dark:text-[#A8A095] whitespace-nowrap tabular-nums">
              {filteredRemedies.length} / {VEDIC_MEDICINE_REMEDIES.length}{' '}
              {copy.medConditionsShown}
            </p>
          </div>
        </div>
      </div>

      {/* Six Pillars of Vedic Kitchen Pharmacy */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {HERB_SPOTLIGHT.map((herb) => {
          const tr = language !== 'en' ? translatedMap[herb.id] : undefined;
          const displayName = tr?.name || herb.name;
          const displayRole = tr?.role || herb.role;
          return (
            <button
              key={herb.id}
              type="button"
              onClick={() => setSearchQuery(herb.name.split(' ')[0])}
              className="text-left p-3.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] hover:border-[#B53708] transition-colors cursor-pointer"
            >
              <p className="text-xs font-semibold text-[#B53708] dark:text-[#E06A3B]">
                {herb.sanskrit}
              </p>
              <p className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6] mt-0.5">
                {displayName}
              </p>
              <p className="text-[11px] text-[#78716C] dark:text-[#A8A095] mt-1 leading-snug">
                {displayRole}
              </p>
            </button>
          );
        })}
      </div>

      {/* Search + Body System & Dosha Filter Controls */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={copy.medSearchPlaceholder}
              className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#78716C] focus:outline-none focus:border-[#B53708]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear medicine search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Dosha Segmented Filter */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F2EDE3] dark:bg-[#141210] overflow-x-auto">
            {DOSHA_FILTERS.map((dosha) => (
              <button
                key={dosha}
                type="button"
                onClick={() => setSelectedDosha(dosha)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  selectedDosha === dosha
                    ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-xs'
                    : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                }`}
              >
                {dosha === 'All' ? copy.medAllDoshas : dosha}
              </button>
            ))}
          </div>
        </div>

        {/* Body System Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedSystem('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
              selectedSystem === 'all'
                ? 'border-[#B53708] bg-[#B53708] text-white'
                : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
            }`}
          >
            {copy.medAllSystems} ({VEDIC_MEDICINE_REMEDIES.length})
          </button>
          {MEDICINE_SYSTEMS.map((sys) => {
            const count = VEDIC_MEDICINE_REMEDIES.filter(
              (r) => r.system === sys.id
            ).length;
            const active = selectedSystem === sys.id;
            const sysTr = language !== 'en' ? translatedMap[`sys-${sys.id}`] : undefined;
            const sysLabel = copy.medSystems[sys.id] || sysTr?.label || sys.label;
            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => setSelectedSystem(sys.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#B53708] bg-[#B53708] text-white'
                    : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
                }`}
              >
                {sysLabel} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped Remedies Listing */}
      {groupedRemedies.length === 0 ? (
        <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-10 text-center space-y-3">
          <Sparkles className="w-6 h-6 text-[#B53708] mx-auto" />
          <p className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
            {copy.medNoMatches}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedSystem('all');
              setSelectedDosha('All');
            }}
            className="px-4 py-2 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] cursor-pointer"
          >
            {copy.medResetButton}
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {groupedRemedies.map(({ system, items }) => {
            const sysTr =
              language !== 'en' ? translatedMap[`sys-${system.id}`] : undefined;
            const sysLabel =
              copy.medSystems[system.id] || sysTr?.label || system.label;
            const sysDesc = sysTr?.description || system.description;
            return (
              <div key={system.id} className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[#E4DDD0] dark:border-[#2C2722] pb-2.5">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {sysLabel}
                    </h2>
                    <p className="text-xs text-[#78716C] dark:text-[#A8A095] mt-0.5">
                      {system.sanskrit} · {sysDesc}
                    </p>
                  </div>
                  <span className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
                    {items.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3.5">
                  {items.map(renderRemedyCard)}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Traditional Educational Wellness Disclaimer */}
      <aside className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F2EDE3]/80 dark:bg-[#1B1815] p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#B53708] dark:text-[#E06A3B] shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
          <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
            {copy.medDisclaimerTitle}
          </p>
          <p className="mt-1">{copy.medDisclaimerBody}</p>
        </div>
      </aside>
    </section>
  );
}
