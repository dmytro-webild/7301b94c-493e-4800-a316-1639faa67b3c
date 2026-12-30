import ContactVisitColumns from "@/components/sections/contact/ContactVisitColumns";

export default function ContactPage() {
  return (
    <div id="contact-visit-columns" data-webild-section="ContactVisitColumns" data-webild-section-id="ContactVisitColumns-1" data-section="contact-visit-columns">
      <ContactVisitColumns
        headingTag="h1"
        immediateHeading
        className="pt-[clamp(7.5rem,11vw,10.5rem)]"
        label="Contact"
        title="Send your project brief"
        openTitle="Direct channels"
        findLabel="Location"
        callLabel="Call"
        writeLabel="Email"
        nameLabel="Your name"
        emailLabel="Email address"
        dayLabel="Day"
        timeLabel="Time"
        messageLabel="Project brief"
        submitText="Send enquiry"
        sentText="Enquiry sent. We will reply."
        sendingText="Sending..."
        errorText="Not sent, please try again"
        address=""
        phone="+91 9600371766"
        email="cefabex.cfb@gmail.com"
        hours={[]}
        askTime={false}
      />
    </div>
  );
}
