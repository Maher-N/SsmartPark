import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  AlertTriangle,
  Camera,
  ChevronLeft,
  CircleDot,
  FileText,
  Flame,
  HeartPulse,
  MapPin,
  Phone,
  ShieldAlert,
  Siren,
  TriangleAlert,
  UserCircle2,
  Users,
  Car,
  HelpCircle,
  CheckCircle2,
} from "lucide-react";
import { EdsButton } from "../components/EdsButton";
import { EMERGENCY_THEME, isIncidentEmergencyType, type IncidentEmergencyType } from "../theme/emergencyTheme";

type IncidentConfig = {
  title: string;
  subtitle: string;
  color: string;
  bg: string;
  Icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
  actions: string[];
  required: string[];
};

const REPORT_CONFIG: Record<IncidentEmergencyType, IncidentConfig> = {
  medical: {
    title: "MEDICAL EMERGENCY",
    subtitle: "Report immediate health condition details",
    color: "#0277BD",
    bg: "#E3F2FD",
    Icon: HeartPulse,
    actions: ["Requested ambulance", "CPR in progress", "Defibrillator required"],
    required: ["reporterName", "contactPhone", "medicalCondition", "conscious", "breathing", "symptoms"],
  },
  fire: {
    title: "FIRE EMERGENCY",
    subtitle: "Share fire scope and immediate hazards",
    color: "#E65100",
    bg: "#FFF3E0",
    Icon: Flame,
    actions: ["Fire alarm activated", "Area evacuated", "Extinguisher used"],
    required: ["reporterName", "contactPhone", "fireType", "smokeLevel", "trappedPeople", "fireLocationNote"],
  },
  security: {
    title: "SECURITY INCIDENT",
    subtitle: "Capture threat details for rapid response",
    color: "#5E35B1",
    bg: "#EDE7F6",
    Icon: ShieldAlert,
    actions: ["Security nearby requested", "Crowd dispersed", "CCTV area flagged"],
    required: ["reporterName", "contactPhone", "incidentKind", "immediateDanger", "suspectDescription"],
  },
  accident: {
    title: "ACCIDENT REPORT",
    subtitle: "Provide casualty and scene information",
    color: "#B77B00",
    bg: "#FFF8E1",
    Icon: Car,
    actions: ["First aid started", "Traffic isolated", "Emergency lane cleared"],
    required: ["reporterName", "contactPhone", "accidentKind", "injuryCount", "vehiclesInvolved", "roadBlocked"],
  },
  other: {
    title: "OTHER EMERGENCY",
    subtitle: "Describe urgent incident requiring assistance",
    color: "#42566B",
    bg: "#F3F5F8",
    Icon: HelpCircle,
    actions: ["Urgent response needed", "Authorities requested", "Area supervision needed"],
    required: ["reporterName", "contactPhone", "otherCategory", "urgency", "otherDetails"],
  },
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "white",
  border: "1px solid #D1D4D4",
  borderRadius: 7,
  padding: "12px 16px",
  fontSize: 15,
  fontWeight: 400,
  color: "#212121",
  fontFamily: "Readex Pro, Inter, sans-serif",
  outline: "none",
  boxSizing: "border-box",
  lineHeight: 1.5,
  minHeight: 56,
};

function Field({
  id,
  label,
  icon,
  required,
  children,
}: {
  id: string;
  label: string;
  icon: React.ReactNode;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-1.5 mb-2">
        <span style={{ color: "#525DC1" }} aria-hidden="true">{icon}</span>
        <label
          htmlFor={id}
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: "#404042",
            fontFamily: "Readex Pro, Inter, sans-serif",
            lineHeight: 1.35,
          }}
        >
          {label}
          {required && <span style={{ color: "#D32F2F" }} aria-hidden="true"> *</span>}
        </label>
      </div>
      {children}
    </div>
  );
}

function IncidentSpecificFields({
  type,
  values,
  setValue,
  requiredSet,
}: {
  type: IncidentEmergencyType;
  values: Record<string, string>;
  setValue: (k: string, v: string) => void;
  requiredSet: Set<string>;
}) {
  if (type === "medical") {
    return (
      <>
        <Field id="medicalCondition" label="Patient Condition" icon={<HeartPulse size={14} />} required={requiredSet.has("medicalCondition")}>
          <select id="medicalCondition" value={values.medicalCondition} onChange={e => setValue("medicalCondition", e.target.value)} style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none" }}>
            <option value="">Select condition</option>
            <option>Cardiac symptoms</option>
            <option>Unconscious</option>
            <option>Severe bleeding</option>
            <option>Breathing distress</option>
            <option>Seizure</option>
            <option>Other medical issue</option>
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field id="conscious" label="Conscious?" icon={<UserCircle2 size={14} />} required={requiredSet.has("conscious")}>
            <select id="conscious" value={values.conscious} onChange={e => setValue("conscious", e.target.value)} style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none" }}>
              <option value="">Select</option>
              <option>Yes</option>
              <option>No</option>
              <option>Unknown</option>
            </select>
          </Field>
          <Field id="breathing" label="Breathing?" icon={<Siren size={14} />} required={requiredSet.has("breathing")}>
            <select id="breathing" value={values.breathing} onChange={e => setValue("breathing", e.target.value)} style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none" }}>
              <option value="">Select</option>
              <option>Normal</option>
              <option>Labored</option>
              <option>Not breathing</option>
              <option>Unknown</option>
            </select>
          </Field>
        </div>
        <Field id="symptoms" label="Symptoms and Observations" icon={<FileText size={14} />} required={requiredSet.has("symptoms")}>
          <textarea id="symptoms" value={values.symptoms} onChange={e => setValue("symptoms", e.target.value)} style={{ ...inputStyle, minHeight: 92, resize: "vertical" }} placeholder="Describe symptoms, pain level, visible injuries, and timeline." />
        </Field>
      </>
    );
  }

  if (type === "fire") {
    return (
      <>
        <Field id="fireType" label="Fire Type" icon={<Flame size={14} />} required={requiredSet.has("fireType")}>
          <select id="fireType" value={values.fireType} onChange={e => setValue("fireType", e.target.value)} style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none" }}>
            <option value="">Select fire type</option>
            <option>Electrical</option>
            <option>Vehicle</option>
            <option>Trash / vegetation</option>
            <option>Structure / facility</option>
            <option>Unknown</option>
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field id="smokeLevel" label="Smoke Level" icon={<TriangleAlert size={14} />} required={requiredSet.has("smokeLevel")}>
            <select id="smokeLevel" value={values.smokeLevel} onChange={e => setValue("smokeLevel", e.target.value)} style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none" }}>
              <option value="">Select</option>
              <option>Light</option>
              <option>Moderate</option>
              <option>Heavy</option>
            </select>
          </Field>
          <Field id="trappedPeople" label="People Trapped?" icon={<Users size={14} />} required={requiredSet.has("trappedPeople")}>
            <select id="trappedPeople" value={values.trappedPeople} onChange={e => setValue("trappedPeople", e.target.value)} style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none" }}>
              <option value="">Select</option>
              <option>Yes</option>
              <option>No</option>
              <option>Unknown</option>
            </select>
          </Field>
        </div>
        <Field id="fireLocationNote" label="Exact Fire Location / Nearby Hazards" icon={<MapPin size={14} />} required={requiredSet.has("fireLocationNote")}>
          <textarea id="fireLocationNote" value={values.fireLocationNote} onChange={e => setValue("fireLocationNote", e.target.value)} style={{ ...inputStyle, minHeight: 92, resize: "vertical" }} placeholder="Landmark, floor, nearby gas or electrical equipment." />
        </Field>
      </>
    );
  }

  if (type === "security") {
    return (
      <>
        <Field id="incidentKind" label="Security Incident Type" icon={<ShieldAlert size={14} />} required={requiredSet.has("incidentKind")}>
          <select id="incidentKind" value={values.incidentKind} onChange={e => setValue("incidentKind", e.target.value)} style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none" }}>
            <option value="">Select incident type</option>
            <option>Theft / robbery</option>
            <option>Assault / harassment</option>
            <option>Suspicious behavior</option>
            <option>Vandalism</option>
            <option>Unauthorized access</option>
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field id="immediateDanger" label="Immediate Danger?" icon={<AlertTriangle size={14} />} required={requiredSet.has("immediateDanger")}>
            <select id="immediateDanger" value={values.immediateDanger} onChange={e => setValue("immediateDanger", e.target.value)} style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none" }}>
              <option value="">Select</option>
              <option>Yes</option>
              <option>No</option>
              <option>Unsure</option>
            </select>
          </Field>
          <Field id="weaponSeen" label="Weapon Seen?" icon={<TriangleAlert size={14} />}>
            <select id="weaponSeen" value={values.weaponSeen} onChange={e => setValue("weaponSeen", e.target.value)} style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none" }}>
              <option value="">Select</option>
              <option>Yes</option>
              <option>No</option>
              <option>Unsure</option>
            </select>
          </Field>
        </div>
        <Field id="suspectDescription" label="Suspect / Situation Description" icon={<FileText size={14} />} required={requiredSet.has("suspectDescription")}>
          <textarea id="suspectDescription" value={values.suspectDescription} onChange={e => setValue("suspectDescription", e.target.value)} style={{ ...inputStyle, minHeight: 92, resize: "vertical" }} placeholder="Appearance, clothing, direction of movement, and what happened." />
        </Field>
      </>
    );
  }

  if (type === "accident") {
    return (
      <>
        <Field id="accidentKind" label="Accident Type" icon={<Car size={14} />} required={requiredSet.has("accidentKind")}>
          <select id="accidentKind" value={values.accidentKind} onChange={e => setValue("accidentKind", e.target.value)} style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none" }}>
            <option value="">Select accident type</option>
            <option>Vehicle collision</option>
            <option>Pedestrian impact</option>
            <option>Slip / trip / fall</option>
            <option>Bicycle / scooter crash</option>
            <option>Other accident</option>
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field id="injuryCount" label="Number of Injured" icon={<Users size={14} />} required={requiredSet.has("injuryCount")}>
            <input id="injuryCount" type="number" min="0" value={values.injuryCount} onChange={e => setValue("injuryCount", e.target.value)} style={inputStyle} placeholder="0" />
          </Field>
          <Field id="vehiclesInvolved" label="Vehicles Involved?" icon={<Car size={14} />} required={requiredSet.has("vehiclesInvolved")}>
            <select id="vehiclesInvolved" value={values.vehiclesInvolved} onChange={e => setValue("vehiclesInvolved", e.target.value)} style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none" }}>
              <option value="">Select</option>
              <option>Yes</option>
              <option>No</option>
              <option>Unknown</option>
            </select>
          </Field>
        </div>
        <Field id="roadBlocked" label="Path / Road Blocked?" icon={<CircleDot size={14} />} required={requiredSet.has("roadBlocked")}>
          <select id="roadBlocked" value={values.roadBlocked} onChange={e => setValue("roadBlocked", e.target.value)} style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none" }}>
            <option value="">Select</option>
            <option>Yes</option>
            <option>No</option>
            <option>Partially</option>
          </select>
        </Field>
      </>
    );
  }

  return (
    <>
      <Field id="otherCategory" label="Emergency Category" icon={<HelpCircle size={14} />} required={requiredSet.has("otherCategory")}>
        <select id="otherCategory" value={values.otherCategory} onChange={e => setValue("otherCategory", e.target.value)} style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none" }}>
          <option value="">Select category</option>
          <option>Infrastructure hazard</option>
          <option>Crowd control issue</option>
          <option>Animal threat</option>
          <option>Severe weather impact</option>
          <option>Other urgent incident</option>
        </select>
      </Field>
      <Field id="urgency" label="Urgency Level" icon={<AlertTriangle size={14} />} required={requiredSet.has("urgency")}>
        <select id="urgency" value={values.urgency} onChange={e => setValue("urgency", e.target.value)} style={{ ...inputStyle, appearance: "none", WebkitAppearance: "none" }}>
          <option value="">Select urgency</option>
          <option>Critical - immediate risk</option>
          <option>High - rapid response needed</option>
          <option>Moderate - assistance required</option>
        </select>
      </Field>
      <Field id="otherDetails" label="Incident Details" icon={<FileText size={14} />} required={requiredSet.has("otherDetails")}>
        <textarea id="otherDetails" value={values.otherDetails} onChange={e => setValue("otherDetails", e.target.value)} style={{ ...inputStyle, minHeight: 92, resize: "vertical" }} placeholder="Describe what happened, who is affected, and immediate risks." />
      </Field>
    </>
  );
}

export function EmergencyIncidentForm() {
  const navigate = useNavigate();
  const params = useParams<{ type?: string }>();
  const type = params.type;

  if (!type || !isIncidentEmergencyType(type)) {
    navigate("/emergency");
    return null;
  }

  const cfg = REPORT_CONFIG[type];
  const theme = EMERGENCY_THEME[type];
  const requiredSet = useMemo(() => new Set(cfg.required), [cfg.required]);
  const [values, setValues] = useState<Record<string, string>>({
    reporterName: "",
    contactPhone: "",
    location: "Zone B — Rose Garden (auto detected)",
    medicalCondition: "",
    conscious: "",
    breathing: "",
    symptoms: "",
    fireType: "",
    smokeLevel: "",
    trappedPeople: "",
    fireLocationNote: "",
    incidentKind: "",
    immediateDanger: "",
    weaponSeen: "",
    suspectDescription: "",
    accidentKind: "",
    injuryCount: "",
    vehiclesInvolved: "",
    roadBlocked: "",
    otherCategory: "",
    urgency: "",
    otherDetails: "",
  });
  const [activeActions, setActiveActions] = useState<string[]>([]);

  const setValue = (key: string, value: string) => {
    setValues(prev => ({ ...prev, [key]: value }));
  };

  const toggleAction = (label: string) => {
    setActiveActions(prev => (
      prev.includes(label)
        ? prev.filter(item => item !== label)
        : [...prev, label]
    ));
  };

  const canSubmit = cfg.required.every(field => values[field]?.trim().length > 0);
  const Icon = cfg.Icon;

  return (
    <div className="flex flex-col min-h-full" style={{ background: "#F7F8FC", fontFamily: "Inter, sans-serif" }}>
      <div
        className="shrink-0"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          background: theme.headerGradient,
          paddingBottom: 14,
        }}
      >
        <div className="flex items-center gap-3 px-4 pt-3 pb-2">
          <button
            type="button"
            onClick={() => navigate("/emergency")}
            aria-label="Go back to emergency selection"
            className="flex items-center justify-center"
            style={{
              width: 44,
              height: 44,
              background: "rgba(255,255,255,0.16)",
              border: "1px solid rgba(255,255,255,0.28)",
              borderRadius: 7,
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <ChevronLeft size={20} color="white" aria-hidden="true" />
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <AlertTriangle size={11} color="#FFB300" strokeWidth={2.5} aria-hidden="true" />
              <span style={{ fontSize: 10, fontWeight: 700, color: "#FFB300", letterSpacing: "0.8px" }}>
                PRIORITY RESPONSE
              </span>
            </div>
            <h1 style={{ fontSize: 18, fontWeight: 800, color: "white", margin: 0, lineHeight: 1.2 }}>
              {cfg.title}
            </h1>
            <p style={{ margin: "2px 0 0", color: "rgba(255,255,255,0.84)", fontSize: 11, lineHeight: 1.45 }}>
              {cfg.subtitle}
            </p>
          </div>
          <div
            aria-hidden="true"
            className="flex items-center justify-center rounded-xl"
            style={{ width: 44, height: 44, background: "rgba(255,255,255,0.16)", border: "1px solid rgba(255,255,255,0.28)" }}
          >
            <Icon size={18} color="white" />
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 pt-5 pb-8">
        <div
          className="rounded-2xl px-4 py-3 mb-4"
          style={{ background: cfg.bg, border: `1px solid ${cfg.color}50` }}
        >
          <div className="flex items-center gap-2 mb-2">
            <MapPin size={14} color={cfg.color} />
            <span style={{ fontSize: 12, fontWeight: 700, color: cfg.color, textTransform: "uppercase", letterSpacing: "0.4px" }}>
              Detected Location
            </span>
          </div>
          <p style={{ margin: 0, fontSize: 13, color: "#1F2937", lineHeight: 1.45 }}>
            {values.location}
          </p>
        </div>

        <Field id="reporterName" label="Reporter Full Name" icon={<UserCircle2 size={14} />} required={requiredSet.has("reporterName")}>
          <input id="reporterName" value={values.reporterName} onChange={e => setValue("reporterName", e.target.value)} style={inputStyle} placeholder="Enter your full name" autoComplete="name" />
        </Field>

        <Field id="contactPhone" label="Contact Number" icon={<Phone size={14} />} required={requiredSet.has("contactPhone")}>
          <input id="contactPhone" type="tel" value={values.contactPhone} onChange={e => setValue("contactPhone", e.target.value)} style={inputStyle} placeholder="+966 5X XXX XXXX" autoComplete="tel" />
        </Field>

        <div className="mb-4">
          <p style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 700, color: "#212121" }}>
            Immediate Actions Taken
          </p>
          <div className="grid grid-cols-1 gap-2">
            {cfg.actions.map(action => {
              const active = activeActions.includes(action);
              return (
                <button
                  key={action}
                  type="button"
                  onClick={() => toggleAction(action)}
                  aria-pressed={active}
                  className="w-full text-left px-4 py-3 rounded-xl transition-all"
                  style={{
                    background: active ? cfg.bg : "white",
                    border: active ? `1.5px solid ${cfg.color}` : "1px solid #D1D4D4",
                    color: active ? cfg.color : "#374151",
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  {action}
                </button>
              );
            })}
          </div>
        </div>

        <IncidentSpecificFields type={type} values={values} setValue={setValue} requiredSet={requiredSet} />

        <div className="mb-5">
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2"
            style={{
              minHeight: 48,
              borderRadius: 7,
              border: "1px dashed #A7AEC0",
              background: "white",
              color: "#525DC1",
              fontSize: 13,
              fontWeight: 700,
              fontFamily: "Readex Pro, Inter, sans-serif",
              cursor: "pointer",
            }}
            aria-label="Attach photo or video evidence"
          >
            <Camera size={16} aria-hidden="true" />
            Attach Photo / Video Evidence
          </button>
        </div>

        <EdsButton
          variant="danger"
          onClick={() => navigate("/emergency/sent", { state: { emergencyType: type } })}
          aria-label={`Submit ${cfg.title.toLowerCase()} report`}
          leftIcon={<CheckCircle2 size={20} color="white" strokeWidth={2.5} />}
          disabled={!canSubmit}
          style={{
            opacity: canSubmit ? 1 : 0.5,
            cursor: canSubmit ? "pointer" : "not-allowed",
          }}
        >
          Submit Emergency Report
        </EdsButton>

        <p style={{ fontSize: 11, color: "#6B7280", lineHeight: 1.5, textAlign: "center", marginTop: 12 }}>
          Required fields are based on emergency response standards to help dispatch teams act faster.
        </p>
      </div>
    </div>
  );
}
