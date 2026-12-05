import React, { useEffect, useRef, useState } from "react";
import CoffeePourBridge from "../components/CoffeePourBridge";
import MagneticButton from "../components/MagneticButton";
import NextPagePourPortal from "../components/NextPagePourPortal";
import { useCart, type PageRoute } from "../lib/cart";
import {
  gsap,
  ScrollTrigger,
  useGSAP,
  GSAP_MM_CONDITIONS,
} from "../lib/gsap";

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

const HERO_TELEMETRY = [
  "27 BUTTER LAYERS",
  "4:00AM DECK OVEN",
  "93.4°C BREW LAB",
  "100% DIRECT TRADE",
];

const FAVOURITES = [
  {
    id: "fav-latte",
    name: "The house latte",
    desc: "Smooth, chocolatey, perfectly comforting.",
    price: "$4.50",
    numericPrice: 4.5,
    img: "/assets/d5101.webp",
    tag: "HOUSE SIGNATURE",
  },
  {
    id: "fav-croissant",
    name: "Butter me up",
    desc: "Our all-butter, many-layered croissant.",
    price: "$3.75",
    numericPrice: 3.75,
    img: "/assets/941ff.webp",
    tag: "27 LAYERS",
  },
  {
    id: "fav-cookie",
    name: "The crumb cookie",
    desc: "Crisp edges. Soft centre. Big chocolate.",
    price: "$3.50",
    numericPrice: 3.5,
    img: "/assets/67e33.webp",
    tag: "WARM AT 9AM",
  },
];

const STORY_COPY =
  "We believe the best days start with small things done well. Thoughtfully sourced beans. Dough made by hand. And a proper hello when you walk through the door.";
const STORY_WORDS = STORY_COPY.split(" ");

const CRAFT_DESTINATIONS: {
  eyebrow: string;
  title: string;
  desc: string;
  img: string;
  target: PageRoute;
  cta: string;
}[] = [
  {
    eyebrow: "SMALL-BATCH ROASTERY",
    title: "Single-origin lots & live V60 brew lab",
    desc: "Explore our seasonal roast shelf, sensory cupping radar, and ratio dial.",
    img: "/assets/roastery-hero.webp",
    target: "roastery",
    cta: "Explore Roastery  ↗",
  },
  {
    eyebrow: "4:00AM BAKEHOUSE",
    title: "27-layer croissants & hearth sourdough",
    desc: "Inspect our butter lamination craft, deck oven timetable, and pastry boxes.",
    img: "/assets/bakehouse-hero.webp",
    target: "bakery",
    cta: "Step into Bakehouse  ↗",
  },
  {
    eyebrow: "COMMUNAL GATHERINGS",
    title: "Friday cuppings & Sunday vinyl pour-overs",
    desc: "Drop the needle on our walnut hi-fi deck or book a barista lab seat.",
    img: "/assets/events-cupping.webp",
    target: "events",
    cta: "See Gatherings  ↗",
  },
];

const PROMISES = [
  {
    num: "01",
    title: "Good beans, good people",
    desc: "Thoughtfully sourced coffee, roasted to bring out its best.",
    img: "/assets/promise-beans.webp",
    alt: "Gouache illustration of roasted coffee beans, a coffee cherry branch, and a small brass scoop",
  },
  {
    num: "02",
    title: "Early starts. Fresh bakes.",
    desc: "Hand-finished pastries and a kitchen that wakes up before you do.",
    img: "/assets/promise-bake.webp",
    alt: "Gouache illustration of a beechwood rolling pin beside a golden laminated butter croissant",
  },
  {
    num: "03",
    title: "Everyone’s a regular",
    desc: "A warm welcome, a comfy seat, and room to just be.",
    img: "/assets/promise-regular.webp",
    alt: "Gouache illustration of a speckled ceramic latte mug beside a vintage vinyl record sleeve",
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const addedTimersRef = useRef<Record<string, number>>({});

  useEffect(() => {
    const timers = addedTimersRef.current;
    return () => {
      Object.values(timers).forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleQuickAdd = (
    e: React.MouseEvent<HTMLButtonElement>,
    item: (typeof FAVOURITES)[number]
  ) => {
    e.stopPropagation();
    addItem({
      id: item.id,
      name: item.name,
      subtitle: "Counter Pickup · Freshly Made",
      price: item.numericPrice,
      image: item.img,
    });
    setAddedIds((prev) => ({ ...prev, [item.id]: true }));
    if (addedTimersRef.current[item.id]) {
      window.clearTimeout(addedTimersRef.current[item.id]);
    }
    addedTimersRef.current[item.id] = window.setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [item.id]: false }));
      delete addedTimersRef.current[item.id];
    }, 1250);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(GSAP_MM_CONDITIONS, (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {
          isDesktop: false,
          reduceMotion: false,
        };

        if (reduceMotion) {
          gsap.set(
            [
              ".hero-eyebrow",
              ".hero-headline-line",
              ".hero-sub-line",
              ".hero-actions",
              ".hero-telemetry",
              ".hero-arch",
              ".hero-sticker",
              ".fav-heading-line",
              ".fav-card",
              ".story-line",
              ".story-word",
              ".story-cta",
              ".craft-dest-card",
              ".promises-title",
              ".promise-item",
              ".visit-banner-inner",
              ".newsletter-inner",
            ],
            { opacity: 1, autoAlpha: 1, y: 0, yPercent: 0, scale: 1, clearProps: "transform" }
          );
          gsap.set(".promises-track-fill", { scaleX: 1 });
          return;
        }

        // 1. Hero Entrance Choreography
        const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });
        heroTl
          .from(".hero-eyebrow", { y: 18, autoAlpha: 0, duration: 0.65 })
          .from(
            ".hero-headline-line",
            {
              yPercent: 115,
              autoAlpha: 0,
              duration: 0.9,
              stagger: 0.12,
              ease: "power4.out",
            },
            "-=0.4"
          )
          .from(
            ".hero-sub-line",
            { y: 20, autoAlpha: 0, duration: 0.7, stagger: 0.08 },
            "-=0.55"
          )
          .from(
            ".hero-actions",
            { y: 18, autoAlpha: 0, duration: 0.65 },
            "-=0.45"
          )
          .from(
            ".hero-telemetry",
            { y: 12, autoAlpha: 0, duration: 0.55 },
            "-=0.35"
          )
          .fromTo(
            ".hero-arch",
            { y: 28, scale: 0.94, autoAlpha: 0 },
            {
              y: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 1.0,
              ease: "expo.out",
            },
            0.15
          )
          .from(
            ".hero-arch-img",
            { scale: 1.16, duration: 1.35, ease: "expo.out" },
            0.15
          )
          .from(
            ".hero-sticker",
            {
              scale: 0,
              rotation: -35,
              autoAlpha: 0,
              duration: 0.9,
              ease: "elastic.out(1, 0.55)",
            },
            0.55
          );

        // 2. Section Heading & Banner Reveals
        gsap.from(".fav-heading-line", {
          yPercent: 110,
          autoAlpha: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".fav-section",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(".story-line", {
          yPercent: 110,
          autoAlpha: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".story-copy",
            start: "top 80%",
            once: true,
          },
        });

        gsap.from(".story-cta", {
          y: 20,
          autoAlpha: 0,
          duration: 0.75,
          delay: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".story-copy",
            start: "top 78%",
            once: true,
          },
        });

        gsap.from(".promises-title", {
          y: 28,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".promises-section",
            start: "top 82%",
            once: true,
          },
        });

        gsap.from(".visit-banner-inner", {
          y: 34,
          autoAlpha: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".visit-banner",
            start: "top 85%",
            once: true,
          },
        });

        gsap.from(".newsletter-inner", {
          y: 28,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".newsletter-section",
            start: "top 86%",
            once: true,
          },
        });

        // 3. ScrollTrigger.batch() for Favourites, Craft Destinations & Promises
        const batchConfigs = [
          { selector: ".fav-card", y: 36, stagger: 0.12 },
          { selector: ".craft-dest-card", y: 32, stagger: 0.12 },
          { selector: ".promise-item", y: 32, stagger: 0.14 },
        ];

        batchConfigs.forEach(({ selector, y, stagger }) => {
          const targets = gsap.utils.toArray<HTMLElement>(selector);
          if (!targets.length) return;
          gsap.set(targets, { autoAlpha: 0, y });
          ScrollTrigger.batch(targets, {
            start: "top 86%",
            once: true,
            onEnter: (batch) => {
              gsap.to(batch, {
                autoAlpha: 1,
                y: 0,
                duration: 0.85,
                stagger,
                ease: "expo.out",
                overwrite: true,
              });
            },
          });
        });

        // 4. Desktop-only Scrubbed Parallax, Marquee, Story Word Reveal & Track Fill
        if (isDesktop) {
          gsap.to(".hero-arch-img", {
            yPercent: 10,
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero-section",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });

          gsap.to(".hero-sticker", {
            rotation: 28,
            y: -28,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero-section",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });

          gsap.to(".marquee-track", {
            xPercent: -18,
            ease: "none",
            scrollTrigger: {
              trigger: ".marquee-section",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          });

          gsap.to(".marquee-star", {
            rotation: 360,
            ease: "none",
            scrollTrigger: {
              trigger: ".marquee-section",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          });

          gsap.utils.toArray<HTMLElement>(".fav-card").forEach((card) => {
            const img = card.querySelector(".fav-img");
            if (!img) return;
            gsap.to(img, {
              yPercent: -8,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          });

          gsap.fromTo(
            ".story-arch",
            { scale: 0.9 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".story-section",
                start: "top 85%",
                end: "center center",
                scrub: 0.8,
              },
            }
          );

          gsap.to(".story-arch-img", {
            yPercent: -8,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: ".story-section",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });

          // MotionSites scroll-linked word-by-word opacity reveal
          gsap.fromTo(
            ".story-word",
            { opacity: 0.25 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.08,
              scrollTrigger: {
                trigger: ".story-body",
                start: "top 82%",
                end: "bottom 52%",
                scrub: 0.5,
              },
            }
          );

          gsap.fromTo(
            ".promises-track-fill",
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".promises-section",
                start: "top 78%",
                end: "center 55%",
                scrub: 0.6,
              },
            }
          );
        } else {
          // Mobile: crisp non-scrubbed word-by-word reveal
          gsap.fromTo(
            ".story-word",
            { opacity: 0.25 },
            {
              opacity: 1,
              duration: 0.45,
              stagger: 0.03,
              ease: "power2.out",
              scrollTrigger: {
                trigger: ".story-body",
                start: "top 84%",
                once: true,
              },
            }
          );

          gsap.fromTo(
            ".promises-track-fill",
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ".promises-section",
                start: "top 80%",
                once: true,
              },
            }
          );
        }
      });
    },
    { scope: rootRef }
  );

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div ref={rootRef} className="relative z-10 w-full overflow-hidden bg-transparent">
      <div
        className="paper-grain pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      />

      {/* HERO */}
      <section className="hero-section relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 py-10 md:px-[48px] lg:grid-cols-12 lg:gap-[56px] lg:px-[72px] lg:py-[48px]">
        <div className="flex flex-col items-start gap-[24px] lg:col-span-6">
          <p className="hero-eyebrow font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold leading-[1.55] tracking-[0.06em] text-[#b8292f]">
            YOUR DAILY DOSE OF SOMETHING GOOD
          </p>
          <h1
            className="font-['DynaPuff:Bold'] text-[clamp(44px,5.4vw,80px)] font-bold leading-[0.98] tracking-[-0.025em] text-[#2b1b17]"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            <span className="reveal-mask">
              <span className="hero-headline-line reveal-line">A little cup.</span>
            </span>
            <span className="reveal-mask">
              <span className="hero-headline-line reveal-line">A lot of happy.</span>
            </span>
          </h1>
          <div className="font-['Plus_Jakarta_Sans:Regular'] text-[17px] leading-[1.55] text-[#755d54] sm:text-[18px]">
            <p className="hero-sub-line">
              Specialty coffee, buttery bakes, and a cosy corner
            </p>
            <p className="hero-sub-line">
              to call your own. Stay a while. You’re one of us.
            </p>
          </div>
          <div className="hero-actions flex flex-wrap items-center gap-[24px]">
            <MagneticButton onClick={() => onNavigate("menu")}>
              {`Explore the menu  ↗`}
            </MagneticButton>
            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="group inline-flex cursor-pointer items-center gap-1 rounded-full px-1 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[14px] font-bold leading-[1.55] text-[#b8292f] transition-transform duration-300 hover:translate-x-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8292f]"
            >
              {`Come say hello  →`}
            </button>
          </div>
          <div
            aria-label="Roastery and bakehouse craft telemetry"
            className="hero-telemetry flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-[#d9c9ba]/80 pt-3.5 font-['Plus_Jakarta_Sans:Bold'] text-[10.5px] font-bold leading-[1.5] tracking-[0.08em] text-[#755d54] tabular-nums"
          >
            {HERO_TELEMETRY.map((metric, idx) => (
              <React.Fragment key={metric}>
                <span>{metric}</span>
                {idx < HERO_TELEMETRY.length - 1 && (
                  <span aria-hidden="true" className="text-[#b8292f]">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[556px] lg:col-span-6">
          <div className="hero-arch relative aspect-square w-full overflow-hidden rounded-[120px] sm:rounded-[160px]">
            <img
              alt="Morning coffee and buttery croissant on a sunlit table"
              className="hero-arch-img size-full object-cover"
              decoding="async"
              fetchPriority="high"
              src="/assets/d7161.webp"
            />
          </div>
          <div className="hero-sticker pointer-events-none absolute -bottom-3 right-2 flex size-[126px] rotate-10 items-center justify-center rounded-full bg-[#b8292f] shadow-[0_14px_32px_rgba(184,41,47,0.32)] sm:bottom-4 sm:right-4 sm:size-[150px]">
            <div
              className="text-center font-['DynaPuff:Bold'] text-[15px] font-bold leading-[1.1] text-[#faf4eb] sm:text-[18px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              <p>baked with</p>
              <p>a little love</p>
            </div>
          </div>
        </div>
      </section>

      {/* SCRUBBED DAILY RITUAL MARQUEE */}
      <section className="marquee-section relative z-10 w-full overflow-hidden bg-[#b8292f] py-[24px]">
        <div className="marquee-track flex w-max items-center gap-12 px-6 font-['DynaPuff:Bold'] text-[18px] font-bold leading-[1.1] text-[#faf4eb] sm:gap-16 sm:text-[20px]">
          {[0, 1, 2].map((loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-12 sm:gap-16">
              <span style={{ fontVariationSettings: '"wdth" 100' }}>GOOD COFFEE</span>
              <span className="marquee-star inline-block" style={{ fontVariationSettings: '"wdth" 100' }}>
                ✦
              </span>
              <span style={{ fontVariationSettings: '"wdth" 100' }}>GREAT CRUMBS</span>
              <span className="marquee-star inline-block" style={{ fontVariationSettings: '"wdth" 100' }}>
                ✦
              </span>
              <span style={{ fontVariationSettings: '"wdth" 100' }}>BETTER COMPANY</span>
              <span className="marquee-star inline-block" style={{ fontVariationSettings: '"wdth" 100' }}>
                ✦
              </span>
              <span style={{ fontVariationSettings: '"wdth" 100' }}>REPEAT</span>
              <span className="marquee-star inline-block" style={{ fontVariationSettings: '"wdth" 100' }}>
                ✦
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 1 -> SECTION 2 REALISTIC FALLING COFFEE POUR BRIDGE */}
      <CoffeePourBridge
        eyebrow="ESPRESSO BAR · SECTION 01 -> 02"
        leftMetric="9.0 BAR · 93.4°C"
        rightMetric="18.0g IN · 36.0g OUT"
        caption="Pulling a fresh double shot into House Favourites"
      />

      {/* HOUSE FAVOURITES */}
      <section className="fav-section relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-[32px] px-6 py-[64px] md:px-[48px] lg:px-[72px] lg:py-[80px]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-[12px]">
            <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold leading-[1.55] tracking-[0.06em] text-[#b8292f]">
              THE REGULARS’ REGULARS
            </p>
            <h2
              className="font-['DynaPuff:Bold'] text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-[#2b1b17] sm:text-[46px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              <span className="reveal-mask">
                <span className="fav-heading-line reveal-line">Love at first sip.</span>
              </span>
              <span className="reveal-mask">
                <span className="fav-heading-line reveal-line">And first bite.</span>
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("menu")}
            className="w-fit cursor-pointer rounded-full px-1 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[15px] font-bold leading-[1.55] text-[#b8292f] transition-transform duration-300 hover:translate-x-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b8292f]"
          >
            {`See the full menu  ↗`}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {FAVOURITES.map((item) => {
            const isAdded = Boolean(addedIds[item.id]);
            return (
              <article
                key={item.name}
                onClick={() => onNavigate("menu")}
                className="fav-card group flex cursor-pointer flex-col gap-[20px]"
              >
                <div className="fav-img-wrap relative h-[280px] w-full overflow-hidden rounded-[28px] sm:h-[300px]">
                  <img
                    alt={item.name}
                    className="fav-img h-[112%] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    decoding="async"
                    loading="lazy"
                    src={item.img}
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#faf4eb]/95 px-3 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[10px] font-bold tracking-[0.06em] text-[#b8292f] tabular-nums opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {item.tag}
                  </span>
                </div>
                <div className="fav-details flex flex-col gap-[8px]">
                  <h3
                    className="font-['DynaPuff:Bold'] text-[25px] font-bold leading-[1.1] text-[#2b1b17] transition-colors duration-200 group-hover:text-[#b8292f]"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    {item.name}
                  </h3>
                  <p className="font-['Plus_Jakarta_Sans:Regular'] text-[14px] leading-[1.55] text-[#755d54]">
                    {item.desc}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <p className="font-['Plus_Jakarta_Sans:Bold'] text-[16px] font-bold leading-[1.55] text-[#b8292f] tabular-nums">
                      {item.price}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(e, item)}
                      aria-live="polite"
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold transition-all duration-200 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8292f] ${
                        isAdded
                          ? "bg-[#2b1b17] text-[#faf4eb] scale-[1.03]"
                          : "bg-[#f4dbd8] text-[#b8292f] hover:bg-[#b8292f] hover:text-[#faf4eb]"
                      }`}
                    >
                      {isAdded ? "+ Added!" : "+ Add to Bag"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* OUR STORY — SCRUBBED ARCH MORPH & WORD-BY-WORD REVEAL */}
      <section className="story-section relative z-10 w-full bg-[#f4dbd8]/92">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 py-[64px] md:px-[48px] lg:grid-cols-12 lg:gap-[80px] lg:px-[72px] lg:py-[72px]">
          <div className="lg:col-span-6">
            <div className="story-arch relative h-[360px] w-full overflow-hidden rounded-[100px] sm:h-[480px] sm:rounded-[140px]">
              <img
                alt="Sunlit neighbourhood café interior"
                className="story-arch-img h-[115%] w-full object-cover"
                decoding="async"
                loading="lazy"
                src="/assets/f95cb.webp"
              />
            </div>
          </div>

          <div className="story-copy flex flex-col items-start gap-[24px] lg:col-span-6">
            <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold leading-[1.55] tracking-[0.06em] text-[#b8292f]">
              MORE THAN A COFFEE STOP
            </p>
            <h2
              className="font-['DynaPuff:Bold'] text-[34px] font-bold leading-[1.08] tracking-[-0.02em] text-[#2b1b17] sm:text-[44px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              <span className="reveal-mask">
                <span className="story-line reveal-line">Your corner.</span>
              </span>
              <span className="reveal-mask">
                <span className="story-line reveal-line">Your people.</span>
              </span>
              <span className="reveal-mask">
                <span className="story-line reveal-line">Your kind of place.</span>
              </span>
            </h2>
            <p className="story-body font-['Plus_Jakarta_Sans:Regular'] text-[18px] leading-[1.6] text-[#2b1b17]/85 sm:text-[19px]">
              {STORY_WORDS.map((word, idx) => (
                <span key={`${word}-${idx}`} className="story-word inline-block">
                  {word}
                  {idx < STORY_WORDS.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </p>
            <div className="story-cta">
              <MagneticButton onClick={() => onNavigate("about")}>
                {`A little about us  ↗`}
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* BEYOND THE COUNTER — ROASTERY, BAKEHOUSE & GATHERINGS */}
      <section className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-6 py-[72px] md:px-[48px] lg:px-[72px]">
        <div className="flex flex-col gap-2">
          <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold tracking-[0.06em] text-[#b8292f]">
            THE FULL HOUSE EXPERIENCE
          </p>
          <h2
            className="font-['DynaPuff:Bold'] text-[34px] font-bold leading-[1.08] tracking-[-0.02em] text-[#2b1b17] sm:text-[44px]"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Roastery, Bakehouse &amp; Analog Sundays.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CRAFT_DESTINATIONS.map((dest) => (
            <article
              key={dest.target}
              onClick={() => onNavigate(dest.target)}
              className="craft-dest-card group flex cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] border border-[#d9c9ba] bg-[#fffdf9] transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div>
                <div className="h-[220px] w-full overflow-hidden">
                  <img
                    src={dest.img}
                    alt={dest.title}
                    decoding="async"
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-2.5 p-6">
                  <span className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.06em] text-[#b8292f] tabular-nums">
                    {dest.eyebrow}
                  </span>
                  <h3
                    className="font-['DynaPuff:Bold'] text-[22px] font-bold leading-[1.15] text-[#2b1b17] transition-colors duration-200 group-hover:text-[#b8292f]"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    {dest.title}
                  </h3>
                  <p className="font-['Plus_Jakarta_Sans:Regular'] text-[14px] leading-[1.55] text-[#755d54]">
                    {dest.desc}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <span className="inline-flex items-center font-['Plus_Jakarta_Sans:Bold'] text-[13px] font-bold text-[#b8292f] transition-transform duration-300 group-hover:translate-x-1">
                  {dest.cta}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* LITTLE THINGS — PROGRESSIVE TIMELINE WITH BESPOKE SPOT ILLUSTRATIONS */}
      <section className="promises-section relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[36px] px-6 py-[64px] md:px-[48px] lg:px-[72px] lg:py-[72px]">
        <h2
          className="promises-title text-center font-['DynaPuff:Bold'] text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-[#2b1b17] sm:text-[40px]"
          style={{ fontVariationSettings: '"wdth" 100' }}
        >
          Little things. Done with love.
        </h2>

        <div className="relative hidden h-[2px] w-full max-w-[1160px] bg-[#d9c9ba]/60 md:block">
          <div className="promises-track-fill h-full w-full origin-left bg-[#b8292f]" />
        </div>

        <div className="promises-grid grid w-full grid-cols-1 gap-8 md:grid-cols-3 md:gap-[40px]">
          {PROMISES.map((p) => (
            <div
              key={p.num}
              className="promise-item group flex flex-col gap-[16px] rounded-[28px] border border-[#d9c9ba]/60 bg-[#faf4eb] p-6 transition-colors duration-300 hover:bg-[#f4dbd8]/35"
            >
              <div className="flex items-center justify-between">
                <p
                  className="font-['DynaPuff:Bold'] text-[20px] font-bold leading-[1.1] text-[#b8292f] tabular-nums"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  {p.num}
                </p>
                <span className="h-[1px] w-10 bg-[#d9c9ba]" aria-hidden="true" />
              </div>
              <div className="flex w-full items-center justify-center py-1">
                <div className="size-[168px] overflow-hidden rounded-[20px] shadow-[0_10px_28px_rgba(43,27,23,0.07)]">
                  <img
                    src={p.img}
                    alt={p.alt}
                    loading="lazy"
                    decoding="async"
                    className="size-full rounded-[20px] object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
              <h3
                className="font-['DynaPuff:Bold'] text-[23px] font-bold leading-[1.12] text-[#2b1b17]"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                {p.title}
              </h3>
              <p className="font-['Plus_Jakarta_Sans:Regular'] text-[15px] leading-[1.55] text-[#755d54]">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* VISIT BANNER */}
      <section className="visit-banner relative z-10 w-full bg-[#b8292f] text-[#faf4eb]">
        <div className="visit-banner-inner mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-8 px-6 py-[64px] md:flex-row md:items-center md:px-[48px] lg:px-[72px] lg:py-[72px]">
          <div className="flex flex-col gap-[20px]">
            <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold leading-[1.55] tracking-[0.06em]">
              THERE’S A SEAT WITH YOUR NAME ON IT
            </p>
            <h2
              className="font-['DynaPuff:Bold'] text-[36px] font-bold leading-[1.08] tracking-[-0.02em] sm:text-[48px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Good days start here.
            </h2>
            <p className="font-['Plus_Jakarta_Sans:Regular'] text-[16px] leading-[1.55] text-[#faf4eb]/95">
              Drop in for your usual. Discover a new favourite. Stay for another.
            </p>
          </div>
          <MagneticButton variant="light" onClick={() => onNavigate("contact")}>
            {`Plan your visit  ↗`}
          </MagneticButton>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter-section relative z-10 mx-auto w-full max-w-[1440px] px-6 py-[64px] md:px-[48px] lg:px-[72px]">
        <div className="newsletter-inner flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-[12px]">
            <h2
              className="font-['DynaPuff:Bold'] text-[26px] font-bold leading-[1.1] text-[#2b1b17] sm:text-[28px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              A little goodness in your inbox.
            </h2>
            <p className="font-['Plus_Jakarta_Sans:Regular'] text-[14px] leading-[1.55] text-[#755d54]">
              Fresh bakes, seasonal sips, and the occasional love note.
            </p>
          </div>

          {subscribed ? (
            <div className="rounded-[40px] bg-[#f4dbd8] px-7 py-4 font-['Plus_Jakarta_Sans:Bold'] text-[14px] font-bold text-[#b8292f]">
              You’re on the list! Fresh crumbs &amp; seasonal sips coming your way.
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex w-full flex-col gap-[12px] sm:w-auto sm:flex-row sm:items-center"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full rounded-[40px] border border-[#755d54] bg-transparent px-[24px] py-[16px] font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#2b1b17] placeholder-[#755d54] focus:border-[#b8292f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f]/30 sm:w-[286px]"
              />
              <MagneticButton type="submit">{`Count me in  ↗`}</MagneticButton>
            </form>
          )}
        </div>
      </section>

      {/* CONTINUOUS POUR PORTAL TO MENU */}
      <NextPagePourPortal currentPage="home" onNavigate={onNavigate} />
    </div>
  );
}
