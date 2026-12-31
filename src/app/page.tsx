import { facultyQuery, facultyCard } from "@/lib/homeFaculty";
import { publishedFounders } from "@/components/layout/PublicProfile";
import { publicCounts } from "@/lib/publicCounts";
import EnquirySection from "@/components/layout/EnquirySection";
import TeacherSection, { FounderSection } from "@/components/layout/TeacherSection";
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

import WhyChooseSection from "@/components/layout/WhyChooseSection";
import SchoolStatsSection from "@/components/layout/SchoolStatsSection";

export const dynamic = "force-dynamic";

const getCounts = publicCounts(() =>
  Promise.all([prisma.student.count(), prisma.teacher.count()]),
);

export default async function HomePage() {
  const [[studentCount, teacherCount], faculty, announcements] = await Promise.all([
    getCounts(),
    prisma.teacher.findMany(facultyQuery),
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
    <div className="school-home" id="top">
      <PublicNavbar showFounders={process.env.NODE_ENV === "development" || publishedFounders().length > 0} />
      <main id="main">
        <HeroSection />
        <SchoolStatsSection
          studentCount={studentCount}
          teacherCount={teacherCount}
        />
        <AboutSection />
        <FounderSection />
        <AcademicSection />
        <WhyChooseSection />
        <TeacherSection managed={faculty.map(facultyCard)} />
        <div className="wash">
          <div className="frame block-space">
            <ResultSection />
          </div>
        </div>
        <div className="frame block-space updates">
          <AdmissionSection />
          <NewsSection announcements={announcements} />
        </div>
        <EnquirySection />
        <div className="frame block-space pair visit">
          <ContactSection />
          <MapSection />
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
