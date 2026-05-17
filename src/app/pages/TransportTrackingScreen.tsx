/**
 * TransportTrackingScreen — Live trip tracking
 * Step 4: Real-time vehicle location and ETA
 */

import { useNavigate, useLocation } from "react-router";
import { useState, useEffect } from "react";
import { X, MapPin, Clock, Navigation, Phone, MessageCircle } from "lucide-react";

export function TransportTrackingScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { transportType, destination, bookingId } = location.state || {};
  const [vehicleProgress, setVehicleProgress] = useState(0);
  const [eta, setEta] = useState(destination?.travelTime || 8);

  const transportNames: Record<string, string> = {
    shuttle: "Electric Shuttle",
    "golf-cart": "Shared Golf Cart",
    scooter: "Smart Scooter",
  };

  const transportName = transportNames[transportType as string] || "Transport";

  // Simulate vehicle movement
  useEffect(() => {
    const interval = setInterval(() => {
      setVehicleProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
      setEta((prev) => Math.max(0, prev - 0.15));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Calculate vehicle position on route
  const vehicleX = 45 + (vehicleProgress / 100) * ((destination?.coords?.x || 65) - 45);
  const vehicleY = 35 + (vehicleProgress / 100) * ((destination?.coords?.y || 40) - 35);

  return (
    <div className="flex flex-col min-h-full" style={{ background: "#F0F2FA", fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div
        className="shrink-0 relative z-20"
        style={{
          background: "linear-gradient(135deg, #001081 0%, #525DC1 100%)",
        }}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <div className="flex-1">
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", margin: 0 }}>Live Tracking</p>
            <h1
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "white",
                margin: 0,
                fontFamily: "Readex Pro, Inter, sans-serif",
              }}
            >
              {transportName}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => navigate("/")}
            aria-label="Close tracking"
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
            <X size={20} color="white" aria-hidden="true" />
          </button>
        </div>

        {/* ETA banner */}
        <div
          className="mx-5 mb-4 px-4 py-3 flex items-center justify-between"
          style={{
            background: vehicleProgress >= 100 ? "#1FED93" : "rgba(255,255,255,0.18)",
            backdropFilter: "blur(10px)",
            border: vehicleProgress >= 100 ? "2px solid #10E882" : "1px solid rgba(255,255,255,0.3)",
            borderRadius: 7,
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex items-center justify-center shrink-0"
              style={{
                width: 40,
                height: 40,
                background: vehicleProgress >= 100 ? "#001081" : "rgba(255,255,255,0.25)",
                borderRadius: 6,
              }}
            >
              <Clock
                size={20}
                color={vehicleProgress >= 100 ? "white" : "white"}
                aria-hidden="true"
              />
            </div>
            <div>
              <p
                style={{
                  fontSize: 11,
                  color: vehicleProgress >= 100 ? "#001081" : "rgba(255,255,255,0.8)",
                  margin: 0,
                }}
              >
                {vehicleProgress >= 100 ? "Arrived" : "Estimated Arrival"}
              </p>
              <p
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: vehicleProgress >= 100 ? "#001081" : "white",
                  margin: 0,
                }}
              >
                {vehicleProgress >= 100 ? "Your ride is here!" : `${Math.ceil(eta)} min`}
              </p>
            </div>
          </div>
          <div
            style={{
              fontSize: 28,
            }}
          >
            {vehicleProgress >= 100 ? "🎉" : "🚗"}
          </div>
        </div>
      </div>

      {/* Map view */}
      <div className="flex-1 relative">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #E8F4F8 0%, #F0F8FF 100%)",
          }}
        >
          {/* Map grid background */}
          <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
            <defs>
              <pattern id="trackGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D1E8F0" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#trackGrid)" />
          </svg>

          {/* Route line */}
          <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }} aria-hidden="true">
            <defs>
              <linearGradient id="activeRoute" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1FED93" />
                <stop offset={`${vehicleProgress}%`} stopColor="#1FED93" />
                <stop offset={`${vehicleProgress}%`} stopColor="#C2C7E9" />
                <stop offset="100%" stopColor="#C2C7E9" />
              </linearGradient>
            </defs>
            <line
              x1="45%"
              y1="35%"
              x2={`${destination?.coords?.x || 65}%`}
              y2={`${destination?.coords?.y || 40}%`}
              stroke="url(#activeRoute)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          {/* Your location (pickup) */}
          <div
            style={{
              position: "absolute",
              left: "45%",
              top: "35%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <div
              className="flex items-center justify-center"
              style={{
                width: 48,
                height: 48,
                background: "#1FED93",
                borderRadius: "50%",
                border: "3px solid white",
                boxShadow: "0 4px 16px rgba(31,237,147,0.4)",
              }}
            >
              <MapPin size={22} color="#001081" fill="#001081" aria-hidden="true" />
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
              Pickup
            </div>
          </div>

          {/* Destination */}
          <div
            style={{
              position: "absolute",
              left: `${destination?.coords?.x || 65}%`,
              top: `${destination?.coords?.y || 40}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div
              className="flex items-center justify-center"
              style={{
                width: 48,
                height: 48,
                background: "#001081",
                borderRadius: "50%",
                border: "3px solid white",
                boxShadow: "0 4px 16px rgba(0,16,129,0.3)",
              }}
            >
              <MapPin size={22} color="white" fill="white" aria-hidden="true" />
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
              Destination
            </div>
          </div>

          {/* Moving vehicle */}
          <div
            style={{
              position: "absolute",
              left: `${vehicleX}%`,
              top: `${vehicleY}%`,
              transform: "translate(-50%, -50%)",
              transition: "all 1s linear",
            }}
          >
            <div
              className="flex items-center justify-center relative"
              style={{
                width: 56,
                height: 56,
                background: "white",
                borderRadius: "50%",
                border: "4px solid #1FED93",
                boxShadow: "0 8px 24px rgba(31,237,147,0.5)",
              }}
            >
              <Navigation
                size={24}
                color="#001081"
                fill="#001081"
                aria-hidden="true"
                style={{
                  transform: `rotate(${
                    Math.atan2(
                      (destination?.coords?.y || 40) - 35,
                      (destination?.coords?.x || 65) - 45
                    ) *
                      (180 / Math.PI) +
                    90
                  }deg)`,
                }}
              />
              {/* Pulse rings */}
              <div
                style={{
                  position: "absolute",
                  inset: -12,
                  borderRadius: "50%",
                  border: "3px solid #1FED93",
                  animation: "trackPulse 2s infinite",
                }}
                aria-hidden="true"
              />
              <div
                style={{
                  position: "absolute",
                  inset: -20,
                  borderRadius: "50%",
                  border: "2px solid #1FED93",
                  animation: "trackPulse 2s 0.5s infinite",
                }}
                aria-hidden="true"
              />
            </div>
            {/* Live badge */}
            <div
              style={{
                position: "absolute",
                top: -6,
                left: "50%",
                transform: "translateX(-50%)",
                background: "#1FED93",
                color: "#001081",
                fontSize: 9,
                fontWeight: 800,
                padding: "3px 8px",
                borderRadius: 10,
                border: "2px solid white",
                letterSpacing: "0.5px",
                whiteSpace: "nowrap",
              }}
            >
              🔴 LIVE
            </div>
          </div>
        </div>
      </div>

      {/* Bottom info panel */}
      <div
        className="shrink-0 px-4 pt-5 pb-6"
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
            margin: "0 auto 20px",
          }}
        />

        {/* Trip info */}
        <div
          className="p-4 mb-4"
          style={{
            background: "#F9FAFB",
            border: "1.5px solid #E6E8E8",
            borderRadius: 7,
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p style={{ fontSize: 11, color: "#6B7280", margin: 0 }}>Booking ID</p>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#001081", margin: "2px 0 0" }}>
                {bookingId || "SP-12345678"}
              </p>
            </div>
            <div
              className="px-3 py-1.5"
              style={{
                background: vehicleProgress >= 100 ? "#E9FDF4" : "#EEF0FB",
                borderRadius: 6,
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: vehicleProgress >= 100 ? "#10774A" : "#001081",
                }}
              >
                {vehicleProgress >= 100 ? "Arrived" : "En Route"}
              </span>
            </div>
          </div>

          <div
            style={{
              height: 1,
              background: "#E6E8E8",
              margin: "12px 0",
            }}
          />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin size={14} color="#6B7280" aria-hidden="true" />
              <span style={{ fontSize: 13, color: "#374151" }}>
                {destination?.name || "Selected Destination"}
              </span>
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#001081" }}>
              {Math.round(vehicleProgress)}%
            </span>
          </div>

          {/* Progress bar */}
          <div
            className="mt-3"
            style={{
              height: 6,
              background: "#E6E8E8",
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${vehicleProgress}%`,
                background: "linear-gradient(90deg, #1FED93 0%, #10E882 100%)",
                transition: "width 1s linear",
                borderRadius: 3,
              }}
            />
          </div>
        </div>

        {/* Driver contact (optional) */}
        {transportType === "shuttle" && (
          <div className="flex gap-3 mb-4">
            <button
              type="button"
              aria-label="Call driver"
              className="flex-1 flex items-center justify-center gap-2"
              style={{
                height: 44,
                background: "#F0F2FA",
                border: "1.5px solid #C2C7E9",
                cursor: "pointer",
                borderRadius: 7,
              }}
            >
              <Phone size={16} color="#001081" aria-hidden="true" />
              <span style={{ fontSize: 13, fontWeight: 600, color: "#001081" }}>Call</span>
            </button>
            <button
              type="button"
              aria-label="Message driver"
              className="flex-1 flex items-center justify-center gap-2"
              style={{
                height: 44,
                background: "#F0F2FA",
                border: "1.5px solid #C2C7E9",
                cursor: "pointer",
                borderRadius: 7,
              }}
            >
              <MessageCircle size={16} color="#001081" aria-hidden="true" />
              <span style={{ fontSize: 13, fontWeight: 600, color: "#001081" }}>Message</span>
            </button>
          </div>
        )}

        {/* Main action button */}
        {vehicleProgress >= 100 ? (
          <button
            type="button"
            onClick={() => navigate("/")}
            aria-label="Trip complete, return to home"
            className="w-full flex items-center justify-center"
            style={{
              height: 52,
              background: "#1FED93",
              border: "none",
              cursor: "pointer",
              borderRadius: 7,
            }}
          >
            <span style={{ fontSize: 15, fontWeight: 700, color: "#001081" }}>Trip Complete ✓</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigate("/")}
            aria-label="Cancel ride"
            className="w-full flex items-center justify-center"
            style={{
              height: 52,
              background: "white",
              border: "1.5px solid #E6E8E8",
              cursor: "pointer",
              borderRadius: 7,
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 600, color: "#6B7280" }}>Cancel Ride</span>
          </button>
        )}
      </div>

      <style>{`
        @keyframes trackPulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 0; transform: scale(1.4); }
        }
      `}</style>
    </div>
  );
}
