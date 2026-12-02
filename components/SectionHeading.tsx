import type { ReactNode } from "react";

type Props = {
  id: string;
  index: string;
  kicker: string;
  title: ReactNode;
  description?: string;
};

export default function SectionHeading({ id, index, kicker, title, description }: Props) {
  return (
    <header className="section-heading" data-reveal>
      <p className="section-kicker">
        <span className="section-index" aria-hidden="true">{index}</span>
        {kicker}
      </p>
      <h2 id={id} className="section-title">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </header>
  );
}
