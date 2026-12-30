// Checks every tool in tools.json against the GitHub API and commits what changed.
// One commit per new release or status change, plus one daily stats snapshot.
// No dependencies. Needs Node 18 or newer.

import { execFileSync } from 'node:child_process'
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const API = process.env.GITHUB_API_URL || 'https://api.github.com'
const TOKEN = process.env.GITHUB_TOKEN
const TODAY = process.env.PULSE_DATE || new Date().toISOString().slice(0, 10)
const DATA = 'data/tools.json'
const README = 'README.md'
const CONCURRENCY = 5

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' })

function commit(message, files) {
  git('add', '--', ...files)
  // Exit code 0 means nothing is staged, so there is nothing to commit.
  try {
    git('diff', '--cached', '--quiet')
    return false
  } catch {
    git('commit', '-q', '-m', message, '-m', 'Automated by the pulse workflow.')
    console.log(`commit: ${message}`)
    return true
  }
}

async function api(path) {
  const res = await fetch(`${API}${path}`, {
    headers: {
      accept: 'application/vnd.github+json',
      'user-agent': 'foss-pulse',
      ...(TOKEN && { authorization: `Bearer ${TOKEN}` }),
    },
    signal: AbortSignal.timeout(20_000),
  })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`${res.status} on ${path}`)
  return res.json()
}

// Tag names are written by other people, so keep only safe characters
// before they reach a commit message or the README.
const cleanTag = (tag) => String(tag ?? '').replace(/[^\w.+/-]/g, '').slice(0, 60) || null

async function check(tool) {
  const repo = await api(`/repos/${tool.repo}`)
  if (!repo) throw new Error(`${tool.repo} not found`)
  const release = await api(`/repos/${tool.repo}/releases/latest`)
  return {
    entry: {
      name: tool.name,
      repo: tool.repo,
      category: tool.category,
      version: cleanTag(release?.tag_name),
      released: release?.published_at?.slice(0, 10) ?? null,
      license: repo.license?.spdx_id ?? null,
      archived: Boolean(repo.archived),
    },
    stats: { stars: repo.stargazers_count, issues: repo.open_issues_count },
  }
}

async function checkAll(tools) {
  const queue = [...tools]
  const results = new Map()
  const worker = async () => {
    for (let tool = queue.shift(); tool; tool = queue.shift()) {
      try {
        results.set(tool.repo, await check(tool))
      } catch (error) {
        console.warn(`skipped ${tool.repo}: ${error.message}`)
      }
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker))
  return results
}

function describe(before, after) {
  if (before.archived !== after.archived) {
    return `status: ${after.name} ${after.archived ? 'archived by its maintainers' : 'is active again'}`
  }
  if (before.version !== after.version) {
    return `release: ${after.name} ${before.version ?? 'none'} to ${after.version ?? 'none'}`
  }
  if (before.license !== after.license) {
    return `license: ${after.name} ${before.license ?? 'unknown'} to ${after.license ?? 'unknown'}`
  }
  return null
}

function save(state, tools) {
  const ordered = tools.map((t) => state.get(t.repo)).filter(Boolean)
  mkdirSync('data', { recursive: true })
  writeFileSync(DATA, JSON.stringify(ordered, null, 2) + '\n')

  const sections = [...new Set(ordered.map((e) => e.category))].map((category) => {
    const rows = ordered
      .filter((e) => e.category === category)
      .map((e) => {
        const name = `[${e.name}](https://github.com/${e.repo})${e.archived ? ' (archived)' : ''}`
        return `| ${name} | ${e.version ?? 'n/a'} | ${e.released ?? 'n/a'} | ${e.license ?? 'n/a'} |`
      })
    return [`### ${category}`, '', '| Tool | Latest | Released | License |', '| --- | --- | --- | --- |', ...rows].join('\n')
  })
  const readme = readFileSync(README, 'utf8')
  const block = `<!-- pulse:start -->\n${sections.join('\n\n')}\n<!-- pulse:end -->`
  writeFileSync(README, readme.replace(/<!-- pulse:start -->[\s\S]*<!-- pulse:end -->/, () => block))
}

function snapshot(results) {
  const file = `history/${TODAY.slice(0, 7)}.csv`
  const existing = existsSync(file) ? readFileSync(file, 'utf8') : ''
  if (existing.includes(`\n${TODAY},`)) return
  mkdirSync('history', { recursive: true })
  if (!existing) writeFileSync(file, 'date,repo,stars,open_issues\n')
  const rows = [...results].sort(([a], [b]) => a.localeCompare(b))
  appendFileSync(file, rows.map(([repo, { stats }]) => `${TODAY},${repo},${stats.stars},${stats.issues}\n`).join(''))
  commit(`data: snapshot ${TODAY}`, [file])
}

const config = JSON.parse(readFileSync('tools.json', 'utf8'))
const tools = Object.entries(config).flatMap(([category, list]) => list.map((t) => ({ ...t, category })))
const previous = existsSync(DATA) ? JSON.parse(readFileSync(DATA, 'utf8')) : []
const labels = new Map(tools.map((t) => [t.repo, { name: t.name, category: t.category }]))
const state = new Map(previous.map((e) => [e.repo, { ...e, ...labels.get(e.repo) }]))

const results = await checkAll(tools)
if (results.size < tools.length / 2) {
  console.error(`Only ${results.size} of ${tools.length} tools answered. Nothing committed.`)
  process.exit(1)
}

// New tools go in as one commit, so the first run is not a burst of 38.
const added = tools.filter((t) => results.has(t.repo) && !state.has(t.repo))
if (added.length) {
  for (const t of added) state.set(t.repo, results.get(t.repo).entry)
  save(state, tools)
  commit(added.length === 1 ? `track: ${added[0].name}` : `track: ${added.length} tools`, [DATA, README])
}

for (const [repo, { entry }] of results) {
  const message = describe(state.get(repo), entry)
  if (!message) continue
  state.set(repo, entry)
  save(state, tools)
  commit(message, [DATA, README])
}

snapshot(results)
