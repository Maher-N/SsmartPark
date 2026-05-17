/**
 * TransportBookingScreen — Booking confirmation with digital pass
 * Step 3: Confirmation screen with QR code for boarding
 */

import { useNavigate, useLocation } from "react-router";
import { CheckCircle2, Clock, MapPin, User, Share2, Calendar } from "lucide-react";
import { useEffect, useState } from "react";

export function TransportBookingScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { transportType, destination } = location.state || {};
  const [countdown, setCountdown] = useState(5);

  const transportNames: Record<string, string> = {
    shuttle: "Electric Shuttle",
    "golf-cart": "Shared Golf Cart",
    scooter: "Smart Scooter",
  };

  const transportName = transportNames[transportType as string] || "Transport";
  const bookingId = `SP-${Date.now().toString().slice(-8)}`;

  // Auto-redirect countdown
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      navigate("/transport/tracking", { state: { transportType, destination, bookingId } });
    }
  }, [countdown, navigate, transportType, destination, bookingId]);

  return (
    <div
      className="flex flex-col min-h-full"
      style={{
        background: "linear-gradient(135deg, #E9FDF4 0%, #F0FFF8 100%)",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Success header */}
      <div className="shrink-0 flex flex-col items-center pt-8 pb-6 px-5">
        <div
          className="flex items-center justify-center mb-4"
          style={{
            width: 72,
            height: 72,
            background: "#1FED93",
            borderRadius: "50%",
            boxShadow: "0 8px 24px rgba(31,237,147,0.3)",
          }}
        >
          <CheckCircle2 size={38} color="#001081" strokeWidth={2.5} aria-hidden="true" />
        </div>
        <h1
          style={{
            fontSize: 24,
            fontWeight: 800,
            color: "#001081",
            margin: "0 0 6px",
            fontFamily: "Readex Pro, Inter, sans-serif",
            textAlign: "center",
          }}
        >
          Booking Confirmed!
        </h1>
        <p style={{ fontSize: 14, color: "#10774A", margin: 0, textAlign: "center" }}>
          Your ride is on the way
        </p>
      </div>

      {/* Main content */}
      <div className="flex-1 px-4 pb-6">
        {/* QR Code card */}
        <div
          className="mb-4"
          style={{
            background: "white",
            border: "2px solid #1FED93",
            borderRadius: 7,
            boxShadow: "0 8px 24px rgba(0,16,129,0.12)",
            overflow: "hidden",
          }}
        >
          {/* QR Code section */}
          <div className="flex flex-col items-center py-6 px-5">
            <p
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#001081",
                marginBottom: 12,
                textTransform: "uppercase",
                letterSpacing: "0.8px",
              }}
            >
              Digital Boarding Pass
            </p>

            {/* QR Code placeholder */}
            <div
              className="flex items-center justify-center mb-4"
              style={{
                width: 180,
                height: 180,
                background: "white",
                border: "3px solid #E6E8E8",
                borderRadius: 12,
                position: "relative",
              }}
            >
              {/* Simplified QR-like pattern */}
              <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
                <rect x="10" y="10" width="40" height="40" fill="#001081" rx="4" />
                <rect x="110" y="10" width="40" height="40" fill="#001081" rx="4" />
                <rect x="10" y="110" width="40" height="40" fill="#001081" rx="4" />
                <rect x="20" y="20" width="20" height="20" fill="white" rx="2" />
                <rect x="120" y="20" width="20" height="20" fill="white" rx="2" />
                <rect x="20" y="120" width="20" height="20" fill="white" rx="2" />
                {/* Data pattern */}
                <rect x="60" y="15" width="8" height="8" fill="#001081" />
                <rect x="75" y="15" width="8" height="8" fill="#001081" />
                <rect x="90" y="15" width="8" height="8" fill="#001081" />
                <rect x="60" y="30" width="8" height="8" fill="#001081" />
                <rect x="90" y="30" width="8" height="8" fill="#001081" />
                <rect x="15" y="60" width="8" height="8" fill="#001081" />
                <rect x="30" y="60" width="8" height="8" fill="#001081" />
                <rect x="15" y="75" width="8" height="8" fill="#001081" />
                <rect x="30" y="90" width="8" height="8" fill="#001081" />
                <rect x="60" y="60" width="35" height="35" fill="#001081" rx="4" />
                <rect x="68" y="68" width="19" height="19" fill="white" rx="2" />
                <rect x="110" y="60" width="8" height="8" fill="#001081" />
                <rect x="125" y="60" width="8" height="8" fill="#001081" />
                <rect x="140" y="60" width="8" height="8" fill="#001081" />
                <rect x="110" y="75" width="8" height="8" fill="#001081" />
                <rect x="140" y="75" width="8" height="8" fill="#001081" />
                <rect x="125" y="90" width="8" height="8" fill="#001081" />
                <rect x="60" y="110" width="8" height="8" fill="#001081" />
                <rect x="75" y="110" width="8" height="8" fill="#001081" />
                <rect x="90" y="110" width="8" height="8" fill="#001081" />
                <rect x="110" y="125" width="8" height="8" fill="#001081" />
                <rect x="125" y="125" width="8" height="8" fill="#001081" />
                <rect x="140" y="125" width="8" height="8" fill="#001081" />
                <rect x="60" y="140" width="8" height="8" fill="#001081" />
                <rect x="90" y="140" width="8" height="8" fill="#001081" />
              </svg>
            </div>

            <div
              className="flex items-center justify-center gap-2 px-4 py-2"
              style={{
                background: "#F0F2FA",
                borderRadius: 7,
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 700, color: "#001081", letterSpacing: "0.5px" }}>
                {bookingId}
              </span>
            </div>
          </div>

          {/* Details section */}
          <div
            style={{
              background: "#F9FAFB",
              borderTop: "1px solid #E6E8E8",
              padding: "16px 20px",
            }}
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <div
                  className="flex items-center justify-center shrink-0"
                  style={{ width: 36, height: 36, background: "#EEF0FB", borderRadius: 6 }}
                >
                  <User size={18} color="#001081" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <p style={{ fontSize: 11, color: "#6B7280", margin: 0 }}>Transport Type</p>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "#001081", margin: "2px 0 0" }}>
                    {transportName}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div
                  className="flex items-center justify-center shrink-0"
                  style={{ width: 36, height: 36, background: "#E9FDF4", borderRadius: 6 }}
                >
                  <MapPin size={18} color="#10774A" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <p style={{ fontSize: 11, color: "#6B7280", margin: 0 }}>Destination</p>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "#001081", margin: "2px 0 0" }}>
                    {destination?.name || "Selected Location"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div
                  className="flex items-center justify-center shrink-0"
                  style={{ width: 36, height: 36, background: "#FFF9E6", borderRadius: 6 }}
                >
                  <Clock size={18} color="#D97706" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <p style={{ fontSize: 11, color: "#6B7280", margin: 0 }}>Estimated Arrival</p>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "#001081", margin: "2px 0 0" }}>
                    {destination?.travelTime || 8} minutes
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div
                  className="flex items-center justify-center shrink-0"
                  style={{ width: 36, height: 36, background: "#F3E8FF", borderRadius: 6 }}
                >
                  <Calendar size={18} color="#7B1FA2" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <p style={{ fontSize: 11, color: "#6B7280", margin: 0 }}>Booked On</p>
                  <p style={{ fontSize: 14, fontWeight: 600, color: "#001081", margin: "2px 0 0" }}>
                    {new Date().toLocaleString("en-US", {
                      month: "short",
                      day: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Instructions card */}
        <div
          className="p-4 mb-4"
          style={{
            background: "white",
            border: "1.5px solid #E6E8E8",
            borderRadius: 7,
          }}
        >
          <div className="flex items-start gap-3">
            <div
              className="flex items-center justify-center shrink-0"
              style={{
                width: 32,
                height: 32,
                background: "#EEF0FB",
                borderRadius: 6,
              }}
            >
              <span style={{ fontSize: 16 }}>📱</span>
            </div>
            <div className="flex-1">
              <p style={{ fontSize: 13, fontWeight: 600, color: "#001081", margin: 0 }}>
                Show this QR code to board
              </p>
              <p style={{ fontSize: 12, color: "#6B7280", margin: "4px 0 0", lineHeight: 1.5 }}>
                Present your digital boarding pass when your {transportName.toLowerCase()} arrives. The
                driver will scan it to confirm your booking.
              </p>
            </div>
          </div>
        </div>

        {/* Auto-redirect notice */}
        <div
          className="flex items-center justify-center gap-2 p-3"
          style={{
            background: "rgba(0,16,129,0.05)",
            borderRadius: 7,
            border: "1px solid rgba(0,16,129,0.1)",
          }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              background: "#1FED93",
              borderRadius: "50%",
              animation: "pulse2 1.5s infinite",
            }}
            aria-hidden="true"
          />
          <span style={{ fontSize: 12, color: "#001081", fontWeight: 500 }}>
            Starting live tracking in {countdown}s...
          </span>
        </div>
      </div>

      {/* Footer buttons */}
      <div
        className="shrink-0 px-4 pb-6 pt-4 flex gap-3"
        style={{
          background: "white",
          borderTop: "1px solid #E6E8E8",
        }}
      >
        <button
          type="button"
          aria-label="Share booking details"
          className="flex items-center justify-center"
          style={{
            width: 52,
            height: 52,
            background: "#F0F2FA",
            border: "1.5px solid #C2C7E9",
            cursor: "pointer",
            borderRadius: 7,
          }}
        >
          <Share2 size={20} color="#001081" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => navigate("/transport/tracking", { state: { transportType, destination, bookingId } })}
          aria-label="Track your ride"
          className="flex-1 flex items-center justify-center gap-2"
          style={{
            height: 52,
            background: "#001081",
            border: "none",
            cursor: "pointer",
            borderRadius: 7,
          }}
        >
          <span style={{ fontSize: 15, fontWeight: 700, color: "white" }}>Track My Ride</span>
          <MapPin size={18} color="white" aria-hidden="true" />
        </button>
      </div>

      <style>{`
        @keyframes pulse2 {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.4); }
        }
      `}</style>
    </div>
  );
}
