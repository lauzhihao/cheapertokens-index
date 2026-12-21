# CheaperTokens Open Index

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

Daily automated open-data snapshots of verified AI LLM API pricing, prompt caching discounts, and live gateway reachability from [CheaperTokens.com](https://cheapertokens.com).

- **Live Web Matrix (EN / ZH):** [cheapertokens.com](https://cheapertokens.com) · [中文版](https://cheapertokens.com/zh)
- **Official Subscription Regional Prices:** [cheapertokens.com/official-prices](https://cheapertokens.com/official-prices)
- **39 Selection Guides (EN / ZH):** [cheapertokens.com/answers](https://cheapertokens.com/answers) · [中文指南](https://cheapertokens.com/zh/answers)
- **Prompt Cache Bill Calculator:** [cheapertokens.com/calculator](https://cheapertokens.com/calculator)
- **Zero-Storage 6-Point API Relay Tester:** [cheapertokens.com/test](https://cheapertokens.com/test)
- **Machine-Readable Endpoints:** [llms.txt](https://cheapertokens.com/llms.txt) · [llms-full.txt](https://cheapertokens.com/llms-full.txt) · [catalog.json](https://cheapertokens.com/api/v2/catalog.json) · [snapshot.json](https://cheapertokens.com/api/v2/snapshot.json)

**Snapshot Stats:** `27` verified providers · `23` flagship models · `315` tracked offers · Last Catalog Sync `2026-12-21T07:30:24.870Z` · Last Probe Check `2026-12-21T07:32:20.978Z`

---

## Lowest Verified Blended Coding Cost by Model (USD / 1M Tokens)

> **Blended Coding Cost** simulates heavy coding-agent workloads (Claude Code, Codex CLI, Cursor): `0.2M uncached input + 0.8M cache_read + 0.1M output`. Cached read multipliers vary widely (`0.025x–0.5x`), so a lower uncached input headline rate can still cost more overall.

| Model & Tier | Lowest Verified Provider | Input $/1M | Output $/1M | Cache Read $/1M | Blended Coding | vs Official | 7d Uptime & P50 TTFB |
| --- | --- | ---: | ---: | ---: | ---: | :---: | --- |
| [Claude Opus 5.5](https://cheapertokens.com/models/claude-opus-5-5) (Standard) | [RelayCore](https://cheapertokens.com/providers/relaycore) | $0.334 | $1.67 | $0.017 | **$0.247** | -92% | 100.0% (184 ms) |
| [Claude Fable 5.2](https://cheapertokens.com/models/claude-fable-5-2) (Standard) | [StarLink AI](https://cheapertokens.com/providers/starlink-ai) | $0.954 | $4.77 | $0.024 | **$0.687** | -88% | 100.0% (11 ms) |
| [Claude Sonnet 5.5](https://cheapertokens.com/models/claude-sonnet-5-5) (Standard) | [RelayCore](https://cheapertokens.com/providers/relaycore) | $0.167 | $0.835 | $0.0083 | **$0.123** | -92% | 100.0% (184 ms) |
| [Claude Haiku 5.5](https://cheapertokens.com/models/claude-haiku-5-5) (Standard) | [RelayCore](https://cheapertokens.com/providers/relaycore) | $0.0083 | $0.042 | $0.0008 | **$0.0065** | -92% | 100.0% (184 ms) |
| [GPT-6.3 Astra](https://cheapertokens.com/models/gpt-6-3-astra) (Standard) | [HubCore](https://cheapertokens.com/providers/hubcore) | $0.095 | $0.477 | $0.0048 | **$0.071** | -99% | 100.0% (70 ms) |
| [GPT-6.2 Sol](https://cheapertokens.com/models/gpt-6-2-sol) (Standard) | [HubCore](https://cheapertokens.com/providers/hubcore) | $0.024 | $0.119 | $0.0012 | **$0.018** | -99% | 100.0% (70 ms) |
| [GPT-6.2 Astra](https://cheapertokens.com/models/gpt-6-2-astra) (Standard) | [HubCore](https://cheapertokens.com/providers/hubcore) | $0.095 | $0.477 | $0.0048 | **$0.071** | -99% | 100.0% (70 ms) |
| [GPT-6.1 Terra](https://cheapertokens.com/models/gpt-6-1-terra) (Standard) | [HubCore](https://cheapertokens.com/providers/hubcore) | $0.012 | $0.06 | $0.0006 | **$0.0088** | -99% | 100.0% (70 ms) |
| [GPT-6 Luna](https://cheapertokens.com/models/gpt-6-luna) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.0037 | $0.019 | $0.0004 | **$0.0029** | -96% | 99.9% (23 ms) |
| [Gemini 4 Carbon](https://cheapertokens.com/models/gemini-4-carbon) (Standard) | [HubCore](https://cheapertokens.com/providers/hubcore) | $0.328 | $1.64 | $0.016 | **$0.243** | -92% | 100.0% (70 ms) |
| [Gemini 4 Neon](https://cheapertokens.com/models/gemini-4-neon) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.224 | $1.12 | $0.011 | **$0.166** | -93% | 99.9% (23 ms) |
| [Gemini 4 Hydrogen](https://cheapertokens.com/models/gemini-4-hydrogen) (Standard) | [HubCore](https://cheapertokens.com/providers/hubcore) | $0.056 | $0.28 | $0.0028 | **$0.041** | -96% | 100.0% (70 ms) |
| [DeepSeek V4.1 Flash](https://cheapertokens.com/models/deepseek-v4-1-flash) (Standard) | [HubCore](https://cheapertokens.com/providers/hubcore) | $0.03 | $0.119 | $0.0006 | **$0.018** | -90% | 100.0% (70 ms) |
| [DeepSeek V4 Pro](https://cheapertokens.com/models/deepseek-v4-pro) (Standard) | [HubCore](https://cheapertokens.com/providers/hubcore) | $0.134 | $0.402 | $0.0045 | **$0.071** | -90% | 100.0% (70 ms) |
| [Grok 4.7](https://cheapertokens.com/models/grok-4-7) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.033 | $0.098 | $0.0082 | **$0.023** | -98% | 99.9% (23 ms) |
| [GLM-5.4](https://cheapertokens.com/models/glm-5-4) (Standard) | [HubCore](https://cheapertokens.com/providers/hubcore) | $0.394 | $1.38 | $0.098 | **$0.295** | -72% | 100.0% (70 ms) |
| [GLM-5.3](https://cheapertokens.com/models/glm-5-3) (Standard) | [QunaAPI](https://cheapertokens.com/providers/qunaapi) | $0.101 | $0.355 | — | **$0.137** | -93% | 99.8% (33 ms) |
| [GLM-5.3 Flash](https://cheapertokens.com/models/glm-5-3-flash) (Standard) | [RelayCore](https://cheapertokens.com/providers/relaycore) | $0.024 | $0.083 | $0.0069 | **$0.019** | -84% | 100.0% (184 ms) |
| [Kimi K3.1 Pro](https://cheapertokens.com/models/kimi-k3-1-pro) (Standard) | [HubCore](https://cheapertokens.com/providers/hubcore) | $0.388 | $2.03 | $0.039 | **$0.311** | -81% | 100.0% (70 ms) |
| [Kimi K3](https://cheapertokens.com/models/kimi-k3) (Standard) | [HubCore](https://cheapertokens.com/providers/hubcore) | $0.596 | $2.98 | $0.06 | **$0.465** | -80% | 100.0% (70 ms) |
| [Qwen4-Max](https://cheapertokens.com/models/qwen4-max) (Batch API (-50%)) | [Alibaba Qwen Official API](https://cheapertokens.com/providers/qwen-direct) | $0.75 | $2.25 | $0.037 | **$0.405** | -50% | 100.0% (76 ms) |
| [Qwen3.8-Max](https://cheapertokens.com/models/qwen3-8-max) (Standard) | [DragonAPI](https://cheapertokens.com/providers/dragon3api) | $0.268 | $0.805 | — | **$0.349** | -87% | 100.0% (7 ms) |
| [Qwen3.8-Flash](https://cheapertokens.com/models/qwen3-8-flash) (Batch API (-50%)) | [Alibaba Qwen Official API](https://cheapertokens.com/providers/qwen-direct) | $0.075 | $0.235 | $0.008 | **$0.045** | -50% | 100.0% (76 ms) |

---

## Tracked Providers & 7-Day Reachability

Measured every 15 minutes via automated zero-token reachability probes. Organic rankings are never sold.

| Provider | Category | API Host | Protocols | 7d Uptime | Median TTFB | 7d Samples |
| --- | --- | --- | --- | ---: | ---: | ---: |
| [Alibaba Qwen Official API](https://cheapertokens.com/providers/qwen-direct) | official | `dashscope-intl.aliyuncs.com` | openai_chat | 100.0% | 76 ms | 616 |
| [Anthropic Official API](https://cheapertokens.com/providers/anthropic-direct) | official | `api.anthropic.com` | anthropic_messages | 100.0% | 85 ms | 1731 |
| [DeepSeek Official API](https://cheapertokens.com/providers/deepseek-direct) | official | `api.deepseek.com` | openai_chat, anthropic_messages | 100.0% | 164 ms | 1730 |
| [Google Gemini Official API](https://cheapertokens.com/providers/google-direct) | official | `generativelanguage.googleapis.com` | gemini, openai_chat | 100.0% | 32 ms | 1729 |
| [Moonshot Kimi Official API](https://cheapertokens.com/providers/moonshot-direct) | official | `api.moonshot.ai` | openai_chat, anthropic_messages | 100.0% | 86 ms | 616 |
| [OpenAI Official API](https://cheapertokens.com/providers/openai-direct) | official | `api.openai.com` | openai_chat, openai_responses | 99.9% | 69 ms | 1714 |
| [xAI Grok Official API](https://cheapertokens.com/providers/xai-direct) | official | `api.x.ai` | openai_chat, openai_responses, anthropic_messages | 100.0% | 60 ms | 1713 |
| [Zhipu GLM Official API](https://cheapertokens.com/providers/zhipu-direct) | official | `api.z.ai` | openai_chat, anthropic_messages | 100.0% | 80 ms | 616 |
| [API2D](https://cheapertokens.com/providers/api2d) | relay | `openai.api2d.net` | openai_chat, anthropic_messages | 100.0% | 111 ms | 1627 |
| [CloseAI](https://cheapertokens.com/providers/closeai) | relay | `api.openai-proxy.org` | openai_chat, anthropic_messages, gemini | 100.0% | 68 ms | 1628 |
| [CodeBot](https://cheapertokens.com/providers/codebot) | relay | `codebot.one` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 4 ms | 616 |
| [CodeProxy](https://cheapertokens.com/providers/codeproxy) | relay | `codeproxy.dev` | openai_chat, openai_responses, anthropic_messages | 99.9% | 70 ms | 1731 |
| [CodeRelay](https://cheapertokens.com/providers/coderelay) | relay | `cdn.coderelay.cn` | openai_chat, openai_responses, anthropic_messages, gemini | 99.9% | 126 ms | 1729 |
| [DragonAPI](https://cheapertokens.com/providers/dragon3api) | relay | `newapi.dragon3api.com` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 7 ms | 546 |
| [Fuel API](https://cheapertokens.com/providers/fuel-api) | relay | `fuelapi.top` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 24 ms | 616 |
| [HubCore](https://cheapertokens.com/providers/hubcore) | relay | `api.hubcore.cn` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 70 ms | 546 |
| [NanoGPT](https://cheapertokens.com/providers/nanogpt) | relay | `nano-gpt.com` | openai_chat, openai_responses, anthropic_messages | 100.0% | 349 ms | 631 |
| [Neko API](https://cheapertokens.com/providers/neko-api) | relay | `api.999555999.com` | openai_chat, openai_responses, anthropic_messages, gemini | 99.9% | 23 ms | 1731 |
| [Novita AI](https://cheapertokens.com/providers/novita-ai) | relay | `api.novita.ai` | openai_chat, anthropic_messages | 100.0% | 64 ms | 631 |
| [OhMyGPT](https://cheapertokens.com/providers/ohmygpt) | relay | `api.ohmygpt.com` | openai_chat, anthropic_messages, gemini | 100.0% | 142 ms | 1421 |
| [PackyAPI](https://cheapertokens.com/providers/packyapi) | relay | `www.packyapi.ai` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 55 ms | 1613 |
| [Poixe AI](https://cheapertokens.com/providers/poixe) | relay | `api.poixe.com` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 181 ms | 967 |
| [PoloAPI](https://cheapertokens.com/providers/poloapi) | relay | `poloai.top` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 64 ms | 1621 |
| [QunaAPI](https://cheapertokens.com/providers/qunaapi) | relay | `api.qunaapi.com` | openai_chat, openai_responses, anthropic_messages, gemini | 99.8% | 33 ms | 616 |
| [RelayCore](https://cheapertokens.com/providers/relaycore) | relay | `api.relaycore.cn` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 184 ms | 546 |
| [StarLink AI](https://cheapertokens.com/providers/starlink-ai) | relay | `aixlau.me` | openai_chat, openai_responses, anthropic_messages | 100.0% | 11 ms | 616 |
| [Wukong API](https://cheapertokens.com/providers/wukong-api) | relay | `api.wukong.support` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 4 ms | 616 |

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

```bash
curl -s https://cheapertokens.com/api/v2/catalog.json | jq '.stats'
```

```python
import csv, urllib.request

url = "https://raw.githubusercontent.com/lauzhihao/cheapertokens-index/main/data/prices.csv"
with urllib.request.urlopen(url) as resp:
    rows = list(csv.DictReader(line.decode() for line in resp))
print(f"Loaded {len(rows)} live LLM API offers")
```

## License

Data and snapshot scripts released under the [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE). Full methodology: [cheapertokens.com/methodology](https://cheapertokens.com/methodology).
