import { CategoryShowcaseSection } from "../components/organisms/CategoryShowcaseSection";
import { CategoryPageLayout } from "../components/templates/CategoryPageLayout";
import { UIUX_PROJECTS } from "../data/projects";

export default function UiUxDesignPage() {
  return (
    <CategoryPageLayout docTitleKey="uiux.docTitle" pageTitleKey="uiux.pageTitle">
      <CategoryShowcaseSection projects={UIUX_PROJECTS} />
    </CategoryPageLayout>
  );
}
