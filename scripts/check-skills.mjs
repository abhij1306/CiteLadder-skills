// Checks the plugin's skills and manifests. Run with: npm run check
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

// The repo root is the plugin (Open Plugins scanners look there).
const PLUGIN = '.';
const SKILLS = 'skills';
const MAX_BYTES = 24_000; // about 6,000 tokens
const errors = [];
const fail = (msg) => errors.push(msg);
const json = (path) => {
  try { return JSON.parse(readFileSync(path, 'utf8')); } catch (e) { fail(`${path}: invalid JSON (${e.message})`); return {}; }
};

const portable = json(join(PLUGIN, 'plugin.json'));
const claude = json(join(PLUGIN, '.claude-plugin/plugin.json'));
const mcp = json(join(PLUGIN, 'mcp.json'));
const gemini = json(join(PLUGIN, 'gemini-extension.json'));
const cursor = json(join(PLUGIN, '.cursor-plugin/plugin.json'));
json('.claude-plugin/marketplace.json');
json('.agents/plugins/marketplace.json');
for (const [path, manifest] of [['.claude-plugin/plugin.json', claude], ['gemini-extension.json', gemini], ['.cursor-plugin/plugin.json', cursor]]) {
  if (manifest.version !== portable.version) fail(`${path} version ${manifest.version} != plugin.json ${portable.version}`);
}
if (portable.name !== claude.name) fail('plugin names differ between the two manifests');
for (const [name, server] of Object.entries(mcp.mcpServers ?? {})) {
  if (!String(server.url).startsWith('https://')) fail(`mcp.json: ${name} must use an https URL`);
}

// The plugin ships instructions only: no executable code in its skills or assets.
// (scripts/ is repo tooling.)
const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
for (const file of ['skills', 'assets'].flatMap(walk)) {
  if (/\.(py|sh|js|mjs|ts|rb|go)$/.test(file)) fail(`${file}: the plugin has no scripts; describe the steps in SKILL.md instead`);
}

const readme = readFileSync('README.md', 'utf8');
const skills = readdirSync(SKILLS).filter((d) => statSync(join(SKILLS, d)).isDirectory());
for (const skill of skills) {
  const path = join(SKILLS, skill, 'SKILL.md');
  if (!existsSync(path)) { fail(`${skill}: missing SKILL.md`); continue; }
  const text = readFileSync(path, 'utf8');
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) { fail(`${path}: missing frontmatter`); continue; }
  const name = fm[1].match(/^name:\s*(.+)$/m)?.[1].trim();
  const description = fm[1].match(/^description:\s*(.+)$/m)?.[1].trim() ?? '';
  if (name !== skill) fail(`${path}: name "${name}" must match its folder "${skill}"`);
  if (description.length < 80 || description.length > 1024) fail(`${path}: description must be 80-1024 characters (is ${description.length})`);
  // Every skill routes to its neighbours and says when to stop.
  if (!text.includes('\n**Not for:**')) fail(`${path}: add a **Not for:** line naming the skills to use instead`);
  if (!text.includes('\n## Stop if\n')) fail(`${path}: add a ## Stop if section`);
  if (Buffer.byteLength(text) > MAX_BYTES) fail(`${path}: ${Buffer.byteLength(text)} bytes; split it (limit ${MAX_BYTES})`);
  for (const ref of text.matchAll(/`(references\/[^`]+)`/g)) {
    if (!existsSync(join(SKILLS, skill, ref[1]))) fail(`${path}: ${ref[1]} does not exist`);
  }
  if (!readme.includes(`| \`${skill}\` |`)) fail(`README.md: the skills table has no row for ${skill}`);
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${skills.length} skills and the manifests look right`);
