import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";

export default function ProjectsPage() {
  return (
    <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
      <GalleryProjectTrack
        headingTag="h1"
        immediateHeading
        className="pt-[clamp(7.5rem,11vw,10.5rem)]"
        title="Selected Projects"
        hoverLabel="View project"
        button={{
          text: "Start a project",
          href: "/contact"
        }}
        items={[
          {
            title: "Smart Walking Stick",
            imageSrc: "https://img.b2bpic.net/free-photo/elderly-woman-walking-park_23-2149401699.jpg",
            imageAlt: "Elderly woman walking in park"
          },
          {
            title: "Registered Trees Platform",
            imageSrc: "https://img.b2bpic.net/free-photo/close-up-laptop-bush_1098-1766.jpg",
            imageAlt: "Close-up of laptop on a bush"
          },
          {
            title: "Queue Management App",
            imageSrc: "https://img.b2bpic.net/free-photo/modern-touch-screen-cell-phone-window-sill_23-2148041867.jpg",
            imageAlt: "Modern touch screen cell phone on the window sill"
          },
          {
            title: "IoT Robotic Rover",
            imageSrc: "https://img.b2bpic.net/free-photo/robot-style-car-with-joystick_140725-9002.jpg?_wi=2",
            imageAlt: "Robot style car with joystick"
          },
          {
            title: "E-Commerce Websites",
            imageSrc: "https://img.b2bpic.net/free-photo/close-up-hand-using-trackpad_23-2148975585.jpg",
            imageAlt: "Close up hand using trackpad"
          },
          {
            title: "Wedding Websites",
            imageSrc: "https://img.b2bpic.net/free-photo/couple-hearts-diamond-rings-marriage-concept_53876-133717.jpg",
            imageAlt: "Couple Hearts Diamond Rings Marriage Concept"
          }
        ]}
      />
    </div>
  );
}
