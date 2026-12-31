![GuyBot MCP: set up your Discord server from your AI assistant](assets/banner.png)

[![Release](https://img.shields.io/github/v/release/daven-team/guybot-mcp?sort=semver&color=5865f2&label=release)](CHANGELOG.md)
[![Validate](https://github.com/daven-team/guybot-mcp/actions/workflows/validate.yml/badge.svg)](https://github.com/daven-team/guybot-mcp/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-5865f2)](LICENSE)
[![Discord](https://img.shields.io/badge/discord-join-5865f2?logo=discord&logoColor=white)](https://discord.gg/guybot)

[GuyBot](https://guybot.xyz/en) is a Discord bot for moderation, tickets, roles, levels, giveaways and more. This is its official [MCP](https://modelcontextprotocol.io) server. Connect Claude, ChatGPT, Codex, Cursor or another assistant, and describe what you want on your server. The assistant reads your current settings and prepares a plan. **Nothing changes until you approve that plan in the GuyBot dashboard.**

```text
https://guybot.xyz/mcp
```

The server is hosted. There is nothing to run on your computer, and there are no API keys: you sign in with Discord.

![You ask for a ticket panel, the assistant prepares three changes, and you approve or reject them](assets/preview.png)

## Quick start

You need a Discord server that you own or manage, with [GuyBot added to it](https://guybot.xyz/en).

1. Connect your assistant with one of the options below.
2. Sign in with Discord and pick the servers the assistant can use.
3. Ask: _"Which of my servers can you see in GuyBot?"_

The plugin installs the MCP server together with a [skill](#the-skill) that teaches the assistant how to use it. Choose the plugin **or** the plain server, not both.

### Claude Code

```bash
claude plugin marketplace add daven-team/guybot-mcp
claude plugin install guybot@guybot
```

In a session you can use `/plugin install guybot --marketplace daven-team/guybot-mcp` instead. Start a new session, run `/mcp`, select `plugin:guybot:guybot` and sign in. You can also sign in from your shell with `claude mcp login plugin:guybot:guybot`.

<details>
<summary>Only the MCP server</summary>

```bash
claude mcp add --transport http --scope user guybot https://guybot.xyz/mcp
claude mcp login guybot
```

</details>

### Claude on the web, desktop and mobile

[Open the connector form with the address filled in](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=GuyBot&connectorUrl=https%3A%2F%2Fguybot.xyz%2Fmcp), select **Add**, then **Connect**.

On Team and Enterprise plans, an owner adds the connector for the organization first.

### ChatGPT

1. Open [Plugins](https://chatgpt.com/plugins), select **+**, then **Add custom MCP server**.
2. Enter the name `GuyBot`, the URL `https://guybot.xyz/mcp` and choose **OAuth**. Leave the client ID and secret empty.
3. Accept the notice, select **Create as a plugin**, then install it and sign in.
4. In a new chat, type `@` and select GuyBot.

Do this on the web. It works on Business, Enterprise and Edu workspaces. In Business, only admins and owners can add the server. In Enterprise and Edu, members need permission from an admin. On personal plans it depends on your account.

### Codex

```bash
codex plugin marketplace add daven-team/guybot-mcp
codex plugin add guybot@guybot
codex mcp login guybot
```

<details>
<summary>Only the MCP server (also for the IDE extension)</summary>

```bash
codex mcp add guybot --url https://guybot.xyz/mcp
```

Codex opens the sign-in page in your browser. If it does not, run `codex mcp login guybot`.

</details>

### Cursor (now Grok Build)

[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=guybot&config=eyJ1cmwiOiJodHRwczovL2d1eWJvdC54eXovbWNwIn0%3D)

Or add this to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "guybot": {
      "url": "https://guybot.xyz/mcp"
    }
  }
}
```

### VS Code and GitHub Copilot

[![Install in VS Code](https://img.shields.io/badge/VS_Code-Install_server-0098ff)](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522guybot%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fguybot.xyz%252Fmcp%2522%257D)

Copilot CLI:

```bash
copilot plugin marketplace add daven-team/guybot-mcp
copilot plugin install guybot@guybot
```

Then run `/mcp auth guybot` in Copilot.

### Gemini CLI and Antigravity

Free, Google AI Pro and Google AI Ultra accounts can no longer use Gemini CLI. Use Antigravity with them.

```bash
# Gemini CLI, then run /mcp auth guybot
gemini extensions install https://github.com/daven-team/guybot-mcp

# Antigravity CLI, then run /mcp, choose Authenticate and paste the code from the browser
agy plugin install https://github.com/daven-team/guybot-mcp
```

### Everything else

Devin Desktop (formerly Windsurf), Zed, Cline, Zoo Code, Goose, OpenCode, Kiro, JetBrains, Amp, Factory Droid, Grok, Mistral Vibe, Perplexity, LM Studio, LobeHub, Visual Studio and Warp: see [docs/clients.md](docs/clients.md).

Any client that supports **Streamable HTTP** and **OAuth** can connect to `https://guybot.xyz/mcp`.

## How it works

```mermaid
sequenceDiagram
    actor You
    participant AI as Your assistant
    participant Guy as GuyBot MCP
    participant Discord

    You->>AI: "Make a ticket panel"
    AI->>Guy: Reads channels, roles and settings
    AI->>Guy: propose_plan
    Guy-->>AI: Link to the plan
    AI->>You: Summary and link
    Note over You,Discord: Nothing has changed yet
    You->>Guy: Approve in the dashboard
    Guy->>Discord: Runs the approved steps
    You->>AI: "Approved"
    AI->>Guy: get_plan
    Guy-->>AI: Result of every step
```

There is no tool that approves a plan. The connection your assistant uses cannot do it either.

## What you can ask

- _"Set up a ticket panel in #support with three types: help, player report and partnership."_
- _"Why are my logs not working? Check the settings and tell me what to fix."_
- _"I have a new Minecraft server. Create categories, channels and roles, a private channel for staff, and turn on welcome messages and tickets."_
- _"Make a message with buttons in #roles so people can pick News, Events and Giveaways notifications."_
- _"Turn on levels and give the Regular role at level 10."_
- _"Start a giveaway for one month of Nitro in #giveaways, one winner, ending Friday at 8 pm."_
- _"Delete Discord invites posted by members, but skip moderators."_
- _"How many people joined and left this week, and how does that compare with the week before?"_

## What it can set up

| Area | Features |
|---|---|
| **Server** | Categories, channels, roles, server language and time zone |
| **Community** | Welcome and goodbye messages, levels, economy, giveaways, invite tracking, moderated channels |
| **Support** | Ticket panels and types, reply templates, forms |
| **Roles** | Button, dropdown and reaction roles, automatic roles, voice roles |
| **Safety** | Automod, raid protection, verification, moderation settings, event logs |
| **Content** | Embeds, sticky messages, auto replies, custom bot texts, alerts from YouTube, Twitch, Kick, Reddit, RSS and Bluesky |
| **Tools** | Automations, temporary voice channels, counter channels, server statistics |

## What it cannot do

Some things are not possible through this connection, whatever the assistant is told:

- **Approve its own plans.** You do that in the dashboard. If your assistant can control your browser, do not let it click **Approve** for you.
- **Punish people.** It cannot ban, kick, time out or warn anyone, or decide appeals. It can suggest raid protection that punishes automatically. The plan marks this, and you confirm it separately.
- **Delete channels, roles or categories.** The one exception is counter channels made by GuyBot, when a plan turns the counters off.
- **Give a role Discord permissions**, or open an existing channel to more people.
- **Turn off or loosen raid protection and anti-nuke.**
- **Read private content**: messages, tickets, transcripts, form answers, log entries or the member list.
- **Write as the bot in chat, buy Premium or manage a custom bot.**

Every step is checked against your access to the GuyBot dashboard, so a plan can never do more than you could do there. Steps that create or change channels, categories and roles directly also need the matching Discord permissions, such as Manage Channels or Manage Roles.

## Tools

| Tool | What it does |
|---|---|
| `list_servers` | Lists the servers you shared with this connection |
| `get_server_context` | Reads channels, roles, limits, language and missing bot permissions |
| `list_modules` | Lists GuyBot modules and whether they are on |
| `get_module_guide` | Returns the operations of a module with their exact input |
| `read_configuration` | Reads current settings, panels, embeds, forms, giveaways and rules |
| `check_configuration` | Finds problems in the setup and suggests fixes |
| `get_server_stats` | Returns activity totals for 7, 14 or 30 days, without names |
| `propose_plan` | Prepares a plan of up to 25 steps. Changes nothing by itself |
| `get_plan` | Shows the status of a plan and the result of each step |
| `list_plans` | Lists recent plans made by this connection |
| `cancel_plan` | Cancels a plan |

## Good to know

- A plan waits **one hour** for your decision. Keep its page open until the plan finishes.
- After a plan is done, you can **undo changes to module settings** in the dashboard. This does not undo sent messages, new channels or roles, or changes to saved items such as panels, embeds, forms and automod rules. Deleted panels, embeds and rules do not come back.
- A connection lasts up to **180 days** and ends after **60 days** without use. Disconnect any time in [Connections](https://guybot.xyz/connections).
- The limits of your GuyBot plan, free or Premium, are the same as in the dashboard.
- If your server requires two-factor authentication for moderation, you need it here too.

## The skill

[`skills/guybot`](skills/guybot/SKILL.md) teaches an assistant how to work with GuyBot: what to read first, how to build one clean plan, how to design channels and roles, and what to do when something fails. Plugins include it. To add only the skill to any agent:

```bash
npx skills add daven-team/guybot-mcp
```

The skill does not contain the MCP server, so connect the server as well.

## Privacy and security

You sign in on Discord's own page. The assistant never gets your Discord password, your Discord token or the bot token. It sees only the servers you picked, and you can change that list or disconnect at any time. What your assistant does with the data it reads depends on the company that makes it.

Read the [privacy policy](https://guybot.xyz/en/privacy) and [terms](https://guybot.xyz/en/terms). To report a vulnerability, see [SECURITY.md](SECURITY.md).

## Versions

This project uses [semantic versioning](https://semver.org). All plugin manifests and the MCP server share one version. Changes are listed in [CHANGELOG.md](CHANGELOG.md). While the version starts with `0`, tools and settings can still change between minor versions.

## Help

- Setup problem or wrong instructions: [open an issue](https://github.com/daven-team/guybot-mcp/issues)
- Questions about GuyBot: [Discord](https://discord.gg/guybot) or support@guybot.xyz
- Service status: [guybot.xyz/en/status](https://guybot.xyz/en/status)
- The same guide in Polish and five other languages: [guybot.xyz/pl/mcp](https://guybot.xyz/pl/mcp)

## License

The files in this repository are available under the [MIT License](LICENSE). The GuyBot service is covered by its own [terms](https://guybot.xyz/en/terms). GuyBot is not officially affiliated with Discord Inc.
