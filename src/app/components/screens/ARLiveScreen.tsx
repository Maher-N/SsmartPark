import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  X,
  MapPin,
  Clock,
  CheckCircle,
  Navigation,
} from "lucide-react";
import parkingBg from "../../../imports/sven-mieke-lOgR82HSQKM-unsplash.jpg";
import mascotVideo from "../../../mascot.webm";
import svgPaths from "../../../imports/Rectangle5973-1/svg-ijlhqbu9k0";
import arrowTrail from "../../../imports/arrow2.svg";
import upArrow from "../../../imports/uparrow.svg";

// EDS tokens
const P1_GRAD = "linear-gradient(135deg, #001081, #525DC1)";
const S2 = "#1FED93"; // Neon Mint
const N8 = "#FFFFFF";

interface Props {
  onClose: () => void;
  embedded?: boolean;
}

export function ARLiveScreen({ onClose, embedded = false }: Props) {
  const [found, setFound] = useState(false);
  const [isForwardMode, setIsForwardMode] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  return (
    <div className={`relative size-full overflow-hidden ${embedded ? "" : "rounded-[40px]"}`}>
      {/* ── Real parking garage photo ── */}
      <img
        src={parkingBg}
        alt="AR parking view"
        className="absolute inset-0 size-full object-cover"
        style={{ objectPosition: "center 50%" }}
      />

      {/* Second-screen parking background (different framing/treatment) */}
      {isForwardMode && (
        <motion.img
          src={parkingBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
          style={{
            objectPosition: "center 18%",
            transform: "scale(1.14)",
            filter: "brightness(0.62) saturate(0.85)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      )}

      {/* Blue-dark tint to match EDS night palette */}
      <div
        className="absolute inset-0"
        style={{
          background: isForwardMode
            ? "linear-gradient(180deg, rgba(6,46,28,0.46) 0%, rgba(0,8,28,0.56) 100%)"
            : "rgba(0,4,24,0.35)",
          transition: "background 0.28s ease",
        }}
      />

      {/* AR GROUND GUIDE STRIP — clickable lane guidance */}
      <div
        className="absolute pointer-events-auto"
        style={{
          bottom: 182,
          left: -18,
          width: 412,
          height: 170,
          zIndex: 8,
        }}
      >
        {!isForwardMode ? (
          <>
            <button
              type="button"
              aria-label="Start forward guidance"
              onClick={() => setIsForwardMode(true)}
              className="absolute inset-0 z-20"
              style={{ background: "transparent", border: "none", cursor: "pointer" }}
            />

            {/* Default (first screen) curved path */}
            <motion.svg
              className="absolute inset-0 size-full"
              viewBox="0 0 320 113"
              fill="none"
              preserveAspectRatio="none"
              style={{ filter: "blur(22px)" }}
              animate={{ opacity: [0.18, 0.38, 0.18] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <path d={svgPaths.p9cd6400} fill={S2} />
            </motion.svg>

            <motion.svg
              className="absolute inset-0 size-full mx-[0px] mt-[24px] mb-[0px]"
              viewBox="0 0 320 113"
              fill="none"
              preserveAspectRatio="none"
              style={{ zIndex: 4 }}
              animate={{ opacity: [0.38, 0.55, 0.38] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.2,
              }}
            >
              <defs>
                <linearGradient
                  id="stripFill"
                  gradientUnits="userSpaceOnUse"
                  x1="116.989"
                  x2="117.523"
                  y1="3.20243"
                  y2="101.505"
                >
                  <stop stopColor="white" stopOpacity="0" />
                  <stop offset="1" stopColor={S2} />
                </linearGradient>
              </defs>
              <path d={svgPaths.p9cd6400} fill="url(#stripFill)" />
            </motion.svg>

            <motion.svg
              className="absolute inset-0 size-full mx-[0px] mt-[26px] mb-[0px]"
              viewBox="0 0 320 113"
              fill="none"
              preserveAspectRatio="none"
              style={{ zIndex: 6 }}
              animate={{ opacity: [0.5, 0.95, 0.5] }}
              transition={{
                duration: 2.1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <path d={svgPaths.p9cd6400} stroke={S2} strokeWidth="1.6" fill="none" />
            </motion.svg>

            <img
              src={arrowTrail}
              alt=""
              aria-hidden="true"
              className="absolute object-contain"
              style={{
                zIndex: 8,
                left: -30,
                top: 40,
                width: 530,
                height: 200,
                opacity: 0.92,
                filter:
                  "brightness(0) saturate(100%) invert(74%) sepia(61%) saturate(1167%) hue-rotate(86deg) brightness(101%) contrast(97%) drop-shadow(0 0 10px rgba(31,237,147,0.42))",
              }}
            />
          </>
        ) : (
          <>
            {/* Second screen: straight forward path */}
            <motion.div
              className="absolute"
              style={{
                zIndex: 6,
                left: "50%",
                bottom: 6,
                width: 120,
                height: 150,
                transform: "translateX(-50%)",
                background: "linear-gradient(180deg, rgba(31,237,147,0.50) 0%, rgba(31,237,147,0.06) 100%)",
                border: "1.5px solid rgba(31,237,147,0.9)",
                borderRadius: "18px 18px 8px 8px",
                boxShadow: "0 0 24px rgba(31,237,147,0.35), inset 0 0 16px rgba(31,237,147,0.15)",
              }}
              animate={{ opacity: [0.55, 0.95, 0.55] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Forward arrows from uparrow.svg */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <motion.img
                key={i}
                src={upArrow}
                alt=""
                aria-hidden="true"
                className="absolute object-contain"
                style={{
                  zIndex: 8,
                  left: 156,
                  bottom: 10 + i * 22,
                  width: 78 - i * 6,
                  height: 18 - i * 1.2,
                  filter:
                    "brightness(0) saturate(100%) invert(74%) sepia(61%) saturate(1167%) hue-rotate(86deg) brightness(101%) contrast(97%) drop-shadow(0 0 8px rgba(31,237,147,0.45))",
                }}
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  delay: i * 0.12,
                  ease: "easeInOut",
                }}
              />
            ))}
          </>
        )}
      </div>

      {/* ── Status bar ── */}
      {!embedded && (
        <div
          className="absolute top-0 left-0 right-0 flex items-center justify-between px-7 pt-4"
          style={{ height: 52 }}
        >
          <span
            style={{
              color: N8,
              fontSize: 15,
              fontWeight: 600,
              fontFamily: "Inter, sans-serif",
              textShadow: "0 1px 4px rgba(0,0,0,0.7)",
            }}
          >
            9:41
          </span>
          <div
            className="flex items-center gap-1.5 px-3 py-1 rounded-full"
            style={{
              background: "rgba(0,0,0,0.52)",
              backdropFilter: "blur(8px)",
            }}
          >
            <motion.div
              className="w-2 h-2 rounded-full"
              style={{ background: "#ff3b30" }}
              animate={{ opacity: [1, 0.25, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
            <span
              style={{
                color: N8,
                fontSize: 11,
                fontWeight: 700,
                fontFamily: "Inter, sans-serif",
                letterSpacing: 0.8,
              }}
            >
              LIVE AR
            </span>
          </div>
        </div>
      )}

      {/* ── Close button ── */}
      <button
        onClick={onClose}
        className="absolute flex items-center justify-center rounded-full"
        style={{
          top: 60,
          left: 20,
          width: 38,
          height: 38,
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(8px)",
          border: "1.5px solid rgba(255,255,255,0.2)",
          zIndex: 20,
        }}
        aria-label="Close AR view"
      >
        <X size={17} color={N8} strokeWidth={2.5} />
      </button>

      {/* ── AR corner brackets ── */}
      {(
        [
          { top: 60, left: 20, d: "M0 22 L0 0 L22 0" },
          { top: 60, right: 20, d: "M0 0 L22 0 L22 22" },
          { bottom: 212, left: 20, d: "M0 0 L0 22 L22 22" },
          { bottom: 212, right: 20, d: "M22 0 L22 22 L0 22" },
        ] as Array<{
          top?: number;
          bottom?: number;
          left?: number;
          right?: number;
          d: string;
        }>
      ).map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-7 h-7 pointer-events-none"
          style={{
            top: p.top,
            bottom: p.bottom,
            left: p.left,
            right: p.right,
          }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            delay: i * 0.18,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="size-full"
          >
            <path
              d={p.d}
              stroke={S2}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      ))}

      {/* ── Lot indicator card — middle right ── */}
      <motion.div
        className="absolute flex flex-col items-start pointer-events-none"
        style={{
          left: 16,
          top: "38%",
          transform: "translateY(-50%)",
          zIndex: 10,
        }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        {/* Connector */}
        <div
          className="flex items-center ml-[0px] mr-[49px] mt-[0px] mb-[8px]"
          style={{ alignSelf: "flex-end" }}
        >
          <motion.div
            style={{
              width: 36,
              height: 1.5,
              background: `linear-gradient(90deg, rgba(31,237,147,0.12), ${S2})`,
            }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: S2,
              boxShadow: `0 0 8px ${S2}`,
              flexShrink: 0,
            }}
          />
        </div>

        {/* Card */}
        <motion.div
          className="flex flex-col items-center rounded-[7px] overflow-hidden"
          style={{
            background: "rgba(0,6,24,0.82)",
            backdropFilter: "blur(16px)",
            border: `1.5px solid rgba(31,237,147,0.48)`,
            boxShadow: `0 8px 32px rgba(31,237,147,0.14), 0 2px 12px rgba(0,0,0,0.5)`,
            width: 72,
          }}
          animate={{ y: [0, -4, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div
            className="w-full flex items-center justify-center py-1.5"
            style={{ background: P1_GRAD }}
          >
            <MapPin size={11} color={S2} strokeWidth={2.5} />
          </div>
          <div className="flex flex-col items-center px-2 py-2.5 gap-1">
            <span
              style={{
                color: S2,
                fontSize: 26,
                fontFamily: "Readex Pro, sans-serif",
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: -1,
              }}
            >
              B1
            </span>
            <div className="flex items-center gap-1">
              <div
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  background: S2,
                }}
              />
              <span
                style={{
                  color: "rgba(255,255,255,0.7)",
                  fontSize: 8,
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 700,
                  letterSpacing: 0.6,
                }}
              >
                GREEN
              </span>
            </div>
          </div>
          <div
            style={{
              height: 1,
              width: "100%",
              background: "rgba(31,237,147,0.18)",
            }}
          />
          <div className="flex flex-col items-center px-2 py-2 gap-0.5">
            <span
              style={{
                color: N8,
                fontSize: 14,
                fontFamily: "Readex Pro, sans-serif",
                fontWeight: 700,
              }}
            >
              45m
            </span>
            <span
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: 8,
                fontFamily: "Inter, sans-serif",
              }}
            >
              AHEAD
            </span>
          </div>
          <motion.div
            style={{
              height: 3,
              width: "100%",
              background: `linear-gradient(90deg, transparent, ${S2}, transparent)`,
            }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>

      {/* ── Mascot guide — bottom right, mirrored, raised, no background shell ── */}
      <motion.div
        className="absolute pointer-events-none select-none"
        style={{
          right: 8,
          bottom: 168,
          zIndex: 40,
          width: "clamp(88px, 30vw, 124px)",
          height: "calc(clamp(88px, 30vw, 124px) * 2)",
        }}
        initial={{ opacity: 0, x: 8, y: 8 }}
        animate={{
          opacity: 1,
          x: 0,
          y: [0, -4, 0],
        }}
        transition={{
          opacity: { duration: 0.45, delay: 0.35 },
          x: { duration: 0.45, delay: 0.35 },
          y: {
            duration: 3.2,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      >
        <video
          src={mascotVideo}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="block h-full w-full object-contain"
          style={{ transform: "scaleX(-1)" }}
        />
      </motion.div>

      {/* ── Bottom info card ── */}
      <div
        className="absolute bottom-0 left-0 right-0 rounded-t-[7px] px-5 pt-4 pb-2"
        style={{
          background: "rgba(0,6,24,0.93)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(31,237,147,0.08)",
          zIndex: 30,
        }}
      >
        <div
          className="w-10 h-1 rounded-full mx-auto mb-3"
          style={{ background: "rgba(255,255,255,0.18)" }}
        />

        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
            style={{
              background: "rgba(31,237,147,0.10)",
              border: "1px solid rgba(31,237,147,0.2)",
            }}
          >
            <MapPin className="bg-[#006aff00]" size={17} color={S2} strokeWidth={1.5} />
          </div>
          <div className="flex-1">
            <p
              style={{
                color: N8,
                fontFamily: "Readex Pro, sans-serif",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Lot B1 · Green spot
            </p>
            <p
              style={{
                color: "rgba(255,255,255,0.42)",
                fontFamily: "Inter, sans-serif",
                fontSize: 12,
              }}
            >
              Park3, Gate 1 · 45m ahead
            </p>
          </div>
          <div
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full"
            style={{
              background: "rgba(31,237,147,0.10)",
              border: "1px solid rgba(31,237,147,0.22)",
            }}
          >
            <Clock size={11} color={S2} strokeWidth={1.5} />
            <span
              style={{
                color: S2,
                fontSize: 12,
                fontFamily: "Inter, sans-serif",
                fontWeight: 500,
              }}
            >
              ~1 min
            </span>
          </div>
        </div>

        <button
          onClick={() => {
            if (found) return;
            setFound(true);
            closeTimerRef.current = setTimeout(() => {
              onClose();
            }, 700);
          }}
          className="w-full h-11 rounded-[7px] flex items-center justify-center gap-2 transition-all mb-3"
          style={
            found
              ? {
                  background: P1_GRAD,
                  color: N8,
                  boxShadow: "0 6px 20px rgba(0,16,129,0.35)",
                }
              : {
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.13)",
                }
          }
        >
          {found ? (
            <CheckCircle size={17} color={N8} strokeWidth={2} />
          ) : (
            <Navigation
              size={16}
              color="rgba(255,255,255,0.7)"
              strokeWidth={1.5}
            />
          )}
          <span
            style={{
              fontFamily: "Readex Pro, sans-serif",
              fontWeight: found ? 600 : 400,
              fontSize: 14,
              color: found ? N8 : "rgba(255,255,255,0.8)",
            }}
          >
            {found ? "Spot found!" : "Mark as found"}
          </span>
        </button>

        <div className="flex justify-center">
          <div
            className="w-32 h-1 rounded-full"
            style={{ background: "rgba(255,255,255,0.12)" }}
          />
        </div>
      </div>
    </div>
  );
}
