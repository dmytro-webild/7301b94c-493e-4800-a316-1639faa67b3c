import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import HeroColumnGridMedia from "@/components/sections/hero/HeroColumnGridMedia";
import MetricsRingPanel from "@/components/sections/metrics/MetricsRingPanel";
import CtaPlusBand from "@/components/sections/statement/CtaPlusBand";

export default function HomePage() {
  const outletContext = useOutletContext<{ loaderActive?: boolean } | null>();
  const [introDelay] = useState(() => (outletContext?.loaderActive ? 1.7 : 0.2));

  return (
    <>
      <div id="hero" data-webild-section="HeroColumnGridMedia" data-webild-section-id="HeroColumnGridMedia-1" data-section="hero" data-scene>
        <HeroColumnGridMedia
          videoSrc="https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/generated/videos/first-build-7301b94c-493e-4800-a316-1639faa67b3c-1798628750726.mp4"
          title="Ideas Have Potential. We Make Them Reality."
          description="BUILD. REACH. GROW. Software, IoT, and AI systems engineered to turn ambitious concepts into reliable global products."
          primaryButton={{
            text: "Start Your Project",
            href: "/contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/digital-tablet-online-learning_53876-97299.jpg?_wi=1"
          imageAlt="digital tablet showing global data"
          introDelay={introDelay}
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

      <div id="cta" data-webild-section="CtaPlusBand" data-webild-section-id="CtaPlusBand-1" data-section="cta">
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
