import { TITLE_COLORS } from "./data";

/* ========================================
   MULTICOLOR PROJECT TITLE
======================================== */

export default function MulticolorProjectTitle({
  title,
  colorOffset = 0,
}: {
  title: string;
  colorOffset?: number;
}) {
  return (
    <span aria-label={title}>
      {title
        .split(" ")
        .map(
          (
            word,
            wordIndex,
            words,
          ) => {
            const previousLetters =
              words
                .slice(
                  0,
                  wordIndex,
                )
                .reduce(
                  (
                    total,
                    previousWord,
                  ) =>
                    total +
                    previousWord.length,
                  0,
                );

            return (
              <span
                key={`${word}-${wordIndex}`}
                className="inline-block whitespace-nowrap"
              >
                {word
                  .split("")
                  .map(
                    (
                      letter,
                      letterIndex,
                    ) => {
                      const paletteIndex =
                        (
                          previousLetters +
                          letterIndex +
                          colorOffset
                        ) %
                        TITLE_COLORS.length;

                      return (
                        <span
                          data-lab-glyph={letter}
                          key={`${letter}-${letterIndex}`}
                          className="inline-block"
                          style={{
                            color:
                              TITLE_COLORS[
                                paletteIndex
                              ],
                          }}
                        >
                          {letter}
                        </span>
                      );
                    },
                  )}

                {wordIndex <
                  words.length -
                    1 && (
                  <span>
                    &nbsp;
                  </span>
                )}
              </span>
            );
          },
        )}
    </span>
  );
}
