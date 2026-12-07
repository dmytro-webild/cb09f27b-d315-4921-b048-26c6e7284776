import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export function VinanzaEmblemSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-[1.75rem] shrink-0", className)}
      aria-hidden="true"
    >
      {/* Open Hexagon Outer Frame */}
      <path
        d="M 28 24 L 8 52 L 28 94 L 72 94 L 92 52 L 72 24"
        stroke="#d4af37"
        strokeWidth="4.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Left Bar */}
      <polygon points="30,90 41,90 41,26 30,37" fill="#d4af37" />
      {/* Center Bar */}
      <polygon points="44.5,90 55.5,90 55.5,17.5 50,6 44.5,17.5" fill="#d4af37" />
      {/* Right Bar */}
      <polygon points="59,90 70,90 70,37 59,26" fill="#d4af37" />
    </svg>
  );
}

export function VinanzaLogo({
  showSubtext = false,
  className,
}: {
  showSubtext?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-[0.625rem]", className)}>
      <VinanzaEmblemSvg />
      <div className="flex flex-col justify-center">
        <span className="font-heading text-[1.125rem] font-medium leading-none tracking-[0.18em] text-[#f5efe0]">
          VINANZA
        </span>
        {showSubtext && (
          <span className="mt-[0.2rem] font-serif text-[0.55rem] font-normal leading-none tracking-[0.32em] text-[#d4af37] uppercase">
            EVENT STAFFING
          </span>
        )}
      </div>
    </div>
  );
}

export default VinanzaLogo;
