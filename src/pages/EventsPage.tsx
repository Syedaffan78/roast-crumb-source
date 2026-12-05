import React, { useRef, useState } from "react";
import CoffeePourBridge from "../components/CoffeePourBridge";
import MagneticButton from "../components/MagneticButton";
import NextPagePourPortal from "../components/NextPagePourPortal";
import type { PageRoute } from "../lib/cart";
import { GSAP_MM_CONDITIONS, gsap, ScrollTrigger, useGSAP } from "../lib/gsap";

interface EventsPageProps {
  onNavigate: (page: PageRoute) => void;
}

interface WorkshopEvent {
  id: string;
  day: string;
  title: string;
  priceLabel: string;
  spotsLeft: number;
  duration: string;
  desc: string;
}

const GATHERINGS: WorkshopEvent[] = [
  {
    id: "friday-cupping",
    day: "EVERY FRIDAY · 10:30 AM",
    title: "Open Roastery Table Cupping",
    priceLabel: "Complimentary",
    spotsLeft: 6,
    duration: "45 mins",
    desc: "Slurp side-by-side through four seasonal single-origin harvests with our head roaster. Spoons provided; curiosity encouraged.",
  },
  {
    id: "latte-art-lab",
    day: "SATURDAYS · 2:00 PM",
    title: "Silky Microfoam & Latte Art Lab",
    priceLabel: "$65 / guest",
    spotsLeft: 3,
    duration: "90 mins",
    desc: "Hands-on espresso calibration, milk protein texturing on our commercial steam wands, and pouring hearts, tulips, and rosettas.",
  },
  {
    id: "home-v60-sensory",
    day: "SUNDAYS · 11:00 AM",
    title: "Filter Extraction & Water Chemistry",
    priceLabel: "$55 / guest",
    spotsLeft: 5,
    duration: "75 mins",
    desc: "Learn how grind distribution, turbulence, and mineral balance unlock florals and sweetness at home. Includes a 250g bag.",
  },
];

const VINYL_SIDES = [
  {
    side: "SIDE A · 08:30 AM",
    album: "Sunbeams on Baker Lane",
    pairing: "Paired with Worka Sakaro V60 (White Peach & Bergamot)",
    bpm: "78 BPM · Warm Acoustic Jazz",
  },
  {
    side: "SIDE B · 10:00 AM",
    album: "Second Croissant Blues",
    pairing: "Paired with Morning Hug Flat White & Cardamom Knot",
    bpm: "92 BPM · Soul & Bossa Nova",
  },
  {
    side: "SIDE C · 11:30 AM",
    album: "Rain Against the Roastery Glass",
    pairing: "Paired with El Mirador Pink Bourbon Pour-Over",
    bpm: "70 BPM · Rhodes & Ambient Folk",
  },
];

export default function EventsPage({ onNavigate }: EventsPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [needleDown, setNeedleDown] = useState(true);
  const [trackIdx, setTrackIdx] = useState(0);
  const [rsvpTarget, setRsvpTarget] = useState<WorkshopEvent | null>(null);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [reservedIds, setReservedIds] = useState<string[]>([]);

  const currentTrack = VINYL_SIDES[trackIdx];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(GSAP_MM_CONDITIONS, (context) => {
        const { reduceMotion } = context.conditions!;
        if (reduceMotion) return;

        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from(".events-eyebrow", { y: 16, autoAlpha: 0, duration: 0.6 })
          .from(
            ".events-hero-line",
            { yPercent: 115, autoAlpha: 0, duration: 0.9, stagger: 0.12 },
            "-=0.35"
          )
          .from(".events-hero-sub", { y: 18, autoAlpha: 0, duration: 0.65 }, "-=0.5")
          .fromTo(
            ".events-hero-arch",
            { y: 28, scale: 0.95, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 0.95, ease: "expo.out" },
            0.18
          );

        gsap.set(".gathering-card", { opacity: 0, y: 32 });
        ScrollTrigger.batch(".gathering-card", {
          start: "top 84%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.75,
              stagger: 0.12,
              ease: "power3.out",
              overwrite: true,
            }),
        });
      });
    },
    { scope: rootRef }
  );

  const handleConfirmRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpTarget) return;
    setReservedIds((prev) => [...prev, rsvpTarget.id]);
    setRsvpTarget(null);
    setGuestName("");
    setGuestEmail("");
  };

  return (
    <div ref={rootRef} className="relative z-10 w-full overflow-x-clip bg-transparent">
      {/* GATHERINGS HERO */}
      <section className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 py-10 md:px-[48px] lg:grid-cols-12 lg:gap-[56px] lg:px-[72px] lg:py-[56px]">
        <div className="flex flex-col items-start gap-[24px] lg:col-span-6">
          <p className="events-eyebrow font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold tracking-[0.06em] text-[#b8292f]">
            CUPPINGS, WORKSHOPS &amp; VINYL SUNDAYS
          </p>

          <h1
            className="font-['DynaPuff:Bold'] text-[clamp(40px,5.2vw,72px)] font-bold leading-[1.04] tracking-[-0.025em] text-[#2b1b17]"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            <span className="reveal-mask">
              <span className="events-hero-line reveal-line">Pull up a chair.</span>
            </span>
            <span className="reveal-mask">
              <span className="events-hero-line reveal-line">Taste together.</span>
            </span>
          </h1>

          <p className="events-hero-sub max-w-[560px] font-['Plus_Jakarta_Sans:Regular'] text-[17px] leading-[1.6] text-[#755d54] sm:text-[18px]">
            A great café is a neighbourhood living room. Every week we clear the
            big oak table for public tastings, pour-over classes, and slow
            analog Sunday mornings.
          </p>

          <div className="events-hero-sub flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => setRsvpTarget(GATHERINGS[0])}
              className="active:scale-[0.98]"
            >
              {"Reserve Friday Cupping (Free)  ↗"}
            </MagneticButton>
            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="cursor-pointer rounded-full px-2 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[14px] font-bold text-[#b8292f] transition-all duration-200 hover:translate-x-1 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf4eb]"
            >
              {"Private Evening Hire  →"}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="events-hero-arch relative h-[360px] w-full overflow-hidden rounded-[90px] sm:h-[480px] sm:rounded-[140px]">
            <img
              src="/assets/events-cupping.webp"
              alt="Public coffee cupping table and wooden vinyl turntable in sunlit café"
              decoding="async"
              fetchPriority="high"
              className="size-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 1 -> SECTION 2 FALLING COFFEE BRIDGE */}
      <CoffeePourBridge
        eyebrow="COMMUNAL FLIGHT · SECTION 01 -> 02"
        leftMetric="12.0g / 200ml · SCA"
        rightMetric="12-MIN CRUST BREAK"
        caption="Pouring tasting flights down the oak table"
        variant="cream-to-rose"
      />

      {/* INTERACTIVE WALNUT VINYL TURNTABLE — SUNDAY ANALOG POUR-OVERS */}
      <section className="w-full bg-[#f4dbd8]/92 py-[72px]">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-[48px] lg:grid-cols-12 lg:px-[72px]">
          {/* Realistic Interactive Turntable Component */}
          <div className="flex flex-col items-center rounded-[32px] bg-[#2b1b17] p-7 text-[#faf4eb] shadow-[0_24px_60px_rgba(43,27,23,0.16)] sm:p-9 lg:col-span-6">
            <div className="mb-4 flex w-full items-center justify-between">
              <span className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.08em] text-[#e6b17a] tabular-nums">
                SUNDAY HI-FI DECK · SUNDAYS 8AM–1PM
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#faf4eb]/10 px-3 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tabular-nums">
                <span
                  className={`size-2 rounded-full ${
                    needleDown ? "bg-[#b8292f]" : "bg-[#755d54]"
                  }`}
                />
                {needleDown ? "Spinning 33⅓ RPM" : "Paused"}
              </span>
            </div>

            {/* Walnut Plinth & Spinning Vinyl LP SVG */}
            <div className="relative my-2 flex items-center justify-center">
              <svg width="290" height="250" viewBox="0 0 290 250" fill="none">
                {/* Walnut Turntable Plinth */}
                <rect
                  x="12"
                  y="12"
                  width="266"
                  height="226"
                  rx="24"
                  fill="#5c341d"
                  stroke="#7b482b"
                  strokeWidth="2"
                />
                {/* Brushed Brass Speed Button */}
                <circle
                  cx="36"
                  cy="212"
                  r="8"
                  fill={needleDown ? "#e6b17a" : "#8b7b73"}
                  role="button"
                  tabIndex={0}
                  aria-label={needleDown ? "Pause turntable" : "Start turntable"}
                  onClick={() => setNeedleDown((p) => !p)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setNeedleDown((p) => !p);
                    }
                  }}
                  className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6b17a]"
                />

                {/* Spinning LP Platter */}
                <g
                  style={{ transformOrigin: "124px 125px" }}
                  className={needleDown ? "animate-vinyl-spin" : ""}
                >
                  <circle cx="124" cy="125" r="94" fill="#140d0b" stroke="#8b7b73" strokeWidth="2" />
                  <circle cx="124" cy="125" r="80" stroke="#2d201c" strokeWidth="1" />
                  <circle cx="124" cy="125" r="66" stroke="#2d201c" strokeWidth="1" />
                  <circle cx="124" cy="125" r="52" stroke="#2d201c" strokeWidth="1" />
                  {/* Vinyl Specular Groove Wedge */}
                  <path
                    d="M124 125 L72 48 A92 92 0 0 1 112 34 Z"
                    fill="#ffffff"
                    opacity="0.08"
                  />
                  <path
                    d="M124 125 L176 202 A92 92 0 0 1 136 216 Z"
                    fill="#ffffff"
                    opacity="0.08"
                  />
                  {/* Crimson Center Record Label */}
                  <circle cx="124" cy="125" r="31" fill="#b8292f" />
                  <circle cx="124" cy="125" r="25" stroke="#faf4eb" strokeOpacity="0.35" strokeWidth="1" />
                  <text
                    x="124"
                    y="117"
                    textAnchor="middle"
                    fill="#faf4eb"
                    fontSize="6.5"
                    fontFamily="DynaPuff:Bold, sans-serif"
                  >
                    ROAST &amp; CRUMB
                  </text>
                  <text
                    x="124"
                    y="138"
                    textAnchor="middle"
                    fill="#f4dbd8"
                    fontSize="5.5"
                    fontFamily="Plus Jakarta Sans:Bold, sans-serif"
                  >
                    BAKER LANE LP
                  </text>
                  <circle cx="124" cy="125" r="3.5" fill="#faf4eb" />
                </g>

                {/* Pivoting Brushed Steel Tonearm */}
                <g
                  style={{
                    transformOrigin: "242px 52px",
                    transform: needleDown ? "rotate(22deg)" : "rotate(0deg)",
                    transition: "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <circle cx="242" cy="52" r="16" fill="#9e8e85" />
                  <circle cx="242" cy="52" r="8" fill="#2b1b17" />
                  <path
                    d="M242 52 L240 156 L224 176"
                    stroke="#e5dcd5"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Headshell Cartridge */}
                  <rect
                    x="215"
                    y="172"
                    width="12"
                    height="18"
                    rx="3"
                    transform="rotate(32 215 172)"
                    fill="#b8292f"
                  />
                </g>
              </svg>
            </div>

            <div className="mt-3 flex w-full flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setNeedleDown((prev) => !prev)}
                className="cursor-pointer rounded-full bg-[#b8292f] px-5 py-2.5 font-['Plus_Jakarta_Sans:Bold'] text-[13px] font-bold text-[#faf4eb] transition-all duration-200 hover:bg-[#9c1f24] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6b17a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2b1b17]"
              >
                {needleDown ? "Lift Tonearm" : "Drop the Needle"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setTrackIdx((prev) => (prev + 1) % VINYL_SIDES.length);
                  setNeedleDown(true);
                }}
                className="cursor-pointer rounded-full border border-[#faf4eb]/25 px-4 py-2.5 font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold text-[#faf4eb] transition-all duration-200 hover:bg-[#faf4eb]/10 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6b17a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2b1b17]"
              >
                Flip Record Side  →
              </button>
            </div>
          </div>

          {/* Sunday Vinyl Pairing Copy */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold text-[#b8292f]">
              ANALOG SUNDAYS
            </p>
            <h2
              className="font-['DynaPuff:Bold'] text-[34px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[44px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Warm wax. Hand-poured filter. No rush.
            </h2>
            <p className="font-['Plus_Jakarta_Sans:Regular'] text-[16px] leading-[1.6] text-[#755d54]">
              Every Sunday morning we spin full albums end-to-end on our custom
              walnut turntable and pair each side with a hand-poured V60 carafe.
              Leave the laptop closed and stay for Side B.
            </p>

            <div className="rounded-[24px] bg-[#faf4eb] p-6">
              <p className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.08em] text-[#b8292f] tabular-nums">
                {currentTrack.side} · {currentTrack.bpm}
              </p>
              <p
                className="mt-1 font-['DynaPuff:Bold'] text-[24px] font-bold text-[#2b1b17]"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                “{currentTrack.album}”
              </p>
              <p className="mt-2 font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#755d54]">
                {currentTrack.pairing}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WEEKLY WORKSHOPS & CUPPINGS RSVP */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-[80px] md:px-[48px] lg:px-[72px]">
        <div className="flex flex-col gap-2">
          <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold text-[#b8292f]">
            UPCOMING AT THE COMMUNAL TABLE
          </p>
          <h2
            className="font-['DynaPuff:Bold'] text-[34px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[44px]"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Save a stool around the bar.
          </h2>
        </div>

        <div className="gatherings-grid grid grid-cols-1 gap-6 md:grid-cols-3">
          {GATHERINGS.map((ev) => {
            const isReserved = reservedIds.includes(ev.id);
            const spots = isReserved ? ev.spotsLeft - 1 : ev.spotsLeft;
            return (
              <article
                key={ev.id}
                className="gathering-card flex flex-col justify-between gap-6 rounded-[28px] border border-[#d9c9ba] bg-[#fffdf9] p-7 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold text-[#b8292f] tabular-nums">
                      {ev.day}
                    </span>
                    <span className="rounded-full bg-[#f4dbd8] px-3 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold text-[#2b1b17] tabular-nums">
                      {spots} spots left
                    </span>
                  </div>

                  <h3
                    className="font-['DynaPuff:Bold'] text-[24px] font-bold leading-[1.15] text-[#2b1b17]"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    {ev.title}
                  </h3>

                  <p className="font-['Plus_Jakarta_Sans:Regular'] text-[14px] leading-[1.6] text-[#755d54]">
                    {ev.desc}
                  </p>
                </div>

                <div className="flex flex-col gap-4 border-t border-[#d9c9ba]/60 pt-4">
                  <div className="flex items-baseline justify-between font-['Plus_Jakarta_Sans:Bold'] text-[14px] font-bold tabular-nums">
                    <span className="text-[#2b1b17]">{ev.priceLabel}</span>
                    <span className="text-[#755d54]">{ev.duration}</span>
                  </div>

                  {isReserved ? (
                    <div className="rounded-full bg-[#f4dbd8] py-3 text-center font-['Plus_Jakarta_Sans:Bold'] text-[13px] font-bold text-[#b8292f] tabular-nums">
                      Seat Reserved · See you at 24 Baker Lane!
                    </div>
                  ) : (
                    <MagneticButton
                      onClick={() => setRsvpTarget(ev)}
                      className="w-full active:scale-[0.98]"
                    >
                      {"Book a Seat  ↗"}
                    </MagneticButton>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Inline RSVP Modal */}
        {rsvpTarget && (
          <div className="fixed inset-0 z-[115] flex items-center justify-center p-4">
            <div
              onClick={() => setRsvpTarget(null)}
              className="fixed inset-0 bg-[#2b1b17]/50"
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="rsvp-modal-title"
              className="relative z-10 w-full max-w-[460px] rounded-[28px] bg-[#faf4eb] p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold text-[#b8292f] tabular-nums">
                    {rsvpTarget.day}
                  </p>
                  <h3
                    id="rsvp-modal-title"
                    className="mt-1 font-['DynaPuff:Bold'] text-[24px] font-bold text-[#2b1b17]"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    {rsvpTarget.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setRsvpTarget(null)}
                  aria-label="Close RSVP dialog"
                  className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-[#f4dbd8] font-['Plus_Jakarta_Sans:Bold'] text-[#b8292f] transition-all duration-200 hover:bg-[#eac4c0] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf4eb]"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleConfirmRsvp} className="mt-5 flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold text-[#2b1b17]">
                    Your name
                  </span>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="rounded-[14px] border border-[#d9c9ba] bg-[#fffdf9] px-4 py-3 font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#2b1b17] transition-colors focus-visible:border-[#b8292f] focus-visible:ring-2 focus-visible:ring-[#b8292f]/20 focus-visible:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold text-[#2b1b17]">
                    Email for calendar invite
                  </span>
                  <input
                    type="email"
                    required
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="rounded-[14px] border border-[#d9c9ba] bg-[#fffdf9] px-4 py-3 font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#2b1b17] transition-colors focus-visible:border-[#b8292f] focus-visible:ring-2 focus-visible:ring-[#b8292f]/20 focus-visible:outline-none"
                  />
                </label>
                <MagneticButton
                  type="submit"
                  className="mt-2 w-full tabular-nums active:scale-[0.98]"
                >
                  {`Confirm Seat (${rsvpTarget.priceLabel})  ↗`}
                </MagneticButton>
              </form>
            </div>
          </div>
        )}
      </section>

      <NextPagePourPortal currentPage="events" onNavigate={onNavigate} />
    </div>
  );
}
