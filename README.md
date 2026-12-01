# MoveKit agent plugin and skill

Connect [MoveKit](https://movekit.com) to Claude, ChatGPT, Codex, Cursor, Copilot, and Gemini CLI. Browse 3D exercise animations, view interactive looping workout cards with audited form cues, check catalogue coverage, and integrate MoveKit clips into web or mobile fitness apps.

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

```bash
npx skills add https://movekit.com
```

Or directly from this repository: `npx skills add movekit-dev/agent-skills`.

Then ask your agent:

> Add MoveKit exercise animations to this app.

With no key, the importer brings in the sample exercises and the remote MCP server searches the full public catalogue with watermarked previews. To import exercises you own or connect MoveKit Hosted URLs, set your key in your environment and run the import again:

```bash
export MOVEKIT_API_KEY=mk_live_...
```

Create a key on your [purchases page](https://movekit.com/account/purchases). Your shipped app never carries the API key: it plays imported local files or MoveKit Hosted streaming URLs.

- [Docs](https://movekit.com/docs)
- [AI workout chatbot guide](https://movekit.com/docs/guides/ai-workout-chatbot)
- [Public catalogue](https://movekit.com/catalog.json), no key needed
- [License](https://movekit.com/license): this repository's code is MIT, which does not cover MoveKit media
