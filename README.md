# CheaperTokens Open Index

Daily automated open-data snapshots of verified AI LLM API pricing, prompt caching discounts, and live gateway reachability from [CheaperTokens.com](https://cheapertokens.com).

- **Live Web Matrix (EN / ZH):** [cheapertokens.com](https://cheapertokens.com) · [中文版](https://cheapertokens.com/zh)
- **Prompt Cache Bill Calculator:** [cheapertokens.com/calculator](https://cheapertokens.com/calculator)
- **Zero-Storage 6-Point API Relay Tester:** [cheapertokens.com/test](https://cheapertokens.com/test)
- **Machine-Readable Endpoints:** [llms.txt](https://cheapertokens.com/llms.txt) · [llms-full.txt](https://cheapertokens.com/llms-full.txt) · [catalog.json](https://cheapertokens.com/api/v2/catalog.json)

**Snapshot Stats:** `21` verified providers · `15` flagship models · `179` tracked offers · Last Catalog Sync `2026-12-14T14:52:19.415Z` · Last Probe Check `2026-12-14T15:52:06.990Z`

---

## Lowest Verified Blended Coding Cost by Model (USD / 1M Tokens)

> **Blended Coding Cost** simulates heavy coding-agent workloads (Claude Code, Codex CLI, Cursor): `0.2M uncached input + 0.8M cache_read + 0.1M output`. Cached read multipliers vary widely (`0.025x–0.5x`), so a lower uncached input headline rate can still cost more overall.

| Model & Tier | Lowest Verified Provider | Input $/1M | Output $/1M | Cache Read $/1M | Blended Coding | vs Official | 7d Uptime & P50 TTFB |
| --- | --- | ---: | ---: | ---: | ---: | :---: | --- |
| [Claude Opus 5.5](https://cheapertokens.com/models/claude-opus-5-5) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.048 | $0.239 | $0.0024 | **$0.035** | -99% | 100.0% (23 ms) |
| [Claude Fable 5.2](https://cheapertokens.com/models/claude-fable-5-2) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.778 | $3.89 | $0.019 | **$0.56** | -90% | 100.0% (23 ms) |
| [Claude Sonnet 5.5](https://cheapertokens.com/models/claude-sonnet-5-5) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.024 | $0.12 | $0.0012 | **$0.018** | -99% | 100.0% (23 ms) |
| [Claude Haiku 5.5](https://cheapertokens.com/models/claude-haiku-5-5) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.0037 | $0.019 | $0.0004 | **$0.0029** | -96% | 100.0% (23 ms) |
| [GPT-6.3 Astra](https://cheapertokens.com/models/gpt-6-3-astra) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.057 | $0.287 | $0.0029 | **$0.043** | -99% | 100.0% (23 ms) |
| [GPT-6.2 Sol](https://cheapertokens.com/models/gpt-6-2-sol) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.014 | $0.072 | $0.0007 | **$0.011** | -99% | 100.0% (23 ms) |
| [GPT-6.2 Astra](https://cheapertokens.com/models/gpt-6-2-astra) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.057 | $0.287 | $0.0029 | **$0.043** | -99% | 100.0% (23 ms) |
| [GPT-6.1 Terra](https://cheapertokens.com/models/gpt-6-1-terra) (Standard) | [Niulai API](https://cheapertokens.com/providers/niulai-api) | $0.042 | $0.167 | $0.001 | **$0.026** | -96% | 100.0% (31 ms) |
| [GPT-6 Luna](https://cheapertokens.com/models/gpt-6-luna) (Standard) | [Niulai API](https://cheapertokens.com/providers/niulai-api) | $0.0021 | $0.01 | $0.0002 | **$0.0016** | -98% | 100.0% (31 ms) |
| [Gemini 4 Carbon](https://cheapertokens.com/models/gemini-4-carbon) (Standard) | [CodeProxy](https://cheapertokens.com/providers/codeproxy) | $0.135 | $0.598 | $0.006 | **$0.091** | -97% | 100.0% (67 ms) |
| [Gemini 4 Neon](https://cheapertokens.com/models/gemini-4-neon) (Standard) | [Niulai API](https://cheapertokens.com/providers/niulai-api) | $0.224 | $1.12 | $0.011 | **$0.166** | -93% | 100.0% (31 ms) |
| [Gemini 3.8 Flash](https://cheapertokens.com/models/gemini-3-8-flash) (Standard) | [Niulai API](https://cheapertokens.com/providers/niulai-api) | $0.056 | $0.28 | $0.0056 | **$0.044** | -93% | 100.0% (31 ms) |
| [DeepSeek V4 Pro](https://cheapertokens.com/models/deepseek-v4-pro) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.081 | $0.242 | $0.0027 | **$0.043** | -94% | 100.0% (23 ms) |
| [DeepSeek V4.1 Flash](https://cheapertokens.com/models/deepseek-v4-1-flash) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.018 | $0.072 | $0.0004 | **$0.011** | -94% | 100.0% (23 ms) |
| [Grok 4.7](https://cheapertokens.com/models/grok-4-7) (Standard) | [Neko API](https://cheapertokens.com/providers/neko-api) | $0.033 | $0.099 | $0.0082 | **$0.023** | -98% | 100.0% (23 ms) |

---

## Tracked Providers & 7-Day Reachability

Measured every 15 minutes via automated zero-token reachability probes. Organic rankings are never sold.

| Provider | Category | API Host | Protocols | 7d Uptime | Median TTFB | 7d Samples |
| --- | --- | --- | --- | ---: | ---: | ---: |
| [Amazon Bedrock](https://cheapertokens.com/providers/amazon-bedrock) | aggregator | `bedrock-runtime.us-east-1.amazonaws.com` | anthropic_messages, openai_chat | 100.0% | 15 ms | 366 |
| [OpenRouter](https://cheapertokens.com/providers/openrouter) | aggregator | `openrouter.ai` | openai_chat, openai_responses, anthropic_messages | 100.0% | 14 ms | 366 |
| [Requesty](https://cheapertokens.com/providers/requesty) | aggregator | `router.requesty.ai` | openai_chat, anthropic_messages | 100.0% | 92 ms | 366 |
| [ZenMux](https://cheapertokens.com/providers/zenmux) | aggregator | `zenmux.ai` | openai_chat, openai_responses, anthropic_messages | 99.7% | 193 ms | 366 |
| [Anthropic Official API](https://cheapertokens.com/providers/anthropic-direct) | official | `api.anthropic.com` | anthropic_messages | 99.5% | 77 ms | 366 |
| [DeepSeek Official API](https://cheapertokens.com/providers/deepseek-direct) | official | `api.deepseek.com` | openai_chat, anthropic_messages | 99.7% | 175 ms | 366 |
| [Google Gemini Official API](https://cheapertokens.com/providers/google-direct) | official | `generativelanguage.googleapis.com` | gemini, openai_chat | 100.0% | 46 ms | 366 |
| [OpenAI Official API](https://cheapertokens.com/providers/openai-direct) | official | `api.openai.com` | openai_chat, openai_responses | 100.0% | 63 ms | 366 |
| [xAI Grok Official API](https://cheapertokens.com/providers/xai-direct) | official | `api.x.ai` | openai_chat, openai_responses, anthropic_messages | 99.7% | 58 ms | 366 |
| [302.AI](https://cheapertokens.com/providers/302-ai) | relay | `api.302.ai` | openai_chat, openai_responses, anthropic_messages, gemini | 99.5% | 51 ms | 366 |
| [AiHubMix](https://cheapertokens.com/providers/aihubmix) | relay | `aihubmix.com` | openai_chat, openai_responses, anthropic_messages, gemini | 99.5% | 54 ms | 366 |
| [CodeProxy](https://cheapertokens.com/providers/codeproxy) | relay | `codeproxy.dev` | openai_chat, openai_responses, anthropic_messages | 100.0% | 67 ms | 65 |
| [CodeRelay](https://cheapertokens.com/providers/coderelay) | relay | `cdn.coderelay.cn` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 126 ms | 69 |
| [DMXAPI](https://cheapertokens.com/providers/dmxapi) | relay | `www.dmxapi.cn` | openai_chat, anthropic_messages | 99.7% | 64 ms | 366 |
| [Neko API](https://cheapertokens.com/providers/neko-api) | relay | `api.999555999.com` | openai_chat, openai_responses, anthropic_messages, gemini | 100.0% | 23 ms | 69 |
| [Niulai API](https://cheapertokens.com/providers/niulai-api) | relay | `niulaiapi.online` | openai_chat, openai_responses, gemini | 100.0% | 31 ms | 69 |
| [QYapi](https://cheapertokens.com/providers/qyapi) | relay | `qyapi.cjyyswq.com` | openai_chat, openai_responses | 98.6% | 51 ms | 69 |
| [DeepInfra](https://cheapertokens.com/providers/deepinfra) | serverless | `api.deepinfra.com` | openai_chat | 99.5% | 117 ms | 366 |
| [Fireworks AI](https://cheapertokens.com/providers/fireworks-ai) | serverless | `api.fireworks.ai` | openai_chat, openai_responses, anthropic_messages | 99.5% | 4 ms | 366 |
| [SiliconFlow](https://cheapertokens.com/providers/siliconflow) | serverless | `api.siliconflow.com` | openai_chat, anthropic_messages | 99.7% | 83 ms | 366 |
| [Together AI](https://cheapertokens.com/providers/together-ai) | serverless | `api.together.xyz` | openai_chat | 99.7% | 57 ms | 366 |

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
