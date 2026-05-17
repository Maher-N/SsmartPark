export function EDSHeader() {
  return (
    <div
      className="w-full relative overflow-hidden font-['Inter',sans-serif]"
      style={{ background: "linear-gradient(135deg, #001081 0%, #001AA8 40%, #525DC1 100%)" }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full opacity-10 bg-[#1FED93]" />
      <div className="absolute top-10 right-40 w-[200px] h-[200px] rounded-full opacity-10 bg-[#C5CFDA]" />
      <div className="absolute -bottom-10 left-1/3 w-[300px] h-[300px] rounded-full opacity-5 bg-white" />

      <div className="max-w-[1400px] mx-auto px-8 py-16 relative z-10">
        {/* Tag */}
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
          <div className="w-2 h-2 rounded-full bg-[#1FED93]" />
          <span className="text-white text-[13px] tracking-wider uppercase" style={{ fontWeight: 600 }}>
            Enterprise Design System
          </span>
        </div>

        <h1 className="text-white mb-3" style={{ fontSize: "52px", fontWeight: 800, lineHeight: 1.1, fontFamily: "Inter, sans-serif" }}>
          Color Palette
          <br />
          <span className="text-[#C2C7E9]">Light Mode</span>
        </h1>

        <p className="text-[#E7E9F6] text-[18px] max-w-xl leading-[28px] mb-10" style={{ fontWeight: 400 }}>
          A comprehensive color system designed to maintain consistency, accessibility, and brand identity across all digital products.
        </p>

        {/* Stats row */}
        <div className="flex flex-wrap gap-8">
          {[
            { value: "2", label: "Primary Palettes" },
            { value: "2", label: "Secondary Palettes" },
            { value: "4", label: "Semantic Colors" },
            { value: "8", label: "Neutral Shades" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="text-[#1FED93] text-[32px]" style={{ fontWeight: 700, lineHeight: 1 }}>{stat.value}</span>
              <span className="text-[#C2C7E9] text-[13px] mt-1" style={{ fontWeight: 400 }}>{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Color preview strip */}
        <div className="mt-10 flex gap-2">
          {[
            "#001081", "#525DC1", "#C2C7E9", "#E7E9F6",
            "#0000FF", "#6B6BFF", "#FCFAFF",
            "#C5CFDA", "#42566B",
            "#1FED93", "#10774A",
          ].map((hex) => (
            <div
              key={hex}
              className="h-2 flex-1 rounded-full"
              style={{ backgroundColor: hex }}
              title={hex}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
