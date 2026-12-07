import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export function VinanzaEmblemSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 93.64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-[1.75rem] shrink-0", className)}
      aria-hidden="true"
    >
      {/* CENTER BAR */}
      <polygon points="50,0 57.25,9.33 57.25,93.64 42.75,93.64 42.75,9.33" fill="#d4af37" />
      {/* LEFT BAR */}
      <polygon points="39.44,13.37 39.44,93.64 26.46,93.64 26.46,29.84" fill="#d4af37" />
      {/* RIGHT BAR */}
      <polygon points="60.31,13.44 73.54,30.13 73.54,93.64 60.31,93.64" fill="#d4af37" />
      {/* LEFT OUTLINE */}
      <polygon points="23.41,33.52 0,63.74 22.65,93.64 50,93.64 50,89.82 24.04,89.82 4.29,63.80 23.41,39.12" fill="#d4af37" />
      {/* RIGHT OUTLINE */}
      <polygon points="76.59,33.52 100,63.74 77.35,93.64 50,93.64 50,89.82 75.96,89.82 95.71,63.80 76.59,39.12" fill="#d4af37" />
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
