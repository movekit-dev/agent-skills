# MoveKit skill repository

This repository contains one Agent Skills skill, `movekit`, for importing owned exercise clips and building app features from local files.

- Keep `skills/movekit/SKILL.md` short. Put platform code in `references/`.
- Keep the two programs in `skills/movekit/scripts/` byte for byte with the website's `docs/movekit-api/examples/import.mjs` and `import.py`. Fix those examples first, then copy them here.
- Use the importer output: `movekit/catalog.json`, with an `exercises` array and `files.video.path` and `files.poster.path` relative to the catalog.
- Keep API keys out of app code, output, files and commits. Read `MOVEKIT_API_KEY` only in build tooling.
- Preserve reduced motion, muted loops, inline playback, poster fallbacks and video error handling.
- Use plain English, no em or en dashes, and no dependencies in repository tooling.
- Repository: https://github.com/movekit-dev/agent-skills
- Install: `npx skills add movekit-dev/agent-skills`

Run `node scripts/validate.mjs` before publishing.
