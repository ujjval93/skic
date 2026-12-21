const MapSection = () => {
  return (
    <section
      id="location"
      className="bg-[#F7F6F2] py-20 sm:py-20 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl">
          <div className="mb-5 h-1 w-11 bg-[#D9A441]" />

          <h2 className="font-(--font-glory) text-4xl tracking-[-0.8px] text-[#132D52] sm:text-5xl lg:text-[52px] lg:leading-[1.1]">
            Contact and visit
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#152b4b]">
            We would be happy to welcome you to our campus. Visit us during
            school hours or use the map below to find your way.
          </p>
        </div>

        {/* Contact + Map */}
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left: Contact Information */}
          <div>
            <div className="divide-y divide-[#DEDAD1] border-y border-[#DEDAD1]">
              {/* Address */}
              <div className="grid gap-3 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
                <p className="font-(--font-glory) text-base text-[#132D52]">
                  Address
                </p>

                <p className="text-[15px] leading-7 text-[#132D52]">
                  Shri Krishna Inter College
                  <br />
                  Purabahoriya, Gaddopur
                  <br />
                  Maharajganj, Jaunpur
                  <br />
                  Uttar Pradesh - 222125
                </p>
              </div>

              {/* Classes */}
              <div className="grid gap-3 py-6 sm:grid-cols-[120px_1fr] sm:gap-6">
                <p className="font-(--font-glory) text-base text-[#132D52]">
                  Classes
                </p>

                <p className="text-[15px] leading-7 text-[#132D52]">
                  LKG to Class 12
                </p>
              </div>

              {/* Medium */}
              <div className="grid gap-3 py-6 sm:grid-cols-[120px_1fr] sm:gap-6">
                <p className="font-(--font-glory) text-base text-[#132D52]">
                  Medium
                </p>

                <p className="text-[15px] leading-7 text-[#132D52]">
                  Hindi & English Medium
                </p>
              </div>

              {/* Principal */}
              <div className="grid gap-3 py-6 sm:grid-cols-[120px_1fr] sm:gap-6">
                <p className="font-(--font-glory) text-base text-[#132D52]">
                  Principal
                </p>

                <p className="text-[15px] leading-7 text-[#132D52]">
                  Arti Yadav
                </p>
              </div>
            </div>

            {/* Get Directions */}
            <div className="mt-8">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Shri+Krishna+Uchattar+Higher+Secondary+School"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b-2 border-[#132D52] pb-1.5 text-sm font-semibold text-[#132D52] transition-colors duration-200 hover:border-[#D9A441] hover:text-[#D9A441]"
              >
                Get directions
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* Right: Google Map */}
          <div className="relative min-h-95 overflow-hidden rounded-2xl border border-[#DEDAD1] bg-white lg:min-h-110">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d920127.9784348615!2d81.41265667812499!3d25.729247700000013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399073069d128c69%3A0xcb4d8296cdcaef75!2sShri%20Krishna%20Uchattar%20Higher%20Secondary%20School!5e0!3m2!1sen!2sus!4v1789375766585!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              title="Shri Krishna Inter College Location"
              className="absolute inset-0 h-full w-full"
            />

            {/* Map Label */}
            <div className="absolute bottom-4 left-4 max-w-67.5 rounded-lg border border-[#E3E0D9] bg-white/95 px-4 py-3 shadow-sm backdrop-blur-sm">
              <p className="text-sm font-semibold text-[#132D52]">
                Shri Krishna Inter College
              </p>

              <p className="mt-1 text-xs leading-5 text-[#526B8D]">
                Purabahoriya, Gaddopur, Maharajganj, Jaunpur
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;