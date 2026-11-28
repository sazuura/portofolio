import { CategoryShowcaseSection } from "../components/organisms/CategoryShowcaseSection";
import { CategoryPageLayout } from "../components/templates/CategoryPageLayout";
import { DESAIN_FOTO_PROJECTS } from "../data/projects";

export default function DesainFotoPage() {
  return (
    <CategoryPageLayout docTitleKey="design.docTitle" pageTitleKey="design.pageTitle">
      <CategoryShowcaseSection projects={DESAIN_FOTO_PROJECTS} />
    </CategoryPageLayout>
  );
}
