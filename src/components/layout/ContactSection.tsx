export default function ContactSection() {
  return (
    <section>
      <p className="kicker">Contact</p>
      <h2>Visit our campus</h2>
      <address className="not-italic">
        Rajabazar – Gaddopur Road, Purabahoriya, Gaddopur
        <br />
        Maharajganj, Jaunpur, Uttar Pradesh 222125
      </address>
      <div className="office">
        <a href="tel:+919621379990">+91 96213 79990</a>
        <a href="mailto:info@shrikrishnacollege.edu">
          info@shrikrishnacollege.edu
        </a>
        <a href="mailto:admissions@shrikrishnacollege.edu?subject=Admissions%20enquiry">
          admissions@shrikrishnacollege.edu
        </a>
      </div>
      <a
        className="cta"
        href="https://www.google.com/maps/search/?api=1&query=Shri+Krishna+Inter+College+Gaddopur+Jaunpur"
      >
        Get directions ↗
      </a>
    </section>
  );
}
