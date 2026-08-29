import { EMAIL, LINKEDIN, LOCATION } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="font-mono text-sm text-zinc-500">
          akash<span className="text-emerald-400">.sh</span>
        </p>
        <p className="text-sm text-zinc-500">
          {LOCATION} ·{" "}
          <a
            href={`mailto:${EMAIL}`}
            className="transition-colors hover:text-emerald-400"
          >
            {EMAIL}
          </a>{" "}
          ·{" "}
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-emerald-400"
          >
            LinkedIn
          </a>
        </p>
        <p className="text-xs text-zinc-600">
          © {new Date().getFullYear()} Akash Shankar
        </p>
      </div>
    </footer>
  );
}
