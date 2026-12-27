import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import EraTitle from "@/components/kit/EraTitle";

type PolicySection = {
  heading: string;
  body: string;
};

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

const POLICY_SECTIONS: PolicySection[] = [
  {
    heading: "Data Governance and Privacy",
    body: "We collect your name, email, telephone number, company details, tour offerings, wholesale pricing, business qualifications, and correspondence. We may also obtain professional contact information from public business sources. Our hosting providers may collect technical website usage information. Availability of services is subject to confirmation.",
  },
  {
    heading: "Utilization of Information",
    body: "We utilize information to respond to inquiries, evaluate suppliers, cultivate travel partnerships, review pricing, prepare prospective Signature Journeys, and maintain business records. Submitting an inquiry does not establish a contract or reservation; all Curated Travel Experiences remain subject to availability.",
  },
  {
    heading: "Confidentiality Standards",
    body: "Wholesale pricing, commercial terms, and supplier documents are intended for internal business review. We do not sell personal information. Confidential supplier information and commercial media will not be publicly used without appropriate authorization.",
  },
  {
    heading: "Third-Party Service Providers",
    body: "We may utilize Webild, Google, Jotform, and other technology providers for hosting, communications, inquiry processing, data storage, and AI-assisted administration to facilitate our Curated Travel Experiences.",
  },
  {
    heading: "Cookies",
    body: "Our website may use cookies for functionality, security and analytics. Where legally required, consent will be requested for nonessential tracking.",
  },
  {
    heading: "International Processing",
    body: "Information may be processed in the United States or other countries where our service providers operate, subject to applicable privacy requirements.",
  },
  {
    heading: "Security and Data Retention",
    body: "We aim to safeguard information and retain it only as necessary for legitimate business purposes and legal obligations. Please do not submit passwords, payment details, passports, or sensitive customer records through our public forms. Availability of secure transmission is subject to standard network protocols.",
  },
  {
    heading: "Privacy Rights and Disclosures",
    body: "Subject to applicable law, you may request access, correction, deletion, or restriction of your personal information, withdraw consent, object to processing, or discontinue promotional communications regarding our Signature Journeys.",
  },
  {
    heading: "Children’s Privacy",
    body: "Our website is intended for adults and travel industry professionals. We do not knowingly collect children’s personal information.",
  },
  {
    heading: "Policy Revisions",
    body: "We may revise this policy as our business and legal obligations evolve to ensure the integrity of our Curated Travel Experiences.",
  },
];

export default function PrivacyPolicyPage() {
  const reduce = useReducedMotion();

  return (
    <div id="privacy-policy" data-section="privacy-policy">
      <section
        aria-label="Privacy Policy"
        className="relative bg-background pt-[clamp(8.5rem,16vh,11rem)] pb-[var(--section-space)] text-foreground"
      >
        <div className="mx-auto flex w-[var(--container)] flex-col items-center">
          <EraTitle text="Privacy Policy" as="h1" play rule />

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="mt-8 flex max-w-[44rem] flex-col items-center gap-6 text-center"
          >
            <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              Effective Date: December 27, 2026
            </p>
            <p className="text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-foreground">
              LocalPassport is a premier international travel brokerage and supplier partnership network operated by Central Video Development LLC, based in South Florida, USA.
            </p>
          </motion.div>

          <div className="mt-[clamp(3rem,6vw,5rem)] w-full max-w-[52rem]">
            {POLICY_SECTIONS.map((section) => (
              <motion.article
                key={section.heading}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="flex flex-col gap-4 border-t border-foreground/20 py-8 lg:flex-row lg:gap-12 lg:py-10"
              >
                <h2 className="shrink-0 text-[length:var(--text-h3)] leading-[1.1] text-foreground lg:w-[16rem]">
                  {section.heading}
                </h2>
                <p className="text-[length:var(--text-body)] leading-[1.65] text-muted-foreground">
                  {section.body}
                </p>
              </motion.article>
            ))}

            <motion.article
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="flex flex-col gap-4 border-t border-foreground/20 py-8 lg:flex-row lg:gap-12 lg:py-10"
            >
              <h2 className="shrink-0 text-[length:var(--text-h3)] leading-[1.1] text-foreground lg:w-[16rem]">
                Contact
              </h2>
              <address className="flex flex-col items-start gap-1.5 not-italic text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                <span className="font-medium text-foreground">LocalPassport</span>
                <span>Central Video Development LLC</span>
                <span>Danny Maleh, Founder</span>
                <span>South Florida, USA</span>
                <a
                  href="mailto:juicerproducer@gmail.com"
                  className="btn-link mt-1 font-sans text-[length:var(--text-body)] font-normal normal-case tracking-normal text-foreground [font-stretch:112%] [overflow-wrap:anywhere]"
                >
                  juicerproducer@gmail.com
                </a>
                <a
                  href="https://localpassport.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link font-sans text-[length:var(--text-body)] font-normal normal-case tracking-normal text-foreground [font-stretch:112%] [overflow-wrap:anywhere]"
                >
                  https://localpassport.net
                </a>
              </address>
            </motion.article>

            <div className="flex flex-col items-start justify-between gap-6 border-t border-foreground/20 pt-8 sm:flex-row sm:items-center">
              <p className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                © 2026 Central Video Development LLC. All rights reserved.
              </p>
              <Link to="/" className="btn-link shrink-0">
                Back to home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
