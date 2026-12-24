import { MapPin } from "lucide-react";
export default function ContactSection() {
  return (
    <section>
      <p className="kicker">Location</p>
      <h2>Visit our campus</h2>
      <address className="not-italic">
        Rajabazar – Gaddopur Road, Purabahoriya, Gaddopur
        <br />
        Maharajganj, Jaunpur, Uttar Pradesh 222125
      </address>
      <a
        className="cta mt-5"
        href="https://www.google.com/maps/search/?api=1&query=Shri+Krishna+Inter+College+Gaddopur+Jaunpur"
      >
        <MapPin size={17} /> Get directions
      </a>
    </section>
  );
}
