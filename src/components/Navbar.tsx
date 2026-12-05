import { useEffect, useRef, useState } from "react";
import { useCart, type PageRoute } from "../lib/cart";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";
import CoffeeLogo from "./CoffeeLogo";
import MagneticButton from "./MagneticButton";

export type { PageRoute };

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "menu", label: "Menu" },
  { id: "roastery", label: "Roastery" },
  { id: "bakery", label: "Bakehouse" },
  { id: "about", label: "About" },
  { id: "events", label: "Gatherings" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const prevCountRef = useRef<number | null>(null);
  const { totalCount, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useGSAP(
    () => {
      if (!progressRef.current) return;
      gsap.set(progressRef.current, { scaleX: 0 });
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.15,
        },
      });

      return () => {
        ScrollTrigger.refresh();
      };
    },
    { scope: headerRef, dependencies: [currentPage], revertOnUpdate: true }
  );

  useGSAP(
    () => {
      if (prevCountRef.current === null) {
        prevCountRef.current = totalCount;
        return;
      }
      if (prevCountRef.current === totalCount) return;
      prevCountRef.current = totalCount;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        ".bag-count-badge",
        { scale: 0.6 },
        {
          scale: 1,
          duration: 0.45,
          ease: "back.out(2.4)",
          overwrite: "auto",
        }
      );
    },
    { scope: headerRef, dependencies: [totalCount] }
  );

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileOpen]);

  const handleNav = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#d9c9ba]/60 bg-[#faf4eb]/92 shadow-[0_8px_30px_rgba(43,27,23,0.06)] backdrop-blur-md"
          : "border-b border-transparent bg-[#faf4eb]"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 py-[10px] md:px-[48px] lg:px-[72px]">
        <div className="flex shrink-0 items-center gap-4">
          <CoffeeLogo onClick={() => handleNav("home")} />
          <span className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#d9c9ba]/80 bg-[#fffdf9]/85 px-3 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.06em] text-[#755d54] tabular-nums 2xl:inline-flex">
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-[#3d7a4a]"
            />
            OPEN · 24 BAKER LANE
          </span>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-[22px] text-[14px] leading-[1.45] lg:flex xl:gap-[28px]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative cursor-pointer py-1 transition-colors duration-200 ${
                  isActive
                    ? "font-['Plus_Jakarta_Sans:Bold'] font-bold text-[#b8292f]"
                    : "font-['Plus_Jakarta_Sans:Regular'] font-normal text-[#2b1b17] hover:text-[#b8292f]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#b8292f] transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={openCart}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d9c9ba] bg-[#fffdf9] px-4 py-[13px] font-['Plus_Jakarta_Sans:Bold'] text-[13px] font-bold text-[#2b1b17] transition-colors hover:border-[#b8292f] hover:text-[#b8292f]"
          >
            <span>Bag</span>
            <span className="bag-count-badge flex size-5 items-center justify-center rounded-full bg-[#b8292f] text-[11px] text-[#faf4eb] tabular-nums">
              {totalCount}
            </span>
          </button>
          <MagneticButton
            onClick={() => handleNav("contact")}
            className="!px-[25px] !py-[15px]"
          >
            {`Find your happy place  ↗`}
          </MagneticButton>
        </div>

        <div className="flex items-center gap-2.5 lg:hidden">
          <button
            type="button"
            onClick={openCart}
            className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-[#d9c9ba] bg-[#fffdf9] px-3.5 font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold text-[#2b1b17]"
          >
            <span>Bag</span>
            <span className="bag-count-badge flex size-5 items-center justify-center rounded-full bg-[#b8292f] text-[11px] text-[#faf4eb] tabular-nums">
              {totalCount}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full bg-[#f4dbd8] text-[#2b1b17]"
          >
            <span
              className={`h-0.5 w-5 bg-[#2b1b17] transition-transform duration-300 ${
                mobileOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 bg-[#2b1b17] transition-opacity duration-200 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 bg-[#2b1b17] transition-transform duration-300 ${
                mobileOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#d9c9ba] bg-[#faf4eb] px-6 py-6 lg:hidden">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`cursor-pointer text-left text-[18px] ${
                    isActive
                      ? "font-['Plus_Jakarta_Sans:Bold'] font-bold text-[#b8292f]"
                      : "font-['Plus_Jakarta_Sans:Regular'] text-[#2b1b17]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-2">
              <MagneticButton
                onClick={() => handleNav("contact")}
                className="w-full"
              >
                {`Find your happy place  ↗`}
              </MagneticButton>
            </div>
          </div>
        </div>
      )}

      {/* Scroll progress bar */}
      <div
        ref={progressRef}
        className="h-[2.5px] w-full origin-left scale-x-0 bg-[#b8292f]"
      />
    </header>
  );
}
