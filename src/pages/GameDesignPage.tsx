import { CategoryShowcaseSection } from "../components/organisms/CategoryShowcaseSection";
import { CategoryPageLayout } from "../components/templates/CategoryPageLayout";
import { GAME_DESIGN_PROJECTS } from "../data/projects";

export default function GameDesignPage() {
  return (
    <CategoryPageLayout docTitleKey="game.docTitle" pageTitleKey="game.pageTitle">
      <CategoryShowcaseSection projects={GAME_DESIGN_PROJECTS} />
    </CategoryPageLayout>
  );
}
