import Reveal from "@/components/kit/Reveal";
import PageHeader from "@/components/ui/PageHeader";
import ParallaxImage from "@/components/ui/ParallaxImage";
import CtaBanner from "@/components/ui/CtaBanner";
import { ABOUT_HERO_IMAGE, COMPANY, FOUNDER, JOURNEY, TEAM, VALUES } from "@/data/siteData";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About CEFABEX INNOVATIONS"
        title="Built on curiosity. Defined by execution."
        description="Established in 2024, CEFABEX INNOVATIONS brings software, hardware, AI, branding, and technical research together to turn potential into dependable reality."
        meta="Established 2024"
      />

      {/* Story + Architectural Parallax */}
      <section className="bg-[#FFFFFF] py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          <ParallaxImage
            src={ABOUT_HERO_IMAGE.src}
            alt={ABOUT_HERO_IMAGE.alt}
            priority
            offset={36}
            className="aspect-[16/9] w-full rounded-[var(--radius-image)] border border-[#E5E5E5] lg:aspect-[21/9]"
          />

          <div className="mt-16 grid grid-cols-1 gap-8 lg:mt-20 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <Reveal variant="fade">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  Our Story
                </p>
              </Reveal>
            </div>
            <div className="flex flex-col gap-6 lg:col-span-8">
              <Reveal
                as="h2"
                words="One multidisciplinary partner instead of fragmented vendors."
                stagger={0.035}
                className="text-[length:var(--text-h2)] font-medium leading-[1.15] tracking-[-0.025em] text-[#000000]"
              />
              <Reveal variant="up" delay={0.1}>
                <p className="text-[length:var(--text-body-lg)] leading-relaxed text-[#777777]">
                  Too many promising ideas lose momentum when hardware teams, software developers, researchers, and brand designers work in isolated silos. CEFABEX INNOVATIONS was established to solve that gap—offering disciplined engineering and visual communication under one roof.
                </p>
              </Reveal>
              <Reveal variant="up" delay={0.16}>
                <p className="text-[length:var(--text-body)] leading-relaxed text-[#777777]">
                  From our earliest queue-management application to autonomous IoT robotics, assistive mobility hardware, applied AI/ML and patent research, environmental software platforms, and global web commerce, every milestone has sharpened our commitment to clarity, reliability, and practical impact.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Founder Section */}
      <section
        id="founder"
        data-section="founder"
        data-webild-section="Founder"
        className="border-t border-[#E5E5E5] bg-[#F5F5F5] py-[var(--section-space)]"
      >
        <div className="mx-auto w-[var(--container)]">
          <div className="flex flex-col gap-10 lg:gap-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-6">
                <Reveal variant="fade">
                  <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                    Founder
                  </p>
                </Reveal>
                <Reveal
                  as="h2"
                  words={FOUNDER.name}
                  stagger={0.04}
                  className="mt-4 text-[length:var(--text-h1)] font-medium tracking-[-0.03em] text-[#000000]"
                />
              </div>

              <Reveal variant="up" delay={0.1} className="grid grid-cols-1 gap-6 border-t border-[#E5E5E5] pt-6 sm:grid-cols-2 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <div>
                  <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                    Role
                  </p>
                  <p className="mt-2 text-[length:var(--text-body)] font-medium text-[#111111]">
                    {FOUNDER.role}
                  </p>
                  <p className="mt-1 text-[length:var(--text-small)] text-[#777777]">
                    {COMPANY.name}
                  </p>
                </div>
                <div>
                  <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                    Focus
                  </p>
                  <p className="mt-2 text-[length:var(--text-body)] font-medium text-[#111111]">
                    {FOUNDER.focus}
                  </p>
                  <p className="mt-1 text-[length:var(--text-small)] text-[#777777]">
                    {COMPANY.location}
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal variant="up" delay={0.14}>
              <div className="overflow-hidden rounded-[var(--radius-image)] border border-[#E5E5E5] bg-[#FFFFFF]">
                <img
                  src={FOUNDER.photoSrc}
                  alt={FOUNDER.photoAlt}
                  className="block h-auto w-full object-contain"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="border-t border-[#E5E5E5] bg-[#FFFFFF] py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 gap-8 border-b border-[#E5E5E5] pb-16 md:grid-cols-2 lg:gap-12">
            <Reveal variant="up" className="rounded-[var(--radius-card)] border border-[#E5E5E5] bg-[#F5F5F5] p-8 lg:p-10">
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                Vision
              </p>
              <h2 className="mt-4 text-[length:var(--text-h2)] font-medium tracking-[-0.025em] text-[#000000]">
                Make ambitious technology accessible, dependable, and enduring.
              </h2>
              <p className="mt-4 text-[length:var(--text-body)] leading-relaxed text-[#777777]">
                To be a trusted global multidisciplinary technology partner where startups, enterprises, and institutions transform ideas into well-engineered real-world systems.
              </p>
            </Reveal>

            <Reveal variant="up" delay={0.08} className="rounded-[var(--radius-card)] border border-[#E5E5E5] bg-[#F5F5F5] p-8 lg:p-10">
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                Mission
              </p>
              <h2 className="mt-4 text-[length:var(--text-h2)] font-medium tracking-[-0.025em] text-[#000000]">
                BUILD. REACH. GROW.
              </h2>
              <p className="mt-4 text-[length:var(--text-body)] leading-relaxed text-[#777777]">
                To design, engineer, and communicate solutions with precision—uniting web and app engineering, IoT and AI innovation, cohesive branding, and rigorous technical documentation.
              </p>
            </Reveal>
          </div>

          <div className="mt-16">
            <Reveal variant="fade">
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                Core Values
              </p>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {VALUES.map((value, index) => (
                <Reveal
                  key={value.number}
                  variant="up"
                  delay={index * 0.06}
                  className="border-t border-[#111111] pt-5"
                >
                  <span className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] text-[#777777]">
                    {value.number}
                  </span>
                  <h3 className="mt-3 text-[length:var(--text-h3)] font-medium text-[#000000]">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-[length:var(--text-small)] leading-relaxed text-[#777777]">
                    {value.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7-Stage Journey */}
      <section className="border-t border-[#E5E5E5] bg-[#F5F5F5] py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          <div className="max-w-[38rem]">
            <Reveal variant="fade">
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                Our Journey
              </p>
            </Reveal>
            <Reveal
              as="h2"
              words="Seven stages of evolution."
              stagger={0.045}
              className="mt-4 text-[length:var(--text-h1)] font-medium tracking-[-0.03em] text-[#000000]"
            />
          </div>

          <ol className="mt-14 divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
            {JOURNEY.map((stage, index) => (
              <li key={stage.step}>
                <Reveal
                  variant="up"
                  delay={Math.min(index * 0.05, 0.3)}
                  className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8 lg:py-10"
                >
                  <div className="flex items-center gap-4 md:col-span-3">
                    <span className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] text-[#000000]">
                      {stage.step}
                    </span>
                    <span className="h-px w-8 bg-[#E5E5E5]" aria-hidden="true" />
                    <span className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                      {stage.era}
                    </span>
                  </div>
                  <h3 className="text-[length:var(--text-h3)] font-medium tracking-[-0.02em] text-[#000000] md:col-span-4">
                    {stage.title}
                  </h3>
                  <p className="text-[length:var(--text-body)] leading-relaxed text-[#777777] md:col-span-5">
                    {stage.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team Section */}
      <section className="border-t border-[#E5E5E5] bg-[#FFFFFF] py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          <div className="max-w-[40rem]">
            <Reveal variant="fade">
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                Leadership & Team
              </p>
            </Reveal>
            <Reveal
              as="h2"
              words="The people building CEFABEX."
              stagger={0.045}
              className="mt-4 text-[length:var(--text-h1)] font-medium tracking-[-0.03em] text-[#000000]"
            />
            <Reveal variant="up" delay={0.1}>
              <p className="mt-4 text-[length:var(--text-body)] leading-relaxed text-[#777777]">
                Engineers, AI researchers, developers, marketers, and designers working closely across every engagement.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member, index) => (
              <Reveal
                key={member.name}
                variant="up"
                delay={(index % 4) * 0.06}
                className="flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-[#E5E5E5] bg-[#F5F5F5] p-6 transition-colors duration-300 hover:border-[#111111]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    aria-hidden="true"
                    className="flex size-12 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF] font-[family-name:var(--font-heading)] text-[0.9rem] font-medium tracking-[0.04em] text-[#111111]"
                  >
                    {member.initials}
                  </div>
                  <span className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-10">
                  <h3 className="text-[length:var(--text-h3)] font-medium tracking-[-0.02em] text-[#000000]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-[length:var(--text-small)] font-medium text-[#222222]">
                    {member.role}
                  </p>
                  <p className="mt-2 border-t border-[#E5E5E5] pt-2 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
                    {member.focus}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner surface="muted" />
    </>
  );
}
