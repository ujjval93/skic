import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import EnquiryForm from "./EnquiryForm";

export default function EnquirySection() {
  return (
    <section id="contact" className="block-space">
      <Image
        fill
        sizes="100vw"
        src="/school-img02.jpeg"
        alt=""
        className="object-cover"
      />
      <div className="frame">
        <div className="contact-panel">
          <div className="contact-info">
            <p className="kicker">Contact us</p>
            <h2>Get in Touch</h2>
            <p>Ask us about admissions, classes or a visit to the school.</p>
            <a href="tel:+919621379990">
              <Phone />{" "}
              <span>
                School office<strong>+91 96213 79990</strong>
              </span>
            </a>
            <a href="mailto:info@shrikrishnacollege.edu">
              <Mail />{" "}
              <span>
                General enquiries<strong>info@shrikrishnacollege.edu</strong>
              </span>
            </a>
            <a href="mailto:admissions@shrikrishnacollege.edu?subject=School%20enquiry">
              <Mail />{" "}
              <span>
                Admissions<strong>admissions@shrikrishnacollege.edu</strong>
              </span>
            </a>
            <a href="#location">
              <MapPin />{" "}
              <span>
                Campus location<strong>Gaddopur, Jaunpur · View map ↓</strong>
              </span>
            </a>
          </div>
          <div className="enquiry">
            <h3>Send an enquiry</h3>
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
