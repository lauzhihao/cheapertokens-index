# CheaperTokens Open Index

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE)

Daily automated open-data snapshots of verified AI LLM API pricing, prompt caching discounts, and live gateway reachability from [CheaperTokens.com](https://cheapertokens.com).

- **Live Web Matrix (EN / ZH):** [cheapertokens.com](https://cheapertokens.com) · [中文版](https://cheapertokens.com/zh)
- **Official Subscription Regional Prices:** [cheapertokens.com/official-prices](https://cheapertokens.com/official-prices)
- **39 Selection Guides (EN / ZH):** [cheapertokens.com/answers](https://cheapertokens.com/answers) · [中文指南](https://cheapertokens.com/zh/answers)
- **Prompt Cache Bill Calculator:** [cheapertokens.com/calculator](https://cheapertokens.com/calculator)
- **Zero-Storage 6-Point API Relay Tester:** [cheapertokens.com/test](https://cheapertokens.com/test)
- **Machine-Readable Endpoints:** [llms.txt](https://cheapertokens.com/llms.txt) · [llms-full.txt](https://cheapertokens.com/llms-full.txt) · [catalog.json](https://cheapertokens.com/api/v2/catalog.json) · [snapshot.json](https://cheapertokens.com/api/v2/snapshot.json)

**Snapshot Stats:** `22` verified providers · `25` flagship models · `291` tracked offers · Last Catalog Sync `2027-01-01T07:17:26.403Z` · Last Probe Check `2027-01-01T08:32:18.044Z`

---

## Lowest Verified Blended Coding Cost by Model (USD / 1M Tokens)

> **Blended Coding Cost** simulates heavy coding-agent workloads (Claude Code, Codex CLI, Cursor): `0.2M uncached input + 0.8M cache_read + 0.1M output`. Cached read multipliers vary widely (`0.025x–0.5x`), so a lower uncached input headline rate can still cost more overall.

| Model & Tier | Lowest Verified Provider | Input $/1M | Output $/1M | Cache Read $/1M | Blended Coding | vs Official | 7d Uptime & P50 TTFB |
| --- | --- | ---: | ---: | ---: | ---: | :---: | --- |
| [Claude Opus 5.6](https://cheapertokens.com/models/claude-opus-5-6) (Standard) | [Xinwang Neko API](https://cheapertokens.com/providers/xinwang) | $0.389 | $1.95 | $0.019 | **$0.288** | -90% | 100.0% (39 ms) |
| [Claude Sonnet 5.6](https://cheapertokens.com/models/claude-sonnet-5-6) (Standard) | [Xinwang Neko API](https://cheapertokens.com/providers/xinwang) | $0.195 | $0.974 | $0.019 | **$0.152** | -90% | 100.0% (39 ms) |
| [Claude Opus 5.5](https://cheapertokens.com/models/claude-opus-5-5) (Standard) | [Xinwang Neko API](https://cheapertokens.com/providers/xinwang) | $0.389 | $1.95 | $0.019 | **$0.288** | -90% | 100.0% (39 ms) |
| [Claude Fable 5.2](https://cheapertokens.com/models/claude-fable-5-2) (Standard) | [Xinwang Neko API](https://cheapertokens.com/providers/xinwang) | $0.779 | $3.89 | $0.019 | **$0.561** | -90% | 100.0% (39 ms) |
| [Claude Sonnet 5.5](https://cheapertokens.com/models/claude-sonnet-5-5) (Standard) | [Xinwang Neko API](https://cheapertokens.com/providers/xinwang) | $0.195 | $0.974 | $0.019 | **$0.152** | -90% | 100.0% (39 ms) |
| [Claude Haiku 5.5](https://cheapertokens.com/models/claude-haiku-5-5) (Standard) | [tasksetly](https://cheapertokens.com/providers/tasksetly) | $0.012 | $0.06 | $0.0012 | **$0.0093** | -88% | 99.9% (88 ms) |
| [GPT-6.3 Astra](https://cheapertokens.com/models/gpt-6-3-astra) (Standard) | [tasksetly](https://cheapertokens.com/providers/tasksetly) | $0.132 | $0.659 | $0.0066 | **$0.098** | -98% | 99.9% (88 ms) |
| [GPT-6.2 Sol](https://cheapertokens.com/models/gpt-6-2-sol) (Standard) | [tasksetly](https://cheapertokens.com/providers/tasksetly) | $0.033 | $0.165 | $0.0016 | **$0.024** | -98% | 99.9% (88 ms) |
| [GPT-6.2 Astra](https://cheapertokens.com/models/gpt-6-2-astra) (Standard) | [tasksetly](https://cheapertokens.com/providers/tasksetly) | $0.132 | $0.659 | $0.0066 | **$0.098** | -98% | 99.9% (88 ms) |
| [GPT-6.1 Terra](https://cheapertokens.com/models/gpt-6-1-terra) (Standard) | [tasksetly](https://cheapertokens.com/providers/tasksetly) | $0.016 | $0.082 | $0.0008 | **$0.012** | -98% | 99.9% (88 ms) |
| [GPT-6 Luna](https://cheapertokens.com/models/gpt-6-luna) (Standard) | [tasksetly](https://cheapertokens.com/providers/tasksetly) | $0.0016 | $0.0082 | $0.0002 | **$0.0013** | -98% | 99.9% (88 ms) |
| [Gemini 4 Carbon](https://cheapertokens.com/models/gemini-4-carbon) (Standard) | [tasksetly](https://cheapertokens.com/providers/tasksetly) | $0.30 | $1.50 | $0.015 | **$0.222** | -93% | 99.9% (88 ms) |
| [Gemini 4 Neon](https://cheapertokens.com/models/gemini-4-neon) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.225 | $1.12 | $0.011 | **$0.166** | -93% | 100.0% (23 ms) |
| [Gemini 4 Hydrogen](https://cheapertokens.com/models/gemini-4-hydrogen) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.112 | $0.562 | $0.0056 | **$0.083** | -93% | 100.0% (23 ms) |
| [DeepSeek V4.1 Flash](https://cheapertokens.com/models/deepseek-v4-1-flash) (Standard) | [Xinwang Neko API](https://cheapertokens.com/providers/xinwang) | $0.0052 | $0.021 | $0.0001 | **$0.0032** | -98% | 100.0% (39 ms) |
| [DeepSeek V4 Pro](https://cheapertokens.com/models/deepseek-v4-pro) (Standard) | [Xinwang Neko API](https://cheapertokens.com/providers/xinwang) | $0.023 | $0.068 | $0.0008 | **$0.012** | -98% | 100.0% (39 ms) |
| [Grok 4.7](https://cheapertokens.com/models/grok-4-7) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.033 | $0.099 | $0.0082 | **$0.023** | -98% | 100.0% (23 ms) |
| [GLM-5.4](https://cheapertokens.com/models/glm-5-4) (Standard) | [tasksetly](https://cheapertokens.com/providers/tasksetly) | $0.168 | $0.587 | $0.042 | **$0.126** | -88% | 99.9% (88 ms) |
| [GLM-5.3](https://cheapertokens.com/models/glm-5-3) (Standard) | [Xinwang Neko API](https://cheapertokens.com/providers/xinwang) | $0.073 | $0.231 | $0.014 | **$0.049** | -95% | 100.0% (39 ms) |
| [GLM-5.3 Flash](https://cheapertokens.com/models/glm-5-3-flash) (Standard) | [Xinwang Neko API](https://cheapertokens.com/providers/xinwang) | $0.0079 | $0.026 | $0.0016 | **$0.0055** | -95% | 100.0% (39 ms) |
| [Kimi K3.1 Pro](https://cheapertokens.com/models/kimi-k3-1-pro) (Standard) | [I Code Easy](https://cheapertokens.com/providers/icodeeasy) | $0.449 | $2.10 | $0.045 | **$0.336** | -78% | 100.0% (15 ms) |
| [Kimi K3](https://cheapertokens.com/models/kimi-k3) (Standard) | [CodeProxy](https://cheapertokens.com/providers/codeproxy) | $0.899 | $4.49 | $0.09 | **$0.701** | -70% | 96.5% (56 ms) |
| [Qwen4-Max](https://cheapertokens.com/models/qwen4-max) (Standard) | [DropRouter](https://cheapertokens.com/providers/droprouter) | $0.37 | $1.11 | $0.019 | **$0.20** | -75% | 99.9% (26 ms) |
| [Qwen3.8-Max](https://cheapertokens.com/models/qwen3-8-max) (Batch API (-50%)) | [Alibaba Qwen Official API](https://cheapertokens.com/providers/qwen-direct) | $1.00 | $3.00 | $0.125 | **$0.60** | -50% | 99.9% (77 ms) |
| [Qwen3.8-Flash](https://cheapertokens.com/models/qwen3-8-flash) (Batch API (-50%)) | [Alibaba Qwen Official API](https://cheapertokens.com/providers/qwen-direct) | $0.075 | $0.235 | $0.008 | **$0.045** | -50% | 99.9% (77 ms) |

---

## Tracked Providers & 7-Day Reachability

Measured every 15 minutes via automated zero-token reachability probes. Organic rankings are never sold.

| Provider | Category | API Host | Protocols | 7d Uptime | Median TTFB | 7d Samples |
| --- | --- | --- | --- | ---: | ---: | ---: |
| [Alibaba Qwen Official API](https://cheapertokens.com/providers/qwen-direct) | official | `dashscope-intl.aliyuncs.com` | openai_chat | 99.9% | 77 ms | 1501 |
| [Anthropic Official API](https://cheapertokens.com/providers/anthropic-direct) | official | `api.anthropic.com` | anthropic_messages | 100.0% | 94 ms | 1501 |
| [DeepSeek Official API](https://cheapertokens.com/providers/deepseek-direct) | official | `api.deepseek.com` | openai_chat, anthropic_messages | 100.0% | 160 ms | 1501 |
| [Google Gemini Official API](https://cheapertokens.com/providers/google-direct) | official | `generativelanguage.googleapis.com` | gemini, openai_chat | 100.0% | 36 ms | 1501 |
| [Moonshot Kimi Official API](https://cheapertokens.com/providers/moonshot-direct) | official | `api.moonshot.ai` | openai_chat, anthropic_messages | 100.0% | 84 ms | 1501 |
| [OpenAI Official API](https://cheapertokens.com/providers/openai-direct) | official | `api.openai.com` | openai_chat, openai_responses | 100.0% | 60 ms | 1501 |
| [xAI Grok Official API](https://cheapertokens.com/providers/xai-direct) | official | `api.x.ai` | openai_chat, openai_responses, anthropic_messages | 100.0% | 65 ms | 1501 |
| [Zhipu GLM Official API](https://cheapertokens.com/providers/zhipu-direct) | official | `api.z.ai` | openai_chat, anthropic_messages | 100.0% | 78 ms | 1501 |
| [API2D](https://cheapertokens.com/providers/api2d) | relay | `openai.api2d.net` | openai_chat, anthropic_messages | 100.0% | 105 ms | 1501 |
| [CloseAI](https://cheapertokens.com/providers/closeai) | relay | `api.openai-proxy.org` | openai_chat, anthropic_messages, gemini | 100.0% | 72 ms | 1501 |
| [CodeProxy](https://cheapertokens.com/providers/codeproxy) | relay | `codeproxy.dev` | openai_chat, openai_responses, anthropic_messages | 96.5% | 56 ms | 1501 |
| [DropRouter](https://cheapertokens.com/providers/droprouter) | relay | `droprouter.com` | openai_chat, openai_responses, anthropic_messages | 99.9% | 26 ms | 1169 |
| [Fruit AI](https://cheapertokens.com/providers/fruit-ai) | relay | `api.cscxigua.com` | openai_chat, anthropic_messages | 100.0% | 4 ms | 715 |
| [I Code Easy](https://cheapertokens.com/providers/icodeeasy) | relay | `api.icodeeasy.ai` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 15 ms | 1392 |
| [Khala](https://cheapertokens.com/providers/khala) | relay | `api.khala.online` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 45 ms | 1501 |
| [NanoGPT](https://cheapertokens.com/providers/nanogpt) | relay | `nano-gpt.com` | openai_chat, openai_responses, anthropic_messages | 99.6% | 267 ms | 1501 |
| [Neko API](https://cheapertokens.com/providers/neko-api) | relay | `api.999555999.com` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 23 ms | 1501 |
| [Novita AI](https://cheapertokens.com/providers/novita-ai) | relay | `api.novita.ai` | openai_chat, anthropic_messages | 100.0% | 54 ms | 1501 |
| [OhMyGPT](https://cheapertokens.com/providers/ohmygpt) | relay | `api.ohmygpt.com` | openai_chat, anthropic_messages, gemini | 99.5% | 145 ms | 1501 |
| [Poixe AI](https://cheapertokens.com/providers/poixe) | relay | `api.poixe.com` | openai_chat, openai_responses, anthropic_messages, gemini | 99.9% | 192 ms | 1501 |
| [tasksetly](https://cheapertokens.com/providers/tasksetly) | relay | `ai.tasksetly.com` | openai_chat, openai_responses, anthropic_messages, gemini | 99.9% | 88 ms | 1501 |
| [Xinwang Neko API](https://cheapertokens.com/providers/xinwang) | relay | `api.790053500.com` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 39 ms | 1501 |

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
