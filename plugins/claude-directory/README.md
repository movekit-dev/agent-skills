# MoveKit for Claude

[MoveKit](https://movekit.com) provides a curated library of looping 16:9 3D exercise animations with posters, target muscles, equipment labels, and audited step-by-step form cues. This plugin connects Claude to MoveKit's public catalogue (`https://movekit.com/mcp/catalog`) and adds a coaching and exercise lookup skill (`movekit`).

## What MoveKit includes

MoveKit exposes eight read-only, keyless tools over HTTPS:

- `search_exercises`: search exercises by name, muscle group, or equipment to resolve real MoveKit exercise IDs.
- `render_workout_plan`: display an interactive looping 3D workout card with sets, reps, cues, and one-tap exercise swapping.
- `show_exercise`: display a single 3D looping exercise demonstration with muscles, equipment, and expandable form cues.
- `browse_exercises`: open a searchable visual exercise picker filtered by query, muscle, or equipment.
- `get_exercise` and `get_exercise_cues`: inspect public exercise metadata and audited form cues.
- `find_alternatives`: swap an exercise for movements targeting the same primary muscles.
- `list_filters`: list available muscle groups and equipment types with counts.
- `check_coverage`: check up to 200 exercise names against MoveKit's catalogue conservatively.

## Getting started

Add the connector directly in Claude at [claude.ai/directory/connectors/movekit](https://claude.ai/directory/connectors/movekit), or see setup details and platform guides at [movekit.com/mcp-server](https://movekit.com/mcp-server).

No MoveKit account or sign-in is required to use the public catalogue tools.

## Ask it

- Build a 4-exercise dumbbell upper-body workout and show looping 3D demos.
- Show me the form cues and muscles worked for Romanian deadlift.
- Find bodyweight alternatives to barbell bench press.
- Check MoveKit coverage for this list of 25 gym exercises.

## Privacy

- Every tool is read-only and keyless; no account or sign-in is required.
- Your assistant sends MoveKit only the parameters of each tool call (exercise queries, filters, or exercise lists for coverage checks).
- Read the full [Privacy Policy](https://movekit.com/privacy) and [Terms of Service](https://movekit.com/terms).

## Support and License

Support: [movekit.com/contact](https://movekit.com/contact) | License: [MIT](LICENSE)
