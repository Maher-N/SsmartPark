export const EMERGENCY_THEME = {
  "lost-child": {
    headerGradient: "linear-gradient(135deg, #C62828, #D32F2F)",
  },
  medical: {
    headerGradient: "linear-gradient(135deg, #0277BD, #01579B)",
  },
  fire: {
    headerGradient: "linear-gradient(135deg, #E65100, #BF360C)",
  },
  security: {
    headerGradient: "linear-gradient(135deg, #5E35B1, #4527A0)",
  },
  accident: {
    headerGradient: "linear-gradient(135deg, #B77B00, #8D6E00)",
  },
  other: {
    headerGradient: "linear-gradient(135deg, #42566B, #2F3D4C)",
  },
} as const;

export type EmergencyType = keyof typeof EMERGENCY_THEME;
export type IncidentEmergencyType = Exclude<EmergencyType, "lost-child">;

export function isIncidentEmergencyType(value: string): value is IncidentEmergencyType {
  return value === "medical" || value === "fire" || value === "security" || value === "accident" || value === "other";
}

export function getEmergencyTypeFromPathname(pathname: string): EmergencyType | null {
  if (pathname === "/emergency/lost-child") return "lost-child";
  if (!pathname.startsWith("/emergency/report/")) return null;

  const maybeType = pathname.slice("/emergency/report/".length).split("/")[0];
  return isIncidentEmergencyType(maybeType) ? maybeType : null;
}
