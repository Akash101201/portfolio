import { certifications, education, spokenLanguages } from "@/lib/data";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Education() {
  return (
    <Section id="education" index="05" title="Education & Certifications">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="mb-6 font-mono text-sm uppercase tracking-wider text-emerald-400">
            Education
          </h3>
          <div className="space-y-6">
            {education.map((item, i) => (
              <Reveal key={item.degree} delay={i * 100}>
                <div className="border-l-2 border-white/10 pl-5 transition-colors hover:border-emerald-500/50">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h4 className="font-semibold text-zinc-100">
                      {item.degree}
                    </h4>
                    <span className="font-mono text-xs text-zinc-500">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-zinc-400">{item.school}</p>
                  <p className="mt-0.5 text-sm text-zinc-500">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-6 font-mono text-sm uppercase tracking-wider text-emerald-400">
            Certifications
          </h3>
          <ul className="space-y-3">
            {certifications.map((cert, i) => (
              <Reveal key={cert} delay={i * 75}>
                <li className="flex items-start gap-3 text-sm text-zinc-300">
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {cert}
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={200}>
            <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <h3 className="font-mono text-sm uppercase tracking-wider text-emerald-400">
                Languages Spoken
              </h3>
              <p className="mt-3 text-sm text-zinc-300">
                {spokenLanguages.join(" · ")}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
