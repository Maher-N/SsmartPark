import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { CornerUpRight, Armchair, Droplets, Map, X, MoreHorizontal } from 'lucide-react';
import type { Destination } from '../data/destinations';

interface CameraTrackingProps {
  destination: Destination;
  remainingDistance: number;
  progress: number;
  onBack: () => void;
}

export function CameraTracking({
  destination,
  remainingDistance,
  progress,
  onBack,
}: CameraTrackingProps) {
  const filled = Math.max(progress, 5); // always show at least a sliver

  return (
    <div className="size-full relative overflow-hidden" style={{ background: '#111' }}>

      {/* ════════════════════════════════════════
          BACKGROUND — first-person garden path
      ════════════════════════════════════════ */}
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1705765282194-e480f79b5bfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxmaXJzdCUyMHBlcnNvbiUyMHBlcnNwZWN0aXZlJTIwZ2FyZGVuJTIwcGF0aCUyMHdhbGt3YXklMjBuYXR1cmUlMjBwYXJrJTIwYm90YW5pY2FsfGVufDF8fHx8MTc3Njg2MzE3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
        alt="AR camera view"
        className="w-full h-full object-cover"
      />

      {/* ════════════════════════════════════════
          SUBTLE BOTTOM FADE
      ════════════════════════════════════════ */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, transparent 48%, rgba(0,0,0,0.22) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* ════════════════════════════════════════
          SVG OVERLAY — dots + animated path arrows
      ════════════════════════════════════════ */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 390 844"
        preserveAspectRatio="xMidYMid slice"
        style={{ pointerEvents: 'none' }}
      >
        <defs>
          {/* Green glow filter for path */}
          <filter id="pathGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Animated dashed pattern for path movement */}
          <linearGradient id="pathGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2BFF9F" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#2BFF9F" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#2BFF9F" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Small white waypoint dot — left path edge */}
        <circle cx="105" cy="408" r="5" fill="white" opacity="0.82" />
        {/* Small white waypoint dot — right path edge */}
        <circle cx="312" cy="402" r="5" fill="white" opacity="0.82" />

        {/* ── Green navigation path following the road curve ── */}
        <g className="nav-path" filter="url(#pathGlow)">
          {/* Main curved path with multiple anchor points following walkway */}
          <path
            d="M 195 750
               C 195 720, 195 690, 195 660
               C 195 630, 198 600, 205 570
               C 212 540, 220 510, 225 480
               C 230 450, 230 420, 228 390
               C 226 360, 220 330, 215 300
               C 210 270, 205 240, 200 210"
            fill="none"
            stroke="url(#pathGradient)"
            strokeWidth="65"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.7"
          >
            <animate
              attributeName="stroke-width"
              values="65;60;52;42;32;22;14;8"
              keyTimes="0;0.15;0.3;0.45;0.6;0.75;0.9;1"
              dur="0.01s"
              fill="freeze"
            />
            <animate attributeName="opacity" values="0.7;0.82;0.7" dur="2.5s" repeatCount="indefinite" />
          </path>

          {/* Glowing center line following the same multi-point curve */}
          <path
            d="M 195 750
               C 195 720, 195 690, 195 660
               C 195 630, 198 600, 205 570
               C 212 540, 220 510, 225 480
               C 230 450, 230 420, 228 390
               C 226 360, 220 330, 215 300
               C 210 270, 205 240, 200 210"
            fill="none"
            stroke="#1FED93"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.95"
          >
            <animate
              attributeName="stroke-dasharray"
              values="25 25; 50 0"
              dur="1.5s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="stroke-dashoffset"
              values="0; -50"
              dur="1.5s"
              repeatCount="indefinite"
            />
          </path>
        </g>
      </svg>

      {/* ════════════════════════════════════════
          TOP CENTER — direction pill
      ════════════════════════════════════════ */}
      <div
        style={{
          position: 'absolute',
          top: '44px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 30,
          background: 'rgba(255,255,255,0.96)',
          backdropFilter: 'blur(14px)',
          borderRadius: 7,
          paddingTop: '8px',
          paddingBottom: '8px',
          paddingLeft: '14px',
          paddingRight: '14px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 2px 16px rgba(0,0,0,0.14)',
          whiteSpace: 'nowrap',
        }}
      >
        <CornerUpRight
          style={{ width: '18px', height: '18px', strokeWidth: 2.2, color: '#1C1C1E', flexShrink: 0 }}
        />
        <span style={{ color: '#1C1C1E', fontSize: '13px', fontWeight: 600 }}>
          Turn Right in 200m
        </span>
      </div>

      {/* ════════════════════════════════════════
          AR PILL — 470m distance marker
      ════════════════════════════════════════ */}
      <div className="pl-[0px] pr-[14px] py-[7px]"
        style={{
          position: 'absolute',
          top: '284px',
          left: '188px',
          zIndex: 20,
          background: 'rgba(255,255,255,0.93)',
          backdropFilter: 'blur(10px)',
          borderRadius: 7,
          paddingTop: '7px',
          paddingBottom: '7px',
          paddingLeft: '12px',
          paddingRight: '14px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.13)',
        }}
      >
        {/* Green location dot */}
        <div
          style={{
            width: '9px',
            height: '9px',
            borderRadius: '50%',
            background: '#16A34A',
            flexShrink: 0,
          }}
        />
        <span style={{ color: '#1C1C1E', fontSize: '14px', fontWeight: 600 }}>470m</span>
      </div>

      {/* ════════════════════════════════════════
          AR PILL — Seating - 15m (left)
      ════════════════════════════════════════ */}
      <div
        style={{
          position: 'absolute',
          top: '362px',
          left: '10px',
          zIndex: 20,
          background: 'rgba(255,255,255,0.93)',
          backdropFilter: 'blur(10px)',
          borderRadius: 7,
          paddingTop: '7px',
          paddingBottom: '7px',
          paddingLeft: '10px',
          paddingRight: '13px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.13)',
        }}
      >
        <Armchair
          style={{ width: '13px', height: '13px', strokeWidth: 1.8, color: '#1C1C1E', flexShrink: 0 }}
        />
        <span style={{ color: '#1C1C1E', fontSize: '12px', fontWeight: 500 }}>Seating - 15m</span>
      </div>

      {/* ════════════════════════════════════════
          AR PILL — Water Fountain - 30m (right)
      ════════════════════════════════════════ */}
      <div
        style={{
          position: 'absolute',
          top: '424px',
          right: '10px',
          zIndex: 20,
          background: 'rgba(255,255,255,0.93)',
          backdropFilter: 'blur(10px)',
          borderRadius: 7,
          paddingTop: '8px',
          paddingBottom: '8px',
          paddingLeft: '10px',
          paddingRight: '12px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '6px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.13)',
          maxWidth: '108px',
        }}
      >
        <Droplets
          style={{
            width: '13px',
            height: '13px',
            strokeWidth: 1.8,
            color: '#1C1C1E',
            flexShrink: 0,
            marginTop: '1px',
          }}
        />
        <span
          style={{
            color: '#1C1C1E',
            fontSize: '11px',
            fontWeight: 500,
            lineHeight: 1.35,
          }}
        >
          Water Fountain - 30m
        </span>
      </div>

      {/* ════════════════════════════════════════
          PROGRESS BAR
      ════════════════════════════════════════ */}
      <div
        style={{
          position: 'absolute',
          bottom: '98px',
          left: '20px',
          right: '20px',
          zIndex: 30,
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        {/* 0m label */}
        <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '11px', fontWeight: 500, flexShrink: 0 }}>
          0m
        </span>

        {/* Bar track */}
        <div
          style={{
            flex: 1,
            height: '3px',
            background: 'rgba(255,255,255,0.28)',
            borderRadius: '999px',
            position: 'relative',
          }}
        >
          {/* Green filled portion */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: '100%',
              width: `${filled}%`,
              background: '#1FED93',
              borderRadius: '999px',
              transition: 'width 0.5s ease',
            }}
          />
        </div>

        {/* 1.2km label */}
        <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '11px', fontWeight: 500, flexShrink: 0 }}>
          1.2km
        </span>
      </div>

      {/* ════════════════════════════════════════
          BOTTOM CONTROL PILL
      ════════════════════════════════════════ */}
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '20px',
          right: '20px',
          zIndex: 30,
          background: 'rgba(255,255,255,0.97)',
          backdropFilter: 'blur(20px)',
          borderRadius: 7,
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingLeft: '14px',
          paddingRight: '14px',
          boxShadow: '0 4px 28px rgba(0,0,0,0.16)',
        }}
      >
        {/* × close */}
        <button
          onClick={onBack}
          style={{
            width: '40px',
            height: '40px',
            background: 'white',
            border: '1.5px solid #D1D4D4',
            borderRadius: 7,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X style={{ width: '22px', height: '22px', strokeWidth: 2.2, color: '#1C1C1E' }} />
        </button>

        {/* Center: dark navy map circle button */}
        <button
          onClick={onBack}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: 7,
            background: '#001081',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 14px rgba(13,27,94,0.38)',
            flexShrink: 0,
          }}
        >
          <Map style={{ width: '22px', height: '22px', strokeWidth: 1.8, color: '#ffffff' }} />
        </button>

        {/* ⋮ more options */}
        <button
          style={{
            width: '40px',
            height: '40px',
            background: 'white',
            border: '1.5px solid #D1D4D4',
            borderRadius: 7,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <MoreHorizontal style={{ width: '22px', height: '22px', strokeWidth: 2, color: '#1C1C1E' }} />
        </button>
      </div>

    </div>
  );
}
