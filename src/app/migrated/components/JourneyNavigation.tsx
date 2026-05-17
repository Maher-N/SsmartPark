import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { X, Camera, Volume2, Crosshair, List, ArrowUp } from 'lucide-react';
import type { Destination } from '../data/destinations';

interface JourneyNavigationProps {
  destination: Destination;
  progress: number;
  remainingDistance: number;
  onActivateCamera: () => void;
  onBack: () => void;
}

export function JourneyNavigation({
  destination,
  progress,
  remainingDistance,
  onActivateCamera,
  onBack,
}: JourneyNavigationProps) {

  /* ── helpers ─────────────────────────────────────── */
  const eta = Math.max(1, Math.ceil((destination.walkingTime * (100 - progress)) / 100));

  const distKm = (): string => {
    const d = remainingDistance;
    return d >= 1000 ? `${(d / 1000).toFixed(1)} km` : `${Math.round(d)} m`;
  };

  const distM = (): string => `${Math.round(remainingDistance)}m`;

  const directionLabel = (): string => {
    if (progress < 40) return 'Continue straight ahead';
    if (progress < 65) return 'Turn right at the fountain';
    if (progress < 85) return 'Follow the garden path';
    return 'Destination ahead';
  };

  const streetLabel = (): string => {
    if (progress < 40) return 'on Main Street';
    if (progress < 65) return 'near the fountain';
    if (progress < 85) return 'on Garden Path';
    return 'approaching destination';
  };

  /* Progress dot moves along route (from point A to point B, simplified) */
  const pct = Math.min(progress, 100) / 100; // 0 → 1

  /* Route polyline definition (in SVG viewBox 0 0 390 560)
     Points (from past → current pos → two turns → destination):
       P0 (past / bottom-right start): 295, 462
       P1 (current position):           192, 468
       P2 (first turn, upper-left):      80, 378
       P3 (destination pin):            229, 208
  */
  const ROUTE_PTS = [
    { x: 295, y: 462 },
    { x: 192, y: 468 },
    { x:  80, y: 378 },
    { x: 229, y: 208 },
  ] as const;

  const routeStr = ROUTE_PTS.map(p => `${p.x},${p.y}`).join(' ');

  /* Current position travels from P1 toward P3 as progress increases */
  const cx = ROUTE_PTS[1].x + (ROUTE_PTS[3].x - ROUTE_PTS[1].x) * pct * 0.6;
  const cy = ROUTE_PTS[1].y + (ROUTE_PTS[3].y - ROUTE_PTS[1].y) * pct * 0.6;

  /* ── render ──────────────────────────────────────── */
  return (
    <div className="size-full relative overflow-hidden" style={{ background: '#0b1425' }}>

      {/* ═══════════════════════════════════════════════
          AERIAL MAP — fills entire screen
      ═══════════════════════════════════════════════ */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1770198914127-4baddfef023a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt="Park navigation map"
          className="w-full h-full object-cover"
        />
      </div>

      {/* ═══════════════════════════════════════════════
          SVG ROUTE OVERLAY
      ═══════════════════════════════════════════════ */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 390 560"
        preserveAspectRatio="xMidYMid slice"
        style={{ pointerEvents: 'none' }}
      >
        <defs>
          {/* Soft glow for route line */}
          <filter id="glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Drop shadow for pin + dot */}
          <filter id="shadow" x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="rgba(0,0,0,0.5)" />
          </filter>
        </defs>

        {/* ── Route: bright green main line ─────────── */}
        <path
          d="M 192 468 C 184 445 172 418 165 388 C 158 358 163 328 174 305 C 186 282 202 265 212 250 C 222 237 229 223 233 210"
          fill="none"
          stroke="#1FED93"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow)"
        />

        {/* ── Destination pin (red) ─────────────────── */}
        <g filter="url(#shadow)">
          {/* Outer white halo */}
          <circle cx="229" cy="208" r="13" fill="white" />
          {/* Red fill */}
          <circle cx="229" cy="208" r="10" fill="#E53935" />
          {/* White center dot */}
          <circle cx="229" cy="208" r="4.5" fill="white" />
        </g>

        {/* ── Current position marker (white + dark core) */}
        <g filter="url(#shadow)">
          {/* White outer ring */}
          <circle cx={cx} cy={cy} r="14" fill="white" />
          {/* Dark navy inner */}
          <circle cx={cx} cy={cy} r="7" fill="#0D1B5E" />
        </g>
      </svg>

      {/* ═══════════════════════════════════════════════
          TOP-LEFT — ETA pill badge
      ═══════════════════════════════════════════════ */}
      <div
        className="absolute z-30 flex items-center gap-2"
        style={{
          top: '44px',
          left: '16px',
          background: 'rgba(255,255,255,0.97)',
          backdropFilter: 'blur(10px)',
          borderRadius: '999px',
          paddingTop: '8px',
          paddingBottom: '8px',
          paddingLeft: '14px',
          paddingRight: '14px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.18)',
        }}
      >
        <span style={{ color: '#0D1B5E', fontSize: '13px', fontWeight: 700, lineHeight: 1 }}>
          {eta} min
        </span>
        <span style={{ color: '#9CA3AF', fontSize: '12px', lineHeight: 1 }}>
          {distKm()}
        </span>
      </div>

      {/* ═══════════════════════════════════════════════
          TOP-RIGHT — Close button
      ═══════════════════════════════════════════════ */}
      <button
        onClick={onBack}
        aria-label="Close"
        className="absolute z-30 flex items-center justify-center active:scale-90 transition-transform"
        style={{
          top: '44px',
          right: '16px',
          width: '44px',
          height: '44px',
          borderRadius: 7,
          background: 'rgba(190,190,195,0.92)',
          backdropFilter: 'blur(8px)',
          boxShadow: '0 2px 10px rgba(0,0,0,0.18)',
          border: '1px solid rgba(255,255,255,0.3)',
        }}
      >
        <X style={{ width: '18px', height: '18px', strokeWidth: 2.5, color: '#1C1C1E' }} />
      </button>

      {/* ═══════════════════════════════════════════════
          BOTTOM NAVIGATION PANEL
      ═══════════════════════════════════════════════ */}
      <div
        className="absolute bottom-0 left-0 right-0 z-30"
        style={{
          background: '#001081',
          borderRadius: '28px 28px 0 0',
          paddingTop: '22px',
          paddingBottom: '32px',
          paddingLeft: '20px',
          paddingRight: '20px',
        }}
      >

        {/* ── Direction row ───────────────────────────── */}
        <div className="flex items-start gap-3" style={{ marginBottom: '14px' }}>

          {/* Arrow circle */}
          <div
            className="flex items-center justify-center flex-shrink-0"
            style={{
              width: '40px',
              height: '40px',
              minWidth: '40px',
              borderRadius: 7,
              background: 'rgba(255,255,255,0.15)',
              marginTop: '1px',
            }}
          >
            <ArrowUp style={{ width: '18px', height: '18px', strokeWidth: 2.5, color: '#ffffff' }} />
          </div>

          {/* Direction text */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3">
              <span
                style={{
                  color: '#ffffff',
                  fontSize: '16px',
                  fontWeight: 700,
                  lineHeight: 1.25,
                  flex: 1,
                }}
              >
                {directionLabel()}
              </span>
              <span
                style={{
                  color: '#1FED93',
                  fontSize: '18px',
                  fontWeight: 700,
                  lineHeight: 1.15,
                  flexShrink: 0,
                }}
              >
                {distM()}
              </span>
            </div>
            <div
              style={{
                color: 'rgba(255,255,255,0.50)',
                fontSize: '12px',
                marginTop: '4px',
                lineHeight: 1,
              }}
            >
              {streetLabel()}
            </div>
          </div>
        </div>

        {/* ── Progress bar ─────────────────────────────── */}
        <div
          className="relative"
          style={{
            height: '4px',
            borderRadius: '999px',
            background: 'rgba(255,255,255,0.18)',
            marginBottom: '16px',
          }}
        >
          {/* Green filled portion */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: '100%',
              width: `${Math.min(progress, 100)}%`,
              borderRadius: '999px',
              background: '#1FED93',
              transition: 'width 0.6s ease',
            }}
          />
          {/* Red dot at the tip of progress */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: `${Math.min(progress, 100)}%`,
              transform: 'translateX(-50%) translateY(-50%)',
              width: '12px',
              height: '12px',
              borderRadius: '999px',
              background: '#E53935',
              boxShadow: '0 0 0 3px rgba(229,57,53,0.25)',
              transition: 'left 0.6s ease',
            }}
          />
        </div>

        {/* ── Switch to Camera View button ──────────────── */}
        <button
          onClick={onActivateCamera}
          className="w-full flex items-center justify-center gap-2 active:scale-95 transition-transform"
          style={{
            background: '#ffffff',
            border: '1.5px solid #D1D4D4',
            borderRadius: 7,
            minHeight: '48px',
            color: '#001081',
            fontSize: '14px',
            fontWeight: 700,
            fontFamily: 'Readex Pro, Inter, sans-serif',
            marginBottom: '12px',
            gap: '8px',
          }}
        >
          <Camera style={{ width: '18px', height: '18px', strokeWidth: 1.8, color: '#001081' }} />
          <span>AR View</span>
        </button>

        {/* ── Three pill controls ───────────────────────── */}
        <div className="flex gap-3">

          {/* Audio */}
          <button
            className="flex-1 flex items-center justify-center gap-2 active:scale-95 transition-transform"
            style={{
              background: 'rgba(255,255,255,0.11)',
              borderRadius: 7,
              minHeight: '40px',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: 400,
            }}
          >
            <Volume2 style={{ width: '15px', height: '15px', strokeWidth: 1.8, color: '#ffffff' }} />
            <span>Audio</span>
          </button>

          {/* Recenter */}
          <button
            className="flex-1 flex items-center justify-center gap-2 active:scale-95 transition-transform"
            style={{
              background: 'rgba(255,255,255,0.11)',
              borderRadius: 7,
              minHeight: '40px',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: 400,
            }}
          >
            <Crosshair style={{ width: '15px', height: '15px', strokeWidth: 1.8, color: '#ffffff' }} />
            <span>Recenter</span>
          </button>

          {/* Details */}
          <button
            className="flex-1 flex items-center justify-center gap-2 active:scale-95 transition-transform"
            style={{
              background: 'rgba(255,255,255,0.11)',
              borderRadius: 7,
              minHeight: '40px',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: 400,
            }}
          >
            <List style={{ width: '15px', height: '15px', strokeWidth: 1.8, color: '#ffffff' }} />
            <span>Details</span>
          </button>

        </div>
      </div>

    </div>
  );
}
