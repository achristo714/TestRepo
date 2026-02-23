# PromptSpark — AI Prompt Generator

A sleek tool that helps you generate better prompts for AI text, image, and video tools. Powered by Claude.

## Features

- **Generate** — Turn a brief idea into 3 detailed, ready-to-use prompts
- **Improve** — Paste an existing prompt and get 3 enhanced versions
- **Inspire** — Enter a topic to get creative prompt ideas
- Supports **Text**, **Image**, and **Video** AI categories
- One-click copy to clipboard

## Setup

### Prerequisites

- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/)

### Install & Run

```bash
npm install
export ANTHROPIC_API_KEY="your-api-key"
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Backend:** Node.js, Express, TypeScript
- **Frontend:** Vanilla HTML/CSS/JS
- **AI:** Claude API (Anthropic SDK)
