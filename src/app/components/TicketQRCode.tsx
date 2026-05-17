/**
 * TicketQRCode — Reusable QR code SVG component.
 * Used in TicketSuccessScreen and TicketQRScreen.
 */

interface TicketQRCodeProps {
  size?: number;
  color?: string;
}

export function TicketQRCode({ size = 180, color = "#001081" }: TicketQRCodeProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" fill="none" aria-hidden="true">
      {/* Corner squares */}
      <rect x="10" y="10" width="40" height="40" fill={color} rx="4" />
      <rect x="110" y="10" width="40" height="40" fill={color} rx="4" />
      <rect x="10" y="110" width="40" height="40" fill={color} rx="4" />
      <rect x="20" y="20" width="20" height="20" fill="white" rx="2" />
      <rect x="120" y="20" width="20" height="20" fill="white" rx="2" />
      <rect x="20" y="120" width="20" height="20" fill="white" rx="2" />
      {/* Data pattern row 1 */}
      <rect x="60" y="15" width="8" height="8" fill={color} />
      <rect x="75" y="15" width="8" height="8" fill={color} />
      <rect x="90" y="15" width="8" height="8" fill={color} />
      <rect x="60" y="30" width="8" height="8" fill={color} />
      <rect x="90" y="30" width="8" height="8" fill={color} />
      {/* Data pattern left */}
      <rect x="15" y="60" width="8" height="8" fill={color} />
      <rect x="30" y="60" width="8" height="8" fill={color} />
      <rect x="15" y="75" width="8" height="8" fill={color} />
      <rect x="30" y="90" width="8" height="8" fill={color} />
      {/* Center finder */}
      <rect x="60" y="60" width="35" height="35" fill={color} rx="4" />
      <rect x="68" y="68" width="19" height="19" fill="white" rx="2" />
      {/* Data pattern right */}
      <rect x="110" y="60" width="8" height="8" fill={color} />
      <rect x="125" y="60" width="8" height="8" fill={color} />
      <rect x="140" y="60" width="8" height="8" fill={color} />
      <rect x="110" y="75" width="8" height="8" fill={color} />
      <rect x="140" y="75" width="8" height="8" fill={color} />
      <rect x="125" y="90" width="8" height="8" fill={color} />
      {/* Data pattern bottom */}
      <rect x="60" y="110" width="8" height="8" fill={color} />
      <rect x="75" y="110" width="8" height="8" fill={color} />
      <rect x="90" y="110" width="8" height="8" fill={color} />
      <rect x="110" y="125" width="8" height="8" fill={color} />
      <rect x="125" y="125" width="8" height="8" fill={color} />
      <rect x="140" y="125" width="8" height="8" fill={color} />
      <rect x="60" y="140" width="8" height="8" fill={color} />
      <rect x="90" y="140" width="8" height="8" fill={color} />
      {/* Extra data points */}
      <rect x="75" y="75" width="5" height="5" fill={color} />
      <rect x="45" y="60" width="6" height="6" fill={color} />
      <rect x="45" y="75" width="6" height="6" fill={color} />
      <rect x="45" y="90" width="6" height="6" fill={color} />
      <rect x="105" y="110" width="6" height="6" fill={color} />
      <rect x="105" y="140" width="6" height="6" fill={color} />
    </svg>
  );
}
