import { Divider } from "../components/atoms/Divider";
import { ContactSection } from "../components/organisms/ContactSection";
import { ExperienceSection } from "../components/organisms/ExperienceSection";
import { HeroSection } from "../components/organisms/HeroSection";
import { ProfileSection } from "../components/organisms/ProfileSection";
import { WorksFolderSection } from "../components/organisms/WorksFolderSection";
import { MainLayout } from "../components/templates/MainLayout";

export default function HomePage() {
  return (
    <MainLayout titleKey="doc.homeTitle">
      <HeroSection />
      <ProfileSection />
      <Divider container />
      <ExperienceSection />
      <Divider container />
      <WorksFolderSection />
      <ContactSection />
    </MainLayout>
  );
}
