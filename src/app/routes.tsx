/**
 * routes.tsx — Smart Park App routing
 * All main tabs (Home, Map, Events, Profile) share the bottom nav.
 * Sub-routes (emergency flow) hide the nav.
 */

import { createBrowserRouter, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { HomeScreen }    from "./pages/HomeScreen";
import { EmergencyScreen } from "./pages/EmergencyScreen";
import { LostChildForm } from "./pages/LostChildForm";
import { EmergencyIncidentForm } from "./pages/EmergencyIncidentForm";
import { AlertSentScreen } from "./pages/AlertSentScreen";
import { ExploreScreen } from "./pages/ExploreScreen";
import { PlaceJourneyScreen } from "./pages/PlaceJourneyScreen";
import { MapScreen } from "./pages/MapScreen";
import { PlanVisitScreen } from "./pages/PlanVisitScreen";
import { NavigationScreen } from "./pages/NavigationScreen";
import { ParkingScreen } from "./pages/ParkingScreen";
import { Park3ReservationFlow } from "./pages/Park3ReservationFlow";
import { FindMyCarFlow } from "./pages/FindMyCarFlow";
import { ChildFoundScreen } from "./pages/ChildFoundScreen";
import { ChildReunionScreen } from "./pages/ChildReunionScreen";
import { TransportSelectionScreen } from "./pages/TransportSelectionScreen";
import { TransportDestinationScreen } from "./pages/TransportDestinationScreen";
import { TransportBookingScreen } from "./pages/TransportBookingScreen";
import { TransportTrackingScreen } from "./pages/TransportTrackingScreen";
import { FoodScreen } from "./pages/FoodScreen";
import { FoodCartScreen } from "./pages/FoodCartScreen";
import { FoodCheckoutScreen } from "./pages/FoodCheckoutScreen";
import { FoodOrderConfirmationScreen } from "./pages/FoodOrderConfirmationScreen";
import { TicketsHomeScreen } from "./pages/TicketsHomeScreen";
import { TicketBrowseScreen } from "./pages/TicketBrowseScreen";
import { TicketDetailScreen } from "./pages/TicketDetailScreen";
import { TicketSelectionScreen } from "./pages/TicketSelectionScreen";
import { TicketCheckoutScreen } from "./pages/TicketCheckoutScreen";
import { TicketSuccessScreen } from "./pages/TicketSuccessScreen";
import { MyTicketsScreen } from "./pages/MyTicketsScreen";
import { TicketQRScreen } from "./pages/TicketQRScreen";
import {
  JourneyArrivalScreen,
  JourneyDestinationCameraScreen,
  JourneyDestinationScreen,
  PlaceDestinationScreen,
} from "./pages/MigratedJourneyRoutes";
import { PhoneShell }    from "./components/PhoneShell";
import { CalendarDays, User, Bell, Settings, ChevronRight, Clock3, MapPin, Users, Ticket, ArrowLeft } from "lucide-react";
import { RiyalSign } from "./components/RiyalSign";

type EventItem = {
  id: string;
  day: string;
  month: string;
  title: string;
  time: string;
  zone: string;
  duration: string;
  audience: string;
  entry: "Included" | number;
  image: string;
  badge: string;
  dateLabel: string;
  description: string;
};

const events: EventItem[] = [
  {
    id: "riyadh-garden-oasis",
    day: "20",
    month: "JUN",
    title: "Riyadh Garden Oasis",
    time: "10:00 PM",
    zone: "Zone A",
    duration: "90 min",
    audience: "All visitors",
    entry: "Included",
    image: "https://images.unsplash.com/photo-1470509037663-253afd7f0f51?auto=format&fit=crop&w=1200&q=80",
    badge: "Tonight",
    dateLabel: "Jun 20, 2026",
    description: "A live nighttime garden show with synchronized lighting, music, and fountain choreography.",
  },
  {
    id: "cultural-heritage-night",
    day: "22",
    month: "JUN",
    title: "Cultural Heritage Night",
    time: "7:00 PM",
    zone: "Zone C",
    duration: "2 hrs",
    audience: "Families",
    entry: 25,
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=80",
    badge: "Popular",
    dateLabel: "Jun 22, 2026",
    description: "Traditional performances, local crafts, and cultural showcases in the central event area.",
  },
  {
    id: "childrens-festival",
    day: "25",
    month: "JUN",
    title: "Children's Festival",
    time: "4:00 PM",
    zone: "Zone B",
    duration: "3 hrs",
    audience: "Kids + Parents",
    entry: "Included",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=80",
    badge: "Family Pick",
    dateLabel: "Jun 25, 2026",
    description: "Interactive games, themed shows, and activity zones designed for children and families.",
  },
  {
    id: "outdoor-cinema",
    day: "28",
    month: "JUN",
    title: "Outdoor Cinema",
    time: "9:00 PM",
    zone: "Zone D",
    duration: "110 min",
    audience: "12+",
    entry: 35,
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80",
    badge: "Limited Seats",
    dateLabel: "Jun 28, 2026",
    description: "Open-air screening with premium seating, surround sound, and curated food stands nearby.",
  },
];

/* ─── Events screen ───────────────────────────────────── */
function EventsScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-full" style={{ background: "#EEF0FB", fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div
        className="shrink-0 flex items-center justify-between px-5 py-4"
        style={{ background: "#001081", position: "sticky", top: 0, zIndex: 20 }}
      >
        <div>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", margin: 0 }}>Smart Park</p>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: "white", margin: 0, fontFamily: "Readex Pro, Inter, sans-serif" }}>Events</h1>
        </div>
        <button
          type="button"
          aria-label="Event notifications"
          className="flex items-center justify-center"
          style={{ width: 44, height: 44, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", cursor: "pointer", borderRadius: 7 }}
        >
          <Bell size={18} color="white" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 px-4 pt-5 pb-6">
        <p style={{ fontSize: 13, fontWeight: 700, color: "#001081", marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.9px" }}>
          June 2026 Highlights
        </p>
        <p style={{ fontSize: 12, color: "#5B647A", margin: "0 0 14px", lineHeight: 1.45 }}>
          Quick event details that matter: start time, zone, duration, and ticket info.
        </p>

        {events.map(({ id, day, month, title, time, zone, duration, audience, entry, image, badge, dateLabel }) => (
          <button
            key={title}
            type="button"
            aria-label={`${title} — ${dateLabel}, ${time}, ${zone}`}
            onClick={() => navigate(`/events/${id}`)}
            className="w-full rounded-2xl mb-4 text-left overflow-hidden transition-transform active:scale-[0.985]"
            style={{ background: "white", border: "1px solid #DDE2F7", boxShadow: "0 12px 28px rgba(0,16,129,0.10)", cursor: "pointer" }}
          >
            <div
              className="relative px-4 py-4"
              style={{
                minHeight: 114,
                backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.14) 0%, rgba(0,0,0,0.52) 100%), url(${image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: 12,
                  right: 12,
                  fontSize: 10,
                  fontWeight: 800,
                  color: "white",
                  background: "rgba(0,16,129,0.78)",
                  borderRadius: 999,
                  padding: "4px 10px",
                  letterSpacing: "0.2px",
                }}
              >
                {badge}
              </span>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 12,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(255,255,255,0.92)",
                  border: "1px solid rgba(255,255,255,0.95)",
                }}
              >
                <span style={{ fontSize: 20, fontWeight: 800, color: "#001081", lineHeight: 1 }}>{day}</span>
                <span style={{ fontSize: 9, fontWeight: 700, color: "#3A4AA8", letterSpacing: "0.5px" }}>{month}</span>
              </div>
              <p style={{ fontSize: 16, fontWeight: 800, color: "white", margin: "12px 0 0", textShadow: "0 2px 8px rgba(0,0,0,0.24)" }}>
                {title}
              </p>
            </div>

            <div className="px-4 py-3">
              <div className="flex items-center justify-between gap-2" style={{ marginBottom: 8 }}>
                <div className="inline-flex items-center gap-1.5" style={{ color: "#1F2A4F" }}>
                  <Clock3 size={13} aria-hidden="true" />
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 800 }}>{time}</p>
                </div>
                <div className="inline-flex items-center gap-1.5" style={{ color: "#4B5A8D" }}>
                  <MapPin size={12} aria-hidden="true" />
                  <p style={{ margin: 0, fontSize: 12, fontWeight: 700 }}>{zone}</p>
                </div>
              </div>

              <div className="flex items-center flex-wrap gap-1.5">
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    background: "#F4F6FF",
                    border: "1px solid #E7EAF8",
                    borderRadius: 999,
                    padding: "5px 9px",
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#2A3764",
                  }}
                >
                  <Clock3 size={11} aria-hidden="true" />
                  {duration}
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    background: "#F4F6FF",
                    border: "1px solid #E7EAF8",
                    borderRadius: 999,
                    padding: "5px 9px",
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#2A3764",
                  }}
                >
                  <Users size={11} aria-hidden="true" />
                  {audience}
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    background: entry === "Included" ? "#EAFBF2" : "#F6F7FF",
                    border: `1px solid ${entry === "Included" ? "#B8F2CF" : "#E7EAF8"}`,
                    borderRadius: 999,
                    padding: "5px 9px",
                    fontSize: 11,
                    fontWeight: 800,
                    color: entry === "Included" ? "#0C8B52" : "#1F2A4F",
                  }}
                >
                  <Ticket size={11} aria-hidden="true" />
                  {entry === "Included"
                    ? "Included"
                    : <span style={{ display: "inline-flex", alignItems: "center", gap: 2 }}><RiyalSign size={10} color="dark-green" />{entry}</span>}
                </span>
              </div>

              <div
                className="flex items-center justify-between mt-2.5"
                style={{
                  borderTop: "1px dashed #E3E7F8",
                  paddingTop: 8,
                }}
              >
                <p style={{ margin: 0, fontSize: 11, color: "#5B647A" }}>Live crowd status updates available</p>
                <span style={{ fontSize: 11, fontWeight: 800, color: "#001081" }}>Open details</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function EventDetailsScreen() {
  const navigate = useNavigate();
  const { eventId } = useParams();
  const event = events.find(item => item.id === eventId);

  if (!event) {
    return (
      <div className="flex flex-col min-h-full px-4 py-6" style={{ background: "#EEF0FB", fontFamily: "Inter, sans-serif" }}>
        <button
          type="button"
          onClick={() => navigate("/events")}
          className="self-start mb-4"
          style={{ minHeight: 40, minWidth: 90, borderRadius: 8, border: "1px solid #D1D5DB", background: "white", fontWeight: 700, cursor: "pointer" }}
        >
          Back
        </button>
        <p style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#1F2A4F" }}>Event not found.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full" style={{ background: "#EEF0FB", fontFamily: "Inter, sans-serif" }}>
      <div className="relative shrink-0" style={{ height: 268, overflow: "hidden" }}>
        <img
          src={event.image}
          alt={event.title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(0,16,129,0.52) 0%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0.68) 100%)",
          }}
        />

        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex items-center justify-center"
          style={{
            position: "absolute",
            top: 16,
            left: 16,
            width: 44,
            height: 44,
            background: "rgba(0,0,0,0.36)",
            border: "1px solid rgba(255,255,255,0.35)",
            cursor: "pointer",
            borderRadius: 7,
          }}
        >
          <ArrowLeft size={20} color="white" aria-hidden="true" />
        </button>

        <span
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            fontSize: 11,
            fontWeight: 800,
            color: "white",
            background: "rgba(0,16,129,0.75)",
            borderRadius: 999,
            padding: "6px 10px",
          }}
        >
          {event.badge}
        </span>

        <div style={{ position: "absolute", left: 16, right: 16, bottom: 16 }}>
          <p style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "white", lineHeight: 1.25 }}>
            {event.title}
          </p>
          <p style={{ margin: "6px 0 0", fontSize: 13, color: "rgba(255,255,255,0.96)", lineHeight: 1.4 }}>
            {event.dateLabel} · {event.time}
          </p>
        </div>
      </div>

      <div className="flex-1 px-4 pt-4 pb-6">
        <div
          className="grid grid-cols-3 gap-2"
          style={{ marginBottom: 12 }}
        >
          {[
            { label: "Zone", value: event.zone },
            { label: "Duration", value: event.duration },
            { label: "Audience", value: event.audience },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                background: "white",
                borderRadius: 8,
                border: "1px solid #E6EAF7",
                padding: "10px 8px",
              }}
            >
              <p style={{ margin: 0, fontSize: 10, fontWeight: 700, color: "#6B7280", textTransform: "uppercase" }}>{item.label}</p>
              <p style={{ margin: "4px 0 0", fontSize: 13, fontWeight: 800, color: "#1F2A4F", lineHeight: 1.3 }}>{item.value}</p>
            </div>
          ))}
        </div>

        <section style={{ background: "white", borderRadius: 8, border: "1px solid #E6EAF7", padding: 14 }}>
          <h2 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: "#001081" }}>About this event</h2>
          <p style={{ margin: "8px 0 0", fontSize: 13, color: "#374151", lineHeight: 1.55 }}>
            {event.description}
          </p>
          <div className="flex items-center flex-wrap gap-2" style={{ marginTop: 12 }}>
            <span style={{ background: "#F4F6FF", border: "1px solid #E7EAF8", borderRadius: 999, padding: "5px 10px", fontSize: 11, fontWeight: 700, color: "#2A3764" }}>
              Live crowd updates
            </span>
            <span style={{ background: "#F4F6FF", border: "1px solid #E7EAF8", borderRadius: 999, padding: "5px 10px", fontSize: 11, fontWeight: 700, color: "#2A3764" }}>
              Route guidance available
            </span>
          </div>
        </section>

        <section style={{ marginTop: 12, background: "white", borderRadius: 8, border: "1px solid #E6EAF7", padding: 14 }}>
          <h3 style={{ margin: 0, fontSize: 14, fontWeight: 800, color: "#001081" }}>Entry</h3>
          <p style={{ margin: "8px 0 0", fontSize: 13, fontWeight: 700, color: event.entry === "Included" ? "#0C8B52" : "#1F2A4F" }}>
            {event.entry === "Included" ? "Included with your park access" : `SAR ${event.entry} per person`}
          </p>
          <button
            type="button"
            aria-label={event.entry === "Included" ? "Navigate to event" : "Get event tickets"}
            onClick={() => {
              if (event.entry === "Included") {
                navigate("/navigation", { state: { placeKey: "events-plaza", startStep: "map" } });
                return;
              }
              navigate("/tickets/browse");
            }}
            className="w-full"
            style={{
              marginTop: 12,
              minHeight: 44,
              borderRadius: 7,
              border: "none",
              background: "#001081",
              color: "white",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {event.entry === "Included" ? "Navigate to Event" : "Get Tickets"}
          </button>
        </section>
      </div>
    </div>
  );
}

/* ─── Profile screen ──────────────────────────────────── */
function ProfileScreen() {
  type ProfileSettings = {
    name: string;
    membership: string;
    zone: string;
    language: "English (EN)" | "Arabic (AR)";
    pushNotifications: boolean;
    emailNotifications: boolean;
    highContrast: boolean;
    largeText: boolean;
    biometricLock: boolean;
  };

  const SETTINGS_KEY = "smartpark.profile.settings.v1";
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [settings, setSettings] = useState<ProfileSettings>({
    name: "Ahmed Al-Rashid",
    membership: "Park Member",
    zone: "Zone B",
    language: "English (EN)",
    pushNotifications: true,
    emailNotifications: true,
    highContrast: false,
    largeText: false,
    biometricLock: false,
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<ProfileSettings>;
      setSettings(prev => ({ ...prev, ...parsed }));
    } catch {
      // no-op: fallback to defaults
    }
  }, []);

  const saveSettings = () => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1300);
  };

  const menuItems = [
    { label: "My Visits",        sub: "3 visits this month", onClick: () => {} },
    { label: "Saved Places",     sub: "12 saved locations", onClick: () => {} },
    { label: "Rewards & Points", sub: "1,240 pts earned", onClick: () => {} },
    { label: "Notifications",    sub: `${settings.pushNotifications ? "Push" : "No push"} & ${settings.emailNotifications ? "email" : "no email"}`, onClick: () => setSettingsOpen(true) },
    { label: "Language",         sub: settings.language, onClick: () => setSettingsOpen(true) },
    { label: "Accessibility",    sub: `${settings.highContrast ? "High contrast" : "Default"} · ${settings.largeText ? "Large text" : "Standard text"}`, onClick: () => setSettingsOpen(true) },
    { label: "Help & Support",   sub: "FAQs, contact us", onClick: () => {} },
  ];

  return (
    <div className="flex flex-col min-h-full" style={{ background: "#F0F2FA", fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div
        className="shrink-0"
        style={{ background: "linear-gradient(135deg, #001081 0%, #525DC1 100%)", position: "sticky", top: 0, zIndex: 20 }}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <div>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", margin: 0 }}>Smart Park</p>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: "white", margin: 0, fontFamily: "Readex Pro, Inter, sans-serif" }}>Profile</h1>
          </div>
          <button
            type="button"
            aria-label="Account settings"
            onClick={() => setSettingsOpen(true)}
            className="flex items-center justify-center"
            style={{ width: 44, height: 44, background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", cursor: "pointer", borderRadius: 7 }}
          >
            <Settings size={18} color="white" aria-hidden="true" />
          </button>
        </div>

        {/* Avatar row */}
        <div className="flex items-center gap-4 px-5 pb-6">
          <div
            className="flex items-center justify-center rounded-full"
            style={{ width: 60, height: 60, background: "#1FED93", flexShrink: 0 }}
            aria-hidden="true"
          >
            <User size={28} color="#001081" />
          </div>
          <div>
            <p style={{ fontSize: 16, fontWeight: 700, color: "white", margin: 0 }}>{settings.name}</p>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", margin: "2px 0 0" }}>{settings.membership} · {settings.zone}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 pt-5 pb-6">
        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { value: "1,240", label: "Points" },
            { value: "3",     label: "Visits" },
            { value: "12",    label: "Saved" },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="rounded-2xl flex flex-col items-center py-4"
              style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid #F0F2FA" }}
            >
              <span style={{ fontSize: 22, fontWeight: 800, color: "#001081" }}>{value}</span>
              <span style={{ fontSize: 11, color: "#6B7280" }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Menu items */}
        <div className="rounded-2xl overflow-hidden" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid #F0F2FA" }}>
          {menuItems.map(({ label, sub, onClick }, i) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={onClick}
              className="w-full flex items-center justify-between px-4 text-left"
              style={{
                minHeight: 56,
                cursor: "pointer",
                background: "transparent",
                border: "none",
                borderTop: i > 0 ? "1px solid #F0F2FA" : "none",
              }}
            >
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: "#212121", margin: 0 }}>{label}</p>
                <p style={{ fontSize: 11, color: "#9CA3AF", margin: "1px 0 0" }}>{sub}</p>
              </div>
              <ChevronRight size={16} color="#C2C7E9" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      {/* Settings panel */}
      {settingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Profile settings"
          className="absolute inset-0 z-50"
          style={{ background: "rgba(0,0,0,0.35)" }}
          onClick={(e) => { if (e.target === e.currentTarget) setSettingsOpen(false); }}
        >
          <div
            className="absolute bottom-0 left-0 right-0"
            style={{
              background: "white",
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              maxHeight: "82%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                paddingTop: 8,
                paddingBottom: 2,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 44,
                  height: 5,
                  borderRadius: 999,
                  background: "#D1D5DB",
                }}
              />
            </div>

            <div className="px-5 py-4" style={{ borderBottom: "1px solid #EEF0FB", flexShrink: 0 }}>
              <p style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#001081", fontFamily: "Readex Pro, Inter, sans-serif" }}>Settings</p>
              <p style={{ margin: "2px 0 0", fontSize: 12, color: "#6B7280" }}>Functional prototype — values persist locally</p>
            </div>

            <div className="px-5 py-4 flex flex-col gap-4" style={{ overflowY: "auto", flex: 1, minHeight: 0 }}>
              <div>
                <p style={{ margin: "0 0 6px", fontSize: 12, fontWeight: 700, color: "#6B7280", textTransform: "uppercase" }}>Profile</p>
                <div className="grid gap-2">
                  <input value={settings.name} onChange={(e) => setSettings(s => ({ ...s, name: e.target.value }))} style={{ height: 42, border: "1px solid #D1D5DB", borderRadius: 8, padding: "0 12px", fontSize: 14 }} />
                  <input value={settings.membership} onChange={(e) => setSettings(s => ({ ...s, membership: e.target.value }))} style={{ height: 42, border: "1px solid #D1D5DB", borderRadius: 8, padding: "0 12px", fontSize: 14 }} />
                  <input value={settings.zone} onChange={(e) => setSettings(s => ({ ...s, zone: e.target.value }))} style={{ height: 42, border: "1px solid #D1D5DB", borderRadius: 8, padding: "0 12px", fontSize: 14 }} />
                </div>
              </div>

              <div>
                <p style={{ margin: "0 0 6px", fontSize: 12, fontWeight: 700, color: "#6B7280", textTransform: "uppercase" }}>Language</p>
                <div className="flex gap-2">
                  {(["English (EN)", "Arabic (AR)"] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setSettings(s => ({ ...s, language: lang }))}
                      style={{
                        flex: 1,
                        height: 40,
                        borderRadius: 8,
                        border: settings.language === lang ? "2px solid #001081" : "1px solid #D1D5DB",
                        background: settings.language === lang ? "#EEF0FB" : "white",
                        color: "#001081",
                        fontWeight: 700,
                        fontSize: 13,
                      }}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {[
                { key: "pushNotifications", label: "Push notifications" },
                { key: "emailNotifications", label: "Email notifications" },
                { key: "highContrast", label: "High contrast mode" },
                { key: "largeText", label: "Large text" },
                { key: "biometricLock", label: "Biometric lock" },
              ].map(({ key, label }) => {
                const enabled = settings[key as keyof ProfileSettings] as boolean;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSettings(s => ({ ...s, [key]: !enabled }))}
                    className="w-full flex items-center justify-between"
                    style={{ height: 46, border: "1px solid #EEF0FB", borderRadius: 10, padding: "0 12px", background: "white" }}
                  >
                    <span style={{ fontSize: 14, fontWeight: 600, color: "#1F2937" }}>{label}</span>
                    <span
                      aria-hidden="true"
                      style={{
                        width: 40,
                        height: 22,
                        borderRadius: 999,
                        background: enabled ? "#001081" : "#D1D5DB",
                        display: "inline-flex",
                        alignItems: "center",
                        padding: 2,
                        justifyContent: enabled ? "flex-end" : "flex-start",
                        transition: "all 140ms ease",
                      }}
                    >
                      <span style={{ width: 18, height: 18, borderRadius: "50%", background: "white" }} />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="px-5 py-4" style={{ borderTop: "1px solid #EEF0FB", flexShrink: 0 }}>
              <div className="flex gap-2">
                <button type="button" onClick={() => setSettingsOpen(false)} style={{ flex: 1, height: 44, borderRadius: 8, border: "1px solid #D1D5DB", background: "white", color: "#111827", fontWeight: 700 }}>Cancel</button>
                <button type="button" onClick={() => { saveSettings(); setSettingsOpen(false); }} style={{ flex: 1, height: 44, borderRadius: 8, border: "none", background: "#001081", color: "white", fontWeight: 700 }}>Save</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {savedToast && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: "absolute",
            left: "50%",
            bottom: 16,
            transform: "translateX(-50%)",
            background: "#10774A",
            color: "white",
            padding: "8px 12px",
            borderRadius: 8,
            fontSize: 12,
            fontWeight: 700,
            zIndex: 60,
          }}
        >
          Settings saved
        </div>
      )}
    </div>
  );
}

/* ─── Router ──────────────────────────────────────────── */
export const router = createBrowserRouter([
  {
    path: "/",
    Component: PhoneShell,
    children: [
      { index: true,                       Component: HomeScreen },
      { path: "explore",                   Component: ExploreScreen },
      { path: "journey",                   Component: PlaceJourneyScreen },
      { path: "place/:destinationId",      Component: PlaceDestinationScreen },
      { path: "journey/:destinationId",    Component: JourneyDestinationScreen },
      { path: "journey/:destinationId/camera", Component: JourneyDestinationCameraScreen },
      { path: "arrival/:destinationId",    Component: JourneyArrivalScreen },
      { path: "plan-visit",                Component: PlanVisitScreen },
      { path: "navigation",                Component: NavigationScreen },
      { path: "map",                       Component: MapScreen },
      { path: "events",                    Component: EventsScreen },
      { path: "events/:eventId",           Component: EventDetailsScreen },
      { path: "profile",                   Component: ProfileScreen },
      { path: "parking",                    Component: ParkingScreen },
      { path: "parking/reserve",           Component: Park3ReservationFlow },
      { path: "parking/find-car",          Component: FindMyCarFlow },
      { path: "transport",                 Component: TransportSelectionScreen },
      { path: "transfer",                  Component: TransportSelectionScreen },
      { path: "transport/destination",     Component: TransportDestinationScreen },
      { path: "transfer/destination",      Component: TransportDestinationScreen },
      { path: "transport/booking",         Component: TransportBookingScreen },
      { path: "transfer/booking",          Component: TransportBookingScreen },
      { path: "transport/tracking",        Component: TransportTrackingScreen },
      { path: "transfer/tracking",         Component: TransportTrackingScreen },
      { path: "food",                      Component: FoodScreen },
      { path: "foods",                     Component: FoodScreen },
      { path: "food/cart",                 Component: FoodCartScreen },
      { path: "food/checkout",             Component: FoodCheckoutScreen },
      { path: "food/success",              Component: FoodOrderConfirmationScreen },
      { path: "tickets",                   Component: TicketsHomeScreen },
      { path: "ticket",                    Component: TicketsHomeScreen },
      { path: "tickets/browse",            Component: TicketBrowseScreen },
      { path: "tickets/detail",            Component: TicketDetailScreen },
      { path: "tickets/select",            Component: TicketSelectionScreen },
      { path: "tickets/checkout",          Component: TicketCheckoutScreen },
      { path: "tickets/success",           Component: TicketSuccessScreen },
      { path: "tickets/my",                Component: MyTicketsScreen },
      { path: "tickets/qr",                Component: TicketQRScreen },
      { path: "emergency",                 Component: EmergencyScreen },
      { path: "emergency/lost-child",      Component: LostChildForm },
      { path: "emergency/report/:type",    Component: EmergencyIncidentForm },
      { path: "emergency/sent",            Component: AlertSentScreen },
      { path: "emergency/child-found",     Component: ChildFoundScreen },
      { path: "emergency/reunion",         Component: ChildReunionScreen },
    ],
  },
]);
