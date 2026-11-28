import { Fragment } from "react";
import { useModal } from "../../hooks/useModal";
import type { ProjectBlockConfig, SlideItem } from "../../types/portfolio";
import { Divider } from "../atoms/Divider";
import { LightboxModal } from "./LightboxModal";
import { ProjectShowcaseBlock } from "./ProjectShowcaseBlock";

export function CategoryShowcaseSection({ projects }: { projects: ProjectBlockConfig[] }) {
  const { selectedItem, open, close } = useModal<SlideItem>();

  return (
    <div className="w-full max-w-[1120px] mx-auto px-6 pt-11 pb-[72px] flex flex-col gap-[54px]">
      {projects.map((project, index) => (
        <Fragment key={project.id}>
          <ProjectShowcaseBlock project={project} onSelectSlide={open} />
          {index < projects.length - 1 && <Divider />}
        </Fragment>
      ))}
      <LightboxModal slide={selectedItem} onClose={close} />
    </div>
  );
}
