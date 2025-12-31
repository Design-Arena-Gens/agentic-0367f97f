import { generateDailyPlan } from "@/lib/dailyPlan";
import { VideoPlanCard } from "@/components/VideoPlanCard";
import { UploadScheduler } from "@/components/UploadScheduler";
import { PerformancePanel } from "@/components/PerformancePanel";

export default function Home() {
  const plan = generateDailyPlan();

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-12 px-5 py-14 lg:px-10">
      <header className="glass mt-4 rounded-[36px] border border-neon/20 bg-gradient-to-br from-neon/10 via-transparent to-sunset/20 p-8 shadow-glow">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="font-display text-4xl text-white md:text-5xl">
              Agentic Shorts Command Center
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/70">
              Daily autonomous workflow generating two viral-ready YouTube Shorts — crafted to maximise
              watch time, shares, and comment loops. Zero hesitation. Ship twice a day, every day.
            </p>
          </div>
          <div className="rounded-3xl border border-white/20 bg-white/10 px-6 py-4 text-right">
            <p className="text-xs uppercase tracking-[0.35em] text-white/60">Today</p>
            <p className="mt-2 font-display text-xl text-neon">{plan.dateLabel}</p>
            <p className="text-sm text-white/60">
              Drops at {plan.plans[0].publishSlot.split("|")[0].trim()} &{" "}
              {plan.plans[1].publishSlot.split("|")[0].trim()}
            </p>
          </div>
        </div>
      </header>

      <section className="grid gap-10">
        {plan.plans.map((videoPlan, index) => (
          <VideoPlanCard key={videoPlan.id} plan={videoPlan} index={index} />
        ))}
      </section>

      <UploadScheduler plans={plan.plans} />

      <PerformancePanel plans={plan.plans} />

      <footer className="mb-12 text-center text-xs uppercase tracking-[0.35em] text-white/40">
        Built for relentless consistency • Updated daily • Focus: retention &gt; views
      </footer>
    </main>
  );
}
