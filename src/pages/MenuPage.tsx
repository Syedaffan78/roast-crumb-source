import { useEffect, useRef, useState } from "react";
import CoffeePourBridge from "../components/CoffeePourBridge";
import MagneticButton from "../components/MagneticButton";
import NextPagePourPortal from "../components/NextPagePourPortal";
import { useCart, type PageRoute } from "../lib/cart";
import { gsap, ScrollTrigger, scrollToElement } from "../lib/gsap";

interface MenuPageProps {
  onNavigate: (page: PageRoute) => void;
}

type MenuCategory = "coffee" | "bakery" | "savoury";

const COFFEE_ITEMS = [
  {
    id: "menu-espresso",
    name: "Espresso",
    price: "$3.00",
    numericPrice: 3.0,
    desc: "Small, bold, and beautifully balanced.",
  },
  {
    id: "menu-flat-white",
    name: "Flat white",
    price: "$4.25",
    numericPrice: 4.25,
    desc: "Velvety microfoam. A double shot of joy.",
  },
  {
    id: "menu-house-latte",
    name: "The house latte",
    price: "$4.50",
    numericPrice: 4.5,
    desc: "Our signature espresso meets silky steamed milk.",
  },
  {
    id: "menu-cappuccino",
    name: "Cappuccino",
    price: "$4.50",
    numericPrice: 4.5,
    desc: "A familiar favourite with a cloud-like finish.",
  },
  {
    id: "menu-cold-brew",
    name: "Cold brew",
    price: "$4.75",
    numericPrice: 4.75,
    desc: "Slow-steeped, smooth, and worth the wait.",
  },
  {
    id: "menu-matcha",
    name: "Matcha latte",
    price: "$5.00",
    numericPrice: 5.0,
    desc: "Earthy ceremonial matcha, softly sweet.",
  },
];

const BAKERY_ITEMS = [
  {
    id: "menu-butter-croissant",
    name: "Butter croissant",
    price: "$3.75",
    numericPrice: 3.75,
    desc: "Many layers. One very happy morning.",
    img: "/assets/941ff.webp",
  },
  {
    id: "menu-choc-cookie",
    name: "Chocolate chunk cookie",
    price: "$3.50",
    numericPrice: 3.5,
    desc: "Brown butter, dark chocolate, a pinch of salt.",
    img: "/assets/67e33.webp",
  },
  {
    id: "menu-coffee-croissant",
    name: "Coffee & croissant",
    price: "$7.50",
    numericPrice: 7.5,
    desc: "Your favourite latte with our signature bake.",
    img: "/assets/d7161.webp",
  },
];

const SAVOURY_ITEMS = [
  { name: "Tomato & mozzarella toastie", price: "$8.50" },
  { name: "Cheddar & caramelised onion croissant", price: "$6.75" },
  { name: "Seasonal soup with sourdough", price: "$7.50" },
];

export default function MenuPage({ onNavigate }: MenuPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();
  const [activeCat, setActiveCat] = useState<MenuCategory>("coffee");
  const [hoveredCoffee, setHoveredCoffee] = useState<number | null>(null);
  const [milkChoice, setMilkChoice] = useState<"Whole Dairy" | "Oat Milk">("Whole Dairy");

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Menu Hero Entrance
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(".menu-eyebrow", { y: 16, opacity: 0, duration: 0.6 })
        .from(
          ".menu-hero-line",
          { yPercent: 115, opacity: 0, duration: 0.9, stagger: 0.12 },
          "-=0.35"
        )
        .from(
          ".menu-hero-sub",
          { y: 18, opacity: 0, duration: 0.7, stagger: 0.08 },
          "-=0.5"
        )
        .from(
          ".menu-pill",
          { scale: 0.88, y: 16, opacity: 0, duration: 0.55, stagger: 0.08 },
          "-=0.45"
        );

      // 2. ScrollSpy for Category Pills
      const sections: { id: string; cat: MenuCategory }[] = [
        { id: "#menu-coffee", cat: "coffee" },
        { id: "#menu-bakery", cat: "bakery" },
        { id: "#menu-savoury", cat: "savoury" },
      ];
      sections.forEach(({ id, cat }) => {
        ScrollTrigger.create({
          trigger: id,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveCat(cat),
          onEnterBack: () => setActiveCat(cat),
        });
      });

      // 3. Coffee Showcase — Arch Unmask + Scrubbed Parallax
      gsap.fromTo(
        ".coffee-showcase-arch",
        { y: 32, scale: 0.95, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.95,
          ease: "expo.out",
          scrollTrigger: {
            trigger: "#menu-coffee",
            start: "top 78%",
            once: true,
          },
        }
      );

      // 4. Coffee Rows — Hairline Draw & Staggered Reveal
      gsap.utils.toArray<HTMLElement>(".coffee-row").forEach((row, i) => {
        const divider = row.querySelector(".coffee-divider");
        const content = row.querySelector(".coffee-row-content");

        const rowTl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 88%",
            once: true,
          },
        });

        rowTl
          .from(content, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            delay: i * 0.04,
            ease: "power3.out",
          })
          .fromTo(
            divider,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.75, ease: "expo.out" },
            "-=0.45"
          );
      });

      // 5. Bakery Cards — Curtain Wipe + Parallax
      const mm = gsap.matchMedia();
      gsap.from(".bakery-heading", {
        yPercent: 100,
        opacity: 0,
        duration: 0.85,
        ease: "power4.out",
        scrollTrigger: {
          trigger: "#menu-bakery",
          start: "top 80%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".bakery-card").forEach((card, i) => {
        const imgWrap = card.querySelector(".bakery-img-wrap");
        const img = card.querySelector(".bakery-img");
        const meta = card.querySelector(".bakery-meta");

        gsap
          .timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              once: true,
            },
          })
          .fromTo(
            imgWrap,
            { y: 36, opacity: 0, scale: 0.96 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.85,
              delay: i * 0.1,
              ease: "expo.out",
            }
          )
          .from(img, { scale: 1.2, duration: 1.05, ease: "expo.out" }, "<")
          .from(
            meta,
            { y: 18, opacity: 0, duration: 0.6, ease: "power3.out" },
            "-=0.55"
          );

        if (img) {
          mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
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
        }
      });

      // 6. Savoury Rows Reveal
      gsap.from(".savoury-row", {
        x: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#menu-savoury",
          start: "top 85%",
          once: true,
        },
      });

      // 7. Pairing Banner
      gsap.from(".pairing-inner", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".pairing-banner",
          start: "top 85%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const jumpToCategory = (cat: MenuCategory, targetId: string) => {
    setActiveCat(cat);
    scrollToElement(targetId, -100);
  };

  return (
    <div ref={rootRef} className="relative z-10 w-full overflow-x-clip bg-transparent">
      {/* MENU HERO */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[32px] px-6 py-[56px] text-center md:px-[48px] lg:px-[72px] lg:py-[64px]">
        <p className="menu-eyebrow font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold leading-[1.55] text-[#b8292f]">
          {`SIPS, BITES & LITTLE DELIGHTS`}
        </p>
        <h1
          className="font-['DynaPuff:Bold'] text-[44px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[62px] lg:text-[72px]"
          style={{ fontVariationSettings: '"wdth" 100' }}
        >
          <span className="reveal-mask">
            <span className="menu-hero-line reveal-line">Made for your</span>
          </span>
          <span className="reveal-mask">
            <span className="menu-hero-line reveal-line">“just one more.”</span>
          </span>
        </h1>
        <div className="font-['Plus_Jakarta_Sans:Regular'] text-[17px] leading-[1.55] text-[#755d54] sm:text-[18px]">
          <p className="menu-hero-sub">
            From your first flat white to your last buttery crumb.
          </p>
          <p className="menu-hero-sub">
            Find your new usual, freshly made every day.
          </p>
        </div>

        {/* CATEGORY PILLS */}
        <div className="flex flex-wrap items-center justify-center gap-[16px] pt-2">
          {(
            [
              { id: "coffee", label: "Coffee & drinks", target: "#menu-coffee" },
              { id: "bakery", label: "From the bakery", target: "#menu-bakery" },
              { id: "savoury", label: "Something savoury", target: "#menu-savoury" },
            ] as const
          ).map((pill) => {
            const isActive = activeCat === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => jumpToCategory(pill.id, pill.target)}
                className={`menu-pill cursor-pointer rounded-[30px] px-[28px] py-[14px] font-['Plus_Jakarta_Sans:Bold'] text-[14px] font-bold leading-[1.55] transition-all duration-300 ${
                  isActive
                    ? "bg-[#b8292f] text-[#faf4eb] shadow-[0_10px_24px_rgba(184,41,47,0.22)]"
                    : "bg-[#f4dbd8] text-[#b8292f] hover:bg-[#ebcac6]"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 1 -> SECTION 2 FALLING ESPRESSO STREAM */}
      <CoffeePourBridge
        eyebrow="ESPRESSO CALIBRATION · SECTION 01 -> 02"
        leftMetric="DOUBLE RISTRETTO"
        rightMetric="SILKY MICROFOAM 60°C"
        caption="Pouring straight into our daily coffee menu"
      />

      {/* COFFEE MENU — STICKY SHOWCASE + HAIRLINE ROWS */}
      <section
        id="menu-coffee"
        className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-12 px-6 py-[56px] md:px-[48px] lg:grid-cols-12 lg:gap-[72px] lg:p-[72px]"
      >
        <div className="lg:sticky lg:top-[120px] lg:col-span-5">
          <div className="coffee-showcase-arch relative h-[420px] w-full overflow-hidden rounded-[90px] sm:h-[560px] lg:h-[610px] lg:rounded-[120px]">
            <img
              alt="House latte close-up"
              className={`size-full object-cover transition-transform duration-700 ease-out ${
                hoveredCoffee !== null ? "scale-105" : "scale-100"
              }`}
              decoding="async"
              loading="lazy"
              src="/assets/d5101.webp"
            />
            {hoveredCoffee !== null && (
              <div className="absolute bottom-6 left-6 right-6 rounded-[24px] bg-[#faf4eb]/95 px-5 py-3 transition-opacity duration-300">
                <p className="font-['DynaPuff:Bold'] text-[16px] font-bold text-[#2b1b17]">
                  {COFFEE_ITEMS[hoveredCoffee].name} ·{" "}
                  <span className="text-[#b8292f]">
                    {COFFEE_ITEMS[hoveredCoffee].price}
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-[24px] lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold leading-[1.55] text-[#b8292f]">
              BREWED WITH CARE
            </p>
            <div className="inline-flex rounded-full bg-[#f4dbd8] p-1">
              {(["Whole Dairy", "Oat Milk"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMilkChoice(m)}
                  className={`cursor-pointer rounded-full px-3 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold transition-colors ${
                    milkChoice === m
                      ? "bg-[#b8292f] text-[#faf4eb]"
                      : "text-[#2b1b17]"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <h2
            className="font-['DynaPuff:Bold'] text-[36px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[44px]"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Your cup of good.
          </h2>

          <div className="flex flex-col">
            {COFFEE_ITEMS.map((item, idx) => (
              <div
                key={item.name}
                onMouseEnter={() => setHoveredCoffee(idx)}
                onMouseLeave={() => setHoveredCoffee(null)}
                className="coffee-row group relative px-2 py-[16px] transition-colors duration-200 hover:bg-[#f4dbd8]/25"
              >
                <div className="coffee-row-content flex flex-col gap-[6px]">
                  <div className="flex items-baseline justify-between gap-4 font-['Plus_Jakarta_Sans:Bold'] font-bold leading-[1.55]">
                    <span className="text-[18px] text-[#2b1b17] transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-[#b8292f]">
                      {item.name}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-[17px] text-[#b8292f]">
                        {item.price}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          addItem({
                            id: `${item.id}-${milkChoice}`,
                            name: item.name,
                            subtitle:
                              item.name === "Espresso" || item.name === "Cold brew"
                                ? "Black · Signature Roast"
                                : `${milkChoice} · Hot`,
                            price:
                              milkChoice === "Oat Milk" &&
                              item.name !== "Espresso" &&
                              item.name !== "Cold brew"
                                ? item.numericPrice + 0.6
                                : item.numericPrice,
                            image: "/assets/d5101.webp",
                          })
                        }
                        className="cursor-pointer rounded-full bg-[#f4dbd8] px-3 py-1 text-[11px] text-[#b8292f] transition-colors hover:bg-[#b8292f] hover:text-[#faf4eb]"
                      >
                        + Bag
                      </button>
                    </div>
                  </div>
                  <p className="font-['Plus_Jakarta_Sans:Regular'] text-[14px] leading-[1.55] text-[#755d54]">
                    {item.desc}
                  </p>
                </div>
                <div className="coffee-divider absolute bottom-0 left-0 h-[1px] w-full origin-left bg-[#d9c9ba]" />
              </div>
            ))}
          </div>

          <div className="pt-2 font-['Plus_Jakarta_Sans:Regular'] text-[12px] leading-[1.55] text-[#755d54]">
            <p>Make it yours: oat milk +$0.60 · extra shot +$0.75</p>
            <p>Decaf available. Ask us about seasonal specials.</p>
          </div>
        </div>
      </section>

      {/* BAKERY & SAVOURY */}
      <section id="menu-bakery" className="w-full bg-[#f4dbd8]/92">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[32px] px-6 py-[64px] md:px-[48px] lg:p-[72px]">
          <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold leading-[1.55] text-[#b8292f]">
            CRUMBS ENCOURAGED
          </p>
          <h2
            className="reveal-mask font-['DynaPuff:Bold'] text-[34px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[44px]"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            <span className="bakery-heading reveal-line">
              Flaky. Golden. Gone by noon.
            </span>
          </h2>

          <div className="grid grid-cols-1 gap-[24px] md:grid-cols-3">
            {BAKERY_ITEMS.map((item) => (
              <article
                key={item.name}
                className="bakery-card group flex flex-col gap-[16px]"
              >
                <div className="bakery-img-wrap relative h-[280px] w-full overflow-hidden rounded-[28px] sm:h-[300px]">
                  <img
                    alt={item.name}
                    className="bakery-img h-[112%] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    decoding="async"
                    loading="lazy"
                    src={item.img}
                  />
                </div>
                <div className="bakery-meta flex flex-col gap-[8px]">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      className="font-['DynaPuff:Bold'] text-[20px] font-bold leading-[1.12] text-[#2b1b17]"
                      style={{ fontVariationSettings: '"wdth" 100' }}
                    >
                      {item.name}
                    </h3>
                    <span className="font-['Plus_Jakarta_Sans:Bold'] text-[16px] font-bold leading-[1.55] text-[#b8292f]">
                      {item.price}
                    </span>
                  </div>
                  <p className="font-['Plus_Jakarta_Sans:Regular'] text-[14px] leading-[1.55] text-[#755d54]">
                    {item.desc}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        id: item.id,
                        name: item.name,
                        subtitle: "Warm from Bakehouse",
                        price: item.numericPrice,
                        image: item.img,
                      })
                    }
                    className="mt-1 w-fit cursor-pointer rounded-full bg-[#faf4eb] px-4 py-1.5 font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold text-[#b8292f] transition-colors hover:bg-[#b8292f] hover:text-[#faf4eb]"
                  >
                    + Add to Bag
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* SAVOURY */}
          <div
            id="menu-savoury"
            className="grid grid-cols-1 gap-8 pt-[28px] lg:grid-cols-12 lg:gap-[48px]"
          >
            <div className="flex flex-col gap-[12px] lg:col-span-4">
              <h3
                className="font-['DynaPuff:Bold'] text-[25px] font-bold leading-[1.12] text-[#2b1b17]"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                More of a savoury person?
              </h3>
              <p className="font-['Plus_Jakarta_Sans:Regular'] text-[14px] leading-[1.55] text-[#755d54]">
                A little something for a slower lunch.
              </p>
            </div>

            <div className="flex flex-col gap-[16px] lg:col-span-8">
              {SAVOURY_ITEMS.map((item) => (
                <div
                  key={item.name}
                  className="savoury-row flex items-baseline justify-between gap-4 border-b border-[#d9c9ba]/70 pb-3 font-['Plus_Jakarta_Sans:Bold'] text-[16px] font-bold leading-[1.55] text-[#2b1b17]"
                >
                  <span>{item.name}</span>
                  <span className="text-[#b8292f]">{item.price}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="font-['Plus_Jakarta_Sans:Regular'] text-[12px] leading-[1.55] text-[#755d54]">
            Please tell our team about allergies before ordering. Plant-based milk
            is available. Prices are sample menu pricing.
          </p>
        </div>
      </section>

      {/* PAIRING BANNER */}
      <section className="pairing-banner w-full bg-[#b8292f] text-[#faf4eb]">
        <div className="pairing-inner mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-8 px-6 py-[64px] md:flex-row md:items-center md:px-[48px] lg:px-[72px]">
          <div className="flex flex-col gap-[16px]">
            <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold leading-[1.55]">
              BETTER TOGETHER
            </p>
            <h2
              className="font-['DynaPuff:Bold'] text-[36px] font-bold leading-[1.12] sm:text-[46px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Coffee loves company.
            </h2>
            <p className="font-['Plus_Jakarta_Sans:Regular'] text-[16px] leading-[1.55]">
              Bring a friend. We’ll bring the good stuff.
            </p>
          </div>
          <MagneticButton variant="light" onClick={() => onNavigate("contact")}>
            {`Find us & pop in  ↗`}
          </MagneticButton>
        </div>
      </section>

      {/* CONTINUOUS POUR PORTAL TO ROASTERY */}
      <NextPagePourPortal currentPage="menu" onNavigate={onNavigate} />
    </div>
  );
}
