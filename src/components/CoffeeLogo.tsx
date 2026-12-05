interface CoffeeLogoProps {
  onClick?: () => void;
}

export default function CoffeeLogo({ onClick }: CoffeeLogoProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Roast & Crumb Home"
      className="group relative h-[86px] w-[192px] shrink-0 cursor-pointer overflow-visible text-left focus:outline-none"
      data-name="Overlapping coffee wordmark"
    >
      <div
        className="absolute left-[95.76px] top-[71.68px] flex h-[26.88px] w-[191.52px] -translate-x-1/2 -translate-y-1/2 flex-col justify-center text-center font-['DynaPuff:Bold'] text-[17.92px] font-bold leading-[0] tracking-[-0.336px] text-[#2b1b17] transition-transform duration-300 group-hover:scale-[1.03]"
        style={{ fontVariationSettings: '"wdth" 100' }}
      >
        <p className="leading-[24.64px]">{`Roast & Crumb`}</p>
      </div>
      <div
        className="absolute left-[68.88px] top-[14.56px] size-[53.76px] transition-transform duration-300 group-hover:-translate-y-[2px]"
        data-name="Coffee Cup Animated"
      >
        <div className="absolute left-[3.36px] top-[6.72px] size-[47.04px]">
          <img alt="" className="block size-full" src="/assets/64074.svg" />
        </div>
        <div className="absolute left-[10.08px] top-[19.04px] h-[30.24px] w-[35.84px]">
          <img alt="" className="block size-full" src="/assets/8aa4e.svg" />
        </div>
        <div className="animate-crema-sheen absolute left-[20.72px] top-[26.88px] h-[2.24px] w-[11.2px]">
          <img alt="" className="block size-full" src="/assets/beaa6.svg" />
        </div>
        <div className="animate-vapour-left absolute left-[18.48px] top-[7.84px] h-[13.44px] w-[5.6px]">
          <img alt="" className="block size-full" src="/assets/21f05.svg" />
        </div>
        <div className="animate-vapour-center absolute left-[23.52px] top-[4.48px] h-[15.68px] w-[6.72px]">
          <img alt="" className="block size-full" src="/assets/d02cf.svg" />
        </div>
        <div className="animate-vapour-right absolute left-[29.12px] top-[8.4px] h-[12.32px] w-[5.6px]">
          <img alt="" className="block size-full" src="/assets/15bdf.svg" />
        </div>
      </div>
    </button>
  );
}
