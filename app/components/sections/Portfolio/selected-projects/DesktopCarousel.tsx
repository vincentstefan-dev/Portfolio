import { ArrowLeft, ArrowRight } from "lucide-react";

import { portfolioSelectedProjectsStyles as rc } from "../Styles/portfolio-selected-projects.styles";
import { projects } from "./data";
import ProjectCardLink from "./ProjectCardLink";

type DesktopCarouselProps = {
  activeIndex: number;
  onPrevious: () => void;
  onNext: () => void;
};

export default function DesktopCarousel({
  activeIndex,
  onPrevious,
  onNext,
}: DesktopCarouselProps) {
  function getDesktopCardPosition(
    index: number,
  ) {
    const total =
      projects.length;

    const offset =
      (
        index -
        activeIndex +
        total
      ) %
      total;

    if (offset === 0) {
      return "selected-projects-desktop-card--left";
    }

    if (offset === 1) {
      return "selected-projects-desktop-card--center";
    }

    if (offset === 2) {
      return "selected-projects-desktop-card--right";
    }

    if (offset === 3) {
      return "selected-projects-desktop-card--off-right";
    }

    return "selected-projects-desktop-card--off-left";
  }

  return (
    <>
      <button
        type="button"
        aria-label="Previous project"
        onClick={
          onPrevious
        }
        className={`${rc.desktopArrow} ${rc.desktopArrowLeft}`}
      >
        <ArrowLeft
          aria-hidden="true"
          className={
            rc.desktopArrowIcon
          }
        />
      </button>

      <button
        type="button"
        aria-label="Next project"
        onClick={
          onNext
        }
        className={`${rc.desktopArrow} ${rc.desktopArrowRight}`}
      >
        <ArrowRight
          aria-hidden="true"
          className={
            rc.desktopArrowIcon
          }
        />
      </button>

      <div
        className={
          rc.desktopStage
        }
      >
        {projects.map(
          (
            project,
            index,
          ) => {
            const positionClass =
              getDesktopCardPosition(
                index,
              );

            const isCenter =
              positionClass ===
              "selected-projects-desktop-card--center";

            return (
              <div
                key={`${project.number}-${project.title}-desktop`}
                className={`selected-projects-desktop-card ${positionClass}`}
              >
                <ProjectCardLink
                  project={
                    project
                  }
                  priority={
                    isCenter
                  }
                />
              </div>
            );
          },
        )}
      </div>

    </>
  );
}
