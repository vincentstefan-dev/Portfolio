import { TITLE_COLORS } from "./data";

/* ========================================
   DEFAULT TITLE COLORS
======================================== */

export function createDefaultTitleColors(
  length: number,
) {
  return Array.from(
    { length },
    (_, index) =>
      TITLE_COLORS[
        index %
          TITLE_COLORS.length
      ],
  );
}

/* ========================================
   RANDOM TITLE COLORS
======================================== */

export function createRandomTitleColors(
  length: number,
) {
  const colors: string[] = [];

  for (
    let index = 0;
    index < length;
    index += 1
  ) {
    const previousColor =
      colors[index - 1];

    const availableColors =
      TITLE_COLORS.filter(
        (color) =>
          color !== previousColor,
      );

    const randomIndex =
      Math.floor(
        Math.random() *
          availableColors.length,
      );

    colors.push(
      availableColors[
        randomIndex
      ],
    );
  }

  return colors;
}
