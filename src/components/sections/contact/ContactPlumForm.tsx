import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { X } from "lucide-react";
import EraTitle from "@/components/kit/EraTitle";
import EraArchWindow from "@/components/kit/EraArchWindow";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Detail = { label: string; value: string; href?: string };

type FormLabels = { name?: string; email?: string; enquiry?: string; message?: string; sending?: string; sent?: string; thanks?: string; error?: string };

type ContactPlumFormProps = {
  title?: string;
  script?: string;
  options?: string[];
  labels?: FormLabels;
  submitText?: string;
  imageSrc?: string;
  imageAlt?: string;
  details?: Detail[];
  selectedDestination?: string;
  onClearDestination?: () => void;
  ariaLabel?: string;
  className?: string;
};

const ContactPlumForm = ({
  title = "Inquire About Our Signature Journeys",
  script = "hello",
  options = ["A Curated Travel Experience", "A Bespoke Event", "Other Inquiries"],
  labels,
  submitText = "Submit Inquiry",
  imageSrc,
  imageAlt = "",
  details = [],
  selectedDestination,
  onClearDestination,
  ariaLabel,
  className,
}: ContactPlumFormProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const formRef = useRef<HTMLFormElement>(null);
  const form = useSiteForm(() => {
    formRef.current?.reset();
    onClearDestination?.();
  });
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "200%");

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative bg-secondary py-[var(--section-space)] text-secondary-foreground", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(3rem,6vw,6rem)] lg:grid-cols-2 lg:items-stretch">
        <div className="flex flex-col gap-[clamp(2.5rem,5vw,4rem)]">
          <EraTitle text={title} script={script} align="left" className="max-w-[3.95em]" />
          <motion.form ref={formRef} {...fade(0.2)} onSubmit={form.onSubmit} className="flex flex-col gap-8">
            {form.honeypot}
            {selectedDestination && (
              <div className="flex items-center justify-between gap-3 border border-secondary-foreground/25 bg-background/45 px-4 py-3">
                <input type="hidden" name="destination" value={selectedDestination} />
                <div className="min-w-0">
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/70">
                    Preferred Destination
                  </p>
                  <p className="mt-0.5 truncate text-[length:var(--text-small)] font-medium text-secondary-foreground">
                    {selectedDestination}
                  </p>
                </div>
                {onClearDestination && (
                  <button
                    type="button"
                    onClick={onClearDestination}
                    aria-label="Clear Selection"
                    className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-secondary-foreground/30 text-secondary-foreground transition-colors duration-200 hover:border-secondary-foreground"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
            <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
              <label className="flex flex-col gap-2">
                <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">{labels?.name ?? "Name"}</p>
                <input name="name" required autoComplete="name" className="border-0 border-b border-secondary-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-secondary-foreground" />
              </label>
              <label className="flex flex-col gap-2">
                <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">{labels?.email ?? "Email"}</p>
                <input name="email" type="email" required autoComplete="email" className="border-0 border-b border-secondary-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-secondary-foreground" />
              </label>
            </div>
            {options.length > 0 && (
              <label className="flex flex-col gap-2">
                <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">{labels?.enquiry ?? "Enquiry"}</p>
                <select name="topic" defaultValue={options[0]} className="border-0 border-b border-secondary-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-secondary-foreground">
                  {options.map((option) => (
                    <option key={option} value={option} className="bg-secondary text-secondary-foreground">
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label className="flex flex-col gap-2">
              <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">{labels?.message ?? "Message"}</p>
              <textarea name="message" rows={3} className="resize-none border-0 border-b border-secondary-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-secondary-foreground" />
            </label>
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-6">
                <button type="submit" disabled={form.sent || form.sending} className="btn-secondary disabled:cursor-default">
                  {form.sending ? (labels?.sending ?? "Sending") : form.sent ? (labels?.sent ?? "Sent") : form.failed ? (labels?.error ?? "Not sent, please try again") : submitText}
                </button>
                <p aria-live="polite" className="text-[length:var(--text-small)] text-secondary-foreground/75">
                  {form.sent ? (labels?.thanks ?? "Thank you, we will reply within a day.") : ""}
                </p>
              </div>
              <p className="text-[0.8125rem] leading-[1.55] text-secondary-foreground/70">
                Submitting an inquiry initiates a prospective trade conversation with Central Video Development LLC and does not create a booking or contract. Please note that availability is subject to confirmation. Review our{" "}
                <Link to="/privacy-policy" className="underline underline-offset-4 transition-opacity duration-200 hover:opacity-70">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </motion.form>
        </div>

        <div className="flex flex-col gap-8">
          {imageSrc && (
            <div className="flex w-full flex-col border border-secondary-foreground/25 p-2 lg:min-h-[28rem] lg:flex-1">
              <EraArchWindow className="aspect-[4/5] w-full lg:aspect-auto lg:flex-1">
                <Media src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              </EraArchWindow>
            </div>
          )}
          {details.length > 0 && (
            <motion.dl {...fade(0.3)} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {details.map((detail, i) => (
                <div key={i} className="flex flex-col gap-1.5">
                  <dt className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">{detail.label}</dt>
                  <dd className="text-[length:var(--text-body)] leading-[1.5] [overflow-wrap:anywhere]">
                    {detail.href ? (
                      <a href={detail.href} className="btn-link normal-case tracking-normal font-normal text-[length:var(--text-body)] font-sans [font-stretch:112%]">
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </dd>
                </div>
              ))}
            </motion.dl>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactPlumForm;
