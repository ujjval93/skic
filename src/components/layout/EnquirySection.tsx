import Image from "next/image";

const schoolForm =
  "https://docs.google.com/forms/d/e/1FAIpQLSfZKNaRNwzNrk4Puq-kzUok-PlXjv3Q8h-17bMm6okZVoqGiw/viewform";

function enquiryForm(value?: string) {
  if (!value || !URL.canParse(value)) return;
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.port) return;
  if (url.hostname === "forms.gle" && /^\/[a-zA-Z0-9_-]+\/?$/.test(url.pathname)) {
    return { href: url.href };
  }
  if (url.hostname === "docs.google.com" &&
      /^\/forms\/d\/(?:e\/)?[\w-]+\/viewform\/?$/.test(url.pathname)) {
    url.searchParams.delete("embedded");
    const href = url.href;
    url.searchParams.set("embedded", "true");
    return { href, embed: url.href };
  }
}

export default function EnquirySection() {
  const form = enquiryForm(process.env.SKIC_ENQUIRY_FORM_URL ?? schoolForm);
  return (
    <section id="contact" className="relative overflow-hidden leading-normal py-16 md:py-20">
      <div className="absolute inset-0">
        <Image fill sizes="100vw"
          src="/school-img03.jpeg"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 md:px-8">
        <div className="mb-10 text-center text-white">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-yellow-300">
            We&apos;d Love To Hear From You
          </p>

          <h2 className="!text-white !text-3xl font-bold md:!text-4xl">Get in Touch</h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/80 md:text-base">
            Have a question about admissions, academics, or our school?
            We&apos;re here to help.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-2xl shadow-2xl lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative overflow-hidden bg-linear-to-br from-cyan-600 via-blue-600 to-blue-800 p-7 text-white md:p-10">
            <div className="absolute inset-0 opacity-10">
              <div className="h-full w-full bg-[radial-gradient(circle_at_20%_20%,white_1px,transparent_1px)] bg-size-[24px_24px]" />
            </div>

            <div className="relative">
              <p className="text-2xl font-bold">Contact Info</p>

              <div className="mt-8 space-y-7">
                <div>
                  <p className="mb-2 text-sm font-bold text-yellow-300">
                    School Address
                  </p>

                  <p className="text-sm leading-6 text-blue-50">
                    Rajabazar - Gaddopur Road
                    <br />
                    Purabahoriya, Gaddopur
                    <br />
                    Maharajganj, Jaunpur
                    <br />
                    Uttar Pradesh - 222125
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-sm font-bold text-yellow-300">
                    General Enquiries
                  </p>

                  <div className="space-y-2 text-sm text-blue-50">
                    <p>☎ <a className="!text-blue-50" href="tel:+919621379990">+91-9621379990</a></p>
                    <p>✉ <a className="!text-blue-50" href="mailto:info@shrikrishnacollege.edu">info@shrikrishnacollege.edu</a></p>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-sm font-bold text-yellow-300">
                    Admissions Enquiries
                  </p>

                  <div className="space-y-2 text-sm text-blue-50">
                    <p>☎ <a className="!text-blue-50" href="tel:+919621379990">+91-9621379990</a></p>
                    <p>✉ <a className="!text-blue-50" href="mailto:admissions@shrikrishnacollege.edu">admissions@shrikrishnacollege.edu</a></p>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-sm font-bold text-yellow-300">
                    Quick Links
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-sm text-blue-50">
                    <a
                      href="#about"
                      className="!text-blue-50 transition hover:!text-yellow-300"
                    >
                      About School
                    </a>

                    <a
                      href="#academics"
                      className="!text-blue-50 transition hover:!text-yellow-300"
                    >
                      Academics
                    </a>

                    <a
                      href="#admissions"
                      className="!text-blue-50 transition hover:!text-yellow-300"
                    >
                      Admissions
                    </a>

                    <a
                      href="#news"
                      className="!text-blue-50 transition hover:!text-yellow-300"
                    >
                      News & Events
                    </a>
                  </div>
                </div>

                {/* Follow Us */}
                <div>
                  <p className="mb-3 text-sm font-bold text-yellow-300">
                    Follow Us On
                  </p>

                  <div className="flex items-center gap-3">
                    {/* Instagram */}
                    <a
                      href="https://www.instagram.com/skicgaddopur"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="
        flex
        h-10
        w-10
        items-center
        justify-center
        rounded-full
        border
        border-white/30
        bg-white/10
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-pink-300
        hover:bg-white/20
      "
                    >
                      <Image
                        src="/insta.png"
                        alt="Instagram"
                        width={22}
                        height={22}
                        className="h-5.5 w-5.5 object-contain"
                      />
                    </a>

                    {/* WhatsApp */}
                    <a
                      href="https://whatsapp.com/channel/0029VbAk4FJ3WHTWVRd3KI07"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp Channel"
                      className="
                          flex h-10  w-10  items-center  justify-center rounded-full
        border
        border-white/30
        bg-white/10
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-green-300
        hover:bg-white/20
      "
                    >
                      <Image
                        src="/whatsapp.png"
                        alt="WhatsApp"
                        width={22}
                        height={22}
                        className="h-5.5 w-5.5 object-contain"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-0 bg-white p-5 md:p-8">
            <h3 className="!text-2xl !text-blue-700">Get In Touch</h3>
            <p className="mb-4 text-sm text-gray-600">
              Ask about admissions, classes, fees or a campus visit.
            </p>
            {form?.embed && (
              <iframe
                title="School enquiry form"
                style={{ height: "clamp(480px, 68vh, 660px)" }}
                loading="lazy"
                src={form.embed}
              />
            )}
            <a
              className="mt-4 block rounded-lg bg-blue-700 p-4 text-center !text-white hover:bg-blue-800"
              href={form?.href ?? "mailto:admissions@shrikrishnacollege.edu?subject=School%20enquiry"}
              target={form ? "_blank" : undefined}
              rel="noopener noreferrer"
            >
              {form ? "Open enquiry form ↗" : "Email admissions"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
