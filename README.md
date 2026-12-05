# WINARA Affiliate Content Generator

Independent MCP server foundation for **AFFILIATE CONTENT GENERATOR 10.7 BY WINARA**.

This repository is the implementation home for WINARA's own product. It does not copy Rangga Digital Creative AI's branding, studio structure, tools, or implementation.

## Architecture

`WINARA 10.7 core` → `WINARA MCP server` → `ChatGPT / compatible MCP client`

Initial hosting target: Cloudflare Workers, using the official Cloudflare Agents `createMcpHandler` and MCP Streamable HTTP transport.

## Current status

This repository currently contains only the server foundation:

- Cloudflare Worker entry point at `src/index.ts`.
- MCP Streamable HTTP route at `/mcp`.
- A diagnostic tool named `winara_server_status`.
- Build and deployment configuration.

**The affiliate generator is not integrated yet.** The diagnostic tool is not a content-generation tool. Do not distribute this endpoint to buyers or describe it as a finished product.

## Development sequence

1. Preserve and obtain the exact approved WINARA 10.7 master core.
2. Map the 10.7 workflow into MCP tools/resources without dropping its existing rules or capabilities.
3. Audit tool boundaries, descriptions, input/output schemas, and instruction conflicts.
4. Add automated tests for product intake, research decisions, hooks, scripts, captions, claim safety, and platform formatting.
5. Run local MCP protocol and behavior tests.
6. Deploy to a private/staging Cloudflare Worker and verify with a separate client account.
7. Add buyer authentication/licensing, usage limits, revocation, and operational logging.
8. Only then prepare member onboarding and sales distribution.

## Local development

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run typecheck
npm run dev
```

The local MCP endpoint is expected at `http://localhost:8787/mcp`.

## Deployment

Deployment requires a Cloudflare account and an authenticated Wrangler session:

```bash
npx wrangler login
npm run deploy
```

Do not deploy publicly until the approved 10.7 core and access-control design have passed review.

## Security and product integrity

- Never commit API keys, buyer tokens, passwords, or Cloudflare secrets.
- Do not store buyer credentials in source code.
- Do not expose paid generation tools before licensing and authorization are implemented.
- Do not silently modify the approved 10.7 strategy core during server integration.
- Keep strategy logic, transport plumbing, and licensing as separate layers.
