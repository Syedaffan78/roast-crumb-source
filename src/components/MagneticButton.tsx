import React, { useRef } from "react";
import { gsap } from "../lib/gsap";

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

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;

    gsap.to(btn, {
      x: relX * strength,
      y: relY * strength,
      duration: 0.35,
      ease: "power3.out",
    });
    if (textRef.current) {
      gsap.to(textRef.current, {
        x: relX * (strength * 0.45),
        y: relY * (strength * 0.45),
        duration: 0.35,
        ease: "power3.out",
      });
    }
  };

  const handleMouseLeave = () => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: "elastic.out(1, 0.45)",
    });
    if (textRef.current) {
      gsap.to(textRef.current, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: "elastic.out(1, 0.45)",
      });
    }
  };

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
      className={`group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-[40px] px-[28px] py-[16px] font-['Plus_Jakarta_Sans:Bold'] text-[14px] font-bold leading-[1.45] transition-colors duration-300 ${variantClasses} ${className}`}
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
