// Postal del viaje: cerros, muralla, pagoda y el skyline. Decoración, sin texto.
export function escenaChina() {
  return `<svg class="escena" viewBox="0 0 320 420" role="img" aria-label="Mapa ilustrado de China, con cerros, la muralla y el río">
    <defs>
      <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#F8E7C4"/>
        <stop offset="1" stop-color="#B9D7F2"/>
      </linearGradient>
    </defs>
    <rect width="320" height="420" fill="url(#cielo)"/>
    <circle cx="250" cy="54" r="22" fill="#E6B325"/>
    <ellipse cx="70" cy="48" rx="26" ry="12" fill="#fff"/>
    <ellipse cx="92" cy="46" rx="16" ry="10" fill="#fff"/>
    <ellipse cx="180" cy="70" rx="22" ry="10" fill="#fff" opacity=".9"/>
    <path fill="#9BB8D4" d="M0 168 40 120l36 40 28-52 48 70 30-36 40 48 34-28 64 46v40H0Z"/>
    <path fill="#C4A574" d="M18 150h10v-8h8v8h10v-8h8v8h12v-8h8v8h10v-8h8v8h8v18H18Z"/>
    <rect x="78" y="132" width="18" height="16" fill="#A68455"/>
    <path fill="#7FA86A" d="M0 230 50 170l40 48 36-40 54 62 28-24 46 40 66-30v70H0Z"/>
    <path fill="#A8C98E" d="M0 280c40-40 70-10 110-36 36 20 60-10 100-8 30 16 50 8 110-20v90H0Z"/>
    <path fill="#D7263D" d="M64 176h28l-4 12H68Z"/>
    <path fill="#D7263D" d="M54 192h48l-6 14H60Z"/>
    <path fill="#D7263D" d="M44 212h68l-8 16H52Z"/>
    <rect x="70" y="228" width="16" height="20" fill="#F6C98B"/>
    <path fill="none" stroke="#7EC8E3" stroke-width="14" stroke-linecap="round" d="M-10 330c40-28 70 20 120 4 46-16 70 24 130 6 28-8 50 6 90-8"/>
    <path fill="#7EC8E3" d="M0 360c50 20 80-10 140 0s90 16 180-8v68H0Z" opacity=".85"/>
    <path fill="#C46A3A" d="M200 300h14l-2 22h-10Z"/>
    <circle cx="207" cy="296" r="5" fill="#E0B090"/>
    <path fill="#C46A3A" d="M222 304h12l-2 18h-8Z"/>
    <circle cx="228" cy="300" r="4" fill="#E0B090"/>
    <rect x="236" y="250" width="16" height="70" fill="#5C6B73"/>
    <rect x="254" y="220" width="18" height="100" fill="#3E4C54"/>
    <circle cx="263" cy="214" r="8" fill="#D7263D"/>
    <rect x="276" y="236" width="22" height="84" fill="#6A7A82"/>
    <path fill="#E6B325" d="M258 250h4v6h-4Zm8 16h4v6h-4Zm8 20h4v6h-4Z"/>
    <path fill="#8A5A20" d="M120 348h28l-4 8H124Z"/>
    <path fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 7" stroke-linecap="round" d="M40 250c30 20 20 40 50 48 28 8 30-20 60-8 26 10 40 36 70 30"/>
  </svg>`;
}
