import { achievements } from "@/lib/data";
import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" index="01" title="About">
      <div className="grid gap-12 md:grid-cols-5">
        <Reveal className="md:col-span-2">
          <p className="leading-relaxed text-zinc-400">
            Full-Stack Engineer in Bengaluru with strong JavaScript and
            TypeScript across React and Angular front-ends and Node.js, REST,
            and GraphQL services — backed by MongoDB and SQL data modeling.
          </p>
          <p className="mt-4 leading-relaxed text-zinc-400">
            I write production-ready, well-tested code shipped through CI/CD on
            Google Cloud Platform, and take a data-driven approach to new
            features. I have architected microservices that sustain thousands
            of messages per second and collaborate closely with product,
            design, and engineering to turn vision into reliable B2B products.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 md:col-span-3">
          {achievements.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <div className="h-full rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-emerald-500/30">
                <div className="flex items-center gap-2">
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-4 w-4 shrink-0 text-emerald-400"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <h3 className="font-semibold text-zinc-100">{item.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
