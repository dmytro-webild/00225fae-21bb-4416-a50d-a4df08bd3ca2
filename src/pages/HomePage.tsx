import { useState } from "react";
import { useLenis } from "lenis/react";
import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import GlobalRoutesShowcase from "@/components/sections/pricing/GlobalRoutesShowcase";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  const [selectedDestination, setSelectedDestination] = useState("");
  const lenis = useLenis();

  const handleSelectInquiry = (destinationLabel: string) => {
    setSelectedDestination(destinationLabel);
    window.setTimeout(() => {
      const target = document.getElementById("contact-plum-form");
      if (!target) return;
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.0 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 60);
  };

  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="Elite Passport"
          script="Bespoke Brokerage"
          labelLeft="Embark upon"
          labelRight="Local Insight"
          marquee={[
            "Signature Journeys",
            "Distinguished Local Partners",
            "Global Portfolio"
          ]}
          imageSrc="https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/site/dadc3f7d-fe2d-411e-bdab-b9fba5731ab1.webp"
          imageAlt="Illustrative editorial scene of a historic coastal town at golden hour"
          cta={{
            text: "Collaborate With Us",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="Regional Expertise"
          label="Our Vision"
          placeTitle="Global Portfolio"
          description="We cultivate a premier network connecting exclusive private experiences with independent local operators worldwide, establishing refined service standards for culturally immersive itineraries."
          note="Embark upon local insight"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-street-market-sunset_23-2151530027.jpg",
              imageAlt: "Beautiful street market at sunset"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/view-from-back-young-couple-hipster-indie-style-love-walking-countryside-holding-hands-lighthouse-background-warm-summer-day-sunny-bohemian-outfit-hat_285396-2620.jpg",
              imageAlt: "View from back on young couple hipster indie style in love walking in countryside, holding hands, lighthouse on background, warm summer day, sunny, bohemian outfit, hat"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="GlobalRoutesShowcase" data-webild-section-id="PricingFramedSlider-1" data-section="pricing">
        <GlobalRoutesShowcase onSelectInquiry={handleSelectInquiry} />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Present your portfolio",
              description: "Introduce your unique offerings to our Curated Travel Experiences network.",
              imageSrc: "https://img.b2bpic.net/free-photo/street-market-sunset_23-2151529945.jpg",
              imageAlt: "people walking through market at sunset"
            },
            {
              title: "Qualify and confirm",
              description: "Itineraries, valuations, and eligibility must be confirmed for all Signature Journeys.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-smartphone-with-live-abstract-wallpaper-coming-out-screen_23-2151033581.jpg",
              imageAlt: "smartphone displaying house in mountains"
            },
            {
              title: "Request invitation",
              description: "Ready to join? Begin the qualification process today.",
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-working-laptop-background_53876-104033.jpg",
              imageAlt: "businesswoman working on laptop"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/aerial-shot-white-round-tower-rocky-coast-sea_181624-2790.jpg"
          imageAlt="Aerial shot of a white round tower on the rocky coast of the sea"
          cta={{
            text: "Collaborate With Us",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="Our requirements"
          script="Methodology"
          items={[
            {
              title: "What is Elite Passport?",
              description: "A premier travel brokerage facilitating the connection between distinctive private experiences and independent local operators."
            },
            {
              title: "Are these offerings final?",
              description: "All Signature Journeys shown are currently in development. Eligibility must be confirmed before any experience is offered. Subject to availability."
            },
            {
              title: "How do I present my portfolio?",
              description: "Utilize our contact form to introduce your enterprise and present your portfolio."
            },
            {
              title: "What is required?",
              description: "We seek profound regional expertise and an unwavering commitment to refined service standards."
            }
          ]}
          cta={{
            text: "Inquire",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Partner Portal"
          script="Connect"
          options={[
            "Signature Journey Partner",
            "Independent Operator",
            "General Enquiry"
          ]}
          submitText="Request Invitation"
          selectedDestination={selectedDestination}
          onClearDestination={() => setSelectedDestination("")}
          details={[
            {
              label: "Phone",
              value: "+1 305-780-9877",
              href: "tel:+13057809877"
            },
            {
              label: "Email",
              value: "juicerproducer@gmail.com",
              href: "mailto:juicerproducer@gmail.com"
            }
          ]}
          labels={{
            name: "Your Name",
            email: "Email Address",
            enquiry: "Partnership Category",
            message: "Introduce Your Enterprise",
            sending: "Sending...",
            sent: "Sent",
            error: "Not sent, please try again",
            thanks: "Thank you! We will reply via juicerproducer@gmail.com shortly."
          }}
        />
      </div>
    </>
  );
}
