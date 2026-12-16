# MoveKit Plugin for Claude

Search MoveKit's curated 3D exercise animation catalogue, render interactive looping 16:9 workout cards with audited form cues and one-tap exercise swapping, check exercise-list coverage, and integrate MoveKit clips into fitness apps.

## What is included

- **MoveKit MCP server (`https://movekit.com/mcp/catalog`):** Keyless, read-only public catalogue access with interactive 3D workout player, single-exercise demo card, visual exercise picker, form cues, alternatives, filters, and coverage checks.
- **MoveKit integration skill (`skills/movekit`):** Self-contained markdown guidance for building workouts in chat and integrating self-hosted exercise clips across Web React, React Native/Expo, SwiftUI, Jetpack Compose, and Flutter.

## Install

- **Claude (web, desktop, mobile, Cowork):** Install from the [Claude Directory](https://claude.ai/directory/connectors/movekit).
- **Claude Code:**
  ```text
  /plugin install movekit --marketplace movekit-dev/agent-skills
  ```

## Data and security

- Runs no local code, installs no packages, and executes no shell commands or hooks.
- Communicates only with the declared read-only MCP endpoint (`https://movekit.com/mcp/catalog`) with no account or credentials required.
- Sends only the exercise search terms, muscle/equipment filters, or exercise lists passed to tool calls. MoveKit does not receive the rest of your conversation and stores no personal data.

## Documentation and Support

- Claude Directory listing: https://claude.ai/directory/connectors/movekit
- Docs: https://movekit.com/docs/agents
- MCP Reference: https://movekit.com/docs/agents/mcp
- Privacy Policy: https://movekit.com/privacy
- Terms: https://movekit.com/terms
- Support: hello@movekit.com
