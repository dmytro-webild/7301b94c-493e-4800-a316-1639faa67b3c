import { Outlet } from "react-router-dom";
import NavbarHairline from "@/components/navbars/NavbarHairline";
import FooterQuietColumns from "@/components/sections/footer/FooterQuietColumns";
import { Hexagon, Terminal } from "lucide-react";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairline
          brand="CEFABEX INNOVATIONS"
          logoIcon={Hexagon}
          navItems={[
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
              href: "#product"
            },
            {
              name: "Achievements",
              href: "#features"
            }
          ]}
          primaryButton={{
            text: "Start Your Project",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterQuietColumns
          brand="CEFABEX INNOVATIONS"
          brandIcon={Terminal}
          description="Global technology partner specializing in hardware, software, AI, and multidisciplinary digital innovation solutions."
          columns={[
            {
              title: "Company",
              items: [
                {
                  label: "About Us",
                  href: "#about"
                },
                {
                  label: "Services",
                  href: "#services"
                },
                {
                  label: "Innovations",
                  href: "#features"
                },
                {
                  label: "Testimonials",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Capabilities",
              items: [
                {
                  label: "IoT & AI Systems",
                  href: "#services"
                },
                {
                  label: "Web & Mobile Platforms",
                  href: "#product"
                },
                {
                  label: "Hardware Engineering",
                  href: "#services"
                },
                {
                  label: "Branding & Digital Marketing",
                  href: "#services"
                }
              ]
            },
            {
              title: "Connect",
              items: [
                {
                  label: "Start Your Project",
                  href: "#contact"
                },
                {
                  label: "Email Us",
                  href: "#contact"
                },
                {
                  label: "LinkedIn",
                  href: "#"
                },
                {
                  label: "Twitter",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 CEFABEX INNOVATIONS. All rights reserved."
        />
      </footer>
    </div>
  );
}
