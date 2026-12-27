import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import AboutArchCurve from "@/components/sections/about/AboutArchCurve";
import PricingFramedSlider from "@/components/sections/pricing/PricingFramedSlider";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="Local Passport"
          script="Brokerage"
          labelLeft="Travel through"
          labelRight="Local eyes"
          marquee={[
            "Private Tours",
            "Local Operators",
            "Global Network"
          ]}
          imageSrc="https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/site/dadc3f7d-fe2d-411e-bdab-b9fba5731ab1.webp"
          imageAlt="Illustrative editorial scene of a historic coastal town at golden hour"
          cta={{
            text: "Partner With Us",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="about" data-webild-section="AboutArchCurve" data-webild-section-id="AboutArchCurve-1" data-section="about">
        <AboutArchCurve
          title="Local Knowledge"
          label="Our Mission"
          placeTitle="Global Network"
          description="We build a trade network connecting private experiences with independent local operators worldwide, bringing clear service standards to culturally grounded itineraries."
          note="Travel through local eyes"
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

      <div id="pricing" data-webild-section="PricingFramedSlider" data-webild-section-id="PricingFramedSlider-1" data-section="pricing">
        <PricingFramedSlider
          title="Global Routes"
          script="explore"
          items={[
            {
              name: "Historic Kyoto",
              price: "Custom",
              period: "per route",
              description: "Temple districts and traditional lanes through private guided visits.",
              specs: [
                {
                  label: "Duration",
                  value: "Half or full"
                },
                {
                  label: "Access",
                  value: "Private"
                }
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/site/67273f3b-1c74-4920-9943-a10bfc6b44fe.webp",
              imageAlt: "AI illustration of a traditional Kyoto street",
              cta: {
                text: "Inquire now",
                href: "#contact-plum-form"
              }
            },
            {
              name: "Marrakech Tour",
              price: "Custom",
              period: "per route",
              description: "Explore layered heritage and local traditions with expert guidance.",
              specs: [
                {
                  label: "Duration",
                  value: "Full day"
                },
                {
                  label: "Access",
                  value: "Private"
                }
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/site/e3f45d3c-2b05-43d9-8430-55e24ff94b5b.webp",
              imageAlt: "AI illustration of a traditional Marrakech medina lane",
              cta: {
                text: "Inquire now",
                href: "#contact-plum-form"
              }
            },
            {
              name: "Hanoi Local Eyes",
              price: "Custom",
              period: "per route",
              description: "Private guided visits designed with independent local expertise.",
              specs: [
                {
                  label: "Duration",
                  value: "Half day"
                },
                {
                  label: "Access",
                  value: "Private"
                }
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/site/3278163e-6cbe-40c5-8404-f16cce646175.webp",
              imageAlt: "AI illustration of Hanoi's Hoan Kiem Lake and red bridge",
              cta: {
                text: "Inquire now",
                href: "#contact-plum-form"
              }
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Share portfolio",
              description: "Introduce your unique experiences to our curated network.",
              imageSrc: "https://img.b2bpic.net/free-photo/street-market-sunset_23-2151529945.jpg",
              imageAlt: "people walking through market at sunset"
            },
            {
              title: "Qualify and agree",
              description: "Routes, rates, and eligibility must be agreed upon for all services.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-smartphone-with-live-abstract-wallpaper-coming-out-screen_23-2151033581.jpg",
              imageAlt: "smartphone displaying house in mountains"
            },
            {
              title: "Request access",
              description: "Ready to join? Start the qualification process today.",
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-working-laptop-background_53876-104033.jpg",
              imageAlt: "businesswoman working on laptop"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/aerial-shot-white-round-tower-rocky-coast-sea_181624-2790.jpg"
          imageAlt="Aerial shot of a white round tower on the rocky coast of the sea"
          cta={{
            text: "Partner With Us",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="What we ask for"
          script="Process"
          items={[
            {
              title: "What is LocalPassport?",
              description: "A new travel brokerage concept connecting distinctive private experiences with independent local operators."
            },
            {
              title: "Are concepts final?",
              description: "All concepts shown are under development. Eligibility must be agreed before any experience is offered."
            },
            {
              title: "How do I share my portfolio?",
              description: "Use our contact form to introduce your business and share your portfolio."
            },
            {
              title: "What is required?",
              description: "We look for local expertise and commitment to clear service standards."
            }
          ]}
          cta={{
            text: "Get in touch",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Partner Access"
          script="Connect"
          options={[
            "Private Tour Partner",
            "Independent Operator",
            "General Enquiry"
          ]}
          submitText="Request Access"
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
            enquiry: "Partnership Type",
            message: "Introduce Your Business",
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
