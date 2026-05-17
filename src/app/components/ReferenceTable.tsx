interface ReferenceRow {
  swatch: string;
  token: string;
  hex: string;
  usage: string;
  textColor?: "white" | "black";
}

interface ReferenceTableProps {
  title: string;
  rows: ReferenceRow[];
}

export function ReferenceTable({ title, rows }: ReferenceTableProps) {
  return (
    <div className="mb-10 rounded-[10px] overflow-hidden shadow-[0px_2px_8px_0px_rgba(0,0,0,0.08)] font-['Inter',sans-serif]">
      {/* Header row */}
      <div className="bg-[#D9D9D9] px-12 py-3">
        <p className="text-[#000] text-[16px]" style={{ fontWeight: 700 }}>{title}</p>
      </div>
      {/* Column headers */}
      <div className="grid grid-cols-[56px_1fr_1fr_2fr] bg-[#F7F8FC] border-b border-[#E6E8E8]">
        <div className="px-4 py-3 text-[13px] text-[#59595C] font-semibold">Swatch</div>
        <div className="px-4 py-3 text-[13px] text-[#59595C] font-semibold">Token</div>
        <div className="px-4 py-3 text-[13px] text-[#59595C] font-semibold">Hex</div>
        <div className="px-4 py-3 text-[13px] text-[#59595C] font-semibold">Usage</div>
      </div>
      {/* Rows */}
      {rows.map((row, i) => (
        <div
          key={i}
          className={`grid grid-cols-[56px_1fr_1fr_2fr] border-b border-[#E6E8E8] ${i % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"}`}
        >
          <div className="px-4 py-4 flex items-center">
            <div
              className="w-6 h-6 rounded-sm border border-[rgba(0,0,0,0.08)]"
              style={{ backgroundColor: row.swatch }}
            />
          </div>
          <div className="px-4 py-4 flex items-center">
            <span className="text-[14px] text-[#1A1F2D] font-medium">{row.token}</span>
          </div>
          <div className="px-4 py-4 flex items-center">
            <code className="text-[13px] text-[#424242] bg-[#F2F2F2] px-2 py-0.5 rounded">{row.hex}</code>
          </div>
          <div className="px-4 py-4 flex items-center">
            <span className="text-[14px] text-[#505050]">{row.usage}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
