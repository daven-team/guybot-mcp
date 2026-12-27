# Installing the GuyBot MCP server

Instructions for AI agents that install MCP servers for their user.

GuyBot is a hosted, remote MCP server. There is nothing to clone, build or run. Do not ask the user for an API key, a Discord bot token or environment variables, because none are used.

- Name: `guybot`
- URL: `https://guybot.xyz/mcp`
- Transport: Streamable HTTP
- Sign-in: OAuth 2.1 with PKCE. The client discovers everything from the URL and opens a browser, where the user signs in with Discord and picks the servers to share.

## Configuration

Most clients accept this entry. Add it to the existing `mcpServers` object and keep the entries that are already there.

```json
{
  "mcpServers": {
    "guybot": {
      "url": "https://guybot.xyz/mcp"
    }
  }
}
```

Cline needs an explicit type, spelled exactly like this:

```json
{
  "mcpServers": {
    "guybot": {
      "type": "streamableHttp",
      "url": "https://guybot.xyz/mcp",
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

Commands for other clients are in [README.md](README.md) and [docs/clients.md](docs/clients.md).

## Before you start

The user needs a Discord server they own or manage, with GuyBot added to it. If it is missing, send them to https://guybot.xyz/en.

## Verify

1. Ask the user to finish the sign-in in the browser. Do not sign in for them.
2. Call `list_servers`. It returns the servers the user shared.

GuyBot tools never change a Discord server on their own. `propose_plan` returns a link, and nothing changes until the user approves the plan in the GuyBot dashboard. Never approve it for them.
