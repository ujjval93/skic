import prisma from "@/lib/prisma";
import PublicNavbar from "@/components/layout/PublicNavbar";
import HeroSection from "@/components/layout/HeroSection";
import NewsSection from "@/components/layout/NewsSection";
import AcademicSection from "@/components/academics/AcademicSection";
import AdmissionSection from "@/components/admissions/AdmissionSection";
import ContactSection from "@/components/layout/ContactSection";
import MapSection from "@/components/layout/MapSection";
import PublicFooter from "@/components/layout/PublicFooter";
import AboutSection from "@/components/about/AboutSection";
import AffiliationSection from "@/components/layout/AffiliationSection";
import WhyChooseSection from "@/components/layout/WhyChooseSection";
import SchoolStatsSection from "@/components/layout/SchoolStatsSection";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [studentCount, teacherCount, announcements] = await Promise.all([
    prisma.student.count(),
    prisma.teacher.count(),
    prisma.announcement.findMany({
      where: { classId: null, date: { lte: new Date() } },
      take: 3,
      orderBy: {
        date: "desc",
      },
    }),
  ]);

  return (
    <main className="w-full">
      <PublicNavbar />

      <HeroSection />

      <AffiliationSection />

      <SchoolStatsSection
        studentCount={studentCount}
        teacherCount={teacherCount}
      />

      <AboutSection studentCount={studentCount} teacherCount={teacherCount} />

      <WhyChooseSection />

      <NewsSection announcements={announcements} />

      <AcademicSection />

      <AdmissionSection />

      <ContactSection />

      <div className="bg-blue-950 p-8 text-center text-white"><a className="font-semibold underline" href="/list/results">View your results in the school portal</a></div>

      <MapSection />

      <PublicFooter />
    </main>
  );
}
