import { useId, useRef } from "react";
import { getNextPageMeta, type PageRoute } from "../lib/cart";
import { GSAP_MM_CONDITIONS, gsap, useGSAP } from "../lib/gsap";
import MagneticButton from "./MagneticButton";

interface NextPagePourPortalProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

/**
 * Bottom-of-page continuous coffee pour connector.
 * Tilts a brushed-copper espresso carafe as you scroll to the end of a page,
 * pouring a glossy espresso stream toward the bottom edge and triggering
 * the full-screen LiquidPourTransition into the next page!
 */
export default function NextPagePourPortal({
  currentPage,
  onNavigate,
}: NextPagePourPortalProps) {
  const uid = useId().replace(/:/g, "");
  const sectionRef = useRef<HTMLElement>(null);
  const { currentMeta, nextMeta } = getNextPageMeta(currentPage);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(GSAP_MM_CONDITIONS, (context) => {
        const { isDesktop, reduceMotion } = context.conditions!;
        if (reduceMotion) return;

        if (isDesktop) {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 85%",
                end: "bottom bottom",
                scrub: 0.5,
              },
            })
            .fromTo(
              ".portal-carafe",
              { rotation: -8, y: -10, transformOrigin: "50% 50%" },
              { rotation: 18, y: 4, ease: "none" },
              0
            )
            .fromTo(
              ".portal-pour-stream",
              { scaleY: 0.25, transformOrigin: "top center" },
              { scaleY: 1, ease: "none" },
              0
            );
        }

        gsap.from(".portal-copy", {
          y: 26,
          autoAlpha: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 86%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [currentPage] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative z-10 w-full overflow-hidden border-t border-[#d9c9ba]/70 bg-[#faf4eb]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 pt-14 pb-0 text-center md:px-[48px] lg:px-[72px]">
        <div className="portal-copy flex max-w-[640px] flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-[#f4dbd8] px-4 py-1.5">
            <span className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.08em] text-[#b8292f] tabular-nums">
              CHAPTER {currentMeta.chapter} -&gt; {nextMeta.chapter} · CONTINUOUS POUR
            </span>
          </div>

          <h2
            className="font-['DynaPuff:Bold'] text-[32px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[44px]"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            {nextMeta.nextTitle}
          </h2>

          <p className="font-['Plus_Jakarta_Sans:Regular'] text-[16px] leading-[1.6] text-[#755d54]">
            {nextMeta.nextSubtitle}
          </p>

          <div className="pt-2">
            <MagneticButton
              onClick={() => onNavigate(nextMeta.id)}
              className="active:scale-[0.98]"
            >
              {nextMeta.nextCta}
            </MagneticButton>
          </div>
        </div>

        {/* Realistic Tilting Copper/Glass Espresso Server Pouring Off the Bottom Edge into Next Page */}
        <div
          onClick={() => onNavigate(nextMeta.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onNavigate(nextMeta.id);
            }
          }}
          aria-label={`Pour into ${nextMeta.label}`}
          className="group relative mt-6 flex cursor-pointer flex-col items-center rounded-[28px] transition-transform duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-4 focus-visible:ring-offset-[#faf4eb]"
        >
          <svg
            width="160"
            height="168"
            viewBox="0 0 160 168"
            fill="none"
            className="block overflow-visible"
          >
            <defs>
              <linearGradient id={`copper-${uid}`} x1="32" y1="16" x2="106" y2="72" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8d4925" />
                <stop offset="45%" stopColor="#e5a773" />
                <stop offset="78%" stopColor="#b5673b" />
                <stop offset="100%" stopColor="#5c2b14" />
              </linearGradient>
              <linearGradient id={`nextStream-${uid}`} x1="80" y1="68" x2="80" y2="168" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#c9884a" />
                <stop offset="45%" stopColor="#5a2714" />
                <stop offset="100%" stopColor="#2b1b17" />
              </linearGradient>
            </defs>

            {/* Tilting Carafe */}
            <g className="portal-carafe transition-transform duration-500 group-hover:rotate-6">
              {/* Walnut Handle */}
              <path
                d="M36 28 C18 28 18 58 38 58"
                stroke="#3b2014"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              {/* Copper Server Body */}
              <path
                d="M38 20 H94 L106 30 L92 66 C90 71 84 74 78 74 H48 C41 74 36 69 36 62 L38 20 Z"
                fill={`url(#copper-${uid})`}
              />
              {/* Pouring Lip */}
              <path d="M94 20 L112 26 L102 35 Z" fill="#d99762" />
              {/* Specular Sheen */}
              <line
                x1="50"
                y1="27"
                x2="49"
                y2="64"
                stroke="#fff6ec"
                strokeWidth="2"
                strokeLinecap="round"
                strokeOpacity="0.45"
              />
            </g>

            {/* Continuous Espresso Stream Flowing Straight into the Footer/Next Page */}
            <g className="portal-pour-stream">
              <path
                d="M99 34 C93 68 85 112 83 168 L91 168 C92 112 98 68 104 34 Z"
                fill={`url(#nextStream-${uid})`}
              />
              <path
                d="M100.5 36 C95 72 88 114 86.5 168"
                stroke="#f3c593"
                strokeWidth="1.4"
                strokeOpacity="0.7"
              />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
