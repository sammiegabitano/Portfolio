import { useState } from 'react';
import { ImageOff, MapPin, SunMedium, CheckSquare } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 p-6 text-center text-slate-600">
        <ImageOff className="mb-3 h-7 w-7 text-slate-400" aria-hidden="true" />
        <p className="text-sm font-semibold text-slate-800">{fallbackTitle}</p>
        {fallbackSubtitle && (
          <p className="mt-1 text-xs text-slate-500">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function LpmasVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-slate-900 p-6 text-white">
      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.3) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between border-b border-slate-700/80 pb-3">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
          <SunMedium className="h-4 w-4 text-amber-400" aria-hidden="true" />
          <span>Photoperiod Lux Monitor</span>
        </div>
        <span className="font-mono text-xs text-slate-400 tabular-nums">
          Sankanan Greenhouse Zone
        </span>
      </div>

      {/* Clean SVG telemetry waveform representing light threshold monitoring */}
      <div className="relative z-10 my-4 flex-1 flex items-center justify-center">
        <svg
          viewBox="0 0 420 150"
          className="h-full max-h-40 w-full"
          role="img"
          aria-label="Light pollution lux threshold chart for greenhouse floriculture"
        >
          {/* Threshold dashed line */}
          <line
            x1="20"
            y1="52"
            x2="400"
            y2="52"
            stroke="#F59E0B"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <text
            x="398"
            y="44"
            textAnchor="end"
            fill="#FBBF24"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            Alert Threshold (5.0 lx)
          </text>

          {/* Baseline axis */}
          <line
            x1="20"
            y1="125"
            x2="400"
            y2="125"
            stroke="#334155"
            strokeWidth="1"
          />

          {/* Lux gradient fill */}
          <defs>
            <linearGradient id="luxFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          <path
            d="M20 116 L75 112 L130 115 L178 96 L218 36 L252 42 L292 106 L345 114 L400 118 L400 125 L20 125 Z"
            fill="url(#luxFill)"
          />
          <path
            d="M20 116 L75 112 L130 115 L178 96 L218 36 L252 42 L292 106 L345 114 L400 118"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Alert peak node */}
          <circle cx="218" cy="36" r="5" fill="#F59E0B" />
          <circle
            cx="218"
            cy="36"
            r="9"
            fill="none"
            stroke="#F59E0B"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-slate-700/80 pt-3 text-xs">
        <div>
          <p className="text-slate-400">Sensor Node</p>
          <p className="mt-0.5 font-mono font-medium text-white tabular-nums">
            BH1750 Lux
          </p>
        </div>
        <div>
          <p className="text-slate-400">Target Crop</p>
          <p className="mt-0.5 font-medium text-white">Floriculture</p>
        </div>
        <div>
          <p className="text-slate-400">Alert Channel</p>
          <p className="mt-0.5 font-medium text-amber-300">Threshold Alert</p>
        </div>
      </div>
    </div>
  );
}

export function TodoVisual() {
  const sampleTasks = [
    { label: 'Finalize LPMAS milestone review', done: true },
    { label: 'Verify Syre Highway market pins', done: true },
    { label: 'Prepare 4th-year BSIT presentation', done: false },
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between bg-white p-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
          <CheckSquare className="h-4 w-4 text-slate-900" aria-hidden="true" />
          <span>Task Board Preview</span>
        </div>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          2 / 3 Done
        </span>
      </div>

      <div className="my-4 space-y-2.5">
        {sampleTasks.map((task) => (
          <div
            key={task.label}
            className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3.5 py-2.5"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                  task.done
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-300 bg-white'
                }`}
                aria-hidden="true"
              >
                {task.done ? '✓' : ''}
              </span>
              <span
                className={`truncate text-xs font-medium ${
                  task.done ? 'text-slate-400 line-through' : 'text-slate-800'
                }`}
              >
                {task.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-xs text-slate-500">
        <span>Interactive Browser App</span>
        <span className="font-medium text-slate-900">Click to launch demo →</span>
      </div>
    </div>
  );
}

export function ShafVisual({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f2f1ed]">
      <SafeImage
        src={src}
        alt={alt}
        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
        fallbackTitle="SHA-FD GeoMapping"
        fallbackSubtitle="Local Farmers Market & Fruit Stand"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent px-4 py-3 text-xs text-white">
        <span className="flex items-center gap-1.5 font-medium">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          Syre Highway Route
        </span>
      </div>
    </div>
  );
}
