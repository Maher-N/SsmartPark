import svgPaths from "../../imports/Sar/svg-5dybfrlpj7";

const COLOR_MAP: Record<string, string> = {
  white:       "#FFFFFF",
  blue:        "#001081",
  green:       "#22C55E",
  "dark-green":"#10774A",
  gray:        "#9CA3AF",
  red:         "#D32F2F",
  black:       "#000000",
};

export type RiyalColor = keyof typeof COLOR_MAP;

const W = 10.7344;
const H = 12;

export function RiyalSign({
  size = 14,
  color = "black",
  className,
  style,
}: {
  size?: number;
  color?: RiyalColor;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={size * (W / H)}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0, ...style }}
    >
      <path d={svgPaths.p12a75300} fill={COLOR_MAP[color] ?? "#000000"} />
    </svg>
  );
}
