#!/usr/bin/env node
/** Validate the dual Claude + Codex MoveKit plugin and skill repository with Node and no dependencies. */
import { existsSync, readFileSync, readdirSync } from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const REPOSITORY = "movekit-dev/agent-skills"
const REPOSITORY_URL = `https://github.com/${REPOSITORY}`
const OPENAI_CATEGORIES = new Set([
  "Productivity", "Creativity", "Developer Tools", "Business & Operations", "Data & Analytics",
  "Communication", "Education & Research", "Security", "Finance", "Healthcare", "Travel", "Entertainment", "Other",
])

export function validateRepository(root) {
  const problems = []
  const fail = (file, message) => problems.push(`${file}: ${message}`)
  const read = (file) => readFileSync(path.join(root, file), "utf8")
  try {
    if (existsSync(path.join(root, "bin"))) fail("bin", "top-level bin/ breaks claude.ai and Cowork installs")
    if (existsSync(path.join(root, "hooks"))) fail("hooks", "lifecycle hooks are rejected by public plugin directories")
    if (readdirSync(path.join(root, "skills")).join() !== "movekit") fail("skills", "expected one skill named movekit")
    const frontmatter = /^---\n([\s\S]*?)\n---\n/.exec(read("skills/movekit/SKILL.md"))?.[1] ?? ""
    if (!/^name: movekit$/m.test(frontmatter)) fail("SKILL.md", "name must be movekit")
    if (!/^description: \S.+$/m.test(frontmatter)) fail("SKILL.md", "description is required")
    if (!/^license: MIT$/m.test(frontmatter)) fail("SKILL.md", "license must be MIT")
    const walk = (dir) => {
      for (const entry of readdirSync(path.join(root, dir), { withFileTypes: true })) {
        if ([".git", "node_modules"].includes(entry.name)) continue
        const file = path.join(dir, entry.name)
        if (entry.isDirectory()) { walk(file); continue }
        if (!/\.(md|json|mjs|py|ya?ml)$/.test(file)) continue
        const text = read(file)
        if (/[\u2013\u2014]/.test(text)) fail(file, "em or en dash")
        if (/mk_live_[A-Za-z0-9_-]{43}(?![A-Za-z0-9_-])/.test(text)) fail(file, "API key shaped string")
        for (const match of text.matchAll(new RegExp("npx skills " + "add\\s+([^\\s`]+)", "g"))) {
          if (match[1] !== REPOSITORY && match[1] !== "https://movekit.com") fail(file, "wrong install repository")
        }
        if (!file.endsWith(".md")) continue
        const prose = text.replace(/^```[^\n]*\n[\s\S]*?^```/gm, "")
        for (const match of prose.matchAll(/!?\[[^\]\n]*\]\(([^)\s]+)\)/g)) {
          const target = match[1].replace(/#.*$/, "")
          if (target && !/^(?:https?:|#)/.test(target) && !existsSync(path.resolve(root, path.dirname(file), target))) fail(file, `missing link ${target}`)
        }
      }
    }
    walk("")
    const readme = read("README.md")
    if (!readme.includes(("npx skills " + `add ${REPOSITORY}`))) fail("README.md", "install command is missing")
    const proseWords = readme.replace(/^```[^\n]*\n[\s\S]*?^```/gm, "").trim().split(/\s+/).length
    if (proseWords < 40) fail("README.md", "Claude directory requires at least 40 words outside code blocks")

    const claudePlugin = JSON.parse(read(".claude-plugin/plugin.json"))
    const claudeMarket = JSON.parse(read(".claude-plugin/marketplace.json"))
    const claudeMcp = JSON.parse(read(".mcp.json"))
    const rootPlugin = JSON.parse(read("plugin.json"))
    const rootMcp = JSON.parse(read("mcp.json"))
    const codexMarket = JSON.parse(read(".agents/plugins/marketplace.json"))
    const metadata = JSON.parse(read(".github/repo-metadata.json"))

    if (claudePlugin.name !== "movekit" || claudePlugin.skills !== "./skills" || claudePlugin.repository !== REPOSITORY_URL) fail(".claude-plugin/plugin.json", "skill or repository mismatch")
    if (claudeMarket.plugins.length !== 1 || claudeMarket.plugins[0].name !== "movekit" || claudeMarket.metadata.repository !== REPOSITORY_URL) fail(".claude-plugin/marketplace.json", "skill or repository mismatch")
    if (claudeMcp.mcpServers?.movekit?.url !== "https://movekit.com/mcp/catalog") fail(".mcp.json", "expected https://movekit.com/mcp/catalog")
    if (rootPlugin.name !== "movekit" || rootPlugin.repository !== REPOSITORY_URL) fail("plugin.json", "name or repository mismatch")
    const oai = rootPlugin.extensions?.["com.openai"]
    if (!oai?.interface) fail("plugin.json", "missing extensions.com.openai.interface")
    else {
      if (oai.hooks) fail("plugin.json", "lifecycle hooks forbidden for public directory")
      if (!oai.interface.displayName || oai.interface.displayName.length > 30) fail("plugin.json", "displayName invalid")
      if (!oai.interface.shortDescription || oai.interface.shortDescription.length > 30) fail("plugin.json", "shortDescription invalid")
      if (!OPENAI_CATEGORIES.has(oai.interface.category)) fail("plugin.json", "invalid OpenAI category")
      if (/price|USD|\$\d|discount|free trial|subscri/i.test(JSON.stringify(oai.interface))) fail("plugin.json", "OpenAI guidelines prohibit pricing or subscription language")
      for (const iconKey of ["logo", "composerIcon"]) {
        const rel = oai.interface[iconKey]
        if (!rel || !existsSync(path.resolve(root, rel))) fail("plugin.json", `missing ${iconKey} file ${rel}`)
      }
    }
    const oaiServer = rootMcp.mcpServers?.movekit
    if (!oaiServer || oaiServer.type !== "streamable-http" || oaiServer.extensions?.["com.openai"]?.auth?.type !== "none") fail("mcp.json", "expected streamable-http server with auth.type none")
    if (oaiServer.headers) fail("mcp.json", "static headers forbidden for public directory")
    if (codexMarket.plugins?.[0]?.name !== "movekit") fail(".agents/plugins/marketplace.json", "expected movekit plugin entry")
    if (metadata.repository !== REPOSITORY) fail("repo-metadata.json", "repository mismatch")
  } catch (error) { problems.push(error.message) }
  return problems
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const root = path.resolve(process.argv[2] ?? fileURLToPath(new URL("..", import.meta.url)))
  const problems = validateRepository(root)
  if (problems.length) { console.error(problems.join("\n")); process.exitCode = 1 }
  else console.log("MoveKit plugin and skill repository validated.")
}
