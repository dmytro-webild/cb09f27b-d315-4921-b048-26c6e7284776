import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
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
  const [active, setActive] = useState(0);
  const form = useSiteForm();
  const words = title.trim().split(/\s+/);
  const rise = (i: number) => ({ hidden: { opacity: 0, y: 24 }, shown: { opacity: 1, y: 0, transition: { duration: slow * 0.7, ease, delay: 0.1 + i * 0.06 } } });
  const wipe = (i: number) => ({ hidden: { clipPath: "inset(0 100% 0 0)" }, shown: { clipPath: "inset(0 0% 0 0)", transition: { duration: slow, ease, delay: 0.15 + i * 0.06 } } });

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
            onSubmit={form.onSubmit}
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
                  {services.map((service, i) => (
                    <button
                      key={`${service}-${i}`}
                      type="button"
                      aria-pressed={active === i}
                      onClick={() => setActive(i)}
                      className={cn(
                        "min-h-[2.75rem] whitespace-nowrap border px-[0.875rem] font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-colors",
                        active === i ? "border-accent text-accent bg-accent/10" : "border-input text-muted-foreground hover:border-foreground hover:text-foreground"
                      )}
                      style={{ transitionDuration: `${base * 0.5}s` }}
                    >
                      {service}
                    </button>
                  ))}
                </div>
                <input type="hidden" name="service" value={services[active] ?? ""} />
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
