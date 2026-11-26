import { ArrowUpRight, Briefcase, GraduationCap } from "lucide-react";
import { education, experience } from "@/data/resume";
import { Reveal } from "./Reveal";
import { RichText } from "./RichText";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section-flow mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <Reveal>
        <SectionHeading
          id="experience-heading"
          eyebrow="Professional experience"
          title="Production engineering at Zebra"
          description="From intern to software engineer: shipping B2B web applications, APIs, and internal developer tools."
        />
      </Reveal>
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <ol className="space-y-8">
          {experience.map((job) => (
            <li key={job.role}>
              <Reveal>
                <div className="border-l-2 border-[var(--accent)] pl-5 sm:pl-6">
                  <p className="text-sm font-medium text-[var(--accent)]">{job.company} · {job.period}</p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-[var(--text)]">{job.role}</h3>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span><RichText text={bullet} /></span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <aside aria-label="Career background" className="space-y-5">
          <Reveal>
            <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--surface)] p-6">
              <h3 className="flex items-center gap-2 font-display text-xl font-medium text-[var(--text)]">
                <Briefcase className="size-5 text-[var(--accent)]" aria-hidden="true" />Engineering scope
              </h3>
              <dl className="mt-5 space-y-5 text-sm leading-relaxed">
                <div><dt className="font-semibold text-[var(--text)]">Production web applications</dt><dd className="mt-1 text-[var(--text-muted)]">React and Angular interfaces across 4+ B2B products.</dd></div>
                <div><dt className="font-semibold text-[var(--text)]">Features across the stack</dt><dd className="mt-1 text-[var(--text-muted)]">Node.js services, REST and GraphQL APIs, MongoDB and SQL.</dd></div>
                <div><dt className="font-semibold text-[var(--text)]">AI developer tools</dt><dd className="mt-1 text-[var(--text-muted)]">Figma-to-code generation and JIRA defect diagnosis inside VS Code.</dd></div>
              </dl>
              <a href="#projects" className="focus-organic mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--accent)]">
                Explore the work<ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
          <Reveal>
            <div className="rounded-3xl border border-[var(--border-soft)] p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-medium text-[var(--text)]">
                <GraduationCap className="size-5 text-[var(--accent)]" aria-hidden="true" />Education
              </h3>
              {education.map((item) => (
                <div key={item.degree} className="mt-4 text-sm leading-relaxed">
                  <p className="font-medium text-[var(--text)]">{item.degree}</p>
                  <p className="mt-1 text-[var(--text-muted)]">{item.school} · {item.period}</p>
                  <p className="mt-2 text-[var(--text-muted)]">{item.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </aside>
      </div>
    </section>
  );
}
