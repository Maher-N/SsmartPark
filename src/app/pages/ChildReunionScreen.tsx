/**
 * ChildReunionScreen — Smart Park EDS
 * Step 5 (final) of the Lost Child flow.
 *
 * The parent confirms the reunion.
 * Shown: case closed, timeline recap, rating, return home.
 *
 * Route: /emergency/reunion
 */

import { useNavigate } from "react-router";
import { useState } from "react";
import {
  Home, Star, CheckCircle, Clock, Shield,
  MapPin, User, MessageSquare, Heart,
} from "lucide-react";
import { EdsButton } from "../components/EdsButton";
import { useChildFound } from "../context/ChildFoundContext";

/* ── EDS tokens ────────────────────────────────────────── */
const BLUE      = "#001081";
const PURPLE    = "#525DC1";
const MINT      = "#1FED93";
const GREEN     = "#00A86B";
const APP_BG    = "#F7F8FC";
const CARD_BG   = "#FFFFFF";
const BORDER    = "#F0F2FA";
const TEXT_HI   = "#212121";
const TEXT_LO   = "#6B7280";
const FONT      = "Inter, sans-serif";
const FONT_HEAD = "Readex Pro, Inter, sans-serif";

export function ChildReunionScreen() {
  const navigate = useNavigate();
  const { resetAlert } = useChildFound();
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  /* ── Timeline steps (defined inside to avoid module-level JSX) ── */
  const TIMELINE = [
    { label: "Alert Submitted",   time: "9:41 AM", icon: <Shield size={14} color={MINT} /> },
    { label: "Team Dispatched",   time: "9:41 AM", icon: <Shield size={14} color={MINT} /> },
    { label: "Search Completed",  time: "9:43 AM", icon: <MapPin  size={14} color={MINT} /> },
    { label: "Ali Located",       time: "9:49 AM", icon: <User    size={14} color={MINT} /> },
    { label: "Reunion Confirmed", time: "9:52 AM", icon: <CheckCircle size={14} color={MINT} />, highlight: true },
  ];

  const submitRating = () => {
    if (rating > 0) setSubmitted(true);
  };

  return (
    <div
      className="flex flex-col min-h-full"
      style={{ background: APP_BG, fontFamily: FONT }}
    >

      {/* ── Celebration hero ─────────────────────── */}
      <div
        className="shrink-0 flex flex-col items-center px-5 pt-10 pb-8 relative overflow-hidden"
        style={{ background: `linear-gradient(160deg, ${BLUE} 0%, #0B1A8E 55%, #525DC1 100%)` }}
      >
        {/* Decorative circles */}
        {[140, 220, 300].map((sz, i) => (
          <div
            key={i}
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "50%", top: "50%",
              width: sz, height: sz,
              borderRadius: "50%",
              transform: "translate(-50%, -50%)",
              border: "1px solid rgba(255,255,255,0.07)",
              pointerEvents: "none",
            }}
          />
        ))}

        {/* Big emoji / badge */}
        <div
          style={{
            width: 96, height: 96, borderRadius: "50%",
            background: MINT,
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: `0 0 0 12px rgba(31,237,147,0.15), 0 12px 32px rgba(31,237,147,0.35)`,
            marginBottom: 20,
            position: "relative",
            zIndex: 1,
          }}
          aria-hidden="true"
        >
          <Heart size={44} color={BLUE} fill={BLUE} strokeWidth={1.5} />
        </div>

        <h1
          style={{
            fontSize: 28, fontWeight: 900, color: "white",
            textAlign: "center", margin: 0, fontFamily: FONT_HEAD,
            lineHeight: 1.2, position: "relative", zIndex: 1,
          }}
        >
          Safely Reunited!
        </h1>
        <p
          style={{
            fontSize: 14, color: "rgba(255,255,255,0.75)",
            textAlign: "center", margin: "10px 0 0",
            maxWidth: 240, lineHeight: 1.55,
            position: "relative", zIndex: 1,
          }}
        >
          Ali Mohamed is back with his family. Case closed.
        </p>

        {/* Case closed badge */}
        <div
          className="mt-5 flex items-center gap-2 px-4 py-2"
          style={{
            background: "rgba(31,237,147,0.12)",
            borderRadius: 100,
            border: `1.5px solid ${MINT}40`,
            position: "relative", zIndex: 1,
          }}
          role="status"
          aria-label="Case SP-2024-0847 is now closed"
        >
          <CheckCircle size={14} color={MINT} aria-hidden="true" />
          <span style={{ fontSize: 12, fontWeight: 700, color: MINT }}>
            Case SP-2024-0847 — Closed
          </span>
        </div>
      </div>

      {/* ── Body ─────────────────────────────────── */}
      <div className="flex-1 px-4 pt-5 pb-4">

        {/* Response time stat */}
        <div
          className="flex items-center gap-4 px-4 py-4 mb-4"
          style={{
            background: CARD_BG, borderRadius: 7,
            border: `1px solid ${BORDER}`,
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
          }}
        >
          <div
            style={{
              width: 48, height: 48, borderRadius: 12,
              background: "#E6FDF4",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}
            aria-hidden="true"
          >
            <Clock size={22} color={GREEN} />
          </div>
          <div>
            <p style={{ fontSize: 11, color: TEXT_LO, margin: 0 }}>Total response time</p>
            <p style={{ fontSize: 22, fontWeight: 900, color: GREEN, margin: "2px 0 0", fontFamily: FONT_HEAD }}>
              11 minutes
            </p>
          </div>
          <div
            className="ml-auto px-3 py-1 rounded-full"
            style={{ background: "#E6FDF4", flexShrink: 0 }}
            aria-label="Excellent response time"
          >
            <span style={{ fontSize: 11, fontWeight: 700, color: GREEN }}>Excellent</span>
          </div>
        </div>

        {/* Timeline recap */}
        <div
          style={{
            background: CARD_BG, borderRadius: 7,
            border: `1px solid ${BORDER}`,
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
            padding: "16px",
            marginBottom: 12,
          }}
        >
          <p style={{ fontSize: 12, fontWeight: 700, color: PURPLE, textTransform: "uppercase", letterSpacing: "0.5px", margin: "0 0 12px" }}>
            Incident Timeline
          </p>

          <ol aria-label="Incident timeline">
            {TIMELINE.map((item, i) => {
              const isLast = i === TIMELINE.length - 1;
              return (
                <li key={item.label} className="flex gap-3">
                  {/* Track */}
                  <div className="flex flex-col items-center" style={{ width: 28 }}>
                    <div
                      style={{
                        width: 28, height: 28, borderRadius: "50%",
                        background: item.highlight ? BLUE : "#E6FDF4",
                        border: `2px solid ${item.highlight ? MINT : "#00C853"}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0,
                      }}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </div>
                    {!isLast && (
                      <div
                        style={{
                          width: 2, flex: 1, minHeight: 18,
                          marginTop: 2, marginBottom: 2,
                          background: MINT,
                          borderRadius: 1,
                        }}
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div
                    className="flex items-center justify-between flex-1"
                    style={{ paddingBottom: isLast ? 0 : 16, paddingTop: 4 }}
                    aria-hidden="true"
                  >
                    <p style={{
                      fontSize: 13,
                      fontWeight: item.highlight ? 700 : 500,
                      color: item.highlight ? BLUE : TEXT_HI,
                      margin: 0,
                    }}>
                      {item.label}
                    </p>
                    <div className="flex items-center gap-1.5">
                      {item.highlight && (
                        <span
                          style={{
                            fontSize: 9, fontWeight: 700,
                            background: MINT, color: BLUE,
                            borderRadius: 4, padding: "2px 6px",
                          }}
                        >
                          NOW
                        </span>
                      )}
                      <span style={{ fontSize: 11, color: TEXT_LO }}>{item.time}</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Rating card */}
        <div
          style={{
            background: CARD_BG, borderRadius: 7,
            border: `1px solid ${BORDER}`,
            boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
            padding: "16px",
            marginBottom: 16,
          }}
        >
          {submitted ? (
            <div className="flex flex-col items-center py-3">
              <CheckCircle size={28} color={GREEN} aria-hidden="true" />
              <p style={{ fontSize: 14, fontWeight: 700, color: GREEN, margin: "8px 0 4px", fontFamily: FONT_HEAD }}>
                Thank you for your feedback!
              </p>
              <p style={{ fontSize: 12, color: TEXT_LO, margin: 0, textAlign: "center" }}>
                Your rating helps us improve our emergency response.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-1">
                <MessageSquare size={15} color={PURPLE} aria-hidden="true" />
                <p style={{ fontSize: 12, fontWeight: 700, color: PURPLE, textTransform: "uppercase", letterSpacing: "0.4px", margin: 0 }}>
                  Rate Our Response
                </p>
              </div>
              <p style={{ fontSize: 12, color: TEXT_LO, margin: "4px 0 12px" }}>
                How would you rate Smart Park Security today?
              </p>

              {/* Star rating */}
              <div
                className="flex justify-center gap-2 mb-3"
                role="group"
                aria-label="Rate the security response from 1 to 5 stars"
              >
                {[1, 2, 3, 4, 5].map(s => (
                  <button
                    key={s}
                    type="button"
                    aria-label={`${s} star${s > 1 ? "s" : ""}`}
                    aria-pressed={rating >= s}
                    onClick={() => setRating(s)}
                    onMouseEnter={() => setHovered(s)}
                    onMouseLeave={() => setHovered(0)}
                    style={{
                      background: "none", border: "none", cursor: "pointer",
                      padding: 4, borderRadius: 4,
                      transition: "transform 0.1s",
                      transform: hovered === s ? "scale(1.25)" : "scale(1)",
                    }}
                  >
                    <Star
                      size={32}
                      color={(hovered || rating) >= s ? "#FFB300" : "#E5E7EB"}
                      fill={(hovered || rating) >= s ? "#FFB300" : "none"}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>

              {rating > 0 && (
                <button
                  type="button"
                  onClick={submitRating}
                  aria-label="Submit your rating"
                  style={{
                    width: "100%", height: 44, borderRadius: 7,
                    background: BLUE,
                    border: "none",
                    cursor: "pointer",
                    fontSize: 14, fontWeight: 700, color: "white",
                    fontFamily: "Readex Pro, Inter, sans-serif",
                  }}
                >
                  Submit Rating
                </button>
              )}
            </>
          )}
        </div>

        {/* Safety reminder note */}
        <div
          className="flex items-start gap-3 px-4 py-3 mb-2"
          style={{
            background: "#EEF0FB",
            borderRadius: 12,
            border: `1px solid #C2C7E9`,
          }}
          role="note"
        >
          <Shield size={16} color={PURPLE} aria-hidden="true" style={{ flexShrink: 0, marginTop: 1 }} />
          <p style={{ fontSize: 12, color: BLUE, margin: 0, lineHeight: 1.6 }}>
            For extra safety, consider setting a <strong>family meeting point</strong> before your next visit.
            You can configure this in{" "}
            <strong>Profile → Family Safety Settings</strong>.
          </p>
        </div>

      </div>

      {/* ── Sticky bottom CTA ── */}
      <div
        style={{
          position: "sticky",
          bottom: 0,
          background: "white",
          borderTop: `1px solid ${BORDER}`,
          padding: "12px 16px 20px",
          zIndex: 10,
          boxShadow: "0 -4px 16px rgba(0,0,0,0.08)",
        }}
      >
        <EdsButton
          variant="primary"
          onClick={() => { resetAlert(); navigate("/"); }}
          aria-label="Return to Smart Park home screen"
          leftIcon={<Home size={17} color={MINT} />}
        >
          Return to Smart Park Home
        </EdsButton>
      </div>
    </div>
  );
}