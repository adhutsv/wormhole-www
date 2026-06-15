# Wormhole

Connect your SaaS apps to your AI agent. One endpoint, no code.

## What is Wormhole?

Wormhole is a hosted MCP gateway that connects your AI agents to the SaaS apps you use every day — Google Workspace, Notion, Slack, GitHub, and more. You sign up, connect your apps with OAuth, and your agent gets instant access through a single MCP endpoint.

- **Read-only by default** — your agent can read your calendar, drafts, and files. No write access unless you say so.
- **No data stored** — Wormhole proxies requests in real time. Nothing touches our databases.
- **Revoke anytime** — one click disconnects any app and permanently deletes its tokens.

## Stack

- **Frontend**: React + TanStack Router + Tailwind CSS v4
- **Deployment**: Cloudflare Workers with static assets
- **Backend**: Cloudflare Workers, Durable Objects, Workers KV

## Development

```bash
npm install
npm run dev      # Vite dev server
npm run build    # Production build
npm run deploy   # Deploy to Cloudflare Workers
```

## Site

https://wormhole.menuvlog.com

## License

MIT
