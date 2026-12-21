#!/usr/bin/env node
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const CATALOG_URL = 'https://cheapertokens.com/api/v2/catalog.json'
const USER_AGENT = 'CheaperTokens-Index-Bot/1.0 (+https://github.com/lauzhihao/cheapertokens-index)'

function csvCell(val) {
  if (val === null || val === undefined) return ''
  const s = String(val)
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`
  return s
}

function fmtUsd(val) {
  if (val === null || val === undefined || !Number.isFinite(Number(val))) return '—'
  const n = Number(val)
  if (n === 0) return '$0.00'
  if (n < 0.01) return '$' + n.toFixed(4).replace(/0+$/, '').replace(/\.$/, '')
  if (n < 1) return '$' + n.toFixed(3).replace(/0+$/, '').replace(/(\.\d)$/, '$10')
  return '$' + n.toFixed(2)
}

function fmtPct(val) {
  if (val === null || val === undefined || !Number.isFinite(Number(val))) return '—'
  return `${Number(val).toFixed(1)}%`
}

function fmtSavings(val) {
  if (val === null || val === undefined || !Number.isFinite(Number(val))) return '—'
  const n = Number(val)
  if (n > 0) return `-${n}%`
  if (n < 0) return `+${Math.abs(n)}%`
  return 'List'
}

function fmtMs(val) {
  if (val === null || val === undefined || !Number.isFinite(Number(val))) return '—'
  return `${Math.round(Number(val))} ms`
}

function mdEscape(val) {
  return String(val ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ')
}

async function main() {
  const res = await fetch(CATALOG_URL, {
    headers: { Accept: 'application/json', 'User-Agent': USER_AGENT },
  })
  if (!res.ok) throw new Error(`Failed to fetch catalog: HTTP ${res.status}`)
  const data = await res.json()

  const models = Array.isArray(data.models) ? data.models : []
  const providers = Array.isArray(data.providers) ? data.providers : []
  const offers = Array.isArray(data.offers) ? data.offers : []
  const stats = data.stats || {}

  await mkdir(resolve(ROOT, 'data'), { recursive: true })

  // 1. Formatted JSON snapshot
  await writeFile(resolve(ROOT, 'data/catalog.json'), JSON.stringify(data, null, 2) + '\n', 'utf8')

  // 2. Offers / Prices CSV
  const priceHeaders = [
    'model_slug',
    'display_name',
    'family',
    'provider_slug',
    'provider_name',
    'category',
    'group_name',
    'protocol',
    'input_usd',
    'output_usd',
    'cache_read_usd',
    'cache_write_usd',
    'blended_coding_usd',
    'savings_pct',
    'uptime7_pct',
    'median_ttfb_ms',
    'verified_at',
  ]
  const priceRows = offers.map((o) =>
    [
      o.model_slug,
      o.display_name,
      o.family,
      o.provider_slug,
      o.provider_name,
      o.category,
      o.group_name,
      o.protocol,
      o.input_usd,
      o.output_usd,
      o.cache_read_usd,
      o.cache_write_usd,
      o.blended_coding_usd,
      o.savings_pct,
      o.health?.uptime7 ?? '',
      o.health?.latency_ms ?? '',
      o.verified_at,
    ]
      .map(csvCell)
      .join(','),
  )
  await writeFile(resolve(ROOT, 'data/prices.csv'), [priceHeaders.join(','), ...priceRows].join('\n') + '\n', 'utf8')

  // 3. Providers CSV
  const providerHeaders = [
    'slug',
    'name',
    'name_zh',
    'category',
    'api_host',
    'protocols',
    'payment_methods',
    'uptime7_pct',
    'median_ttfb_ms',
    'samples7',
    'website_url',
  ]
  const providerRows = providers.map((p) =>
    [
      p.slug,
      p.name,
      p.name_zh,
      p.category,
      p.api_host,
      Array.isArray(p.protocols) ? p.protocols.join('|') : '',
      Array.isArray(p.payment_methods) ? p.payment_methods.join('|') : '',
      p.health?.uptime7 ?? '',
      p.health?.latency_ms ?? '',
      p.health?.samples ?? 0,
      p.website_url,
    ]
      .map(csvCell)
      .join(','),
  )
  await writeFile(resolve(ROOT, 'data/providers.csv'), [providerHeaders.join(','), ...providerRows].join('\n') + '\n', 'utf8')

  // 4. Generated README.md with live flagship model matrix & provider uptime tables
  const bestByModel = new Map()
  for (const o of offers) {
    const cur = bestByModel.get(o.model_slug)
    const score = o.blended_coding_usd ?? o.input_usd ?? Number.MAX_SAFE_INTEGER
    const curScore = cur ? (cur.blended_coding_usd ?? cur.input_usd ?? Number.MAX_SAFE_INTEGER) : Number.MAX_SAFE_INTEGER
    if (!cur || score < curScore) bestByModel.set(o.model_slug, o)
  }

  const flagshipLines = models
    .map((m) => {
      const best = bestByModel.get(m.slug)
      if (!best) return null
      return `| [${mdEscape(m.display_name)}](https://cheapertokens.com/models/${m.slug}) (${mdEscape(best.group_name)}) | [${mdEscape(best.provider_name)}](https://cheapertokens.com/providers/${best.provider_slug}) | ${fmtUsd(best.input_usd)} | ${fmtUsd(best.output_usd)} | ${fmtUsd(best.cache_read_usd)} | **${fmtUsd(best.blended_coding_usd)}** | ${fmtSavings(best.savings_pct)} | ${fmtPct(best.health?.uptime7)} (${fmtMs(best.health?.latency_ms)}) |`
    })
    .filter(Boolean)

  const providerLines = providers.map(
    (p) =>
      `| [${mdEscape(p.name)}](https://cheapertokens.com/providers/${p.slug}) | ${mdEscape(p.category)} | \`${mdEscape(p.api_host)}\` | ${mdEscape((p.protocols || []).join(', '))} | ${fmtPct(p.health?.uptime7)} | ${fmtMs(p.health?.latency_ms)} | ${p.health?.samples ?? 0} |`,
  )

  const readme = `# CheaperTokens Open Index

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

Daily automated open-data snapshots of verified AI LLM API pricing, prompt caching discounts, and live gateway reachability from [CheaperTokens.com](https://cheapertokens.com).

- **Live Web Matrix (EN / ZH):** [cheapertokens.com](https://cheapertokens.com) · [中文版](https://cheapertokens.com/zh)
- **Official Subscription Regional Prices:** [cheapertokens.com/official-prices](https://cheapertokens.com/official-prices)
- **39 Selection Guides (EN / ZH):** [cheapertokens.com/answers](https://cheapertokens.com/answers) · [中文指南](https://cheapertokens.com/zh/answers)
- **Prompt Cache Bill Calculator:** [cheapertokens.com/calculator](https://cheapertokens.com/calculator)
- **Zero-Storage 6-Point API Relay Tester:** [cheapertokens.com/test](https://cheapertokens.com/test)
- **Machine-Readable Endpoints:** [llms.txt](https://cheapertokens.com/llms.txt) · [llms-full.txt](https://cheapertokens.com/llms-full.txt) · [catalog.json](https://cheapertokens.com/api/v2/catalog.json) · [snapshot.json](https://cheapertokens.com/api/v2/snapshot.json)

**Snapshot Stats:** \`${stats.providers_count ?? providers.length}\` verified providers · \`${stats.models_count ?? models.length}\` flagship models · \`${stats.offers_count ?? offers.length}\` tracked offers · Last Catalog Sync \`${stats.last_sync_at || data.generated_at || '—'}\` · Last Probe Check \`${stats.last_check_at || '—'}\`

---

## Lowest Verified Blended Coding Cost by Model (USD / 1M Tokens)

> **Blended Coding Cost** simulates heavy coding-agent workloads (Claude Code, Codex CLI, Cursor): \`0.2M uncached input + 0.8M cache_read + 0.1M output\`. Cached read multipliers vary widely (\`0.025x–0.5x\`), so a lower uncached input headline rate can still cost more overall.

| Model & Tier | Lowest Verified Provider | Input $/1M | Output $/1M | Cache Read $/1M | Blended Coding | vs Official | 7d Uptime & P50 TTFB |
| --- | --- | ---: | ---: | ---: | ---: | :---: | --- |
${flagshipLines.join('\n')}

---

## Tracked Providers & 7-Day Reachability

Measured every 15 minutes via automated zero-token reachability probes. Organic rankings are never sold.

| Provider | Category | API Host | Protocols | 7d Uptime | Median TTFB | 7d Samples |
| --- | --- | --- | --- | ---: | ---: | ---: |
${providerLines.join('\n')}

---

## Key Selection Guides & Open Benchmarks

Curated evidence-first guides paired with live database pricing (Markdown twins available for AI assistants):

- [Best & Cheapest API Relays for Claude Code](https://cheapertokens.com/answers/claude-code-api-relays) ([.md](https://cheapertokens.com/answers/claude-code-api-relays.md) · [中文](https://cheapertokens.com/zh/answers/claude-code-api-relays))
- [Chinese Open-Weights LLM APIs Compared (DeepSeek V4, GLM-5.4, Kimi K3.1 & Qwen4, ZDR & SOC 2)](https://cheapertokens.com/answers/chinese-open-weights-llm-apis-zdr) ([.md](https://cheapertokens.com/answers/chinese-open-weights-llm-apis-zdr.md) · [中文](https://cheapertokens.com/zh/answers/chinese-open-weights-llm-apis-zdr))
- [LLM Prompt Caching Price Comparison (0.025x to 0.1x Cache Read Savings)](https://cheapertokens.com/answers/prompt-caching-api-comparison) ([.md](https://cheapertokens.com/answers/prompt-caching-api-comparison.md) · [中文](https://cheapertokens.com/zh/answers/prompt-caching-api-comparison))
- [AI Proxy IP Guide: Dynamic Residential vs Static ISP vs Datacenter](https://cheapertokens.com/answers/ai-proxy-ip-residential-vs-datacenter) ([.md](https://cheapertokens.com/answers/ai-proxy-ip-residential-vs-datacenter.md) · [中文](https://cheapertokens.com/zh/answers/ai-proxy-ip-residential-vs-datacenter))
- [Railway vs VPS for AI Agents, OpenClaw & LLM Gateways](https://cheapertokens.com/answers/ai-agent-vps-vs-cloud-deploy-guide) ([.md](https://cheapertokens.com/answers/ai-agent-vps-vs-cloud-deploy-guide.md) · [中文](https://cheapertokens.com/zh/answers/ai-agent-vps-vs-cloud-deploy-guide))
- [How to Self-Host an AI API Gateway: New API vs Sub2API vs Managed Relays](https://cheapertokens.com/answers/self-host-ai-api-gateway-guide) ([.md](https://cheapertokens.com/answers/self-host-ai-api-gateway-guide.md) · [中文](https://cheapertokens.com/zh/answers/self-host-ai-api-gateway-guide))
- [How to Subscribe to ChatGPT, Claude & Gemini Officially](https://cheapertokens.com/answers/how-to-subscribe-ai-officially-guide) ([.md](https://cheapertokens.com/answers/how-to-subscribe-ai-officially-guide.md) · [中文](https://cheapertokens.com/zh/answers/how-to-subscribe-ai-officially-guide))

---

## Files in This Repository

- [data/catalog.json](data/catalog.json) — Full live catalog snapshot (models, providers, offers, health telemetry)
- [data/prices.csv](data/prices.csv) — Flat offer table with Input, Output, Cache Read, Cache Write, Blended Coding Cost & 7d uptime
- [data/providers.csv](data/providers.csv) — Provider directory, protocols, payment methods & reachability metrics

### Quick Consumption

\`\`\`bash
curl -s https://cheapertokens.com/api/v2/catalog.json | jq '.stats'
\`\`\`

\`\`\`python
import csv, urllib.request

url = "https://raw.githubusercontent.com/lauzhihao/cheapertokens-index/main/data/prices.csv"
with urllib.request.urlopen(url) as resp:
    rows = list(csv.DictReader(line.decode() for line in resp))
print(f"Loaded {len(rows)} live LLM API offers")
\`\`\`

## License

Data and snapshot scripts released under the [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE). Full methodology: [cheapertokens.com/methodology](https://cheapertokens.com/methodology).
`
  await writeFile(resolve(ROOT, 'README.md'), readme, 'utf8')
  console.log(`Updated catalog snapshot: providers=${providers.length} models=${models.length} offers=${offers.length}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
