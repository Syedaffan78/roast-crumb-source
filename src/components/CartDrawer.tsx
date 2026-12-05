import { useCallback, useEffect, useRef, useState } from "react";
import { useCart } from "../lib/cart";
import { gsap, GSAP_MM_CONDITIONS, useGSAP } from "../lib/gsap";
import MagneticButton from "./MagneticButton";

export default function CartDrawer() {
  const { items, isOpen, subtotal, closeCart, updateQty, clearCart } = useCart();
  const [pickupSlot, setPickupSlot] = useState("Ready in 15 mins");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  const handleClose = useCallback(() => {
    setOrderPlaced(false);
    closeCart();
  }, [closeCart]);

  useGSAP(
    () => {
      if (!isOpen || !backdropRef.current || !panelRef.current) return;

      const mm = gsap.matchMedia();
      mm.add(GSAP_MM_CONDITIONS, (context) => {
        const { reduceMotion } = context.conditions ?? {};
        if (reduceMotion) {
          gsap.set(backdropRef.current, { opacity: 1 });
          gsap.set(panelRef.current, { xPercent: 0 });
          return;
        }

        gsap.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.28, ease: "power2.out" }
        );
        gsap.fromTo(
          panelRef.current,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.42, ease: "power3.out" }
        );
      });
    },
    { scope: rootRef, dependencies: [isOpen], revertOnUpdate: true }
  );

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  const handleCheckout = () => {
    setOrderPlaced(true);
    window.setTimeout(() => {
      clearCart();
    }, 300);
  };

  return (
    <div ref={rootRef} className="fixed inset-0 z-[110] flex justify-end">
      {/* Backdrop */}
      <div
        ref={backdropRef}
        onClick={handleClose}
        className="fixed inset-0 bg-[#2b1b17]/45 backdrop-blur-[2px]"
      />

      {/* Drawer Panel */}
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Pickup & Roastery Bag"
        className="relative z-10 flex h-full w-full max-w-[430px] flex-col justify-between bg-[#faf4eb] p-6 shadow-[-20px_0_60px_rgba(43,27,23,0.18)] sm:p-8"
      >
        <div className="flex items-center justify-between border-b border-[#d9c9ba] pb-5">
          <div>
            <p className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.08em] text-[#b8292f] tabular-nums">
              24 BAKER LANE · COUNTER PICKUP
            </p>
            <h2
              className="font-['DynaPuff:Bold'] text-[26px] font-bold text-[#2b1b17]"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Your Tasting Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-[#f4dbd8] font-['Plus_Jakarta_Sans:Bold'] text-[16px] font-bold text-[#b8292f] transition-colors hover:bg-[#ebcac6]"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6">
          {orderPlaced ? (
            <div className="flex h-full flex-col items-start justify-center gap-4 rounded-[24px] bg-[#f4dbd8]/65 p-6">
              <span className="rounded-full bg-[#b8292f] px-3 py-1 font-['Plus_Jakarta_Sans:Bold'] text-[10px] font-bold tracking-[0.08em] text-[#faf4eb]">
                TICKET ON THE BAR
              </span>
              <h3
                className="font-['DynaPuff:Bold'] text-[28px] font-bold leading-[1.12] text-[#2b1b17]"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                {"We’ve started warming the cups!"}
              </h3>
              <p className="font-['Plus_Jakarta_Sans:Regular'] text-[14px] leading-[1.6] text-[#755d54]">
                Pickup window: <strong>{pickupSlot}</strong> at 24 Baker Lane.
                Just give your name at the espresso bar.
              </p>
              <MagneticButton onClick={handleClose}>
                {`Back to café  ↗`}
              </MagneticButton>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 px-4 text-center">
              <img
                src="/assets/empty-bag-art.webp"
                alt="Kraft pastry bag and espresso cup waiting to be filled"
                width={180}
                className="w-[180px] rounded-2xl object-cover shadow-[0_12px_32px_rgba(43,27,23,0.08)]"
              />
              <p
                className="font-['DynaPuff:Bold'] text-[22px] font-bold text-[#2b1b17]"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Your bag is waiting
              </p>
              <p className="max-w-[260px] font-['Plus_Jakarta_Sans:Regular'] text-[14px] leading-[1.55] text-[#755d54]">
                Add freshly roasted whole-bean bags, morning croissants, or
                espresso drinks from any page.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-[20px] border border-[#d9c9ba]/80 bg-[#fffdf9] p-4"
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-14 shrink-0 rounded-[14px] object-cover"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-['Plus_Jakarta_Sans:Bold'] text-[15px] font-bold text-[#2b1b17]">
                      {item.name}
                    </p>
                    <p className="truncate font-['Plus_Jakarta_Sans:Regular'] text-[12px] text-[#755d54]">
                      {item.subtitle}
                    </p>
                    <p className="mt-1 font-['Plus_Jakarta_Sans:Bold'] text-[14px] font-bold text-[#b8292f] tabular-nums">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-[#faf4eb] px-2.5 py-1">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="size-6 cursor-pointer rounded-full font-['Plus_Jakarta_Sans:Bold'] text-[14px] text-[#2b1b17] hover:bg-[#f4dbd8]"
                    >
                      −
                    </button>
                    <span className="min-w-[18px] text-center font-['Plus_Jakarta_Sans:Bold'] text-[13px] font-bold text-[#2b1b17] tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="size-6 cursor-pointer rounded-full font-['Plus_Jakarta_Sans:Bold'] text-[14px] text-[#2b1b17] hover:bg-[#f4dbd8]"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && !orderPlaced && (
          <div className="flex flex-col gap-4 border-t border-[#d9c9ba] pt-5">
            <div className="flex flex-col gap-2">
              <span className="font-['Plus_Jakarta_Sans:Bold'] text-[11px] font-bold tracking-[0.06em] text-[#755d54]">
                PICKUP WINDOW
              </span>
              <div className="grid grid-cols-2 gap-2">
                {["Ready in 15 mins", "Tomorrow 8:00am"].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setPickupSlot(slot)}
                    className={`cursor-pointer rounded-[12px] px-3 py-2 font-['Plus_Jakarta_Sans:Bold'] text-[12px] font-bold transition-colors tabular-nums ${
                      pickupSlot === slot
                        ? "bg-[#2b1b17] text-[#faf4eb]"
                        : "bg-[#f4dbd8]/60 text-[#2b1b17] hover:bg-[#f4dbd8]"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-baseline justify-between">
              <span className="font-['Plus_Jakarta_Sans:Regular'] text-[14px] text-[#755d54]">
                Estimated total
              </span>
              <span
                className="font-['DynaPuff:Bold'] text-[24px] font-bold text-[#2b1b17] tabular-nums"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <MagneticButton onClick={handleCheckout} className="w-full">
              {`Send ticket to bar  ↗`}
            </MagneticButton>
          </div>
        )}
      </aside>
    </div>
  );
}
