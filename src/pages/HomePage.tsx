import HeroBadgeCentered from "@/components/sections/hero/HeroBadgeCentered";
import GalleryGlassScroll from "@/components/sections/gallery/GalleryGlassScroll";
import AboutCompareLists from "@/components/sections/about/AboutCompareLists";
import FeaturesStackedGlass from "@/components/sections/features/FeaturesStackedGlass";
import FeaturesIconBento from "@/components/sections/features/FeaturesIconBento";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import ContactFormGlassPhoto from "@/components/sections/contact/ContactFormGlassPhoto";
import StrandField from "@/components/kit/StrandField";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { Clock, Cog, Globe, Layers, Navigation, Radio, ShieldCheck, ShoppingBag, ShoppingCart, Terminal, Trees, Users } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <StrandField

      />

      <LoaderStrandRing
        brand="CEFABEX INNOVATIONS"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroBadgeCentered" data-webild-section-id="HeroBadgeCentered-1" data-section="hero">
        <HeroBadgeCentered
          introDelay={1.4}
          badge={{
            label: "Global",
            text: "Hardware, software, and AI solutions",
            href: "#services"
          }}
          title="Ideas Have Potential. We Make Them Reality."
          description="BUILD. REACH. GROW. Cefabex Innovations bridges hardware, AI, and software into real-world results."
          primaryButton={{
            text: "Start Your Project",
            href: "#contact"
          }}
          secondaryButton={{
            text: "View Services",
            href: "#services"
          }}
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/gray-concrete-building-with-lights_250224-75.jpg",
              imageAlt: "modern gray concrete building exterior"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/laptop-nature-concept_23-2150246076.jpg",
              imageAlt: "hand using computer mouse on grass"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/business-owner-exchanging-ideas-with-realtor-contractor-office-tour_482257-100340.jpg?_wi=1",
              imageAlt: "Business owner exchanging ideas with realtor and contractor during office tour"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-engaging-planning-session-with-realtor-contractor_482257-91033.jpg",
              imageAlt: "Businesswoman engaging in a planning session with a realtor and contractor"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/two-women-professional-architects-holding-blueprints-colleagues-holding-laptop-looking-construction-plans-group-focused-architectural-engineers-analyzing-white-foam-scale-model_482257-30252.jpg",
              imageAlt: "Two women professional architects holding blueprints next to colleagues holding laptop looking at construction plans. Group of focused architectural engineers analyzing white foam scale model."
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/team-architects-analyzing-building-model-plan-construction-layout-blueprints-paper-architectural-people-working-with-maquette-design-structure-project-development_482257-38840.jpg",
              imageAlt: "Team of architects analyzing building model to plan construction layout and blueprints on paper. Architectural people working with maquette to design structure and project development."
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/corporate-clients-real-estate-agent-negotiating-leasing-contract_482257-91413.jpg",
              imageAlt: "Corporate clients and a real estate agent negotiating a leasing contract"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/business-professionals-real-estate-agent-evaluating-detailed-blueprints_482257-95865.jpg",
              imageAlt: "Business professionals and real estate agent evaluating detailed blueprints"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="GalleryGlassScroll" data-webild-section-id="GalleryGlassScroll-1" data-section="product" data-scene>
        <GalleryGlassScroll
          tag="Flagship Systems"
          title="Engineering high-impact solutions"
          titleMuted="across hardware and software."
          items={[
            {
              icon: Users,
              title: "Queue Management Systems",
              description: "Optimising foot-traffic workflow and digital ticketing for enterprise operations.",
              imageSrc: "https://img.b2bpic.net/free-photo/couple-interacting-with-each-other-check-counter_107420-85045.jpg",
              imageAlt: "Couple interacting with each other at the check in counter"
            },
            {
              icon: Trees,
              title: "Registered Trees Platform",
              description: "Environmental software registering and monitoring urban forestry networks.",
              imageSrc: "https://img.b2bpic.net/free-photo/serious-pensive-woman-walking-park_1262-20394.jpg",
              imageAlt: "Serious pensive woman walking in park"
            },
            {
              icon: Cog,
              title: "IoT Autonomous Rover",
              description: "Custom robotics system fitted with precision robotic arms for automated tasks.",
              imageSrc: "https://img.b2bpic.net/free-photo/robot-style-car-with-joystick_140725-9002.jpg",
              imageAlt: "Robot style car with joystick"
            },
            {
              icon: Navigation,
              title: "Smart Assistive Mobility",
              description: "Sensory-enabled smart walking stick providing haptic feedback for navigation.",
              imageSrc: "https://img.b2bpic.net/free-photo/team-young-colleagues-having-meeting-cafe_273609-16139.jpg",
              imageAlt: "Team of young colleagues having meeting at cafe"
            },
            {
              icon: ShoppingCart,
              title: "Enterprise E-Commerce Platforms",
              description: "High-concurrency web architecture tailored for international retail brands.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-analysing-charts-laptop-start-up-business-meeting-room_482257-5026.jpg",
              imageAlt: "Young woman analysing charts on laptop in start up business meeting room"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutCompareLists" data-webild-section-id="AboutCompareLists-1" data-section="about">
        <AboutCompareLists
          tag="Our Essence"
          title="Conventional vendors fall short."
          titleMuted="How Cefabex drives engineering clarity."
          otherTitle="Standard agency"
          otherItems={[
            "Fragmented hardware and software teams",
            "Off-the-shelf templates with zero innovation",
            "Slow delivery cycles and delayed rollouts",
            "No patent or research backing",
            "Limited post-launch engineering support"
          ]}
          brandName="Cefabex"
          brandIcon={Layers}
          items={[
            "Unified hardware engineering and AI development",
            "Custom digital platforms built for scale",
            "Proven track record with 100+ deliveries",
            "Patented technology and research expertise",
            "End-to-end lifecycle support and optimization"
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesStackedGlass" data-webild-section-id="FeaturesStackedGlass-1" data-section="services" data-scene>
        <FeaturesStackedGlass
          tag="Expertise"
          title="Multidisciplinary Solutions"
          titleMuted="For Global Impact"
          items={[
            {
              title: "Software Engineering",
              description: "High-performance enterprise web platforms, custom applications, and cloud architecture built for scale.",
              imageSrc: "https://img.b2bpic.net/free-photo/computer-screens-desk-advanced-server-hub_482257-112381.jpg",
              imageAlt: "Computer screens on desk in advanced server hub",
              button: {
                text: "Start Project",
                href: "#contact"
              }
            },
            {
              title: "IoT & AI Systems",
              description: "Intelligent hardware integration, robotics control systems, smart walking sticks, and sensor arrays.",
              imageSrc: "https://img.b2bpic.net/free-photo/robotic-arm-placing-chip-circuit-board_23-2152011751.jpg",
              imageAlt: "Robotic arm placing a chip on a circuit board",
              button: {
                text: "Start Project",
                href: "#contact"
              }
            },
            {
              title: "Digital Brand Tech",
              description: "Strategic corporate branding, digital marketing ecosystems, and IEEE and ATS resume engineering.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-creative-workplace-with-drawing_23-2148563661.jpg",
              imageAlt: "Top view creative workplace with drawing",
              button: {
                text: "Start Project",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="features" data-webild-section="FeaturesIconBento" data-webild-section-id="FeaturesIconBento-1" data-section="features">
        <FeaturesIconBento
          tag="Our Work"
          title="Innovations in Motion"
          titleMuted="built for impact."
          items={[
            {
              icon: Radio,
              title: "Smart IoT Rover",
              description: "Robotic hardware integration and autonomous control logic."
            },
            {
              icon: ShoppingBag,
              title: "E-Commerce Suite",
              description: "Scalable retail platforms built for modern commerce."
            },
            {
              icon: Clock,
              title: "Queue Management",
              description: "Efficient operational logic for streamining customer flow."
            },
            {
              icon: ShieldCheck,
              title: "Smart Walking Stick",
              description: "Assistive tech innovation with integrated smart sensors."
            },
            {
              icon: Trees,
              title: "Registered Trees",
              description: "Environmental management platform for digital tracking."
            },
            {
              icon: Layers,
              title: "Custom Experiential",
              description: "High-end bespoke digital platforms and refined design."
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/african-business-lady-standing-grey-background_171337-16083.jpg"
          imageAlt="African business lady standing over grey background."
          statement="Engineering solutions built to scale globally."
          primaryButton={{
            text: "Start Your Project",
            href: "#contact"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Global Trust"
          title="Validated by"
          titleMuted="global partners."
          secondaryButton={{
            text: "Start Your Project",
            href: "#contact"
          }}
          testimonials={[
            {
              quote: "Cefabex provided the technical rigour we needed. Their ability to handle both hardware and software is rare and highly effective.",
              name: "Megan Morales",
              role: "Client Success Lead",
              company: "Apex Solutions",
              icon: ShieldCheck
            },
            {
              quote: "Their custom hardware and queue management software streamlined operational logistics across our distributed global facilities.",
              name: "Callum Okafor",
              role: "Enterprise Client",
              company: "Vanguard",
              icon: Terminal
            },
            {
              quote: "Deploying Cefabex AI solutions transformed our data workflow with zero downtime during enterprise integration.",
              name: "Holly Kelly",
              role: "Technology Partner",
              company: "Nexus Labs",
              icon: Layers
            },
            {
              quote: "Cefabex delivered an enterprise IoT platform with precision engineering and seamless technical execution.",
              name: "Tyler Murphy",
              role: "Innovation Client",
              company: "Synthetix",
              icon: Globe
            }
          ]}
          labels={{
            previous: "Previous",
            next: "Next"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Start Your Project"
          titleMuted="Turn potential into reality."
          labels={{
            firstName: "First name",
            lastName: "Last name",
            email: "Work email",
            company: "Company name",
            message: "Project details"
          }}
          placeholders={{
            firstName: "Alex",
            lastName: "Morgan",
            email: "hello@example.com",
            company: "Global Enterprise",
            message: "Tell us about your upcoming technology initiative."
          }}
          primaryButton={{
            text: "Contact Us"
          }}
          note="Our team will review your specs and reply within 24 hours."
          successText="Your inquiry has been received. We will contact you soon."
          imageSrc="https://img.b2bpic.net/free-photo/business-owner-exchanging-ideas-with-realtor-contractor-office-tour_482257-100340.jpg?_wi=2"
          imageAlt="Business owner exchanging ideas with realtor and contractor during office tour"
          sendingText="Sending..."
          errorText="Unable to send. Please check your details."
        />
      </div>
    </>
  );
}
