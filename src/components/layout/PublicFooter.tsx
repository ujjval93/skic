import Image from "next/image";
import Link from "next/link";

const PublicFooter = () => {
  return (
    <footer className="bg-[#13131c] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <Image
                src="/school-logo.png"
                alt="Shri Krishna Inter College Logo"
                width={55}
                height={55}
                className="h-14 w-14 object-contain"
              />

              <div>
                <h2 className="text-xl font-bold md:text-2xl">
                  Shri Krishna Inter College
                </h2>

                <p className="mt-1 text-xs text-blue-300">
                  Purabahoriya, Gaddopur, Jaunpur
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-lg text-sm leading-6 text-blue-200">
              Providing quality education from LKG to Class 12 in both Hindi and
              English medium.
            </p>

            <p className="mt-4 text-sm text-blue-200">
              Principal:{" "}
              <span className="font-medium text-white">Arti Yadav</span>
            </p>

            <p className="mt-2 text-sm text-blue-200">Private School</p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-yellow-300">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm text-blue-200">
              <a href="#about" className="transition hover:text-yellow-300">
                About
              </a>

              <a href="#academics" className="transition hover:text-yellow-300">
                Academics
              </a>

              <a
                href="#admissions"
                className="transition hover:text-yellow-300"
              >
                Admissions
              </a>

              <a href="#news" className="transition hover:text-yellow-300">
                News & Events
              </a>

              <a href="#contact" className="transition hover:text-yellow-300">
                Contact
              </a>

              <a href="#location" className="transition hover:text-yellow-300">
                Location
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-yellow-300">
              School
            </h3>

            <div className="flex flex-col gap-3 text-sm text-blue-200">
              <p>LKG to Class 12</p>
              <p>Hindi Medium</p>
              <p>English Medium</p>
              <p>Private School</p>

              <a
                href="https://www.instagram.com/skicgaddopur/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-yellow-300"
              >
                Instagram: @skicgaddopur
              </a>

              <Link
                href="/admin-login"
                className="text-xs text-blue-400 transition hover:text-blue-200"
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-blue-800 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
            <p className="text-sm text-blue-300">
              © {new Date().getFullYear()} Shri Krishna Inter College. All
              rights reserved.
            </p>

            <p className="text-xs text-blue-400">
              Purabahoriya, Gaddopur, Jaunpur, Uttar Pradesh
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;
