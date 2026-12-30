import HeroColumnGridMedia from "@/components/sections/hero/HeroColumnGridMedia";
import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";
import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import CtaPlusBand from "@/components/sections/statement/CtaPlusBand";
import ProcessDottedSteps from "@/components/sections/features/ProcessDottedSteps";
import MetricsRingPanel from "@/components/sections/metrics/MetricsRingPanel";
import TeamSpotlightGrid from "@/components/sections/team/TeamSpotlightGrid";
import ContactVisitColumns from "@/components/sections/contact/ContactVisitColumns";
import LoaderHairlineColumnsMedia from "@/components/loaders/LoaderHairlineColumnsMedia";

export default function HomePage() {
  return (
    <>
      <LoaderHairlineColumnsMedia
        brand="©CEFABEX INNOVATIONS"
      />

      <div id="hero" data-webild-section="HeroColumnGridMedia" data-webild-section-id="HeroColumnGridMedia-1" data-section="hero" data-scene>
        <HeroColumnGridMedia videoSrc="https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/generated/videos/first-build-7301b94c-493e-4800-a316-1639faa67b3c-1798628750726.mp4"
          title="Ideas Have Potential. We Make Them Reality."
          description="BUILD. REACH. GROW. Software, IoT, and AI systems engineered to turn ambitious concepts into reliable global products."
          primaryButton={{
            text: "Start Your Project",
            href: "#contact-visit-columns"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/digital-tablet-online-learning_53876-97299.jpg?_wi=1"
          imageAlt="digital tablet showing global data"
          introDelay={1.7}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
        <GalleryProjectTrack
          title="Selected Projects"
          hoverLabel="View project"
          button={{
            text: "Start a project",
            href: "#contact-visit-columns"
          }}
          items={[
            {
              title: "Smart Walking Stick",
              imageSrc: "https://img.b2bpic.net/free-photo/elderly-woman-walking-park_23-2149401699.jpg",
              imageAlt: "Elderly woman walking in park"
            },
            {
              title: "Registered Trees Platform",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-laptop-bush_1098-1766.jpg",
              imageAlt: "Close-up of laptop on a bush"
            },
            {
              title: "Queue Management App",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-touch-screen-cell-phone-window-sill_23-2148041867.jpg",
              imageAlt: "Modern touch screen cell phone on the window sill"
            },
            {
              title: "IoT Robotic Rover",
              imageSrc: "https://img.b2bpic.net/free-photo/robot-style-car-with-joystick_140725-9002.jpg?_wi=2",
              imageAlt: "Robot style car with joystick"
            },
            {
              title: "E-Commerce Websites",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-hand-using-trackpad_23-2148975585.jpg",
              imageAlt: "Close up hand using trackpad"
            },
            {
              title: "Wedding Websites",
              imageSrc: "https://img.b2bpic.net/free-photo/couple-hearts-diamond-rings-marriage-concept_53876-133717.jpg",
              imageAlt: "Couple Hearts Diamond Rings Marriage Concept"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="About Cefabex"
          title="Built to turn complex problems into working systems, Cefabex Innovations unites software engineering, embedded hardware, AI, and digital growth under Fathima Rahna R, S. Kamalesh, and Siva Sai."
          button={{
            text: "Explore services",
            href: "#services"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/side-view-businesswoman-walking-up-stairs_23-2148725187.jpg?_wi=2"
          imageAlt="Side view businesswoman walking up the stairs"
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="Integrated Solutions"
          linkText="Enquire now"
          items={[
            {
              title: "Web & Apps",
              description: "Custom websites and mobile apps engineered for lasting speed.",
              facts: [
                "Responsive corporate websites",
                "Custom mobile application builds",
                "Queue management & event platforms"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/work-space-laptop-blank-screen-wooden-table_93675-128557.jpg",
              imageAlt: "Work space laptop blank screen on wooden table",
              stripPhotos: [
                { src: "https://img.b2bpic.net/free-photo/work-space-laptop-blank-screen-wooden-table_93675-128557.jpg", ratio: 1.3 },
                { src: "https://img.b2bpic.net/free-photo/close-up-hand-using-trackpad_23-2148975585.jpg", ratio: 1.15 },
                { src: "https://img.b2bpic.net/free-photo/modern-touch-screen-cell-phone-window-sill_23-2148041867.jpg", ratio: 0.9 },
                { src: "https://img.b2bpic.net/free-photo/programming-background-with-html_23-2150038852.jpg", ratio: 1.25 },
                { src: "https://img.b2bpic.net/free-photo/high-angle-hands-holding-smartphone_23-2150671595.jpg", ratio: 1.1 }
              ],
              href: "#contact-visit-columns"
            },
            {
              title: "IoT & AI",
              description: "Smart hardware automation and applied AI engineering.",
              facts: [
                "IoT rovers and assistive hardware",
                "Computer vision and ML models",
                "Custom sensor prototype assembly"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/geometric-abstract-background-technology-concept-connecting-dots-design_53876-153353.jpg",
              imageAlt: "abstract technology network of dots",
              stripPhotos: [
                { src: "https://img.b2bpic.net/free-photo/geometric-abstract-background-technology-concept-connecting-dots-design_53876-153353.jpg", ratio: 1.25 },
                { src: "https://img.b2bpic.net/free-photo/robot-style-car-with-joystick_140725-9002.jpg", ratio: 1.2 },
                { src: "https://img.b2bpic.net/free-photo/engineer-looking-circuit-board-through-magnifying-glass_181624-27585.jpg", ratio: 1.0 },
                { src: "https://img.b2bpic.net/free-photo/elderly-woman-walking-park_23-2149401699.jpg", ratio: 1.15 },
                { src: "https://img.b2bpic.net/free-photo/close-up-laptop-bush_1098-1766.jpg", ratio: 1.3 }
              ],
              href: "#contact-visit-columns"
            },
            {
              title: "Marketing & Branding",
              description: "Cohesive brand identity and growth-focused digital campaigns.",
              facts: [
                "Digital marketing strategy",
                "Visual identity and design assets",
                "Search and social brand presence"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/digital-tablet-online-learning_53876-97299.jpg?_wi=2",
              imageAlt: "digital tablet showing global data",
              stripPhotos: [
                { src: "https://img.b2bpic.net/free-photo/digital-tablet-online-learning_53876-97299.jpg?_wi=2", ratio: 1.2 },
                { src: "https://img.b2bpic.net/free-photo/businessman-presenting-invisible-hologram-projecting-from-tablet-advanced-technology_53876-105191.jpg", ratio: 1.3 },
                { src: "https://img.b2bpic.net/free-photo/side-view-businesswoman-walking-up-stairs_23-2148725187.jpg", ratio: 0.9 },
                { src: "https://img.b2bpic.net/free-photo/architect-working-house-project-light-table_23-2147953426.jpg", ratio: 1.25 }
              ],
              href: "#contact-visit-columns"
            },
            {
              title: "Career Services",
              description: "Technical IEEE papers and ATS-ready executive resumes.",
              facts: [
                "IEEE documentation formatting",
                "ATS-optimized resume writing",
                "Structured technical portfolios"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-man-working-late-night_23-2150280982.jpg?_wi=1",
              imageAlt: "High angle man working late at night",
              stripPhotos: [
                { src: "https://img.b2bpic.net/free-photo/high-angle-man-working-late-night_23-2150280982.jpg?_wi=1", ratio: 1.2 },
                { src: "https://img.b2bpic.net/free-photo/laptop-with-pie-charts-it-other-papers_1232-1190.jpg", ratio: 1.3 },
                { src: "https://img.b2bpic.net/free-photo/work-space-laptop-blank-screen-wooden-table_93675-128557.jpg", ratio: 1.0 },
                { src: "https://img.b2bpic.net/free-photo/couple-hearts-diamond-rings-marriage-concept_53876-133717.jpg", ratio: 1.25 }
              ],
              href: "#contact-visit-columns"
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaPlusBand" data-webild-section-id="CtaPlusBand-1" data-section="cta">
        <CtaPlusBand
          label="Selected work"
          title="Real systems across software and hardware"
          primaryButton={{
            text: "Start Your Project",
            href: "#contact-visit-columns"
          }}
          secondaryButton={{
            text: "View our work",
            href: "#gallery"
          }}
        />
      </div>

      <div id="process" data-webild-section="ProcessDottedSteps" data-webild-section-id="ProcessDottedSteps-1" data-section="process">
        <ProcessDottedSteps
          tag="Our process"
          title="Seven steps from brief to launch"
          description="From initial requirements to long-term support, one disciplined team guides software, hardware, and digital builds without handoff gaps."
          items={[
            {
              title: "Understand",
              description: [
                "We map your operational goals, user workflows, and technical constraints before scoping a solution.",
                "Every stakeholder aligns on measurable outcomes, budget boundaries, and delivery milestones."
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-man-working-late-night_23-2150280982.jpg?_wi=2",
              imageAlt: "High angle man working late at night"
            },
            {
              title: "Strategise",
              description: "Our leads define the software architecture, hardware stack, and phased roadmap so every technical decision supports scale and reliability.",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-presenting-invisible-hologram-projecting-from-tablet-advanced-technology_53876-105191.jpg",
              imageAlt: "Businessman presenting invisible hologram projecting from tablet advanced technology"
            },
            {
              title: "Design",
              description: "We craft clean interfaces, interactive prototypes, and embedded hardware schematics validated early for usability and visual precision.",
              imageSrc: "https://img.b2bpic.net/free-photo/architect-working-house-project-light-table_23-2147953426.jpg",
              imageAlt: "Architect working on house project at light table "
            },
            {
              title: "Develop",
              description: [
                "Engineers build web platforms, mobile applications, AI models, and IoT firmware in structured sprints.",
                "You receive transparent milestone builds throughout execution."
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/programming-background-with-html_23-2150038852.jpg",
              imageAlt: "Programming background with html"
            },
            {
              title: "Test",
              description: "Every release undergoes cross-device verification, hardware bench checks, and edge-case validation to ensure consistent performance before launch.",
              imageSrc: "https://img.b2bpic.net/free-photo/engineer-looking-circuit-board-through-magnifying-glass_181624-27585.jpg",
              imageAlt: "Engineer looking at a circuit board through a magnifying glass"
            },
            {
              title: "Deliver",
              description: [
                "We deploy production systems, hand over documentation, and brief your team for a smooth transition.",
                "Launch day is controlled, verified, and free of guesswork."
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-hands-holding-smartphone_23-2150671595.jpg",
              imageAlt: "High angle hands holding smartphone"
            },
            {
              title: "Support",
              description: "Our engineers remain available for scheduled maintenance, security updates, performance tuning, and future iterations as your operations evolve.",
              imageSrc: "https://img.b2bpic.net/free-photo/laptop-with-pie-charts-it-other-papers_1232-1190.jpg",
              imageAlt: "Laptop with pie charts next to it and other papers"
            }
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsRingPanel" data-webild-section-id="MetricsRingPanel-1" data-section="metrics">
        <MetricsRingPanel
          title="Our Milestones"
          items={[
            {
              value: "15+",
              label: "Innovation camps and summits"
            },
            {
              value: "8",
              label: "Patent-related milestones"
            },
            {
              value: "20+",
              label: "Press & certifications"
            },
            {
              value: "50+",
              label: "Completed client projects"
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamSpotlightGrid" data-webild-section-id="TeamSpotlightGrid-1" data-section="team">
        <TeamSpotlightGrid
          label="Our team"
          title="The people behind Cefabex"
          description="Engineering, hardware, AI, and operations working together to turn ambitious briefs into reliable systems."
          founder={{
            badge: "Founder",
            name: "Fathima Rahna R",
            role: "Founder & Managing Director",
            focusLabel: "Focus",
            focus: "Business Development & Operations",
            imageSrc: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798629157178-mks1safc.jpg",
            imageAlt: "Fathima Rahna R, Founder and Managing Director of Cefabex Innovations",
            objectPosition: "50% 15%"
          }}
          members={[
            {
              name: "Team Member",
              role: "Cefabex Innovations",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798629157175-ro48et0p.jpg",
              imageAlt: "Cefabex Innovations team member in a navy suit outdoors",
              objectPosition: "50% 26%"
            },
            {
              name: "Team Member",
              role: "Cefabex Innovations",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798629157176-km3022k0.jpg",
              imageAlt: "Cefabex Innovations team member in a white embroidered top",
              objectPosition: "50% 14%"
            },
            {
              name: "Team Member",
              role: "Cefabex Innovations",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798629157177-xuq1ru66.jpg",
              imageAlt: "Cefabex Innovations team member wearing glasses in a black blazer",
              objectPosition: "50% 10%"
            }
          ]}
          groupPhoto={{
            label: "Core team",
            title: "One multidisciplinary team from brief to launch",
            description: "Software engineers, embedded hardware builders, AI specialists, and digital strategists collaborating across every Cefabex build.",
            imageSrc: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798629157177-szwsg5d1.jpg",
            imageAlt: "Three Cefabex Innovations team members in navy blazers seated together",
            objectPosition: "50% 50%"
          }}
        />
      </div>

      <div id="contact-visit-columns" data-webild-section="ContactVisitColumns" data-webild-section-id="ContactVisitColumns-1" data-section="contact-visit-columns">
        <ContactVisitColumns
          label="Contact"
          title="Send your project brief"
          openTitle="Direct channels"
          findLabel="Location"
          callLabel="Call"
          writeLabel="Email"
          nameLabel="Your name"
          emailLabel="Email address"
          dayLabel="Day"
          timeLabel="Time"
          messageLabel="Project brief"
          submitText="Send enquiry"
          sentText="Enquiry sent. We will reply."
          sendingText="Sending..."
          errorText="Not sent, please try again"
          address=""
          phone="+91 9600371766"
          email="cefabex.cfb@gmail.com"
          hours={[]}
          askTime={false}
        />
      </div>
    </>
  );
}
