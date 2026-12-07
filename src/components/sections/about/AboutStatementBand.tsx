import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Card = { title: string; description: string };
type Word = { title: string };

type AboutStatementBandProps = {
  tag?: string;
  title?: string;
  description?: string;
  button?: { text: string; href: string };
  imageSrc?: string;
  imageAlt?: string;
  cards?: Card[];
  visionTag?: string;
  items?: Word[];
  line?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultCards: Card[] = [
  {
    title: "Captains Who Lead Crews",
    description: "Every assignment is managed on-site by an experienced captain who supervises setup, timing, and floor execution.",
  },
  {
    title: "Specialized Catering Expertise",
    description: "Our personnel are specifically trained for off-premise caterers, high-end private banquets, and estate events.",
  },
  {
    title: "6-Hour Shift Minimum",
    description: "Guaranteed 6-hour shift minimum per staff member to ensure dedicated setup, service, and complete breakdown.",
  },
];

const defaultItems: Word[] = [
  { title: "TRAINED & VETTED STAFF" },
  { title: "FULLY INSURED" },
  { title: "RELIABLE ON-TIME CREWS" },
  { title: "NYC & LONG ISLAND COVERAGE" },
];

const MonoLabel = ({ tag }: { tag?: string }) => {
  const reduce = useReducedMotion();
  const typing = (tag?.length ?? 0) * 0.02;
  if (!tag) return null;
  return (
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
  );
};

const AboutStatementBand = ({
  tag = "01 / ABOUT US",
  title = "Premier Event Staffing for NYC & Long Island",
  description = "We provide captains, servers, bartenders, and kitchen teams for caterers and event planners, ensuring flawless event execution across New York City and Long Island.",
  button = { text: "Our Standards", href: "#process" },
  imageSrc = "https://storage.googleapis.com/webild/users/user_3GCXkgaOrxONyQE8SfG9tbExgNj/uploaded-1796623060814-v8bi63xj.jpg",
  imageAlt = "Variety of snacks served with drinks",
  cards = defaultCards,
  visionTag = "02 / EXCELLENCE",
  items = defaultItems,
  line = "",
  ariaLabel,
  className,
}: AboutStatementBandProps) => {
  const bandRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-33.333%"]);
  const words = title.split(" ");

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        <MonoLabel tag={tag} />
        <motion.h2
          aria-label={title}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.04, delayChildren: 0.15 }}
          className="mt-7 max-w-[17em] text-[length:var(--text-h2)] leading-[1.05] lg:mt-10"
        >
          {words.map((word, index) => (
            <div key={index} aria-hidden="true" className={cn("-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top", index < words.length - 1 && "mr-[0.25em]")}>
              <motion.div
                variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
                transition={{ duration: slow, ease }}
                className="inline-block"
              >
                {word}
              </motion.div>
            </div>
          ))}
        </motion.h2>

        <div className="mt-[clamp(1.5rem,3vw,3rem)] grid gap-[clamp(1.5rem,3vw,3rem)] lg:grid-cols-12 lg:gap-[var(--gap)] items-start">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: slow, ease, delay: 0.2 }}
            className="flex flex-col items-start gap-6 lg:col-span-6"
          >
            {description && <p className="max-w-[30em] text-[length:var(--text-body-lg)] leading-[1.4] text-foreground">{description}</p>}
            {button && (
              <a href={button.href} className="btn-link w-[15rem] max-w-full justify-between">
                <p className="whitespace-nowrap">{button.text}</p>
                <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M2.5 9.5l7-7M3.5 2.5h6v6" />
                </svg>
              </a>
            )}
          </motion.div>
          {imageSrc && (
            <div className="lg:col-span-6 relative aspect-[4/3] w-full overflow-hidden kit-card border border-foreground/15">
              <Media src={imageSrc} alt={imageAlt} className="size-full object-cover" />
            </div>
          )}
        </div>

        {cards.length > 0 && (
          <div className="mt-[clamp(1.5rem,3vw,3rem)] grid grid-cols-1 md:grid-cols-3 gap-[1rem] border-t border-foreground/15 pt-[clamp(1.5rem,3vw,2.5rem)]">
            {cards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: slow, ease, delay: idx * 0.08 }}
                className="kit-card flex flex-col justify-between gap-4 p-6"
              >
                <p className="font-mono text-[length:var(--text-label)] uppercase text-accent">0{idx + 1}</p>
                <div className="flex flex-col gap-2">
                  <h3 className="text-[length:var(--text-h3)] leading-[1.1]">{card.title}</h3>
                  <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">{card.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div ref={bandRef} className="flex flex-col gap-7 pt-[var(--section-space)] lg:gap-9">
        <div className="mx-auto w-[var(--container)]">
          <MonoLabel tag={visionTag} />
        </div>
        {items.length > 0 && (
          <div
            aria-label={items.map((item) => item.title).join(", ")}
            role="img"
            className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,color-mix(in_srgb,black_15%,transparent)_8%,black_38%,black_62%,color-mix(in_srgb,black_15%,transparent)_92%,transparent)]"
          >
            <motion.div style={reduce ? undefined : { x }} className="flex w-max items-center">
              {[0, 1, 2, 3].map((copy) =>
                items.map((item, index) => (
                  <div key={`${copy}-${index}`} aria-hidden="true" className="flex shrink-0 items-center">
                    <p className="whitespace-nowrap px-[clamp(1rem,2.5vw,2.25rem)] text-[length:var(--text-h1)] leading-[1.05] tracking-[var(--heading-tracking)]">
                      {item.title}
                    </p>
                    <svg viewBox="0 0 16 16" className="size-[clamp(0.75rem,1.2vw,1.125rem)] shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.4">
                      <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
                    </svg>
                  </div>
                )),
              )}
            </motion.div>
          </div>
        )}
        {line && (
          <div className="mx-auto w-[var(--container)]">
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">{line}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutStatementBand;
