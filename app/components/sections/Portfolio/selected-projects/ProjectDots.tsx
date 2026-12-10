import { portfolioSelectedProjectsStyles as rc } from "../Styles/portfolio-selected-projects.styles";
import { projects } from "./data";

type ProjectDotsProps = {
  activeIndex: number;
  onSelect: (index: number) => void;
};

export default function ProjectDots({
  activeIndex,
  onSelect,
}: ProjectDotsProps) {
  return (
    <div
      className={
        rc.dots
      }
    >
      {projects.map(
        (
          project,
          index,
        ) => (
          <button
            key={
              project.number
            }
            type="button"
            aria-label={`Show project ${project.number}`}
            onClick={() =>
              onSelect(
                index,
              )
            }
            className={`${rc.dot} ${
              activeIndex ===
              index
                ? rc.dotActive
                : rc.dotInactive
            }`}
          />
        ),
      )}
    </div>

  );
}
