import { useId, useRef } from "react";
import { GSAP_MM_CONDITIONS, gsap, useGSAP } from "../lib/gsap";

interface CoffeePourBridgeProps {
  eyebrow?: string;
  leftMetric?: string;
  rightMetric?: string;
  caption?: string;
  variant?: "cream-to-cream" | "cream-to-rose" | "crimson-accent";
}

/**
 * Realistic scroll-linked espresso extraction & cup-fill bridge.
 * Visually connects Section 1 (top spout) to Section 2 (ceramic cup below)
 * as real tiger-striped coffee falls, splashes, and fills the cup with golden crema.
 */
export default function CoffeePourBridge({
  eyebrow = "LIVE EXTRACTION · SECTION 01 -> 02",
  leftMetric = "9.0 BAR · 93.4°C",
  rightMetric = "18.0g IN · 36.0g OUT",
  caption = "Scroll to pull the shot into the next chapter",
  variant = "cream-to-cream",
}: CoffeePourBridgeProps) {
  const uid = useId().replace(/:/g, "");
  const wrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(GSAP_MM_CONDITIONS, (context) => {
        const { isDesktop, reduceMotion } = context.conditions!;

        if (reduceMotion) {
          gsap.set([".pour-drop-1", ".pour-drop-2", ".cup-ripple"], {
            opacity: 0,
          });
          return;
        }

        if (isDesktop) {
          // Desktop & Tablet: continuous scroll-scrubbed falling stream + rising crema fill
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top 82%",
              end: "bottom 42%",
              scrub: 0.45,
            },
          });

          tl.fromTo(
            ".pour-spout-head",
            { y: -14, opacity: 0.4 },
            { y: 0, opacity: 1, duration: 0.2, ease: "power2.out" },
            0
          )
            .fromTo(
              ".pour-stream-core",
              { scaleY: 0, transformOrigin: "top center" },
              { scaleY: 1, duration: 0.45, ease: "none" },
              0.08
            )
            .fromTo(
              ".pour-drop-1",
              { y: 0, opacity: 0 },
              { y: 118, opacity: 1, duration: 0.42, ease: "power1.in" },
              0.12
            )
            .fromTo(
              ".pour-drop-2",
              { y: -18, opacity: 0 },
              { y: 112, opacity: 0.95, duration: 0.45, ease: "power1.in" },
              0.24
            )
            .fromTo(
              ".cup-crema-surface",
              { scale: 0.45, opacity: 0.2, transformOrigin: "50% 50%" },
              { scale: 1, opacity: 1, duration: 0.45, ease: "power2.out" },
              0.35
            )
            .fromTo(
              ".cup-ripple",
              { scale: 0.25, opacity: 0.9, transformOrigin: "50% 50%" },
              { scale: 1.15, opacity: 0, duration: 0.4, ease: "power2.out" },
              0.48
            )
            .fromTo(
              ".pour-metric-pill",
              { y: 12, opacity: 0 },
              { y: 0, opacity: 1, stagger: 0.08, duration: 0.3, ease: "power2.out" },
              0.3
            )
            .fromTo(
              ".cup-steam-group",
              { opacity: 0, y: 6 },
              { opacity: 1, y: 0, duration: 0.3 },
              0.55
            );
        } else {
          // Mobile: lightweight GPU one-shot pour sequence (zero scrub overhead)
          gsap
            .timeline({
              scrollTrigger: {
                trigger: wrapRef.current,
                start: "top 85%",
                once: true,
              },
            })
            .fromTo(
              ".pour-stream-core",
              { scaleY: 0, transformOrigin: "top center" },
              { scaleY: 1, duration: 0.65, ease: "power2.out" }
            )
            .fromTo(
              ".cup-crema-surface",
              { scale: 0.5, opacity: 0.2, transformOrigin: "50% 50%" },
              { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.4)" },
              "-=0.3"
            )
            .fromTo(
              ".cup-steam-group",
              { opacity: 0 },
              { opacity: 1, duration: 0.4 },
              "-=0.2"
            );
        }
      });
    },
    { scope: wrapRef }
  );

  const bgClass =
    variant === "cream-to-rose"
      ? "bg-gradient-to-b from-[#faf4eb] via-[#faf4eb] to-[#f4dbd8]"
      : variant === "crimson-accent"
        ? "bg-[#faf4eb]"
        : "bg-[#faf4eb]";

  return (
    <div
      ref={wrapRef}
      className={`relative z-10 flex w-full flex-col items-center overflow-hidden py-4 sm:py-6 ${bgClass}`}
    >
      <p className="mb-2 text-center font-['Plus_Jakarta_Sans:Bold'] text-[10px] font-bold tracking-[0.12em] text-[#b8292f] tabular-nums">
        {eyebrow}
      </p>

      <div className="relative flex w-full max-w-[820px] items-center justify-center px-4">
        {/* Left Extraction Telemetry Pill */}
        <div className="pour-metric-pill hidden w-[210px] flex-col items-end pr-6 text-right md:flex">
          <span className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.06em] text-[#2b1b17] tabular-nums">
            {leftMetric}
          </span>
          <span className="font-['Plus_Jakarta_Sans:Regular'] text-[12px] text-[#755d54]">
            Pressure &amp; thermal stability
          </span>
        </div>

        {/* Realistic Shaded SVG Spout -> Falling Espresso Stream -> Ceramic Cup */}
        <div className="relative flex flex-col items-center">
          <svg
            width="180"
            height="236"
            viewBox="0 0 180 236"
            fill="none"
            aria-label={caption}
            className="overflow-visible"
          >
            <defs>
              {/* Brushed Steel Portafilter Gradient */}
              <linearGradient id={`steel-${uid}`} x1="54" y1="0" x2="126" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#5a4d47" />
                <stop offset="28%" stopColor="#d8cec6" />
                <stop offset="52%" stopColor="#ffffff" />
                <stop offset="78%" stopColor="#8b7b73" />
                <stop offset="100%" stopColor="#3e322d" />
              </linearGradient>

              {/* Brass Dispersion Collar */}
              <linearGradient id={`brass-${uid}`} x1="68" y1="0" x2="112" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8f5c2c" />
                <stop offset="48%" stopColor="#eac086" />
                <stop offset="100%" stopColor="#78481e" />
              </linearGradient>

              {/* Tiger-Striped Viscous Espresso Stream */}
              <linearGradient id={`stream-${uid}`} x1="84" y1="36" x2="96" y2="178" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#23120e" />
                <stop offset="32%" stopColor="#6c3119" />
                <stop offset="68%" stopColor="#c9884a" />
                <stop offset="100%" stopColor="#3b1c12" />
              </linearGradient>

              {/* Crimson Glazed Ceramic Cup Exterior */}
              <linearGradient id={`crimsonCup-${uid}`} x1="42" y1="162" x2="138" y2="218" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#d13b42" />
                <stop offset="35%" stopColor="#b8292f" />
                <stop offset="82%" stopColor="#88191e" />
                <stop offset="100%" stopColor="#5e0f13" />
              </linearGradient>

              {/* Rich Golden Crema Pool */}
              <radialGradient id={`cremaPool-${uid}`} cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#e6b17a" />
                <stop offset="48%" stopColor="#b97238" />
                <stop offset="84%" stopColor="#522615" />
                <stop offset="100%" stopColor="#2b1b17" />
              </radialGradient>
            </defs>

            {/* 1. Top Portafilter / Brass Spout */}
            <g className="pour-spout-head">
              {/* Walnut Handle Hint */}
              <rect x="118" y="8" width="42" height="10" rx="5" fill="#4a2818" />
              <rect x="114" y="9" width="8" height="8" rx="2" fill={`url(#brass-${uid})`} />
              {/* Grouphead Basket */}
              <path
                d="M56 4 H124 L118 24 C117 28 113 30 108 30 H72 C67 30 63 28 62 24 L56 4 Z"
                fill={`url(#steel-${uid})`}
              />
              {/* Brass Spout Nozzle */}
              <path
                d="M78 30 H102 L97 41 C96 43 93 44 90 44 C87 44 84 43 83 41 L78 30 Z"
                fill={`url(#brass-${uid})`}
              />
            </g>

            {/* 2. Falling Liquid Espresso Stream */}
            <g className="pour-stream-core">
              {/* Outer golden-crema sheath */}
              <path
                d="M85.5 42 C85 84 87 128 87.5 173 L92.5 173 C93 128 95 84 94.5 42 Z"
                fill="#d69555"
                opacity="0.72"
              />
              {/* Inner dark mahogany espresso core */}
              <path
                d="M87.2 42 C87.2 88 88.4 132 88.8 174 L91.2 174 C91.6 132 92.8 88 92.8 42 Z"
                fill={`url(#stream-${uid})`}
              />
              {/* Specular liquid highlight thread */}
              <line
                x1="88.8"
                y1="46"
                x2="89.3"
                y2="168"
                stroke="#fffaf2"
                strokeWidth="0.9"
                strokeOpacity="0.65"
              />
            </g>

            {/* Falling glossy droplets */}
            <g className="pour-drop-1">
              <path
                d="M90 48 C93 53 93.5 57 90 57.5 C86.5 57 87 53 90 48 Z"
                fill="#7a3519"
              />
              <circle cx="89" cy="54" r="0.9" fill="#fff8ee" opacity="0.8" />
            </g>
            <g className="pour-drop-2">
              <path
                d="M90 54 C92.4 58 92.8 61 90 61.5 C87.2 61 87.6 58 90 54 Z"
                fill="#c9884a"
              />
            </g>

            {/* 3. Rising Aromatic Steam Curls from the Cup */}
            <g className="cup-steam-group">
              <path
                d="M73 154 C69 144 77 136 73 125"
                stroke="#c9884a"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeOpacity="0.45"
                className="animate-vapour-left"
              />
              <path
                d="M107 154 C111 143 103 135 107 124"
                stroke="#c9884a"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeOpacity="0.45"
                className="animate-vapour-right"
              />
            </g>

            {/* 4. Receiving Crimson & Cream Ceramic Cup in Section 2 */}
            {/* Soft contact shadow */}
            <ellipse cx="90" cy="224" rx="46" ry="6.5" fill="#2b1b17" opacity="0.14" />
            {/* Matching Crimson Saucer */}
            <ellipse cx="90" cy="219" rx="52" ry="7.5" fill="#981e23" />
            <ellipse cx="90" cy="217.5" rx="46" ry="5.5" fill="#b8292f" />

            {/* Cup Handle */}
            <path
              d="M130 176 C146 176 147 201 127 204"
              stroke={`url(#crimsonCup-${uid})`}
              strokeWidth="7.5"
              strokeLinecap="round"
            />

            {/* Cup Bowl */}
            <path
              d="M46 168 H134 L128 197 C125 210 111 218 90 218 C69 218 55 210 52 197 L46 168 Z"
              fill={`url(#crimsonCup-${uid})`}
            />
            {/* Glazed Ceramic Specular Highlight */}
            <path
              d="M54 175 L58 195 C60 203 67 208 76 210"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeOpacity="0.28"
            />

            {/* Warm Porcelain Inner Rim */}
            <ellipse cx="90" cy="168" rx="44" ry="10.5" fill="#faf4eb" stroke="#e4d6c7" strokeWidth="1" />
            <ellipse cx="90" cy="168.5" rx="40" ry="8.5" fill="#efe4d6" />

            {/* Rising Espresso & Golden Crema Pool Inside Cup */}
            <g className="cup-crema-surface">
              <ellipse cx="90" cy="169" rx="38" ry="7.8" fill={`url(#cremaPool-${uid})`} />
              {/* Latte/Crema Swirl Heart Hint */}
              <path
                d="M84 168.5 C86 166 94 166 96 168.5 C94 171 90 172 90 172 C90 172 86 171 84 168.5 Z"
                fill="#faf4eb"
                opacity="0.72"
              />
            </g>

            {/* Liquid Impact Ripple */}
            <ellipse
              cx="90"
              cy="169"
              rx="22"
              ry="4.2"
              stroke="#faf4eb"
              strokeWidth="1.2"
              className="cup-ripple"
            />
          </svg>
        </div>

        {/* Right Extraction Telemetry Pill */}
        <div className="pour-metric-pill hidden w-[210px] flex-col items-start pl-6 text-left md:flex">
          <span className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.06em] text-[#b8292f] tabular-nums">
            {rightMetric}
          </span>
          <span className="font-['Plus_Jakarta_Sans:Regular'] text-[12px] text-[#755d54]">
            {caption}
          </span>
        </div>
      </div>
    </div>
  );
}
