import { useEffect, useRef, useState } from "react";
import CoffeePourBridge from "../components/CoffeePourBridge";
import MagneticButton from "../components/MagneticButton";
import NextPagePourPortal from "../components/NextPagePourPortal";
import { useCart, type PageRoute } from "../lib/cart";
import {
  GSAP_MM_CONDITIONS,
  gsap,
  ScrollTrigger,
  useGSAP,
} from "../lib/gsap";

interface BakeryPageProps {
  onNavigate: (page: PageRoute) => void;
}

const OVEN_SCHEDULE = [
  {
    time: "04:30 AM",
    name: "27-Layer Cultured Butter Croissants",
    temp: "205°C Convection",
    price: 3.75,
    desc: "Three-day cold-fermented dough laminated with 84% butterfat cultured butter.",
  },
  {
    time: "06:45 AM",
    name: "Swedish Cardamom & Orange Knots",
    temp: "210°C Deck Oven",
    price: 4.5,
    desc: "Freshly mortar-crushed green cardamom pods twisted into brioche dough.",
  },
  {
    time: "08:15 AM",
    name: "24-Hour Country Sourdough Loaves",
    temp: "245°C Steam Stone",
    price: 9.5,
    desc: "Stone-milled Pacific Northwest heritage red fife & white wheat, naturally leavened.",
  },
  {
    time: "11:30 AM",
    name: "Brown-Butter Sea Salt Chunk Cookies",
    temp: "185°C Soft-Center",
    price: 3.5,
    desc: "Nutty caramelized milk solids, 70% single-origin dark chocolate puddles, flaky salt.",
  },
];

const LAMINATION_LAYERS = [
  {
    id: 0,
    tag: "OUTER SHARD",
    title: "Caramelized Honey-Glaze Crust",
    detail:
      "Egg-wash & espresso-milk glaze baked until mahogany-golden and audibly crisp.",
  },
  {
    id: 1,
    tag: "27 LAMINATIONS",
    title: "84% Cultured Pasture Butter",
    detail:
      "Three single folds lock paper-thin sheets of butter between extensible dough.",
  },
  {
    id: 2,
    tag: "OPEN HONEYCOMB",
    title: "72-Hour Cold Fermentation",
    detail:
      "Slow wild-yeast relaxation creates custardy, lace-like interior alveoli.",
  },
];

const PASTRY_CHOICES = [
  { id: "croissant", name: "Butter Croissant" },
  { id: "cardamom", name: "Cardamom Knot" },
  { id: "cookie", name: "Crumb Cookie" },
  { id: "almond", name: "Twice-Baked Almond" },
];

export default function BakeryPage({ onNavigate }: BakeryPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();
  const [activeLayer, setActiveLayer] = useState(1);
  const [expandedLayers, setExpandedLayers] = useState(true);
  const [boxItems, setBoxItems] = useState<string[]>([
    "Butter Croissant",
    "Butter Croissant",
    "Cardamom Knot",
    "Crumb Cookie",
  ]);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const addedTimersRef = useRef<Record<string, number>>({});

  useEffect(() => {
    return () => {
      Object.values(addedTimersRef.current).forEach((timerId) =>
        window.clearTimeout(timerId)
      );
    };
  }, []);

  const triggerAddedFeedback = (key: string) => {
    setAddedIds((prev) => ({ ...prev, [key]: true }));
    if (addedTimersRef.current[key]) {
      window.clearTimeout(addedTimersRef.current[key]);
    }
    addedTimersRef.current[key] = window.setTimeout(() => {
      setAddedIds((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
      delete addedTimersRef.current[key];
    }, 1200);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(GSAP_MM_CONDITIONS, (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        if (reduceMotion) return;

        // 1. Hero Entrance
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from(".bake-eyebrow", { y: 16, autoAlpha: 0, duration: 0.6 })
          .from(
            ".bake-hero-line",
            { yPercent: 115, autoAlpha: 0, duration: 0.9, stagger: 0.12 },
            "-=0.35"
          )
          .from(".bake-hero-sub", { y: 18, autoAlpha: 0, duration: 0.65 }, "-=0.5")
          .fromTo(
            ".bake-hero-arch",
            { y: 28, scale: 0.95, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 0.95, ease: "expo.out" },
            0.18
          );

        if (isDesktop) {
          gsap.to(".bake-hero-img", {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: ".bake-hero-arch",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        // 2. Lamination Layer Cards — Batched Reveal
        const laminationCards =
          gsap.utils.toArray<HTMLElement>(".lamination-card");
        if (laminationCards.length > 0) {
          gsap.set(laminationCards, { y: 24, autoAlpha: 0 });
          ScrollTrigger.batch(laminationCards, {
            start: "top 86%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                y: 0,
                autoAlpha: 1,
                duration: 0.7,
                stagger: 0.1,
                ease: "expo.out",
                overwrite: true,
              }),
          });
        }

        // 3. Oven Schedule Cards — Batched Reveal
        const ovenCards = gsap.utils.toArray<HTMLElement>(".oven-card");
        if (ovenCards.length > 0) {
          gsap.set(ovenCards, { y: 30, autoAlpha: 0 });
          ScrollTrigger.batch(ovenCards, {
            start: "top 86%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                y: 0,
                autoAlpha: 1,
                duration: 0.75,
                stagger: 0.09,
                ease: "expo.out",
                overwrite: true,
              }),
          });
        }

        // 4. Pastry Box Slots — Batched Reveal
        const pastrySlots = gsap.utils.toArray<HTMLElement>(".pastry-slot-card");
        if (pastrySlots.length > 0) {
          gsap.set(pastrySlots, { y: 22, scale: 0.96, autoAlpha: 0 });
          ScrollTrigger.batch(pastrySlots, {
            start: "top 88%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                y: 0,
                scale: 1,
                autoAlpha: 1,
                duration: 0.65,
                stagger: 0.08,
                ease: "expo.out",
                overwrite: true,
              }),
          });
        }
      });
    },
    { scope: rootRef }
  );

  const addPastryToSlot = (name: string) => {
    if (boxItems.length >= 4) {
      setBoxItems([...boxItems.slice(1), name]);
    } else {
      setBoxItems([...boxItems, name]);
    }
  };

  const handleOrderBox = (feedbackKey: string) => {
    addItem({
      id: `pastry-box-${boxItems.join("-")}`,
      name: "Baker’s Morning Box of 4",
      subtitle: boxItems.join(" · "),
      price: 15.5,
      image: "/assets/941ff.webp",
    });
    triggerAddedFeedback(feedbackKey);
  };

  return (
    <div ref={rootRef} className="relative z-10 w-full overflow-x-clip bg-transparent">
      {/* BAKEHOUSE HERO */}
      <section className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 py-10 md:px-[48px] lg:grid-cols-12 lg:gap-[56px] lg:px-[72px] lg:py-[56px]">
        <div className="flex flex-col items-start gap-[24px] lg:col-span-6">
          <p className="bake-eyebrow font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold tracking-[0.06em] text-[#b8292f]">
            IN-HOUSE VIENNOISERIE &amp; HEARTH BREADS
          </p>

          <h1
            className="font-['DynaPuff:Bold'] text-[clamp(42px,5.4vw,76px)] font-bold leading-[1.02] tracking-[-0.025em] text-[#2b1b17]"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            <span className="reveal-mask">
              <span className="bake-hero-line reveal-line">Cold butter.</span>
            </span>
            <span className="reveal-mask">
              <span className="bake-hero-line reveal-line">Slow dough.</span>
            </span>
          </h1>

          <p className="bake-hero-sub tabular-nums max-w-[560px] font-['Plus_Jakarta_Sans:Regular'] text-[17px] leading-[1.6] text-[#755d54] sm:text-[18px]">
            Our bakers unlock the door at 4:00am while the street is still dark.
            Every croissant is sheeted, folded, and proofed in-house so it lands
            beside your flat white still warm from the stone deck.
          </p>

          <div className="bake-hero-sub flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => handleOrderBox("hero-box")}
              className="tabular-nums"
            >
              {addedIds["hero-box"]
                ? "Added ✓"
                : `Reserve Morning Box ($15.50)  ↗`}
            </MagneticButton>
            <button
              type="button"
              onClick={() => onNavigate("menu")}
              className="cursor-pointer rounded-full px-2 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[14px] font-bold text-[#b8292f] transition-transform duration-200 hover:translate-x-1 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf4eb]"
            >
              {`Pair with Espresso Menu  →`}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="bake-hero-arch relative h-[360px] w-full overflow-hidden rounded-[90px] sm:h-[480px] sm:rounded-[140px]">
            <img
              src="/assets/bakehouse-hero.webp"
              alt="Golden croissants and country sourdough loaves cooling on wire racks"
              decoding="async"
              fetchPriority="high"
              className="bake-hero-img h-[108%] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 1 -> SECTION 2 FALLING COFFEE & PASTRY PAIRING BRIDGE */}
      <CoffeePourBridge
        eyebrow="MORNING PAIRING · SECTION 01 -> 02"
        leftMetric="84% BUTTERFAT · 3 FOLDS"
        rightMetric="DOUBLE SHOT + FLAKE"
        caption="Pouring velvety espresso beside oven-warm pastry"
        variant="cream-to-rose"
      />

      {/* INTERACTIVE 27-LAYER CROISSANT ANATOMY */}
      <section className="w-full bg-[#f4dbd8]/92 py-[72px]">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-[48px] lg:grid-cols-12 lg:px-[72px]">
          <div className="flex flex-col items-center rounded-[32px] bg-[#faf4eb] p-8 lg:col-span-6">
            <div className="mb-4 flex w-full items-center justify-between">
              <span className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.08em] text-[#b8292f]">
                HONEYCOMB CROSS-SECTION
              </span>
              <button
                type="button"
                aria-pressed={expandedLayers}
                onClick={() => setExpandedLayers((prev) => !prev)}
                className="tabular-nums cursor-pointer rounded-full bg-[#f4dbd8] px-3.5 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold text-[#b8292f] transition-all duration-150 hover:bg-[#b8292f] hover:text-[#faf4eb] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf4eb]"
              >
                {expandedLayers ? "Compress Layers" : "Explode 27 Layers"}
              </button>
            </div>

            <svg width="320" height="240" viewBox="0 0 320 240" fill="none" className="overflow-visible">
              <g
                onClick={() => setActiveLayer(0)}
                className={`cursor-pointer transition-transform duration-500 ${
                  expandedLayers ? "-translate-y-4" : "translate-y-0"
                }`}
              >
                <path
                  d="M42 112 C62 42 258 42 278 112 C244 92 76 92 42 112 Z"
                  fill={activeLayer === 0 ? "#b85921" : "#c97435"}
                  stroke="#7a3b12"
                  strokeWidth="2"
                />
                <path
                  d="M78 72 C132 52 188 52 242 72"
                  stroke="#fae3c6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeOpacity="0.65"
                />
              </g>

              <g
                onClick={() => setActiveLayer(1)}
                className="cursor-pointer transition-transform duration-500"
              >
                <path
                  d="M48 128 C82 76 238 76 272 128 C240 116 80 116 48 128 Z"
                  fill="#f2c57c"
                  stroke="#b8762e"
                  strokeWidth="1.8"
                />
                <path
                  d="M56 138 C92 94 228 94 264 138"
                  stroke="#d48c3b"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
              </g>

              <g
                onClick={() => setActiveLayer(2)}
                className={`cursor-pointer transition-transform duration-500 ${
                  expandedLayers ? "translate-y-4" : "translate-y-0"
                }`}
              >
                <path
                  d="M52 158 C88 118 232 118 268 158 L254 176 H66 L52 158 Z"
                  fill="#fae6be"
                  stroke="#c9884a"
                  strokeWidth="2"
                />
                <ellipse cx="116" cy="154" rx="14" ry="8" fill="#ebd09e" stroke="#c9884a" strokeWidth="1.2" />
                <ellipse cx="160" cy="148" rx="18" ry="10" fill="#ebd09e" stroke="#c9884a" strokeWidth="1.2" />
                <ellipse cx="204" cy="154" rx="14" ry="8" fill="#ebd09e" stroke="#c9884a" strokeWidth="1.2" />
                <ellipse cx="140" cy="165" rx="11" ry="6" fill="#ebd09e" stroke="#c9884a" strokeWidth="1.2" />
                <ellipse cx="182" cy="165" rx="11" ry="6" fill="#ebd09e" stroke="#c9884a" strokeWidth="1.2" />
              </g>
            </svg>

            <p className="mt-2 text-center font-['Plus_Jakarta_Sans:Regular'] text-[12px] text-[#755d54]">
              Click any layer in the pastry diagram to inspect our lamination craft.
            </p>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-6">
            <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold text-[#b8292f]">
              ANATOMY OF OUR SIGNATURE BAKE
            </p>
            <h2
              className="tabular-nums font-['DynaPuff:Bold'] text-[34px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[44px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              27 paper-thin sheets of golden patience.
            </h2>

            <div className="flex flex-col gap-3">
              {LAMINATION_LAYERS.map((layer) => {
                const selected = activeLayer === layer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveLayer(layer.id)}
                    className={`lamination-card cursor-pointer rounded-[22px] p-5 text-left transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4dbd8] ${
                      selected
                        ? "bg-[#2b1b17] text-[#faf4eb] shadow-md"
                        : "bg-[#faf4eb]/90 text-[#2b1b17] hover:bg-[#fffdf9]"
                    }`}
                  >
                    <span
                      className={`tabular-nums font-['Plus_Jakarta_Sans:Bold'] text-[10px] font-bold tracking-[0.08em] ${
                        selected ? "text-[#e6b17a]" : "text-[#b8292f]"
                      }`}
                    >
                      {layer.tag}
                    </span>
                    <p
                      className="tabular-nums mt-1 font-['DynaPuff:Bold'] text-[20px] font-bold"
                      style={{ fontVariationSettings: '"wdth" 100' }}
                    >
                      {layer.title}
                    </p>
                    <p
                      className={`mt-1 font-['Plus_Jakarta_Sans:Regular'] text-[14px] leading-[1.55] ${
                        selected ? "text-[#f4dbd8]" : "text-[#755d54]"
                      }`}
                    >
                      {layer.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 24-HOUR OVEN SCHEDULE + CUSTOM PASTRY BOX BUILDER */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-16 px-6 py-[80px] md:px-[48px] lg:px-[72px]">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold text-[#b8292f]">
              DAILY DECK OVEN TIMETABLE
            </p>
            <h2
              className="font-['DynaPuff:Bold'] text-[34px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[44px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Time your visit to the oven bell.
            </h2>
          </div>

          <div className="oven-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {OVEN_SCHEDULE.map((batch) => {
              const batchKey = `oven-${batch.time}`;
              const isAdded = Boolean(addedIds[batchKey]);
              return (
                <div
                  key={batch.time}
                  className="oven-card flex flex-col justify-between gap-5 rounded-[28px] border border-[#d9c9ba] bg-[#fffdf9] p-6 transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="tabular-nums rounded-full bg-[#b8292f] px-3 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold text-[#faf4eb]">
                        {batch.time}
                      </span>
                      <span className="tabular-nums font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold text-[#755d54]">
                        {batch.temp}
                      </span>
                    </div>
                    <h3
                      className="tabular-nums font-['DynaPuff:Bold'] text-[21px] font-bold leading-[1.15] text-[#2b1b17]"
                      style={{ fontVariationSettings: '"wdth" 100' }}
                    >
                      {batch.name}
                    </h3>
                    <p className="tabular-nums font-['Plus_Jakarta_Sans:Regular'] text-[13px] leading-[1.55] text-[#755d54]">
                      {batch.desc}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addItem({
                        id: `bake-${batch.time}`,
                        name: batch.name,
                        subtitle: `Oven Pull · ${batch.time}`,
                        price: batch.price,
                        image: "/assets/bakehouse-hero.webp",
                      });
                      triggerAddedFeedback(batchKey);
                    }}
                    className={`tabular-nums cursor-pointer rounded-full py-2.5 font-['Plus_Jakarta_Sans:Bold'] text-[13px] font-bold transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffdf9] ${
                      isAdded
                        ? "bg-[#2b1b17] text-[#faf4eb]"
                        : "bg-[#faf4eb] text-[#b8292f] hover:bg-[#b8292f] hover:text-[#faf4eb]"
                    }`}
                  >
                    {isAdded
                      ? "Added ✓"
                      : `Reserve Warm · $${batch.price.toFixed(2)}`}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 rounded-[32px] bg-[#2b1b17] p-7 text-[#faf4eb] sm:p-10 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <span className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.08em] text-[#e6b17a]">
              BUILD YOUR PASTRY BOX
            </span>
            <h3
              className="font-['DynaPuff:Bold'] text-[30px] font-bold leading-[1.12]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Pack a ribbon-tied box of four.
            </h3>
            <p className="font-['Plus_Jakarta_Sans:Regular'] text-[14px] leading-[1.6] text-[#f4dbd8]">
              Tap any bake to customize your 4-slot pastry box. Ideal for office
              mornings, slow Sundays, or showing up as everyone’s favourite
              friend.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {PASTRY_CHOICES.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => addPastryToSlot(choice.name)}
                  className="cursor-pointer rounded-full border border-[#faf4eb]/25 px-4 py-2 font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold text-[#faf4eb] transition-all duration-150 hover:border-[#e6b17a] hover:bg-[#faf4eb]/10 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6b17a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2b1b17]"
                >
                  + {choice.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {boxItems.map((pastry, idx) => (
                <div
                  key={`${pastry}-${idx}`}
                  className="pastry-slot-card flex min-h-[104px] flex-col justify-between rounded-[20px] bg-[#faf4eb] p-4 text-[#2b1b17]"
                >
                  <span className="tabular-nums font-['Plus_Jakarta_Sans:Bold'] text-[10px] font-bold text-[#b8292f]">
                    SLOT 0{idx + 1}
                  </span>
                  <p className="font-['DynaPuff:Bold'] text-[15px] font-bold leading-[1.15]">
                    {pastry}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="tabular-nums font-['Plus_Jakarta_Sans:Bold'] text-[15px] font-bold text-[#f4dbd8]">
                Box of 4 Artisanal Pastries ·{" "}
                <span className="text-[#faf4eb]">$15.50</span>
              </p>
              <MagneticButton
                variant="light"
                onClick={() => handleOrderBox("pastry-box")}
              >
                {addedIds["pastry-box"]
                  ? "Added ✓"
                  : `Add Box to Pickup Bag  ↗`}
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      <NextPagePourPortal currentPage="bakery" onNavigate={onNavigate} />
    </div>
  );
}
