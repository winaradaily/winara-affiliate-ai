# WINARA Affiliate Content Generator

Independent MCP server foundation for **AFFILIATE CONTENT GENERATOR 10.7 BY WINARA**.

This repository is the implementation home for WINARA's own product. It does not copy another creator's branding, studio structure, tools, or implementation.

## Architecture

`Private canonical WINARA 10.7 core` → `provider-neutral execution engine` → `delivery adapters (web app first, MCP optional)`

The initial MCP transport target is Cloudflare Workers using Cloudflare Agents `createMcpHandler` and the MCP TypeScript SDK v2.

## Current status

This branch is still a **foundation and design stage**, not a buyer-ready product.

Implemented:
- Cloudflare Worker entry point at `src/index.ts`.
- MCP Streamable HTTP route at `/mcp`.
- Diagnostic tool `winara_server_status` only.
- Cloudflare MCP runtime compatibility flag `nodejs_compat`.
- Core capability traceability map.
- Proposed non-overlapping MCP tool contracts.
- Public-repository and proprietary-core security boundary.
- Free-user delivery decision: web app primary; MCP optional.

Not implemented or verified:
- Approved 10.7 execution runtime.
- Product Intake and Human Script Execution addenda integration.
- Model provider adapter or model API billing.
- Authentication, membership licensing, quotas, revocation, privacy/retention controls.
- Automated regression tests, dependency install, typecheck, local MCP Inspector tests.
- Cloudflare deployment.

**The diagnostic tool does not generate affiliate content.** Do not distribute this endpoint to buyers or describe it as a finished product.

## Key design documents

- [10.7 core traceability](docs/10.7-core-traceability.md)
- [MCP tool contracts](docs/mcp-tool-contracts.md)
- [Public repository and core-IP boundary](docs/public-repository-security-boundary.md)
- [Free-user delivery strategy](docs/free-user-delivery-strategy.md)
- [Distribution compatibility](docs/distribution-compatibility.md)

## Development sequence

1. Keep the approved master prompt and addenda immutable and private.
2. Audit the Product Intake and Human Script Execution addenda against the master.
3. Implement a provider-neutral strategy runtime with explicit versioning.
4. Add regression tests for every capability in the traceability map.
5. Validate the MCP adapter locally with typecheck and MCP Inspector.
6. Build the primary mobile-friendly web app for buyers including ChatGPT Free users.
7. Decide model provider, API cost owner, quotas and privacy rules before any paid inference.
8. Add authentication, membership entitlement, rate limits, revocation and admin controls.
9. Deploy only to private staging, then test with separate accounts/devices.
10. Publish onboarding only after the release gates pass.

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

Do not deploy publicly until the approved 10.7 core, access-control design and regression suite have passed review.

## Security and product integrity

- This repository is public: never commit the full proprietary 10.7 master or private module addenda.
- Never commit API keys, buyer tokens, passwords, license keys or Cloudflare secrets.
- Never store buyer credentials in source code.
- Do not expose paid generation tools before licensing and authorization are implemented.
- Do not silently modify the approved 10.7 strategy core during server integration.
- Keep strategy logic, model execution, transport plumbing and licensing as separate layers.
