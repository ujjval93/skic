import { GraduationCap, Languages, Users, BookOpen } from "lucide-react";

export default function SchoolStatsSection({
  studentCount,
  teacherCount,
}: {
  studentCount: number;
  teacherCount: number;
}) {
  const stats = [
    { icon: BookOpen, value: "LKG – 12", label: "Classes" },
    { icon: GraduationCap, value: studentCount, label: "Students" },
    { icon: Users, value: teacherCount, label: "Faculty members" },
    {
      icon: Languages,
      value: "Hindi & English",
      label: "Medium of instruction",
    },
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
