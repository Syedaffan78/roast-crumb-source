import { useEffect, useId, useRef, useState } from "react";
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

interface RoasteryPageProps {
  onNavigate: (page: PageRoute) => void;
}

interface CoffeeLot {
  id: string;
  name: string;
  origin: string;
  process: string;
  altitude: string;
  roastLevel: string;
  notes: string[];
  price: number;
  bagColor: string;
  accentColor: string;
  radar: [number, number, number, number, number];
}

const COFFEE_LOTS: CoffeeLot[] = [
  {
    id: "lot-morning-hug",
    name: "Morning Hug · House Blend",
    origin: "Huila, Colombia & Cerrado, Brazil",
    process: "Washed & Pulped Natural",
    altitude: "1,650m",
    roastLevel: "Medium · Agtron 58",
    notes: ["Milk Chocolate", "Toasted Hazelnut", "Brown Sugar"],
    price: 18.5,
    bagColor: "#b8292f",
    accentColor: "#faf4eb",
    radar: [90, 52, 86, 44, 92],
  },
  {
    id: "lot-worka-ethiopia",
    name: "Worka Sakaro · Single Origin",
    origin: "Gedeb, Yirgacheffe, Ethiopia",
    process: "Anaerobic Washed",
    altitude: "2,150m",
    roastLevel: "Light-Medium · Agtron 66",
    notes: ["White Peach", "Bergamot Tea", "Jasmine Honey"],
    price: 22.0,
    bagColor: "#2b1b17",
    accentColor: "#e6b17a",
    radar: [84, 92, 58, 96, 38],
  },
  {
    id: "lot-pink-bourbon",
    name: "El Mirador · Pink Bourbon",
    origin: "Palestina, Huila, Colombia",
    process: "Honey Process",
    altitude: "1,850m",
    roastLevel: "Light-Medium · Agtron 63",
    notes: ["Blood Orange", "Panela Cane", "Silky Cacao"],
    price: 21.0,
    bagColor: "#6d2e1b",
    accentColor: "#f4dbd8",
    radar: [88, 84, 72, 78, 64],
  },
  {
    id: "lot-mountain-decaf",
    name: "Night Owl · Sugarcane Decaf",
    origin: "Tolima, Colombia",
    process: "EA Sugarcane Natural Decaf",
    altitude: "1,700m",
    roastLevel: "Medium · Agtron 56",
    notes: ["Baked Apple", "Graham Cracker", "Sweet Molasses"],
    price: 19.0,
    bagColor: "#48332c",
    accentColor: "#faf4eb",
    radar: [86, 48, 80, 46, 88],
  },
];

const RADAR_LABELS = ["Sweetness", "Acidity", "Body", "Florals", "Cocoa"];

type BrewMethod = "v60" | "espresso" | "aeropress" | "frenchpress";

const BREW_PRESETS: Record<
  BrewMethod,
  {
    label: string;
    ratio: number;
    temp: string;
    grind: string;
    time: string;
    steps: { at: string; title: string; detail: string }[];
  }
> = {
  v60: {
    label: "V60 Pour-Over",
    ratio: 16,
    temp: "93°C / 200°F",
    grind: "Medium-Fine (Sea Salt)",
    time: "2:45 total",
    steps: [
      {
        at: "0:00",
        title: "3x Bloom",
        detail:
          "Gentle spiral pour to saturate dry grounds; swirl once and let CO2 degas for 40s.",
      },
      {
        at: "0:40",
        title: "First Center-Out Pour",
        detail:
          "Pour steady gooseneck stream to 60% total weight, keeping kettle spout low.",
      },
      {
        at: "1:35",
        title: "Sweetness Top-Up",
        detail:
          "Final slow concentric pour to 100% weight; flat coffee bed drawdown finishes at 2:45.",
      },
    ],
  },
  espresso: {
    label: "9-Bar Espresso",
    ratio: 2,
    temp: "93.4°C / 200°F",
    grind: "Fine (Calibrated Burrs)",
    time: "29s shot",
    steps: [
      {
        at: "0:00",
        title: "Low-Pressure Pre-Infusion",
        detail:
          "3-bar gentle saturation for 5 seconds until first dark droplets bead on the basket.",
      },
      {
        at: "0:06",
        title: "9-Bar Peak Extraction",
        detail:
          "Viscous hazelnut-striped streams merge into a single syrupy central cone.",
      },
      {
        at: "0:29",
        title: "1:2 Yield Cut",
        detail:
          "Stop right at target yield for round chocolate sweetness and lingering crema.",
      },
    ],
  },
  aeropress: {
    label: "AeroPress",
    ratio: 14,
    temp: "90°C / 194°F",
    grind: "Medium-Fine",
    time: "2:00 total",
    steps: [
      {
        at: "0:00",
        title: "Full Immersion Pour",
        detail:
          "Add all hot water evenly over coffee bed and stir 5 times front-to-back.",
      },
      {
        at: "0:15",
        title: "Vacuum Seal Steep",
        detail:
          "Insert plunger 1cm to create vacuum seal so zero coffee drips prematurely.",
      },
      {
        at: "1:30",
        title: "Gentle 30s Press",
        detail: "Swirl gently, wait 10s, and press with forearm weight until hiss.",
      },
    ],
  },
  frenchpress: {
    label: "French Press",
    ratio: 15,
    temp: "94°C / 201°F",
    grind: "Medium-Coarse",
    time: "4:30 total",
    steps: [
      {
        at: "0:00",
        title: "Vigorous Saturating Pour",
        detail:
          "Pour full water weight cleanly over grounds and steep uncovered for 4 minutes.",
      },
      {
        at: "4:00",
        title: "Break Crust & Skim",
        detail:
          "Stir top crust gently so grounds settle; scoop off pale foam for clean cup.",
      },
      {
        at: "4:30",
        title: "Rest Mesh on Surface",
        detail: "Lower screen just to liquid top and pour gently through spout.",
      },
    ],
  },
};

function computePolygonPoints(
  values: number[],
  radius = 84,
  cx = 110,
  cy = 110
): string {
  return values
    .map((val, idx) => {
      const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / values.length;
      const r = (val / 100) * radius;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

const INITIAL_RADAR_POINTS = computePolygonPoints(COFFEE_LOTS[0].radar, 82);

export default function RoasteryPage({ onNavigate }: RoasteryPageProps) {
  const uid = useId().replace(/:/g, "");
  const rootRef = useRef<HTMLDivElement>(null);
  const radarPolyRef = useRef<SVGPolygonElement>(null);
  const prevRadarRef = useRef<number[]>([...COFFEE_LOTS[0].radar]);
  const { addItem } = useCart();

  const [selectedLotIdx, setSelectedLotIdx] = useState(0);
  const [grind, setGrind] = useState<"Whole Bean" | "Filter V60" | "Espresso">(
    "Whole Bean"
  );
  const [method, setMethod] = useState<BrewMethod>("v60");
  const [doseGrams, setDoseGrams] = useState(18);
  const [pouringSim, setPouringSim] = useState(false);
  const [brewStage, setBrewStage] = useState(0);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const addedTimersRef = useRef<Record<string, number>>({});

  const selectedLot = COFFEE_LOTS[selectedLotIdx];
  const activePreset = BREW_PRESETS[method];
  const targetWater = Math.round(doseGrams * activePreset.ratio);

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
          .from(".roast-eyebrow", { y: 16, autoAlpha: 0, duration: 0.6 })
          .from(
            ".roast-hero-line",
            { yPercent: 115, autoAlpha: 0, duration: 0.9, stagger: 0.12 },
            "-=0.35"
          )
          .from(".roast-hero-sub", { y: 18, autoAlpha: 0, duration: 0.65 }, "-=0.5")
          .fromTo(
            ".roast-hero-arch",
            { y: 28, scale: 0.95, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 0.95, ease: "expo.out" },
            0.18
          );

        if (isDesktop) {
          gsap.to(".roast-hero-img", {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: ".roast-hero-arch",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        // 2. Lot Cards — Batched Reveal
        const lotCards = gsap.utils.toArray<HTMLElement>(".lot-card");
        if (lotCards.length > 0) {
          gsap.set(lotCards, { y: 32, autoAlpha: 0 });
          ScrollTrigger.batch(lotCards, {
            start: "top 86%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                y: 0,
                autoAlpha: 1,
                duration: 0.75,
                stagger: 0.1,
                ease: "expo.out",
                overwrite: true,
              }),
          });
        }

        // 3. Brew Lab Panel Reveal
        gsap.from(".brew-lab-panel", {
          y: 36,
          autoAlpha: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".brew-lab-section",
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: rootRef }
  );

  // Smooth sensory radar polygon + profile metrics transition on lot switch
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const targetValues = COFFEE_LOTS[selectedLotIdx].radar;

      mm.add(GSAP_MM_CONDITIONS, (context) => {
        const { reduceMotion } = context.conditions ?? {};
        const poly = radarPolyRef.current;

        if (reduceMotion) {
          if (poly) {
            poly.setAttribute("points", computePolygonPoints(targetValues, 82));
          }
          prevRadarRef.current = [...targetValues];
          return;
        }

        if (poly) {
          const startValues = [...prevRadarRef.current];
          const proxy = { t: 0 };
          gsap.to(proxy, {
            t: 1,
            duration: 0.55,
            ease: "power3.out",
            onUpdate: () => {
              const interpolated = startValues.map(
                (v, i) => v + (targetValues[i] - v) * proxy.t
              );
              poly.setAttribute("points", computePolygonPoints(interpolated, 82));
            },
            onComplete: () => {
              prevRadarRef.current = [...targetValues];
            },
          });
        }

        gsap.fromTo(
          ".lot-profile-meta",
          { y: 8, autoAlpha: 0.35 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.4,
            ease: "power3.out",
            overwrite: true,
          }
        );
      });
    },
    { scope: rootRef, dependencies: [selectedLotIdx] }
  );

  useEffect(() => {
    if (!pouringSim) return;
    setBrewStage(0);
    const t1 = window.setTimeout(() => setBrewStage(1), 1400);
    const t2 = window.setTimeout(() => setBrewStage(2), 2900);
    const t3 = window.setTimeout(() => setPouringSim(false), 4500);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [pouringSim]);

  const handleAddBag = (lot: CoffeeLot, feedbackKey: string) => {
    addItem({
      id: `${lot.id}-${grind}`,
      name: lot.name,
      subtitle: `250g Bag · ${grind}`,
      price: lot.price,
      image: "/assets/roastery-hero.webp",
    });
    triggerAddedFeedback(feedbackKey);
  };

  return (
    <div ref={rootRef} className="relative z-10 w-full overflow-x-clip bg-transparent">
      {/* ROASTERY HERO */}
      <section className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 py-10 md:px-[48px] lg:grid-cols-12 lg:gap-[56px] lg:px-[72px] lg:py-[56px]">
        <div className="flex flex-col items-start gap-[24px] lg:col-span-6">
          <div className="roast-eyebrow inline-flex items-center gap-2 rounded-full bg-[#f4dbd8] px-4 py-1.5">
            <span className="size-2 rounded-full bg-[#b8292f]" />
            <span className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.08em] text-[#b8292f]">
              ROASTED TUESDAYS &amp; FRIDAYS · PORTLAND, OR
            </span>
          </div>

          <h1
            className="font-['DynaPuff:Bold'] text-[clamp(42px,5.4vw,76px)] font-bold leading-[1.02] tracking-[-0.025em] text-[#2b1b17]"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            <span className="reveal-mask">
              <span className="roast-hero-line reveal-line">Small batches.</span>
            </span>
            <span className="reveal-mask">
              <span className="roast-hero-line reveal-line">Big character.</span>
            </span>
          </h1>

          <p className="roast-hero-sub max-w-[560px] font-['Plus_Jakarta_Sans:Regular'] text-[17px] leading-[1.6] text-[#755d54] sm:text-[18px]">
            Every bag at Roast &amp; Crumb starts with farm-level relationships,
            clean washed and honey harvests, and gentle convection roasting that
            lets natural sweetness sing.
          </p>

          <div className="roast-hero-sub flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => handleAddBag(selectedLot, "hero-bag")}
              className="tabular-nums"
            >
              {addedIds["hero-bag"]
                ? "Added ✓"
                : `Bag ${selectedLot.name.split(" · ")[0]} ($${selectedLot.price.toFixed(2)})  ↗`}
            </MagneticButton>
            <button
              type="button"
              onClick={() => onNavigate("events")}
              className="cursor-pointer rounded-full px-2 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[14px] font-bold text-[#b8292f] transition-transform duration-200 hover:translate-x-1 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf4eb]"
            >
              {`Join Friday Cupping  →`}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="roast-hero-arch relative h-[360px] w-full overflow-hidden rounded-[90px] sm:h-[480px] sm:rounded-[140px]">
            <img
              src="/assets/roastery-hero.webp"
              alt="Freshly roasted Arabica beans cooling in our brass roaster tray"
              decoding="async"
              fetchPriority="high"
              className="roast-hero-img h-[108%] w-full object-cover"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-[22px] bg-[#faf4eb]/95 px-5 py-3.5 sm:left-8 sm:right-8">
              <div>
                <p className="font-['Plus_Jakarta_Sans:Bold'] text-[10px] font-bold tracking-[0.08em] text-[#b8292f]">
                  LATEST ROAST LOG
                </p>
                <p className="tabular-nums font-['DynaPuff:Bold'] text-[15px] font-bold text-[#2b1b17]">
                  Batch #418 · 204.5°C First Crack
                </p>
              </div>
              <span className="rounded-full bg-[#2b1b17] px-3 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold text-[#faf4eb]">
                Rested &amp; Ready
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1 -> SECTION 2 FALLING COFFEE BRIDGE */}
      <CoffeePourBridge
        eyebrow="ROASTER TO CUP · SECTION 01 -> 02"
        leftMetric="204.5°C · FIRST CRACK"
        rightMetric="AGTRON 58 · SWEETNESS PEAK"
        caption="Freshly roasted beans extracted into liquid velvet"
        variant="cream-to-rose"
      />

      {/* SINGLE ORIGIN SHELF + SENSORY RADAR */}
      <section className="w-full bg-[#f4dbd8]/92 py-[72px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-6 md:px-[48px] lg:px-[72px]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="flex flex-col gap-3">
              <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold tracking-[0.06em] text-[#b8292f]">
                SEASONAL HARVEST SHELF
              </p>
              <h2
                className="font-['DynaPuff:Bold'] text-[36px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[46px]"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Take the café home.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 rounded-full bg-[#faf4eb] p-1.5">
              {(["Whole Bean", "Filter V60", "Espresso"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  aria-pressed={grind === g}
                  onClick={() => setGrind(g)}
                  className={`cursor-pointer rounded-full px-4 py-2 font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold transition-all duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-1 focus-visible:ring-offset-[#faf4eb] ${
                    grind === g
                      ? "bg-[#b8292f] text-[#faf4eb]"
                      : "text-[#2b1b17] hover:text-[#b8292f]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lots-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {COFFEE_LOTS.map((lot, idx) => {
                const isSelected = idx === selectedLotIdx;
                const cardKey = `card-${lot.id}`;
                const isAdded = Boolean(addedIds[cardKey]);
                return (
                  <div
                    key={lot.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedLotIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedLotIdx(idx);
                      }
                    }}
                    className={`lot-card group flex cursor-pointer flex-col justify-between rounded-[28px] p-6 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4dbd8] ${
                      isSelected
                        ? "bg-[#fffdf9] ring-2 ring-[#b8292f] shadow-[0_18px_40px_rgba(43,27,23,0.08)]"
                        : "bg-[#faf4eb]/95 hover:-translate-y-1 hover:bg-[#fffdf9]"
                    }`}
                  >
                    <div className="mb-5 flex items-center justify-center rounded-[20px] bg-[#f4dbd8]/45 py-6">
                      <svg
                        width="124"
                        height="154"
                        viewBox="0 0 124 154"
                        fill="none"
                        className="transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                      >
                        <ellipse cx="62" cy="146" rx="42" ry="5" fill="#2b1b17" opacity="0.14" />
                        <path
                          d="M24 16 C24 12 27 10 31 10 H93 C97 10 100 12 100 16 L105 136 C105 140 101 143 97 143 H27 C23 143 19 140 19 136 L24 16 Z"
                          fill={lot.bagColor}
                        />
                        <rect x="23" y="8" width="78" height="9" rx="3" fill="#1b0f0c" opacity="0.28" />
                        <path
                          d="M28 18 L24 135"
                          stroke="#ffffff"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeOpacity="0.22"
                        />
                        <circle cx="62" cy="30" r="4.5" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.2" />
                        <circle cx="62" cy="30" r="1.2" fill="#ffffff" fillOpacity="0.45" />
                        <rect x="27" y="46" width="70" height="72" rx="10" fill="#faf4eb" />
                        <rect x="33" y="53" width="32" height="4" rx="2" fill="#b8292f" />
                        <text
                          x="33"
                          y="72"
                          fill="#2b1b17"
                          fontSize="9.5"
                          fontWeight="700"
                          fontFamily="DynaPuff:Bold, sans-serif"
                        >
                          ROAST &amp; CRUMB
                        </text>
                        <text
                          x="33"
                          y="85"
                          fill="#755d54"
                          fontSize="7"
                          fontFamily="Plus Jakarta Sans:Bold, sans-serif"
                        >
                          {lot.altitude} · 250G
                        </text>
                        <circle cx="84" cy="103" r="7" fill={lot.bagColor} />
                      </svg>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="tabular-nums font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold text-[#b8292f]">
                          {lot.altitude} · {lot.process}
                        </span>
                        <span className="tabular-nums font-['Plus_Jakarta_Sans:Bold'] text-[16px] font-bold text-[#2b1b17]">
                          ${lot.price.toFixed(2)}
                        </span>
                      </div>
                      <h3
                        className="font-['DynaPuff:Bold'] text-[21px] font-bold leading-[1.15] text-[#2b1b17]"
                        style={{ fontVariationSettings: '"wdth" 100' }}
                      >
                        {lot.name}
                      </h3>
                      <p className="font-['Plus_Jakarta_Sans:Regular'] text-[13px] text-[#755d54]">
                        {lot.origin}
                      </p>

                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {lot.notes.map((note) => (
                          <span
                            key={note}
                            className="rounded-full bg-[#f4dbd8] px-2.5 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold text-[#2b1b17]"
                          >
                            {note}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddBag(lot, cardKey);
                        }}
                        className={`mt-4 w-full cursor-pointer rounded-full py-3 tabular-nums font-['Plus_Jakarta_Sans:Bold'] text-[13px] font-bold text-[#faf4eb] transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffdf9] ${
                          isAdded
                            ? "bg-[#b8292f]"
                            : "bg-[#2b1b17] hover:bg-[#b8292f]"
                        }`}
                      >
                        {isAdded
                          ? "Added ✓"
                          : `Add 250g (${grind}) · $${lot.price.toFixed(2)}`}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col gap-6 rounded-[32px] bg-[#2b1b17] p-7 text-[#faf4eb] lg:sticky lg:top-[116px] lg:col-span-5 sm:p-9">
              <div className="lot-profile-meta flex items-center justify-between gap-2">
                <span className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.08em] text-[#e6b17a]">
                  CUPPING WHEEL PROFILE
                </span>
                <span className="tabular-nums rounded-full bg-[#faf4eb]/10 px-3 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold text-[#faf4eb]">
                  {selectedLot.roastLevel}
                </span>
              </div>

              <h3
                className="lot-profile-meta font-['DynaPuff:Bold'] text-[28px] font-bold leading-[1.12]"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                {selectedLot.name}
              </h3>

              <div className="mx-auto flex items-center justify-center py-2">
                <svg width="250" height="240" viewBox="0 0 220 220" className="overflow-visible">
                  {[0.33, 0.66, 1].map((ring) => (
                    <polygon
                      key={ring}
                      points={computePolygonPoints([100, 100, 100, 100, 100], 82 * ring)}
                      fill="none"
                      stroke="rgba(250, 244, 235, 0.16)"
                      strokeWidth="1"
                    />
                  ))}
                  {RADAR_LABELS.map((label, idx) => {
                    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
                    const lx = 110 + Math.cos(angle) * 102;
                    const ly = 110 + Math.sin(angle) * 100;
                    const ex = 110 + Math.cos(angle) * 82;
                    const ey = 110 + Math.sin(angle) * 82;
                    return (
                      <g key={label}>
                        <line
                          x1="110"
                          y1="110"
                          x2={ex}
                          y2={ey}
                          stroke="rgba(250, 244, 235, 0.14)"
                          strokeWidth="1"
                        />
                        <text
                          x={lx}
                          y={ly}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill="#f4dbd8"
                          fontSize="10"
                          fontFamily="Plus Jakarta Sans:Bold, sans-serif"
                        >
                          {label}
                        </text>
                      </g>
                    );
                  })}
                  <polygon
                    ref={radarPolyRef}
                    points={INITIAL_RADAR_POINTS}
                    fill="rgba(184, 41, 47, 0.52)"
                    stroke="#e6b17a"
                    strokeWidth="2.2"
                  />
                </svg>
              </div>

              <div className="lot-profile-meta grid grid-cols-5 gap-2 rounded-[18px] bg-[#faf4eb]/6 px-3 py-2.5 text-center">
                {RADAR_LABELS.map((label, idx) => (
                  <div key={label} className="flex flex-col">
                    <span className="font-['Plus_Jakarta_Sans:Regular'] text-[10px] text-[#f4dbd8]/70">
                      {label}
                    </span>
                    <span className="tabular-nums font-['Plus_Jakarta_Sans:Bold'] text-[13px] font-bold text-[#e6b17a]">
                      {selectedLot.radar[idx]}
                    </span>
                  </div>
                ))}
              </div>

              <div className="lot-profile-meta grid grid-cols-2 gap-3 border-t border-[#faf4eb]/15 pt-5 text-[13px]">
                <div>
                  <p className="font-['Plus_Jakarta_Sans:Regular'] text-[#f4dbd8]/75">Origin</p>
                  <p className="font-['Plus_Jakarta_Sans:Bold'] font-bold">{selectedLot.origin}</p>
                </div>
                <div>
                  <p className="font-['Plus_Jakarta_Sans:Regular'] text-[#f4dbd8]/75">Process</p>
                  <p className="font-['Plus_Jakarta_Sans:Bold'] font-bold">{selectedLot.process}</p>
                </div>
              </div>

              <MagneticButton
                onClick={() => handleAddBag(selectedLot, "selected-bag")}
                className="w-full tabular-nums"
              >
                {addedIds["selected-bag"]
                  ? "Added ✓"
                  : `Add Selected Bag · $${selectedLot.price.toFixed(2)}  ↗`}
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE POUR-OVER BREW LAB */}
      <section className="brew-lab-section mx-auto w-full max-w-[1440px] px-6 py-[80px] md:px-[48px] lg:px-[72px]">
        <div className="brew-lab-panel grid grid-cols-1 items-center gap-12 rounded-[36px] border border-[#d9c9ba] bg-[#fffdf9] p-6 sm:p-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col items-center gap-6 rounded-[28px] bg-[#faf4eb] p-6 lg:col-span-5">
            <div className="relative flex w-full items-center justify-between">
              <span className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.08em] text-[#b8292f]">
                EXTRACTION SIMULATOR
              </span>
              <span className="tabular-nums rounded-full bg-[#f4dbd8] px-3 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold text-[#b8292f]">
                {pouringSim ? `Pouring · Step 0${brewStage + 1}` : "Ready to Brew"}
              </span>
            </div>

            <svg width="240" height="270" viewBox="0 0 240 270" fill="none" className="overflow-visible">
              <defs>
                <linearGradient id={`kettle-${uid}`} x1="20" y1="18" x2="115" y2="75" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#8a4722" />
                  <stop offset="48%" stopColor="#e8ab76" />
                  <stop offset="100%" stopColor="#653115" />
                </linearGradient>
              </defs>

              <g
                className={`origin-[90px_48px] transition-transform duration-700 ease-out ${
                  pouringSim ? "translate-y-1 rotate-[18deg]" : "rotate-0"
                }`}
              >
                <path
                  d="M22 30 C8 30 8 62 24 62"
                  stroke="#2b1b17"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path d="M26 24 H76 L84 68 H20 L26 24 Z" fill={`url(#kettle-${uid})`} />
                <rect x="38" y="18" width="26" height="5" rx="2.5" fill="#2b1b17" />
                <path
                  d="M80 56 C102 56 104 26 124 28"
                  stroke={`url(#kettle-${uid})`}
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
              </g>

              <path
                d="M126 38 Q123 76 120 116"
                stroke="#9cc7d8"
                strokeWidth={pouringSim ? "3.2" : "0"}
                strokeLinecap="round"
                className="transition-all duration-300"
              />

              <path
                d="M78 102 H162 L134 166 H106 L78 102 Z"
                fill="rgba(255,255,255,0.68)"
                stroke="#c7b6a6"
                strokeWidth="2"
              />
              <path
                d="M90 124 Q120 116 150 124 L132 163 H108 L90 124 Z"
                fill="#4a2618"
                className={`origin-bottom transition-transform duration-700 ${
                  pouringSim ? "scale-y-110" : "scale-y-95"
                }`}
              />
              <rect x="92" y="166" width="56" height="6" rx="3" fill="#b8292f" />

              <line
                x1="120"
                y1="172"
                x2="120"
                y2="238"
                stroke="#9c4522"
                strokeWidth={pouringSim ? "3" : "1.2"}
                strokeDasharray={pouringSim ? "none" : "3 5"}
                className="transition-all duration-300"
              />

              <path
                d="M86 172 H154 L166 236 C168 246 160 254 148 254 H92 C80 254 72 246 74 236 L86 172 Z"
                fill="rgba(255,255,255,0.52)"
                stroke="#c7b6a6"
                strokeWidth="2"
              />
              <path
                d="M156 184 C174 184 176 222 162 226"
                stroke="#c7b6a6"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d={
                  pouringSim && brewStage >= 1
                    ? "M78 214 H162 L165 236 C167 245 159 252 148 252 H92 C81 252 73 245 75 236 Z"
                    : "M76 230 H164 L165 238 C167 245 159 252 148 252 H92 C81 252 73 245 75 238 Z"
                }
                fill="#4a2012"
                className="transition-all duration-700"
              />
            </svg>

            <MagneticButton
              onClick={() => setPouringSim(true)}
              className="w-full"
            >
              {pouringSim ? "Pouring Fresh Cup..." : "Simulate Live Pour  ↗"}
            </MagneticButton>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex flex-col gap-2">
                <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold text-[#b8292f]">
                  INTERACTIVE BREW DIAL
                </p>
                <h2
                  className="font-['DynaPuff:Bold'] text-[32px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[40px]"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Dial in your morning ritual.
                </h2>
              </div>
              <img
                src="/assets/pourover-lab.webp"
                alt="Copper gooseneck kettle pouring over glass V60"
                decoding="async"
                loading="lazy"
                className="h-20 w-28 shrink-0 rounded-[18px] object-cover shadow-sm"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {(Object.keys(BREW_PRESETS) as BrewMethod[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={method === key}
                  onClick={() => {
                    setMethod(key);
                    setPouringSim(true);
                  }}
                  className={`cursor-pointer rounded-full px-4 py-2.5 font-['Plus_Jakarta_Sans:Bold'] text-[13px] font-bold transition-all duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffdf9] ${
                    method === key
                      ? "bg-[#b8292f] text-[#faf4eb]"
                      : "bg-[#f4dbd8]/65 text-[#2b1b17] hover:bg-[#f4dbd8]"
                  }`}
                >
                  {BREW_PRESETS[key].label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 rounded-[24px] bg-[#faf4eb] p-5 sm:grid-cols-3">
              <div className="flex flex-col justify-between sm:col-span-2">
                <div className="flex items-baseline justify-between">
                  <span className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold text-[#755d54]">
                    COFFEE DOSE
                  </span>
                  <span
                    className="tabular-nums font-['DynaPuff:Bold'] text-[24px] font-bold text-[#2b1b17]"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    {doseGrams}g
                  </span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={32}
                  value={doseGrams}
                  onChange={(e) => setDoseGrams(Number(e.target.value))}
                  aria-label="Coffee dose in grams"
                  className="mt-3 w-full cursor-pointer accent-[#b8292f]"
                />
                <p className="tabular-nums mt-2 font-['Plus_Jakarta_Sans:Regular'] text-[12px] text-[#755d54]">
                  {activePreset.grind} · {activePreset.temp}
                </p>
              </div>

              <div className="flex flex-col justify-center rounded-[18px] bg-[#2b1b17] p-4 text-[#faf4eb]">
                <span className="tabular-nums font-['Plus_Jakarta_Sans:Bold'] text-[10px] font-bold tracking-[0.08em] text-[#e6b17a]">
                  TARGET WATER (1:{activePreset.ratio})
                </span>
                <span
                  className="tabular-nums mt-1 font-['DynaPuff:Bold'] text-[28px] font-bold"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  {targetWater}ml
                </span>
                <span className="tabular-nums font-['Plus_Jakarta_Sans:Regular'] text-[12px] text-[#f4dbd8]">
                  {activePreset.time}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {activePreset.steps.map((step, i) => {
                const highlighted = pouringSim && brewStage === i;
                return (
                  <div
                    key={step.title}
                    className={`flex items-start gap-4 rounded-[18px] border p-4 transition-colors duration-300 ${
                      highlighted
                        ? "border-[#b8292f] bg-[#f4dbd8]/55"
                        : "border-[#d9c9ba]/70 bg-[#faf4eb]/55"
                    }`}
                  >
                    <span className="tabular-nums rounded-full bg-[#b8292f] px-2.5 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold text-[#faf4eb]">
                      {step.at}
                    </span>
                    <div>
                      <p className="font-['Plus_Jakarta_Sans:Bold'] text-[15px] font-bold text-[#2b1b17]">
                        {step.title}
                      </p>
                      <p className="font-['Plus_Jakarta_Sans:Regular'] text-[13px] leading-[1.55] text-[#755d54]">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <NextPagePourPortal currentPage="roastery" onNavigate={onNavigate} />
    </div>
  );
}
