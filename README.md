# LLC Fee Ledger

Audit 5-year US LLC statutory fees across all 50 states + D.C., expose the Foreign Qualification Trap, and compare Delaware ($400/yr) vs Wyoming ($60/yr).

**Live Web App:** [https://llcfeeledger.com/](https://llcfeeledger.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://llcfeeledger.com/mcp` (server card: `https://llcfeeledger.com/mcp/server-card`).
- **Multilingual Coverage**: Includes localized routes (`/es/`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://llcfeeledger.com/
