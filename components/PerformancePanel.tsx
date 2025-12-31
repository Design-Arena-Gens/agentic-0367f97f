import { VideoPlan } from "@/lib/dailyPlan";

interface PerformancePanelProps {
  plans: VideoPlan[];
}

const DAILY_ROUTINES = [
  {
    title: "Morning Pulse (9:00 AM IST)",
    points: [
      "Scan Shorts feed filters: Motivation, Horror, Tech",
      "Log top 5 hook structures into knowledge base",
      "Note retention killers in previous uploads"
    ]
  },
  {
    title: "Midday Production (11:00 AM IST)",
    points: [
      "Generate storyboard beats via Runway Gen-2 prompt",
      "Render AI voice with ElevenLabs premade studio voice",
      "Upload to Descript for auto subtitle polishing"
    ]
  },
  {
    title: "Evening Optimization (7:15 PM IST)",
    points: [
      "Review post analytics for 24h rolling",
      "Respond to top 20 comments with CTA hooks",
      "Prep tomorrow seed topics from Google Trends"
    ]
  }
];

export function PerformancePanel({ plans }: PerformancePanelProps) {
  return (
    <section className="glass rounded-[32px] border border-white/12 p-6 lg:p-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl text-white">Ops Intelligence</h2>
          <p className="text-sm text-white/60">
            Feedback loop priorities to grow watch time, comments, shares.
          </p>
        </div>
        <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white/70">
          KPI focus: Retention & Shares
        </span>
      </header>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <div key={plan.id} className="rounded-3xl border border-neon/20 bg-neon/5 p-5">
            <p className="text-xs uppercase tracking-[0.25em] text-neon/80">
              {plan.category}
            </p>
            <h3 className="mt-2 font-display text-lg text-white">Next Measurement Loop</h3>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>• Track retention drop after hook — tighten first b-roll if needed.</li>
              <li>• Pin comment teasing evening drop to push session time.</li>
              <li>• Clip out 6s teaser for Instagram cross-post.</li>
            </ul>
          </div>
        ))}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="text-xs uppercase tracking-[0.25em] text-white/50">Daily Cadence</p>
          <h3 className="mt-2 font-display text-lg text-white">Automation Ritual</h3>
          <div className="mt-3 space-y-4 text-sm text-white/70">
            {DAILY_ROUTINES.map((routine) => (
              <div key={routine.title}>
                <p className="font-semibold text-white/80">{routine.title}</p>
                <ul className="mt-2 space-y-1">
                  {routine.points.map((point) => (
                    <li key={point}>• {point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
