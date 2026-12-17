export function WaveMesh({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 140" className={className} aria-hidden="true">
      {Array.from({ length: 14 }, (_, index) => {
        const y = 16 + index * 8;
        return (
          <path
            key={index}
            d={`M0 ${y} C 70 ${y - 16}, 120 ${y + 18}, 180 ${y} S 290 ${y - 14}, 360 ${y + 6}`}
            fill="none"
            stroke="#D4A537"
            strokeOpacity={0.16 + (index % 4) * 0.08}
            strokeWidth="1"
          />
        );
      })}
    </svg>
  );
}

export function Ribbon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 220" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ravik-ribbon" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#6e5418" />
          <stop offset="34%" stopColor="#d4a537" />
          <stop offset="58%" stopColor="#fff1c9" />
          <stop offset="100%" stopColor="#a07d2c" />
        </linearGradient>
      </defs>
      <path
        fill="url(#ravik-ribbon)"
        d="M8 168C48 168 62 78 118 70C174 62 196 132 250 124C292 118 308 64 312 40V78C300 112 286 150 246 156C198 164 176 96 124 104C78 112 58 188 8 190Z"
      />
    </svg>
  );
}

export function GlassCube({ className = "" }: { className?: string }) {
  return (
    <div className={`cube-scene ${className}`} aria-hidden="true">
      <div className="cube">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

export function PerspectiveGrid() {
  return (
    <div className="pgrid" aria-hidden="true">
      <span />
    </div>
  );
}

export function Hud({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <span className="hud-c tl" />
      <span className="hud-c tr" />
      <span className="hud-c bl" />
      <span className="hud-c br" />
      {children}
    </div>
  );
}

const SERIES: Array<[number, number, number, number]> = [
  [42, 48, 38, 52],
  [48, 44, 40, 51],
  [44, 53, 42, 56],
  [53, 49, 46, 58],
  [49, 57, 47, 60],
  [57, 51, 48, 61],
  [51, 46, 43, 54],
  [46, 55, 44, 58],
  [55, 52, 49, 60],
  [52, 60, 50, 63],
  [60, 54, 51, 64],
  [54, 58, 50, 62],
  [58, 50, 47, 61],
  [50, 56, 48, 59],
  [56, 61, 53, 66],
  [61, 57, 54, 65],
];

export function Candles() {
  const max = Math.max(...SERIES.map((item) => item[3]));
  const min = Math.min(...SERIES.map((item) => item[2]));
  const y = (value: number) => 16 + ((max - value) / (max - min)) * 168;
  const width = 10;
  const gap = 8;

  return (
    <svg viewBox="0 0 320 200" className="h-auto w-full" aria-hidden="true">
      <line x1="248" y1="8" x2="248" y2="192" stroke="#C5CCD5" strokeOpacity="0.35" strokeDasharray="3 4" />
      {SERIES.map(([open, close, low, high], index) => {
        const x = 12 + index * (width + gap);
        const up = close >= open;
        const top = y(Math.max(open, close));
        const height = Math.max(3, Math.abs(y(open) - y(close)));
        return (
          <g key={index}>
            <line
              x1={x + width / 2}
              x2={x + width / 2}
              y1={y(high)}
              y2={y(low)}
              stroke={up ? "#D4A537" : "#C5CCD5"}
              strokeWidth="1"
            />
            <rect
              x={x}
              y={top}
              width={width}
              height={height}
              rx="1"
              fill={up ? "#D4A537" : "#20232A"}
              stroke={up ? "#FFC247" : "#C5CCD5"}
            />
          </g>
        );
      })}
    </svg>
  );
}
