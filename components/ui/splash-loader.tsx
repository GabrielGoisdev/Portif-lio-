"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SplashLoaderProps {
  onComplete: () => void;
}

// Floating background letter component
function FloatingLetter({
  char,
  style,
  animDuration,
  animDelay,
}: {
  char: string;
  style: React.CSSProperties;
  animDuration: number;
  animDelay: number;
}) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0, 0.18, 0.18, 0],
        y: [20, 0, -20, -40],
        rotate: [0, Math.random() * 6 - 3],
      }}
      transition={{
        duration: animDuration,
        delay: animDelay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        position: "absolute",
        fontFamily: "'Inter', 'Outfit', sans-serif",
        fontWeight: 900,
        fontSize: "clamp(80px, 15vw, 200px)",
        color: "transparent",
        WebkitTextStroke: "1.5px rgba(255,255,255,0.9)",
        letterSpacing: "-0.02em",
        lineHeight: 1,
        userSelect: "none",
        pointerEvents: "none",
        ...style,
      }}
    >
      {char}
    </motion.span>
  );
}

export function SplashLoader({ onComplete }: SplashLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const completedRef = useRef(false);

  useEffect(() => {
    const duration = 2800;
    const intervalTime = 16;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          if (!completedRef.current) {
            completedRef.current = true;
            setTimeout(() => {
              setExiting(true);
              setTimeout(onComplete, 900);
            }, 400);
          }
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Build the floating background characters
  const bgChars = [
    { char: "G", style: { top: "5%", left: "2%" }, dur: 9, delay: 0 },
    { char: "A", style: { top: "60%", left: "-2%" }, dur: 11, delay: 1.5 },
    { char: "B", style: { top: "20%", right: "0%" }, dur: 8, delay: 0.8 },
    { char: "R", style: { bottom: "5%", left: "10%" }, dur: 12, delay: 2 },
    { char: "I", style: { top: "10%", left: "35%" }, dur: 7, delay: 0.3 },
    { char: "E", style: { bottom: "10%", right: "5%" }, dur: 10, delay: 1 },
    { char: "L", style: { top: "40%", right: "5%" }, dur: 9, delay: 2.5 },
    { char: "G", style: { bottom: "20%", left: "45%" }, dur: 13, delay: 0.5 },
    { char: "O", style: { top: "5%", right: "25%" }, dur: 8, delay: 1.8 },
    { char: "I", style: { top: "55%", left: "25%" }, dur: 11, delay: 0.2 },
    { char: "S", style: { bottom: "5%", right: "30%" }, dur: 9, delay: 3 },
  ];

  // The SVG text fill effect uses a clipPath approach:
  // We draw the text as an outline (stroke) and separately fill it with a gradient
  // clipped to the progress percentage via a rect
  const fillPercent = Math.min(100, progress);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: "blur(8px)",
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "#050507",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {/* Ambient glow blobs */}
          <div
            style={{
              position: "absolute",
              top: "-20%",
              left: "-15%",
              width: "60vw",
              height: "60vw",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(0,229,255,0.08) 0%, transparent 70%)",
              filter: "blur(60px)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-20%",
              right: "-15%",
              width: "55vw",
              height: "55vw",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(168,85,247,0.07) 0%, transparent 70%)",
              filter: "blur(60px)",
              pointerEvents: "none",
            }}
          />

          {/* Floating background kinetic typography */}
          <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
            {bgChars.map((item, i) => (
              <FloatingLetter
                key={i}
                char={item.char}
                style={item.style}
                animDuration={item.dur}
                animDelay={item.delay}
              />
            ))}
          </div>

          {/* Central content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0px",
              position: "relative",
              zIndex: 1,
            }}
          >
            {/* Main SVG text progress indicator — name + tagline together */}
            <div style={{ position: "relative", width: "min(92vw, 720px)" }}>
              <svg
                viewBox="0 0 720 175"
                width="100%"
                style={{ display: "block", overflow: "visible" }}
                aria-label="Gabriel Gois — Fullstack Developer loading"
              >
                <defs>
                  {/* Solid white fill */}
                  <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.95)" />
                  </linearGradient>

                  {/* Soft white glow filter */}
                  <filter id="textGlow" x="-10%" y="-20%" width="120%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feColorMatrix in="blur" type="matrix"
                      values="1 1 1 0 0.2
                              1 1 1 0 0.2
                              1 1 1 0 0.2
                              0 0 0 0.45 0" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Progress clip — rect grows left-to-right */}
                  <clipPath id="progressClip">
                    <rect
                      x="0"
                      y="-10"
                      width={`${fillPercent * 7.2}`}
                      height="200"
                    />
                  </clipPath>

                  {/* Combined text shape clip (both lines) */}
                  <clipPath id="textClip">
                    {/* Main name */}
                    <text
                      x="360"
                      y="90"
                      textAnchor="middle"
                      fontFamily="'Inter', 'Outfit', 'Arial Black', sans-serif"
                      fontWeight="900"
                      fontSize="86"
                      letterSpacing="-2"
                    >
                      GABRIEL GOIS
                    </text>
                    {/* Tagline */}
                    <text
                      x="360"
                      y="145"
                      textAnchor="middle"
                      fontFamily="'Inter', 'Outfit', sans-serif"
                      fontWeight="700"
                      fontSize="22"
                      letterSpacing="5"
                    >
                      FULLSTACK DEVELOPER &amp; SOFTWARE ENTHUSIAST
                    </text>
                  </clipPath>
                </defs>

                {/* ── Outline layer (always visible, subtle) ── */}
                {/* Name outline */}
                <text
                  x="360" y="90" textAnchor="middle"
                  fontFamily="'Inter', 'Outfit', 'Arial Black', sans-serif"
                  fontWeight="900" fontSize="86" letterSpacing="-2"
                  fill="transparent" stroke="rgba(255,255,255,0.12)" strokeWidth="1"
                >GABRIEL GOIS</text>
                {/* Tagline outline */}
                <text
                  x="360" y="145" textAnchor="middle"
                  fontFamily="'Inter', 'Outfit', sans-serif"
                  fontWeight="700" fontSize="22" letterSpacing="5"
                  fill="transparent" stroke="rgba(255,255,255,0.10)" strokeWidth="0.8"
                >FULLSTACK DEVELOPER &amp; SOFTWARE ENTHUSIAST</text>

                {/* ── Filled layer (grows with progress) ── */}
                <g clipPath="url(#textClip)">
                  <g clipPath="url(#progressClip)">
                    <rect
                      x="0" y="0" width="720" height="175"
                      fill="url(#textGradient)"
                      filter="url(#textGlow)"
                    />
                  </g>
                </g>

                {/* ── Crisp outline on top ── */}
                <text
                  x="360" y="90" textAnchor="middle"
                  fontFamily="'Inter', 'Outfit', 'Arial Black', sans-serif"
                  fontWeight="900" fontSize="86" letterSpacing="-2"
                  fill="transparent" stroke="rgba(255,255,255,0.16)" strokeWidth="0.7"
                >GABRIEL GOIS</text>
                <text
                  x="360" y="145" textAnchor="middle"
                  fontFamily="'Inter', 'Outfit', sans-serif"
                  fontWeight="700" fontSize="22" letterSpacing="5"
                  fill="transparent" stroke="rgba(255,255,255,0.12)" strokeWidth="0.6"
                >FULLSTACK DEVELOPER &amp; SOFTWARE ENTHUSIAST</text>
              </svg>
            </div>

            {/* Percentage counter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              style={{
                marginTop: "24px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              {/* Thin progress track */}
              <div
                style={{
                  width: "min(60vw, 320px)",
                  height: "1px",
                  background: "rgba(255,255,255,0.06)",
                  borderRadius: "1px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <motion.div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    height: "100%",
                    width: `${fillPercent}%`,
                    background:
                      "linear-gradient(90deg, #00E5FF 0%, #7c3aed 50%, #a855f7 100%)",
                    boxShadow: "0 0 8px rgba(0,229,255,0.6)",
                    borderRadius: "1px",
                  }}
                />
              </div>

              {/* Percentage number */}
              <span
                style={{
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  fontSize: "11px",
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.4)",
                  letterSpacing: "0.1em",
                  minWidth: "36px",
                }}
              >
                {Math.min(100, Math.round(progress))}%
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

