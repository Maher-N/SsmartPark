/**
 * PlanVisitScreen — 7-step Plan Your Visit flow
 * Step 1 — Date & Time
 * Step 2 — Activities
 * Step 3 — Who's Coming
 * Step 4 — Getting There
 * Step 5 — Review & Confirm
 * Step 6 — Payment Method  ← NEW (Apple Pay featured)
 * Step 7 — You're All Set!
 */

import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ChevronLeft, CheckCircle2, CalendarPlus, Share2, Home, Check,
  User, Users, Flower2, Waves, Sandwich, Bike, Gamepad2, Camera,
  Car, Bus, CarTaxiFront, Footprints, Sun, Baby, Clock,
  CreditCard, Coins, Lock, Fingerprint, MapPin, Eye, EyeOff,
  ChevronRight,
} from "lucide-react";
import { SARSymbol } from "../components/ui/SARSymbol";
import heroMomentImage from "../../imports/hero.png";

/* ── Brand tokens ────────────────────────────────────────── */
const BLUE = "#001081";
const MINT = "#1FED93";
const BG   = "#F0F2FA";
const TOTAL_STEPS = 7;

/* ── Payment method type ──────────────────────────────────── */
type PayMethod = "apple" | "card" | "wallet";

/* ── Date helpers ─────────────────────────────────────────── */
const TODAY = new Date("2026-04-21T00:00:00");

function getDateRange() {
  const DAYS   = ["SUN","MON","TUE","WED","THU","FRI","SAT"];
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(TODAY);
    d.setDate(TODAY.getDate() + (i - 2));
    return { key: d.toISOString().slice(0,10), day: DAYS[d.getDay()], date: d.getDate(), month: MONTHS[d.getMonth()] };
  });
}
const DATE_RANGE = getDateRange();

/* ── Activities ───────────────────────────────────────────── */
interface Activity {
  id: string;
  Icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
  iconColor: string; iconBg: string; name: string;
  badge: string; badgeColor: string; desc: string; duration: string; price: number;
  fullyBooked?: boolean;
}
const ACTIVITIES: Activity[] = [
  { id:"rose",   Icon:Flower2,  iconColor:"#C62828", iconBg:"#FDECEA", name:"Rose Garden Tour",  badge:"Popular",  badgeColor:"#FF7043", desc:"Guided walk through 12,000 roses",        duration:"45 min",   price:0  },
  { id:"boat",   Icon:Waves,    iconColor:"#1565C0", iconBg:"#E3F2FD", name:"Lake Boat Ride",    badge:"25",       badgeColor:"#F59E0B", desc:"Scenic paddle across the park lake",     duration:"30 min",   price:25 },
  { id:"picnic", Icon:Sandwich, iconColor:"#2E7D32", iconBg:"#E8F5E9", name:"Picnic Setup",      badge:"Free",     badgeColor:"#10774A", desc:"Reserved shaded spot with mat & basket", duration:"2 hours",  price:0  },
  { id:"bike",   Icon:Bike,     iconColor:"#F57F17", iconBg:"#FFF8E1", name:"Bike Rental",       badge:"Fully Booked", badgeColor:"#9CA3AF", desc:"Explore the park on two wheels",      duration:"1 hour",   price:35, fullyBooked:true },
  { id:"kids",   Icon:Gamepad2, iconColor:"#6A1B9A", iconBg:"#F3E5F5", name:"Kids Playground",   badge:"Free",     badgeColor:"#10774A", desc:"Adventure zone for ages 3–12",           duration:"Flexible", price:0  },
  { id:"photo",  Icon:Camera,   iconColor:"#283593", iconBg:"#E8EAF6", name:"Photo Walk",        badge:"15",       badgeColor:"#F59E0B", desc:"Instagram-worthy spots with a guide",    duration:"1 hour",   price:15 },
];

/* ── Transport ────────────────────────────────────────────── */
interface Transport {
  id: string;
  Icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
  iconColor: string; label: string; desc: string;
}
const TRANSPORTS: Transport[] = [
  { id:"drive",   Icon:Car,          iconColor:"#0277BD", label:"Drive & Park",     desc:"Reserve from Park 1, Park 2, or Park 3" },
  { id:"shuttle", Icon:Bus,          iconColor:"#10774A", label:"Park Shuttle",      desc:"Free shuttle from 3 metro stations"    },
  { id:"taxi",    Icon:CarTaxiFront, iconColor:"#F57F17", label:"Taxi / Ride-hail",  desc:"Drop-off at Gate A entrance"           },
  { id:"walk",    Icon:Footprints,   iconColor:"#5E35B1", label:"Walk / Cycle",      desc:"Bike racks available at all gates"     },
];
const PARKING_SPOTS = [
  { id:"park1", name:"Park 1", zone:"Blue zone", spots:24, price:"12" },
  { id:"park2", name:"Park 2", zone:"Yellow zone", spots:6, price:"8" },
  { id:"park3", name:"Park 3", zone:"Green zone", spots:18, price:"10" },
];
const TIME_SLOTS = [
  "8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM",
];

/* ── Shared components ────────────────────────────────────── */

/* Step progress dots — lives just above Continue button */
function StepDots({ step, total }: { step: number; total: number }) {
  return (
    <div className="flex items-center justify-center gap-1.5 pb-3">
      {Array.from({ length: total }).map((_, i) => {
        const done = i + 1 < step, cur = i + 1 === step;
        return (
          <div key={i} style={{
            width: cur ? 24 : 8, height: 8, borderRadius: 4,
            background: done ? MINT : cur ? BLUE : "#D1D4D4",
            transition: "all 0.3s ease",
          }} />
        );
      })}
    </div>
  );
}

function StepHeader({ title, subtitle, onBack }: { title: string; subtitle: string; onBack: () => void }) {
  return (
    <div
      className="shrink-0"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: BLUE,
        boxShadow: "0 2px 12px rgba(0,0,0,0.18)",
      }}
    >
      <div className="flex items-center gap-3 px-5 pt-4 pb-4">
        <button type="button" onClick={onBack} aria-label="Go back"
          className="flex items-center justify-center shrink-0"
          style={{
            width: 40, height: 40,
            background: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.22)",
            borderRadius: 7, cursor: "pointer",
          }}
        >
          <ChevronLeft size={20} color="white" />
        </button>
        <div>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.65)", margin: 0 }}>Smart Park</p>
          <h1 style={{ fontSize: 20, fontWeight: 800, color: "white", margin: 0, lineHeight: 1.2, fontFamily: "Readex Pro, Inter, sans-serif" }}>{title}</h1>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.70)", margin: "1px 0 0" }}>{subtitle}</p>
        </div>
      </div>
    </div>
  );
}

function ContinueBtn({ label = "Continue", onClick, step, total }: {
  label?: string; onClick: () => void; step?: number; total?: number;
}) {
  return (
    <div className="px-5 pb-5 pt-3 shrink-0"
      style={{
        background: "white",
        borderTop: "1px solid #E5E7EB",
        boxShadow: "0 -4px 16px rgba(0,0,0,0.07)",
      }}
    >
      {step !== undefined && total !== undefined && <StepDots step={step} total={total} />}
      <button type="button" onClick={onClick}
        className="w-full flex items-center justify-center gap-2"
        style={{ height:52, background:BLUE, border:"none", borderRadius:7, cursor:"pointer" }}
      >
        <span style={{ fontSize:16, fontWeight:700, color:"white", fontFamily:"Readex Pro, Inter, sans-serif" }}>{label}</span>
        <ChevronRight size={18} color="white" aria-hidden="true" />
      </button>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   STEP 1 — Date & Time
════════════════════════════════════════════════════════════ */
function Step1({ selectedDate, setSelectedDate, selectedTime, setSelectedTime, onNext, onBack }: {
  selectedDate:string; setSelectedDate:(d:string)=>void;
  selectedTime:string; setSelectedTime:(t:string)=>void;
  onNext:()=>void; onBack:()=>void;
}) {
  return (
    <div className="flex flex-col h-full" style={{ background:BG }}>
      <StepHeader title="Plan Your Visit" subtitle="Step 1 — Choose Date & Time" onBack={onBack} />
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-4" style={{ paddingTop: 6 }}>
        {/* Weather banner */}
        <div className="flex items-center gap-3 px-4 py-3 mb-4"
          style={{ background:"linear-gradient(135deg,#B3E5FC 0%,#E1F5FE 100%)", borderRadius:7 }}>
          <div className="flex items-center justify-center shrink-0"
            style={{ width:44, height:44, borderRadius:7, background:"rgba(255,255,255,0.6)" }} aria-hidden="true">
            <Sun size={22} color="#F59E0B" strokeWidth={2} />
          </div>
          <div className="flex-1">
            <p style={{ fontSize:20, fontWeight:800, color:"#0277BD", margin:0 }}>34°C</p>
            <p style={{ fontSize:13, color:"#0288D1", margin:0 }}>Sunny, great for outdoor visits</p>
          </div>
          <div style={{ width:10, height:10, borderRadius:"50%", background:"#4CAF50" }} aria-hidden="true" />
        </div>

        <h2 style={{ fontSize:17, fontWeight:700, color:"#111827", marginBottom:14 }}>Select Date</h2>
        <div className="flex gap-2 no-scrollbar mb-6" style={{ overflowX:"auto", paddingBottom:4 }}>
          {DATE_RANGE.map(({ key, day, date, month }) => {
            const active = selectedDate === key;
            return (
              <button key={key} type="button" onClick={() => setSelectedDate(key)}
                className="flex flex-col items-center justify-center shrink-0"
                style={{ width:68, height:80, borderRadius:7, background:active?BLUE:"white",
                  border:active?`2px solid ${BLUE}`:"1.5px solid #E5E7EB", cursor:"pointer", transition:"all 0.2s" }}>
                <span style={{ fontSize:11, fontWeight:600, color:active?"rgba(255,255,255,0.7)":"#9CA3AF", letterSpacing:"0.5px" }}>{day}</span>
                <span style={{ fontSize:24, fontWeight:800, color:active?"white":"#111827", lineHeight:1.1 }}>{date}</span>
                <span style={{ fontSize:11, color:active?"rgba(255,255,255,0.8)":"#6B7280" }}>{month}</span>
              </button>
            );
          })}
        </div>

        <h2 style={{ fontSize:17, fontWeight:700, color:"#111827", marginBottom:6 }}>Select Time</h2>
        <p style={{ fontSize:12, color:"#6B7280", marginBottom:14 }}>Morning visits are cooler and less crowded</p>
        <div className="grid grid-cols-3 gap-2.5 mb-4">
          {TIME_SLOTS.map(slot => {
            const [time, period] = slot.split(" ");
            const active = selectedTime === slot;
            return (
              <button key={slot} type="button" onClick={() => setSelectedTime(slot)}
                className="flex items-center justify-center gap-0.5"
                style={{ height:48, borderRadius:7, background:active?"rgba(0,16,129,0.06)":"white",
                  border:active?`2px solid ${BLUE}`:"1.5px solid #E5E7EB", cursor:"pointer", transition:"all 0.2s" }}>
                <span style={{ fontSize:15, fontWeight:700, color:active?BLUE:"#111827" }}>{time}</span>
                <span style={{ fontSize:10, color:active?BLUE:"#9CA3AF", marginLeft:1, fontWeight:600 }}>{period}</span>
              </button>
            );
          })}
        </div>
      </div>
      <ContinueBtn onClick={onNext} step={1} total={TOTAL_STEPS} />
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   STEP 2 — Activities
════════════════════════════════════════════════════════════ */
function Step2({ selected, toggle, onNext, onBack }: {
  selected:string[]; toggle:(id:string)=>void; onNext:()=>void; onBack:()=>void;
}) {
  return (
    <div className="flex flex-col h-full" style={{ background:BG }}>
      <StepHeader title="Activities" subtitle="Step 2 — What would you like to do?" onBack={onBack} />
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-4" style={{ paddingTop: 6 }}>
        <p style={{ fontSize:13, color:"#6B7280", marginBottom:16 }}>Select one or more experiences for your visit</p>
        <div className="flex flex-col gap-3">
          {ACTIVITIES.map(act => {
            const isSelected = selected.includes(act.id);
            const ActIcon = act.Icon;
            return (
              <button key={act.id} type="button" disabled={act.fullyBooked} onClick={() => !act.fullyBooked && toggle(act.id)}
                className="w-full flex items-center gap-3 text-left"
                style={{ background:"white", border:isSelected?`2px solid ${BLUE}`:"1.5px solid #E5E7EB",
                  borderRadius:7, padding:"14px 14px", transition:"all 0.2s",
                  boxShadow:isSelected?`0 0 0 3px rgba(0,16,129,0.08)`:"none",
                  opacity:act.fullyBooked ? 0.58 : 1,
                  cursor:act.fullyBooked ? "not-allowed" : "pointer",
                }}>
                <div className="flex items-center justify-center shrink-0"
                  style={{ width:48, height:48, borderRadius:7, background:act.iconBg }} aria-hidden="true">
                  <ActIcon size={22} color={act.iconColor} strokeWidth={1.8} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span style={{ fontSize:15, fontWeight:700, color:"#111827" }}>{act.name}</span>
                    <span className="px-2 py-0.5"
                      style={{ fontSize:11, fontWeight:700, color:"white", background:act.badgeColor, borderRadius:6 }}>
                      {act.fullyBooked ? (
                        act.badge
                      ) : act.price > 0 ? (
                        <span className="inline-flex items-center gap-1">
                          <SARSymbol size={10} color="white" />
                          {act.badge}
                        </span>
                      ) : (
                        act.badge
                      )}
                    </span>
                  </div>
                  <p style={{ fontSize:12, color:"#6B7280", margin:"2px 0 4px" }}>{act.desc}</p>
                  <div className="flex items-center gap-1">
                    <Clock size={12} color={BLUE} aria-hidden="true" />
                    <span style={{ fontSize:12, fontWeight:600, color:BLUE }}>{act.duration}</span>
                  </div>
                </div>
                <div className="flex items-center justify-center shrink-0"
                  style={{ width:26, height:26, borderRadius:"50%", background:isSelected?BLUE:"white",
                    border:isSelected?`2px solid ${BLUE}`:"2px solid #D1D5DB", transition:"all 0.2s" }} aria-hidden="true">
                  {isSelected && !act.fullyBooked && <Check size={14} color="white" strokeWidth={3} />}
                </div>
              </button>
            );
          })}
        </div>
      </div>
      <ContinueBtn onClick={onNext} step={2} total={TOTAL_STEPS} />
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   STEP 3 — Who's Coming
════════════════════════════════════════════════════════════ */
function CounterRow({ label, value, onDec, onInc, icon }: {
  label:string; value:number; onDec:()=>void; onInc:()=>void; icon:React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between px-5 py-4"
      style={{ background:"white", borderRadius:7, border:"1.5px solid #E5E7EB", marginBottom:12 }}>
      <div className="flex items-center gap-3">
        <span style={{ color:"#374151" }} aria-hidden="true">{icon}</span>
        <span style={{ fontSize:15, fontWeight:600, color:"#111827" }}>{label}</span>
      </div>
      <div className="flex items-center gap-4">
        <button type="button" onClick={onDec} aria-label={`Decrease ${label}`} disabled={value===0}
          className="flex items-center justify-center"
          style={{ width:34, height:34, borderRadius:"50%", border:"2px solid #EF4444", background:"white",
            cursor:value===0?"not-allowed":"pointer", opacity:value===0?0.4:1 }}>
          <span style={{ fontSize:18, color:"#EF4444", lineHeight:1 }}>−</span>
        </button>
        <span style={{ fontSize:18, fontWeight:700, color:"#111827", minWidth:20, textAlign:"center" }}>{value}</span>
        <button type="button" onClick={onInc} aria-label={`Increase ${label}`}
          className="flex items-center justify-center"
          style={{ width:34, height:34, borderRadius:"50%", border:"2px solid #22C55E", background:"white", cursor:"pointer" }}>
          <span style={{ fontSize:18, color:"#22C55E", lineHeight:1 }}>+</span>
        </button>
      </div>
    </div>
  );
}

function Step3({ adults, setAdults, children, setChildren, seniors, setSeniors, onNext, onBack }: {
  adults:number; setAdults:(n:number)=>void; children:number; setChildren:(n:number)=>void;
  seniors:number; setSeniors:(n:number)=>void; onNext:()=>void; onBack:()=>void;
}) {
  return (
    <div className="flex flex-col h-full" style={{ background:BG }}>
      <StepHeader title="Who's Coming?" subtitle="Step 3 — Add your group" onBack={onBack} />
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-4" style={{ paddingTop: 6 }}>
        <div className="flex flex-col items-center mb-8">
          <div className="px-5 py-4 text-center mb-3"
            style={{ background:BLUE, borderRadius:7, maxWidth:280, position:"relative" }}>
            <p style={{ fontSize:14, fontWeight:600, color:"white", margin:0, lineHeight:1.5 }}>
              Bring the whole family! Kids under 5 enter free.
            </p>
            <div style={{ position:"absolute", bottom:-10, left:"50%", transform:"translateX(-50%)",
              width:0, height:0, borderLeft:"10px solid transparent", borderRight:"10px solid transparent",
              borderTop:`10px solid ${BLUE}` }} />
          </div>
          <div className="flex items-center justify-center"
            style={{ width:64, height:64, borderRadius:"50%", background:"#EEF0FB", marginTop:8 }} aria-hidden="true">
            <Users size={28} color={BLUE} strokeWidth={1.5} />
          </div>
        </div>
        <CounterRow label="Adults" value={adults}
          onDec={() => setAdults(Math.max(1,adults-1))} onInc={() => setAdults(adults+1)}
          icon={<User size={20} color="#374151" />} />
        <CounterRow label="Children (5–12)" value={children}
          onDec={() => setChildren(Math.max(0,children-1))} onInc={() => setChildren(children+1)}
          icon={<Baby size={20} color="#374151" />} />
        <CounterRow label="Seniors (60+)" value={seniors}
          onDec={() => setSeniors(Math.max(0,seniors-1))} onInc={() => setSeniors(seniors+1)}
          icon={<Users size={20} color="#374151" />} />
      </div>
      <ContinueBtn onClick={onNext} step={3} total={TOTAL_STEPS} />
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   STEP 4 — Getting There
════════════════════════════════════════════════════════════ */
function Step4({ transport, setTransport, parkingSpot, setParkingSpot, onNext, onBack }: {
  transport:string; setTransport:(t:string)=>void; parkingSpot:string; setParkingSpot:(s:string)=>void;
  onNext:()=>void; onBack:()=>void;
}) {
  return (
    <div className="flex flex-col h-full" style={{ background:BG }}>
      <StepHeader title="Getting There" subtitle="Step 4 — Transport & Parking" onBack={onBack} />
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-4" style={{ paddingTop: 6 }}>
        <h2 style={{ fontSize:17, fontWeight:700, color:"#111827", marginBottom:14 }}>How will you arrive?</h2>
        <div className="flex flex-col gap-3 mb-6">
          {TRANSPORTS.map(t => {
            const active = transport === t.id;
            const TIcon = t.Icon;
            return (
              <button key={t.id} type="button" onClick={() => setTransport(t.id)}
                className="w-full flex items-center gap-3 text-left"
                style={{ background:"white", borderRadius:7, border:active?`2px solid ${BLUE}`:"1.5px solid #E5E7EB",
                  padding:"14px 16px", cursor:"pointer", transition:"all 0.2s" }}>
                <div className="flex items-center justify-center shrink-0"
                  style={{ width:44, height:44, borderRadius:7, background:active?"rgba(0,16,129,0.08)":"#F9FAFB" }} aria-hidden="true">
                  <TIcon size={20} color={active?BLUE:t.iconColor} strokeWidth={1.8} />
                </div>
                <div className="flex-1">
                  <p style={{ fontSize:14, fontWeight:700, color:"#111827", margin:0 }}>{t.label}</p>
                  <p style={{ fontSize:12, color:"#6B7280", margin:"2px 0 0" }}>{t.desc}</p>
                </div>
                <div className="flex items-center justify-center shrink-0"
                  style={{ width:22, height:22, borderRadius:"50%", border:active?`6px solid ${BLUE}`:"2px solid #D1D5DB",
                    background:"white", transition:"all 0.2s" }} aria-hidden="true" />
              </button>
            );
          })}
        </div>
        {transport === "drive" && (
          <>
            <h2 style={{ fontSize:17, fontWeight:700, color:"#111827", marginBottom:6 }}>Select Parking</h2>
            <p style={{ fontSize:12, color:"#6B7280", marginBottom:14 }}>Same availability and pricing as Reserve Parking flow</p>
            <div className="grid grid-cols-3 gap-3">
              {PARKING_SPOTS.map(spot => {
                const active = parkingSpot === spot.id;
                return (
                  <button key={spot.id} type="button" onClick={() => setParkingSpot(spot.id)}
                    className="flex flex-col items-center py-4"
                    style={{ background:active?BLUE:"white", border:active?`2px solid ${BLUE}`:"1.5px solid #E5E7EB",
                      borderRadius:7, cursor:"pointer", transition:"all 0.2s" }}>
                    <span style={{ fontSize:10, fontWeight:600, color:active?"rgba(255,255,255,0.65)":"#9CA3AF", letterSpacing:"0.5px", marginBottom:2 }}>
                      {spot.name}
                    </span>
                    <span style={{ fontSize:12, fontWeight:700, color:active?"white":"#111827", lineHeight:1.1 }}>
                      {spot.zone}
                    </span>
                    <span style={{ fontSize:10, color:active?"rgba(255,255,255,0.75)":"#6B7280", marginTop:3 }}>
                      {spot.spots} spots
                    </span>
                    <span className="inline-flex items-center gap-1" style={{ fontSize:10, color:active?"white":"#374151", marginTop:2, fontWeight:700 }}>
                      <SARSymbol size={9} color={active ? "white" : "#374151"} />
                      {spot.price}/h
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
      <ContinueBtn label="Review Plan →" onClick={onNext} step={4} total={TOTAL_STEPS} />
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   STEP 5 — Review & Confirm
════════════════════════════════════════════════════════════ */
function Step5({ selectedDate, selectedTime, selectedActivities, adults, children, seniors, transport, parkingSpot, total, onConfirm, onBack }: {
  selectedDate:string; selectedTime:string; selectedActivities:string[];
  adults:number; children:number; seniors:number;
  transport:string; parkingSpot:string; total:number;
  onConfirm:()=>void; onBack:()=>void;
}) {
  const actNames = selectedActivities.map(id => ACTIVITIES.find(a=>a.id===id)?.name??"").filter(Boolean);
  const tObj = TRANSPORTS.find(t=>t.id===transport);
  const pObj = PARKING_SPOTS.find(p=>p.id===parkingSpot);
  const d = new Date(selectedDate+"T00:00:00");
  const DAYS   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dateStr = `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} · ${selectedTime}`;
  const guestStr = `${adults+children+seniors} guests (${adults}A, ${children}C, ${seniors}S)`;
  const rows = [
    { label:"Activities", value:actNames.length>0?actNames.join(", "):"None selected" },
    { label:"Guests",     value:guestStr },
    { label:"Transport",  value:tObj?.label??"—" },
    { label:"Parking",    value:transport==="drive"&&pObj?`${pObj.name} · ${pObj.zone}`:"N/A" },
  ];

  return (
    <div className="flex flex-col h-full" style={{ background:BG }}>
      <StepHeader title="Review & Confirm" subtitle="Step 5 — Almost there!" onBack={onBack} />
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-4" style={{ paddingTop: 6 }}>
        <div className="mb-4" style={{ background:"white", borderRadius:7, border:"1.5px solid #E5E7EB", overflow:"hidden" }}>
          <div className="flex items-center justify-between px-4 py-4" style={{ borderBottom:"1px solid #F3F4F6" }}>
            <span style={{ fontSize:14, color:"#6B7280" }}>Date &amp; Time</span>
            <span style={{ fontSize:14, fontWeight:700, color:BLUE }}>{dateStr}</span>
          </div>
          <div className="flex items-center justify-between px-4 py-4">
            <span style={{ fontSize:14, color:"#6B7280" }}>Zone</span>
            <span style={{ fontSize:14, fontWeight:700, color:"#111827" }}>Zone B — Rose Garden</span>
          </div>
        </div>
        <div className="mb-4" style={{ background:"white", borderRadius:7, border:"1.5px solid #E5E7EB", overflow:"hidden" }}>
          {rows.map(({ label, value }, i) => (
            <div key={label} className="flex items-start justify-between px-4 py-4"
              style={{ borderTop:i>0?"1px solid #F3F4F6":"none" }}>
              <span style={{ fontSize:14, color:"#6B7280", flexShrink:0 }}>{label}</span>
              <span style={{ fontSize:14, fontWeight:600, color:"#111827", textAlign:"right", maxWidth:"55%" }}>{value}</span>
            </div>
          ))}
          <div className="flex items-center justify-between px-4 py-4" style={{ borderTop:"2px solid #F3F4F6" }}>
            <span style={{ fontSize:15, fontWeight:700, color:"#111827" }}>Estimated Total</span>
            <span className="inline-flex items-center gap-1" style={{ fontSize:18, fontWeight:800, color:"#22C55E" }}>
              <SARSymbol size={14} color="#22C55E" />
              {total}.00
            </span>
          </div>
        </div>

        {/* Proceed to payment nudge */}
        <div className="flex items-center gap-3 px-4 py-3"
          style={{ background:"rgba(0,16,129,0.04)", borderRadius:7, border:"1px solid rgba(0,16,129,0.1)" }}>
          <Lock size={14} color={BLUE} aria-hidden="true" />
          <p style={{ fontSize:12, color:BLUE, margin:0, lineHeight:1.5 }}>
            Your details are secure. You'll choose a payment method on the next step.
          </p>
        </div>
      </div>
      <div className="px-5 pb-5 pt-2 shrink-0">
        <StepDots step={5} total={TOTAL_STEPS} />
        <button type="button" onClick={onConfirm}
          className="w-full flex items-center justify-center gap-2"
          style={{ height:52, background:BLUE, border:"none", borderRadius:7, cursor:"pointer" }}>
          <CheckCircle2 size={20} color="white" />
          <span style={{ fontSize:16, fontWeight:700, color:"white", fontFamily:"Readex Pro, Inter, sans-serif" }}>Proceed to Payment</span>
        </button>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   STEP 6 — Payment Method  ✦ REDESIGNED
════════════════════════════════════════════════════════════ */

/* Inline Apple logo SVG */
function AppleLogo({ size = 20, color = "white" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
    </svg>
  );
}

/* Face ID animation component */
function FaceIdAnimation({ phase }: { phase: "scanning" | "success" }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width:80, height:80 }}>
      {/* Outer ring */}
      <div style={{
        position:"absolute", inset:0, borderRadius:7,
        border:`2px solid ${phase==="success" ? MINT : "rgba(255,255,255,0.5)"}`,
        transition:"border-color 0.4s",
      }} />
      {/* Corner brackets */}
      {[
        { top:0, left:0, bt:"2px solid white", bl:"2px solid white", br:"none", bb:"none" },
        { top:0, right:0, bt:"2px solid white", br:"2px solid white", bl:"none", bb:"none" },
        { bottom:0, left:0, bb:"2px solid white", bl:"2px solid white", br:"none", bt:"none" },
        { bottom:0, right:0, bb:"2px solid white", br:"2px solid white", bl:"none", bt:"none" },
      ].map((s, i) => (
        <div key={i} style={{
          position:"absolute", width:14, height:14, borderRadius:2,
          borderTop:s.bt, borderLeft:s.bl, borderRight:s.br, borderBottom:s.bb,
          top:s.top, left:s.left, right:s.right, bottom:s.bottom,
        }} />
      ))}
      {/* Face icon */}
      <div style={{ position:"relative", zIndex:1 }}>
        {phase === "success" ? (
          <Check size={32} color={MINT} strokeWidth={3} />
        ) : (
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {/* eyes */}
            <circle cx="9" cy="10" r="1.2" fill="white" />
            <circle cx="15" cy="10" r="1.2" fill="white" />
            {/* nose bridge */}
            <path d="M12 10.5v2" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
            {/* mouth */}
            <path d="M9.5 15.5c.7.8 4.3.8 5 0" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
            {/* eyebrows */}
            <path d="M7.5 8.2c.5-.5 1.2-.7 1.9-.5" stroke="white" strokeWidth="1.1" strokeLinecap="round" />
            <path d="M16.5 8.2c-.5-.5-1.2-.7-1.9-.5" stroke="white" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
        )}
      </div>
      {/* Scanning line (only in scanning phase) */}
      {phase === "scanning" && (
        <div style={{
          position:"absolute", left:4, right:4, height:2,
          background:"linear-gradient(90deg, transparent, rgba(31,237,147,0.9), transparent)",
          borderRadius:1,
          animation:"scanLine 1.2s ease-in-out infinite",
        }} />
      )}
    </div>
  );
}

function Step6({ total, selectedDate, selectedTime, adults, children, seniors, onPay, onBack }: {
  total: number;
  selectedDate: string;
  selectedTime: string;
  adults: number;
  children: number;
  seniors: number;
  onPay: (method: PayMethod) => void;
  onBack: () => void;
}) {
  const [selected, setSelected] = useState<PayMethod>("apple");
  const [paying, setPaying] = useState(false);
  const [facePhase, setFacePhase] = useState<"scanning"|"success">("scanning");
  const [cardNum, setCardNum] = useState("4242 4242 4242 4242");
  const [expiry, setExpiry] = useState("12/28");
  const [cvv, setCvv] = useState("123");
  const [showCvv, setShowCvv] = useState(false);

  const walletPoints = 1240;
  const walletSAR   = (walletPoints * 0.05).toFixed(2);

  const d = new Date(selectedDate + "T00:00:00");
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dateStr = `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  const totalGuests = adults + children + seniors;
  const guestStr = `${totalGuests} Guest${totalGuests !== 1 ? "s" : ""}`;

  const handlePay = () => {
    if (selected === "apple") {
      setPaying(true);
      setFacePhase("scanning");
      setTimeout(() => setFacePhase("success"), 1600);
      setTimeout(() => { setPaying(false); onPay(selected); }, 2800);
    } else {
      onPay(selected);
    }
  };

  return (
    <div className="flex flex-col h-full" style={{ background: BG }}>
      <StepHeader title="Payment" subtitle="Step 6 — Choose payment method" onBack={onBack} />

      {/* Apple Pay processing overlay — bottom sheet style */}
      {paying && (
        <div
          className="absolute inset-0 z-50 flex flex-col justify-end"
          style={{ background: "rgba(0,0,0,0.45)" }}
          aria-live="assertive"
          aria-label={facePhase === "scanning" ? "Authenticating with Face ID" : "Payment authorised"}
        >
          {/* Bottom sheet */}
          <div style={{ background: "#F5F6FA", borderRadius: "20px 20px 0 0", overflow: "hidden", animation: "slideUp 0.32s cubic-bezier(0.32,0.72,0,1)" }}>

            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div style={{ width: 36, height: 4, borderRadius: 2, background: "#D1D4D4" }} />
            </div>

            {/* Row 1 — Booking info */}
            <div className="flex items-center gap-3 px-5 py-4" style={{ borderBottom: "1px solid #E5E7EB" }}>
              <div className="flex items-center justify-center shrink-0"
                style={{ width: 52, height: 52, borderRadius: 12, background: BLUE }} aria-hidden="true">
                <MapPin size={22} color="white" strokeWidth={2} />
              </div>
              <div className="flex-1 min-w-0">
                <p style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: 0 }}>Visit Booking</p>
                <p style={{ fontSize: 13, color: "#6B7280", margin: "2px 0 0" }}>Smart Park · Zone B</p>
              </div>
              <div className="text-right shrink-0">
                <p style={{ fontSize: 11, color: "#9CA3AF", margin: "0 0 2px" }}>Amount</p>
                <p className="inline-flex items-center gap-1" style={{ fontSize: 20, fontWeight: 800, color: BLUE, margin: 0 }}>
                  <SARSymbol size={14} color={BLUE} />
                  {total}.00
                </p>
              </div>
            </div>

            {/* Row 2 — Card info */}
            <div className="flex items-center gap-3 px-5 py-4" style={{ borderBottom: "1px solid #E5E7EB" }}>
              <div className="flex items-center justify-center shrink-0"
                style={{ width: 52, height: 36, borderRadius: 8, background: BLUE }} aria-hidden="true">
                <span style={{ fontSize: 13, fontWeight: 900, color: "white", letterSpacing: "0.5px" }}>VISA</span>
              </div>
              <div className="flex-1 min-w-0">
                <p style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: 0 }}>Visa •••• 4242</p>
                <p style={{ fontSize: 13, color: "#6B7280", margin: "2px 0 0" }}>Debit · Apple Wallet</p>
              </div>
              <ChevronRight size={18} color="#9CA3AF" aria-hidden="true" />
            </div>

            {/* Face ID scanner */}
            <div className="flex flex-col items-center gap-3 py-8">
              <div className="relative flex items-center justify-center" style={{ width: 90, height: 90 }}>
                {/* Corner brackets */}
                {[
                  { top: 0, left: 0, borderTop: `3px solid ${BLUE}`, borderLeft: `3px solid ${BLUE}` },
                  { top: 0, right: 0, borderTop: `3px solid ${BLUE}`, borderRight: `3px solid ${BLUE}` },
                  { bottom: 0, left: 0, borderBottom: `3px solid ${BLUE}`, borderLeft: `3px solid ${BLUE}` },
                  { bottom: 0, right: 0, borderBottom: `3px solid ${BLUE}`, borderRight: `3px solid ${BLUE}` },
                ].map((s, i) => (
                  <div key={i} style={{ position: "absolute", width: 18, height: 18, borderRadius: 3, ...s }} />
                ))}
                {/* Face icon */}
                <div style={{ position: "relative", zIndex: 1 }}>
                  {facePhase === "success" ? (
                    <Check size={36} color={MINT} strokeWidth={3} />
                  ) : (
                    <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
                      <circle cx="9" cy="10" r="1.2" fill={BLUE} />
                      <circle cx="15" cy="10" r="1.2" fill={BLUE} />
                      <path d="M12 10.5v2" stroke={BLUE} strokeWidth="1.3" strokeLinecap="round" />
                      <path d="M9.5 15.5c.7.8 4.3.8 5 0" stroke={BLUE} strokeWidth="1.3" strokeLinecap="round" />
                      <path d="M7.5 8.2c.5-.5 1.2-.7 1.9-.5" stroke={BLUE} strokeWidth="1.1" strokeLinecap="round" />
                      <path d="M16.5 8.2c-.5-.5-1.2-.7-1.9-.5" stroke={BLUE} strokeWidth="1.1" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
                {/* Scanning line */}
                {facePhase === "scanning" && (
                  <div style={{
                    position: "absolute", left: 4, right: 4, height: 2,
                    background: `linear-gradient(90deg, transparent, ${BLUE}, transparent)`,
                    borderRadius: 1, animation: "scanLine 1.2s ease-in-out infinite",
                  }} />
                )}
              </div>
              <p style={{ fontSize: 15, fontWeight: 600, color: facePhase === "success" ? "#10774A" : "#374151", margin: 0, transition: "color 0.4s" }}>
                {facePhase === "scanning" ? "Scanning Face ID..." : "Payment Authorised ✓"}
              </p>
            </div>

            <style>{`
              @keyframes scanLine {
                0%   { top: 6px; opacity: 0; }
                10%  { opacity: 1; }
                90%  { opacity: 1; }
                100% { top: calc(100% - 8px); opacity: 0; }
              }
              @keyframes slideUp {
                from { transform: translateY(100%); }
                to   { transform: translateY(0); }
              }
            `}</style>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto no-scrollbar" style={{ padding: "6px 16px 8px" }}>

        {/* ── Booking info card ─────────────────────── */}
        <div style={{ background:"white", borderRadius:7, border:"1.5px solid #E5E7EB", marginBottom:10, overflow:"hidden" }}>
          <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom:"1px solid #F3F4F6" }}>
            <div className="flex items-center gap-2">
              <MapPin size={15} color={BLUE} strokeWidth={2} aria-hidden="true" />
              <span style={{ fontSize:15, fontWeight:700, color:"#111827" }}>Smart Park</span>
            </div>
            <div style={{ background:"#1FED93", borderRadius:20, padding:"3px 10px" }}>
              <span style={{ fontSize:11, fontWeight:700, color:BLUE }}>Zone B · Green</span>
            </div>
          </div>
          <div className="px-4 py-2">
            <span style={{ fontSize:12, color:"#6B7280" }}>Zone B — Rose Garden, Gate A</span>
          </div>
        </div>

        {/* ── Visit details grid card ───────────────── */}
        <div style={{ background:"white", borderRadius:7, border:"1.5px solid #E5E7EB", marginBottom:10 }}>
          <div className="grid grid-cols-2" style={{ borderBottom:"1px solid #F3F4F6" }}>
            <div className="px-4 py-3" style={{ borderRight:"1px solid #F3F4F6" }}>
              <p style={{ fontSize:11, color:"#9CA3AF", margin:"0 0 2px" }}>Date</p>
              <p style={{ fontSize:14, fontWeight:600, color:"#111827", margin:0 }}>{dateStr}</p>
            </div>
            <div className="px-4 py-3">
              <p style={{ fontSize:11, color:"#9CA3AF", margin:"0 0 2px" }}>Time</p>
              <p style={{ fontSize:14, fontWeight:600, color:"#111827", margin:0 }}>{selectedTime}</p>
            </div>
          </div>
          <div className="grid grid-cols-2" style={{ borderBottom:"1px solid #F3F4F6" }}>
            <div className="px-4 py-3" style={{ borderRight:"1px solid #F3F4F6" }}>
              <p style={{ fontSize:11, color:"#9CA3AF", margin:"0 0 2px" }}>Duration</p>
              <p style={{ fontSize:14, fontWeight:600, color:"#111827", margin:0 }}>Full Day</p>
            </div>
            <div className="px-4 py-3">
              <p style={{ fontSize:11, color:"#9CA3AF", margin:"0 0 2px" }}>Zone</p>
              <p style={{ fontSize:14, fontWeight:600, color:"#111827", margin:0 }}>Zone B · Green</p>
            </div>
          </div>
          <div className="grid grid-cols-2">
            <div className="px-4 py-3" style={{ borderRight:"1px solid #F3F4F6" }}>
              <p style={{ fontSize:11, color:"#9CA3AF", margin:"0 0 2px" }}>Guests</p>
              <p style={{ fontSize:14, fontWeight:600, color:"#111827", margin:0 }}>{guestStr}</p>
            </div>
            <div className="px-4 py-3">
              <p style={{ fontSize:11, color:"#9CA3AF", margin:"0 0 2px" }}>Entry</p>
              <p style={{ fontSize:14, fontWeight:600, color:"#111827", margin:0 }}>Gate A</p>
            </div>
          </div>
        </div>

        {/* ── Fee breakdown card ───────────────────── */}
        <div style={{ background:"white", borderRadius:7, border:"1.5px solid #E5E7EB", marginBottom:16 }}>
          <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom:"1px solid #F3F4F6" }}>
            <span style={{ fontSize:13, color:"#6B7280" }}>Activities &amp; services</span>
            <span className="inline-flex items-center gap-1" style={{ fontSize:13, fontWeight:600, color:"#111827" }}>
              <SARSymbol size={11} color="#111827" />
              {total}.00
            </span>
          </div>
          <div className="flex items-center justify-between px-4 py-3">
            <span style={{ fontSize:15, fontWeight:700, color:"#111827" }}>Total</span>
            <span className="inline-flex items-center gap-1" style={{ fontSize:18, fontWeight:800, color:BLUE }}>
              <SARSymbol size={14} color={BLUE} />
              {total}.00
            </span>
          </div>
        </div>

        {/* ── Payment Method label ─────────────────── */}
        <p style={{ fontSize:11, fontWeight:700, color:"#6B7280", letterSpacing:"0.8px", textTransform:"uppercase", margin:"0 0 10px 2px" }}>
          Payment Method
        </p>

        {/* ── single-row payment tiles ─────────────── */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          {/* Apple Pay tile */}
          <button
            type="button"
            onClick={() => setSelected("apple")}
            aria-pressed={selected === "apple"}
            className="flex flex-col items-center justify-center gap-2"
            style={selected === "apple"
              ? { height: 88, borderRadius: 7, cursor: "pointer", background: "#EDEFFE", border: `1.5px solid ${BLUE}`, boxShadow: "0 4px 16px rgba(0,16,129,0.12)", transition: "all 0.2s" }
              : { height: 88, borderRadius: 7, cursor: "pointer", background: "white", border: "1.5px solid #E5E7EB", transition: "all 0.2s" }
            }
          >
            <AppleLogo size={24} color={selected === "apple" ? BLUE : "#6B7280"} />
            <span style={{ fontSize: 11, fontWeight: 700, color: selected === "apple" ? BLUE : "#6B7280" }}>
              Apple Pay
            </span>
          </button>

          {/* Credit Card tile */}
          <button
            type="button"
            onClick={() => setSelected("card")}
            aria-pressed={selected === "card"}
            className="flex flex-col items-center justify-center gap-2"
            style={selected === "card"
              ? { height: 88, borderRadius: 7, cursor: "pointer", background: "#EDEFFE", border: `1.5px solid ${BLUE}`, boxShadow: "0 4px 16px rgba(0,16,129,0.12)", transition: "all 0.2s" }
              : { height: 88, borderRadius: 7, cursor: "pointer", background: "white", border: "1.5px solid #E5E7EB", transition: "all 0.2s" }
            }
          >
            <CreditCard size={24} color={selected === "card" ? BLUE : "#9CA3AF"} strokeWidth={1.8} />
            <span style={{ fontSize: 11, fontWeight: 700, color: selected === "card" ? BLUE : "#6B7280" }}>
              Credit Card
            </span>
          </button>
          {/* Park Wallet tile */}
          <button
            type="button"
            onClick={() => setSelected("wallet")}
            aria-pressed={selected === "wallet"}
            className="flex flex-col items-center justify-center gap-1"
            style={selected === "wallet"
              ? { height: 88, borderRadius: 7, cursor: "pointer", background: "#EDEFFE", border: `1.5px solid ${BLUE}`, boxShadow: "0 4px 16px rgba(0,16,129,0.12)", transition: "all 0.2s" }
              : { height: 88, borderRadius: 7, cursor: "pointer", background: "white", border: "1.5px solid #E5E7EB", transition: "all 0.2s" }
            }
          >
            <Coins size={22} color={selected === "wallet" ? BLUE : "#6B7280"} strokeWidth={1.8} />
            <span style={{ fontSize: 11, fontWeight: 700, color: selected === "wallet" ? BLUE : "#6B7280" }}>Park Wallet</span>
            <span className="inline-flex items-center gap-1" style={{
              fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 999,
              color: parseFloat(walletSAR) >= total ? "#10774A" : "#D32F2F",
              background: parseFloat(walletSAR) >= total ? "#E6FDF4" : "#FDECEA",
            }}>
              <SARSymbol size={9} color={parseFloat(walletSAR) >= total ? "#10774A" : "#D32F2F"} />
              {walletSAR}
            </span>
          </button>
        </div>

        {/* Card input fields */}
        {selected === "card" && (
          <div className="flex flex-col gap-3 mb-3">
            <div>
              <p style={{ color: "#59595C", fontFamily: "Inter, sans-serif", fontSize: 13, marginBottom: 6 }}>Card number</p>
              <div className="flex items-center gap-3 px-4 h-12 rounded-2xl" style={{ background: "white", border: "1px solid #E6E8E8" }}>
                <CreditCard size={16} color="#A3A3A8" />
                <input
                  className="flex-1 bg-transparent outline-none tracking-widest"
                  style={{ color: "#212121", fontFamily: "Inter, sans-serif", fontSize: 14 }}
                  value={cardNum}
                  onChange={(e) => setCardNum(e.target.value)}
                  maxLength={19}
                  placeholder="0000 0000 0000 0000"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <p style={{ color: "#59595C", fontFamily: "Inter, sans-serif", fontSize: 13, marginBottom: 6 }}>Expiry</p>
                <input
                  className="w-full px-4 h-12 rounded-2xl outline-none"
                  style={{ background: "white", border: "1px solid #E6E8E8", color: "#212121", fontFamily: "Inter, sans-serif", fontSize: 14 }}
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  placeholder="MM/YY"
                  maxLength={5}
                />
              </div>
              <div>
                <p style={{ color: "#59595C", fontFamily: "Inter, sans-serif", fontSize: 13, marginBottom: 6 }}>CVV</p>
                <div className="flex items-center gap-2 px-4 h-12 rounded-2xl" style={{ background: "white", border: "1px solid #E6E8E8" }}>
                  <input
                    className="flex-1 bg-transparent outline-none"
                    style={{ color: "#212121", fontFamily: "Inter, sans-serif", fontSize: 14 }}
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    maxLength={4}
                    type={showCvv ? "text" : "password"}
                    placeholder="···"
                  />
                  <button type="button" onClick={() => setShowCvv(!showCvv)} aria-label={showCvv ? "Hide CVV" : "Show CVV"}>
                    {showCvv ? <EyeOff size={14} color="#A3A3A8" /> : <Eye size={14} color="#A3A3A8" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Face ID / Touch ID hint */}
        {selected === "apple" && (
          <div className="flex items-center gap-3 px-4 py-3"
            style={{ background: "#EDEFFE", borderRadius: 14, border: "1px solid #E6E8E8" }}>
            <AppleLogo size={18} color={BLUE} />
            <p style={{ fontSize: 13, color: "#374151", margin: 0, lineHeight: 1.5 }}>
              Authenticate with Face ID or Touch ID to complete payment
            </p>
          </div>
        )}

        {/* Park Wallet fingerprint hint */}
        {selected === "wallet" && (
          <div className="flex items-center gap-3 px-4 py-3"
            style={{ background: "white", borderRadius: 7, border: "1.5px solid #E5E7EB" }}>
            <Fingerprint size={18} color={BLUE} />
            <p style={{ fontSize: 13, color: "#374151", margin: 0, lineHeight: 1.5 }}>
              Tap fingerprint sensor to confirm wallet payment
            </p>
          </div>
        )}

      </div>

      {/* ── Sticky pay button ─────────────────────── */}
      <div className="px-4 pb-5 pt-3 shrink-0"
        style={{ background: "white", borderTop: "1px solid #E5E7EB", boxShadow: "0 -4px 16px rgba(0,0,0,0.07)" }}>
        <StepDots step={6} total={TOTAL_STEPS} />
        {selected === "apple" ? (
          <button type="button" onClick={handlePay} aria-label={`Pay ${total}.00 with Apple Pay`}
            className="w-full flex items-center justify-center gap-2"
            style={{ height: 54, background: "#000", border: "none", borderRadius: 7, cursor: "pointer",
              boxShadow: "0 4px 16px rgba(0,0,0,0.25)" }}>
            <AppleLogo size={20} color="white" />
            <span style={{ fontSize: 17, fontWeight: 600, color: "white",
              fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif", letterSpacing: "-0.1px" }}>
              Pay
            </span>
            <span className="inline-flex items-center gap-1" style={{ color: "rgba(255,255,255,0.75)", fontSize: 15 }}>
              <SARSymbol size={12} color="rgba(255,255,255,0.75)" />
              {total}.00
            </span>
          </button>
        ) : selected === "card" ? (
          <button type="button" onClick={handlePay}
            className="w-full flex items-center justify-center gap-2"
            style={{ height: 54, background: BLUE, border: "none", borderRadius: 7, cursor: "pointer" }}>
            <CreditCard size={18} color="white" />
            <span className="inline-flex items-center gap-1" style={{ fontSize: 16, fontWeight: 700, color: "white", fontFamily: "Inter, sans-serif" }}>
              Pay <SARSymbol size={14} color="white" /> {total}.00
            </span>
          </button>
        ) : (
          <button type="button" onClick={handlePay}
            className="w-full flex items-center justify-center gap-2"
            style={{ height: 54, background: BLUE, border: "none", borderRadius: 7, cursor: "pointer" }}>
            <Coins size={18} color="white" />
            <span className="inline-flex items-center gap-1" style={{ fontSize: 16, fontWeight: 700, color: "white", fontFamily: "Inter, sans-serif" }}>
              Pay <SARSymbol size={14} color="white" /> {total}.00 from Wallet
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   STEP 7 — You're All Set!
════════════════════════════════════════════════════════════ */
function Step7({ bookingRef, payMethod, total, onHome }: {
  bookingRef: string; payMethod: PayMethod; total: number; onHome: () => void;
}) {
  const payLabel = { apple:"Apple Pay", card:"Credit Card", wallet:"Park Wallet" }[payMethod];

  return (
    <div className="flex flex-col h-full" style={{ background:BG }}>

      {/* ── Scrollable content ── */}
      <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col items-center px-6 text-center" style={{ paddingTop: 32 }}>
        {/* Hero moment image */}
        <img
          src={heroMomentImage}
          alt="Hero moment"
          className="mb-5"
          style={{
            width: 180,
            maxWidth: "100%",
            height: "auto",
            objectFit: "contain",
          }}
        />

        <h1 style={{ fontSize:26, fontWeight:900, color:"#111827", margin:"0 0 6px" }}>Your Visit Is Confirmed</h1>
        <p style={{ fontSize:14, color:"#6B7280", margin:"0 0 24px", lineHeight:1.6 }}>
          Booking complete. Payment was successful and your plan is now ready to use at the park entrance.
        </p>

        {/* Payment receipt card */}
        <div className="w-full mb-4 overflow-hidden"
          style={{ background:"white", borderRadius:7, border:"1.5px solid #E5E7EB",
            boxShadow:"0 4px 16px rgba(0,0,0,0.06)" }}>
          <div className="px-5 py-4" style={{ borderBottom:"1px solid #F3F4F6" }}>
            <p style={{ fontSize:10, fontWeight:700, color:"#9CA3AF", letterSpacing:"1px", margin:"0 0 4px", textTransform:"uppercase" }}>Reference Number</p>
            <p style={{ fontSize:22, fontWeight:900, color:BLUE, margin:0, letterSpacing:"2px" }}>{bookingRef}</p>
          </div>
          <div className="flex items-center justify-between px-5 py-3" style={{ borderBottom:"1px solid #F3F4F6" }}>
            <span style={{ fontSize:13, color:"#6B7280" }}>Paid Total</span>
            <span className="inline-flex items-center gap-1" style={{ fontSize:14, fontWeight:800, color:"#22C55E" }}>
              <SARSymbol size={11} color="#22C55E" />
              {total}.00
            </span>
          </div>
          <div className="flex items-center justify-between px-5 py-3">
            <span style={{ fontSize:13, color:"#6B7280" }}>Payment Method</span>
            <div className="flex items-center gap-1.5">
              {payMethod === "apple" && <AppleLogo size={13} color="#000" />}
              {payMethod === "card"   && <CreditCard size={13} color={BLUE} />}
              {payMethod === "wallet" && <Coins size={13} color={BLUE} />}
              <span style={{ fontSize:13, fontWeight:700, color:"#111827" }}>{payLabel}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Sticky footer — action buttons ── */}
      <div className="px-5 pb-5 pt-3 shrink-0"
        style={{ background:"white", borderTop:"1px solid #E5E7EB", boxShadow:"0 -4px 16px rgba(0,0,0,0.07)" }}>
        <StepDots step={7} total={TOTAL_STEPS} />
        <button type="button"
          className="w-full flex items-center justify-center gap-2 mb-2"
          style={{ height:52, background:BLUE, border:"none", borderRadius:7, cursor:"pointer" }}>
          <CalendarPlus size={18} color="white" />
          <span style={{ fontSize:15, fontWeight:700, color:"white" }}>Add Visit to Calendar</span>
        </button>
        <div className="grid grid-cols-2 gap-2">
          <button type="button"
            className="flex items-center justify-center gap-2"
            style={{ height:46, background:"white", border:"1.5px solid #E5E7EB", borderRadius:7, cursor:"pointer" }}>
            <Share2 size={15} color={BLUE} />
            <span style={{ fontSize:14, fontWeight:600, color:BLUE }}>Share Booking</span>
          </button>
          <button type="button" onClick={onHome}
            className="flex items-center justify-center gap-2"
            style={{ height:46, background:"white", border:"1.5px solid #E5E7EB", borderRadius:7, cursor:"pointer" }}>
            <Home size={15} color={BLUE} />
            <span style={{ fontSize:14, fontWeight:600, color:BLUE }}>Go to Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════
   MAIN — PlanVisitScreen
════════════════════════════════════════════════════════════ */
export function PlanVisitScreen() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [selectedDate, setSelectedDate] = useState(DATE_RANGE[2].key);
  const [selectedTime, setSelectedTime] = useState("9:00 AM");
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);
  const toggleActivity = (id: string) =>
    setSelectedActivities(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev, id]);
  const [adults, setAdults]     = useState(2);
  const [children, setChildren] = useState(0);
  const [seniors, setSeniors]   = useState(0);
  const [transport, setTransport]     = useState("drive");
  const [parkingSpot, setParkingSpot] = useState("park3");
  const [payMethod, setPayMethod]     = useState<PayMethod>("apple");

  const total = selectedActivities.reduce((sum, id) => {
    return sum + (ACTIVITIES.find(a=>a.id===id)?.price ?? 0);
  }, 0);

  const bookingRef = `KSP-${Math.random().toString(36).slice(2,8).toUpperCase()}`;

  const next = () => setStep(s => Math.min(7, s+1));
  const prev = () => step > 1 ? setStep(s => s-1) : navigate(-1);

  if (step === 1) return <Step1 selectedDate={selectedDate} setSelectedDate={setSelectedDate} selectedTime={selectedTime} setSelectedTime={setSelectedTime} onNext={next} onBack={prev} />;
  if (step === 2) return <Step2 selected={selectedActivities} toggle={toggleActivity} onNext={next} onBack={prev} />;
  if (step === 3) return <Step3 adults={adults} setAdults={setAdults} children={children} setChildren={setChildren} seniors={seniors} setSeniors={setSeniors} onNext={next} onBack={prev} />;
  if (step === 4) return <Step4 transport={transport} setTransport={setTransport} parkingSpot={parkingSpot} setParkingSpot={setParkingSpot} onNext={next} onBack={prev} />;
  if (step === 5) return <Step5 selectedDate={selectedDate} selectedTime={selectedTime} selectedActivities={selectedActivities} adults={adults} children={children} seniors={seniors} transport={transport} parkingSpot={parkingSpot} total={total} onConfirm={next} onBack={prev} />;
  if (step === 6) return (
    <Step6
      total={total}
      selectedDate={selectedDate}
      selectedTime={selectedTime}
      adults={adults}
      children={children}
      seniors={seniors}
      onPay={(method) => { setPayMethod(method); next(); }}
      onBack={prev}
    />
  );
  return <Step7 bookingRef={bookingRef} payMethod={payMethod} total={total} onHome={() => navigate("/")} />;
}
