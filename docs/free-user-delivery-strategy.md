# WINARA Delivery Strategy — Free-User Access

Decision recorded: 2026-12-05

## Product requirement

The intended buyer audience must include people using ChatGPT Free. Therefore, a ChatGPT custom-MCP-only product is not an acceptable primary delivery route.

## Current ChatGPT custom MCP constraint

OpenAI's current Help Center documentation says custom MCP server connections and full MCP support are available to ChatGPT Business and Enterprise/Edu on web. Pro is currently limited to custom MCP read/fetch permissions. Custom MCP connections are not supported in the ChatGPT mobile app. Free is not listed as eligible for custom MCP connections.

Source: https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt

Re-check this before launch because ChatGPT plan capabilities can change.

## Recommended delivery architecture

Build one canonical WINARA strategy engine with two separate delivery adapters:

1. **Primary: WINARA web app** — designed for buyers including ChatGPT Free users and mobile users. Buyers access the product through a browser and do not need to connect a custom MCP server to their ChatGPT account.
2. **Optional: MCP adapter** — for eligible ChatGPT Business / Enterprise / Edu users, with Pro read/fetch use considered only if the actual interaction design supports it.

## Important cost and execution decision

A web app that generates content through a hosted model API incurs model API usage costs, separate from a buyer's ChatGPT subscription. Before building the generation runtime, define:
- which model/API provider is used;
- who pays for generation (creator or buyer);
- per-user usage quota and cost ceiling;
- rate limiting and abuse controls;
- privacy, retention, and deletion rules;
- how to keep the approved 10.7 strategy core canonical and versioned.

Do not embed a provider API key in browser code. Keep secrets server-side.

Do not silently assume buyers will bring their own API key. That is a product/UX and support decision.

## Recommended implementation sequence

1. Preserve the exact 10.7 master prompt and addenda as versioned source files.
2. Extract the strategy into a provider-neutral, testable core without dropping or rewriting its behavior.
3. Define a model adapter interface and test with mock responses before choosing paid inference.
4. Build a minimal private web-app prototype for product intake and one complete generation flow.
5. Add automated regression tests covering product facts, Smart Research, angle differentiation, hook counts, one-take scripts, CTA, platform captions, and claim safety.
6. Add authentication, entitlement, quotas, cost controls, and admin/revocation.
7. Add the optional MCP adapter using the same canonical engine.
8. Test the web app on Android/mobile browsers and desktop, and test MCP only on eligible ChatGPT plans.
9. Publish buyer instructions that clearly state access requirements and any usage limits.

## Current repository status

The MCP foundation branch is a draft scaffold only. It is not deployed and is not buyer-ready. Do not merge or sell access until the web-app delivery path, execution costs, and 10.7 regression tests are validated.
