import PointerEffect from "@/app/components/motion/PointerEffect";
import { portfolioSelectedProjectsStyles as rc } from "./Styles/portfolio-selected-projects.styles";
import SelectedProjectsBackground from "./selected-projects/SelectedProjectsBackground";
import SelectedProjectsCarousel from "./selected-projects/SelectedProjectsCarousel";
import SelectedProjectsTitle from "./selected-projects/SelectedProjectsTitle";
import { bungee } from "./selected-projects/font";
import "./portfolio-selected-projects-section.css";

export default function PortfolioSelectedProjectsSection() {
  return (
    <PointerEffect as="section" spritesOnly className={rc.section}>
      <SelectedProjectsBackground />
      <div className={rc.inner}>
        <div className={rc.header}>
          <SelectedProjectsTitle />
          <p className={`${rc.subtitle} ${bungee.className}`}>
            You could be here too! and for a GOOD price!
          </p>
        </div>
        <SelectedProjectsCarousel />
      </div>
    </PointerEffect>
  );
}
