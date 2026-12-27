import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();
  const isHome = pathname === "/";
  const sectionHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (!el) return;
        if (lenis) {
          lenis.scrollTo(el, { immediate: true });
        } else {
          el.scrollIntoView({ behavior: "auto" });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname, hash, lenis]);

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="frame" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="LocalPassport"
          brandHref={isHome ? "#" : "/"}
          delay={isHome ? 2.2 : 0}
          cta={{
            text: "Partner with us",
            href: sectionHref("contact-plum-form")
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="frame" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterPlumPhone
          brand="LocalPassport"
          phone="+1 305-780-9877"
          email="juicerproducer@gmail.com"
          address={[
            "725 NW 100th Terrace",
            "Plantation, FL 33324 USA"
          ]}
          columns={[
            {
              title: "Ecosystem",
              links: [
                {
                  text: "Curated Travel Experiences",
                  href: sectionHref("hero")
                },
                {
                  text: "About Us",
                  href: sectionHref("about")
                },
                {
                  text: "Signature Journeys",
                  href: sectionHref("pricing")
                }
              ]
            },
            {
              title: "Partners",
              links: [
                {
                  text: "Global Alliance",
                  href: sectionHref("services")
                },
                {
                  text: "Accreditation FAQ",
                  href: sectionHref("faq-plus-accordion")
                },
                {
                  text: "Propose Partnership",
                  href: sectionHref("contact-plum-form")
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "+1 305-780-9877",
                  href: "tel:+13057809877"
                },
                {
                  text: "Email Support",
                  href: "mailto:juicerproducer@gmail.com"
                },
                {
                  text: "Privacy Policy",
                  href: "/privacy-policy"
                }
              ]
            }
          ]}
          legal="© 2026 LocalPassport · Central Video Development LLC. All Signature Journeys currently in development. Subject to availability."
          toTopText="Back to top"
        />
      </footer>
    </div>
  );
}
