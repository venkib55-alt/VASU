import { Globe } from 'lucide-react';
import {
  INDIAN_LANGUAGES,
  type LanguageCode,
  type LanguageRegionGroup,
} from '../i18n/translations';

const REGION_ORDER: LanguageRegionGroup[] = [
  'Classical & Global',
  'South Indian',
  'North, West & East Indian',
  'South & Southeast Asia',
  'East Asia',
  'Europe & Americas',
  'Middle East & Africa',
];

interface LanguageSelectorProps {
  value: LanguageCode;
  onChange: (lang: LanguageCode) => void;
  label: string;
  id?: string;
}

export function LanguageSelector({
  value,
  onChange,
  label,
  id = 'language-selector',
}: LanguageSelectorProps) {
  return (
    <div
      data-no-translate="true"
      className="inline-flex items-center gap-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] px-3 py-1.5"
    >
      <Globe
        aria-hidden="true"
        className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B] shrink-0"
      />
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as LanguageCode)}
        className="bg-transparent text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none cursor-pointer pr-1"
      >
        {REGION_ORDER.map((region) => {
          const langs = INDIAN_LANGUAGES.filter((l) => l.region === region);
          if (langs.length === 0) return null;
          return (
            <optgroup key={region} label={region}>
              {langs.map((lang) => (
                <option
                  key={lang.code}
                  value={lang.code}
                  className="bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6]"
                >
                  {lang.code === 'en'
                    ? 'English'
                    : `${lang.nativeName} (${lang.name})`}
                </option>
              ))}
            </optgroup>
          );
        })}
      </select>
    </div>
  );
}
