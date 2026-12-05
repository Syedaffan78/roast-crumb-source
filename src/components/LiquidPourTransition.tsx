import { forwardRef, useImperativeHandle, useRef } from "react";
import { gsap } from "../lib/gsap";

export interface LiquidPourHandle {
  playPour: (label: string, onMidpoint: () => void, onDone: () => void) => void;
}

/**
 * Connects Page 1 -> Page 2 as a continuous physical liquid espresso pour:
 * Rich dark-roast coffee + golden-hazelnut crema streams down from the top of Page 1,
 * fills the viewport vessel, swaps in Page 2, and finishes falling downward into Page 2's hero!
 */
const LiquidPourTransition = forwardRef<LiquidPourHandle>(
  function LiquidPourTransition(_, ref) {
    const overlayRef = useRef<HTMLDivElement>(null);
    const waveGroupRef = useRef<HTMLDivElement>(null);
    const streamGroupRef = useRef<HTMLDivElement>(null);
    const badgeRef = useRef<HTMLDivElement>(null);
    const labelRef = useRef<HTMLSpanElement>(null);

    useImperativeHandle(ref, () => ({
      playPour(label: string, onMidpoint: () => void, onDone: () => void) {
        const overlay = overlayRef.current;
        const waveGroup = waveGroupRef.current;
        const streamGroup = streamGroupRef.current;
        const badge = badgeRef.current;

        if (!overlay || !waveGroup || !streamGroup || !badge) {
          onMidpoint();
          onDone();
          return;
        }

        if (labelRef.current) {
          labelRef.current.textContent = label;
        }

        gsap.killTweensOf([overlay, waveGroup, streamGroup, badge]);

        gsap
          .timeline({
            onComplete: () => {
              gsap.set(overlay, { display: "none" });
              onDone();
            },
          })
          .set(overlay, { display: "block" })
          .set(waveGroup, { yPercent: -115 })
          .set(streamGroup, { scaleY: 0, opacity: 1, transformOrigin: "top center" })
          .set(badge, { opacity: 0, y: 14, scale: 0.96 })
          // 1. Initial espresso streams shoot down from top spout
          .to(streamGroup, {
            scaleY: 1,
            duration: 0.24,
            ease: "power2.in",
          })
          // 2. Liquid espresso + golden crema wave pours down to fill the screen
          .to(
            waveGroup,
            {
              yPercent: 0,
              duration: 0.44,
              ease: "power3.inOut",
            },
            "-=0.14"
          )
          .to(
            badge,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.22,
              ease: "power2.out",
            },
            "-=0.2"
          )
          // 3. Swap to Page 2 at peak immersion
          .call(() => {
            onMidpoint();
          })
          .to(badge, {
            opacity: 0,
            y: 18,
            duration: 0.18,
            delay: 0.06,
            ease: "power2.in",
          })
          .set(streamGroup, { opacity: 0 })
          // 4. Liquid coffee continues falling DOWNWARD into Page 2!
          .to(
            waveGroup,
            {
              yPercent: 118,
              duration: 0.48,
              ease: "power3.inOut",
            },
            "-=0.08"
          );
      },
    }));

    return (
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[120] hidden overflow-hidden"
      >
        {/* Vertical glossy espresso streams falling ahead of the main body */}
        <div
          ref={streamGroupRef}
          className="absolute inset-x-0 top-0 flex h-full justify-center gap-3 will-change-transform"
        >
          <div className="h-full w-[10px] rounded-full bg-gradient-to-b from-[#2b1b17] via-[#6e331d] to-[#c9884a]" />
          <div className="h-full w-[4px] translate-y-6 rounded-full bg-gradient-to-b from-[#c9884a] to-[#2b1b17] opacity-80" />
        </div>

        {/* Full-viewport moving liquid espresso mass with organic crema top & dripping bottom */}
        <div
          ref={waveGroupRef}
          className="absolute inset-x-0 -top-[14vh] h-[128vh] w-full will-change-transform"
        >
          {/* Top Crema Foam Meniscus */}
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="block h-[14vh] w-full"
          >
            <path
              d="M0,72 C240,12 480,118 720,58 C960,-2 1200,108 1440,48 L1440,120 L0,120 Z"
              fill="#c9884a"
            />
            <path
              d="M0,88 C280,38 520,122 760,76 C1020,28 1240,114 1440,72 L1440,120 L0,120 Z"
              fill="#2b1b17"
            />
          </svg>

          {/* Rich Dark Roast Body */}
          <div className="flex h-[100vh] w-full items-center justify-center bg-[#2b1b17]">
            <div ref={badgeRef} className="flex flex-col items-center gap-2 text-center">
              <span className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.14em] text-[#e2ad74]">
                FRESHLY POURING
              </span>
              <span
                ref={labelRef}
                className="font-['DynaPuff:Bold'] text-[30px] font-bold text-[#faf4eb] sm:text-[38px]"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Roast &amp; Crumb
              </span>
            </div>
          </div>

          {/* Bottom Falling Coffee Drips & Viscous Wave */}
          <svg
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="block h-[14vh] w-full"
          >
            <path
              d="M0,0 L1440,0 L1440,48 C1310,48 1270,136 1210,136 C1150,136 1110,44 980,44 C850,44 800,154 730,154 C660,154 610,50 470,50 C330,50 280,132 210,132 C140,132 95,46 0,46 Z"
              fill="#2b1b17"
            />
            <circle cx="730" cy="148" r="9" fill="#8c3b1e" />
            <circle cx="1210" cy="132" r="7" fill="#c9884a" />
            <circle cx="210" cy="128" r="7" fill="#8c3b1e" />
          </svg>
        </div>
      </div>
    );
  }
);

export default LiquidPourTransition;
