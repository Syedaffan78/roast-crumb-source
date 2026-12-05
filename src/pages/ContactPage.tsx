import React, { useRef, useState } from "react";
import CoffeePourBridge from "../components/CoffeePourBridge";
import MagneticButton from "../components/MagneticButton";
import NextPagePourPortal from "../components/NextPagePourPortal";
import type { PageRoute } from "../lib/cart";
import { GSAP_MM_CONDITIONS, gsap, ScrollTrigger, useGSAP } from "../lib/gsap";

interface ContactPageProps {
  onNavigate: (page: PageRoute) => void;
}

const INQUIRY_TOPICS = [
  "General enquiry",
  "Group visit",
  "Catering & pastry orders",
  "Private evening hire",
  "Just saying hello",
] as const;

const FAQS = [
  {
    q: "Do I need a reservation?",
    a: "No booking needed. Just pop in and make yourself at home. For a larger group, send us a message first.",
  },
  {
    q: "Do you have plant-based options?",
    a: "Absolutely. Ask us about plant-based milks and the day’s bakery options. Please mention any allergies to our team.",
  },
  {
    q: "Can I bring my dog?",
    a: "Well-behaved four-legged friends are welcome in our outdoor seating area.",
  },
  {
    q: "Can I work from the café?",
    a: "Of course. Settle in with a coffee and your laptop. We just ask you to be mindful of busy periods.",
  },
];

export default function ContactPage({ onNavigate }: ContactPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [directionsShown, setDirectionsShown] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    topic: "General enquiry",
    message: "",
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(GSAP_MM_CONDITIONS, (context) => {
        const { isDesktop, reduceMotion } = context.conditions!;
        if (reduceMotion) return;

        // 1. Contact Hero
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from(".contact-eyebrow", { y: 16, autoAlpha: 0, duration: 0.6 })
          .from(
            ".contact-hero-line",
            { yPercent: 115, autoAlpha: 0, duration: 0.9, stagger: 0.12 },
            "-=0.35"
          )
          .from(
            ".contact-hero-sub",
            { y: 16, autoAlpha: 0, duration: 0.65 },
            "-=0.45"
          );

        // 2. Visit Details — Arch Unmask + Desktop Parallax
        gsap.fromTo(
          ".visit-arch",
          { y: 28, scale: 0.95, autoAlpha: 0 },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.95,
            ease: "expo.out",
            scrollTrigger: {
              trigger: ".visit-details-section",
              start: "top 80%",
              once: true,
            },
          }
        );

        if (isDesktop) {
          gsap.to(".visit-arch-img", {
            yPercent: -8,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: ".visit-details-section",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        gsap.set(".visit-info-item", { opacity: 0, y: 24 });
        ScrollTrigger.batch(".visit-info-item", {
          start: "top 84%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.08,
              ease: "power3.out",
              overwrite: true,
            }),
        });

        // 3. Contact Form Card Elevation
        gsap.set(".contact-intro-item", { opacity: 0, y: 26 });
        ScrollTrigger.batch(".contact-intro-item", {
          start: "top 84%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.75,
              stagger: 0.1,
              ease: "power3.out",
              overwrite: true,
            }),
        });

        gsap.from(".contact-card", {
          y: 40,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-card",
            start: "top 84%",
            once: true,
          },
        });

        // 4. FAQ Hairline Draws
        gsap.utils.toArray<HTMLElement>(".faq-row").forEach((row, i) => {
          const line = row.querySelector(".faq-divider");
          gsap
            .timeline({
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                once: true,
              },
            })
            .from(row, {
              y: 22,
              autoAlpha: 0,
              duration: 0.65,
              delay: i * 0.06,
              ease: "power3.out",
            })
            .fromTo(
              line,
              { scaleX: 0 },
              { scaleX: 1, duration: 0.75, ease: "expo.out" },
              "-=0.4"
            );
        });
      });
    },
    { scope: rootRef }
  );

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div ref={rootRef} className="relative z-10 w-full overflow-x-clip bg-transparent">
      {/* CONTACT HERO */}
      <section className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[32px] px-6 py-[56px] text-center md:px-[48px] lg:px-[72px] lg:py-[64px]">
        <p className="contact-eyebrow font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold tracking-[0.06em] leading-[1.6] text-[#b8292f]">
          COME FOR THE COFFEE. STAY FOR THE COMPANY.
        </p>
        <h1
          className="font-['DynaPuff:Bold'] text-[clamp(40px,5.2vw,74px)] font-bold leading-[1.04] tracking-[-0.025em] text-[#2b1b17]"
          style={{ fontVariationSettings: '"wdth" 100' }}
        >
          <span className="reveal-mask">
            <span className="contact-hero-line reveal-line">
              Hey, neighbour.
            </span>
          </span>
          <span className="reveal-mask">
            <span className="contact-hero-line reveal-line">Come on in.</span>
          </span>
        </h1>
        <p className="contact-hero-sub font-['Plus_Jakarta_Sans:Regular'] text-[17px] leading-[1.6] text-[#755d54] sm:text-[18px]">
          Your usual table is waiting. Here’s where to find us.
        </p>
      </section>

      {/* SECTION 1 -> SECTION 2 WELCOME CUP POUR BRIDGE */}
      <CoffeePourBridge
        eyebrow="WARM WELCOME · SECTION 01 -> 02"
        leftMetric="24 BAKER LANE"
        rightMetric="7:00AM FIRST POUR"
        caption="Your usual cup is pouring right inside"
        variant="cream-to-rose"
      />

      {/* VISIT DETAILS */}
      <section className="visit-details-section w-full bg-[#f4dbd8]/92">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 py-[64px] md:px-[48px] lg:grid-cols-12 lg:gap-[64px] lg:px-[72px]">
          <div className="lg:col-span-6">
            <div className="visit-arch relative h-[360px] w-full overflow-hidden rounded-[80px] sm:h-[480px] lg:h-[530px] lg:rounded-[100px]">
              <img
                alt="The neighbourhood café"
                className="visit-arch-img h-[114%] w-full object-cover"
                decoding="async"
                loading="lazy"
                src="/assets/f95cb.webp"
              />
            </div>
          </div>

          <div className="visit-info flex flex-col items-start gap-[24px] lg:col-span-6">
            <p className="visit-info-item font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold leading-[1.6] text-[#b8292f]">
              A LITTLE CORNER OF GOOD
            </p>
            <h2
              className="visit-info-item font-['DynaPuff:Bold'] text-[34px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[40px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Find your happy place.
            </h2>

            <div className="visit-info-item flex flex-col gap-[8px]">
              <p className="font-['Plus_Jakarta_Sans:Bold'] text-[19px] font-bold leading-[1.6] text-[#2b1b17]">
                {"Roast & Crumb"}
              </p>
              <div className="font-['Plus_Jakarta_Sans:Regular'] text-[16px] leading-[1.6] text-[#755d54] tabular-nums">
                <p>24 Baker Lane</p>
                <p>Portland, OR 97205</p>
                <p className="mt-1 text-[13px] text-[#755d54]/85">
                  45.5202° N, 122.6819° W · (503) 555-0148
                </p>
              </div>
            </div>

            <div className="visit-info-item flex flex-col gap-[8px]">
              <p className="font-['Plus_Jakarta_Sans:Bold'] text-[19px] font-bold leading-[1.6] text-[#2b1b17]">
                The good hours
              </p>
              <div className="font-['Plus_Jakarta_Sans:Regular'] text-[16px] leading-[1.6] text-[#755d54] tabular-nums">
                <p className="whitespace-pre">{"Monday–Friday     7:00am–6:00pm"}</p>
                <p className="whitespace-pre">{"Saturday–Sunday  8:00am–5:00pm"}</p>
              </div>
            </div>

            <div className="visit-info-item flex flex-col items-start gap-3">
              <MagneticButton
                onClick={() => setDirectionsShown((prev) => !prev)}
                className="active:scale-[0.98]"
              >
                {"Get directions  ↗"}
              </MagneticButton>
              {directionsShown && (
                <div className="rounded-[18px] bg-[#faf4eb] px-5 py-3 font-['Plus_Jakarta_Sans:Regular'] text-[13px] text-[#2b1b17] tabular-nums shadow-sm">
                  24 Baker Lane, Portland, OR 97205 — 2 blocks from the Sunday
                  market, bike racks out front.
                </div>
              )}
            </div>

            <p className="visit-info-item font-['Plus_Jakarta_Sans:Regular'] text-[11px] leading-[1.6] text-[#755d54]">
              Illustrative location and hours for this website concept.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-form-section mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-12 px-6 py-[72px] md:px-[48px] lg:grid-cols-12 lg:gap-[80px] lg:px-[72px] lg:py-[88px]">
        <div className="flex flex-col items-start gap-[24px] lg:col-span-5">
          <p className="contact-intro-item font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold leading-[1.6] text-[#b8292f]">
            LET’S HAVE A CHAT
          </p>
          <h2
            className="contact-intro-item font-['DynaPuff:Bold'] text-[36px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[48px]"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            <span className="block">Good things</span>
            <span className="block">start with hello.</span>
          </h2>
          <p className="contact-intro-item font-['Plus_Jakarta_Sans:Regular'] text-[17px] leading-[1.6] text-[#755d54]">
            A question, a celebration, or just a little love note? We’d love to
            hear from you.
          </p>
          <a
            href="mailto:hello@roastandcrumb.example"
            className="contact-intro-item rounded-md font-['Plus_Jakarta_Sans:Bold'] text-[16px] font-bold leading-[1.6] text-[#b8292f] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf4eb]"
          >
            hello@roastandcrumb.example
          </a>
          <p className="contact-intro-item font-['Plus_Jakarta_Sans:Regular'] text-[14px] leading-[1.6] text-[#755d54]">
            For group visits and special requests, drop us a note. We’ll get
            back to you within two working days.
          </p>
        </div>

        <div className="contact-card rounded-[28px] bg-[#fffdf9] p-6 shadow-[0_20px_60px_rgba(43,27,23,0.04)] sm:p-[36px] lg:col-span-7">
          {submitted ? (
            <div className="flex flex-col items-start gap-5 py-8">
              <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold tracking-[0.04em] text-[#b8292f]">
                MESSAGE RECEIVED · {formData.topic.toUpperCase()}
              </p>
              <h3
                className="font-['DynaPuff:Bold'] text-[32px] font-bold leading-[1.15] text-[#2b1b17]"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Thanks for the hello, {formData.firstName || "neighbour"}!
              </h3>
              <p className="font-['Plus_Jakarta_Sans:Regular'] text-[16px] leading-[1.6] text-[#755d54]">
                We’ve popped your note on the counter and will reply within two
                working days.
              </p>
              <MagneticButton
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    firstName: "",
                    lastName: "",
                    email: "",
                    topic: "General enquiry",
                    message: "",
                  });
                }}
                className="active:scale-[0.98]"
              >
                {"Send another note  ↗"}
              </MagneticButton>
            </div>
          ) : (
            <form
              onSubmit={handleFormSubmit}
              className="flex flex-col gap-[24px]"
            >
              <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2">
                <label className="flex flex-col gap-[10px]">
                  <span className="font-['Plus_Jakarta_Sans:Bold'] text-[13px] font-bold leading-[1.6] text-[#2b1b17]">
                    First name
                  </span>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({ ...formData, firstName: e.target.value })
                    }
                    placeholder="Your first name"
                    className="rounded-[14px] border border-[#d9c9ba] bg-[#faf4eb] px-[18px] py-[16px] font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#2b1b17] placeholder-[#755d54] transition-colors focus-visible:border-[#b8292f] focus-visible:ring-2 focus-visible:ring-[#b8292f]/20 focus-visible:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-[10px]">
                  <span className="font-['Plus_Jakarta_Sans:Bold'] text-[13px] font-bold leading-[1.6] text-[#2b1b17]">
                    Last name
                  </span>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({ ...formData, lastName: e.target.value })
                    }
                    placeholder="Your last name"
                    className="rounded-[14px] border border-[#d9c9ba] bg-[#faf4eb] px-[18px] py-[16px] font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#2b1b17] placeholder-[#755d54] transition-colors focus-visible:border-[#b8292f] focus-visible:ring-2 focus-visible:ring-[#b8292f]/20 focus-visible:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-[10px]">
                <span className="font-['Plus_Jakarta_Sans:Bold'] text-[13px] font-bold leading-[1.6] text-[#2b1b17]">
                  Email address
                </span>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="you@example.com"
                  className="rounded-[14px] border border-[#d9c9ba] bg-[#faf4eb] px-[18px] py-[16px] font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#2b1b17] placeholder-[#755d54] transition-colors focus-visible:border-[#b8292f] focus-visible:ring-2 focus-visible:ring-[#b8292f]/20 focus-visible:outline-none"
                />
              </label>

              <fieldset className="flex flex-col gap-[10px]">
                <legend className="mb-[10px] font-['Plus_Jakarta_Sans:Bold'] text-[13px] font-bold leading-[1.6] text-[#2b1b17]">
                  What’s on your mind?
                </legend>
                <div
                  role="radiogroup"
                  aria-label="Inquiry topic"
                  className="flex flex-wrap gap-2.5"
                >
                  {INQUIRY_TOPICS.map((topic) => {
                    const isSelected = formData.topic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setFormData({ ...formData, topic })}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 font-['Plus_Jakarta_Sans:Bold'] text-[13px] font-bold transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffdf9] ${
                          isSelected
                            ? "border-[#b8292f] bg-[#b8292f] text-[#faf4eb] shadow-[0_6px_18px_rgba(184,41,47,0.22)]"
                            : "border-[#d9c9ba] bg-[#faf4eb] text-[#2b1b17] hover:border-[#b8292f]/50 hover:bg-[#f4dbd8]/60"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`flex size-4 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                            isSelected
                              ? "scale-100 bg-[#faf4eb]/20 opacity-100"
                              : "scale-50 w-0 opacity-0 overflow-hidden"
                          }`}
                        >
                          <svg
                            width="10"
                            height="10"
                            viewBox="0 0 12 12"
                            fill="none"
                          >
                            <path
                              d="M2.5 6.2L4.9 8.6L9.5 3.6"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span>{topic}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <label className="flex flex-col gap-[10px]">
                <span className="font-['Plus_Jakarta_Sans:Bold'] text-[13px] font-bold leading-[1.6] text-[#2b1b17]">
                  Your message
                </span>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell us a little more…"
                  className="min-h-[150px] resize-y rounded-[14px] border border-[#d9c9ba] bg-[#faf4eb] px-[18px] py-[16px] font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#2b1b17] placeholder-[#755d54] transition-colors focus-visible:border-[#b8292f] focus-visible:ring-2 focus-visible:ring-[#b8292f]/20 focus-visible:outline-none"
                />
              </label>

              <p className="font-['Plus_Jakarta_Sans:Regular'] text-[11px] leading-[1.6] text-[#755d54]">
                By sending, you agree to our privacy policy. Your details stay
                with us.
              </p>

              <div>
                <MagneticButton type="submit" className="active:scale-[0.98]">
                  {"Send a little hello  ↗"}
                </MagneticButton>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full bg-[#f4dbd8]/92">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-12 px-6 py-[64px] md:px-[48px] lg:grid-cols-12 lg:gap-[100px] lg:p-[72px]">
          <div className="flex flex-col gap-[16px] lg:col-span-5">
            <p className="font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold leading-[1.6] text-[#b8292f]">
              BEFORE YOU POP BY
            </p>
            <h2
              className="font-['DynaPuff:Bold'] text-[34px] font-bold leading-[1.12] text-[#2b1b17] sm:text-[42px]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              <span className="block">A few little</span>
              <span className="block">things to know.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-[8px] lg:col-span-7">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="faq-row relative py-[18px]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4dbd8]"
                  >
                    <span className="font-['Plus_Jakarta_Sans:Bold'] text-[18px] font-bold leading-[1.6] text-[#2b1b17]">
                      {faq.q}
                    </span>
                    <span
                      className={`shrink-0 font-['Plus_Jakarta_Sans:Bold'] text-[18px] text-[#b8292f] transition-transform duration-300 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] pt-[10px] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="font-['Plus_Jakarta_Sans:Regular'] text-[14px] leading-[1.6] text-[#755d54]">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                  <div className="faq-divider absolute bottom-0 left-0 h-[1px] w-full origin-left bg-[#d9c9ba]" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTINUOUS POUR PORTAL LOOPING BACK TO HOME */}
      <NextPagePourPortal currentPage="contact" onNavigate={onNavigate} />
    </div>
  );
}
