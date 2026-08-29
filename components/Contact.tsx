import { EMAIL, LINKEDIN, PHONE, PHONE_DISPLAY, RESUME_URL } from "@/lib/data";
import Reveal from "./Reveal";
import Section from "./Section";

const channels = [
  {
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    label: "Phone",
    value: PHONE_DISPLAY,
    href: `tel:${PHONE.replace(/\s/g, "")}`,
  },
  {
    label: "LinkedIn",
    value: "akash-shankar-450290212",
    href: LINKEDIN,
  },
];

export default function Contact() {
  return (
    <Section id="contact" index="06" title="Contact">
      <Reveal>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-400">
          I&apos;m actively looking for full-time opportunities in Bengaluru —
          hybrid or remote. If you&apos;re hiring a full-stack engineer who
          ships fast, tested, production-ready features, I&apos;d love to talk.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {channels.map((channel, i) => (
          <Reveal key={channel.label} delay={i * 100}>
            <a
              href={channel.href}
              target={channel.label === "LinkedIn" ? "_blank" : undefined}
              rel={channel.label === "LinkedIn" ? "noopener noreferrer" : undefined}
              className="block h-full rounded-xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:-translate-y-1 hover:border-emerald-500/30"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                {channel.label}
              </p>
              <p className="mt-2 break-words text-sm font-medium text-zinc-100">
                {channel.value}
              </p>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal delay={300}>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={`mailto:${EMAIL}?subject=Opportunity for Akash Shankar`}
            className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
          >
            Email Me
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
          >
            View Résumé
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
