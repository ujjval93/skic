import { GraduationCap, Users, Landmark, CalendarDays, BookOpen } from "lucide-react";

export default function SchoolStatsSection({
  studentCount,
  teacherCount,
}: {
  studentCount: number;
  teacherCount: number;
}) {
  const years = new Date().getFullYear() - 2004;
  const stats = [
    { icon: Landmark, value: "2004", label: "Established" },
    { icon: CalendarDays, value: years + " years", label: "Of teaching & trust" },
    { icon: GraduationCap, value: "5,000+", label: "Past students" },
    { icon: Users, value: studentCount.toLocaleString("en-IN"), label: "Current students" },
    { icon: BookOpen, value: teacherCount, label: "Faculty members" },
  ];
  return (
    <section id="school-stats" aria-label="School at a glance">
      <div className="frame facts">
        {stats
          .filter((item) => item.value)
          .map(({ icon: Icon, label, value }) => (
            <div key={label}>
              <Icon />
              <span>
                <strong>{value}</strong>
                {label}
              </span>
            </div>
          ))}
      </div>
    </section>
  );
}
