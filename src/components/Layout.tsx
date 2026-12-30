import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import FloodRevealNav from "@/components/showcase/FloodRevealNav";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";
import LoaderHairlineColumnsMedia from "@/components/loaders/LoaderHairlineColumnsMedia";
import PageTransition from "@/components/kit/PageTransition";

export default function Layout() {
  const [startedOnHome] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname === "/" : true,
  );
  const [loaderActive, setLoaderActive] = useState(startedOnHome);
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname !== "/") {
      setLoaderActive(false);
    }
  }, [pathname]);

  const outletContext = useMemo(() => ({ loaderActive }), [loaderActive]);

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="default" data-pattern="none">
      {startedOnHome && (
        <LoaderHairlineColumnsMedia
          brand="©CEFABEX INNOVATIONS"
          onComplete={() => setLoaderActive(false)}
        />
      )}
      <header data-webild-section="Header">
        <FloodRevealNav
          brandName="CEFABEX INNOVATIONS"
          homeHref="/"
          sections={[
            {
              label: "Studio",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-businesswoman-walking-up-stairs_23-2148725187.jpg?_wi=1",
              imagePosition: "50% 30%",
              links: [
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
              ],
            },
            {
              label: "Work",
              imageSrc: "https://img.b2bpic.net/free-photo/robot-style-car-with-joystick_140725-9002.jpg?_wi=1",
              imagePosition: "50% 50%",
              links: [
                { label: "Services", href: "/services" },
                { label: "Solutions", href: "/solutions" },
                { label: "Projects", href: "/projects" },
              ],
            },
            {
              label: "Connect",
              imageSrc: "https://img.b2bpic.net/free-photo/digital-tablet-online-learning_53876-97299.jpg?_wi=1",
              imagePosition: "50% 50%",
              links: [
                { label: "Contact Us", href: "/contact" },
                { label: "Instagram", href: "https://instagram.com/cefabex.cfb" },
                { label: "YouTube", href: "https://youtube.com/@cefabex" },
              ],
            },
          ]}
          cta={{
            label: "Start Your Project",
            href: "/contact",
          }}
          introDelay={startedOnHome ? 1.7 : 0.1}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="default" data-pattern="none">
        <PageTransition outletContext={outletContext} />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterLimeWordmark
          description="Ready to build something concrete? Reach out on WhatsApp or send us your project brief."
          primaryButton={{
            text: "WhatsApp us",
            href: "https://wa.me/919600371766"
          }}
          columns={[
            {
              title: "Pages",
              links: [
                { text: "Home", href: "/" },
                { text: "About Us", href: "/about" },
                { text: "Services", href: "/services" },
                { text: "Solutions", href: "/solutions" },
                { text: "Projects", href: "/projects" },
                { text: "Contact Us", href: "/contact" },
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Instagram (@cefabex.cfb)",
                  href: "https://instagram.com/cefabex.cfb"
                },
                {
                  text: "YouTube",
                  href: "https://youtube.com/@cefabex"
                },
                {
                  text: "cefabex.cfb@gmail.com",
                  href: "mailto:cefabex.cfb@gmail.com"
                },
                {
                  text: "+91 9600371766",
                  href: "tel:+919600371766"
                }
              ]
            }
          ]}
          wordmark="©Cefabex"
          city="Kanyakumari, Tamil Nadu"
          timeZone="Asia/Kolkata"
          copyright="© 2026 CEFABEX INNOVATIONS. All rights reserved."
        />
      </footer>
    </div>
  );
}
