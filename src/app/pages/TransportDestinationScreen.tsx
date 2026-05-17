/**
 * TransportDestinationScreen — Select destination on park map
 * Step 2: Interactive map for destination selection
 */

import { useNavigate, useLocation } from "react-router";
import { useState } from "react";
import { ArrowLeft, MapPin, Clock, Navigation } from "lucide-react";

const DESTINATIONS = [
  { id: "zone-a", name: "Zone A — Main Gate", travelTime: 5, zone: "A", coords: { x: 30, y: 25 } },
  { id: "zone-c", name: "Zone C — Fountain Plaza", travelTime: 8, zone: "C", coords: { x: 65, y: 40 } },
  { id: "zone-d", name: "Zone D — Media Library", travelTime: 12, zone: "D", coords: { x: 50, y: 70 } },
  { id: "parking", name: "Main Parking Area", travelTime: 6, zone: "P", coords: { x: 20, y: 60 } },
  { id: "events", name: "Event Center", travelTime: 10, zone: "E", coords: { x: 75, y: 65 } },
];

export function TransportDestinationScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const transportType = location.state?.transportType || "shuttle";
  const [selectedDest, setSelectedDest] = useState<string | null>(null);

  const selected = DESTINATIONS.find((d) => d.id === selectedDest);

  return (
    <div className="flex flex-col min-h-full" style={{ background: "#F0F2FA", fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div
        className="shrink-0"
        style={{
          background: "linear-gradient(135deg, #001081 0%, #525DC1 100%)",
          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <button
            type="button"
            onClick={() => navigate("/transport")}
            aria-label="Back to transport selection"
            className="flex items-center justify-center"
            style={{
              width: 44,
              height: 44,
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.25)",
              cursor: "pointer",
              borderRadius: 7,
            }}
          >
            <ArrowLeft size={20} color="white" aria-hidden="true" />
          </button>
          <div className="flex-1 text-center">
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", margin: 0 }}>Select Destination</p>
            <h1
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "white",
                margin: 0,
                fontFamily: "Readex Pro, Inter, sans-serif",
              }}
            >
              Where to?
            </h1>
          </div>
          <div style={{ width: 44 }} aria-hidden="true" />
        </div>
      </div>

      {/* Map view */}
      <div className="flex-1 flex flex-col" style={{ position: "relative" }}>
        {/* Interactive park map */}
        <div
          className="flex-1 relative"
          style={{
            background: "linear-gradient(135deg, #E8F4F8 0%, #F0F8FF 100%)",
            minHeight: 380,
          }}
        >
          {/* Map grid background */}
          <svg
            width="100%"
            height="100%"
            style={{ position: "absolute", inset: 0 }}
            aria-hidden="true"
          >
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D1E8F0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Current location (Zone B) */}
          <div
            style={{
              position: "absolute",
              left: "45%",
              top: "35%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <div
              className="flex items-center justify-center relative"
              style={{
                width: 52,
                height: 52,
                background: "#1FED93",
                borderRadius: "50%",
                border: "3px solid white",
                boxShadow: "0 4px 16px rgba(31,237,147,0.4)",
              }}
            >
              <Navigation size={22} color="#001081" fill="#001081" aria-hidden="true" />
              {/* Pulse ring */}
              <div
                style={{
                  position: "absolute",
                  inset: -8,
                  borderRadius: "50%",
                  border: "2px solid #1FED93",
                  animation: "pulse 2s infinite",
                  opacity: 0.4,
                }}
                aria-hidden="true"
              />
            </div>
            <div
              style={{
                position: "absolute",
                top: "calc(100% + 6px)",
                left: "50%",
                transform: "translateX(-50%)",
                whiteSpace: "nowrap",
                background: "#001081",
                color: "white",
                fontSize: 10,
                fontWeight: 700,
                padding: "4px 8px",
                borderRadius: 4,
              }}
            >
              You are here
            </div>
          </div>

          {/* Destination markers */}
          {DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => setSelectedDest(dest.id)}
              aria-label={`${dest.name} — ${dest.travelTime} minutes`}
              style={{
                position: "absolute",
                left: `${dest.coords.x}%`,
                top: `${dest.coords.y}%`,
                transform: "translate(-50%, -50%)",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <div
                className="flex items-center justify-center"
                style={{
                  width: selectedDest === dest.id ? 54 : 44,
                  height: selectedDest === dest.id ? 54 : 44,
                  background: selectedDest === dest.id ? "#001081" : "white",
                  borderRadius: "50%",
                  border: selectedDest === dest.id ? "3px solid #1FED93" : "3px solid #001081",
                  boxShadow:
                    selectedDest === dest.id
                      ? "0 6px 20px rgba(0,16,129,0.3)"
                      : "0 4px 12px rgba(0,16,129,0.2)",
                  transition: "all 0.2s ease",
                }}
              >
                <MapPin
                  size={selectedDest === dest.id ? 24 : 20}
                  color={selectedDest === dest.id ? "white" : "#001081"}
                  fill={selectedDest === dest.id ? "white" : "#001081"}
                  aria-hidden="true"
                />
              </div>
              {selectedDest === dest.id && (
                <div
                  style={{
                    position: "absolute",
                    top: "calc(100% + 6px)",
                    left: "50%",
                    transform: "translateX(-50%)",
                    whiteSpace: "nowrap",
                    background: "#001081",
                    color: "white",
                    fontSize: 10,
                    fontWeight: 700,
                    padding: "4px 8px",
                    borderRadius: 4,
                    zIndex: 10,
                  }}
                >
                  {dest.zone}
                </div>
              )}
            </button>
          ))}

          {/* Route line when destination selected */}
          {selected && (
            <svg
              width="100%"
              height="100%"
              style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1FED93" />
                  <stop offset="100%" stopColor="#001081" />
                </linearGradient>
              </defs>
              <line
                x1="45%"
                y1="35%"
                x2={`${selected.coords.x}%`}
                y2={`${selected.coords.y}%`}
                stroke="url(#routeGradient)"
                strokeWidth="3"
                strokeDasharray="8 4"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>

        {/* Destination list */}
        <div
          className="px-4 pt-4 pb-6"
          style={{
            background: "white",
            borderRadius: "20px 20px 0 0",
            boxShadow: "0 -4px 20px rgba(0,16,129,0.1)",
            marginTop: -20,
            position: "relative",
            zIndex: 10,
          }}
        >
          <div
            aria-hidden="true"
            style={{
              width: 40,
              height: 4,
              background: "#E6E8E8",
              borderRadius: 2,
              margin: "0 auto 16px",
            }}
          />

          <p
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: "#001081",
              marginBottom: 12,
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Popular Destinations
          </p>

          <div className="flex flex-col gap-2 mb-4">
            {DESTINATIONS.map((dest) => (
              <button
                key={dest.id}
                type="button"
                onClick={() => setSelectedDest(dest.id)}
                aria-label={`Select ${dest.name}`}
                className="w-full flex items-center gap-3 p-3 text-left transition-all"
                style={{
                  background: selectedDest === dest.id ? "#EEF0FB" : "#F9FAFB",
                  border: selectedDest === dest.id ? "2px solid #001081" : "1.5px solid #E6E8E8",
                  borderRadius: 7,
                  cursor: "pointer",
                }}
              >
                <div
                  className="flex items-center justify-center shrink-0"
                  style={{
                    width: 40,
                    height: 40,
                    background: selectedDest === dest.id ? "#001081" : "white",
                    borderRadius: 6,
                  }}
                >
                  <MapPin
                    size={18}
                    color={selectedDest === dest.id ? "white" : "#001081"}
                    aria-hidden="true"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#001081",
                      margin: 0,
                      lineHeight: 1.3,
                    }}
                  >
                    {dest.name}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock size={11} color="#6B7280" aria-hidden="true" />
                    <span style={{ fontSize: 11, color: "#6B7280" }}>{dest.travelTime} min travel</span>
                  </div>
                </div>
                {selectedDest === dest.id && (
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      background: "#1FED93",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path
                        d="M1 4L3.5 6.5L9 1"
                        stroke="#001081"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky footer button */}
      {selected && (
        <div
          className="shrink-0 px-4 pb-6 pt-4"
          style={{
            background: "white",
            borderTop: "1px solid #F0F2FA",
          }}
        >
          <button
            type="button"
            onClick={() =>
              navigate("/transport/booking", {
                state: { transportType, destination: selected },
              })
            }
            aria-label={`Confirm destination: ${selected.name}`}
            className="w-full flex items-center justify-center gap-2"
            style={{
              height: 52,
              background: "#001081",
              border: "none",
              cursor: "pointer",
              borderRadius: 7,
            }}
          >
            <span style={{ fontSize: 15, fontWeight: 700, color: "white" }}>
              Continue to {selected.zone}
            </span>
            <Clock size={16} color="white" aria-hidden="true" />
          </button>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.3); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
