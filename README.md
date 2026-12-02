![MoveKit agent plugin, skills, and MCP server](assets/banner.webp)

# MoveKit agent plugin, skill, and MCP server

Connect [MoveKit](https://movekit.com) to **Claude Code, Claude Desktop, ChatGPT, Codex, Cursor, Copilot, VS Code, and Gemini CLI**. Search **588 looping 3D exercise animations** (across 16 primary muscles and 29 equipment types), inspect audited form cues, render interactive looping workout cards, check catalogue coverage, and integrate licensed H.264 MP4 clips and first-frame posters into web or mobile fitness apps.

Works **with no API key to start**: the remote MCP server searches the full 588-exercise public catalogue, and the importer downloads the 12 sample exercises (MP4 videos, posters, and JSON metadata) into your project. Add `MOVEKIT_API_KEY` from any MoveKit purchase to import everything you own or connect MoveKit Hosted URLs.

## Install as a plugin (Claude and Codex)

Claude Code and Claude marketplaces:

```bash
claude plugin marketplace add movekit-dev/agent-skills
claude plugin install movekit@movekit
```

Codex CLI and ChatGPT Desktop marketplaces:

```bash
codex plugin marketplace add movekit-dev/agent-skills
```

## Install as a standalone agent skill

Works with Claude Code, Cursor, Codex, GitHub Copilot, and Gemini CLI:

```bash
npx skills add https://movekit.com
```

Or directly from this repository:

```bash
npx skills add movekit-dev/agent-skills
```

Then ask your coding agent:

> Add MoveKit exercise animations to this app.

## Connect the remote MCP server (keyless)

MoveKit hosts two Streamable HTTP MCP endpoints that require no local install and no API key:

- **Full MoveKit MCP (`https://movekit.com/mcp`):** works keyless as the 12-exercise sample account, or send `Authorization: Bearer $MOVEKIT_API_KEY` to check which exercises you own.
- **Catalogue-only MCP (`https://movekit.com/mcp/catalog`):** read-only public catalogue search, coverage checking, form cues, and interactive workout cards with no key or account.

Claude Code:

```bash
claude mcp add --transport http movekit https://movekit.com/mcp
```

Codex CLI:

```bash
codex mcp add movekit --url https://movekit.com/mcp
```

Cursor (`.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "movekit": {
      "url": "https://movekit.com/mcp"
    }
  }
}
```

VS Code (`.vscode/mcp.json`):

```json
{
  "servers": {
    "movekit": {
      "type": "http",
      "url": "https://movekit.com/mcp"
    }
  }
}
```

### MCP tools

| Tool | What it does |
| --- | --- |
| `search_exercises` | Find exercises across all 588 animations by query, muscle, or equipment |
| `get_exercise` | Read public metadata (muscles, equipment, aliases, difficulty, duration) for one exercise |
| `get_exercise_cues` | Read audited step-by-step coaching instructions and common mistakes |
| `render_workout_plan` | Display a compact 3D looping workout card with form cues and exercise swapping in MCP Apps hosts |
| `show_exercise` | Display a single-exercise 3D looping demo with target muscles, equipment, and cues |
| `browse_exercises` | Open a visual exercise picker to preview loops and pick movements in chat |
| `check_coverage` | Compare up to 200 exercise names against MoveKit's 588-exercise catalogue and your ownership |
| `list_owned` | List exercises licensed on your account (or the 12-exercise sample with no key) |
| `list_filters` | List all 16 primary muscles and 29 equipment types with exercise counts |
| `get_buying_facts` | Read current formats, license summary, and list prices |

## Platform player guides included in the skill

The skill bundles reference implementations for every major web and mobile fitness-app stack, including muted inline 16:9 looping playback, first-frame poster loading, and reduced-motion fallbacks:

- [Web and React / Next.js](skills/movekit/references/web-react.md)
- [React Native and Expo (`expo-video`)](skills/movekit/references/react-native-expo.md)
- [Flutter (`video_player`)](skills/movekit/references/flutter.md)
- [SwiftUI (`AVKit`)](skills/movekit/references/swiftui.md)
- [Jetpack Compose (`Media3 ExoPlayer`)](skills/movekit/references/jetpack-compose.md)
- [MoveKit Hosted streaming URLs](skills/movekit/references/hosted.md)

## Using your API key

With no key, the importer brings in the 12 sample exercises and writes verified MP4 videos, posters, and `movekit/catalog.json` into your project. To import every exercise you own or connect MoveKit Hosted URLs, set your key in `.env.local` or your environment and run the import again:

```bash
export MOVEKIT_API_KEY=mk_live_...
```

Create a key on your [purchases page](https://movekit.com/account/purchases). Your shipped app never carries the API key: it plays imported local files (self-hosted, offline) or MoveKit Hosted streaming URLs (`media.movekit.com`).

## Sample exercise JSON record

Each imported exercise in `movekit/catalog.json` (and `GET https://api.movekit.com/v1/exercises/{id}`) follows this schema:

```json
{
  "id": "75",
  "slug": "cable-row-bar-standing-row",
  "name": "Cable Row Bar Standing Row",
  "aliases": ["Standing Cable Row", "Standing Neutral-Grip Cable Row"],
  "primaryMuscles": ["Back"],
  "secondaryMuscles": ["Biceps"],
  "equipment": ["Cable Machine"],
  "implementsNeeded": null,
  "movementPattern": ["Pull"],
  "difficulty": "beginner",
  "durationSeconds": 5.8,
  "description": "A standing cable row using a paired neutral-grip handle to pull toward the torso while the feet stay planted.",
  "instructions": [
    "Attach a paired neutral-grip row handle and set the pulley so the cable runs toward your mid-torso.",
    "Hold the upright grips with your palms facing each other and step back until the cable is taut."
  ],
  "commonMistakes": [
    "Leaning far backward to move the handle.",
    "Shrugging the shoulders throughout the pull."
  ]
}
```

## TypeScript SDK, CLI, and static exercise database

- **TypeScript / JavaScript SDK & CLI (`npm install movekit`):** [github.com/movekit-dev/movekit](https://github.com/movekit-dev/movekit) | [npmjs.com/package/movekit](https://www.npmjs.com/package/movekit) (`npx movekit search squat`, `npx movekit check ...`, `npx movekit import`)
- **Static JSON & CSV Exercise Database (CC BY 4.0 data):** [github.com/movekit-dev/exercise-database](https://github.com/movekit-dev/exercise-database)
- **Developer Docs:** [movekit.com/docs](https://movekit.com/docs)
- **AI Workout Chatbot Guide:** [movekit.com/docs/guides/ai-workout-chatbot](https://movekit.com/docs/guides/ai-workout-chatbot)
- **OpenAPI 3.1 Contract:** [api.movekit.com/v1/openapi.json](https://api.movekit.com/v1/openapi.json)
- **Public Catalogue JSON (no key needed):** [movekit.com/catalog.json](https://movekit.com/catalog.json)

## License

- **Plugin manifests, skills, guides, and importer scripts in this repository:** [MIT License](LICENSE).
- **MoveKit 3D exercise videos, posters, and licensed exercise copy:** Covered separately by the [MoveKit License Agreement](https://movekit.com/license), NOT MIT.
