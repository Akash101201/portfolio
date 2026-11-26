import { profile, spokenLanguages } from "@/data/resume";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-flow mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
      <Reveal>
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading id="about-heading" eyebrow="About" title="A little background" />
          <div className="space-y-4 text-base leading-relaxed text-[var(--text-muted)]">
            <p>
              I’m {profile.name}, a software engineer based in Bengaluru. At Zebra Technologies,
              I work across web interfaces, backend services, and internal tools, collaborating
              with product and design to ship features for B2B products.
            </p>
            <p>
              My side projects let me explore beyond the day job: real-time communication with
              WebRTC in RiderLink, and native iOS development with on-device AI in NutriLift India.
              I’m interested in teams where I can own features end to end and deepen my engineering skills.
            </p>
            <p className="text-sm"><span className="font-semibold text-[var(--text)]">Languages:</span> {spokenLanguages.join(" · ")}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
