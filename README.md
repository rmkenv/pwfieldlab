# Public Works AI Field Lab

Scenario-based AI literacy training for Department of Public Works (DPW) and Publicly Owned Treatment Works (POTW) employees, including administrative support. All records are fictional. This is not operator certification, regulatory guidance, or authorization to perform work.

## Run locally
1. Install Node.js 22 and npm.
2. Run `npm install`.
3. Copy `env.example` to `.env.local` and configure an approved Ollama endpoint/model (or configure AI_PROVIDER=openrouter, OPENROUTER_API_KEY and OPENROUTER_MODEL).
4. Run `npm run dev` and open http://localhost:3000.
5. Run `npm run build` before deploying to Vercel. Configure the same environment variables in the deployment settings. Never commit secrets.

The default workspace offers practical work orders, prompt coaching, feedback and saved progress. Additional routes: /game, /quest, /ops, /practice, /training and /workspace/advanced.

Use approved AI services and sanitized data. Qualified personnel, current permits, agency procedures and operator-in-charge decisions remain authoritative. Do not use AI to authorize process changes, chemical dosing, confined-space entry, traffic control, regulatory submissions or equipment release.

Original MIT license and attribution retained.

## Municipal shift simulator (v2)
The home page now opens a dispatch queue with DPW, POTW and support tracks. Seven new tickets include conflicting updates, offline scripted AI examples or optional live AI, handoff coaching and a locally saved after-action report. Scores are heuristic training feedback, not certification. The older workspace remains at `/workspace` as supplemental practice.
