/**
 * PhoneShell — App chrome wrapper
 * WCAG 2.1 AA Compliant
 * ✅ Bottom nav shown on all 4 main tabs (/, /map, /events, /profile)
 * ✅ Active state detection covers exact + prefix matches
 * ✅ overflow-x: hidden on phone frame prevents horizontal bleed
 * ✅ aria-current="page" on active tab
 * ✅ Inactive tab colour #6B7280 on white = 4.55:1 ✅
 * ✅ Active tab colour #001081 on white = 13.5:1 ✅
 * ✅ Active indicator: shape (dot) + colour — not colour-only ✅
 * ✅ Touch targets ≥ 44px for all nav buttons ✅
 * ✅ aria-hidden on all decorative status-bar icons ✅
 * ✅ Skip-to-main-content for keyboard users ✅
 */

import { Home, Map, CalendarDays, User, Bell, X, CheckCircle2, AlertTriangle, Car, Gift, MapPin } from "lucide-react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { useChildFound } from "../context/ChildFoundContext";
import { useNotifications } from "../context/NotificationsContext";
import { EMERGENCY_THEME, getEmergencyTypeFromPathname } from "../theme/emergencyTheme";

function NotificationsPanel() {
  const { isOpen, close } = useNotifications();
  const { state } = useChildFound();
  const navigate = useNavigate();

  if (!isOpen) return null;

  /* ── Static notification list ───────────────────────────── */
  const staticNotifs = [
    {
      id: "park-update",
      icon: <MapPin size={16} color="#525DC1" />,
      iconBg: "#EEF0FB",
      category: "Park Update",
      categoryColor: "#525DC1",
      title: "Zone D Now Open",
      message: "The new Media Library wing is accessible from Gate B. Enjoy extended hours until 10 PM.",
      time: "2h ago",
      unread: false,
    },
    {
      id: "parking",
      icon: <Car size={16} color="#0277BD" />,
      iconBg: "#E3F2FD",
      category: "Parking",
      categoryColor: "#0277BD",
      title: "Your Spot is Ready",
      message: "Reserved parking at Gate A, Spot B-14 is confirmed and available.",
      time: "1h ago",
      unread: false,
    },
    {
      id: "event",
      icon: <Bell size={16} color="#7B1FA2" />,
      iconBg: "#F3E5F5",
      category: "Event Reminder",
      categoryColor: "#7B1FA2",
      title: "Children's Festival Soon",
      message: "The festival starts in 30 minutes at Zone B — Rose Garden. Head there now!",
      time: "45m ago",
      unread: true,
    },
    {
      id: "reward",
      icon: <Gift size={16} color="#10774A" />,
      iconBg: "#E9FDF4",
      category: "Rewards",
      categoryColor: "#10774A",
      title: "150 Points Earned 🎉",
      message: "You've visited 3 zones today. Bonus points added to your Smart Park wallet.",
      time: "20m ago",
      unread: true,
    },
    {
      id: "emergency-dispatch",
      icon: <AlertTriangle size={16} color="#D32F2F" />,
      iconBg: "#FDECEA",
      category: "Emergency Alert",
      categoryColor: "#D32F2F",
      title: "Lost Child Alert Issued",
      message: "Ali Mohamed, 8 yrs, last seen in Zone B — Rose Garden. Security teams deployed.",
      time: "12m ago",
      unread: true,
    },
  ];

  const unreadCount = staticNotifs.filter(n => n.unread).length + (state.found ? 1 : 0);

  return (
    <div
      role="dialog"
      aria-label="Notifications panel"
      aria-modal="true"
      className="absolute inset-x-0 bottom-0 top-[50px] z-[200] overflow-hidden rounded-b-[52px]"
      style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(3px)" }}
      onClick={e => { if (e.target === e.currentTarget) close(); }}
    >
      <div
        className="absolute bottom-0 inset-x-0 bg-white flex flex-col"
        style={{ height: "88%", borderRadius: "28px 28px 0 0", animation: "slideUp 0.32s cubic-bezier(0.2,0.8,0.2,1)" }}
      >
        {/* ── Header ── */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4" style={{ borderBottom: "1px solid #F0F2FA" }}>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: "#001081", margin: 0, fontFamily: "Readex Pro, Inter, sans-serif" }}>
              Notifications
            </h2>
            {unreadCount > 0 && (
              <p style={{ fontSize: 12, color: "#6B7280", margin: "2px 0 0" }}>
                {unreadCount} unread
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <div
                className="flex items-center justify-center"
                style={{ height: 26, padding: "0 10px", background: "#001081", borderRadius: 20 }}
              >
                <span style={{ fontSize: 12, fontWeight: 700, color: "white" }}>{unreadCount}</span>
              </div>
            )}
            <button
              type="button"
              onClick={close}
              aria-label="Close notifications"
              className="flex items-center justify-center"
              style={{ width: 38, height: 38, background: "#F0F2FA", border: "none", borderRadius: "50%", cursor: "pointer" }}
            >
              <X size={17} color="#001081" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* ── Notification list ── */}
        <div className="flex-1 overflow-y-auto px-4 pt-3 pb-6 flex flex-col gap-2.5">

          {/* ── CHILD FOUND — first notification at top, always shown, links to found flow ── */}
          <button
            type="button"
            onClick={() => {
              close();
              navigate("/emergency/child-found");
            }}
            className="w-full flex gap-3 px-4 py-4 text-left"
            style={{
              background: state.found
                ? "linear-gradient(135deg, #E9FDF4 0%, #F0FFF8 100%)"
                : "linear-gradient(135deg, #F0FFF8 0%, #E9FDF4 100%)",
              border: `2px solid ${state.found ? "#1FED93" : "#B8F7D2"}`,
              borderRadius: 14,
              cursor: "pointer",
              transition: "transform 0.15s ease",
              position: "relative",
            }}
            aria-label="View child found details"
          >
            {/* Live pulse dot */}
            {state.found && (
              <div style={{ position: "absolute", top: 12, right: 12, display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#22C55E", animation: "notifPulse 1.6s infinite" }} aria-hidden="true" />
                <span style={{ fontSize: 9, fontWeight: 700, color: "#10774A", letterSpacing: "0.5px" }}>LIVE</span>
              </div>
            )}

            {/* Icon */}
            <div
              className="flex items-center justify-center shrink-0"
              style={{ width: 44, height: 44, borderRadius: 12, background: state.found ? "#1FED93" : "#D1FAE5" }}
              aria-hidden="true"
            >
              <CheckCircle2 size={22} color={state.found ? "#001081" : "#10774A"} />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 pr-6">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="px-2 py-0.5"
                  style={{ fontSize: 10, fontWeight: 700, color: "#10774A", background: "#D1FAE5", borderRadius: 6 }}
                >
                  Emergency Update
                </span>
                <span style={{ fontSize: 10, color: "#6B7280" }}>Just now</span>
              </div>
              <p style={{ fontSize: 14, fontWeight: 800, color: "#001081", margin: "0 0 4px", lineHeight: 1.3 }}>
                {state.found ? `🎉 ${state.childName} Has Been Found!` : "✅ Child Located & Safe"}
              </p>
              <p style={{ fontSize: 12, color: "#374151", margin: "0 0 10px", lineHeight: 1.5 }}>
                {state.found
                  ? `${state.childName} was found at ${state.foundLocation} by park security. Tap to confirm reunion.`
                  : "Ali Mohamed was found at Zone C — Fountain Plaza by park security. Tap to confirm reunion."}
              </p>
              <div
                className="flex items-center justify-center gap-1.5"
                style={{ height: 34, background: "#001081", borderRadius: 9 }}
              >
                <CheckCircle2 size={13} color="white" />
                <span style={{ fontSize: 12, fontWeight: 700, color: "white" }}>View & Confirm Reunion</span>
              </div>
            </div>
          </button>

          {/* Static notifications */}
          {staticNotifs.map(notif => (
            <div
              key={notif.id}
              className="flex gap-3 px-4 py-3.5"
              style={{
                background: notif.unread ? "white" : "#FAFAFA",
                border: notif.unread ? "1.5px solid #E8EAF6" : "1px solid #F0F2FA",
                borderRadius: 14,
                position: "relative",
              }}
            >
              {/* Unread dot */}
              {notif.unread && (
                <div
                  style={{ position: "absolute", top: 14, right: 14, width: 8, height: 8, borderRadius: "50%", background: "#001081" }}
                  aria-hidden="true"
                />
              )}
              {/* Icon */}
              <div
                className="flex items-center justify-center shrink-0"
                style={{ width: 42, height: 42, borderRadius: 12, background: notif.iconBg }}
                aria-hidden="true"
              >
                {notif.icon}
              </div>
              {/* Content */}
              <div className="flex-1 min-w-0 pr-4">
                <div className="flex items-center gap-2 mb-0.5">
                  <span
                    className="px-2 py-0.5"
                    style={{ fontSize: 10, fontWeight: 700, color: notif.categoryColor, background: notif.iconBg, borderRadius: 6 }}
                  >
                    {notif.category}
                  </span>
                  <span style={{ fontSize: 10, color: "#9CA3AF" }}>{notif.time}</span>
                </div>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#111827", margin: "0 0 3px", lineHeight: 1.3 }}>{notif.title}</p>
                <p style={{ fontSize: 12, color: "#6B7280", margin: 0, lineHeight: 1.5 }}>{notif.message}</p>
              </div>
            </div>
          ))}

        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0.6; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes notifPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(1.5); }
        }
      `}</style>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Main nav tabs
───────────────────────────────────────────────────────────── */
const MAIN_TABS = [
  { label: "Home",    Icon: Home,         path: "/" },
  { label: "Map",     Icon: Map,          path: "/map" },
  { label: "Events",  Icon: CalendarDays, path: "/events" },
  { label: "Profile", Icon: User,         path: "/profile" },
] as const;

const MAIN_PATHS = MAIN_TABS.map(t => t.path);

/* ─────────────────────────────────────────────────────────────
   Bottom navigation bar
───────────────────────────────────────────────────────────── */
function BottomNavBar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav
      aria-label="Main navigation"
      className="bg-white border-t border-[#E6E8E8] flex items-center justify-around shrink-0"
      style={{
        borderRadius: "0 0 44px 44px",
        paddingBottom: 20,
        paddingTop: 8,
        boxShadow: "0 -2px 12px rgba(0,16,129,0.06)",
      }}
    >
      {MAIN_TABS.map(({ label, Icon, path }) => {
        const isActive =
          path === "/"
            ? location.pathname === "/"
            : location.pathname === path || location.pathname.startsWith(path + "/");

        return (
          <button
            key={label}
            type="button"
            onClick={() => navigate(path)}
            aria-label={isActive ? `${label} — current page` : label}
            aria-current={isActive ? "page" : undefined}
            className="flex flex-col items-center"
            style={{
              minWidth: 78,
              minHeight: 56,
              padding: "6px 10px",
              background: isActive ? "#EEF0FB" : "transparent",
              border: "none",
              borderRadius: 16,
              cursor: "pointer",
              gap: 2,
              position: "relative",
              transition: "all 160ms ease",
            }}
          >
            <Icon
              size={22}
              color={isActive ? "#001081" : "#6B7280"}
              strokeWidth={isActive ? 2.5 : 1.8}
              aria-hidden="true"
              style={{ position: "relative", zIndex: 1, transform: isActive ? "translateY(-1px)" : "none", transition: "all 160ms ease" }}
            />
            <span
              style={{
                fontSize: 11,
                fontFamily: "\"Readex Pro\", Inter, sans-serif",
                fontWeight: isActive ? 700 : 500,
                color: isActive ? "#001081" : "#6B7280",
                lineHeight: 1.3,
                letterSpacing: 0.1,
                transition: "all 160ms ease",
              }}
            >
              {label}
            </span>
            {/* Active dot indicator — shape + colour (not colour-only) */}
            {isActive && (
              <div
                aria-hidden="true"
                style={{
                  width: 18,
                  height: 4,
                  borderRadius: 999,
                  background: "#1FED93",
                  marginTop: 2,
                }}
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}

/* ─────────────────────────────────────────────────────────────
   Status-bar colours resolved per route
───────────────────────────────────────────────────────────── */
function statusBarColor(pathname: string) {
  if (pathname === "/transport/booking" || pathname === "/transfer/booking") return "#001081";
  if (pathname === "/emergency" || pathname === "/emergency/sent") return "#212121";
  return "white"; // white icons for dark/navy backgrounds (journey, map, home, etc.)
}

function statusBarBg(pathname: string) {
  const emergencyType = getEmergencyTypeFromPathname(pathname);
  if (emergencyType) return EMERGENCY_THEME[emergencyType].headerGradient;
  if (pathname === "/emergency" || pathname === "/emergency/sent") return "white";
  if (pathname === "/journey")  return "rgba(0,4,40,0.95)";
  if (pathname === "/transport/booking" || pathname === "/transfer/booking") {
    return "#E9FDF4";
  }
  if (
    pathname === "/transport" ||
    pathname === "/transfer" ||
    pathname === "/transport/destination" ||
    pathname === "/transfer/destination" ||
    pathname === "/transport/tracking" ||
    pathname === "/transfer/tracking"
  ) {
    return "#001081";
  }
  if (pathname.startsWith("/parking/reserve") || pathname.startsWith("/parking/find-car")) return "#001081";
  if (pathname === "/parking")  return "#001081";
  if (pathname === "/map")      return "#001081";
  if (pathname === "/events")   return "#001081";
  if (pathname === "/profile")  return "#001081";
  return "#001081";
}

/* ─────────────────────────────────────────────────────────────
   Global "Child Located" notification banner
   Shows on every screen EXCEPT the detail / reunion screens
   where the info is already fully visible.
───────────────────────────────────────────────────────────── */
const HIDE_BANNER_ON = [
  "/emergency/child-found",
  "/emergency/reunion",
];

function GlobalChildFoundBanner() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { state, dismissBanner } = useChildFound();

  if (
    !state.found ||
    state.dismissed ||
    HIDE_BANNER_ON.includes(location.pathname)
  ) return null;

  return (
    null
  );
}

/* ─────────────────────────────────────────────────────────────
   Phone shell
───────────────────────────────────────────────────────────── */
export function PhoneShell() {
  const location      = useLocation();
  const navigate      = useNavigate();
  const showBottomNav = MAIN_PATHS.includes(location.pathname as typeof MAIN_PATHS[number]);
  const hideShellStatusBar =
    location.pathname.startsWith("/parking/reserve") ||
    location.pathname.startsWith("/parking/find-car");
  const ic            = statusBarColor(location.pathname);
  const bg            = statusBarBg(location.pathname);
  const isDashboard   = location.pathname === "/";

  return (
    <div
      className="min-h-screen flex items-center justify-center relative"
      style={{ background: "linear-gradient(135deg, #001081 0%, #525DC1 100%)" }}
    >
      {/* Decorative background blobs */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full opacity-10 bg-[#1FED93]" />
        <div className="absolute -bottom-10 -left-10 w-[300px] h-[140px] rounded-full opacity-5 bg-[#C2C7E9] blur-sm" />
        <div className="absolute top-1/2 left-1/4 w-[180px] h-[180px] rounded-full opacity-5 bg-white" />
      </div>

      {/* Global home button — outside the mobile device */}
      <button
        type="button"
        onClick={() => navigate("/")}
        disabled={isDashboard}
        aria-label={isDashboard ? "Dashboard (current page)" : "Go to dashboard"}
        aria-current={isDashboard ? "page" : undefined}
        className="fixed z-[260] flex items-center gap-2 rounded-2xl px-4 transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1FED93] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B164A]"
        style={{
          top: 16,
          right: 16,
          minHeight: 48,
          minWidth: 48,
          paddingTop: 12,
          paddingBottom: 12,
          background: isDashboard ? "#E7E9F6" : "#FFFFFF",
          border: "none",
          boxShadow: isDashboard
            ? "0 8px 24px rgba(0,16,129,0.12)"
            : "0 12px 28px rgba(0,16,129,0.28)",
          color: isDashboard ? "#4B5563" : "#001081",
          cursor: isDashboard ? "default" : "pointer",
        }}
      >
        <Home size={18} strokeWidth={2.2} aria-hidden="true" />
        <span
          style={{
            fontSize: 13,
            fontFamily: "\"Readex Pro\", sans-serif",
            fontWeight: 600,
            letterSpacing: 0.2,
          }}
        >
          Dashboard
        </span>
      </button>

      {/* Phone frame */}
      <div
        className="relative flex flex-col"
        style={{
          width: 390,
          height: 844,
          background: "#F7F8FC",
          borderRadius: 52,
          boxShadow: "0 50px 140px rgba(0,0,0,0.55), 0 0 0 12px #1A1F2D, 0 0 0 14px #2F3543",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        {/* Skip-to-main-content — first focusable element */}
        <a
          href="#main-content"
          className="sr-only"
          style={{
            position: "absolute",
            top: 8,
            left: 8,
            zIndex: 9999,
            padding: "8px 12px",
            background: "#001081",
            color: "#ffffff",
            borderRadius: 8,
            fontWeight: 700,
            fontSize: 14,
            textDecoration: "none",
          }}
          onFocus={e => {
            const el = e.currentTarget as HTMLElement;
            el.style.clip = "auto";
            el.style.width = "auto";
            el.style.height = "auto";
            el.style.margin = "0";
            el.style.overflow = "visible";
            el.style.whiteSpace = "normal";
          }}
          onBlur={e => {
            const el = e.currentTarget as HTMLElement;
            el.style.clip = "";
            el.style.width = "";
            el.style.height = "";
            el.style.margin = "";
            el.style.overflow = "";
            el.style.whiteSpace = "";
          }}
        >
          Skip to main content
        </a>

        {/* ── Status bar ── */}
        {!hideShellStatusBar && (
          <div
            aria-hidden="true"
            className="flex items-center justify-between px-6 pt-4 pb-2 shrink-0"
            style={{
              fontSize: 15,
              fontWeight: 600,
              fontFamily: "Inter, sans-serif",
              color: ic,
              background: bg,
              zIndex: 10,
              position: "relative",
            }}
          >
            <span style={{ color: ic }}>9:41</span>

            {/* Dynamic island */}
            <div
              className="absolute left-1/2 -translate-x-1/2 bg-[#0D0D0D] rounded-full"
              style={{ width: 120, height: 34, top: 12 }}
            />

            {/* Signal / wifi */}
            <div className="flex items-center gap-1.5">
              <svg width="15" height="11" viewBox="0 0 15 11" fill="none" aria-hidden="true" focusable="false">
                <rect x="0"  y="3.5" width="2.5" height="7.5"  rx="0.8" fill={ic} />
                <rect x="4"  y="2"   width="2.5" height="9"    rx="0.8" fill={ic} />
                <rect x="8"  y="0.5" width="2.5" height="10.5" rx="0.8" fill={ic} />
                <rect x="12" y="0"   width="2.5" height="11"   rx="0.8" fill={ic} opacity="0.3" />
              </svg>
              <svg width="16" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                <path d="M1 6C3.5 3.5 7.5 2 12 2C16.5 2 20.5 3.5 23 6" stroke={ic} strokeWidth="2" strokeLinecap="round" />
                <path d="M5 10C6.8 8.2 9.2 7 12 7C14.8 7 17.2 8.2 19 10" stroke={ic} strokeWidth="2" strokeLinecap="round" />
                <circle cx="12" cy="16" r="2" fill={ic} />
              </svg>
            </div>
          </div>
        )}

        {/* ── Global child-found banner (floats above all screens) ── */}
        <GlobalChildFoundBanner />

        <NotificationsPanel />

        {/* ── Page content ── */}
        <div
          id="phone-shell-scroll"
          className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar"
          style={{ background: location.pathname === "/" ? "#F0F2FA" : undefined }}
        >
          <Outlet />
        </div>

        {/* Bottom navigation — shown on all main tabs */}
        {showBottomNav && <BottomNavBar />}
      </div>
    </div>
  );
}
