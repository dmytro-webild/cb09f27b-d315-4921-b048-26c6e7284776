import { useState, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type MediaCard = {
  id: string;
  caption: string;
  videoSrc: string;
  posterSrc: string;
};

const mediaCards: MediaCard[] = [
  {
    id: "buffet-service",
    caption: "Buffet Service",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3GCXkgaOrxONyQE8SfG9tbExgNj/uploaded-1796623084513-yvr06kgx.mp4",
    posterSrc: "https://img.b2bpic.net/free-photo/catering-buffet_74190-3793.jpg",
  },
  {
    id: "carving-station",
    caption: "Carving Station",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3GCXkgaOrxONyQE8SfG9tbExgNj/uploaded-1796623109667-802k3jrp.mp4",
    posterSrc: "https://img.b2bpic.net/free-photo/front-view-chef-apron-cutting-raw-fish-chopping-board-flour-bowl-kitchen-table_179666-44286.jpg",
  },
  {
    id: "outdoor-grill",
    caption: "Outdoor Grill Station",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3GCXkgaOrxONyQE8SfG9tbExgNj/uploaded-1796623193278-sj655kh0.mp4",
    posterSrc: "https://img.b2bpic.net/free-photo/meat-barbecue-grill-nature_23-2148199440.jpg",
  },
  {
    id: "banquet-room",
    caption: "Banquet Room Setup",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3GCXkgaOrxONyQE8SfG9tbExgNj/uploaded-1796623211985-gqa600lr.mp4",
    posterSrc: "https://img.b2bpic.net/free-photo/waiter-setting-tables-outdoors_23-2151961897.jpg",
  },
  {
    id: "event-highlights",
    caption: "Event Highlights",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3GCXkgaOrxONyQE8SfG9tbExgNj/uploaded-1796623269166-0ho181ji.mp4",
    posterSrc: "https://img.b2bpic.net/free-photo/happy-waiter-giving-beer-his-customers-while-serving-them-bar_637285-4028.jpg",
  },
  {
    id: "fresh-fruit",
    caption: "Fresh Fruit Display",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3GCXkgaOrxONyQE8SfG9tbExgNj/uploaded-1796623332645-v3ovcvq1.mp4",
    posterSrc: "https://img.b2bpic.net/free-photo/glass-vase-with-grape-stand-dinner-table-with-fruits_1304-3746.jpg",
  },
  {
    id: "chef-attended",
    caption: "Chef-Attended Station",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3GCXkgaOrxONyQE8SfG9tbExgNj/uploaded-1796623345003-riy4vc1f.mp4",
    posterSrc: "https://img.b2bpic.net/free-photo/male-chef-with-gloves-chopping-meat_23-2148763219.jpg",
  },
  {
    id: "kitchen-team",
    caption: "Kitchen Team at Work",
    videoSrc: "https://storage.googleapis.com/webild/users/user_3GCXkgaOrxONyQE8SfG9tbExgNj/uploaded-1796623364831-k0b4z5hr.mp4",
    posterSrc: "https://img.b2bpic.net/free-photo/chef-working-together-professional-kitchen_23-2149727999.jpg",
  },
];

type WatchOurCrewsProps = {
  tag?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

const WatchOurCrews = ({
  tag = "04 / WATCH OUR CREWS",
  title = "Watch Our Crews On Site",
  description = "See our captains, servers, bartenders, and kitchen staff executing events across NYC & Long Island.",
  ariaLabel,
  className,
}: WatchOurCrewsProps) => {
  const reduce = useReducedMotion();
  const { ease, slow } = useKitMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const typing = (tag?.length ?? 0) * 0.02;

  const activeCard = mediaCards[selectedIndex] ?? mediaCards[0];

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const distance = 300;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        {/* Header */}
        <div className="flex flex-col gap-[1.5rem] lg:flex-row lg:items-end lg:justify-between lg:gap-[4rem]">
          <div className="flex flex-col gap-2">
            {tag && (
              <motion.p
                initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
                viewport={{ once: true }}
                transition={{ duration: typing, ease: "linear" }}
                className="font-mono text-[length:var(--text-label)] uppercase leading-[1.5] text-accent"
              >
                {tag}
              </motion.p>
            )}
            <h2 className="text-[length:var(--text-h2)] leading-[1.05] tracking-[-0.045em] text-foreground">
              {title}
            </h2>
          </div>
          {description && (
            <p className="max-w-[22rem] shrink-0 text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        {/* Featured Video Player in Gold Frame */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: slow, ease }}
          className="relative w-full aspect-video lg:aspect-[21/9] overflow-hidden border border-accent kit-card"
        >
          <Media
            key={activeCard.id}
            src={activeCard.videoSrc}
            alt={`Vinanza event crew - ${activeCard.caption}`}
            className="size-full object-cover"
          />

          {/* Overlay Tag / Caption */}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-background via-background/80 to-transparent p-6 lg:p-8 flex items-end justify-between">
            <div>
              <p className="font-mono text-[length:var(--text-label)] text-accent uppercase tracking-[var(--label-tracking)]">
                Featured Clip {String(selectedIndex + 1).padStart(2, "0")} / {String(mediaCards.length).padStart(2, "0")}
              </p>
              <h3 className="text-[length:var(--text-h3)] text-foreground leading-[1.1] mt-1">
                {activeCard.caption}
              </h3>
            </div>
            <div className="hidden lg:flex items-center gap-2 border border-accent/40 px-3 py-1 font-mono text-[length:var(--text-label)] text-accent uppercase">
              <span className="size-2 rounded-full bg-accent animate-pulse" />
              Live Field Media
            </div>
          </div>
        </motion.div>

        {/* Horizontal Carousel Controls & Track */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-t border-foreground/15 pt-4">
            <p className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">
              Select Media Highlights ({mediaCards.length})
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Scroll left"
                className="btn-secondary size-9 p-0 flex items-center justify-center min-h-0"
              >
                <svg viewBox="0 0 16 16" fill="none" className="size-4 stroke-currentColor" strokeWidth="1.5">
                  <path d="M10 13L5 8l5-5" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Scroll right"
                className="btn-secondary size-9 p-0 flex items-center justify-center min-h-0"
              >
                <svg viewBox="0 0 16 16" fill="none" className="size-4 stroke-currentColor" strokeWidth="1.5">
                  <path d="M6 3l5 5-5 5" />
                </svg>
              </button>
            </div>
          </div>

          {/* Carousel Track */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-2 pt-1 snap-x scrollbar-none"
            style={{ scrollbarWidth: "none" }}
          >
            {mediaCards.map((card, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={cn(
                    "group relative flex-none w-[220px] lg:w-[260px] aspect-[4/3] snap-start border text-left transition-all duration-300 overflow-hidden kit-card",
                    isSelected ? "border-accent ring-1 ring-accent" : "border-foreground/15 hover:border-accent/60"
                  )}
                >
                  <Media
                    src={card.videoSrc}
                    alt={card.caption}
                    className="size-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent p-4 flex flex-col justify-between">
                    <span className="font-mono text-[length:var(--text-label)] text-accent uppercase">
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="text-[length:var(--text-body)] text-foreground font-medium leading-tight">
                        {card.caption}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WatchOurCrews;
