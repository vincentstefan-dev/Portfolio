/* ========================================
   TYPES
======================================== */

export type ProjectCard = {
  number: string;
  title: string;
  category: string;
  href: string;
  image: string;
  imagePosition: string;
  /* extra classes for the image area, e.g. to keep artwork above the title */
  imageAreaClass?: string;
  /* fill behind a cut-out image, covering the whole card */
  backdrop?: string;
};

export type DecorativeWebp = {
  id: string;
  src: string;
  positionClass: string;
  animationClass: string;
};

/* ========================================
   COLORS
======================================== */

export const TITLE_COLORS = [
  "#2688FF",
  "#FF2A8A",
  "#FF3048",
  "#31E626",
  "#FFD22E",
  "#FF9F1C",
  "#39D2E6",
] as const;

export const SECTION_TITLE =
  "Check out this cool projects!";

/* ========================================
   PROJECTS
======================================== */

export const projects: ProjectCard[] = [
  {
    number: "01",
    title: "Holographic Cards",
    category:
      "Illustration • Holographic prints",
    href: "/personalprojects/holocards",
    image: "/3TO6/holocards-stack.webp",
    imagePosition: "center",
    imageAreaClass: "top-12! bottom-[38%]! inset-x-2! lg:top-3! lg:bottom-[50%]!",
    backdrop: "bg-[linear-gradient(180deg,#3d1f6b_0%,#1b1240_55%,#070c18_100%)]",
  },

  {
    number: "02",
    title: "SHE",
    category:
      "Brand Identity • Small business project",
    href: "/portfolio/SHE",
    image: "/3TO6/SHE.webp",
    imagePosition: "center",
  },

  {
    number: "03",
    title: "Pixelate",
    category:
      "Web-based app • Image manipulation",
    href: "/portfolio/antonia",
    image: "/3TO6/PIXEL.webp",
    imagePosition: "center",
  },

  {
    number: "04",
    title: "Dualscreen",
    category:
      "Game UX • Second-screen companions",
    href: "/coolstuff/second-screen",
    image: "/3TO6/dualscreen-stack.webp",
    imagePosition: "center",
    imageAreaClass: "top-12! bottom-[38%]! inset-x-2! lg:top-3! lg:bottom-[50%]!",
    backdrop: "bg-[linear-gradient(180deg,#3d1f6b_0%,#1b1240_55%,#070c18_100%)]",
  },

  {
    number: "05",
    title: "The concept of I",
    category: "Personal Blog",
    href: "/personalprojects/blog",
    image: "/3TO6/babyfinal.gif",
    imagePosition: "center",
  },
];

/* ========================================
   DECORATIVE WEBPS

   MOBILE:
   Four decorations surround the complete
   title + subtitle area.

   DESKTOP:
   Existing positions remain unchanged.
======================================== */

export const decorativeWebps: DecorativeWebp[] = [
  /* ========================================
     UPPER LEFT — PAINT SPRAY
  ======================================== */

  {
    id: "top-left",
    src: "/website-icons/paintspray.webp",

    positionClass:
      "left-[-2%] top-[5%] w-[80px] " +
      "sm:left-[6%] sm:top-[10%] sm:w-[40px] " +
      "lg:left-[17%] lg:top-[28%] lg:w-[150px] " +
      "xl:w-[150px]",

    animationClass:
      "selected-projects-png-float--one",
  },

  /* ========================================
     UPPER RIGHT — MOON
  ======================================== */

  {
    id: "top-center-right",
    src: "/website-icons/moon.webp",

    positionClass:
      "right-[4%] top-[20%] w-[38px] " +
      "sm:right-[6%] sm:top-[10%] sm:w-[46px] " +
      "lg:right-auto lg:left-[73%] lg:top-[3%] lg:w-[100px] " +
      "xl:w-[200px]",

    animationClass:
      "selected-projects-png-float--two",
  },

  /* ========================================
     LOWER RIGHT — LIGHTBULB
  ======================================== */

  {
    id: "top-right",
    src: "/website-icons/lightbulb.webp",

    positionClass:
      "right-[3%] top-[2%] w-[57px] " +
      "sm:right-[8%] sm:top-[30%] sm:w-[34px] " +
      "lg:right-[11%] lg:top-[27%] lg:w-[105px] " +
      "xl:w-[200px]",

    animationClass:
      "selected-projects-png-float--three",
  },

  /* ========================================
     LOWER LEFT — PAINT BUCKET
  ======================================== */

  {
    id: "bottom-center",
    src: "/website-icons/paintbucket.webp",

    positionClass:
      "left-[6%] top-[15%] w-[60px] " +
      "sm:left-[8%] sm:top-[30%] sm:w-[38px] " +
      "lg:top-auto lg:bottom-[0%] lg:left-[41%] lg:w-[115px] " +
      "xl:w-[200px]",

    animationClass:
      "selected-projects-png-float--four",
  },
];
