import { Outlet } from "react-router-dom";
import FloodRevealNav from "@/components/showcase/FloodRevealNav";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <FloodRevealNav
          brandName="CEFABEX INNOVATIONS"
          homeHref="#hero"
          sections={[
            {
              label: "Studio",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-businesswoman-walking-up-stairs_23-2148725187.jpg?_wi=1",
              imagePosition: "50% 30%",
              links: [
                { label: "Home", href: "#hero" },
                { label: "About", href: "#about" },
                { label: "Achievements", href: "#metrics" },
                { label: "Team", href: "#team" },
              ],
            },
            {
              label: "Work",
              imageSrc: "https://img.b2bpic.net/free-photo/robot-style-car-with-joystick_140725-9002.jpg?_wi=1",
              imagePosition: "50% 50%",
              links: [
                { label: "Services", href: "#services" },
                { label: "Portfolio", href: "#gallery" },
                { label: "Process", href: "#process" },
              ],
            },
            {
              label: "Connect",
              imageSrc: "https://img.b2bpic.net/free-photo/digital-tablet-online-learning_53876-97299.jpg?_wi=1",
              imagePosition: "50% 50%",
              links: [
                { label: "Contact", href: "#contact-visit-columns" },
                { label: "Instagram", href: "https://instagram.com/cefabex.cfb" },
                { label: "YouTube", href: "https://youtube.com/@cefabex" },
              ],
            },
          ]}
          cta={{
            label: "Start Your Project",
            href: "#contact-visit-columns",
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
                  href: "#gallery"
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
