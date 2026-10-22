"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ShaderBackground } from "@/components/ui/test";

const GFONT =
  "https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@900&family=Inter:wght@300;400;500;700&display=swap";

export default function Hero() {
  const secRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Dynamically scale name to fill full screen width
  useEffect(() => {
    const scale = () => {
      const name = nameRef.current;
      const wrap = wrapRef.current;
      if (!name || !wrap) return;
      // Subtract padding so text starts exactly where "Hi, I am" starts
      const style = getComputedStyle(wrap);
      const pl = parseFloat(style.paddingLeft) || 0;
      const pr = parseFloat(style.paddingRight) || 0;
      const available = wrap.clientWidth - pl - pr;
      let size = 10;
      name.style.fontSize = size + "px";
      while (name.scrollWidth < available * 0.995 && size < 500) {
        size++;
        name.style.fontSize = size + "px";
      }
    };
    // Run after fonts load
    if (document.fonts) {
      document.fonts.ready.then(scale);
    } else {
      setTimeout(scale, 300);
    }
    window.addEventListener("resize", scale);
    return () => window.removeEventListener("resize", scale);
  }, []);

  // Premium GSAP entrance animation sequence
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    // Ensure container starts visible, layers start hidden
    gsap.set(secRef.current, { opacity: 1 });

    // 1. Clean fade-in for background layers
    tl.fromTo(".ds-bg-layer",
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // 2. Slide and reveal the portrait image
    tl.fromTo(".ds-portrait-img",
      { y: 80, opacity: 0, scale: 1.03 },
      { y: 0, opacity: 1, scale: 1, duration: 1.6 },
      "-=1.1"
    );

    // 3. Stagger nav items
    tl.fromTo([".ds-nav a", ".ds-nav div", ".ds-nav-mob a"],
      { y: -15, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.08, duration: 0.8, ease: "power3.out" },
      "-=1.2"
    );

    // 4. Stagger reveal "Hi, I am" + Dennis Sabu
    tl.fromTo(".ds-hi",
      { y: 15, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
      "-=0.9"
    );

    tl.fromTo(".ds-name",
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2 },
      "-=0.7"
    );

    // 5. Stagger bottom content cards/taglines
    tl.fromTo(".ds-bottom > div",
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: "power3.out" },
      "-=0.8"
    );

    // 6. Fade in marquee rows
    tl.fromTo([".ds-marq", ".ds-marq-rev"],
      { opacity: 0 },
      { opacity: 1, duration: 1.2 },
      "-=0.5"
    );
  }, { scope: secRef });

  return (
    <>
      {/* Font loaded as <link> â€” most reliable in Next.js */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href={GFONT} rel="stylesheet" />

      <style>{`
        /* â”€â”€ Giant name: JS-scaled to fill full width â”€â”€ */
        .ds-name {
          font-family: "Big Shoulders Display", "Arial Narrow", Arial, sans-serif !important;
          font-weight: 900 !important;
          line-height: 0.84;
          letter-spacing: -0.025em;
          color: #fff;
          white-space: nowrap;
          margin: 0;
          display: block;
          /* fit-content lets scrollWidth reflect actual text width for the JS scaler */
          width: fit-content;
        }
        .ds-hi {
          font-family: "Inter", sans-serif;
          font-weight: 300;
          font-size: clamp(16px, 1.5vw, 22px);
          color: rgba(255, 255, 255, 0.60);
          letter-spacing: 0.05em;
          display: block;
          /* Match the 36px left indent of the name wrapper */
          padding-left: 36px;
          margin: 0 0 4px 0;
        }
        .ds-cta {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          background: #c9f43a;
          color: #000;
          font-family: "Inter", sans-serif;
          font-weight: 700;
          font-size: 14px;
          border-radius: 999px;
          padding: 12px 13px 12px 22px;
          text-decoration: none;
          transition: background 0.2s, transform 0.15s;
          white-space: nowrap;
          cursor: pointer;
          border: none;
        }
        .ds-cta:hover { background: #d9ff50; transform: scale(1.03); }
        .ds-arr {
          width: 28px; height: 28px; border-radius: 50%; background: #000;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .ds-pill {
          font-family: "Inter", sans-serif;
          font-size: 13px;
          border-radius: 999px;
          padding: 7px 16px;
          text-decoration: none;
          transition: background 0.18s, color 0.18s;
        }
        .ds-pill:hover { background: rgba(255,255,255,0.09) !important; }
        .ds-ql {
          font-family: "Inter", sans-serif;
          font-size: 12.5px;
          font-weight: 500;
          padding: 6px 14px;
          border-radius: 999px;
          text-decoration: none;
          color: rgba(255, 255, 255, 0.82) !important;
          background: transparent;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          transition: background 0.18s ease, color 0.18s ease;
        }
        .ds-ql:hover {
          background: rgba(255, 255, 255, 0.12) !important;
          color: #ffffff !important;
        }
        .ds-ql:active {
          background: rgba(255, 255, 255, 0.22) !important;
          color: #ffffff !important;
        }
        .ds-ql:visited {
          color: rgba(255, 255, 255, 0.82) !important;
        }
        .ds-ql-email {
          font-family: "Inter", sans-serif;
          font-size: 12.5px;
          font-weight: 700;
          padding: 6px 15px;
          border-radius: 999px;
          text-decoration: none;
          color: #000000 !important;
          background: #c9f43a !important;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          transition: background 0.18s ease, transform 0.15s ease;
        }
        .ds-ql-email:hover {
          background: #d9ff50 !important;
          color: #000000 !important;
          transform: scale(1.03);
        }
        .ds-ql-email:active {
          background: #bceb28 !important;
          color: #000000 !important;
        }
        .ds-ql-email:visited {
          color: #000000 !important;
        }
        .ds-card {
          background: rgba(10,10,10,0.97);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          box-shadow: 0 8px 48px rgba(0,0,0,0.9);
          overflow: hidden;
          position: relative;
        }
        .ds-card::after {
          content: "";
          position: absolute; bottom: 0; left: 0; right: 0; height: 65%;
          background: linear-gradient(to top, rgba(120,195,10,0.30), transparent);
          pointer-events: none;
        }
        @keyframes ds-tick {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes ds-tick-rev {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        .ds-marq {
          display: flex; width: max-content;
          animation: ds-tick 25s linear infinite;
          will-change: transform;
        }
        .ds-marq-rev {
          display: flex; width: max-content;
          animation: ds-tick-rev 22s linear infinite;
          will-change: transform;
        }
        /* â•â• MOBILE â•â• */
        @media (max-width: 767px) {
          /* Hide desktop nav, show mobile nav */
          .ds-nav { display: none !important; }
          .ds-nav-mob {
            display: flex !important;
            align-items: center;
            justify-content: space-between;
            padding: 18px 20px;
            position: relative;
            z-index: 20;
          }

          /* Portrait: cover full screen on mobile, z-index 4 (behind content at z10) */
          .ds-portrait-wrap {
            z-index: 4 !important;
            align-items: stretch !important;
            justify-content: stretch !important;
          }
          .ds-portrait-img {
            width: 100% !important;
            height: 100% !important;
            max-width: 100% !important;
            object-fit: cover !important;
            object-position: center top !important;
            /* Remove the bottom fade mask on mobile â€” full cover */
            mask-image: none !important;
            -webkit-mask-image: none !important;
          }

          /* Hi I am + name indents */
          .ds-hi {
            padding-left: 20px !important;
            font-size: 16px !important;
            margin-bottom: 2px !important;
          }
          .ds-wrap {
            padding-left: 20px !important;
            padding-right: 20px !important;
          }
          .ds-name {
            line-height: 0.88 !important;
            letter-spacing: -0.02em !important;
          }

          /* Bottom row: column, tighter spacing */
          .ds-bottom {
            flex-direction: column !important;
            align-items: flex-start !important;
            padding: 0 20px 20px !important;
            gap: 16px !important;
          }

          /* Hide proof card on mobile */
          .ds-card-wrap { display: none !important; }

          /* Left copy: smaller headline */
          .ds-copy-headline {
            font-size: 22px !important;
            line-height: 1.2 !important;
          }

          /* CTA row tighter */
          .ds-cta-row { gap: 14px !important; }

          /* Marquee smaller */
          .ds-marq-text { font-size: clamp(16px, 5vw, 24px) !important; }
          .ds-marq-star { font-size: 13px !important; margin: 0 14px !important; }

          /* Marquee spacer smaller */
          .ds-marq-spacer { height: 12px !important; }
        }
      `}</style>

      <section
        ref={secRef}
        style={{
          position: "relative",
          width: "100%",
          minHeight: "100svh",
          background: "#000",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          userSelect: "none",
          WebkitUserSelect: "none",
          msUserSelect: "none",
        }}
      >
        {/* WebGL Shader Background */}
        <div
          className="ds-bg-layer"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            overflow: "hidden",
            pointerEvents: "none",
          }}
        >
          <ShaderBackground className="w-full h-full" />
        </div>

        {/* â”€â”€ Center-darkening vignette â€” keeps text readable â”€â”€ */}
        <div
          className="ds-bg-layer"
          style={{
            position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none",
            background: "radial-gradient(ellipse 55% 70% at 50% 45%, rgba(0,0,0,0.55) 0%, transparent 100%)",
          }}
        />

        {/* ── Atmospheric top & bottom fog fade to black ── */}
        <div
          className="ds-bg-layer"
          style={{
            position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none",
            background: "linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, transparent 15%, transparent 55%, rgba(0,0,0,0.2) 68%, rgba(0,0,0,0.6) 80%, rgba(0,0,0,0.92) 92%, #000 100%)",
          }}
        />

        {/* ── Seamless side fog vignette (no sharp sides on shader) ── */}
        <div
          className="ds-bg-layer"
          style={{
            position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none",
            background: "linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 8%, transparent 18%, transparent 82%, rgba(0,0,0,0.2) 92%, rgba(0,0,0,0.75) 100%)",
          }}
        />

        {/* â”€â”€ Portrait â”€â”€ */}
        <div
          className="ds-portrait-wrap"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 99,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}
        >
          <img
            className="ds-portrait-img"
            src="/hero/mmmmmrrr.png"
            alt=""
            style={{
              height: "100%",
              width: "auto",
              objectFit: "contain",
              objectPosition: "center top",
              maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
              userSelect: "none",
            }}
          />
        </div>

        {/* â”€â”€ All content sits above the background layers â”€â”€ */}
        <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", flex: 1 }}>

          {/* â”€â”€ TOP NAV â”€â”€ */}
          <nav className="ds-nav" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 44px" }}>
            <Link
              href="/"
              style={{
                fontFamily: '"Big Shoulders Display","Arial Narrow",sans-serif',
                fontWeight: 900,
                fontSize: "clamp(18px,1.8vw,24px)",
                letterSpacing: "0.08em",
                color: "#fff",
                textDecoration: "none",
              }}
            >
              DENNIS
            </Link>

            <div style={{ display: "flex", alignItems: "center", gap: "3px", background: "rgba(20,20,20,0.94)", backdropFilter: "blur(14px)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "999px", padding: "5px" }}>
              {[
                { label: "About",        active: false, href: "/about" },
                { label: "Projects",     active: false, href: "/works" },
                { label: "Stack",        active: false, href: "/#about" },
                { label: "Terminal",     active: false, href: "/#terminal" },
                { label: "Contact",      active: false, href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="ds-pill"
                  style={{ background: item.active ? "#fff" : "transparent", color: item.active ? "#000" : "rgba(255,255,255,0.68)", fontWeight: item.active ? 600 : 400 }}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Invisible spacer â€” mirrors logo width to keep pill nav centered */}
            <div style={{ width: "80px", visibility: "hidden", flexShrink: 0 }} />
          </nav>

          {/* â”€â”€ MOBILE NAV â”€â”€ */}
          <nav
            className="ds-nav-mob"
            style={{ display: "none" }}
          >
            <Link
              href="/"
              style={{
                fontFamily: '"Big Shoulders Display","Arial Narrow",sans-serif',
                fontWeight: 900,
                fontSize: "20px",
                letterSpacing: "0.08em",
                color: "#fff",
                textDecoration: "none",
              }}
            >
              DENNIS
            </Link>
          </nav>

          {/* â”€â”€ "Hi, I am" + GIANT NAME â”€â”€ */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-start", paddingTop: "5px" }}>
            <span className="ds-hi">Hi, I am</span>
            {/* wrapRef measures available width; JS scales the name to fill it exactly */}
            <div
              ref={wrapRef}
              className="ds-wrap"
              style={{ width: "100%", paddingLeft: "36px", paddingRight: "36px", boxSizing: "border-box", overflow: "visible" }}
            >
              <h1 ref={nameRef} className="ds-name">Dennis Sabu</h1>
            </div>
          </div>

          {/* â”€â”€ BOTTOM ROW â”€â”€ */}
          <div className="ds-bottom" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "0 44px 34px", gap: "20px", flexWrap: "wrap" }}>
            {/* LEFT */}
            <div style={{ display: "flex", flexDirection: "column", gap: "13px", maxWidth: "390px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#c9f43a", boxShadow: "0 0 8px #c9f43a", display: "inline-block" }} />
                <span style={{ fontFamily: '"Inter",sans-serif', color: "rgba(255,255,255,0.75)", fontSize: "13px", fontWeight: 500, letterSpacing: "0.01em" }}>
                  Developer &amp; Tinkerer
                </span>
              </div>
              <p className="ds-copy-headline" style={{ fontFamily: '"Inter",sans-serif', color: "#fff", fontWeight: 700, fontSize: "clamp(18px,1.9vw,26px)", lineHeight: 1.24, margin: 0 }}>
                Building web apps, robots,<br />and things for the screen.
              </p>
              <div className="ds-cta-row" style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
                <Link href="/contact" className="ds-cta">
                  Get in Touch
                  <span className="ds-arr">
                    <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                      <path d="M2.5 11.5L11.5 2.5M11.5 2.5H5M11.5 2.5V9" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </Link>
                <Link href="/works" style={{ fontFamily: '"Inter",sans-serif', color: "#fff", fontSize: "14px", fontWeight: 500, textDecoration: "none", letterSpacing: "0.01em" }}>
                  Explore Works &#8600;
                </Link>
              </div>
            </div>

            {/* RIGHT: Quick Links */}
            <div className="ds-card-wrap" style={{ display: "flex", alignItems: "flex-end" }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                background: "rgba(20,20,20,0.92)",
                backdropFilter: "blur(14px)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "999px",
                padding: "4px 5px",
              }}>
                <a
                  href="https://github.com/dennis-sabu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-ql"
                >
                  GitHub &#8599;
                </a>
                <a
                  href="https://www.linkedin.com/in/dennis-sabu-0916a3326/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-ql"
                >
                  LinkedIn &#8599;
                </a>
                <a
                  href="mailto:dennissabu412@gmail.com"
                  className="ds-ql-email"
                >
                  Email &#8599;
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ── MARQUEE TICKER — Fog-blended transition with feathered side masks ── */}
        <div style={{
          zIndex: 10,
          width: "100%",
          position: "relative",
          overflow: "hidden",
          /* Multi-stop smooth fog gradient — seamless organic blend into next section */
          background: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.2) 18%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.88) 75%, #000000 100%)",
          padding: "24px 0 20px",
          marginTop: "-20px",
        }}>
          {/* Subtle atmospheric backdrop blur to eliminate hard pixels */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              maskImage: "linear-gradient(to bottom, transparent 0%, black 50%)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 50%)",
              pointerEvents: "none",
            }}
          />

          {/* Marquee tracks with smooth fog-like horizontal edge fade (NO SHARP SIDES) */}
          <div
            style={{
              width: "100%",
              overflow: "hidden",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.25) 2%, rgba(0,0,0,0.8) 6%, black 12%, black 88%, rgba(0,0,0,0.8) 94%, rgba(0,0,0,0.25) 98%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.25) 2%, rgba(0,0,0,0.8) 6%, black 12%, black 88%, rgba(0,0,0,0.8) 94%, rgba(0,0,0,0.25) 98%, transparent 100%)",
            }}
          >
            {/* ROW 1: Forward Loop */}
            <div className="ds-marq">
              {[0, 1].map((c) => (
                <div key={c} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                  {[
                    { text: "ROBOTICS", color: "#CCFF00" },
                    { text: "FULL-STACK WEB DEV", color: "#FFFFFF" },
                    { text: "COMPUTER VISION", color: "rgba(255,255,255,0.45)" },
                    { text: "HARDWARE & IOT", color: "#CCFF00" },
                    { text: "NEXT.JS & REACT", color: "#FFFFFF" },
                    { text: "AUTONOMOUS SYSTEMS", color: "rgba(255,255,255,0.45)" },
                  ].map((item, idx) => (
                    <span key={idx} style={{ display: "flex", alignItems: "center" }}>
                      <span
                        className="ds-marq-text"
                        style={{
                          fontFamily: "var(--font-syne), 'Syne', sans-serif",
                          fontWeight: 800,
                          fontStyle: "normal",
                          color: item.color,
                          fontSize: "clamp(18px, 2.2vw, 32px)",
                          letterSpacing: "0.03em",
                          lineHeight: 1,
                          textTransform: "uppercase",
                        }}
                      >
                        {item.text}
                      </span>
                      <span
                        className="ds-marq-star"
                        style={{
                          color: "#CCFF00",
                          fontSize: "clamp(11px, 1.3vw, 18px)",
                          margin: "0 clamp(14px, 1.8vw, 28px)",
                          lineHeight: 1,
                          opacity: 0.85,
                        }}
                      >
                        ✦
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>

            {/* ROW 2: Reverse Loop */}
            <div className="ds-marq-rev">
              {[0, 1].map((c) => (
                <div key={c} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                  {[
                    { text: "WEB DEVELOPMENT", color: "#FFFFFF" },
                    { text: "AI & NEURAL NETS", color: "#CCFF00" },
                    { text: "EMBEDDED ARCHITECTURE", color: "rgba(255,255,255,0.45)" },
                    { text: "INTERACTIVE 3D & SHADERS", color: "#FFFFFF" },
                    { text: "ROS2 & SENSORS", color: "#CCFF00" },
                    { text: "CREATIVE ENGINEERING", color: "rgba(255,255,255,0.45)" },
                  ].map((item, idx) => (
                    <span key={idx} style={{ display: "flex", alignItems: "center" }}>
                      <span
                        className="ds-marq-text"
                        style={{
                          fontFamily: "var(--font-syne), 'Syne', sans-serif",
                          fontWeight: 800,
                          fontStyle: "normal",
                          color: item.color,
                          fontSize: "clamp(18px, 2.2vw, 32px)",
                          letterSpacing: "0.03em",
                          lineHeight: 1,
                          textTransform: "uppercase",
                        }}
                      >
                        {item.text}
                      </span>
                      <span
                        className="ds-marq-star"
                        style={{
                          color: "#CCFF00",
                          fontSize: "clamp(11px, 1.3vw, 18px)",
                          margin: "0 clamp(14px, 1.8vw, 28px)",
                          lineHeight: 1,
                          opacity: 0.85,
                        }}
                      >
                        ✦
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

