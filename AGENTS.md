# AGENTS.md

Instructions for agents that maintain this repository. To use GuyBot, read [README.md](README.md) instead.

The repository holds configuration, documentation and one skill for the hosted GuyBot MCP server at `https://guybot.xyz/mcp`. The server code is not here, and there is nothing to build.

## Rules

- The server, plugin and marketplace are always named `guybot`. Renaming breaks existing installs.
- Never add API keys, tokens, client secrets or `headers`. Sign-in is OAuth only.
- Clients spell the same transport differently. Do not unify `mcp.json` (`streamable-http`), `.mcp.json` (`http`), `gemini-extension.json` (`http`), `mcp_config.json` (no type) and `skills/guybot/agents/openai.yaml` (`streamable_http`).
- `skills/guybot/` is the only copy of the skill. Do not copy it into client folders.
- Describe only tools the server really has. A person approves every change in the GuyBot dashboard, so never write that an agent applies changes by itself.
- Check a client's official documentation before you change its instructions.
- Do not add a root `CLAUDE.md` or `GEMINI.md`. The skill and the server already give agents their instructions.

## Which file is for which client

| File | Read by |
|---|---|
| `plugin.json`, `mcp.json` | Clients that support [Agent Plugins](https://agent-plugins.org): Codex, ChatGPT, VS Code, Copilot, Kiro and others |
| `.claude-plugin/` | Claude Code, Claude and Devin. Copilot also uses its marketplace file |
| `.mcp.json` | The Claude plugin, Devin, Grok Build, and any client opened inside this repository |
| `.cursor-plugin/` | Cursor |
| `.agents/plugins/marketplace.json` | Codex marketplace |
| `gemini-extension.json` | Gemini CLI |
| `.antigravity-plugin/`, `mcp_config.json` | Antigravity |
| `skills/guybot/mcp.json` | Amp |
| `skills/guybot/agents/openai.yaml` | Codex and ChatGPT, when only the skill is installed |
| `llms-install.md` | Agents that install MCP servers, such as Cline |
| `server.json` | [MCP Registry](https://registry.modelcontextprotocol.io) |

## Releasing

1. Set the same version in every manifest and add a `## [X.Y.Z] - YYYY-MM-DD` section to `CHANGELOG.md`. The version the server reports has to match, so release both together.
2. Run `node scripts/check.mjs`. It checks JSON, versions, the server address, links and the skill.
3. Merge to `main`, tag the commit `vX.Y.Z` and publish a GitHub release.

Users get plugin updates only when the version changes.
