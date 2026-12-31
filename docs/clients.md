# Connect any client

Claude, ChatGPT, Codex, Cursor, VS Code and Gemini are covered in the [README](../README.md#quick-start). This page lists the rest.

| Setting | Value |
|---|---|
| Name | `guybot` |
| URL | `https://guybot.xyz/mcp` |
| Transport | Streamable HTTP |
| Sign-in | OAuth with your Discord account. Leave the client ID and secret empty |

Use one way per client: the plugin or the plain server. With both, the assistant sees every tool twice.

The steps follow each client's own documentation as of December 2026. If one of them stops working, please [open an issue](https://github.com/daven-team/guybot-mcp/issues).

## Contents

[Amp](#amp) · [Antigravity app and IDE](#antigravity-app-and-ide) · [Cline](#cline) · [Codex and ChatGPT desktop](#codex-ide-extension-and-chatgpt-desktop) · [Cursor plugin](#cursor-plugin) · [Devin and Windsurf](#devin-formerly-windsurf) · [Factory Droid](#factory-droid) · [GitHub Copilot](#github-copilot) · [Goose](#goose) · [Grok](#grok) · [JetBrains](#jetbrains) · [Kiro](#kiro) · [LM Studio](#lm-studio) · [LobeHub](#lobehub) · [Mistral Vibe](#mistral-vibe) · [OpenCode](#opencode) · [Perplexity](#perplexity) · [Visual Studio](#visual-studio) · [Warp](#warp) · [Zed](#zed) · [Zoo Code](#zoo-code) · [Another client](#another-client)

## Amp

With the skill:

```bash
amp skill add daven-team/guybot-mcp --global
```

Only the server:

```bash
amp mcp add guybot https://guybot.xyz/mcp
```

Start Amp and sign in on the page it opens.

## Antigravity app and IDE

App:

1. Open **Plugins**, then **Installed**. If you do not see **MCP Servers**, set **Settings**, **General**, **Interface Layout** to **Software Engineering**.
2. Under **MCP Servers** select **+**, then **Custom**. Enter `https://guybot.xyz/mcp` and select **Continue**.
3. Enter the name `guybot`, leave the OAuth client on **Automatic** and select **Add**.
4. Select **Authenticate**, sign in with Discord, copy the code from the browser, paste it into the app and select **Submit**.

IDE: add this to `~/.gemini/config/mcp_config.json`:

```json
{
  "mcpServers": {
    "guybot": {
      "serverUrl": "https://guybot.xyz/mcp"
    }
  }
}
```

## Cline

```bash
cline mcp add guybot https://guybot.xyz/mcp --transport http --yes
cline mcp
```

In the menu choose **Authorize OAuth** for `guybot`.

In the editor, open **MCP Servers**, then **Remote Servers**. Enter the name and URL, choose **Streamable HTTP** and select **Add Server**. Then select **Authenticate** next to the server and sign in.

## Codex IDE extension and ChatGPT desktop

Open the settings, then **MCP servers**, and select **Add server**. Enter the name `guybot`, the type **Streamable HTTP** and the URL. Save, restart when asked, then select **Authenticate**.

Codex CLI, the IDE extension and the ChatGPT desktop app share one configuration, so adding the server in one of them is enough. To add it by hand, put this in `~/.codex/config.toml`:

```toml
[mcp_servers.guybot]
url = "https://guybot.xyz/mcp"
```

## Cursor plugin

The button in the README adds only the server. To get the skill as well, clone the plugin and reload the window:

```bash
git clone https://github.com/daven-team/guybot-mcp ~/.cursor/plugins/local/guybot
```

## Devin (formerly Windsurf)

Plugin:

```bash
devin plugins install daven-team/guybot-mcp
```

Only the server:

```bash
devin mcp add -s user guybot https://guybot.xyz/mcp
devin mcp login guybot
```

Devin Desktop uses the same configuration. If it shows **Needs authentication**, open **Customize**, then **MCPs**, and select **Authenticate**.

## Factory Droid

```bash
droid mcp add guybot https://guybot.xyz/mcp --type http
droid mcp auth
```

## GitHub Copilot

VS Code, server and skill: run **Chat: Install Plugin from Source** from the Command Palette and enter `https://github.com/daven-team/guybot-mcp`.

VS Code, only the server: run **Chat: Open Customizations**, open **MCP Servers**, select **Add Server**, then **HTTP**, and enter the URL.

Copilot CLI, only the server:

```bash
copilot mcp add --transport http guybot https://guybot.xyz/mcp
```

Copilot app: select **Customize**, then **MCP**, and add a custom server.

The Copilot cloud agent and Copilot code review do not support servers that sign in with OAuth, so GuyBot does not work there.

## Goose

Run `goose configure`, choose **Add Extension**, then **Remote Extension (Streamable HTTP)**. Or add this to `~/.config/goose/config.yaml`:

```yaml
extensions:
  guybot:
    name: GuyBot
    type: streamable_http
    uri: https://guybot.xyz/mcp
    enabled: true
    timeout: 300
```

## Grok

Grok on the web: open [grok.com/connectors](https://grok.com/connectors), select **New Connector**, then **Custom**, enter the URL and sign in.

Grok Build in the terminal, with the skill:

```bash
grok plugin install daven-team/guybot-mcp --trust
```

Only the server:

```bash
grok mcp add --transport http guybot https://guybot.xyz/mcp
```

In Grok, open `/mcps` and press `i` to sign in.

## JetBrains

Air in a JetBrains IDE: open **Settings**, **AI**, **Air**, **MCP Servers**, then **Edit MCPs**. Junie CLI: edit `~/.junie/mcp/mcp.json`. Add the same entry in both:

```json
{
  "mcpServers": {
    "guybot": {
      "url": "https://guybot.xyz/mcp"
    }
  }
}
```

In Air, save the file, reload the server list on the settings page and select **Sign in** next to `guybot`. Then start a new session. In Junie, run `/mcp`, select `guybot` and choose **Authorize**.

## Kiro

[![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=guybot&config=%7B%22url%22%3A%22https%3A%2F%2Fguybot.xyz%2Fmcp%22%7D)

To get the skill as well, open **Powers**, choose **Add Custom Power**, then **Import power from a repository URL**, and enter `https://github.com/daven-team/guybot-mcp`.

## LM Studio

Open the **Program** tab, select **Install**, then **Edit mcp.json**, and add:

```json
{
  "mcpServers": {
    "guybot": {
      "url": "https://guybot.xyz/mcp"
    }
  }
}
```

## LobeHub

Open **Settings**, then **Connectors**, and add a custom HTTP MCP server with the URL. Then turn on GuyBot in **Agent Settings**, **Connectors**.

## Mistral Vibe

Formerly Le Chat. Open **Connectors**, select **+ Add Connector**, then **Custom MCP Connector**. Enter the name `guybot` and the URL, and select **Connect**.

In the terminal:

```bash
vibe mcp add guybot --url https://guybot.xyz/mcp
```

## OpenCode

```bash
opencode mcp add guybot --global --url https://guybot.xyz/mcp
opencode mcp auth guybot
```

## Perplexity

Open **Plugins**, choose **Add custom**, **Add MCP connector**, then **Remote**. Enter the URL. Under **Advanced** choose **OAuth** and **Streamable HTTP**. Select **Add as plugin**, then **Connect**.

## Visual Studio

In Copilot Chat switch to **Agent**, open **Tools**, select **+**, then **Add custom MCP server** if a menu opens. Enter the server ID `guybot`, the type **HTTP/SSE** and the URL, and save. In the file that opens, select **Authentication Required** above the server and sign in. Then turn on the GuyBot tools in the tool picker.

## Warp

Open **Settings**, **Agents**, **MCP servers**, select **+ Add** and paste:

```json
{
  "mcpServers": {
    "guybot": {
      "url": "https://guybot.xyz/mcp"
    }
  }
}
```

Save, start the server and sign in on the page it opens. The browser then asks to return to Warp.

## Zed

Open **Settings**, **AI**, **MCP Servers**, then **Add Server** and **Add Remote Server**. Or add this to `settings.json`:

```json
{
  "context_servers": {
    "guybot": {
      "url": "https://guybot.xyz/mcp"
    }
  }
}
```

## Zoo Code

Open the MCP settings, select **Edit Global MCP** and add:

```json
{
  "mcpServers": {
    "guybot": {
      "type": "streamable-http",
      "url": "https://guybot.xyz/mcp"
    }
  }
}
```

Select **Authenticate** in the notification.

## Another client

Most clients accept this entry:

```json
{
  "mcpServers": {
    "guybot": {
      "url": "https://guybot.xyz/mcp"
    }
  }
}
```

If yours needs a transport type, it is Streamable HTTP. Clients spell it `http`, `streamable-http`, `streamable_http` or `streamableHttp`, so check their documentation.

A client that supports only local servers, API keys or the old SSE transport cannot connect.
