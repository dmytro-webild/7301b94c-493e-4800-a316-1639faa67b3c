import { useEffect, useId, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle, Phone, Youtube } from "lucide-react";
import Reveal from "@/components/kit/Reveal";
import PageHeader from "@/components/ui/PageHeader";
import { useSiteForm } from "@/components/kit/submitForm";
import { COMPANY, SERVICES } from "@/data/siteData";

const SERVICE_OPTIONS = [
  ...SERVICES.map((service) => service.title),
  "General Inquiry",
];

export default function ContactPage() {
  const id = useId();
  const [searchParams] = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const preselectedService = searchParams.get("service") ?? "";
  const [selectedService, setSelectedService] = useState(
    SERVICE_OPTIONS.includes(preselectedService) ? preselectedService : "",
  );

  useEffect(() => {
    if (SERVICE_OPTIONS.includes(preselectedService)) {
      setSelectedService(preselectedService);
    }
  }, [preselectedService]);

  const form = useSiteForm(() => {
    formRef.current?.reset();
    setSelectedService("");
  });

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Start your project."
        description="Tell us what you are building across web, applications, IoT and AI, branding, or IEEE and ATS documentation. Reach us directly or send a brief below."
        meta={COMPANY.tagline}
      />

      <section className="bg-[#FFFFFF] py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Direct Contact Channels */}
            <div className="flex flex-col gap-10 lg:col-span-5">
              <Reveal variant="up">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  Direct Channels
                </p>
                <div className="mt-6 divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
                  <a
                    href={COMPANY.phoneHref}
                    className="group flex items-center justify-between gap-4 py-6 transition-colors hover:bg-[#F5F5F5] sm:px-3"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111]">
                        <Phone className="size-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
                          Phone
                        </p>
                        <p className="mt-1 text-[length:var(--text-body)] font-medium text-[#000000]">
                          {COMPANY.phone}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 text-[#777777] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#000000]" strokeWidth={1.75} aria-hidden="true" />
                  </a>

                  <a
                    href={COMPANY.emailHref}
                    className="group flex items-center justify-between gap-4 py-6 transition-colors hover:bg-[#F5F5F5] sm:px-3"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111]">
                        <Mail className="size-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
                          Email
                        </p>
                        <p className="mt-1 break-all text-[length:var(--text-body)] font-medium text-[#000000]">
                          {COMPANY.email}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 shrink-0 text-[#777777] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#000000]" strokeWidth={1.75} aria-hidden="true" />
                  </a>

                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-6 transition-colors hover:bg-[#F5F5F5] sm:px-3"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111]">
                        <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
                          WhatsApp
                        </p>
                        <p className="mt-1 text-[length:var(--text-body)] font-medium text-[#000000]">
                          {COMPANY.phone}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 text-[#777777] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#000000]" strokeWidth={1.75} aria-hidden="true" />
                  </a>

                  <a
                    href={COMPANY.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-6 transition-colors hover:bg-[#F5F5F5] sm:px-3"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111]">
                        <Instagram className="size-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
                          Instagram
                        </p>
                        <p className="mt-1 text-[length:var(--text-body)] font-medium text-[#000000]">
                          {COMPANY.instagramHandle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 text-[#777777] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#000000]" strokeWidth={1.75} aria-hidden="true" />
                  </a>

                  <a
                    href={COMPANY.youtubeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-6 transition-colors hover:bg-[#F5F5F5] sm:px-3"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111]">
                        <Youtube className="size-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
                          YouTube
                        </p>
                        <p className="mt-1 text-[length:var(--text-body)] font-medium text-[#000000]">
                          {COMPANY.youtubeName}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 text-[#777777] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#000000]" strokeWidth={1.75} aria-hidden="true" />
                  </a>

                  <div className="flex items-center gap-4 py-6 sm:px-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111]">
                      <MapPin className="size-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
                        Location
                      </p>
                      <p className="mt-1 text-[length:var(--text-body)] font-medium text-[#000000]">
                        {COMPANY.location}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal variant="up" delay={0.1} className="rounded-[var(--radius-card)] border border-[#E5E5E5] bg-[#F5F5F5] p-6 lg:p-8">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  Working With CEFABEX
                </p>
                <p className="mt-3 text-[length:var(--text-small)] leading-relaxed text-[#222222]">
                  Whether you are a startup scoping an MVP, a business modernizing your digital presence, or an institution/student needing IoT, AI, IEEE, or ATS support, share your requirements and we will follow up to align on scope and next steps.
                </p>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary mt-6 h-11 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </Reveal>
            </div>

            {/* Contact Form */}
            <Reveal variant="up" delay={0.08} className="lg:col-span-7">
              <form
                ref={formRef}
                onSubmit={form.onSubmit}
                className="flex flex-col gap-6 rounded-[var(--radius-card)] border border-[#E5E5E5] bg-[#F5F5F5] p-6 sm:p-8 lg:p-10"
              >
                {form.honeypot}

                <div>
                  <h2 className="text-[length:var(--text-h2)] font-medium tracking-[-0.025em] text-[#000000]">
                    Project Inquiry
                  </h2>
                  <p className="mt-2 text-[length:var(--text-small)] text-[#777777]">
                    Fields marked with an asterisk are required.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor={`${id}-name`} className="text-[length:var(--text-small)] font-medium text-[#111111]">
                      Name *
                    </label>
                    <input
                      id={`${id}-name`}
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      className="h-12 w-full rounded-[var(--radius-button)] border border-[#E5E5E5] bg-[#FFFFFF] px-4 text-[length:var(--text-body)] text-[#111111] outline-none transition-colors placeholder:text-[#777777]/70 focus:border-[#000000]"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor={`${id}-email`} className="text-[length:var(--text-small)] font-medium text-[#111111]">
                      Email *
                    </label>
                    <input
                      id={`${id}-email`}
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder=""
                      className="h-12 w-full rounded-[var(--radius-button)] border border-[#E5E5E5] bg-[#FFFFFF] px-4 text-[length:var(--text-body)] text-[#111111] outline-none transition-colors placeholder:text-[#777777]/70 focus:border-[#000000]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor={`${id}-phone`} className="text-[length:var(--text-small)] font-medium text-[#111111]">
                      Phone
                    </label>
                    <input
                      id={`${id}-phone`}
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder=""
                      className="h-12 w-full rounded-[var(--radius-button)] border border-[#E5E5E5] bg-[#FFFFFF] px-4 text-[length:var(--text-body)] text-[#111111] outline-none transition-colors placeholder:text-[#777777]/70 focus:border-[#000000]"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor={`${id}-service`} className="text-[length:var(--text-small)] font-medium text-[#111111]">
                      Service *
                    </label>
                    <select
                      id={`${id}-service`}
                      name="service"
                      required
                      value={selectedService}
                      onChange={(event) => setSelectedService(event.target.value)}
                      className="h-12 w-full rounded-[var(--radius-button)] border border-[#E5E5E5] bg-[#FFFFFF] px-4 text-[length:var(--text-body)] text-[#111111] outline-none transition-colors focus:border-[#000000]"
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor={`${id}-message`} className="text-[length:var(--text-small)] font-medium text-[#111111]">
                    Message *
                  </label>
                  <textarea
                    id={`${id}-message`}
                    name="message"
                    rows={5}
                    required
                    placeholder="Briefly describe your idea, goals, or requirements."
                    className="min-h-[9rem] w-full resize-y rounded-[var(--radius-button)] border border-[#E5E5E5] bg-[#FFFFFF] px-4 py-3 text-[length:var(--text-body)] text-[#111111] outline-none transition-colors placeholder:text-[#777777]/70 focus:border-[#000000]"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={form.sending || form.sent}
                    className="btn-primary h-12 w-full rounded-[var(--radius-button)] px-6 text-[length:var(--text-small)]"
                  >
                    {form.sending
                      ? "Sending..."
                      : form.sent
                        ? "Message Sent"
                        : form.failed
                          ? "Try Sending Again"
                          : "Send Project Inquiry"}
                  </button>

                  <p
                    aria-live="polite"
                    className={`text-center text-[length:var(--text-small)] ${
                      form.failed ? "text-[#111111]" : "text-[#777777]"
                    }`}
                  >
                    {form.sent
                      ? "Thank you. Your inquiry has been sent to our team."
                      : form.failed
                        ? form.error || "Unable to send your message right now. Please try again or reach us via email or WhatsApp."
                        : `Messages go directly to ${COMPANY.email}.`}
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
