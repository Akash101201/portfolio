import { skillGroups } from "@/lib/data";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" index="02" title="Skills">
      <div className="grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.category} delay={(i % 2) * 100}>
            <div className="h-full rounded-xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-emerald-500/30">
              <h3 className="font-mono text-sm uppercase tracking-wider text-emerald-400">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-zinc-300"
                  >
                    {skill}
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
