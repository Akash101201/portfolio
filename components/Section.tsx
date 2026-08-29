import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionProps = {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
};

export default function Section({ id, index, title, children }: SectionProps) {
  return (
    <section
      id={id}
      className="mx-auto max-w-5xl scroll-mt-24 px-6 py-20 sm:py-24"
    >
      <Reveal>
        <p className="mb-2 font-mono text-sm text-emerald-400">{index}</p>
        <h2 className="mb-10 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
          {title}
        </h2>
      </Reveal>
      {children}
    </section>
  );
}
