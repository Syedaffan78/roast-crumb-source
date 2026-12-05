import { useRef } from "react";
import CoffeePourBridge from "../components/CoffeePourBridge";
import MagneticButton from "../components/MagneticButton";
import NextPagePourPortal from "../components/NextPagePourPortal";
import type { PageRoute } from "../lib/cart";
import { GSAP_MM_CONDITIONS, gsap, ScrollTrigger, useGSAP } from "../lib/gsap";

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const VALUES = [
  {
    num: "01",
    title: "Care in every cup",
    desc: "From the beans we choose to the milk we steam, every little detail matters. No shortcuts. Just really good coffee.",
  },
  {
    num: "02",
    title: "Hands, not shortcuts",
    desc: "We love the slower way. Dough that gets its time. Bakes made fresh. The kind of food that feels like a hug.",
  },
  {
    num: "03",
    title: "A place for everyone",
    desc: "Solo readers. Early birds. Big catch-ups. Little celebrations. However you show up, you belong here.",
  },
];

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(GSAP_MM_CONDITIONS, (context) => {
        const { isDesktop, reduceMotion } = context.conditions!;
        if (reduceMotion) return;

        // 1. Story Hero Entrance
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from(".about-eyebrow", { y: 16, autoAlpha: 0, duration: 0.6 })
          .from(
            ".about-hero-line",
            { yPercent: 115, autoAlpha: 0, duration: 0.9, stagger: 0.12 },
            "-=0.35"
          )
          .from(".about-hero-sub", { y: 18, autoAlpha: 0, duration: 0.65 }, "-=0.5")
          .fromTo(
            ".about-panorama",
            { y: 28, scale: 0.96, autoAlpha: 0 },
            {
              y: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 1.0,
              ease: "expo.out",
            },
            "-=0.45"
          );

        // 2. Our Beginning — Heading Reveal
        gsap.from(".beginning-line", {
          yPercent: 110,
          autoAlpha: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".beginning-section",
            start: "top 78%",
            once: true,
          },
        });

        // Desktop-only scrubbed parallax & reading illumination
        if (isDesktop) {
          gsap.to(".about-panorama-img", {
            yPercent: -10,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: ".about-panorama",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });

          gsap.utils.toArray<HTMLElement>(".story-para").forEach((para) => {
            gsap.fromTo(
              para,
              { opacity: 0.22, y: 16 },
              {
                opacity: 1,
                y: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: para,
                  start: "top 86%",
                  end: "top 54%",
                  scrub: 0.5,
                },
              }
            );
          });

          gsap.fromTo(
            ".space-arch",
            { scale: 0.92 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".space-section",
                start: "top 85%",
                end: "center center",
                scrub: 0.8,
              },
            }
          );

          gsap.to(".space-arch-img", {
            yPercent: -8,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: ".space-section",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        } else {
          gsap.set(".story-para", { opacity: 0, y: 18 });
          ScrollTrigger.batch(".story-para", {
            start: "top 88%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.65,
                stagger: 0.1,
                ease: "power3.out",
                overwrite: true,
              }),
          });
        }

        // 3. Our Values — Heading & ScrollTrigger.batch() Cards
        gsap.from(".values-heading", {
          yPercent: 100,
          autoAlpha: 0,
          duration: 0.85,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".values-section",
            start: "top 80%",
            once: true,
          },
        });

        gsap.set(".value-card", { opacity: 0, y: 40, scale: 0.96 });
        ScrollTrigger.batch(".value-card", {
          start: "top 84%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              stagger: 0.14,
              ease: "power3.out",
              overwrite: true,
            }),
        });

        // 4. The Space — Copy Reveal
        gsap.from(".space-line", {
          yPercent: 110,
          autoAlpha: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".space-copy",
            start: "top 80%",
            once: true,
          },
        });

        // 5. Visit Banner
        gsap.from(".about-visit-inner", {
          y: 30,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-visit-banner",
            start: "top 85%",
            once: true,
          },
        });
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="relative z-10 w-full overflow-x-clip bg-transparent">
      {/* STORY HERO */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[28px] px-6 py-[56px] text-center md:px-[48px] lg:px-[72px]">
        <p className="about-eyebrow font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold tracking-[0.06em] leading-[1.6] text-[#b8292f]">
          {"HELLO, WE’RE ROAST & CRUMB"}
        </p>
        <h1
          className="font-['DynaPuff:Bold'] text-[clamp(40px,5.2vw,72px)] font-bold leading-[1.04] tracking-[-0.025em] text-[#2b1b17]"
          style={{ fontVariationSettings: '"wdth" 100' }}
        >
          <span className="reveal-mask">
            <span className="about-hero-line reveal-line">A small café.</span>
          </span>
          <span className="reveal-mask">
            <span className="about-hero-line reveal-line">
              A big warm welcome.
            </span>
          </span>
        </h1>
        <p className="about-hero-sub max-w-[680px] font-['Plus_Jakarta_Sans:Regular'] text-[17px] leading-[1.6] text-[#755d54] sm:text-[18px]">
          A love letter to good coffee, fresh bakes, and the people who make a
          place.
        </p>
        <p className="about-hero-sub font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.12em] text-[#755d54] tabular-nums">
          EST. 2019 · 24 BAKER LANE · 4:00AM DECK OVEN · 100% DIRECT TRADE
        </p>

        <div className="about-panorama relative mt-2 h-[300px] w-full max-w-[1200px] overflow-hidden rounded-[48px] sm:h-[420px] lg:h-[460px] lg:rounded-[100px]">
          <img
            alt="Inside our sunlit café"
            className="about-panorama-img h-[116%] w-full object-cover"
            decoding="async"
            fetchPriority="high"
            src="/assets/f95cb.webp"
          />
        </div>
      </section>

      {/* SECTION 1 -> SECTION 2 FALLING COFFEE BRIDGE */}
      <CoffeePourBridge
        eyebrow="OUR DAILY RITUAL · SECTION 01 -> 02"
        leftMetric="SMALL THINGS DONE WELL"
        rightMetric="POURED SINCE DAY ONE"
        caption="Every pot shared around a neighbourhood table"
      />

      {/* OUR BEGINNING — EDITORIAL SCROLL ILLUMINATION */}
      <section className="beginning-section mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-12 px-6 py-[64px] md:px-[48px] lg:grid-cols-12 lg:gap-[100px] lg:px-[72px] lg:py-[80px]">
        <div className="flex flex-col gap-[20px] lg:sticky lg:top-[130px] lg:col-span-5">
          <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold leading-[1.6] text-[#b8292f]">
            IT STARTED WITH A SIMPLE IDEA
          </p>
          <h2
            className="font-['DynaPuff:Bold'] text-[36px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[48px]"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            <span className="reveal-mask">
              <span className="beginning-line reveal-line">Make something</span>
            </span>
            <span className="reveal-mask">
              <span className="beginning-line reveal-line">good. Share it</span>
            </span>
            <span className="reveal-mask">
              <span className="beginning-line reveal-line">with people.</span>
            </span>
          </h2>
        </div>

        <div className="flex flex-col gap-[28px] lg:col-span-7">
          <p
            className="story-para font-['DynaPuff:Bold'] text-[23px] font-bold leading-[1.2] text-[#2b1b17]"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Some of the best moments happen around a table.
          </p>
          <p className="story-para font-['Plus_Jakarta_Sans:Regular'] text-[17px] leading-[1.6] text-[#755d54]">
            A catch-up that turns into an afternoon. A quiet coffee before the
            day begins. The first bite of a croissant that leaves crumbs
            everywhere. We wanted to make a place for all of it.
          </p>
          <p className="story-para font-['Plus_Jakarta_Sans:Regular'] text-[17px] leading-[1.6] text-[#755d54]">
            {`That’s Roast & Crumb. A neighbourhood café built on a simple belief: when you care about the little things, people can taste the difference.`}
          </p>
          <p className="story-para font-['Plus_Jakarta_Sans:Bold'] text-[17px] font-bold leading-[1.6] text-[#b8292f]">
            So we take our coffee seriously. Ourselves? Not so much.
          </p>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="values-section w-full bg-[#f4dbd8]/92">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[32px] px-6 py-[64px] md:px-[48px] lg:p-[72px]">
          <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold leading-[1.6] text-[#b8292f]">
            WHAT WE’RE MADE OF
          </p>
          <h2
            className="reveal-mask font-['DynaPuff:Bold'] text-[32px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[42px]"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            <span className="values-heading reveal-line">
              Good things don’t happen by accident.
            </span>
          </h2>

          <div className="values-grid grid grid-cols-1 gap-[24px] md:grid-cols-3">
            {VALUES.map((val) => (
              <div
                key={val.num}
                className="value-card flex flex-col gap-[24px] rounded-[28px] bg-[#faf4eb] px-[28px] py-[32px] transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(43,27,23,0.06)]"
              >
                <p
                  className="font-['DynaPuff:Bold'] text-[34px] font-bold leading-[1.12] text-[#b8292f] tabular-nums"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  {val.num}
                </p>
                <h3
                  className="font-['DynaPuff:Bold'] text-[25px] font-bold leading-[1.12] text-[#2b1b17]"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  {val.title}
                </h3>
                <p className="font-['Plus_Jakarta_Sans:Regular'] text-[15px] leading-[1.6] text-[#755d54]">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE SPACE */}
      <section className="space-section mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 py-[64px] md:px-[48px] lg:grid-cols-12 lg:gap-[80px] lg:px-[72px] lg:py-[80px]">
        <div className="lg:col-span-6">
          <div className="space-arch relative h-[360px] w-full overflow-hidden rounded-[80px] sm:h-[470px] sm:rounded-[120px]">
            <img
              alt="A moment over coffee"
              className="space-arch-img h-[115%] w-full object-cover"
              decoding="async"
              loading="lazy"
              src="/assets/d7161.webp"
            />
          </div>
        </div>

        <div className="space-copy flex flex-col items-start gap-[24px] lg:col-span-6">
          <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold leading-[1.6] text-[#b8292f]">
            MAKE YOURSELF AT HOME
          </p>
          <h2
            className="font-['DynaPuff:Bold'] text-[34px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[45px]"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            <span className="reveal-mask">
              <span className="space-line reveal-line">Stay for a cup.</span>
            </span>
            <span className="reveal-mask">
              <span className="space-line reveal-line">Stay for a chapter.</span>
            </span>
          </h2>
          <p className="font-['Plus_Jakarta_Sans:Regular'] text-[17px] leading-[1.6] text-[#755d54]">
            Sunlight through the windows. Your favourite corner. Something lovely
            in the oven. We’ve made space for you to slow down, settle in, and
            enjoy the everyday.
          </p>
          <p className="font-['Plus_Jakarta_Sans:Regular'] text-[17px] leading-[1.6] text-[#755d54]">
            Bring a book, bring your dog, bring your favourite person. We’ll put
            the kettle on.
          </p>
          <MagneticButton onClick={() => onNavigate("contact")}>
            {`Come on over  ↗`}
          </MagneticButton>
        </div>
      </section>

      {/* VISIT BANNER */}
      <section className="about-visit-banner w-full bg-[#b8292f] text-[#faf4eb]">
        <div className="about-visit-inner mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-8 px-6 py-[64px] md:flex-row md:items-center md:px-[48px] lg:p-[72px]">
          <div className="flex flex-col gap-[18px]">
            <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold leading-[1.6]">
              WE’D LOVE TO MEET YOU
            </p>
            <h2
              className="font-['DynaPuff:Bold'] text-[36px] font-bold leading-[1.12] sm:text-[48px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Your next happy place.
            </h2>
            <p className="font-['Plus_Jakarta_Sans:Regular'] text-[16px] leading-[1.6]">
              The coffee’s on. The welcome’s always warm.
            </p>
          </div>
          <MagneticButton variant="light" onClick={() => onNavigate("contact")}>
            {`Plan your visit  ↗`}
          </MagneticButton>
        </div>
      </section>

      {/* CONTINUOUS POUR PORTAL TO GATHERINGS */}
      <NextPagePourPortal currentPage="about" onNavigate={onNavigate} />
    </div>
  );
}
