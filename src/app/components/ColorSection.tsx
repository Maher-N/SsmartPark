import { ColorCard } from "./ColorCard";

interface Color {
  name: string;
  label: string;
  hex: string;
  usage: string;
  textColor: "white" | "black";
  border?: boolean;
}

interface ColorSectionProps {
  title: string;
  subtitle?: string;
  description?: string;
  usageNote?: string;
  colors: Color[];
  accentHex?: string;
  accentLabel?: string;
  cols?: number;
}

export function ColorSection({
  title,
  subtitle,
  description,
  usageNote,
  colors,
  accentHex,
  accentLabel,
  cols = 4,
}: ColorSectionProps) {
  const colsClass = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    5: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
    6: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
    8: "grid-cols-2 sm:grid-cols-4 lg:grid-cols-8",
  }[cols] || "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section className="mb-14">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          {accentHex && (
            <div
              className="w-3 h-8 rounded-sm shrink-0"
              style={{ backgroundColor: accentHex }}
            />
          )}
          <h2 className="text-[28px] text-[#1A1F2D] font-['Inter',sans-serif]" style={{ fontWeight: 700 }}>
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className="text-[16px] text-[#59595C] mt-1 font-['Inter',sans-serif]">{subtitle}</p>
        )}
        {description && (
          <p className="text-[15px] text-[#505050] mt-2 max-w-3xl leading-[26px] font-['Inter',sans-serif]">
            {description}
          </p>
        )}
        {usageNote && (
          <p className="text-[14px] text-[#505050] mt-2 font-['Inter',sans-serif]">
            <span className="font-semibold text-[#1A1F2D]">Usages: </span>
            {usageNote}
          </p>
        )}
      </div>
      <div className={`grid ${colsClass} gap-5`}>
        {colors.map((color, index) => (
          <ColorCard key={index} {...color} />
        ))}
      </div>
    </section>
  );
}
