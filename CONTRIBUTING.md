# Contributing

Thanks for your interest in improving TOGAF Navigator.

## Before you start

- Read [public.md](./public.md).
- This is a **frontend-only** learning app. There is no backend, database, authentication, or external API — please keep it that way.
- All content is **original**. Do not paste official TOGAF® standard text. Explain concepts in your own clear, practical words.

## Ground rules for content

- Every concept, phase, technique or scenario should be accurate to TOGAF 10 in spirit, but written originally.
- Prefer concrete, real-sounding examples over abstract definitions.
- Keep the six-domain colour coding consistent (Business, Data, Application, Technology, Governance, Requirements).
- Content lives in `src/data/*.ts` and is strongly typed against `src/types/index.ts`. Add to the data files rather than hard-coding content in components.

## Dev workflow

```bash
npm install
npm run dev      # http://localhost:5312
npm run lint
npm run build    # type-safe production build
```

## Pull requests

- Keep changes componentized and typed.
- Run `npm run lint` and `npm run build` before opening a PR.
- Describe what you changed and why, and include a screenshot for UI changes.

TOGAF® is a registered trademark of The Open Group. This project is an independent, unofficial learning aid and is not affiliated with or endorsed by The Open Group.
