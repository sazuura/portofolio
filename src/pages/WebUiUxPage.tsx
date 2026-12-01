import { CategoryShowcaseSection } from "../components/organisms/CategoryShowcaseSection";
import { CategoryPageLayout } from "../components/templates/CategoryPageLayout";
import { WEB_DEV_PROJECTS } from "../data/projects";

export default function WebUiUxPage() {
  return (
    <CategoryPageLayout docTitleKey="web.docTitle" pageTitleKey="web.pageTitle">
      <CategoryShowcaseSection projects={WEB_DEV_PROJECTS} />
    </CategoryPageLayout>
  );
}
