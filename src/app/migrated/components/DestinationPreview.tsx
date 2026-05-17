import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import {
  ArrowLeft,
  Heart,
  MapPin,
  PersonStanding,
  Clock,
  Mountain,
  Leaf,
  Armchair,
  Droplets,
  Coffee,
  Camera,
} from 'lucide-react';
import type { Destination } from '../data/destinations';

interface DestinationPreviewProps {
  destination: Destination;
  onStartJourney: () => void;
  onBack: () => void;
}

const MAP_IMAGE =
  'https://images.unsplash.com/photo-1693763552188-4ac791a0dc63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwbWFwJTIwYWVyaWFsJTIwdmlldyUyMHRlYWwlMjBtaW5pbWFsfGVufDF8fHx8MTc3Njc2Mzg3NHww&ixlib=rb-4.1.0&q=80&w=1080';

function HighlightIcon({ icon }: { icon: string }) {
  const cls = 'w-4 h-4 stroke-[1.5]';
  switch (icon) {
    case 'leaf':
      return <Leaf className={cls} />;
    case 'armchair':
      return <Armchair className={cls} />;
    case 'droplets':
      return <Droplets className={cls} />;
    case 'coffee':
      return <Coffee className={cls} />;
    case 'camera':
      return <Camera className={cls} />;
    default:
      return <Leaf className={cls} />;
  }
}

export function DestinationPreview({ destination, onStartJourney, onBack }: DestinationPreviewProps) {
  return (
    <div className="size-full flex flex-col bg-white overflow-hidden">

      {/* ── Hero Image ─────────────────────────────────── */}
      <div className="relative h-[272px] flex-shrink-0">
        <ImageWithFallback
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />

        {/* Gradient overlay — transparent top → deep navy bottom */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0) 30%, rgba(0,9,77,0.72) 80%, rgba(0,9,77,0.92) 100%)',
          }}
        />

        {/* Back button */}
        <button
          onClick={onBack}
          aria-label="Go back"
          className="absolute top-10 left-4 w-11 h-11 flex items-center justify-center"
          style={{
            background: 'rgba(255,255,255,0.22)',
            backdropFilter: 'blur(6px)',
            borderRadius: 7,
            border: '1px solid rgba(255,255,255,0.35)',
          }}
        >
          <ArrowLeft className="w-5 h-5 stroke-[2]" style={{ color: '#fff' }} />
        </button>

        {/* Favourite button */}
        <button
          aria-label="Add to favourites"
          className="absolute top-10 right-4 w-11 h-11 flex items-center justify-center"
          style={{
            background: 'rgba(255,255,255,0.22)',
            backdropFilter: 'blur(6px)',
            borderRadius: 7,
            border: '1px solid rgba(255,255,255,0.35)',
          }}
        >
          <Heart className="w-5 h-5 stroke-[2]" style={{ color: '#fff' }} />
        </button>

        {/* Title + location overlaid on image */}
        <div className="absolute bottom-5 left-5 right-5">
          <h1 className="text-white mb-1 leading-tight" style={{ fontSize: '20px' }}>
            {destination.name}
          </h1>
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 stroke-[1.5] flex-shrink-0" style={{ color: 'rgba(255,255,255,0.75)' }} />
            <span className="text-[13px]" style={{ color: 'rgba(255,255,255,0.75)' }}>
              {destination.location}
            </span>
          </div>
        </div>
      </div>

      {/* ── Scrollable Content ─────────────────────────── */}
      <div className="flex-1 overflow-y-auto bg-white">

        {/* Stats row */}
        <div className="px-5 pt-5 pb-4 flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            <PersonStanding className="w-4 h-4 stroke-[1.5]" style={{ color: '#424242' }} />
            <span className="text-sm" style={{ color: '#424242' }}>{destination.distance} Meters</span>
          </div>
          <span className="text-sm" style={{ color: '#A3A3A8' }}>•</span>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 stroke-[1.5]" style={{ color: '#424242' }} />
            <span className="text-sm" style={{ color: '#424242' }}>{destination.walkingTime} Min</span>
          </div>
          <span className="text-sm" style={{ color: '#A3A3A8' }}>•</span>
          <div className="flex items-center gap-1.5">
            <Mountain className="w-4 h-4 stroke-[1.5]" style={{ color: '#424242' }} />
            <span className="text-sm" style={{ color: '#424242' }}>{destination.category}</span>
          </div>
        </div>

        {/* About */}
        <div className="px-5 pb-5">
          <h2 className="text-[#001081] mb-2" style={{ fontSize: '16px' }}>About</h2>
          <p className="text-[13px] leading-relaxed" style={{ color: '#424242' }}>
            {destination.description}
          </p>
        </div>

        {/* Highlights */}
        <div className="px-5 pb-5">
          <h2 className="text-[#001081] mb-3" style={{ fontSize: '16px' }}>Highlights</h2>
          <div className="flex gap-2 flex-wrap">
            {destination.highlights.map((h, i) => {
              const isFirst = i === 0;
              return (
                <div
                  key={h.label}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px]"
                  style={
                    isFirst
                      ? {
                          background: '#1FED93',
                          color: '#10774A',
                          border: '1.5px solid #1FED93',
                        }
                      : {
                          background: '#F3F5F8',
                          color: '#424242',
                          border: '1.5px solid #E7E9F6',
                        }
                  }
                >
                  <HighlightIcon icon={h.icon} />
                  {h.label}
                </div>
              );
            })}
          </div>
        </div>

        {/* Location */}
        <div className="px-5 pb-6">
          <h2 className="text-[#001081] mb-3" style={{ fontSize: '16px' }}>Location</h2>
          <div className="relative rounded-[16px] overflow-hidden" style={{ height: '168px' }}>
            <ImageWithFallback
              src={MAP_IMAGE}
              alt="Location map"
              className="w-full h-full object-cover"
              style={{ filter: 'hue-rotate(160deg) saturate(0.9) brightness(1.05)' }}
            />
            {/* Slight teal overlay to match the reference */}
            <div
              className="absolute inset-0"
              style={{ background: 'rgba(31, 180, 160, 0.18)' }}
            />
            {/* Centre pin */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
                style={{ background: '#001081' }}
              >
                <MapPin className="w-5 h-5 stroke-[1.5]" style={{ color: '#fff' }} />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ── Bottom CTA ─────────────────────────────────── */}
      <div className="px-5 py-4 bg-white" style={{ borderTop: '1px solid #F0F2F8' }}>
        <button
          onClick={onStartJourney}
          className="w-full py-3.5 text-white active:scale-95 transition-transform"
          style={{
            background: '#001081',
            fontSize: '14px',
            minHeight: '52px',
            borderRadius: 7,
            border: 'none',
            fontWeight: 700,
            fontFamily: 'Readex Pro, Inter, sans-serif',
            letterSpacing: '0.2px',
          }}
        >
          Start Journey
        </button>
      </div>

    </div>
  );
}
