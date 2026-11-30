import { GameDesignShowcaseSection } from "../components/organisms/GameDesignShowcaseSection";
import { CategoryPageLayout } from "../components/templates/CategoryPageLayout";
import { GAME_SHOWCASE_DATA } from "../data/gameShowcase";

export default function GameDesignPage() {
  return (
    <CategoryPageLayout docTitleKey="game.docTitle" pageTitleKey="game.pageTitle">
      <GameDesignShowcaseSection data={GAME_SHOWCASE_DATA} />
    </CategoryPageLayout>
  );
}
