// EDS-compliant status bar
// dark=false → white icons (for dark/blue gradient headers)
// dark=true  → #212121 icons (for light #F7F8FC screens)
export function PhoneStatusBar({ dark = false }: { dark?: boolean }) {
  const fill = dark ? "#212121" : "#ffffff";
  const textColor = dark ? "#212121" : "#ffffff";
  return (
    <div
      className="flex items-center justify-between px-7 pt-3 pb-1"
      style={{ height: 50, color: textColor }}
    >
      <span style={{ fontSize: 15, fontWeight: 600, fontFamily: "Inter, sans-serif", color: textColor }}>
        9:41
      </span>
      <div className="flex items-center gap-1.5">
        {/* Signal bars */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <rect x="0"    y="6" width="3" height="6"  rx="1" fill={fill} />
          <rect x="4.5"  y="4" width="3" height="8"  rx="1" fill={fill} />
          <rect x="9"    y="2" width="3" height="10" rx="1" fill={fill} />
          <rect x="13.5" y="0" width="3" height="12" rx="1" fill={fill} />
        </svg>
        {/* Wi-Fi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path d="M8 9.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" fill={fill} />
          <path d="M2.93 6.43a7 7 0 0 1 10.14 0" stroke={fill} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M0.5 3.93a10.5 10.5 0 0 1 15 0" stroke={fill} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        {/* Battery */}
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke={fill} strokeOpacity="0.4" />
          <rect x="2" y="2" width="17" height="8" rx="2" fill={fill} />
          <path d="M23 4v4a2 2 0 0 0 0-4z" fill={fill} fillOpacity="0.4" />
        </svg>
      </div>
    </div>
  );
}
