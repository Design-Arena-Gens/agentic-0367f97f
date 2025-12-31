import { Fragment } from "react";
import { SubtitleLine, VideoPlan } from "@/lib/dailyPlan";
import { clsx } from "clsx";

interface SectionProps {
  title: string;
  children: React.ReactNode;
  accent?: "primary" | "secondary";
}

const Section = ({ title, children, accent = "primary" }: SectionProps) => (
  <div
    className={clsx(
      "rounded-3xl border border-white/10 p-5 lg:p-6",
      accent === "primary" ? "bg-white/4" : "bg-black/30"
    )}
  >
    <h3 className="font-display text-lg font-semibold text-white/90">{title}</h3>
    <div className="mt-3 text-sm leading-relaxed text-white/70">{children}</div>
  </div>
);

const List = ({
  items,
  className
}: {
  items: string[];
  className?: string;
}) => (
  <ul className={clsx("mt-2 space-y-2 text-white/70", className)}>
    {items.map((item) => (
      <li key={item} className="flex gap-2 text-sm leading-relaxed">
        <span className="mt-1 inline-flex h-2 w-2 flex-shrink-0 rounded-full bg-neon" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const SubtitleBlock = ({ subtitles }: { subtitles: SubtitleLine[] }) => (
  <div className="grid gap-2 text-xs sm:text-sm">
    {subtitles.map((line) => (
      <div
        key={line.cue}
        className="glass flex flex-col rounded-xl border border-white/5 px-3 py-2 text-white/80 sm:flex-row sm:items-center sm:justify-between"
      >
        <span className="font-mono text-[11px] uppercase tracking-wide text-neon/80 sm:w-32">
          {line.cue}
        </span>
        <span className="mt-1 sm:mt-0">{line.text}</span>
      </div>
    ))}
  </div>
);

export function VideoPlanCard({ plan, index }: { plan: VideoPlan; index: number }) {
  const gradients = [
    "from-neon/20 via-transparent to-sunset/20",
    "from-sunset/30 via-transparent to-neon/30"
  ];

  return (
    <article className="relative overflow-hidden rounded-[32px] border border-white/12 bg-gradient-to-br from-white/[0.02] to-white/[0.01] p-6 shadow-glow transition hover:border-neon/40 lg:p-8">
      <div
        className={clsx(
          "pointer-events-none absolute inset-0 opacity-60 blur-3xl",
          gradients[index % gradients.length]
        )}
      />

      <header className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-neon">
            Slot {index + 1}
          </span>
          <h2 className="mt-3 font-display text-2xl text-white">{plan.publishSlot}</h2>
          <p className="text-sm uppercase tracking-[0.24em] text-white/40">
            {plan.category}
          </p>
        </div>
        <div className="glass relative z-10 rounded-2xl px-4 py-3 text-right">
          <p className="text-xs uppercase text-white/50">Core Theme</p>
          <p className="font-display text-lg text-white">{plan.theme}</p>
        </div>
      </header>

      <div className="relative z-10 mt-6 grid gap-6 lg:grid-cols-2">
        <Section title="Hook">{plan.hook}</Section>
        <Section title="Video Prompt" accent="secondary">
          {plan.videoPrompt}
        </Section>
      </div>

      <div className="relative z-10 mt-6 grid gap-6 lg:grid-cols-2">
        <Section title="Script Blueprint">
          {plan.script.split("\n\n").map((paragraph) => (
            <p key={paragraph} className="mt-3 first:mt-0">
              {paragraph}
            </p>
          ))}
        </Section>
        <Section title="Voiceover Map" accent="secondary">
          {plan.voiceover.split("\n").map((line) => (
            <p key={line} className="mt-2 first:mt-0">
              {line}
            </p>
          ))}
        </Section>
      </div>

      <div className="relative z-10 mt-6 grid gap-6 lg:grid-cols-2">
        <Section title="Subtitles Blueprint">
          <SubtitleBlock subtitles={plan.subtitles} />
        </Section>
        <Section title="Quality Focus">
          <List items={plan.qualityChecklist} />
        </Section>
      </div>

      <div className="relative z-10 mt-6 grid gap-6 lg:grid-cols-2">
        <Section title="Title & Description">
          <div className="glass rounded-2xl border border-white/5 px-4 py-3">
            <p className="font-display text-lg text-white">{plan.title}</p>
            <p className="mt-2 text-sm text-white/70">{plan.description}</p>
          </div>
          <div className="mt-4">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">Hashtags</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {plan.hashtags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neon"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Section>
        <Section title="Analytics Triggers" accent="secondary">
          <List items={plan.analyticsFocus} className="mt-0" />
        </Section>
      </div>
    </article>
  );
}
