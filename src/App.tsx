import { useCallback, useEffect, useRef, useState } from "react";
import CartDrawer from "./components/CartDrawer";
import CoffeeStoryBackground from "./components/CoffeeStoryBackground";
import Footer from "./components/Footer";
import LiquidPourTransition, {
  type LiquidPourHandle,
} from "./components/LiquidPourTransition";
import Navbar, { type PageRoute } from "./components/Navbar";
import { CartProvider, PAGE_FLOW } from "./lib/cart";
import {
  ScrollTrigger,
  scrollToTop,
  useLenisSmoothScroll,
} from "./lib/gsap";
import AboutPage from "./pages/AboutPage";
import BakeryPage from "./pages/BakeryPage";
import ContactPage from "./pages/ContactPage";
import EventsPage from "./pages/EventsPage";
import HomePage from "./pages/HomePage";
import MenuPage from "./pages/MenuPage";
import RoasteryPage from "./pages/RoasteryPage";

function parseHash(): PageRoute {
  const hash = window.location.hash.replace("#", "").toLowerCase();
  if (
    hash === "menu" ||
    hash === "roastery" ||
    hash === "bakery" ||
    hash === "about" ||
    hash === "events" ||
    hash === "contact"
  ) {
    return hash;
  }
  return "home";
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(parseHash);
  const pourRef = useRef<LiquidPourHandle>(null);
  const mainRef = useRef<HTMLElement>(null);
  const isTransitioning = useRef(false);

  useLenisSmoothScroll();

  useEffect(() => {
    const onHashChange = () => {
      if (isTransitioning.current) return;
      setCurrentPage(parseHash());
      scrollToTop(true);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleNavigate = useCallback(
    (target: PageRoute) => {
      if (target === currentPage) {
        scrollToTop(false);
        return;
      }
      if (isTransitioning.current) return;
      isTransitioning.current = true;

      const targetMeta = PAGE_FLOW.find((p) => p.id === target);
      const pourLabel = targetMeta
        ? `Chapter ${targetMeta.chapter} · ${targetMeta.label}`
        : "Roast & Crumb";

      if (!pourRef.current) {
        window.location.hash = target === "home" ? "" : target;
        setCurrentPage(target);
        scrollToTop(true);
        isTransitioning.current = false;
        return;
      }

      pourRef.current.playPour(
        pourLabel,
        () => {
          window.location.hash = target === "home" ? "" : target;
          setCurrentPage(target);
          scrollToTop(true);
        },
        () => {
          isTransitioning.current = false;
          ScrollTrigger.refresh();
        }
      );
    },
    [currentPage]
  );

  return (
    <CartProvider>
      <div className="relative min-h-dvh w-full bg-[#faf4eb] text-[#2b1b17]">
        {/* Persistent 60fps Offscreen-Sprite Scroll Storytelling Background */}
        <CoffeeStoryBackground currentPage={currentPage} />

        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

        <main ref={mainRef} key={currentPage} className="relative z-10 w-full">
          {currentPage === "home" && <HomePage onNavigate={handleNavigate} />}
          {currentPage === "menu" && <MenuPage onNavigate={handleNavigate} />}
          {currentPage === "roastery" && (
            <RoasteryPage onNavigate={handleNavigate} />
          )}
          {currentPage === "bakery" && (
            <BakeryPage onNavigate={handleNavigate} />
          )}
          {currentPage === "about" && <AboutPage onNavigate={handleNavigate} />}
          {currentPage === "events" && (
            <EventsPage onNavigate={handleNavigate} />
          )}
          {currentPage === "contact" && (
            <ContactPage onNavigate={handleNavigate} />
          )}
        </main>

        <Footer onNavigate={handleNavigate} />
        <CartDrawer />

        {/* Realistic Falling Liquid Espresso + Crema Page-to-Page Transition */}
        <LiquidPourTransition ref={pourRef} />
      </div>
    </CartProvider>
  );
}
