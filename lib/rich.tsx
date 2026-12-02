import type { CSSProperties, ReactNode } from "react";

/** Renderer for `<accent>` tags in translated rich text. */
export const accent = (chunks: ReactNode) => <em className="accent">{chunks}</em>;

/**
 * Renders a message like "Plain words <accent>highlighted part.</accent>" with
 * every plain word wrapped for a staggered entrance; the accent phrase stays a
 * single span so its gradient flows continuously.
 */
export function AnimatedHeadline({ message }: { message: string }) {
  const parts = message.split(/(<accent>.*?<\/accent>)/).filter(Boolean);
  let index = 0;

  return (
    <>
      {parts.map((part, partIndex) => {
        const highlighted = part.match(/^<accent>(.*)<\/accent>$/);

        if (highlighted) {
          const style = { "--w": index++ } as CSSProperties;
          return (
            <em key={partIndex} className="accent headline-accent" style={style}>
              {highlighted[1]}
            </em>
          );
        }

        return part.split(/(\s+)/).map((word, wordIndex) =>
          /^\s+$/.test(word) || !word ? (
            word
          ) : (
            <span key={`${partIndex}-${wordIndex}`} className="headline-word" style={{ "--w": index++ } as CSSProperties}>
              {word}
            </span>
          ),
        );
      })}
    </>
  );
}
