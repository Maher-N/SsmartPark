interface SideNavProps {
  activeSection: string;
  onSelect: (section: string) => void;
}

const navItems = [
  { id: "primary1", label: "Primary 1 — Space Blue", color: "#001081" },
  { id: "primary2", label: "Primary 2 — Vibrancy Blue", color: "#0000FF" },
  { id: "secondary1", label: "Secondary 1 — Link Water", color: "#C5CFDA" },
  { id: "secondary2", label: "Secondary 2 — Neon Mint", color: "#1FED93" },
  { id: "semantics", label: "Semantics", color: "#00C853" },
  { id: "neutrals", label: "Neutrals", color: "#212121" },
  { id: "reference", label: "Reference Table", color: "#001081" },
];

export function SideNav({ activeSection, onSelect }: SideNavProps) {
  return (
    <aside className="w-[220px] shrink-0 font-['Inter',sans-serif]">
      <div className="sticky top-6">
        <p className="text-[11px] uppercase tracking-[1.2px] text-[#A3A3A8] mb-3" style={{ fontWeight: 600 }}>
          Color Palettes
        </p>
        <nav className="flex flex-col gap-0.5">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelect(item.id)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
                  isActive
                    ? "bg-[#E7E9F6] text-[#001081]"
                    : "text-[#424242] hover:bg-[#F7F8FC] hover:text-[#001081]"
                }`}
              >
                <div
                  className="w-3 h-3 rounded-sm shrink-0"
                  style={{ backgroundColor: item.color, border: item.color === "#FFFFFF" ? "1px solid #E0E0E0" : "none" }}
                />
                <span className="text-[13px] leading-[18px]" style={{ fontWeight: isActive ? 600 : 400 }}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
