import { ArrowUpRight, ChevronDown, Lock } from "lucide-react";
import { type Project } from "@/data/resume";
import { GitHubIcon } from "./icons";
import { RichText } from "./RichText";

const linkClass = "btn-organic focus-organic inline-flex min-h-11 items-center gap-2 px-4 text-sm font-semibold";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-[var(--border-soft)] bg-[var(--surface)] p-6 sm:p-8">
      <p className="text-xs font-semibold tracking-wide text-[var(--accent)]">
        {project.badge === "internal" ? "Professional work · Zebra Technologies" : project.badge === "open-source" ? "Personal project · Open source" : "Personal project"}
      </p>
      <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-[var(--text)]">
        {project.title}
      </h3>
      <p className="mt-3 leading-relaxed text-[var(--text-muted)]">{project.summary}</p>
      <p className="mt-5 border-l-2 border-[var(--accent)] pl-4 text-sm font-semibold leading-relaxed text-[var(--text)]">
        {project.highlight}
      </p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
        {project.tech.slice(0, 5).map((tech) => (
          <li key={tech} className="rounded-lg bg-[color-mix(in_oklab,var(--color-tide)_18%,var(--surface))] px-2.5 py-1 text-xs font-medium text-[var(--accent)]">
            {tech}
          </li>
        ))}
      </ul>
      <details className="group mt-6 border-t border-[var(--border-soft)] pt-4">
        <summary className="focus-organic flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg text-sm font-semibold text-[var(--text)] [&::-webkit-details-marker]:hidden">
          <span>Engineering details<span className="sr-only">: {project.title}</span></span>
          <ChevronDown aria-hidden="true" className="size-4 shrink-0 transition-transform group-open:rotate-180" />
        </summary>
        <dl className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--text-muted)]">
          {([
            ["Problem", project.star.s],
            ["Scope", project.star.t],
            ["Implementation", project.star.a],
            ["Delivered", project.star.r],
          ] as const).map(([label, text]) => (
            <div key={label}>
              <dt className="font-semibold text-[var(--text)]">{label}</dt>
              <dd className="mt-1"><RichText text={text} /></dd>
            </div>
          ))}
          <div>
            <dt className="font-semibold text-[var(--text)]">Full stack</dt>
            <dd className="mt-1">{project.tech.join(" · ")}</dd>
          </div>
        </dl>
      </details>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className={`${linkClass} bg-[var(--accent)] text-white hover:opacity-90`}>
            Try live demo<ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only"> for {project.title}</span>
          </a>
        )}
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className={`${linkClass} border border-[var(--border-soft)] text-[var(--text)] hover:border-[var(--accent)]`}>
            <GitHubIcon className="size-4" />View code
            <span className="sr-only"> for {project.title} on GitHub</span>
          </a>
        )}
        {project.badge === "internal" && (
          <p className="inline-flex min-h-11 items-center gap-2 text-xs text-[var(--text-muted)]">
            <Lock className="size-4" aria-hidden="true" />Internal tool · Source is proprietary
          </p>
        )}
      </div>
    </article>
  );
}
