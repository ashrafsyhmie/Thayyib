# Thayyib

**Group:** Low Battery · **Award:** 2nd Place — PRO-C Prompt Quest AI Mini Hackathon · **Live Demo:** [thayyib.vercel.app](https://thayyib.vercel.app/)

Thayyib is an AI-assisted halal compliance intelligence platform for food manufacturers. It replaces scattered spreadsheets, email threads, paper certificates, and manual reminders with one workspace for supplier compliance, document evidence, expiry tracking, audit readiness, and auditable AI risk signals.

## Product Walkthrough (30s)

[![Watch the Thayyib 30-second launch video (1080p with audio)](apps/web/public/media/thayyib-launch-poster.webp)](https://thayyib.vercel.app/media/thayyib-launch.mp4)

> **[▶ Watch 30s Launch Film (1080p MP4 with audio)](https://thayyib.vercel.app/media/thayyib-launch.mp4)** · [Watch on the live landing page](https://thayyib.vercel.app/#product-demo) · [Repo video file](apps/web/public/media/thayyib-launch.mp4)  
> *Launch film created with [`/brag`](https://github.com/latent-spaces/brag). Music: Sascha Ende, [ende.app](https://ende.app/en) (CC BY 4.0).*

<details>
<summary>Preview animated landing demo (GIF)</summary>

![Thayyib animated landing demo](apps/web/public/portfolio/thayyib-landing-demo.gif)

</details>

## Demo Access

Open **[thayyib.vercel.app](https://thayyib.vercel.app/)** and click **Continue with Demo Account** on `/login` for instant one-click access, or sign in with:

```text
Email: thayyib.demo.2026@gmail.com
Password: ThayyibDemo123!
```

You can also create your own account at `/register` — Thayyib provisions a separate company workspace for each new user.

## What It Does

- **Compliance Command Center:** Live audit readiness score, priority actions, supplier certificate health, and inventory evidence coverage.
- **Supplier & Document Management:** Track supplier halal certificates, expiry windows, COAs, SOPs, and linked evidence metadata.
- **OCR & AI Document Analyzer:** Extract ingredient text from uploaded documents and flag potential halal compliance risks with confidence scores, cited sources, and recommended next actions.
- **Audit Readiness & Notifications:** Organize checklist progress by compliance pillar, export audit summaries, and surface expiry reminders early.

## AI Safety

Thayyib is decision support software. It flags potential risks with clear verification guidance:

```text
Potential risk detected. Please verify with a qualified halal compliance officer.
```

It never claims final halal/non-halal certification status and does not replace qualified halal compliance officers or certification bodies.

## Quick Start

### 1. Prerequisites

- Node.js 22 or newer
- npm
- Git
- Optional: a Supabase account if running your own backend project

### 2. Clone and install

```bash
git clone https://github.com/ashrafsyhmie/Thayyib.git
cd Thayyib/apps/web
npm install
```

### 3. Configure environment

```bash
cp .env.example .env.local
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

The committed `.env.example` includes the hackathon Supabase project URL and publishable browser key (`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`). Never commit `service_role` keys, database passwords, or `OPENAI_API_KEY`.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and use **Continue with Demo Account** on `/login` or register a new account.

## Full Supabase Setup

To run against your own Supabase backend:

1. Create a Supabase project and copy the Project URL and publishable key from **Project Settings > API** into `apps/web/.env.local`.
2. Run `supabase/schema.sql` (plus any relevant `supabase/*-upgrade.sql` scripts) in the Supabase SQL Editor.
3. Configure Authentication (disable email confirmation or confirm users manually for local demos).
4. Optionally seed the demo workspace:

```bash
cd apps/web
npm run seed:demo-user
```

See [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for full details.

## AI Analyzer Configuration

To enable OpenAI-backed risk analysis, add these server-only variables to `apps/web/.env.local`:

```env
OPENAI_API_KEY=your_openai_project_api_key_here
OPENAI_MODEL=gpt-5.4-mini
```

Never expose `OPENAI_API_KEY` with a `NEXT_PUBLIC_` prefix.

## Tech Stack

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS
- **Backend & Storage:** Supabase Auth, PostgreSQL, Storage
- **OCR & AI:** Tesseract.js, pdf-parse, Mammoth, OpenAI-compatible analyzer
- **Testing & Tooling:** Vitest, Playwright, ESLint

## Useful Commands

```bash
cd apps/web
npm run lint
npm run test
npm run build
```

## Project Structure

```text
apps/web/                 Next.js web app & cloud-optimized launch media
supabase/                 Database schema, storage setup, upgrade scripts
context/                  Product, engineering, AI, and business context
api-testing/              Postman collection and API testing notes
SUPABASE_SETUP.md         Detailed Supabase configuration guide
TESTING.md                Test procedure
MANUAL_TESTING_CHECKLIST.md
```
