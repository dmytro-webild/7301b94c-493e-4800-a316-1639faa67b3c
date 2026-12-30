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
              imageSrc: "https://img.b2bpic.net/free-photo/casually-dressed-unrecognizable-man-using-smartphone-work-office_1098-20449.jpg",
              imageAlt: "person planning social media on smartphone",
              stripPhotos: [
                { src: "https://img.b2bpic.net/free-photo/handsome-bearded-male-drinks-coffee-while-using-laptop-cafe_613910-11988.jpg", ratio: 1.25 },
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
              imageSrc: "https://img.b2bpic.net/free-photo/male-graphic-designer-with-graphics-tablet_1170-851.jpg",
              imageAlt: "graphic designer choosing color palette",
              stripPhotos: [
                { src: "https://img.b2bpic.net/free-photo/still-life-fashion-designer-s-office_23-2150543679.jpg", ratio: 1.25 },
                { src: "https://img.b2bpic.net/free-photo/architect-working-house-project-light-table_23-2147953426.jpg", ratio: 1.2 },
                { src: "https://img.b2bpic.net/free-photo/kraft-paper-office-supplies_23-2147788356.jpg", ratio: 1.15 },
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
              imageSrc: "https://img.b2bpic.net/free-photo/videographer-operating-computer-editing-systems-equipment_482257-121749.jpg",
              imageAlt: "video editor working at studio workstation",
              stripPhotos: [
                { src: "https://img.b2bpic.net/free-photo/videographer-recording-tutorial-using-smartphone-selfie-camera-talking-about-elevating-video-quality-with-skillful-editing-techniques-influencer-films-post-production-guide-with-phone-pov-shot_482257-73772.jpg", ratio: 1.3 },
                { src: "https://img.b2bpic.net/free-photo/african-american-it-expert-using-ai-technology-generate-realistic-images-from-text-prompts-young_482257-135651.jpg", ratio: 1.2 },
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
              imageSrc: "https://img.b2bpic.net/free-photo/vacant-table-with-computer-research_482257-119212.jpg",
              imageAlt: "digital advertising dashboard on laptop screen",
              stripPhotos: [
                { src: "https://img.b2bpic.net/free-photo/laptop-with-growing-charts-office-desk_23-2152020635.jpg", ratio: 1.25 },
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
              imageSrc: "https://img.b2bpic.net/free-photo/woman-listening-businessman-office_482257-119431.jpg",
              imageAlt: "seo analytics charts on computer monitor",
              stripPhotos: [
                { src: "https://img.b2bpic.net/free-photo/close-up-laptop-running-data-insights-empty-dark-office-late-night_482257-130090.jpg", ratio: 1.25 },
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
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-woman-sitting-office-desk-solving-tasks-job-shift_482257-126625.jpg",
              imageAlt: "enterprise software workflow on desktop display",
              stripPhotos: [
                { src: "https://img.b2bpic.net/free-photo/financial-broker-analyzing-stock-trade-market-computer-using-exchange-hedge-fund-statistics-create-investment-profit-entrepreneur-working-with-forex-real-time-sales-trend-handheld-shot_482257-40951.jpg", ratio: 1.3 },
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
