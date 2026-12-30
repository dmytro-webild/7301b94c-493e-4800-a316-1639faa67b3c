import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import TeamSpotlightGrid from "@/components/sections/team/TeamSpotlightGrid";

export default function AboutPage() {
  return (
    <>
      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          headingTag="h1"
          immediateHeading
          className="pt-[clamp(4.5rem,7vw,6rem)]"
          label="About Cefabex"
          title="Built to turn complex problems into working systems, Cefabex Innovations unites software engineering, embedded hardware, AI, and digital growth under Fathima Rahna R, S. Kamalesh, and Siva Sai."
          button={{
            text: "Explore services",
            href: "/services"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/side-view-businesswoman-walking-up-stairs_23-2148725187.jpg?_wi=2"
          imageAlt="Side view businesswoman walking up the stairs"
        />
      </div>

      <div id="team" data-webild-section="TeamSpotlightGrid" data-webild-section-id="TeamSpotlightGrid-1" data-section="team">
        <TeamSpotlightGrid
          label="Our team"
          title="The people behind Cefabex"
          description="Engineering, hardware, AI, and operations working together to turn ambitious briefs into reliable systems."
          founder={{
            badge: "Founder",
            name: "Fathima Rahna R",
            role: "Founder & Managing Director",
            focusLabel: "Focus",
            focus: "Business Development & Operations",
            imageSrc: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798629157178-mks1safc.jpg",
            imageAlt: "Fathima Rahna R, Founder and Managing Director of Cefabex Innovations",
            objectPosition: "50% 15%"
          }}
          members={[
            {
              name: "Team Member",
              role: "Cefabex Innovations",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798629157175-ro48et0p.jpg",
              imageAlt: "Cefabex Innovations team member in a navy suit outdoors",
              objectPosition: "50% 26%"
            },
            {
              name: "Team Member",
              role: "Cefabex Innovations",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798629157176-km3022k0.jpg",
              imageAlt: "Cefabex Innovations team member in a white embroidered top",
              objectPosition: "50% 14%"
            },
            {
              name: "Team Member",
              role: "Cefabex Innovations",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798629157177-xuq1ru66.jpg",
              imageAlt: "Cefabex Innovations team member wearing glasses in a black blazer",
              objectPosition: "50% 10%"
            }
          ]}
          groupPhoto={{
            label: "Core team",
            title: "One multidisciplinary team from brief to launch",
            description: "Software engineers, embedded hardware builders, AI specialists, and digital strategists collaborating across every Cefabex build.",
            imageSrc: "https://storage.googleapis.com/webild/users/user_3O5kXIYlxvcRU0AG7VqhwAFBLnh/uploaded-1798629157177-szwsg5d1.jpg",
            imageAlt: "Three Cefabex Innovations team members in navy blazers seated together",
            objectPosition: "50% 50%"
          }}
        />
      </div>
    </>
  );
}
