type SchoolStatsSectionProps = {
  studentCount: number;
  teacherCount: number;
};

const SchoolStatsSection = ({
  studentCount,
  teacherCount,
}: SchoolStatsSectionProps) => {
  return (
    <section id="school-stats" className="bg-[#282a3b]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
        {/* Years of Excellence */}
        <div className="flex flex-col items-center justify-center px-4 py-10 text-center md:py-12">
          <p className="text-4xl font-semibold tracking-tight text-[#E8A900] md:text-5xl">
            25+
          </p>

          <p className="mt-2 text-sm text-white/90">
            Years of excellence
          </p>
        </div>

        {/* Students */}
        <div className="flex flex-col items-center justify-center border-l border-white/15 px-4 py-10 text-center md:py-12">
          <p className="text-4xl font-semibold tracking-tight text-[#E8A900] md:text-5xl">
            {studentCount}+
          </p>

          <p className="mt-2 text-sm text-white/90">
            Students
          </p>
        </div>

        {/* Faculty */}
        <div className="flex flex-col items-center justify-center border-t border-white/15 px-4 py-10 text-center md:border-l md:border-t-0 md:py-12">
          <p className="text-4xl font-semibold tracking-tight text-[#E8A900] md:text-5xl">
            {teacherCount}+
          </p>

          <p className="mt-2 text-sm text-white/90">
            Faculty members
          </p>
        </div>

        {/* Academic Success */}
        <div className="flex flex-col items-center justify-center border-l border-t border-white/15 px-4 py-10 text-center md:border-t-0 md:py-12">
          <p className="text-4xl font-semibold tracking-tight text-[#E8A900] md:text-5xl">
            95%
          </p>

          <p className="mt-2 text-sm text-white/90">
            Academic success
          </p>
        </div>
      </div>
    </section>
  );
};

export default SchoolStatsSection;