import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type FounderMember = {
  badge?: string;
  name: string;
  role: string;
  focusLabel?: string;
  focus?: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
};

export type TeamMember = {
  name: string;
  role?: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
};

export type TeamGroupPhoto = {
  label?: string;
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
};

type TeamSpotlightGridProps = {
  label?: string;
  title?: string;
  description?: string;
  founder: FounderMember;
  members?: TeamMember[];
  groupPhoto?: TeamGroupPhoto;
  ariaLabel?: string;
  className?: string;
};

const STRIPS = [0, 1, 2, 3];
const pad = (value: number) => String(value).padStart(2, "0");

const RevealFrame = ({
  src,
  alt,
  objectPosition = "50% 15%",
  aspectClassName = "aspect-[4/5]",
  delay = 0,
  reduce,
  className,
}: {
  src: string;
  alt: string;
  objectPosition?: string;
  aspectClassName?: string;
  delay?: number;
  reduce: boolean;
  className?: string;
}) => {
  const kit = useKitMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const ready = useImageReady(ref, inView);

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : "hidden"}
      animate={reduce || (inView && ready) ? "shown" : "hidden"}
      className={cn("relative w-full overflow-hidden bg-muted", aspectClassName, className)}
    >
      <motion.div
        variants={{
          hidden: { scale: 1.07 },
          shown: { scale: 1, transition: { duration: kit.slow, ease: kit.ease, delay } },
        }}
        className="size-full"
      >
        <MotionMedia
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          style={{ objectPosition }}
          className="size-full object-cover transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out)] group-hover:scale-[1.03]"
        />
      </motion.div>
      {!reduce && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-4">
          {STRIPS.map((strip) => (
            <motion.div
              key={strip}
              variants={{
                hidden: { scaleY: 1 },
                shown: {
                  scaleY: 0,
                  transition: { duration: kit.base, ease: kit.easeInOut, delay: delay + strip * 0.06 },
                },
              }}
              className="h-full origin-top bg-card"
            />
          ))}
        </div>
      )}
    </motion.div>
  );
};

const TeamSpotlightGrid = ({
  label = "Our team",
  title = "The people behind Cefabex",
  description,
  founder,
  members = [],
  groupPhoto,
  ariaLabel,
  className,
}: TeamSpotlightGridProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();

  return (
    <section
      aria-label={ariaLabel ?? title ?? "Team"}
      className={cn("relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        <div className="flex flex-col items-start gap-[clamp(1rem,1.6vw,1.5rem)] lg:flex-row lg:items-end lg:justify-between">
          <div className="flex w-full min-w-0 flex-col items-start gap-[clamp(1rem,1.6vw,1.5rem)]">
            {label && (
              <motion.div
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: kit.fast, ease: kit.easeInOut }}
                className="origin-left bg-primary px-[0.5rem] py-[0.25rem] text-primary-foreground"
              >
                <motion.p
                  initial={reduce ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.fast, delay: kit.fast }}
                  className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase"
                >
                  {label}
                </motion.p>
              </motion.div>
            )}
            {title && (
              <MaskedLineReveal
                tag="h2"
                text={title}
                stagger={0.05}
                duration={kit.base}
                ease={kit.ease}
                className="max-w-[16em] text-balance text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
              />
            )}
          </div>
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: "1rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
              className="max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground lg:max-w-[24rem]"
            >
              {description}
            </motion.p>
          )}
        </div>

        <motion.article
          initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: kit.base, ease: kit.ease }}
          className="kit-card group grid grid-cols-1 overflow-hidden border border-border lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <RevealFrame
              src={founder.imageSrc}
              alt={founder.imageAlt}
              objectPosition={founder.objectPosition ?? "50% 15%"}
              aspectClassName="aspect-[4/5]"
              reduce={reduce}
            />
          </div>
          <div className="flex min-w-0 flex-col justify-between gap-[2rem] p-[clamp(1.5rem,3.5vw,3.5rem)] lg:col-span-7">
            <div className="flex flex-col items-start gap-[1.25rem]">
              <p className="inline-block bg-primary px-[0.5rem] py-[0.25rem] font-mono text-[length:var(--text-label)] uppercase leading-none text-primary-foreground">
                {founder.badge ?? "Founder"}
              </p>
              <div className="flex flex-col gap-[0.625rem]">
                <h3 className="text-balance text-[length:var(--text-h2)] leading-[1.08] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
                  {founder.name}
                </h3>
                <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.4] text-muted-foreground">
                  {founder.role}
                </p>
              </div>
            </div>
            {founder.focus && (
              <div className="flex flex-col gap-[0.5rem] border-t border-border pt-[1.25rem]">
                <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] text-muted-foreground">
                  {founder.focusLabel ?? "Focus"}
                </p>
                <p className="text-balance text-[length:var(--text-body-lg)] leading-[1.3] tracking-[-0.02em] text-foreground [font-family:var(--font-heading)]">
                  {founder.focus}
                </p>
              </div>
            )}
          </div>
        </motion.article>

        {members.length > 0 && (
          <ul className="grid grid-cols-1 gap-[0.5rem] sm:grid-cols-2 lg:grid-cols-3">
            {members.map((member, index) => (
              <motion.li
                key={member.imageSrc}
                initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: kit.base, ease: kit.ease, delay: (index % 3) * 0.08 }}
                className="kit-card group flex flex-col overflow-hidden border border-border"
              >
                <RevealFrame
                  src={member.imageSrc}
                  alt={member.imageAlt}
                  objectPosition={member.objectPosition ?? "50% 15%"}
                  aspectClassName="aspect-[4/5]"
                  delay={(index % 3) * 0.06}
                  reduce={reduce}
                />
                <div className="flex items-start justify-between gap-[1rem] border-t border-border px-[1.25rem] py-[1rem]">
                  <div className="flex min-w-0 flex-col gap-[0.25rem]">
                    <h3 className="text-balance text-[length:var(--text-body-lg)] leading-[1.25] tracking-[-0.03em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
                      {member.name}
                    </h3>
                    {member.role && (
                      <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] text-muted-foreground">
                        {member.role}
                      </p>
                    )}
                  </div>
                  <p
                    aria-hidden="true"
                    className="shrink-0 pt-[0.15rem] font-mono text-[length:var(--text-label)] tabular-nums text-muted-foreground"
                  >
                    {pad(index + 1)}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        )}

        {groupPhoto && (
          <motion.article
            initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: kit.base, ease: kit.ease }}
            className="kit-card group grid grid-cols-1 overflow-hidden border border-border lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <RevealFrame
                src={groupPhoto.imageSrc}
                alt={groupPhoto.imageAlt}
                objectPosition={groupPhoto.objectPosition ?? "50% 50%"}
                aspectClassName="aspect-[11/10]"
                reduce={reduce}
              />
            </div>
            <div className="flex min-w-0 flex-col justify-between gap-[2rem] p-[clamp(1.5rem,3.5vw,3rem)] lg:col-span-5">
              {groupPhoto.label && (
                <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.2] text-muted-foreground">
                  {groupPhoto.label}
                </p>
              )}
              <div className="flex flex-col gap-[0.875rem]">
                <h3 className="text-balance text-[length:var(--text-h3)] leading-[1.15] tracking-[-0.03em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
                  {groupPhoto.title}
                </h3>
                {groupPhoto.description && (
                  <p className="text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                    {groupPhoto.description}
                  </p>
                )}
              </div>
            </div>
          </motion.article>
        )}
      </div>
    </section>
  );
};

export default TeamSpotlightGrid;
