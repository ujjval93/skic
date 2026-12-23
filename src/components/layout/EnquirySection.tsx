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
    <section id="contact" aria-labelledby="enquiry-heading" className="wash">
      <div className="frame block-space">
        <p className="kicker">School enquiries</p>
        <h2 id="enquiry-heading">Get in Touch</h2>
        <p>Ask us about admissions, classes, fees or a campus visit.</p>
        <div className="actions mt-6">
          {form ? (
            <a className="cta" href={form.href} target="_blank" rel="noopener noreferrer">
              Open enquiry form ↗
            </a>
          ) : (
            <a className="cta" href="mailto:admissions@shrikrishnacollege.edu?subject=School%20enquiry">
              Email an enquiry
            </a>
          )}
          <a href="tel:+919621379990">Call +91 96213 79990</a>
        </div>
        {form?.embed && (
          <details className="mt-4">
            <summary>Fill out the form here</summary>
            <p>If Google asks you to sign in, use “Open enquiry form” above.</p>
            <iframe
              title="School enquiry form"
              className="mt-6 bg-white"
              style={{ height: "clamp(480px, 78vh, 920px)" }}
              loading="lazy"
              src={form.embed}
            />
          </details>
        )}
      </div>
    </section>
  );
}
