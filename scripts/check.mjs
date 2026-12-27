// Checks that every manifest parses, carries the same version and points at the same server,
// that the skill has a valid header, and that relative links lead to existing files.
// No dependencies. Run from the repository root: node scripts/check.mjs
import fs from "node:fs";
import path from "node:path";

const ENDPOINT = "https://guybot.xyz/mcp";
const VERSIONED = [
  "server.json",
  "plugin.json",
  ".claude-plugin/plugin.json",
  ".cursor-plugin/plugin.json",
  ".antigravity-plugin/plugin.json",
  "gemini-extension.json",
];
const SERVERS = {
  "mcp.json": (d) => d.mcpServers.guybot.url,
  ".mcp.json": (d) => d.mcpServers.guybot.url,
  "mcp_config.json": (d) => d.mcpServers.guybot.serverUrl,
  "gemini-extension.json": (d) => d.mcpServers.guybot.url,
  "server.json": (d) => d.remotes[0].url,
  "skills/guybot/mcp.json": (d) => d.guybot.url,
};

const errors = [];
const fail = (file, message) => errors.push(`${file}: ${message}`);

const files = fs
  .readdirSync(".", { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => path.join(entry.parentPath, entry.name).replaceAll("\\", "/"))
  .filter((file) => !/^(\.git|node_modules)\//.test(file));

const json = new Map();
for (const file of files.filter((name) => name.endsWith(".json"))) {
  try {
    json.set(file, JSON.parse(fs.readFileSync(file, "utf8")));
  } catch (error) {
    fail(file, `invalid JSON: ${error.message}`);
  }
}

const version = json.get("server.json")?.version;
if (!/^\d+\.\d+\.\d+$/.test(version ?? "")) fail("server.json", `invalid version ${version}`);
for (const file of VERSIONED) {
  const found = json.get(file)?.version;
  if (found !== version) fail(file, `version is ${found}, expected ${version}`);
}
if (!fs.readFileSync("CHANGELOG.md", "utf8").includes(`\n## [${version}] - `)) {
  fail("CHANGELOG.md", `has no section for ${version}`);
}
const { GITHUB_REF_TYPE: refType, GITHUB_REF_NAME: refName } = process.env;
if (refType === "tag" && refName !== `v${version}`) fail("tag", `${refName} does not match ${version}`);

for (const [file, read] of Object.entries(SERVERS)) {
  let url;
  try {
    url = read(json.get(file));
  } catch {
    // Reported below as a missing address.
  }
  if (url !== ENDPOINT) fail(file, `server address is ${url}, expected ${ENDPOINT}`);
}

for (const file of files.filter((name) => name.endsWith("/SKILL.md"))) {
  const header = /^---\n([\s\S]*?)\n---\n/.exec(fs.readFileSync(file, "utf8").replaceAll("\r\n", "\n"))?.[1] ?? "";
  const name = /^name: (.+)$/m.exec(header)?.[1];
  const description = /^description: (.+)$/m.exec(header)?.[1] ?? "";
  if (name !== file.split("/").at(-2)) fail(file, "name must match its folder");
  if (description === "" || description.length > 1024) fail(file, "description must have 1 to 1024 characters");
  if (/: /.test(description) && !/^["']/.test(description)) fail(file, 'quote the description, it contains ": "');
}

for (const file of files.filter((name) => name.endsWith(".md"))) {
  const text = fs.readFileSync(file, "utf8").replace(/^```[\s\S]*?^```/gm, "");
  for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const resolved = path.join(path.dirname(file), target.split("#")[0]);
    if (!fs.existsSync(resolved)) fail(file, `broken link ${target}`);
  }
}

if (errors.length > 0) {
  for (const error of errors) console.error(error);
  process.exit(1);
}
console.log(`OK: version ${version}, ${json.size} JSON files, ${files.length} files`);
