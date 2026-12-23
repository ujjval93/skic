import { publicCounts } from "@/lib/publicCounts";
import EnquirySection from "@/components/layout/EnquirySection";
import TeacherSection from "@/components/layout/TeacherSection";
import ResultSection from "@/components/layout/ResultSection";
import "./home.css";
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

const getCounts = publicCounts(() =>
  Promise.all([prisma.student.count(), prisma.teacher.count()]),
);

export default async function HomePage() {
  const [[studentCount, teacherCount], announcements] = await Promise.all([
    getCounts(),
    prisma.announcement.findMany({
      where: { classId: null, date: { lte: new Date() } },
      take: 3,
      select: { id: true, title: true, description: true, date: true },
      orderBy: {
        date: "desc",
      },
    }),
  ]);

  return (
    <div className="school-home">
      <PublicNavbar />
      <main>
        <HeroSection />
        <SchoolStatsSection
          studentCount={studentCount}
          teacherCount={teacherCount}
        />
        <div className="frame block-space pair" id="about">
          <AboutSection />
          <AffiliationSection />
        </div>
        <AcademicSection />
        <TeacherSection />
        <ResultSection />
        <WhyChooseSection />
        <AdmissionSection />
        <NewsSection announcements={announcements} />
        <EnquirySection />
        <div>
          <div className="frame block-space pair">
            <ContactSection />
            <MapSection />
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
