import { useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";

type NavItem = { name: string; href: string };

type NavbarMenuPillProps = {
  brand?: string;
  logoSrc?: string;
  mark?: string;
  navItems?: NavItem[];
  contact?: { text: string; href: string };
  menuText?: string;
  closeText?: string;
};

const defaultNavItems: NavItem[] = [
  { name: "About Us", href: "#about" },
  { name: "Capabilities", href: "#capabilities" },
  { name: "Standards", href: "#process" },
  { name: "Our Staff", href: "#crews" },
  { name: "Contact", href: "#contact" },
];

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

const NavbarMenuPill = ({
  brand = "VINANZA",
  logoSrc,
  mark,
  navItems = defaultNavItems,
  contact = { text: "Request Staffing", href: "#contact" },
  menuText = "Menu",
  closeText = "Close",
}: NavbarMenuPillProps) => {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const hidden = useRef(false);
  const y = useMotionValue("0%");
  const { scrollY } = useScroll();
  useMenuDialog(open, panelRef, () => setOpen(false));

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    const hide = v > 120 && v > prev;
    if (hide === hidden.current) return;
    hidden.current = hide;
    animate(y, hide ? "-110%" : "0%", { duration: reduce ? 0 : 0.6, ease: EXPO_OUT });
  });

  return (
    <>
      <motion.nav
        aria-label="Main"
        style={{ y: open ? "0%" : y }}
        className={`fixed inset-x-0 top-0 flex items-center justify-between py-[1.25rem] pl-[1.25rem] pr-[1.25rem] text-foreground lg:pl-[2rem] lg:pr-[2rem] ${open ? "z-[56]" : "z-50"}`}
      >
        <a href="#" className="flex min-w-0 items-center gap-[0.5rem] group">
          {logoSrc ? (
            <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="size-[1.25rem] object-contain" />
          ) : (
            <svg aria-hidden="true" viewBox="0 0 18 18" className="size-[1.25rem] shrink-0 fill-accent">
              <path d="M9 0L11.025 6.975L18 9L11.025 11.025L9 18L6.975 11.025L0 9L6.975 6.975L9 0Z" />
            </svg>
          )}
          <div className="flex items-baseline gap-1">
            <p className="truncate text-[length:var(--text-body-lg)] leading-[1.2] tracking-[-0.025em] font-medium">{brand}</p>
            {mark && <p className="text-[length:var(--text-label)] leading-none text-accent font-mono">{mark}</p>}
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-[2rem] font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-foreground/80 hover:text-accent transition-colors duration-300"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Desktop Gold CTA Button */}
        {contact && (
          <div className="hidden lg:flex items-center">
            <a href={contact.href} className="btn-primary min-h-[2.375rem] px-5">
              <span className="btn-label">{contact.text}</span>
            </a>
          </div>
        )}

        {/* Mobile Menu Button Pill */}
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? closeText : menuText}
          onClick={() => setOpen((value) => !value)}
          className="lg:hidden flex h-[2.75rem] shrink-0 items-center justify-center gap-[0.5625rem] rounded-full border border-foreground/30 px-[1.0625rem] transition-colors duration-300 hover:bg-foreground hover:text-background"
        >
          <div aria-hidden="true" className="grid font-mono text-[length:var(--text-label)] uppercase leading-none">
            <p className={`col-start-1 row-start-1 transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`}>{menuText}</p>
            <p className={`col-start-1 row-start-1 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}>{closeText}</p>
          </div>
          <div aria-hidden="true" className="relative h-[0.5rem] w-[1.125rem]">
            <div className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${open ? "top-1/2 rotate-45" : "top-0"}`} />
            <div className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
          </div>
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="sheet"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.8, ease: EXPO_OUT }}
            className="fixed inset-0 z-[55] flex flex-col bg-background px-[var(--gutter)] pb-[clamp(1.5rem,4svh,2.5rem)] pt-[clamp(6.5rem,16svh,9rem)] text-foreground"
          >
            <ul className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(0.25rem,1svh,0.75rem)] overflow-y-auto">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`} className="border-b border-border pb-[clamp(0.25rem,1svh,0.75rem)]">
                  <a href={item.href} onClick={() => setOpen(false)} className="group flex items-start gap-[clamp(0.75rem,2vw,1.5rem)]">
                    <p className="pt-[0.6em] font-mono text-[length:var(--text-label)] text-accent">{String(i + 1).padStart(2, "0")}</p>
                    <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
                      <motion.p
                        initial={reduce ? false : { y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 1, ease: EXPO_OUT, delay: 0.2 + i * 0.06 }}
                        className="text-[length:var(--text-h2)] leading-none tracking-[-0.045em] [overflow-wrap:anywhere] transition-colors duration-300 group-hover:text-accent"
                      >
                        {item.name}
                      </motion.p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
            {contact && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EXPO_OUT, delay: 0.4 }}
                className="mx-auto mt-auto flex w-[var(--container)] justify-between items-center gap-[1rem] pt-[2rem]"
              >
                <a href={contact.href} onClick={() => setOpen(false)} className="btn-primary w-full justify-center">
                  <span className="btn-label">{contact.text}</span>
                </a>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavbarMenuPill;
