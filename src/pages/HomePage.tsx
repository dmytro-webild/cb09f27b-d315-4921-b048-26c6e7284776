import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import CapabilitiesRows from "@/components/sections/capabilities/CapabilitiesRows";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import WatchOurCrews from "@/components/sections/crews/WatchOurCrews";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";
import VinanzaEmblemModel from "@/components/models/VinanzaEmblemModel";

export default function HomePage() {
  return (
    <>
      <ModelStage
        model={<VinanzaEmblemModel />}
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="VINANZA"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="NEW YORK CITY · LONG ISLAND"
          title="VINANZA STAFFING"
          description="Professional event staffing for caterers and event planners across New York City and Long Island."
          primaryButton={{
            text: "Request staffing",
            href: "#contact",
            variant: "solid"
          }}
          secondaryButton={{
            text: "Capabilities",
            href: "#capabilities",
            variant: "outline"
          }}
          scrollLabel="Scroll to discover"
          introDelay={2.5}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          tag="01 / ABOUT US"
          title="Premier Event Staffing for NYC & Long Island"
          description="We provide captains, servers, bartenders, and kitchen teams for caterers and event planners, ensuring flawless event execution across New York City and Long Island."
          button={{
            text: "Our Standards",
            href: "#process"
          }}
          visionTag="02 / EXCELLENCE"
          items={[
            { title: "TRAINED & VETTED STAFF" },
            { title: "FULLY INSURED" },
            { title: "RELIABLE ON-TIME CREWS" },
            { title: "NYC & LONG ISLAND COVERAGE" }
          ]}
        />
      </div>

      <div id="capabilities" data-webild-section="CapabilitiesRows" data-webild-section-id="CapabilitiesRows-1" data-section="capabilities" className="relative z-[45]">
        <CapabilitiesRows
          tag="02 / CAPABILITIES"
          title="Event Staffing Capabilities"
          items={[
            {
              number: "01",
              title: "Waiters / Servers",
              description: "Punctual, polished table service, passed hors d'oeuvres, and formal banquet execution."
            },
            {
              number: "02",
              title: "Bartenders",
              description: "Skilled mixologists and beverage handlers focused on speed, precision, and guest hospitality."
            },
            {
              number: "03",
              title: "Captains",
              description: "Experienced on-site event leads managing floor flow, staff timelines, and client communication."
            },
            {
              number: "04",
              title: "Kitchen Staff",
              description: "Efficient prep cooks, dishwashers, and back-of-house assistants supporting your culinary team."
            },
            {
              number: "05",
              title: "Event Support Crew",
              description: "Versatile setup, breakdown, heavy lifting, and logistical support personnel to keep operations smooth."
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag="03 / STANDARDS"
          title="Clear standards on every booking"
          description="We remove operational risk so caterers and planners can focus on food and guests."
          items={[
            {
              title: "Trained & vetted staff",
              description: "Every crew member is trained and vetted before working an event."
            },
            {
              title: "Fully insured",
              description: "Complete liability coverage giving caterers total peace of mind."
            },
            {
              title: "Captain-led crews",
              description: "A dedicated on-site captain manages setup, staff, and timing."
            },
            {
              title: "Punctual arrival",
              description: "Crews arrive in full uniform ready to work before doors open."
            },
            {
              title: "Professional attire",
              description: "Impeccably groomed personnel in classic formal service uniform."
            },
            {
              title: "NYC & Long Island coverage",
              description: "Full service coverage across all five boroughs, Long Island, and surrounding regions."
            }
          ]}
        />
      </div>

      <div id="crews" data-webild-section="WatchOurCrews" data-webild-section-id="WatchOurCrews-1" data-section="crews" className="relative z-[45]">
        <WatchOurCrews
          tag="04 / WATCH OUR CREWS"
          title="Watch Our Crews On Site"
          description="See our captains, servers, bartenders, and kitchen staff executing events across NYC & Long Island."
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="05 / FAQ"
          title="Before you request staff"
          items={[
            {
              title: "What is your minimum booking?",
              description: "We have a 6-hour minimum per staff member."
            },
            {
              title: "Where do you provide staff?",
              description: "We provide staffing throughout New York City and Long Island."
            },
            {
              title: "What roles do you provide?",
              description: "We supply waiters, bartenders, captains, kitchen staff, and event support crews."
            },
            {
              title: "Do you work with kosher caterers?",
              description: "Yes, our staff has extensive experience working with kosher catering environments."
            },
            {
              title: "Who is our on-site contact?",
              description: "A Vinanza captain leads every crew and serves as your primary point of contact."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="Reserve Event Personnel"
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              placeholder: "Your name or company",
              required: true
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: "vinanzallc@gmail.com",
              required: true
            },
            {
              name: "phone",
              label: "Phone Number",
              type: "tel",
              placeholder: "(929) 489-6802",
              required: true
            },
            {
              name: "details",
              label: "Event Details",
              type: "textarea",
              placeholder: "Date, location, staff needed (6-hour min)",
              required: true
            }
          ]}
          servicesLabel="Staff Needed"
          services={[
            "Waiters",
            "Bartenders",
            "Captains",
            "Kitchen Staff",
            "Event Support"
          ]}
          button={{
            text: "Request Staffing"
          }}
          successText="Booking request received. We will contact you promptly."
          sendingText="Sending request..."
          errorText="Request failed to send. Please call (929) 489-6802."
        />
      </div>
    </>
  );
}
