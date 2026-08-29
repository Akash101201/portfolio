import { experience } from "@/lib/data";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" index="03" title="Experience">
      <div className="relative space-y-12 border-l border-white/10 pl-8">
        {experience.map((job, i) => (
          <Reveal key={job.role} delay={i * 100}>
            <div className="relative">
              <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-emerald-400 bg-zinc-950" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl font-semibold text-zinc-50">
                  {job.role}
                  <span className="text-emerald-400"> · {job.company}</span>
                </h3>
                <span className="font-mono text-sm text-zinc-500">
                  {job.period}
                </span>
              </div>
              <p className="mt-1 text-sm text-zinc-500">
                {job.location}
                {job.highlight && (
                  <span className="ml-3 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                    {job.highlight}
                  </span>
                )}
              </p>
              <ul className="mt-4 space-y-2.5">
                {job.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-3 text-sm leading-relaxed text-zinc-400"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
