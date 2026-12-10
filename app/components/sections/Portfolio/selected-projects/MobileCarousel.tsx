import type { RefObject } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { portfolioSelectedProjectsStyles as rc } from "../Styles/portfolio-selected-projects.styles";
import { projects } from "./data";
import ProjectCardLink from "./ProjectCardLink";

type MobileCarouselProps = {
  trackRef: RefObject<HTMLDivElement | null>;
  onScroll: () => void;
  onPrevious: () => void;
  onNext: () => void;
};

export default function MobileCarousel({
  trackRef,
  onScroll,
  onPrevious,
  onNext,
}: MobileCarouselProps) {
  return (
    <>
      <div
        className={
          rc.mobileArrows
        }
      >
        <button
          type="button"
          aria-label="Previous project"
          onClick={
            onPrevious
          }
          className={
            rc.mobileArrow
          }
        >
          <ArrowLeft
            aria-hidden="true"
            className={
              rc.mobileArrowIcon
            }
          />
        </button>

        <button
          type="button"
          aria-label="Next project"
          onClick={
            onNext
          }
          className={
            rc.mobileArrow
          }
        >
          <ArrowRight
            aria-hidden="true"
            className={
              rc.mobileArrowIcon
            }
          />
        </button>
      </div>

      <div
        className={
          rc.mobileCarousel
        }
      >
        <div
          ref={
            trackRef
          }
          onScroll={
            onScroll
          }
          className={
            rc.mobileTrack
          }
        >
          {projects.map(
            (
              project,
            ) => (
              <div
                key={`${project.number}-${project.title}-mobile`}
                className={
                  rc.mobileSlide
                }
              >
                <ProjectCardLink
                  project={
                    project
                  }
                  priority={
                    project.number ===
                    "01"
                  }
                />
              </div>
            ),
          )}
        </div>
      </div>

    </>
  );
}
