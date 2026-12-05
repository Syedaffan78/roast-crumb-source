import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import type { PageRoute } from "./Navbar";

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".footer-col", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative z-10 w-full bg-[#2b1b17] text-[#faf4eb]"
      data-name="Footer"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[48px] px-6 pb-[28px] pt-[64px] md:px-[48px] lg:px-[72px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-[48px] lg:gap-[80px]">
          <div className="footer-col flex flex-col gap-[14px] md:col-span-5">
            <p
              className="font-['DynaPuff:Bold'] text-[32px] font-bold leading-[1.45]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              {`Roast & Crumb`}
            </p>
            <p className="font-['Plus_Jakarta_Sans:Regular'] text-[16px] font-normal leading-[1.45] text-[#faf4eb]/90">
              Good coffee. Great crumbs. Better company.
            </p>
          </div>

          <div className="footer-col flex flex-col gap-[12px] leading-[1.45] md:col-span-4">
            <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold text-[#f4dbd8]">
              COME ON IN
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              <button
                type="button"
                onClick={() => onNavigate("home")}
                className="w-fit cursor-pointer text-left font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#faf4eb] transition-colors hover:text-[#f4dbd8]"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onNavigate("roastery")}
                className="w-fit cursor-pointer text-left font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#faf4eb] transition-colors hover:text-[#f4dbd8]"
              >
                Roastery &amp; beans
              </button>
              <button
                type="button"
                onClick={() => onNavigate("menu")}
                className="w-fit cursor-pointer text-left font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#faf4eb] transition-colors hover:text-[#f4dbd8]"
              >
                Our menu
              </button>
              <button
                type="button"
                onClick={() => onNavigate("bakery")}
                className="w-fit cursor-pointer text-left font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#faf4eb] transition-colors hover:text-[#f4dbd8]"
              >
                The Bakehouse
              </button>
              <button
                type="button"
                onClick={() => onNavigate("about")}
                className="w-fit cursor-pointer text-left font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#faf4eb] transition-colors hover:text-[#f4dbd8]"
              >
                Our story
              </button>
              <button
                type="button"
                onClick={() => onNavigate("events")}
                className="w-fit cursor-pointer text-left font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#faf4eb] transition-colors hover:text-[#f4dbd8]"
              >
                Gatherings
              </button>
              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="w-fit cursor-pointer text-left font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#faf4eb] transition-colors hover:text-[#f4dbd8]"
              >
                {`Visit & contact`}
              </button>
            </div>
          </div>

          <div className="footer-col flex flex-col gap-[14px] leading-[1.45] md:col-span-3">
            <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold text-[#f4dbd8]">
              LET’S TALK
            </p>
            <a
              href="mailto:hello@roastandcrumb.example"
              className="w-fit font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#faf4eb] transition-colors hover:text-[#f4dbd8]"
            >
              hello@roastandcrumb.example
            </a>
            <a
              href="#instagram"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("contact");
              }}
              className="w-fit whitespace-pre font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#faf4eb] transition-colors hover:text-[#f4dbd8]"
            >
              {`Instagram  ↗`}
            </a>
            <div className="font-['Plus_Jakarta_Sans:Regular'] text-[14px] leading-[1.45] text-[#faf4eb]">
              <p className="whitespace-pre">{`Monday–Friday  7am–6pm`}</p>
              <p className="whitespace-pre">{`Saturday–Sunday  8am–5pm`}</p>
            </div>
          </div>
        </div>

        <div className="footer-col flex flex-col justify-between gap-3 border-t border-[#faf4eb]/10 pt-6 font-['Plus_Jakarta_Sans:Regular'] text-[12px] leading-[1.45] text-[#f4dbd8] sm:flex-row sm:items-center">
          <p>{`© 2026 Roast & Crumb. Made for the little moments.`}</p>
          <p className="whitespace-pre">{`Privacy policy     ·     Accessibility`}</p>
        </div>
      </div>
    </footer>
  );
}
