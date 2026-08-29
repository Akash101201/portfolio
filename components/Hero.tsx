import { EMAIL, heroStats, LINKEDIN, LOCATION, RESUME_URL } from "@/lib/data";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-5xl px-6 pb-20 pt-36 sm:pt-44"
    >
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Open to full-time roles · {LOCATION} · Hybrid / Remote
        </span>
      </Reveal>

      <Reveal delay={100}>
        <h1 className="mt-6 text-5xl font-bold tracking-tight text-zinc-50 sm:text-6xl">
          Akash Shankar
        </h1>
      </Reveal>

      <Reveal delay={200}>
        <p className="mt-3 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-3xl font-semibold tracking-tight text-transparent sm:text-4xl">
          Full-Stack Engineer
        </p>
      </Reveal>

      <Reveal delay={300}>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
          I build fast, elegant web UIs and scale the Node.js backends behind
          them — React, Angular, and TypeScript on the front, REST/GraphQL
          microservices on the back, shipped through CI/CD on Google Cloud
          Platform.
        </p>
      </Reveal>

      <Reveal delay={400}>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${EMAIL}`}
            className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
          >
            Get in Touch
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
          >
            Download Résumé
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-zinc-400 underline-offset-4 transition-colors hover:text-emerald-400 hover:underline"
          >
            LinkedIn →
          </a>
        </div>
      </Reveal>

      <Reveal delay={500}>
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
          {heroStats.map((stat) => (
            <div key={stat.label} className="bg-zinc-950 px-6 py-5">
              <dt className="order-2 mt-1 text-xs text-zinc-500">
                {stat.label}
              </dt>
              <dd className="text-2xl font-bold text-emerald-400 sm:text-3xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
