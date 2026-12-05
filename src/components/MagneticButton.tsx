import React, { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "light" | "outline";
  className?: string;
  strength?: number;
}

export default function MagneticButton({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  strength = 0.28,
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const btnXTo = useRef<gsap.QuickToFunc | null>(null);
  const btnYTo = useRef<gsap.QuickToFunc | null>(null);
  const textXTo = useRef<gsap.QuickToFunc | null>(null);
  const textYTo = useRef<gsap.QuickToFunc | null>(null);
  const isMagneticEnabled = useRef(false);

  const { contextSafe } = useGSAP(
    () => {
      const btn = btnRef.current;
      const text = textRef.current;
      if (!btn || !text) return;

      const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      isMagneticEnabled.current = !isCoarsePointer && !prefersReducedMotion;
      if (!isMagneticEnabled.current) return;

      btnXTo.current = gsap.quickTo(btn, "x", {
        duration: 0.35,
        ease: "power3.out",
      });
      btnYTo.current = gsap.quickTo(btn, "y", {
        duration: 0.35,
        ease: "power3.out",
      });
      textXTo.current = gsap.quickTo(text, "x", {
        duration: 0.35,
        ease: "power3.out",
      });
      textYTo.current = gsap.quickTo(text, "y", {
        duration: 0.35,
        ease: "power3.out",
      });
    },
    { scope: btnRef }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isMagneticEnabled.current) return;
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;

    btnXTo.current?.(relX * strength);
    btnYTo.current?.(relY * strength);
    textXTo.current?.(relX * (strength * 0.45));
    textYTo.current?.(relY * (strength * 0.45));
  };

  const handleMouseLeave = contextSafe(() => {
    if (!isMagneticEnabled.current) return;
    if (btnRef.current) {
      gsap.to(btnRef.current, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: "elastic.out(1, 0.45)",
        overwrite: "auto",
      });
    }
    if (textRef.current) {
      gsap.to(textRef.current, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: "elastic.out(1, 0.45)",
        overwrite: "auto",
      });
    }
  });

  const variantClasses =
    variant === "primary"
      ? "bg-[#b8292f] text-[#faf4eb] hover:bg-[#9c1f24]"
      : variant === "light"
        ? "bg-[#faf4eb] text-[#b8292f] hover:bg-[#fffdf9]"
        : "bg-[#f4dbd8] text-[#b8292f] hover:bg-[#ebcac6]";

  return (
    <button
      ref={btnRef}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-[40px] px-[28px] py-[16px] font-['Plus_Jakarta_Sans:Bold'] text-[14px] font-bold leading-[1.45] transition-[background-color,color,transform] duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8292f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf4eb] ${variantClasses} ${className}`}
    >
      <span
        ref={textRef}
        className="relative z-10 inline-flex items-center gap-[8px] whitespace-pre transition-transform duration-300 group-hover:scale-[1.02]"
      >
        {children}
      </span>
    </button>
  );
}
