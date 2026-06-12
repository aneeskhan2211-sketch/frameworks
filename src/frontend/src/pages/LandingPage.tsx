import { useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";

// ── Animated CAD Viewport Visual ────────────────────────────────────────────
function BlueprintVisual() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        background: "#050c1a",
        overflow: "hidden",
      }}
    >
      {/* Dot-grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(47,125,255,0.25) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Blueprint SVG floor plan */}
      <svg
        role="img"
        aria-label="Animated architectural floor plan blueprint"
        viewBox="0 0 480 440"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          padding: "32px",
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer building perimeter */}
        <rect
          x="40"
          y="40"
          width="400"
          height="360"
          fill="none"
          stroke="rgba(47,125,255,0.55)"
          strokeWidth="1.5"
          strokeDasharray="6 3"
        />
        {/* Room divisions */}
        <line
          x1="40"
          y1="220"
          x2="440"
          y2="220"
          stroke="rgba(47,125,255,0.4)"
          strokeWidth="1"
        />
        <line
          x1="220"
          y1="40"
          x2="220"
          y2="400"
          stroke="rgba(47,125,255,0.4)"
          strokeWidth="1"
        />
        <line
          x1="40"
          y1="130"
          x2="220"
          y2="130"
          stroke="rgba(47,125,255,0.3)"
          strokeWidth="0.8"
        />
        <line
          x1="220"
          y1="310"
          x2="440"
          y2="310"
          stroke="rgba(47,125,255,0.3)"
          strokeWidth="0.8"
        />
        <line
          x1="320"
          y1="220"
          x2="320"
          y2="400"
          stroke="rgba(47,125,255,0.3)"
          strokeWidth="0.8"
        />
        <line
          x1="120"
          y1="40"
          x2="120"
          y2="130"
          stroke="rgba(47,125,255,0.3)"
          strokeWidth="0.8"
        />
        {/* Door arcs */}
        <path
          d="M220 220 Q250 190 280 220"
          fill="none"
          stroke="rgba(47,125,255,0.5)"
          strokeWidth="0.8"
        />
        <path
          d="M220 130 Q195 105 170 130"
          fill="none"
          stroke="rgba(47,125,255,0.5)"
          strokeWidth="0.8"
        />
        {/* Window indicators */}
        <line
          x1="100"
          y1="40"
          x2="140"
          y2="40"
          stroke="#2f7dff"
          strokeWidth="2"
        />
        <line
          x1="280"
          y1="40"
          x2="340"
          y2="40"
          stroke="#2f7dff"
          strokeWidth="2"
        />
        <line
          x1="440"
          y1="100"
          x2="440"
          y2="160"
          stroke="#2f7dff"
          strokeWidth="2"
        />
        <line
          x1="440"
          y1="260"
          x2="440"
          y2="340"
          stroke="#2f7dff"
          strokeWidth="2"
        />
        <line
          x1="100"
          y1="400"
          x2="160"
          y2="400"
          stroke="#2f7dff"
          strokeWidth="2"
        />
        <line
          x1="260"
          y1="400"
          x2="360"
          y2="400"
          stroke="#2f7dff"
          strokeWidth="2"
        />
        {/* Dimension arrows */}
        <line
          x1="40"
          y1="418"
          x2="440"
          y2="418"
          stroke="rgba(47,125,255,0.3)"
          strokeWidth="0.8"
        />
        <polygon points="40,418 48,415 48,421" fill="rgba(47,125,255,0.4)" />
        <polygon points="440,418 432,415 432,421" fill="rgba(47,125,255,0.4)" />
        <text
          x="230"
          y="430"
          fill="rgba(47,125,255,0.5)"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
          textAnchor="middle"
        >
          24 600 mm
        </text>
        <line
          x1="12"
          y1="40"
          x2="12"
          y2="400"
          stroke="rgba(47,125,255,0.3)"
          strokeWidth="0.8"
        />
        <polygon points="12,40 9,48 15,48" fill="rgba(47,125,255,0.4)" />
        <polygon points="12,400 9,392 15,392" fill="rgba(47,125,255,0.4)" />
        <text
          x="6"
          y="226"
          fill="rgba(47,125,255,0.5)"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
          textAnchor="middle"
          transform="rotate(-90,6,220)"
        >
          18 200 mm
        </text>
        {/* Room labels */}
        <text
          x="128"
          y="185"
          fill="rgba(47,125,255,0.45)"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
          textAnchor="middle"
        >
          OFFICE A
        </text>
        <text
          x="330"
          y="130"
          fill="rgba(47,125,255,0.45)"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
          textAnchor="middle"
        >
          LOBBY
        </text>
        <text
          x="128"
          y="315"
          fill="rgba(47,125,255,0.45)"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
          textAnchor="middle"
        >
          CONFERENCE
        </text>
        <text
          x="270"
          y="265"
          fill="rgba(47,125,255,0.45)"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
          textAnchor="middle"
        >
          CORRIDOR
        </text>
        <text
          x="380"
          y="362"
          fill="rgba(47,125,255,0.45)"
          fontSize="8"
          fontFamily="JetBrains Mono, monospace"
          textAnchor="middle"
        >
          UTILITY
        </text>
      </svg>

      {/* Scan line animation */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          height: "2px",
          background:
            "linear-gradient(to right, transparent 0%, rgba(47,125,255,0.0) 20%, rgba(47,125,255,0.7) 50%, rgba(47,125,255,0.0) 80%, transparent 100%)",
          animation: "scanline 3.5s linear infinite",
          top: 0,
        }}
      />

      {/* Pulsing cursor dot */}
      <div
        style={{
          position: "absolute",
          top: "48%",
          left: "52%",
          width: "10px",
          height: "10px",
          borderRadius: "50%",
          background: "#2f7dff",
          boxShadow: "0 0 0 0 rgba(47,125,255,0.7)",
          animation: "cursorPulse 2s ease-out infinite",
        }}
      />
      {/* Crosshair lines on cursor */}
      <div
        style={{
          position: "absolute",
          top: "calc(48% + 4px)",
          left: "calc(52% - 12px)",
          width: "24px",
          height: "1px",
          background: "rgba(47,125,255,0.6)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "calc(48% - 12px)",
          left: "calc(52% + 4px)",
          width: "1px",
          height: "24px",
          background: "rgba(47,125,255,0.6)",
        }}
      />

      {/* Top-left HUD label */}
      <div
        style={{
          position: "absolute",
          top: "12px",
          left: "12px",
          fontFamily: "JetBrains Mono, monospace",
          fontSize: "10px",
          color: "rgba(47,125,255,0.65)",
          lineHeight: 1.6,
        }}
      >
        <div>MERIDIAN HOUSE — L3 FLOOR PLAN</div>
        <div>SCALE 1:100 · VIEWPORT ACTIVE</div>
      </div>

      {/* Bottom-right coords */}
      <div
        style={{
          position: "absolute",
          bottom: "12px",
          right: "16px",
          fontFamily: "JetBrains Mono, monospace",
          fontSize: "10px",
          color: "rgba(47,125,255,0.5)",
          textAlign: "right",
          lineHeight: 1.6,
          animation: "coordFlicker 4s ease-in-out infinite",
        }}
      >
        <div>X: 12 450.00</div>
        <div>Y: 8 220.00</div>
        <div>Z: 9 600.00</div>
      </div>

      {/* Keyframe injection */}
      <style>{`
        @keyframes scanline {
          0%   { top: -2px; }
          100% { top: 100%; }
        }
        @keyframes cursorPulse {
          0%   { box-shadow: 0 0 0 0   rgba(47,125,255,0.7); }
          70%  { box-shadow: 0 0 0 10px rgba(47,125,255,0);   }
          100% { box-shadow: 0 0 0 0   rgba(47,125,255,0);   }
        }
        @keyframes coordFlicker {
          0%, 100% { opacity: 0.5; }
          48%      { opacity: 0.5; }
          50%      { opacity: 0.9; }
          52%      { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}

// ── Feature icons ────────────────────────────────────────────────────────────
function IconGrid() {
  return (
    <svg
      role="img"
      aria-label="Unified BIM model grid icon"
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="4"
        y="4"
        width="16"
        height="16"
        rx="1"
        stroke="#2f7dff"
        strokeWidth="1.8"
      />
      <rect
        x="28"
        y="4"
        width="16"
        height="16"
        rx="1"
        stroke="#2f7dff"
        strokeWidth="1.8"
      />
      <rect
        x="4"
        y="28"
        width="16"
        height="16"
        rx="1"
        stroke="#2f7dff"
        strokeWidth="1.8"
      />
      <rect
        x="28"
        y="28"
        width="16"
        height="16"
        rx="1"
        stroke="#2f7dff"
        strokeWidth="1.8"
      />
      <line
        x1="12"
        y1="20"
        x2="12"
        y2="28"
        stroke="#2f7dff"
        strokeWidth="1.4"
        strokeDasharray="2 2"
      />
      <line
        x1="36"
        y1="20"
        x2="36"
        y2="28"
        stroke="#2f7dff"
        strokeWidth="1.4"
        strokeDasharray="2 2"
      />
      <line
        x1="20"
        y1="12"
        x2="28"
        y2="12"
        stroke="#2f7dff"
        strokeWidth="1.4"
        strokeDasharray="2 2"
      />
      <line
        x1="20"
        y1="36"
        x2="28"
        y2="36"
        stroke="#2f7dff"
        strokeWidth="1.4"
        strokeDasharray="2 2"
      />
    </svg>
  );
}

function IconSimulate() {
  return (
    <svg
      role="img"
      aria-label="Live simulation waveform icon"
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <polyline
        points="4,36 12,24 18,30 26,14 32,20 40,8"
        stroke="#2f7dff"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="26" cy="14" r="3" stroke="#2f7dff" strokeWidth="1.5" />
      <line
        x1="4"
        y1="40"
        x2="44"
        y2="40"
        stroke="rgba(47,125,255,0.4)"
        strokeWidth="1.2"
      />
      <line
        x1="4"
        y1="40"
        x2="4"
        y2="6"
        stroke="rgba(47,125,255,0.4)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function IconDocument() {
  return (
    <svg
      role="img"
      aria-label="Documentation and export file icon"
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 6 H30 L38 14 V42 H10 Z"
        stroke="#2f7dff"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M30 6 V14 H38"
        stroke="#2f7dff"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <line
        x1="16"
        y1="22"
        x2="32"
        y2="22"
        stroke="rgba(47,125,255,0.6)"
        strokeWidth="1.4"
      />
      <line
        x1="16"
        y1="28"
        x2="32"
        y2="28"
        stroke="rgba(47,125,255,0.6)"
        strokeWidth="1.4"
      />
      <line
        x1="16"
        y1="34"
        x2="26"
        y2="34"
        stroke="rgba(47,125,255,0.6)"
        strokeWidth="1.4"
      />
    </svg>
  );
}

// ── Logo mark ────────────────────────────────────────────────────────────────
function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 6,
        background: "#2f7dff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Plus Jakarta Sans, sans-serif",
        fontWeight: 700,
        fontSize: size * 0.38,
        color: "#fff",
        letterSpacing: "-0.03em",
        flexShrink: 0,
      }}
    >
      FW
    </div>
  );
}

// Arrow icon (decorative, inside button)
function ArrowRight() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ── Main component ───────────────────────────────────────────────────────────
export default function LandingPage() {
  const navigate = useNavigate();
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  const ctaBtnBase: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    background: "#2f7dff",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    fontSize: "1rem",
    fontWeight: 600,
    fontFamily: "Plus Jakarta Sans, sans-serif",
    cursor: "pointer",
    letterSpacing: "-0.01em",
    transition: "background 0.18s, box-shadow 0.18s",
  };

  return (
    <div
      data-ocid="landing.page"
      style={{
        height: "100vh",
        overflowY: "scroll",
        scrollSnapType: "y mandatory",
        scrollBehavior: "smooth",
        fontFamily: "Plus Jakarta Sans, sans-serif",
      }}
    >
      {/* ── Section 1: Hero ─────────────────────────────────────────── */}
      <section
        style={{
          height: "100vh",
          scrollSnapAlign: "start",
          overflow: "hidden",
          display: "flex",
          background: "#0A0E13",
          backgroundImage:
            "radial-gradient(circle, rgba(47,125,255,0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          position: "relative",
        }}
      >
        {/* Left — text */}
        <div
          style={{
            flex: "0 0 50%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 5vw 0 6vw",
            position: "relative",
            zIndex: 2,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Logo */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 48,
              }}
            >
              <LogoMark size={40} />
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.9)",
                  letterSpacing: "-0.02em",
                }}
              >
                FrameWorks
              </span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontSize: "clamp(2.4rem, 4.5vw, 4rem)",
                fontWeight: 700,
                color: "#ffffff",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                margin: "0 0 20px",
              }}
            >
              Design.
              <br />
              Coordinate.
              <br />
              <span style={{ color: "#2f7dff" }}>Deliver.</span>
            </h1>

            {/* Subheadline */}
            <p
              style={{
                fontSize: "clamp(0.95rem, 1.4vw, 1.15rem)",
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.65,
                maxWidth: 420,
                margin: "0 0 40px",
                fontWeight: 400,
              }}
            >
              Professional CAD/BIM in your browser — from first sketch to
              construction documents.
            </p>

            {/* CTA */}
            <button
              data-ocid="landing.primary_button"
              type="button"
              onClick={() => navigate({ to: "/app" })}
              style={{
                ...ctaBtnBase,
                padding: "14px 28px",
                boxShadow: "0 0 32px rgba(47,125,255,0.35)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#4a8fff";
                e.currentTarget.style.boxShadow =
                  "0 0 44px rgba(47,125,255,0.55)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#2f7dff";
                e.currentTarget.style.boxShadow =
                  "0 0 32px rgba(47,125,255,0.35)";
              }}
            >
              Open FrameWorks
              <ArrowRight />
            </button>
          </motion.div>
        </div>

        {/* Right — animated blueprint */}
        <motion.div
          style={{ flex: "0 0 50%", position: "relative" }}
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <BlueprintVisual />
          {/* Fade left edge into hero bg */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "80px",
              height: "100%",
              background: "linear-gradient(to right, #0A0E13, transparent)",
              zIndex: 3,
              pointerEvents: "none",
            }}
          />
        </motion.div>
      </section>

      {/* ── Section 2: Features ──────────────────────────────────────── */}
      <section
        style={{
          height: "100vh",
          scrollSnapAlign: "start",
          overflow: "hidden",
          background: "#111820",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "0 6vw",
          position: "relative",
        }}
      >
        {/* Left accent line */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: "15%",
            bottom: "15%",
            width: "3px",
            background:
              "linear-gradient(to bottom, transparent, #2f7dff 30%, #2f7dff 70%, transparent)",
            opacity: 0.7,
          }}
        />

        {/* Section heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: "clamp(1.7rem, 3vw, 2.6rem)",
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "-0.03em",
            textAlign: "center",
            marginBottom: "clamp(40px, 6vh, 64px)",
          }}
        >
          Built for the full building lifecycle
        </motion.h2>

        {/* Feature cards row */}
        <div
          style={{
            display: "flex",
            gap: "clamp(20px, 3vw, 40px)",
            width: "100%",
            maxWidth: 1000,
          }}
        >
          {[
            {
              icon: <IconGrid />,
              title: "Unified BIM Model",
              desc: "Architecture, structure, and MEP in one coordinated scene.",
              delay: 0,
            },
            {
              icon: <IconSimulate />,
              title: "Live Simulation",
              desc: "Structural, thermal, and wind analysis runs directly on your model.",
              delay: 0.12,
            },
            {
              icon: <IconDocument />,
              title: "Instant Documentation",
              desc: "Sheets, PDFs, and DXF exports — always in sync with your model.",
              delay: 0.24,
            },
          ].map((feature) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.65,
                delay: feature.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                flex: 1,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(47,125,255,0.18)",
                borderRadius: 12,
                padding: "clamp(24px, 3vw, 36px)",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div>{feature.icon}</div>
              <h3
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  color: "#ffffff",
                  margin: 0,
                  letterSpacing: "-0.015em",
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "rgba(255,255,255,0.5)",
                  margin: 0,
                  lineHeight: 1.65,
                }}
              >
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Section 3: Final CTA ─────────────────────────────────────── */}
      <section
        style={{
          height: "100vh",
          scrollSnapAlign: "start",
          overflow: "hidden",
          background: "#0B1628",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "0 6vw",
          position: "relative",
          textAlign: "center",
        }}
      >
        {/* Radial glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "600px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(47,125,255,0.13) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ maxWidth: 640, width: "100%" }}
        >
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3.4rem)",
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "-0.035em",
              lineHeight: 1.1,
              marginBottom: 20,
            }}
          >
            Your next project
            <br />
            <span style={{ color: "#2f7dff" }}>starts here.</span>
          </h2>

          <p
            style={{
              fontSize: "clamp(0.9rem, 1.3vw, 1.05rem)",
              color: "rgba(255,255,255,0.5)",
              lineHeight: 1.7,
              marginBottom: 40,
              maxWidth: 480,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Meridian House is already loaded — 130+ elements, 5 levels, ready to
            explore.
          </p>

          <button
            data-ocid="landing.secondary_button"
            type="button"
            onClick={() => navigate({ to: "/app" })}
            style={{
              ...ctaBtnBase,
              padding: "15px 32px",
              boxShadow: "0 0 40px rgba(47,125,255,0.4)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#4a8fff";
              e.currentTarget.style.boxShadow = "0 0 56px rgba(47,125,255,0.6)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#2f7dff";
              e.currentTarget.style.boxShadow = "0 0 40px rgba(47,125,255,0.4)";
            }}
          >
            Launch FrameWorks
            <ArrowRight />
          </button>
        </motion.div>

        {/* Footer embedded in section 3 */}
        <footer
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "20px 6vw",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <LogoMark size={22} />
            <span
              style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.8rem" }}
            >
              FrameWorks
            </span>
          </div>
          <p
            style={{
              color: "rgba(255,255,255,0.28)",
              fontSize: "0.78rem",
              margin: 0,
            }}
          >
            © {year}. Built with ♥ using{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "rgba(47,125,255,0.7)", textDecoration: "none" }}
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </section>
    </div>
  );
}
