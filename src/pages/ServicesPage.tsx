import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import CtaPlusBand from "@/components/sections/statement/CtaPlusBand";

export default function ServicesPage() {
  return (
    <>
      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          headingTag="h1"
          immediateHeading
          className="pt-[clamp(7.5rem,11vw,10.5rem)]"
          title="OUR SERVICES"
          linkText="Enquire now"
          items={[
            {
              title: "SOCIAL MEDIA MANAGEMENT",
              description: "Consistent content planning, community engagement, and platform growth built around your brand voice.",
              facts: [
                "Content calendars & scheduling",
                "Community management & reporting",
                "Reels, stories & campaign planning"
              ],
              imageSrc: "photo://social media content planning on smartphone and laptop",
              imageAlt: "Social media content planning on a smartphone and laptop",
              stripPhotos: [
                { src: "photo://social media content planning on smartphone and laptop", ratio: 1.25 },
                { src: "https://img.b2bpic.net/free-photo/high-angle-hands-holding-smartphone_23-2150671595.jpg", ratio: 1.1 },
                { src: "https://img.b2bpic.net/free-photo/digital-tablet-online-learning_53876-97299.jpg?_wi=2", ratio: 1.2 },
                { src: "https://img.b2bpic.net/free-photo/modern-touch-screen-cell-phone-window-sill_23-2148041867.jpg", ratio: 0.95 }
              ],
              href: "/contact"
            },
            {
              title: "GRAPHIC DESIGN & BRANDING",
              description: "Distinctive visual identities, brand systems, and campaign collateral designed for clarity and recall.",
              facts: [
                "Logo systems & brand guidelines",
                "Marketing decks & social creatives",
                "Print, packaging & digital assets"
              ],
              imageSrc: "photo://graphic designer working on brand identity palette",
              imageAlt: "Graphic designer working on a brand identity color palette",
              stripPhotos: [
                { src: "photo://graphic designer working on brand identity palette", ratio: 1.25 },
                { src: "https://img.b2bpic.net/free-photo/architect-working-house-project-light-table_23-2147953426.jpg", ratio: 1.2 },
                { src: "photo://minimal branding stationery mockup on clean desk", ratio: 1.15 },
                { src: "https://img.b2bpic.net/free-photo/work-space-laptop-blank-screen-wooden-table_93675-128557.jpg", ratio: 1.3 }
              ],
              href: "/contact"
            },
            {
              title: "AI VIDEO CREATION & EDITING",
              description: "High-impact promotional videos, reels, and product stories produced with AI workflows and precision editing.",
              facts: [
                "AI-assisted video production",
                "Motion graphics & short-form edits",
                "Product demos & campaign cuts"
              ],
              imageSrc: "photo://video editor timeline workstation in studio lighting",
              imageAlt: "Video editing timeline workstation in moody studio lighting",
              stripPhotos: [
                { src: "photo://video editor timeline workstation in studio lighting", ratio: 1.3 },
                { src: "photo://filmmaker color grading video footage on monitor", ratio: 1.2 },
                { src: "https://img.b2bpic.net/free-photo/high-angle-man-working-late-night_23-2150280982.jpg?_wi=1", ratio: 1.15 },
                { src: "https://img.b2bpic.net/free-photo/geometric-abstract-background-technology-concept-connecting-dots-design_53876-153353.jpg", ratio: 1.0 }
              ],
              href: "/contact"
            },
            {
              title: "GOOGLE ADS & META ADS",
              description: "Targeted paid acquisition across search and social channels focused on qualified leads and measurable returns.",
              facts: [
                "Search, display & YouTube campaigns",
                "Instagram & Facebook ad funnels",
                "Audience testing & budget pacing"
              ],
              imageSrc: "photo://digital advertising campaign dashboard on laptop screen",
              imageAlt: "Digital advertising campaign dashboard displayed on a laptop screen",
              stripPhotos: [
                { src: "photo://digital advertising campaign dashboard on laptop screen", ratio: 1.25 },
                { src: "https://img.b2bpic.net/free-photo/laptop-with-pie-charts-it-other-papers_1232-1190.jpg", ratio: 1.3 },
                { src: "https://img.b2bpic.net/free-photo/businessman-presenting-invisible-hologram-projecting-from-tablet-advanced-technology_53876-105191.jpg", ratio: 1.2 },
                { src: "https://img.b2bpic.net/free-photo/close-up-hand-using-trackpad_23-2148975585.jpg", ratio: 1.05 }
              ],
              href: "/contact"
            },
            {
              title: "SEO ANALYTICS",
              description: "Technical optimization, search visibility tracking, and data-backed reporting that turn traffic into growth.",
              facts: [
                "On-page & technical SEO audits",
                "Keyword tracking & search insights",
                "Analytics dashboards & monthly reviews"
              ],
              imageSrc: "photo://seo analytics charts and growth report on monitor",
              imageAlt: "SEO analytics charts and traffic growth report on a monitor",
              stripPhotos: [
                { src: "photo://seo analytics charts and growth report on monitor", ratio: 1.25 },
                { src: "https://img.b2bpic.net/free-photo/laptop-with-pie-charts-it-other-papers_1232-1190.jpg", ratio: 1.2 },
                { src: "https://img.b2bpic.net/free-photo/digital-tablet-online-learning_53876-97299.jpg?_wi=2", ratio: 1.15 },
                { src: "https://img.b2bpic.net/free-photo/high-angle-man-working-late-night_23-2150280982.jpg?_wi=1", ratio: 1.3 }
              ],
              href: "/contact"
            },
            {
              title: "WEBSITE DESIGN AND DEVELOPMENT",
              description: "Fast, responsive websites and web applications crafted with modern interfaces and dependable engineering.",
              facts: [
                "Responsive corporate & e-commerce sites",
                "Custom UI/UX & interactive builds",
                "Performance tuning & deployment"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/work-space-laptop-blank-screen-wooden-table_93675-128557.jpg",
              imageAlt: "Clean modern workspace with a laptop on a wooden table",
              stripPhotos: [
                { src: "https://img.b2bpic.net/free-photo/work-space-laptop-blank-screen-wooden-table_93675-128557.jpg", ratio: 1.3 },
                { src: "https://img.b2bpic.net/free-photo/programming-background-with-html_23-2150038852.jpg", ratio: 1.25 },
                { src: "https://img.b2bpic.net/free-photo/close-up-hand-using-trackpad_23-2148975585.jpg", ratio: 1.15 },
                { src: "https://img.b2bpic.net/free-photo/modern-touch-screen-cell-phone-window-sill_23-2148041867.jpg", ratio: 0.9 }
              ],
              href: "/contact"
            },
            {
              title: "AUTOMATED ERP SOLUTIONS",
              description: "Integrated business workflows that connect inventory, billing, operations, and reporting in one unified system.",
              facts: [
                "Custom modules & workflow automation",
                "Inventory, billing & CRM integration",
                "Real-time operational dashboards"
              ],
              imageSrc: "photo://enterprise software workflow dashboard on desktop display",
              imageAlt: "Enterprise resource planning software dashboard on a desktop display",
              stripPhotos: [
                { src: "photo://enterprise software workflow dashboard on desktop display", ratio: 1.3 },
                { src: "https://img.b2bpic.net/free-photo/geometric-abstract-background-technology-concept-connecting-dots-design_53876-153353.jpg", ratio: 1.25 },
                { src: "https://img.b2bpic.net/free-photo/programming-background-with-html_23-2150038852.jpg", ratio: 1.2 },
                { src: "https://img.b2bpic.net/free-photo/businessman-presenting-invisible-hologram-projecting-from-tablet-advanced-technology_53876-105191.jpg", ratio: 1.1 }
              ],
              href: "/contact"
            }
          ]}
        />
      </div>

      <div id="services-cta" data-webild-section="CtaPlusBand" data-webild-section-id="CtaPlusBand-services" data-section="cta">
        <CtaPlusBand
          label="Start building"
          title="Ready to scope your next project?"
          primaryButton={{
            text: "Start Your Project",
            href: "/contact"
          }}
          secondaryButton={{
            text: "Explore solutions",
            href: "/solutions"
          }}
        />
      </div>
    </>
  );
}
