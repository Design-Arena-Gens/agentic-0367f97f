import { VideoPlan } from "@/lib/dailyPlan";
import { clsx } from "clsx";

interface UploadSchedulerProps {
  plans: VideoPlan[];
}

const YOUTUBE_SETTINGS = [
  {
    label: "Audience",
    value: "Not made for kids",
    detail: "Keep comments + monetization active"
  },
  {
    label: "Category",
    value: "People & Blogs or Entertainment",
    detail: "Split-test weekly based on performance"
  },
  {
    label: "Visibility",
    value: "Schedule",
    detail: "12:00 PM & 08:00 PM IST slots"
  },
  {
    label: "Playlist",
    value: "Daily Viral Shorts",
    detail: "Ensures binge loop"
  }
];

export function UploadScheduler({ plans }: UploadSchedulerProps) {
  return (
    <section className="glass rounded-[32px] border border-white/12 p-6 lg:p-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl text-white">Auto Upload Stack</h2>
          <p className="text-sm text-white/60">
            Daily automation cadence mapped for YouTube Studio scheduling.
          </p>
        </div>
        <span className="rounded-full border border-neon/40 bg-neon/10 px-4 py-2 text-xs font-semibold text-neon">
          Status: Ready to Queue
        </span>
      </header>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {plans.map((plan) => (
          <div key={plan.id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">
              {plan.publishSlot}
            </p>
            <h3 className="mt-2 font-display text-xl text-white">{plan.title}</h3>
            <p className="mt-2 text-sm text-white/60">Upload with full description + hashtags.</p>
            <div className="mt-4 space-y-2 text-sm text-white/70">
              <p>
                <span className="text-neon">Category:</span> {plan.category}
              </p>
              <p>
                <span className="text-neon">Focus:</span> {plan.analyticsFocus[0]}
              </p>
              <p>
                <span className="text-neon">Loop Cue:</span> {plan.subtitles.at(-1)?.text}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {YOUTUBE_SETTINGS.map((setting) => (
          <div
            key={setting.label}
            className={clsx(
              "rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-4"
            )}
          >
            <p className="text-xs uppercase tracking-[0.35em] text-white/50">
              {setting.label}
            </p>
            <h4 className="mt-2 font-display text-lg text-white">{setting.value}</h4>
            <p className="mt-2 text-sm text-white/70">{setting.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
