# Distribution Compatibility and Architecture Decision

Status checked: 2026-12-05.

## ChatGPT custom MCP availability

OpenAI's current Help Center states:

- Full custom MCP server connections are available on ChatGPT Business and Enterprise/Edu on web, subject to workspace permissions.
- ChatGPT Pro can connect custom MCP servers with read/fetch permissions; full MCP access is not available on Pro under the current documented rollout.
- The documented requirements do not list Free or Go as eligible for custom MCP server connections.
- Custom MCP server connections are not supported in the ChatGPT mobile app; use ChatGPT web.
- A custom server requires a public HTTPS MCP endpoint, or a supported secure tunnel.

This is a distribution constraint, not a code defect. Do not promise that every buyer can connect this MCP server from any ChatGPT plan or from the mobile app.

## Architecture recommendation

Keep the WINARA 10.7 strategy core independent from the delivery adapter.

Recommended layers:

1. **Strategy core** — the approved 10.7 master and its Product Intake and Human Script Execution addenda. This layer is canonical and must not be rewritten or reduced during transport work.
2. **Execution layer** — the component that applies the strategy to product input and produces output. Its runtime and cost model must be chosen explicitly.
3. **MCP adapter** — exposes the execution capability to eligible ChatGPT/custom MCP clients.
4. **Alternative buyer interface** — keep the option open for a simple web app or another supported delivery path if buyers must use ChatGPT Free or mobile.
5. **Licensing layer** — buyer identity, entitlement, usage limits, revocation, and operational controls. Implement only after the delivery path and execution-cost model are settled.

## Important technical distinction

An MCP server exposes tools to a connected AI client. It does not automatically replace that client's system instructions or guarantee that the full master strategy is loaded and followed on every request.

Before implementing generation, choose and test one of these execution models:

- **Client-orchestrated:** ChatGPT uses MCP tools and the model applies the WINARA strategy. This depends on client plan, supported MCP capabilities, and reliable instruction-loading behavior.
- **Server-orchestrated:** the server sends the approved WINARA strategy plus user input to a model API and returns the generated result. This requires a model API credential, cost controls, privacy policy, and usage metering.
- **Hybrid:** one canonical strategy core supports both delivery paths through separate adapters.

Do not silently choose the server-orchestrated model or incur API costs without an explicit product/business decision.

## Release gates

- Do not merge or deploy the scaffold as a buyer-ready product.
- Obtain and preserve the exact master source and module addenda.
- Prove the selected execution model with test cases before implementing licensing.
- Test on the actual buyer plan and device type, not only the developer's account.
- Publish accurate plan/device requirements in buyer onboarding.
