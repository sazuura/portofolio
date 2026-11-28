import { VideoPortfolioSection } from "../components/organisms/VideoPortfolioSection";
import { CategoryPageLayout } from "../components/templates/CategoryPageLayout";

export default function VideoMotionPage() {
  return (
    <CategoryPageLayout docTitleKey="video.docTitle" pageTitleKey="video.pageTitle">
      <VideoPortfolioSection />
    </CategoryPageLayout>
  );
}
