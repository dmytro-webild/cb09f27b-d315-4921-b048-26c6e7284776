import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type CapabilityItem = {
  number: string;
  title: string;
  description: string;
};

type CapabilitiesRowsProps = {
  tag?: string;
  title?: string;
  items?: CapabilityItem[];
  ariaLabel?: string;
  className?: string;
};

const defaultItems: CapabilityItem[] = [
  {
    number: "01",
    title: "Waiters / Servers",
    description: "Punctual, polished table service, passed hors d'oeuvres, and formal banquet execution.",
  },
  {
    number: "02",
    title: "Bartenders",
    description: "Skilled mixologists and beverage handlers focused on speed, precision, and guest hospitality.",
  },
  {
    number: "03",
    title: "Captains",
    description: "Experienced on-site event leads managing floor flow, staff timelines, and client communication.",
  },
  {
    number: "04",
    title: "Kitchen Staff",
    description: "Efficient prep cooks, dishwashers, and back-of-house assistants supporting your culinary team.",
  },
  {
    number: "05",
    title: "Event Support Crew",
    description: "Versatile setup, breakdown, heavy lifting, and logistical support personnel to keep operations smooth.",
  },
];

const RowItem = ({ item, index }: { item: CapabilityItem; index: number }) => {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const solid = useTransform(scrollYProgress, [0.3, 0.45, 0.55, 0.7], [0.35, 1, 1, 0.35], { clamp: true });
  const detail = useTransform(scrollYProgress, [0.36, 0.46, 0.54, 0.64], [0.4, 1, 1, 0.4], { clamp: true });

  return (
    <li ref={ref} className="group relative border-b border-foreground/15 py-[clamp(1.25rem,2vw,1.75rem)] transition-colors duration-300">
      {/* Hover-activated gold line */}
      <div className="absolute left-0 top-0 h-px w-0 bg-accent transition-all duration-500 ease-out group-hover:w-full" />

      <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between">
        <div className="flex items-baseline gap-[clamp(0.75rem,1.4vw,1.25rem)]">
          <p className="w-[2ch] shrink-0 font-mono text-[length:var(--text-label)] leading-[1.15] text-accent">
            {item.number || String(index + 1).padStart(2, "0")}
          </p>
          <motion.h3
            style={reduce ? undefined : { opacity: solid }}
            className="min-w-0 text-[length:min(var(--text-h2),8cqi)] leading-[1.05] tracking-[-0.05em] [overflow-wrap:anywhere] transition-colors duration-300 group-hover:text-accent"
          >
            {item.title}
          </motion.h3>
        </div>

        <motion.p
          style={reduce ? undefined : { opacity: detail }}
          className="max-w-[28em] pl-[calc(2ch+clamp(0.75rem,1.4vw,1.25rem))] md:pl-0 text-[length:var(--text-body)] leading-[1.45] text-muted-foreground"
        >
          {item.description}
        </motion.p>
      </div>
    </li>
  );
};

const CapabilitiesRows = ({
  tag = "02 / CAPABILITIES",
  title = "Event Staffing Capabilities",
  items = defaultItems,
  ariaLabel,
  className,
}: CapabilitiesRowsProps) => {
  const reduce = useReducedMotion();
  const typing = (tag?.length ?? 0) * 0.02;

  return (
    <section
      aria-label={ariaLabel ?? tag ?? "Capabilities"}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        {tag && (
          <div className="flex flex-wrap items-center gap-x-[14px] gap-y-1 font-mono text-[length:var(--text-label)] uppercase leading-[1.5] tracking-[var(--label-tracking)] text-accent">
            <motion.p
              initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0% 0 0)" }}
              viewport={{ once: true }}
              transition={{ duration: typing, ease: "linear" }}
              className="whitespace-nowrap"
            >
              {tag}
            </motion.p>
          </div>
        )}

        {title && (
          <h2 className="text-[length:var(--text-h2)] leading-[1.05] tracking-[-0.045em]">
            {title}
          </h2>
        )}

        <div className="flex flex-col gap-[clamp(1.5rem,3vw,2.5rem)]">
          <ul className="border-t border-foreground/15 [container-type:inline-size]">
            {items.map((item, index) => (
              <RowItem key={item.number || index} item={item} index={index} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesRows;
