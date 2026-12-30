import ProcessDottedSteps from "@/components/sections/features/ProcessDottedSteps";
import CtaPlusBand from "@/components/sections/statement/CtaPlusBand";

export default function SolutionsPage() {
  return (
    <>
      <div id="process" data-webild-section="ProcessDottedSteps" data-webild-section-id="ProcessDottedSteps-1" data-section="process">
        <ProcessDottedSteps
          headingTag="h1"
          immediateHeading
          className="pt-[clamp(7.5rem,11vw,10.5rem)]"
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

      <div id="solutions-cta" data-webild-section="CtaPlusBand" data-webild-section-id="CtaPlusBand-solutions" data-section="cta">
        <CtaPlusBand
          label="Selected work"
          title="Real systems across software and hardware"
          primaryButton={{
            text: "Start Your Project",
            href: "/contact"
          }}
          secondaryButton={{
            text: "View our work",
            href: "/projects"
          }}
        />
      </div>
    </>
  );
}
