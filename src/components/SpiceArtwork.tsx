interface SpiceArtworkProps {
  slug: string;
  title: string;
}

export function SpiceArtwork({ slug, title }: SpiceArtworkProps) {
  const config: Record<
    string,
    { latin: string; code: string; bg: string; accent: string; secondary: string; detail: 'pepper' | 'cardamom' | 'cloves' }
  > = {
    'black-pepper': {
      latin: 'Piper nigrum',
      code: 'IMP · 01',
      bg: '#102B46',
      accent: '#C7A45D',
      secondary: '#1D4468',
      detail: 'pepper',
    },
    'green-cardamom': {
      latin: 'Elettaria cardamomum',
      code: 'IMP · 02',
      bg: '#173D5B',
      accent: '#C7A45D',
      secondary: '#245275',
      detail: 'cardamom',
    },
    cloves: {
      latin: 'Syzygium aromaticum',
      code: 'IMP · 03',
      bg: '#1E2D3B',
      accent: '#C7A45D',
      secondary: '#2E4052',
      detail: 'cloves',
    },
  };

  const c = config[slug] || config['black-pepper'];

  return (
    <div
      className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden p-6 text-white"
      style={{ backgroundColor: c.bg }}
      role="img"
      aria-label={`${title} — ${c.latin} botanical commodity visual`}
    >
      <div className="relative z-10 flex items-center justify-between text-[11.5px] font-medium tracking-wider text-white/65">
        <span className="font-[IBM_Plex_Mono]">{c.code}</span>
        <span>Whole Spice</span>
      </div>

      {/* Minimalist Botanical SVG Illustration */}
      <svg
        viewBox="0 0 260 150"
        fill="none"
        className="mx-auto h-32 w-56 opacity-90"
        aria-hidden="true"
      >
        <circle cx="130" cy="75" r="58" stroke={c.accent} strokeOpacity="0.22" strokeWidth="1" />
        <circle cx="130" cy="75" r="42" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="0.8" />

        {c.detail === 'pepper' && (
          <g>
            {[
              [106, 62, 13],
              [134, 54, 15],
              [158, 72, 12],
              [122, 88, 14],
              [148, 94, 10],
              [98, 86, 9],
            ].map(([cx, cy, r], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r={r} fill={c.secondary} stroke={c.accent} strokeWidth="1.2" />
                <circle cx={cx - r * 0.25} cy={cy - r * 0.25} r={r * 0.2} fill={c.accent} fillOpacity="0.45" />
              </g>
            ))}
          </g>
        )}

        {c.detail === 'cardamom' && (
          <g>
            <path d="M90 92 C98 54, 138 42, 166 56 C158 94, 118 106, 90 92 Z" fill={c.secondary} stroke={c.accent} strokeWidth="1.3" />
            <path d="M94 90 C114 76, 138 66, 162 58" stroke={c.accent} strokeOpacity="0.7" strokeWidth="1" />
            <path d="M104 94 C122 82, 142 74, 158 68" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="0.8" />
            <path d="M128 108 C136 86, 162 82, 180 94 C172 114, 146 118, 128 108 Z" fill={c.bg} stroke={c.accent} strokeWidth="1.1" />
          </g>
        )}

        {c.detail === 'cloves' && (
          <g>
            <g transform="rotate(-28 120 75)">
              <rect x="115" y="66" width="8" height="46" rx="4" fill={c.secondary} stroke={c.accent} strokeWidth="1.2" />
              <circle cx="119" cy="60" r="8" fill={c.secondary} stroke={c.accent} strokeWidth="1.2" />
              <path d="M109 66 L115 62 M129 66 L123 62" stroke={c.accent} strokeWidth="1.2" strokeLinecap="round" />
            </g>
            <g transform="rotate(24 148 80)">
              <rect x="144" y="70" width="7" height="42" rx="3.5" fill={c.bg} stroke={c.accent} strokeWidth="1.2" />
              <circle cx="147.5" cy="64" r="7" fill={c.bg} stroke={c.accent} strokeWidth="1.2" />
              <path d="M138.5 70 L144 66 M156.5 70 L151 66" stroke={c.accent} strokeWidth="1.2" strokeLinecap="round" />
            </g>
          </g>
        )}
      </svg>

      <div className="relative z-10 border-t border-white/15 pt-3">
        <p className="text-[12.5px] italic text-white/75">{c.latin}</p>
      </div>
    </div>
  );
}

export function CeoPortraitPlaceholder() {
  return (
    <div className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden border border-[#E3E7EC] bg-[#F5F7F9] p-8">
      {/* Subtle architectural hairline frame */}
      <div className="pointer-events-none absolute inset-4 border border-[#102B46]/10" aria-hidden="true" />

      <div className="relative z-10 text-[12px] font-medium text-[#5A6572]">
        Chief Executive Officer
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#C7A45D] bg-[#102B46] font-[Poppins] text-[34px] font-semibold tracking-tight text-white">
          TN
        </div>
        <p className="mt-5 font-[Poppins] text-[18px] font-semibold text-[#102B46]">
          Touqeer Nazir
        </p>
        <p className="mt-1 text-[13px] text-[#5A6572]">
          Rahim Yar Khan, Punjab, Pakistan
        </p>
      </div>

      <div className="relative z-10 border-t border-[#E3E7EC] pt-3 text-center text-[12px] text-[#5A6572]">
        Portrait placeholder — replaceable with official CEO photograph
      </div>
    </div>
  );
}

export function AgriculturalRootsVisual() {
  return (
    <div
      className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[#102B46] p-8 text-white"
      role="img"
      aria-label="Punjab agricultural heritage illustration representing farming plains and sourcing networks"
    >
      <div className="relative z-10 flex items-center justify-between text-[12px] text-white/70">
        <span>Punjab &amp; Sindh Plains</span>
        <span className="font-[IBM_Plex_Mono]">30.0°N · 70.3°E</span>
      </div>

      <svg viewBox="0 0 600 220" className="w-full opacity-90" fill="none" aria-hidden="true">
        {/* Horizon contour lines evoking irrigated Punjab farmland */}
        <path d="M0 130 Q150 96 300 122 T600 108" stroke="#C7A45D" strokeOpacity="0.6" strokeWidth="1.2" />
        <path d="M0 150 Q150 118 300 144 T600 130" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1" />
        <path d="M0 172 Q150 142 300 166 T600 154" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1" />
        <path d="M0 194 Q150 168 300 190 T600 178" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1" />
        {/* Stylized wheat/rice sheaf strokes */}
        <g stroke="#C7A45D" strokeWidth="1.3" strokeLinecap="round">
          <path d="M300 175 L300 66" />
          <path d="M300 118 C286 112, 278 100, 282 88" />
          <path d="M300 118 C314 112, 322 100, 318 88" />
          <path d="M300 96 C288 90, 282 78, 286 68" />
          <path d="M300 96 C312 90, 318 78, 314 68" />
          <path d="M300 76 C294 68, 294 58, 300 50 C306 58, 306 68, 300 76" />
        </g>
        <circle cx="300" cy="108" r="76" stroke="#C7A45D" strokeOpacity="0.18" strokeWidth="1" />
      </svg>

      <div className="relative z-10 border-t border-white/15 pt-4 text-[13px] text-white/80">
        Ancestral farming connections supporting sourcing across Basmati rice belts and agricultural districts of Punjab.
      </div>
    </div>
  );
}
