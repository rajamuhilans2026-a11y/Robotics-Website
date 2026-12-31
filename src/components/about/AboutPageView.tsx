import { getAchievements, getDepartments, getTimelineEras } from "@/lib/content";
import { AboutHero } from "./AboutHero";
import { OurStorySection } from "./OurStorySection";
import { TimelineSection } from "./TimelineSection";
import { DepartmentsSection } from "./DepartmentsSection";
import { AchievementsSection } from "./AchievementsSection";
import { HowToJoinSection } from "./HowToJoinSection";
import { MeetTeamBanner } from "./MeetTeamBanner";
import { FacultySection } from "./FacultySection";
import { ContactStrip } from "./ContactStrip";
import { FindUsCard } from "./FindUsCard";
import { CertificatesCard } from "./CertificatesCard";
import { ScrollRobotMascot } from "./ScrollRobotMascot";
import { BlueprintCrosshairs } from "@/components/ui/BlueprintCrosshairs";
import { OfficialFieldPattern } from "@/components/ui/OfficialFieldPattern";

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Robotics Club, VIT Chennai",
  url: "https://rcvitc.in/about",
  email: "contact@rcvitc.in",
  logo: "https://rcvitc.in/logo.png",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.instagram.com/robotics_club_vitc/",
    "https://in.linkedin.com/company/robotics-club-vitc",
  ],
};

export function AboutPageView() {
  const initialEras = getTimelineEras();
  const initialDepartments = getDepartments();
  const initialAchievements = getAchievements();

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ORGANIZATION_JSON_LD),
        }}
      />

      <AboutHero />
      <OurStorySection />
      <TimelineSection initialEras={initialEras} />
      <DepartmentsSection initialDepartments={initialDepartments} />
      <AchievementsSection initialData={initialAchievements} />
      <HowToJoinSection />
      <MeetTeamBanner />
      <FacultySection />

      <section
        aria-label="Contact information, Find us and Certificates"
        className="site-gutter relative isolate overflow-x-clip border-t border-rc-line py-20 sm:py-24 lg:py-28"
      >
        <OfficialFieldPattern variant="ambient-right" />
        <BlueprintCrosshairs />
        <div className="mx-auto max-w-[80rem] space-y-16">
          <ContactStrip />
          <div className="grid gap-6 lg:grid-cols-2">
            <FindUsCard />
            <CertificatesCard />
          </div>
        </div>
      </section>

      <ScrollRobotMascot />
    </main>
  );
}
