import Image from "next/image";
import Link from "next/link";
export default function PublicFooter() {
  return (
    <footer>
      <div className="frame">
        <div className="directory">
          <div>
            <a href="#top" className="brand">
              <Image src="/school-logo.png" alt="" width={52} height={52} />
              Shri Krishna Inter College
            </a>
            <p>
              Purabahoriya, Gaddopur
              <br />
              Jaunpur, Uttar Pradesh 222125
            </p>
          </div>
          <div>
            <strong>Explore</strong>
            <a href="#about">About us</a>
            <a href="#academics">Academics</a>
            <a href="#school-life">School life</a>
          </div>
          <div>
            <strong>Portal</strong>
            <Link href="/sign-in">Sign in</Link>
            <Link prefetch={false} href="/list/results">
              Results
            </Link>
            <Link href="/admin-login">Admin login</Link>
          </div>
          <div>
            <strong>Stay connected</strong>
            <a href="#contact">Contact us</a>
            <a href="https://www.instagram.com/skicgaddopur/">Instagram</a>
            <a href="https://whatsapp.com/channel/0029VbAk4FJ3WHTWVRd3KI07">
              WhatsApp
            </a>
          </div>
        </div>
        <div className="bar">
          <span>© {new Date().getFullYear()} Shri Krishna Inter College</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
