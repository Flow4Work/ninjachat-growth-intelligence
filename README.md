# NinjaChat Head of Growth Intelligence

A data-backed growth workspace built for the **NinjaChat — Head of Growth** role.

- Live demo: https://ninjachat-head-of-growth-intelligence.vercel.app
- Job posting: https://www.ninjachat.ai/careers/head-of-growth

> Unofficial portfolio by Leo Park. Not affiliated with NinjaChat. Built from public data only; all figures are estimates collected on 2026-12-21.

## What's inside

| Section | Contents |
| --- | --- |
| Overview | Traffic and acquisition snapshot, competitor benchmark (Poe, Monica, Abacus AI, Mammouth AI, Sider, OpenRouter and more), 29 public reviews, growth opportunities |
| Creator Scout | 110 YouTube creators scored for UGC and influencer outreach fit (subscribers, average views, fit score) |
| Growth Research | 5 research tabs covering keyword demand, community mentions, competitor reviews and channels: 170 keywords, 21 community mentions, 14 partner and channel profiles |
| Plan | 90-day roadmap for the role in 19 tasks: UGC and creator engine, SEO and AI-search visibility, App Store optimization, growth experiments |

The live demo is read-only: every visitor gets a viewer session, with no sign-in and no access code. English is the default language; Korean is a toggle.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · SQLite (node:sqlite)

## Run locally

```bash
npm install
npm run dev     # http://127.0.0.1:6116
```
The database snapshot used by the demo lives in `seed/workspace.sqlite`.

## Notes on data and credentials

- No API keys or credentials live in this repository. Deployment-only settings are documented in `.env.example` and are set through the deployment platform's environment variables.
- Personal contact fields are stripped from viewer responses; the public demo shows aggregate and company data and public channel statistics only.
- Every metric is a public estimate (Vaneform traffic estimates, public review platforms, YouTube public stats) and is labelled as such in the UI.
