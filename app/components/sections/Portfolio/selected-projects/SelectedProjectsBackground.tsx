import { PointerSprite } from "@/app/components/motion/PointerEffect";

import { portfolioSelectedProjectsStyles as rc } from "../Styles/portfolio-selected-projects.styles";
import { decorativeWebps } from "./data";

export default function SelectedProjectsBackground() {
  return (
    <>
      <div
        className={
          rc.background
        }
      >
        <div
          className={
            rc.starOne
          }
        />

        <div
          className={
            rc.starTwo
          }
        />

        <div
          className={
            rc.starThree
          }
        />
      </div>

      {/* ========================================
          DECORATIVE WEBPS
      ======================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[40] overflow-hidden"
      >
        {decorativeWebps.map(
          (asset) => (
            <div
              key={asset.id}
              className={`absolute ${asset.positionClass}`}
            >
              <div
                className={`selected-projects-png-float ${asset.animationClass}`}
              >
                <PointerSprite
                  src={asset.src}
                  alt=""
                  width={240}
                  height={240}
                  sizes="(max-width: 639px) 40px, (max-width: 1023px) 50px, (min-width: 1280px) 200px, 150px"
                  className="h-auto w-full select-none object-contain"
                />
              </div>
            </div>
          ),
        )}
      </div>
    </>
  );
}
