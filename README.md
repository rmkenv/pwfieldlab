# Pipewrench Field Lab

The training side of Pipewrench. Pipewrench interviews retiring public works and skilled trades staff and turns what they know into SOPs. Field Lab gives the rest of the crew hands-on practice using AI on the job.

It covers Department of Public Works (DPW) and Publicly Owned Treatment Works (POTW) roles, including administrative support. All records are fictional. This is not operator certification, regulatory guidance, or authorization to perform work.

## Modules

| Route | Module | What it is |
|---|---|---|
| `/workspace` | Practice library | Default. Work orders by department, with coaching and saved progress |
| `/workspace/advanced` | Field Workspace | Longer job files, prompt templates and versions |
| `/practice` | Simulator | Work orders in guided, challenge or assessment mode |
| `/ops` | Field Ops | Game-style shift calls |
| `/quest` | AI Quest | Evidence-gathering campaign |
| `/game` | Academy | Missions, ranks and badges |
| `/training` | Original training | Seven short training stops |

The shared header, module list and product name live in `lib/brand.js` and `components/BrandBar.jsx`.

## Run locally

1. Install Node.js 22 and npm.
2. Run `npm install`.
3. Copy `env.example` to `.env.local` and configure an approved Ollama endpoint and model, or set `AI_PROVIDER=openrouter` with `OPENROUTER_API_KEY` and `OPENROUTER_MODEL`.
4. Run `npm run dev` and open http://localhost:3000.
5. Run `npm run build` before deploying to Vercel. Configure the same environment variables in the deployment settings. Never commit secrets.

Set `NEXT_PUBLIC_PIPEWRENCH_URL` to show an "Open Pipewrench" button in the header. Leave it empty to hide the button.

## Saved progress

Progress is stored in each learner's browser. The storage keys keep their original `publicworks-ai-*` names on purpose: renaming them would erase existing progress.

## Safe use

Use approved AI services and sanitized data. Qualified personnel, current permits, agency procedures and operator-in-charge decisions remain authoritative. Do not use AI to authorize process changes, chemical dosing, confined-space entry, traffic control, regulatory submissions or equipment release.

Original MIT license and attribution retained.
