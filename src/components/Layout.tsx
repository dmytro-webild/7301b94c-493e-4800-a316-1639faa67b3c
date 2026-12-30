import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="CEFABEX INNOVATIONS"
          navItems={[
            {
              name: "Home",
              href: "#hero"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Portfolio",
              href: "#gallery"
            },
            {
              name: "Process",
              href: "#process"
            },
            {
              name: "Achievements",
              href: "#metrics"
            },
            {
              name: "Team",
              href: "#team"
            }
          ]}
          primaryButton={{
            text: "Start Your Project",
            href: "#contact-visit-columns"
          }}
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="default" data-pattern="none">
        <Outlet />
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
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "About",
                  href: "#about"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Portfolio",
                  href: "#cta"
                },
                {
                  text: "Process",
                  href: "#process"
                },
                {
                  text: "Achievements",
                  href: "#metrics"
                },
                {
                  text: "Team",
                  href: "#team"
                },
                {
                  text: "Contact",
                  href: "#contact-visit-columns"
                }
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
