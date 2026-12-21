import Image from "next/image";

export default function AffiliationSection() {
  return (
    <section className="relative overflow-hidden bg-[#f7f8f9] px-4 py-16 sm:px-6 lg:px-8">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#0b4f95]/5" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-72 w-72 rounded-full bg-[#d4a72c]/10" />

      <div className="relative mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#b18d2a]" />

            <span className="text-xs font-bold uppercase tracking-[3px] text-[#ab7d0b]">
              Recognized Institution
            </span>

            <span className="h-px w-10 bg-[#d4a72c]" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-[#125b1c] sm:text-4xl">
            Our Affiliations
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Shri Krishna Inter College is affiliated with the
            Uttar Pradesh Madhyamik Shiksha Parishad and follows
            the prescribed academic standards for secondary and
            intermediate education.
          </p>
        </div>

        {/* Main Affiliation Card */}
        <div className="mx-auto max-w-3xl">
          <div
            className="
              relative
              overflow-hidden
              rounded-2xl
              border
              border-[#dce4ee]
              bg-white
              shadow-[0_15px_45px_rgba(18,52,91,0.08)]
            "
          >
            {/* Top Accent */}
            <div className="h-1.5 bg-linear-to-r from-[#0b4f95] via-[#d4a72c] to-[#0b4f95]" />

            <div className="grid items-center gap-8 p-7 sm:p-9 md:grid-cols-[150px_1fr_auto] md:p-10">

              {/* Logo */}
              <div className="flex justify-center md:justify-start">
                <div
                  className="
                    flex
                    h-32
                    w-32
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#e4d19a]
                    bg-[#fffdf7]
                    p-4
                    shadow-[0_8px_25px_rgba(18,52,91,0.08)]
                  "
                >
                  <Image
                    src="/UPMSP_Logo.png"
                    alt="Uttar Pradesh Madhyamik Shiksha Parishad Logo"
                    width={110}
                    height={110}
                    priority
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="text-center md:text-left">

                {/* Badge */}
                {/* <span
                  className="
                    inline-flex
                    items-center
                    rounded-full
                    bg-[#eef5fc]
                    px-3
                    py-1
                    text-[11px]
                    font-bold
                    uppercase
                    tracking-wider
                    text-[#0b4f95]
                    ring-1
                    ring-[#d9e7f5]
                  "
                >
                  Official Board Affiliation
                </span> */}

                {/* Board Name */}
                <h3 className="mt-3 text-xl font-bold leading-snug text-[#12345b] sm:text-2xl">
                  उत्तर प्रदेश माध्यमिक शिक्षा परिषद 
                </h3>

                {/* <p className="mt-1 text-sm font-semibold text-[#b58919]">
                  UPMSP • Uttar Pradesh Board
                </p> */}

                {/* <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-500">
                  Our institution follows the academic framework,
                  curriculum and examination guidelines prescribed
                  by the Uttar Pradesh Madhyamik Shiksha Parishad
                  for secondary and intermediate education.
                </p> */}
              </div>

              {/* Affiliation Status */}
              {/* <div className="flex justify-center md:justify-end">
                <div className="flex flex-col items-center rounded-xl border border-[#e7dfc5] bg-[#fffdf7] px-5 py-4 text-center">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0b4f95] text-white">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12.5 9.5 17 19 7.5"
                      />
                    </svg>
                  </div>

                  
                </div>
              </div> */}
            </div>

            {/* Bottom Information Bar */}
            <div className="border-t border-[#e9edf2] bg-[#f8fafc] px-6 py-4">
              <div className="flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-6">
                <span className="text-xs font-medium text-slate-500">
                  <span className="font-semibold text-[#12345b]">
                    Board:
                  </span>{" "}
                  UPMSP
                </span>

                <span className="hidden h-4 w-px bg-slate-300 sm:block" />

                <span className="text-xs font-medium text-slate-500">
                  <span className="font-semibold text-[#12345b]">
                    Education:
                  </span>{" "}
                  Secondary & Intermediate
                </span>

                <span className="hidden h-4 w-px bg-slate-300 sm:block" />

                <span className="text-xs font-medium text-slate-500">
                  <span className="font-semibold text-[#12345b]">
                    Location:
                  </span>{" "}
                  Uttar Pradesh
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Statement */}
        <p className="mt-7 text-center text-xs text-slate-400">
          Committed to quality education, academic excellence and holistic
          development.
        </p>
      </div>
    </section>
  );
}