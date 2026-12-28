import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { COMPANY, NAV_ITEMS, SERVICES } from "@/data/siteData";

export default function SiteFooter() {
  return (
    <footer
      data-webild-section="Footer"
      id="footer"
      data-section="footer"
      className="bg-[#000000] text-[#FFFFFF]"
    >
      <div className="mx-auto w-[var(--container)] pt-20 pb-12 lg:pt-24 lg:pb-14">
        <div className="grid grid-cols-1 gap-14 border-b border-[#222222] pb-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="CEFABEX INNOVATIONS Home" className="inline-block bg-transparent">
              <img
                src={COMPANY.fullLogoSrc}
                alt="CEFABEX INNOVATIONS logo"
                className="h-auto w-44 max-w-full bg-transparent object-contain sm:w-52"
              />
            </Link>
            <p className="mt-5 text-[length:var(--text-label)] font-medium uppercase tracking-[0.14em] text-[#FFFFFF]">
              {COMPANY.tagline}
            </p>
            <p className="mt-4 max-w-[24rem] text-[length:var(--text-small)] leading-relaxed text-[#777777]">
              Multidisciplinary technology partner delivering web platforms, custom applications, IoT and AI systems, branding, and technical documentation.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                Company
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[length:var(--text-small)] text-[#E5E5E5] transition-colors duration-200 hover:text-[#FFFFFF]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                Services
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="text-[length:var(--text-small)] text-[#E5E5E5] transition-colors duration-200 hover:text-[#FFFFFF]"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                Contact
              </h3>
              <ul className="mt-5 flex flex-col gap-3 text-[length:var(--text-small)]">
                <li>
                  <a href={COMPANY.phoneHref} className="text-[#E5E5E5] transition-colors duration-200 hover:text-[#FFFFFF]">
                    {COMPANY.phone}
                  </a>
                </li>
                <li>
                  <a href={COMPANY.emailHref} className="break-all text-[#E5E5E5] transition-colors duration-200 hover:text-[#FFFFFF]">
                    {COMPANY.email}
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#E5E5E5] transition-colors duration-200 hover:text-[#FFFFFF]"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#E5E5E5] transition-colors duration-200 hover:text-[#FFFFFF]"
                  >
                    <span>Instagram {COMPANY.instagramHandle}</span>
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY.youtubeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#E5E5E5] transition-colors duration-200 hover:text-[#FFFFFF]"
                  >
                    <span>YouTube: {COMPANY.youtubeName}</span>
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </li>
                <li className="text-[#777777]">{COMPANY.location}</li>
                <li className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 rounded-[var(--radius-button)] border border-[#222222] bg-[#111111] px-4 py-2.5 text-[length:var(--text-small)] font-medium text-[#FFFFFF] transition-colors duration-200 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000]"
                  >
                    <span>Start Your Project</span>
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-[length:var(--text-small)] text-[#777777] sm:flex-row sm:items-center">
          <p>{COMPANY.copyright}</p>
          <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
            {COMPANY.location} · Est. {COMPANY.foundedYear}
          </p>
        </div>
      </div>
    </footer>
  );
}
