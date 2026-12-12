# CheaperTokens Open Index

Daily automated open-data snapshots of verified AI LLM API pricing, prompt caching discounts, and live gateway reachability from [CheaperTokens.com](https://cheapertokens.com).

- **Live Web Matrix (EN / ZH):** [cheapertokens.com](https://cheapertokens.com) · [中文版](https://cheapertokens.com/zh)
- **Prompt Cache Bill Calculator:** [cheapertokens.com/calculator](https://cheapertokens.com/calculator)
- **Zero-Storage 6-Point API Relay Tester:** [cheapertokens.com/test](https://cheapertokens.com/test)
- **Machine-Readable Endpoints:** [llms.txt](https://cheapertokens.com/llms.txt) · [llms-full.txt](https://cheapertokens.com/llms-full.txt) · [catalog.json](https://cheapertokens.com/api/v2/catalog.json)

**Snapshot Stats:** `16` verified providers · `18` flagship models · `110` tracked offers · Last Catalog Sync `2026-12-12T05:54:00.019Z` · Last Probe Check `2026-12-12T05:54:01.183Z`

---

## Lowest Verified Blended Coding Cost by Model (USD / 1M Tokens)

> **Blended Coding Cost** simulates heavy coding-agent workloads (Claude Code, Codex CLI, Cursor): `0.2M uncached input + 0.8M cache_read + 0.1M output`. Cached read multipliers vary widely (`0.025x–0.5x`), so a lower uncached input headline rate can still cost more overall.

| Model & Tier | Lowest Verified Provider | Input $/1M | Output $/1M | Cache Read $/1M | Blended Coding | vs Official | 7d Uptime & P50 TTFB |
| --- | --- | ---: | ---: | ---: | ---: | :---: | --- |
| [Claude Opus 5.5](https://cheapertokens.com/models/claude-opus-5-5) (Batch API (-50%)) | [OpenRouter](https://cheapertokens.com/providers/openrouter) | $2.00 | $10.00 | $0.10 | **$1.48** | -50% | 100.0% (22 ms) |
| [Claude Sonnet 5.5](https://cheapertokens.com/models/claude-sonnet-5-5) (Batch API (-50%)) | [Anthropic API (Official)](https://cheapertokens.com/providers/anthropic-direct) | $1.00 | $5.00 | $0.05 | **$0.74** | -50% | 100.0% (120 ms) |
| [Claude Haiku 5.5](https://cheapertokens.com/models/claude-haiku-5-5) (Batch API (-50%)) | [Anthropic API (Official)](https://cheapertokens.com/providers/anthropic-direct) | $0.05 | $0.25 | $0.005 | **$0.039** | -50% | 100.0% (120 ms) |
| [Claude Fable 5.2](https://cheapertokens.com/models/claude-fable-5-2) (Batch API (-50%)) | [Anthropic API (Official)](https://cheapertokens.com/providers/anthropic-direct) | $4.00 | $20.00 | $0.10 | **$2.88** | -50% | 100.0% (120 ms) |
| [GPT-6.2 Astra](https://cheapertokens.com/models/gpt-6-2-astra) (Batch API (-50%)) | [OpenAI API (Official)](https://cheapertokens.com/providers/openai-direct) | $4.00 | $20.00 | $0.20 | **$2.96** | -50% | 100.0% (88 ms) |
| [GPT-6.2 Sol](https://cheapertokens.com/models/gpt-6-2-sol) (Batch API (-50%)) | [OpenRouter](https://cheapertokens.com/providers/openrouter) | $1.00 | $5.00 | $0.05 | **$0.74** | -50% | 100.0% (22 ms) |
| [GPT-6.1 Terra](https://cheapertokens.com/models/gpt-6-1-terra) (Batch API (-50%)) | [OpenAI API (Official)](https://cheapertokens.com/providers/openai-direct) | $0.50 | $2.50 | $0.025 | **$0.37** | -50% | 100.0% (88 ms) |
| [GPT-6 Luna](https://cheapertokens.com/models/gpt-6-luna) (Batch API (-50%)) | [OpenRouter](https://cheapertokens.com/providers/openrouter) | $0.05 | $0.25 | $0.005 | **$0.039** | -50% | 100.0% (22 ms) |
| [GPT-5.6 Sol](https://cheapertokens.com/models/gpt-5-6-sol) (Batch API (-50%)) | [OpenAI API (Official)](https://cheapertokens.com/providers/openai-direct) | $2.00 | $10.00 | $0.20 | **$1.56** | -50% | 100.0% (88 ms) |
| [GPT-5](https://cheapertokens.com/models/gpt-5) (Batch API (-50%)) | [OpenAI API (Official)](https://cheapertokens.com/providers/openai-direct) | $0.625 | $5.00 | $0.063 | **$0.675** | -50% | 100.0% (88 ms) |
| [GPT-4.1](https://cheapertokens.com/models/gpt-4-1) (Batch API (-50%)) | [OpenAI API (Official)](https://cheapertokens.com/providers/openai-direct) | $1.00 | $4.00 | $0.25 | **$0.80** | -50% | 100.0% (88 ms) |
| [Gemini 4 Carbon](https://cheapertokens.com/models/gemini-4-carbon) (Batch API (-50%)) | [OpenRouter](https://cheapertokens.com/providers/openrouter) | $2.00 | $10.00 | $0.10 | **$1.48** | -50% | 100.0% (22 ms) |
| [Gemini 4 Neon](https://cheapertokens.com/models/gemini-4-neon) (Batch API (-50%)) | [Google Gemini API (Official)](https://cheapertokens.com/providers/google-direct) | $1.50 | $7.50 | $0.075 | **$1.11** | -50% | 100.0% (74 ms) |
| [Gemini 4 Hydrogen](https://cheapertokens.com/models/gemini-4-hydrogen) (Batch API (-50%)) | [OpenRouter](https://cheapertokens.com/providers/openrouter) | $0.75 | $3.75 | $0.037 | **$0.555** | -50% | 100.0% (22 ms) |
| [Gemini 3.1 Pro](https://cheapertokens.com/models/gemini-3-1-pro) (Batch API (-50%)) | [Google Gemini API (Official)](https://cheapertokens.com/providers/google-direct) | $1.00 | $6.00 | — | **$1.60** | -50% | 100.0% (74 ms) |
| [DeepSeek V4 Pro](https://cheapertokens.com/models/deepseek-v4-pro) (Standard) | [ZenMux](https://cheapertokens.com/providers/zenmux) | $0.66 | $1.98 | $0.022 | **$0.348** | -50% | 100.0% (304 ms) |
| [DeepSeek V4.1 Flash](https://cheapertokens.com/models/deepseek-v4-1-flash) (Batch API (-50%)) | [OpenRouter](https://cheapertokens.com/providers/openrouter) | $0.035 | $0.149 | $0.0029 | **$0.024** | -88% | 100.0% (22 ms) |
| [Grok 4.6](https://cheapertokens.com/models/grok-4-6) (Batch API (-50%)) | [OpenRouter](https://cheapertokens.com/providers/openrouter) | $1.60 | $4.80 | $0.40 | **$1.12** | -20% | 100.0% (22 ms) |

---

## Tracked Providers & 7-Day Reachability

Measured every 15 minutes via automated zero-token reachability probes. Organic rankings are never sold.

| Provider | Category | API Host | Protocols | 7d Uptime | Median TTFB | 7d Samples |
| --- | --- | --- | --- | ---: | ---: | ---: |
| [Amazon Bedrock (via Cloud Routing)](https://cheapertokens.com/providers/amazon-bedrock) | aggregator | `bedrock-runtime.us-east-1.amazonaws.com` | anthropic_messages, openai_chat | 100.0% | 52 ms | 82 |
| [OpenRouter](https://cheapertokens.com/providers/openrouter) | aggregator | `openrouter.ai` | openai_chat, openai_responses, anthropic_messages | 100.0% | 22 ms | 82 |
| [Requesty](https://cheapertokens.com/providers/requesty) | aggregator | `router.requesty.ai` | openai_chat, anthropic_messages | 100.0% | 296 ms | 82 |
| [ZenMux](https://cheapertokens.com/providers/zenmux) | aggregator | `zenmux.ai` | openai_chat, openai_responses, anthropic_messages | 100.0% | 304 ms | 82 |
| [Anthropic API (Official)](https://cheapertokens.com/providers/anthropic-direct) | official | `api.anthropic.com` | anthropic_messages | 100.0% | 120 ms | 82 |
| [DeepSeek API (Official)](https://cheapertokens.com/providers/deepseek-direct) | official | `api.deepseek.com` | openai_chat, anthropic_messages | 100.0% | 315 ms | 82 |
| [Google Gemini API (Official)](https://cheapertokens.com/providers/google-direct) | official | `generativelanguage.googleapis.com` | gemini, openai_chat | 100.0% | 74 ms | 82 |
| [OpenAI API (Official)](https://cheapertokens.com/providers/openai-direct) | official | `api.openai.com` | openai_chat, openai_responses | 100.0% | 88 ms | 82 |
| [xAI Grok API (Official)](https://cheapertokens.com/providers/xai-direct) | official | `api.x.ai` | openai_chat, openai_responses, anthropic_messages | 100.0% | 94 ms | 82 |
| [302.AI](https://cheapertokens.com/providers/302-ai) | relay | `api.302.ai` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 479 ms | 82 |
| [AiHubMix](https://cheapertokens.com/providers/aihubmix) | relay | `aihubmix.com` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 85 ms | 82 |
| [DMXAPI](https://cheapertokens.com/providers/dmxapi) | relay | `www.dmxapi.cn` | openai_chat, anthropic_messages | 100.0% | 627 ms | 82 |
| [DeepInfra](https://cheapertokens.com/providers/deepinfra) | serverless | `api.deepinfra.com` | openai_chat | 100.0% | 263 ms | 82 |
| [Fireworks AI](https://cheapertokens.com/providers/fireworks-ai) | serverless | `api.fireworks.ai` | openai_chat, openai_responses, anthropic_messages | 98.8% | 36 ms | 82 |
| [SiliconFlow (硅基流动)](https://cheapertokens.com/providers/siliconflow) | serverless | `api.siliconflow.com` | openai_chat, anthropic_messages | 100.0% | 119 ms | 82 |
| [Together AI](https://cheapertokens.com/providers/together-ai) | serverless | `api.together.xyz` | openai_chat | 100.0% | 91 ms | 82 |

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

Data and snapshot scripts released under the [MIT License](LICENSE). Full methodology: [cheapertokens.com/methodology](https://cheapertokens.com/methodology).
