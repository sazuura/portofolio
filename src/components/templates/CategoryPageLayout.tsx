import type { ReactNode } from "react";
import { CategoryHeader } from "../organisms/CategoryHeader";
import { MainLayout } from "./MainLayout";

export interface CategoryPageLayoutProps {
  docTitleKey: string;
  pageTitleKey: string;
  children: ReactNode;
}

export function CategoryPageLayout({
  docTitleKey,
  pageTitleKey,
  children
}: CategoryPageLayoutProps) {
  return (
    <MainLayout titleKey={docTitleKey}>
      <CategoryHeader titleKey={pageTitleKey} />
      {children}
    </MainLayout>
  );
}
