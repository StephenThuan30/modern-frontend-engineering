#!/usr/bin/env node
import { cp, mkdir, readdir, readFile, writeFile, access } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = resolve(__dirname, '..');
const SKILLS_SRC = join(PKG_ROOT, 'skills');
const AGENTS_MD_SRC = join(PKG_ROOT, 'AGENTS.md');
const VERSION_FILE = join(PKG_ROOT, 'VERSION');

const TARGET_MAP = {
  agents: ['.agents', 'skills'],
  claude: ['.claude', 'skills'],
  codex: ['.codex', 'skills'],
  cursor: ['.cursor', 'skills'],
};

function printHelp() {
  console.log(`
modern-frontend-engineering — Install Baseline-first frontend skills for AI coding agents

Usage:
  npx github:StephenThuan30/modern-frontend-engineering [command] [options]

Commands:
  install             Install skills into the target directory (default)
  list                List available skills in this pack

Options:
  -t, --target <name> Target agent dir: agents (default), claude, codex, cursor, all
  -g, --global        Install into user home (~/) instead of current project
  -d, --dir <path>    Install skills into a custom directory path
  --with-agents-md    Create or append AGENTS.md in the current working directory
  -v, --version       Show pack version
  -h, --help          Show this help message

Examples:
  npx github:StephenThuan30/modern-frontend-engineering install
  npx github:StephenThuan30/modern-frontend-engineering install --global
  npx github:StephenThuan30/modern-frontend-engineering install --target claude --with-agents-md
  npx github:StephenThuan30/modern-frontend-engineering install --target all
  npx github:StephenThuan30/modern-frontend-engineering list
`.trim());
}

async function getVersion() {
  try {
    return (await readFile(VERSION_FILE, 'utf8')).trim();
  } catch {
    return '2.0.0';
  }
}

async function listSkills() {
  const entries = await readdir(SKILLS_SRC, { withFileTypes: true });
  return entries.filter((e) => e.isDirectory()).map((e) => e.name).sort();
}

async function fileExists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

function parseArgs(argv) {
  const opts = {
    command: 'install',
    target: 'agents',
    global: false,
    dir: null,
    withAgentsMd: false,
    help: false,
    version: false,
  };

  let i = 0;
  if (argv[0] && !argv[0].startsWith('-')) {
    opts.command = argv[0];
    i = 1;
  }

  for (; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') opts.help = true;
    else if (arg === '-v' || arg === '--version') opts.version = true;
    else if (arg === '-g' || arg === '--global') opts.global = true;
    else if (arg === '--with-agents-md') opts.withAgentsMd = true;
    else if (arg === '-t' || arg === '--target') opts.target = argv[++i] ?? 'agents';
    else if (arg.startsWith('--target=')) opts.target = arg.slice('--target='.length);
    else if (arg === '-d' || arg === '--dir') opts.dir = argv[++i] ?? null;
    else if (arg.startsWith('--dir=')) opts.dir = arg.slice('--dir='.length);
    else {
      console.error(`Unknown option: ${arg}`);
      process.exitCode = 1;
      opts.help = true;
      break;
    }
  }
  return opts;
}

function resolveDestinations(opts) {
  if (opts.dir) return [resolve(process.cwd(), opts.dir)];

  const base = opts.global ? homedir() : process.cwd();
  if (opts.target === 'all') {
    return [
      join(base, ...TARGET_MAP.agents),
      join(base, ...TARGET_MAP.claude),
    ];
  }

  const rel = TARGET_MAP[opts.target];
  if (!rel) {
    throw new Error(
      `Invalid target "${opts.target}". Expected one of: ${Object.keys(TARGET_MAP).join(', ')}, all`
    );
  }
  return [join(base, ...rel)];
}

async function installAgentsMd() {
  const dest = join(process.cwd(), 'AGENTS.md');
  const snippet = (await readFile(AGENTS_MD_SRC, 'utf8')).trim();
  const marker = '# Frontend Engineering Agent Instructions';

  if (!(await fileExists(dest))) {
    await writeFile(dest, `${snippet}\n`, 'utf8');
    console.log(`+ Created ${dest}`);
    return;
  }

  const existing = await readFile(dest, 'utf8');
  if (existing.includes(marker)) {
    console.log(`= Skipped ${dest} (already contains Frontend Engineering Agent Instructions)`);
    return;
  }

  const sep = existing.endsWith('\n') ? '\n' : '\n\n';
  await writeFile(dest, `${existing}${sep}${snippet}\n`, 'utf8');
  console.log(`+ Appended instructions to ${dest}`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));

  if (opts.version) {
    console.log(await getVersion());
    return;
  }

  if (opts.help) {
    printHelp();
    return;
  }

  const skills = await listSkills();

  if (opts.command === 'list') {
    console.log(`Available skills (${skills.length}):`);
    for (const s of skills) console.log(`  - ${s}`);
    return;
  }

  if (opts.command !== 'install') {
    console.error(`Unknown command: ${opts.command}`);
    printHelp();
    process.exitCode = 1;
    return;
  }

  const destinations = resolveDestinations(opts);
  for (const dest of destinations) {
    await mkdir(dest, { recursive: true });
    for (const skill of skills) {
      const src = join(SKILLS_SRC, skill);
      const target = join(dest, skill);
      await cp(src, target, { recursive: true, force: true });
    }
    console.log(`Installed ${skills.length} skills -> ${dest}`);
    for (const s of skills) console.log(`  - ${s}`);
  }

  if (opts.withAgentsMd) {
    await installAgentsMd();
  }
}

main().catch((err) => {
  console.error(`Error: ${err.message}`);
  process.exitCode = 1;
});
