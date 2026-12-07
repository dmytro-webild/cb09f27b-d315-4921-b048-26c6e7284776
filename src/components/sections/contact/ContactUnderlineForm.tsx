import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "textarea"; placeholder?: string; required?: boolean };

type ContactUnderlineFormProps = {
  title?: string;
  fields?: Field[];
  servicesLabel?: string;
  services?: string[];
  button?: { text: string };
  successText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultFields: Field[] = [
  { name: "name", label: "Full Name", type: "text", placeholder: "Your name or company", required: true },
  { name: "email", label: "Email Address", type: "email", placeholder: "vinanzallc@gmail.com", required: true },
  { name: "phone", label: "Phone Number", type: "tel", placeholder: "(929) 489-6802", required: true },
  { name: "details", label: "Event Details", type: "textarea", placeholder: "Date, location, staff needed (6-hour min)", required: true },
];

const ContactUnderlineForm = ({
  title = "Reserve Event Personnel",
  fields = defaultFields,
  servicesLabel = "Staff Needed",
  services = ["Waiters", "Bartenders", "Captains", "Kitchen Staff", "Event Support"],
  button = { text: "Request Staffing" },
  successText = "Booking request received. We will contact you promptly.",
  sendingText = "Sending request...",
  errorText = "Request failed to send. Please call (929) 489-6802.",
  ariaLabel,
  className,
}: ContactUnderlineFormProps) => {
  const reduce = !!useReducedMotion();
  const live = !reduce;
  const { ease, base, slow } = useKitMotion();
  const [selectedQuantities, setSelectedQuantities] = useState<Record<string, number>>(() => {
    if (services && services.length > 0) {
      return { [services[0]]: 1 };
    }
    return {};
  });
  const [selectionError, setSelectionError] = useState(false);

  const form = useSiteForm();
  const words = title.trim().split(/\s+/);
  const rise = (i: number) => ({ hidden: { opacity: 0, y: 24 }, shown: { opacity: 1, y: 0, transition: { duration: slow * 0.7, ease, delay: 0.1 + i * 0.06 } } });
  const wipe = (i: number) => ({ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)", transition: { duration: slow, ease, delay: 0.15 + i * 0.06 } } });

  const toggleService = (service: string) => {
    setSelectedQuantities((prev) => {
      const next = { ...prev };
      if (service in next) {
        delete next[service];
      } else {
        next[service] = 1;
      }
      if (Object.keys(next).length > 0) {
        setSelectionError(false);
      }
      return next;
    });
  };

  const updateQuantity = (service: string, delta: number) => {
    setSelectedQuantities((prev) => {
      const current = prev[service] ?? 1;
      const baseVal = current > 0 ? current : 1;
      const nextVal = Math.max(1, Math.min(200, baseVal + delta));
      return { ...prev, [service]: nextVal };
    });
  };

  const setQuantityValue = (service: string, rawValue: string) => {
    if (rawValue === "") {
      setSelectedQuantities((prev) => ({ ...prev, [service]: 0 }));
      return;
    }
    const parsed = parseInt(rawValue, 10);
    if (!isNaN(parsed)) {
      const clamped = Math.max(1, Math.min(200, parsed));
      setSelectedQuantities((prev) => ({ ...prev, [service]: clamped }));
    }
  };

  const handleBlurQuantity = (service: string) => {
    setSelectedQuantities((prev) => {
      const val = prev[service];
      const clamped = Math.max(1, Math.min(200, val && val > 0 ? val : 1));
      return { ...prev, [service]: clamped };
    });
  };

  const selectedEntries = Object.entries(selectedQuantities);
  const formattedStaffList = selectedEntries.length > 0
    ? `Staff requested:\n` + selectedEntries.map(([name, qty]) => `- ${name}: ${qty > 0 ? qty : 1}`).join("\n")
    : "";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (selectedEntries.length === 0) {
      setSelectionError(true);
      return;
    }
    setSelectionError(false);
    form.onSubmit(e);
  };

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        <motion.h2
          aria-label={title}
          initial={live ? "hidden" : false}
          whileInView="shown"
          viewport={{ once: true, amount: 0.5 }}
          className="flex max-w-[14em] flex-wrap gap-x-[0.25em] text-[length:var(--text-h1)] leading-[1]"
        >
          {words.map((word, i) => (
            <div key={`${word}-${i}`} aria-hidden="true" className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
              <motion.div variants={{ hidden: { y: "110%" }, shown: { y: "0%", transition: { duration: slow, ease, delay: i * 0.04 } } }} className="whitespace-nowrap">
                {word}
              </motion.div>
            </div>
          ))}
        </motion.h2>

        <div className="grid gap-[clamp(1.5rem,3vw,3rem)] lg:grid-cols-12 lg:gap-[var(--gap)] items-start">
          {/* Direct Contact Info Sidebar */}
          <motion.div
            initial={live ? { opacity: 0, y: 20 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: slow, ease }}
            className="kit-card p-6 flex flex-col gap-6 lg:col-span-4 border border-foreground/15"
          >
            <div>
              <p className="font-mono text-[length:var(--text-label)] uppercase text-accent tracking-[var(--label-tracking)] mb-1">
                Booking Policy
              </p>
              <h3 className="text-[length:var(--text-h3)] text-foreground leading-[1.2]">
                6-hour minimum per staff member.
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground mt-2 leading-relaxed">
                Direct booking line and email for caterers, event planners, and venue coordinators across NYC and Long Island.
              </p>
            </div>

            <div className="flex flex-col gap-4 pt-4 border-t border-foreground/15">
              {/* Email */}
              <a href="mailto:vinanzallc@gmail.com" className="btn-link w-full justify-between">
                <div className="flex flex-col text-left">
                  <span className="font-mono text-[length:var(--text-label)] text-accent uppercase">Email</span>
                  <span className="text-[length:var(--text-body)] text-foreground normal-case">vinanzallc@gmail.com</span>
                </div>
                <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M2.5 9.5l7-7M3.5 2.5h6v6" />
                </svg>
              </a>

              {/* Phone */}
              <a href="tel:929-489-6802" className="btn-link w-full justify-between">
                <div className="flex flex-col text-left">
                  <span className="font-mono text-[length:var(--text-label)] text-accent uppercase">Call</span>
                  <span className="text-[length:var(--text-body)] text-foreground normal-case">(929) 489-6802</span>
                </div>
                <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M2.5 9.5l7-7M3.5 2.5h6v6" />
                </svg>
              </a>

              {/* Instagram */}
              <a href="https://www.instagram.com/vinanzaeventstaffing/" target="_blank" rel="noopener noreferrer" className="btn-link w-full justify-between">
                <div className="flex flex-col text-left">
                  <span className="font-mono text-[length:var(--text-label)] text-accent uppercase">Instagram</span>
                  <span className="text-[length:var(--text-body)] text-foreground normal-case">@vinanzaeventstaffing</span>
                </div>
                <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M2.5 9.5l7-7M3.5 2.5h6v6" />
                </svg>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={live ? "hidden" : false}
            whileInView="shown"
            viewport={{ once: true }}
            className="flex flex-col gap-[clamp(1.5rem,2.4vw,2rem)] lg:col-span-8"
          >
            {form.honeypot}
            {fields.map((field, i) => (
              <motion.label key={field.name} variants={rise(i)} className="group flex flex-col gap-[0.75rem]">
                <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] tracking-[var(--label-tracking)] text-accent">
                  {field.required ? `${field.label} *` : field.label}
                </p>
                {field.type === "textarea" ? (
                  <textarea
                    name={field.name}
                    placeholder={field.placeholder}
                    required={field.required}
                    rows={3}
                    className="w-full resize-none bg-transparent pb-[0.75rem] text-[length:var(--text-body-lg)] leading-[1.3] tracking-[-0.03em] text-foreground outline-none placeholder:text-muted-foreground/60"
                  />
                ) : (
                  <input
                    name={field.name}
                    type={field.type ?? "text"}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full bg-transparent pb-[0.75rem] text-[length:var(--text-body-lg)] leading-[1.3] tracking-[-0.03em] text-foreground outline-none placeholder:text-muted-foreground/60"
                  />
                )}
                <motion.div variants={wipe(i)} aria-hidden="true" className="-mt-[0.75rem] h-px w-full bg-input transition-colors duration-300 group-focus-within:bg-accent" />
              </motion.label>
            ))}

            {services.length > 0 && (
              <motion.fieldset
                initial={live ? { opacity: 0, y: 24 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: slow * 0.5, ease }}
                className="flex flex-col gap-[1rem]"
              >
                <legend className="mb-[0.5rem] font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">{servicesLabel}</legend>
                <div className="flex flex-wrap gap-[0.5rem]">
                  {services.map((service, i) => {
                    const isSelected = service in selectedQuantities;
                    return (
                      <button
                        key={`${service}-${i}`}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleService(service)}
                        className={cn(
                          "min-h-[2.75rem] whitespace-nowrap border px-[0.875rem] font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-colors cursor-pointer select-none",
                          isSelected ? "border-accent text-accent bg-accent/10" : "border-input text-muted-foreground hover:border-foreground hover:text-foreground"
                        )}
                        style={{ transitionDuration: `${base * 0.5}s` }}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>

                {/* Quantity Stepper Rows for Selected Staff Types */}
                <div className="flex flex-col gap-2.5 mt-1">
                  <AnimatePresence initial={false}>
                    {selectedEntries.map(([service, qty]) => (
                      <motion.div
                        key={service}
                        initial={live ? { opacity: 0, height: 0, y: -6 } : false}
                        animate={{ opacity: 1, height: "auto", y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-foreground/15 bg-card/60 p-3 sm:p-4">
                          <div className="flex items-center gap-2.5">
                            <span className="inline-block size-2 bg-accent shrink-0" />
                            <span className="font-mono text-[length:var(--text-body)] text-foreground font-medium uppercase tracking-[var(--label-tracking)]">
                              {service}
                            </span>
                          </div>

                          <div className="flex items-center gap-3 self-end sm:self-auto">
                            <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)]">
                              Quantity:
                            </span>
                            <div className="flex items-center border border-input bg-background/80">
                              <button
                                type="button"
                                aria-label={`Decrease quantity for ${service}`}
                                disabled={qty <= 1}
                                onClick={() => updateQuantity(service, -1)}
                                className="flex min-h-[40px] min-w-[40px] items-center justify-center text-foreground transition-colors hover:bg-accent/20 hover:text-accent disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-foreground border-r border-input font-mono text-lg select-none cursor-pointer disabled:cursor-not-allowed"
                              >
                                −
                              </button>

                              <input
                                type="number"
                                min={1}
                                max={200}
                                value={qty || ""}
                                onChange={(e) => setQuantityValue(service, e.target.value)}
                                onBlur={() => handleBlurQuantity(service)}
                                aria-label={`Quantity for ${service}`}
                                className="h-[40px] w-14 bg-transparent text-center font-mono text-[length:var(--text-body)] text-accent focus:outline-none focus:ring-1 focus:ring-accent [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                              />

                              <button
                                type="button"
                                aria-label={`Increase quantity for ${service}`}
                                disabled={qty >= 200}
                                onClick={() => updateQuantity(service, 1)}
                                className="flex min-h-[40px] min-w-[40px] items-center justify-center text-foreground transition-colors hover:bg-accent/20 hover:text-accent disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-foreground border-l border-input font-mono text-lg select-none cursor-pointer disabled:cursor-not-allowed"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {selectionError && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="font-mono text-[length:var(--text-small)] text-accent border border-accent/40 bg-accent/10 p-3 flex items-center gap-2 mt-1"
                    >
                      <svg className="size-4 shrink-0 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      Please select at least one staff type.
                    </motion.div>
                  )}
                </div>

                <input type="hidden" name="service" value={formattedStaffList} />
                <input type="hidden" name="staff_requested" value={formattedStaffList} />
              </motion.fieldset>
            )}

            {button && (
              <motion.div
                initial={live ? { opacity: 0, y: 24 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: slow * 0.5, ease }}
                className="pt-[0.5rem]"
              >
                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  aria-live="polite"
                  className="btn-primary w-full lg:w-auto lg:min-w-[15rem]"
                >
                  <span className="btn-label">{form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : button.text}</span>
                </button>
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactUnderlineForm;
