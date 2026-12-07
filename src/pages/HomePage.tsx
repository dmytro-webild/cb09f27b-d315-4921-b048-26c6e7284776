import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import AboutStatementBand from "@/components/sections/about/AboutStatementBand";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import TeamCoverflowCards from "@/components/sections/team/TeamCoverflowCards";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="ribbon"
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
          tag="NYC & L.I."
          title="VINANZA STAFFING"
          description="Professional event staffing for caterers and event planners across New York City and Long Island."
          primaryButton={{
            text: "Request staffing",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Capabilities",
            href: "#about"
          }}
          scrollLabel="Scroll to discover"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBand" data-webild-section-id="AboutStatementBand-1" data-section="about" className="relative z-[45]">
        <AboutStatementBand
          tag="01 / ABOUT US"
          title="Premier Event Staffing for NYC & Long Island"
          description="We provide captains, servers, bartenders, and kitchen teams for caterers and planners, ensuring flawless event execution."
          button={{
            text: "Our Standards",
            href: "#process"
          }}
          visionTag="02 / EXCELLENCE"
          items={[
            {
              title: "LEADERSHIP"
            },
            {
              title: "EXPERTISE"
            },
            {
              title: "PRECISION"
            }
          ]}
          line="✦ Dedicated crews for every event."
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag="03 / STANDARDS"
          title="Clear standards on every booking"
          description="We remove operational risk so caterers can focus on food and guests."
          items={[
            {
              title: "Trained and vetted",
              description: "Every crew member undergoes screening and hospitality training."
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
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamCoverflowCards" data-webild-section-id="TeamCoverflowCards-1" data-section="team" className="relative z-[45]">
        <TeamCoverflowCards
          tag="04 / CREW LEADERS"
          title="Experienced event captains and leaders"
          subline="Six leaders. One luxury standard."
          items={[
            {
              name: "Kevin Okafor",
              role: "Lead Event Captain",
              imageSrc: "https://img.b2bpic.net/free-photo/successful-elegantly-dressed-man-wearing-black-classical-suit-bow-tie-looking-camera-studio-shot-dark-textured-wall_613910-21529.jpg"
            },
            {
              name: "Megan Carter",
              role: "Operations Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/blond-business-woman-sitting-couch_23-2148095778.jpg"
            },
            {
              name: "Daniel Fletcher",
              role: "Head Bartender",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-bartender-making-drinking-cocktails-counter_1303-19954.jpg"
            },
            {
              name: "Natalie Coleman",
              role: "Staffing Coordinator",
              imageSrc: "https://img.b2bpic.net/free-photo/business-successful-asian-businesswoman-red-blazer-showing-blank-digital-tablet-screen-looking_1258-158907.jpg"
            },
            {
              name: "Andre Barnes",
              role: "Kitchen Crew Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/chef-working-together-professional-kitchen_23-2149727982.jpg"
            },
            {
              name: "Priya Bennett",
              role: "Senior Event Captain",
              imageSrc: "https://img.b2bpic.net/free-photo/successful-co-workers_1098-12711.jpg"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="Watch Our Crews"
          title="Watch our crews on site"
          items={[
            {
              quote: "Vinanza's captain led the floor seamlessly. The server crew arrived early in sharp attire and handled our gala setup with absolute precision.",
              name: "Priya Bennett",
              role: "Event Planner, NYC",
              imageSrc: "https://img.b2bpic.net/free-photo/couple-having-date-night_23-2149218319.jpg",
              imageAlt: "Couple having a date at night"
            },
            {
              quote: "Their kitchen team and bartenders executed high-capacity buffet service without missing a beat. The 6-hour minimum booking made staffing completely reliable.",
              name: "Andre Barnes",
              role: "Catering Director, Long Island",
              imageSrc: "https://img.b2bpic.net/free-photo/waiter-shirt-vest-holding-wooden-tray-looking-focused-front-view_176474-14586.jpg",
              imageAlt: "Waiter in shirt, vest holding wooden tray and looking focused , front view."
            },
            {
              quote: "From outdoor carving stations to full banquet room cleanup, Vinanza's vetted crew delivered luxury standard event execution for our private estate party.",
              name: "Natalie Coleman",
              role: "Private Host, Hamptons",
              imageSrc: "https://img.b2bpic.net/free-photo/pretty-woman-with-tablet-park_23-2147779624.jpg",
              imageAlt: "Pretty woman with tablet in park"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="06 / FAQ"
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
              placeholder: "Date, location, roles (6-hour min)",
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
