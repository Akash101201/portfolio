import { projects } from "@/lib/data";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" index="04" title="Projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal
            key={project.title}
            delay={(i % 2) * 100}
            className={i === 0 ? "md:col-span-2" : ""}
          >
            <article
              className={`group h-full rounded-xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:-translate-y-1 hover:border-emerald-500/30 ${
                i === 0 ? "sm:p-8" : ""
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3
                  className={`font-semibold text-zinc-100 transition-colors group-hover:text-emerald-400 ${
                    i === 0 ? "text-xl" : ""
                  }`}
                >
                  {project.title}
                </h3>
                {project.org && (
                  <span className="font-mono text-xs text-zinc-500">
                    {project.org}
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
