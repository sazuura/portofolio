import { Fragment } from "react";
import { useModal } from "../../hooks/useModal";
import type { ProjectBlockConfig, SlideItem } from "../../types/portfolio";
import { Divider } from "../atoms/Divider";
import { LightboxModal } from "./LightboxModal";
import { ProjectShowcaseBlock } from "./ProjectShowcaseBlock";

export function CategoryShowcaseSection({ projects }: { projects: ProjectBlockConfig[] }) {
  const { selectedItem, open, close } = useModal<SlideItem>();

  return (
    <div className="container projects-wrap">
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
