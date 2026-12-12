interface NamasteIconProps {
  className?: string;
  filled?: boolean;
}

/**
 * Crisp traditional Indian Namaste (Anjali Mudra) folded-hands icon.
 * Designed for buttons (such as the Like / Namasthe button) and devotional UI affordances.
 */
export function NamasteIcon({ className = 'w-4 h-4', filled = false }: NamasteIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle sacred radiance rays above fingertips */}
      <path
        d="M12 1.75V3.6M7.6 3.3L8.8 4.65M16.4 3.3L15.2 4.65"
        stroke="currentColor"
        strokeWidth={filled ? 1.85 : 1.5}
        strokeLinecap="round"
        opacity={filled ? 1 : 0.72}
      />

      {/* Left folded palm (Anjali Mudra) */}
      <path
        d="M11.65 5.4C11.1 5.4 10.62 5.82 10.42 6.42L7.55 13.85C7.18 14.82 6.72 15.5 5.75 16.35L4.35 17.6C3.92 17.98 3.9 18.64 4.3 19.04L5.92 20.66C6.32 21.06 6.96 21.08 7.38 20.7L10.32 18.02C10.95 17.44 11.4 16.66 11.55 15.82L11.65 5.4Z"
        fill={filled ? 'currentColor' : 'none'}
        fillOpacity={filled ? 0.92 : 0}
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />

      {/* Right folded palm (Anjali Mudra) */}
      <path
        d="M12.35 5.4C12.9 5.4 13.38 5.82 13.58 6.42L16.45 13.85C16.82 14.82 17.28 15.5 18.25 16.35L19.65 17.6C20.08 17.98 20.1 18.64 19.7 19.04L18.08 20.66C17.68 21.06 17.04 21.08 16.62 20.7L13.68 18.02C13.05 17.44 12.6 16.66 12.45 15.82L12.35 5.4Z"
        fill={filled ? 'currentColor' : 'none'}
        fillOpacity={filled ? 0.92 : 0}
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />

      {/* Center line of joined palms */}
      <path
        d="M12 5.6V16.6"
        stroke={filled ? 'currentColor' : 'currentColor'}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity={filled ? 0.45 : 0.85}
      />

      {/* Traditional wrist cuffs / sacred kalava thread detail */}
      <path
        d="M5.45 16.65L8.25 19.45M18.55 16.65L15.75 19.45"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity={filled ? 0.65 : 0.8}
      />
    </svg>
  );
}

/**
 * Traditional Indian Namaste (Anjali Mudra) devotional welcome emblem for the Home Page.
 */
export function TraditionalNamasteGreeting() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
      {/* Sacred Lotus & Folded Namaste Hands Medallion */}
      <div
        className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl border border-[#DFC9A4] dark:border-[#4A3A28] bg-gradient-to-br from-[#FFFBF2] via-[#FAF0DC] to-[#F4E1BF] dark:from-[#2A2016] dark:via-[#221A12] dark:to-[#1B140E] flex items-center justify-center shrink-0 shadow-xs"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-14 h-14 sm:w-16 sm:h-16"
        >
          {/* Outer delicate lotus halo ring */}
          <circle
            cx="40"
            cy="40"
            r="34"
            stroke="#C69338"
            strokeOpacity="0.45"
            strokeWidth="1.1"
            strokeDasharray="2.5 3.5"
          />

          {/* Soft golden sun-halo behind hands */}
          <circle cx="40" cy="36" r="19" fill="#E8B85B" fillOpacity="0.18" />

          {/* Sacred radiant rays above fingertips */}
          <path
            d="M40 9V14.5M28 12.5L31 17M52 12.5L49 17M20.5 21L25 23.5M59.5 21L55 23.5"
            stroke="#C69338"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Sacred Kumkum Tilak Bindu at top */}
          <circle cx="40" cy="18.5" r="2.1" fill="#B53708" />

          {/* Left palm (traditional warm saffron-sandalwood shading) */}
          <path
            d="M39.1 22.8C37.4 22.8 35.9 24.1 35.2 25.9L27.4 45.4C26.4 47.9 25.1 49.8 22.4 52.1L17.4 56.2C16.2 57.2 16.1 59.0 17.2 60.1L22.2 65.1C23.3 66.2 25.1 66.3 26.3 65.2L34.7 57.6C36.8 55.7 38.2 53.2 38.7 50.4L39.1 22.8Z"
            fill="#F6D5A7"
            stroke="#9A2E06"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Right palm */}
          <path
            d="M40.9 22.8C42.6 22.8 44.1 24.1 44.8 25.9L52.6 45.4C53.6 47.9 54.9 49.8 57.6 52.1L62.6 56.2C63.8 57.2 63.9 59.0 62.8 60.1L57.8 65.1C56.7 66.2 54.9 66.3 53.7 65.2L45.3 57.6C43.2 55.7 41.8 53.2 41.3 50.4L40.9 22.8Z"
            fill="#EFC790"
            stroke="#9A2E06"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Sacred red-gold wrist kalava / bangles */}
          <path
            d="M21.8 52.8L29.6 60.6M58.2 52.8L50.4 60.6"
            stroke="#B53708"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M23.7 50.9L31.5 58.7M56.3 50.9L48.5 58.7"
            stroke="#D97706"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Lotus petals beneath the folded hands */}
          <path
            d="M40 60.5C37.5 64.5 34.5 67.5 40 70.5C45.5 67.5 42.5 64.5 40 60.5Z"
            fill="#B53708"
            fillOpacity="0.88"
          />
          <path
            d="M36.8 63.8C33.4 64.4 30.8 66.5 32.4 69.2C34.9 69.3 37.2 67.4 38.2 65.3"
            fill="#D97706"
            fillOpacity="0.72"
          />
          <path
            d="M43.2 63.8C46.6 64.4 49.2 66.5 47.6 69.2C45.1 69.3 42.8 67.4 41.8 65.3"
            fill="#D97706"
            fillOpacity="0.72"
          />
        </svg>
      </div>

      {/* Traditional Multilingual Namaste Salutation */}
      <div className="space-y-1 min-w-0">
        <p className="font-serif text-base sm:text-lg font-semibold text-[#B53708] dark:text-[#E89B5B] leading-snug">
          ॐ नमस्ते · నమస్తే · வணக்கம் · ನಮಸ್ತೆ · നമസ്തേ
        </p>
        <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
          <span className="font-serif italic text-[#8C5A2B] dark:text-[#D4B072]">
            अतिथि देवो भव · नमो नमः
          </span>{' '}
          — Traditional Namasthe with folded hands; I bow to the Divine Light within you.
        </p>
      </div>
    </div>
  );
}
