import type React from "react";
import { House, AtSign, BookImage, Bug, Dna, Cpu } from "lucide-react";

type NavIcon = React.ComponentType<{
  className?: string;
  strokeWidth?: number;
}>;

export type MenuItem = {
  label: string;
  href: string;
  img?: string;
  icon?: NavIcon;
  gif: string;
  /** A static page in /public: shown with its own picture and opened as a normal link. */
  staticPage?: boolean;
};

export type GlowStyle = {
  text: string;
  shadow: string;
  bg: string;
};

export const menuItems: MenuItem[] = [
  { label: "Home", icon: House, href: "/", gif: "/nav/mystar.webp" },
  { label: "Portfolio", icon: Dna, href: "/portfolio", gif: "/nav/portfolio.webp" },
  { label: "About me", icon: Bug, href: "/aboutme", gif: "/nav/eyes.webp" },
  { label: "The Laboratory", icon: Cpu, href: "/coolstuff", gif: "/nav/MUSIC.webp" },
  { label: "Project Archive", icon: BookImage, href: "/personalprojects", gif: "/nav/mariostar.webp" },
  { label: "My World", href: "/world/index.html", img: "/world/avatar.webp", gif: "/world/avatar.webp", staticPage: true },
  { label: "Contact me", icon: AtSign, href: "/contact", gif: "/nav/at.webp" },
];

const glowStyles: GlowStyle[] = [
  {
    text: "group-hover:text-[#93c5fd]",
    shadow: "group-hover:drop-shadow-[0_0_12px_#3b82f6]",
    bg: "group-hover:bg-[#93c5fd]/20",
  },
  {
    text: "group-hover:text-[#67e8f9]",
    shadow: "group-hover:drop-shadow-[0_0_12px_#22d3ee]",
    bg: "group-hover:bg-[#67e8f9]/20",
  },
  {
    text: "group-hover:text-[#c4b5fd]",
    shadow: "group-hover:drop-shadow-[0_0_12px_#8b5cf6]",
    bg: "group-hover:bg-[#c4b5fd]/20",
  },
  {
    text: "group-hover:text-[#f0abfc]",
    shadow: "group-hover:drop-shadow-[0_0_12px_#e879f9]",
    bg: "group-hover:bg-[#f0abfc]/20",
  },
  {
    text: "group-hover:text-[#86efac]",
    shadow: "group-hover:drop-shadow-[0_0_12px_#22c55e]",
    bg: "group-hover:bg-[#86efac]/20",
  },
];

export const basicGlow = glowStyles[0];

export function pickRandomGlow() {
  return glowStyles[Math.floor(Math.random() * glowStyles.length)];
}