interface ColorCardProps {
  name: string;
  label: string;
  hex: string;
  usage: string;
  textColor: "white" | "black";
  border?: boolean;
}

export function ColorCard({ name, label, hex, usage, textColor, border }: ColorCardProps) {
  return (
    <div className="bg-white rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)] p-3 h-[265px] flex flex-col font-['Inter',sans-serif]">
      <div
        className={`rounded-[10px] h-[135px] flex flex-col justify-between p-5 ${border ? "border border-[#E0E0E0]" : ""}`}
        style={{ backgroundColor: hex }}
      >
        <div className={`text-[16px] text-right tracking-[0.16px] ${textColor === "white" ? "text-white" : "text-[#0a0a0a]"}`}>
          {label}
        </div>
        <div className={`text-[16px] tracking-[0.16px] ${textColor === "white" ? "text-white" : "text-[#0a0a0a]"}`}>
          {name}
        </div>
      </div>
      <div className="mt-4 flex-1 flex flex-col gap-1">
        <p className="text-[16px] text-[#1A1F2D] tracking-[0.16px]">
          {hex.toUpperCase()}
        </p>
        <p className="text-[14px] text-[#505050] leading-[20px]">
          {usage}
        </p>
      </div>
    </div>
  );
}
