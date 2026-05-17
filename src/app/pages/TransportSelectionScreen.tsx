/**
 * TransportSelectionScreen — Internal Park Transportation
 * Step 1: Select transport type and view availability
 */

import { useNavigate } from "react-router";
import { ArrowLeft, Bus, Car, Bike, Clock, MapPin, Users, Battery } from "lucide-react";

const TRANSPORT_OPTIONS = [
  {
    id: "shuttle",
    name: "Electric Shuttle",
    icon: Bus,
    capacity: "12 passengers",
    minutesAway: 3,
    description: "Eco-friendly shuttle service",
    color: "#001081",
    bgColor: "#EEF0FB",
    available: true,
  },
  {
    id: "golf-cart",
    name: "Shared Golf Cart",
    icon: Car,
    capacity: "4 passengers",
    minutesAway: 7,
    description: "Quick point-to-point transport",
    color: "#525DC1",
    bgColor: "#F0F2FA",
    available: true,
  },
  {
    id: "scooter",
    name: "Smart Scooter",
    icon: Bike,
    capacity: "1 passenger",
    minutesAway: 1,
    description: "Personal mobility device",
    color: "#10774A",
    bgColor: "#E9FDF4",
    available: true,
  },
];

export function TransportSelectionScreen() {
  const navigate = useNavigate();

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
            onClick={() => navigate("/")}
            aria-label="Back to home"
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
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", margin: 0 }}>Internal Transport</p>
            <h1
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "white",
                margin: 0,
                fontFamily: "Readex Pro, Inter, sans-serif",
              }}
            >
              Choose Your Ride
            </h1>
          </div>
          <div style={{ width: 44 }} aria-hidden="true" />
        </div>

        {/* Current location banner */}
        <div
          className="flex items-center gap-2 mx-5 mb-4 px-4 py-3"
          style={{
            background: "rgba(255,255,255,0.18)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.3)",
            borderRadius: 7,
          }}
        >
          <MapPin size={16} color="#1FED93" aria-hidden="true" />
          <div className="flex-1">
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.8)", margin: 0 }}>Your Location</p>
            <p style={{ fontSize: 13, fontWeight: 600, color: "white", margin: 0 }}>Zone B — Rose Garden</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pt-5 pb-6">
        <p
          style={{
            fontSize: 13,
            color: "#6B7280",
            marginBottom: 16,
            lineHeight: 1.5,
          }}
        >
          Select your preferred transport method. All options are eco-friendly and designed for park-wide mobility.
        </p>

        {/* Transport options */}
        <div className="flex flex-col gap-3">
          {TRANSPORT_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => navigate("/transport/destination", { state: { transportType: option.id } })}
              aria-label={`${option.name} — ${option.minutesAway} minutes away`}
              className="w-full text-left transition-transform active:scale-[0.98]"
              style={{
                background: "white",
                border: "1.5px solid #E6E8E8",
                borderRadius: 7,
                boxShadow: "0 2px 12px rgba(0,16,129,0.08)",
                padding: 0,
                cursor: "pointer",
              }}
            >
              <div className="flex items-center gap-4 p-4">
                {/* Icon */}
                <div
                  className="flex items-center justify-center shrink-0"
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 7,
                    background: option.bgColor,
                  }}
                  aria-hidden="true"
                >
                  <option.icon size={28} color={option.color} strokeWidth={1.8} />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p style={{ fontSize: 16, fontWeight: 700, color: "#001081", margin: 0, lineHeight: 1.3 }}>
                    {option.name}
                  </p>
                  <p style={{ fontSize: 12, color: "#6B7280", margin: "2px 0 6px" }}>{option.description}</p>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Users size={12} color="#9CA3AF" aria-hidden="true" />
                      <span style={{ fontSize: 11, color: "#6B7280" }}>{option.capacity}</span>
                    </div>
                    {option.id === "scooter" && (
                      <div className="flex items-center gap-1">
                        <Battery size={12} color="#10774A" aria-hidden="true" />
                        <span style={{ fontSize: 11, color: "#10774A", fontWeight: 600 }}>95%</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Minutes away badge */}
                <div
                  className="flex flex-col items-center justify-center shrink-0"
                  style={{
                    minWidth: 68,
                    height: 68,
                    background:
                      option.minutesAway <= 3
                        ? "linear-gradient(135deg, #1FED93 0%, #10E882 100%)"
                        : "linear-gradient(135deg, #525DC1 0%, #6670CC 100%)",
                    borderRadius: 7,
                  }}
                >
                  <Clock size={18} color="white" aria-hidden="true" strokeWidth={2} />
                  <p style={{ fontSize: 24, fontWeight: 800, color: "white", margin: "2px 0 0", lineHeight: 1 }}>
                    {option.minutesAway}
                  </p>
                  <p style={{ fontSize: 10, color: "rgba(255,255,255,0.95)", margin: 0 }}>min away</p>
                </div>
              </div>

              {/* Bottom accent bar */}
              <div
                aria-hidden="true"
                style={{
                  height: 4,
                  background: option.color,
                  borderRadius: "0 0 6px 6px",
                }}
              />
            </button>
          ))}
        </div>

        {/* Info note */}
        <div
          className="flex items-start gap-3 p-4 mt-5"
          style={{
            background: "white",
            border: "1.5px solid #E6E8E8",
            borderRadius: 7,
          }}
        >
          <div
            className="flex items-center justify-center shrink-0"
            style={{
              width: 32,
              height: 32,
              borderRadius: 6,
              background: "#FFF9E6",
            }}
          >
            <span style={{ fontSize: 16 }}>ℹ️</span>
          </div>
          <div className="flex-1">
            <p style={{ fontSize: 13, fontWeight: 600, color: "#001081", margin: 0, lineHeight: 1.4 }}>
              All rides are free
            </p>
            <p style={{ fontSize: 12, color: "#6B7280", margin: "2px 0 0", lineHeight: 1.5 }}>
              Internal park transportation is complimentary for all visitors with valid park entry.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
