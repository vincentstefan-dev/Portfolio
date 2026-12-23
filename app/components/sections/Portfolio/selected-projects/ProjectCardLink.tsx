import { SplitHeading } from "@/app/components/motion/PointerEffect";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { portfolioSelectedProjectsStyles as rc } from "../Styles/portfolio-selected-projects.styles";
import { bungee } from "./font";
import type { ProjectCard } from "./data";
import MulticolorProjectTitle from "./MulticolorProjectTitle";

/* ========================================
   PROJECT CARD
======================================== */

export default function ProjectCardLink({
  project,
  priority,
}: {
  project: ProjectCard;
  priority: boolean;
}) {
  const projectColorOffset =
    Math.max(
      0,
      Number(
        project.number,
      ) - 1,
    );

  return (
    <div
      className={`${rc.cardHoverShell} selected-projects-card-hover-shell`}
    >
      <Link
        href={
          project.href
        }
        className={
          rc.cardBase
        }
      >
        {/* ========================================
            IMAGE
        ======================================== */}

        {project.backdrop && (
          <div aria-hidden="true" className={`absolute inset-0 ${project.backdrop}`} />
        )}

        <div
          className={`${rc.imageWrap} ${project.imageAreaClass ?? ""}`}
        >
          <Image
            src={
              project.image
            }
            alt={`${project.title} project preview`}
            fill
            loading="lazy"
            fetchPriority={priority ? "auto" : "low"}
            className={
              rc.image
            }
            style={{
              objectPosition:
                project.imagePosition,
            }}
            sizes="(max-width: 640px) 90vw, (max-width: 1023px) 70vw, 33vw"
          />
        </div>

        {/* ========================================
            OVERLAYS
        ======================================== */}

        <div
          className={
            rc.overlayDarkTop
          }
        />

        <div
          className={
            rc.overlayDarkBottom
          }
        />

        <div
          className={
            rc.overlayCyan
          }
        />

        <div
          className={
            rc.cardBorder
          }
        />

        {/* ========================================
            PROJECT NUMBER
        ======================================== */}

        <div
          className={
            rc.number
          }
        >
          {
            project.number
          }
        </div>

        {/* ========================================
            CONTENT
        ======================================== */}

        <div
          className={
            rc.content
          }
        >
          <SplitHeading as="h3" aria-label={project.title}
            className={`${rc.cardTitle} ${bungee.className}`}
          >
            <MulticolorProjectTitle
              title={
                project.title
              }
              colorOffset={
                projectColorOffset
              }
            />
          </SplitHeading>

          <p
            className={
              rc.category
            }
          >
            {
              project.category
            }
          </p>

          <div
            className={
              rc.divider
            }
          />

          <div
            className={
              rc.caseStudyRow
            }
          >
            <span
              className={
                rc.caseStudyText
              }
            >
              View Case Study
            </span>

            <ArrowRight
              aria-hidden="true"
              className={
                rc.caseStudyIcon
              }
            />
          </div>
        </div>
      </Link>
    </div>
  );
}
