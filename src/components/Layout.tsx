import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="frame" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="LocalPassport"
          cta={{
            text: "Partner with us",
            href: "#contact-plum-form"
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
            "100 Montgomery St, Suite 1200",
            "San Francisco, CA 94104"
          ]}
          columns={[
            {
              title: "Platform",
              links: [
                {
                  text: "Overview",
                  href: "#hero"
                },
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Experiences",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Partners",
              links: [
                {
                  text: "Partner Network",
                  href: "#services"
                },
                {
                  text: "Qualifications FAQ",
                  href: "#faq-plus-accordion"
                },
                {
                  text: "Introduce Business",
                  href: "#contact-plum-form"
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
                  href: "#"
                }
              ]
            }
          ]}
          legal="© 2026 LocalPassport. All concepts under development."
          toTopText="Back to top"
        />
      </footer>
    </div>
  );
}
