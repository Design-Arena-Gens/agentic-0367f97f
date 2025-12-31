# Agentic Shorts Command Center

Autonomous web dashboard that plans, scripts, and schedules two viral-ready YouTube Shorts every single day. Designed for a self-governing content workflow focused on retention, comments, and shares.

## ✨ Capabilities

- Generates two daily Shorts plans across high-performing niches (motivation, AI & future, horror, emotional, shocking facts, trending).
- Crafts 30–45 second Hinglish scripts with viral hooks, emotional pacing, and loopable endings.
- Produces synced voiceover copy, subtitle blueprint with time markers, and AI video prompts (Runway, Pika, Sora ready).
- Bundles YouTube metadata: optimized titles, SEO descriptions, curated hashtag mix.
- Outlines upload automation checklist, scheduling slots (12 PM / 8 PM IST), and analytics priorities for continuous improvement.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to view the daily drop plan.

## 🛠️ Stack

- Next.js 14 (App Router, React Server Components)
- Tailwind CSS for atomic styling
- date-fns & date-fns-tz for timezone aware scheduling

## 📁 Key Structure

```
app/                # Layout + dashboard UI
components/         # Reusable planning modules
lib/dailyPlan.ts    # Agent logic generating scripts, prompts, metadata
```

## 📈 Daily Ops Flow

1. Review the two generated plans each morning.
2. Feed the AI prompts into Runway/Pika/Sora for visuals.
3. Record or synthesize the provided voiceover script.
4. Burn in subtitles per blueprint, keep emojis minimal.
5. Schedule uploads at 12 PM & 8 PM IST with provided metadata.
6. Track retention, comments, shares; feed insights into tomorrow's cycle.

## ✅ Quality Guardrails

- Zero copyrighted footage; rely on AI + original captures.
- Hooks fire within first two seconds; ending loops to frame one.
- Captions, CTA overlays, and pacing tuned for infinite replay.

## 📦 Deployment

Ready for Vercel:

```bash
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-0367f97f
```

After deployment, verify via:

```bash
curl https://agentic-0367f97f.vercel.app
```

Stay consistent. Iterate from analytics. Grow fast.*** End Patch
