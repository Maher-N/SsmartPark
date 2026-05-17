import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { PartyPopper, Search, Camera, Heart, Calendar, Home, Footprints, Clock3, Sparkles } from 'lucide-react';
import type { Destination } from '../data/destinations';
import heroMomentImage from '../../../imports/hero.png';

interface ArrivalScreenProps {
  destination: Destination;
  onExplore: () => void;
  onBackToMap: () => void;
}

export function ArrivalScreen({ destination, onExplore, onBackToMap }: ArrivalScreenProps) {
  const avgPace = Math.max(1, Math.round(destination.distance / destination.walkingTime));

  return (
    <div className="size-full flex flex-col bg-[#F7F8FC] overflow-hidden">
      <div className="relative h-[168px] flex-shrink-0">
        <ImageWithFallback
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#001081]/40 via-[#001081]/20 to-[#F7F8FC]" />

        <div
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ top: '58%', width: 460, maxWidth: '140vw', pointerEvents: 'none' }}
        >
          <img
            src={heroMomentImage}
            alt="Hero moment"
            style={{
              width: '100%',
              maxWidth: 'none',
              height: 'auto',
              objectFit: 'contain',
              transform: 'scale(0.6)',
              transformOrigin: 'center center',
            }}
          />
        </div>
      </div>

      <div className="flex-1 px-4 py-4 overflow-y-auto">
        <div className="bg-white border border-[#E7E9F6] rounded-[12px] p-3 mb-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.07)]">
          <div
            className="flex items-center justify-between px-2.5 py-2 mb-2.5"
            style={{ borderRadius: 8, background: 'linear-gradient(135deg, #EEF0FB 0%, #F7F8FC 100%)' }}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" style={{ color: '#001081' }} />
              <h3 style={{ fontSize: 13, fontWeight: 800, color: '#001081', margin: 0 }}>Journey Summary</h3>
            </div>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#10774A', background: '#E9FDF4', border: '1px solid #B8F7D2', borderRadius: 999, padding: '2px 7px' }}>
              Completed
            </span>
          </div>

          <p style={{ margin: '0 0 10px', fontSize: 12, color: '#424242' }}>
            Welcome to <span style={{ color: '#001081', fontWeight: 700 }}>{destination.name}</span>
          </p>

          <div className="grid grid-cols-2 gap-2 mb-2.5">
            <div className="px-2.5 py-2.5" style={{ border: '1px solid #E7E9F6', borderRadius: 8, background: '#F9FAFF' }}>
              <div className="flex items-center gap-1.5 mb-0.5">
                <Footprints className="w-3 h-3" style={{ color: '#525DC1' }} />
                <span style={{ fontSize: 10, color: '#6B7280' }}>Distance</span>
              </div>
              <p style={{ margin: 0, color: '#001081', fontSize: 20, fontWeight: 800, lineHeight: 1.1 }}>{destination.distance}</p>
              <span style={{ fontSize: 10, color: '#6B7280' }}>meters walked</span>
            </div>

            <div className="px-2.5 py-2.5" style={{ border: '1px solid #E7E9F6', borderRadius: 8, background: '#F9FAFF' }}>
              <div className="flex items-center gap-1.5 mb-0.5">
                <Clock3 className="w-3 h-3" style={{ color: '#525DC1' }} />
                <span style={{ fontSize: 10, color: '#6B7280' }}>Duration</span>
              </div>
              <p style={{ margin: 0, color: '#001081', fontSize: 20, fontWeight: 800, lineHeight: 1.1 }}>{destination.walkingTime}</p>
              <span style={{ fontSize: 10, color: '#6B7280' }}>minutes total</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 px-2.5 py-2 bg-[#E9FDF4] border border-[#B8F7D2]" style={{ borderRadius: 8 }}>
            <div className="flex items-center gap-2">
              <PartyPopper className="w-3.5 h-3.5 stroke-[1.5]" style={{ color: '#10774A' }} />
              <span className="text-[#10774A] text-[11px]">Great pace from start to destination</span>
            </div>
            <span style={{ fontSize: 11, fontWeight: 800, color: '#10774A', whiteSpace: 'nowrap' }}>{avgPace} m/min</span>
          </div>
        </div>

        <div className="bg-white border border-[#E7E9F6] rounded-[7px] p-3 mb-4 shadow-[0_2px_10px_rgba(0,0,0,0.07)]">
          <h3 className="text-[#001081] text-[14px] mb-2.5">What to do next</h3>
          <div className="space-y-2.5">
            <button
              onClick={onExplore}
              className="w-full bg-white border border-[#D1D4D4] text-[#001081] py-3 flex items-center justify-center gap-2 transition-all duration-200 active:scale-95 min-h-[46px]"
              style={{ borderRadius: 7 }}
            >
              <Search className="w-4 h-4 stroke-[1.5]" style={{ color: '#001081' }} />
              <span style={{ fontSize: 13, fontWeight: 700, fontFamily: 'Readex Pro, Inter, sans-serif' }}>Explore This Place</span>
            </button>
            <div className="grid grid-cols-3 gap-2">
              <button className="bg-white border border-[#D1D4D4] active:scale-95 text-[#001081] flex flex-col items-center justify-center gap-1 transition-all duration-200 min-h-[62px]" style={{ borderRadius: 7 }}>
                <Camera className="w-4 h-4 stroke-[1.5]" style={{ color: '#001081' }} />
                <span style={{ fontSize: 10.5, fontWeight: 600, lineHeight: 1.2 }}>Photo</span>
              </button>
              <button className="bg-white border border-[#D1D4D4] active:scale-95 text-[#001081] flex flex-col items-center justify-center gap-1 transition-all duration-200 min-h-[62px]" style={{ borderRadius: 7 }}>
                <Heart className="w-4 h-4 stroke-[1.5]" style={{ color: '#FF4444' }} />
                <span style={{ fontSize: 10.5, fontWeight: 600, lineHeight: 1.2 }}>Favorites</span>
              </button>
              <button className="bg-white border border-[#D1D4D4] active:scale-95 text-[#001081] flex flex-col items-center justify-center gap-1 transition-all duration-200 min-h-[62px]" style={{ borderRadius: 7 }}>
                <Calendar className="w-4 h-4 stroke-[1.5]" style={{ color: '#001081' }} />
                <span style={{ fontSize: 10.5, fontWeight: 600, lineHeight: 1.2 }}>Activities</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="shrink-0 px-4 pb-4 pt-2" style={{ background: 'white', borderTop: '1px solid #E7E9F6' }}>
        <button
          onClick={onBackToMap}
          className="w-full bg-[#001081] text-white py-3 flex items-center justify-center gap-2 transition-all duration-200 active:scale-95 shadow-lg min-h-[46px]"
          style={{ borderRadius: 7, border: 'none' }}
        >
          <Home className="w-4 h-4 stroke-[1.5]" />
          <span style={{ fontSize: 13, fontWeight: 700, fontFamily: 'Readex Pro, Inter, sans-serif' }}>Go to Home</span>
        </button>
      </div>
    </div>
  );
}
