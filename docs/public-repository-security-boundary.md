# Public Repository and Core-IP Boundary

The GitHub repository is currently public. Treat every committed file as publicly readable.

## Keep private

Do not commit:
- The full approved WINARA 10.7 master prompt.
- Product Intake or Human Script Execution proprietary addenda.
- Private CTA banks, buyer/member records, license keys, access tokens, API credentials, or unpublished commercial materials.

Keep the canonical strategy source in a private, access-controlled repository or secure source store. The public codebase may contain adapter interfaces, non-sensitive summaries, and tests using synthetic fixtures.

## Current release restrictions

- Diagnostic endpoint only; no paid generation tools.
- No public deployment until authentication, entitlement checks, rate limits, abuse protection and privacy controls exist.
- Never place model-provider keys in browser code or public source.
- Do not treat CORS as authentication.
- Do not log raw buyer inputs or credentials by default.
- Establish retention/deletion rules before storing product inputs or generated outputs.

## Release checklist

- [ ] Approved master and addenda version pinned privately.
- [ ] All traceability rows mapped to code and regression tests.
- [ ] MCP tools expose only authorized capabilities.
- [ ] Authentication and buyer entitlement verified server-side.
- [ ] Quotas, rate limits and revocation tested.
- [ ] Secrets configured only in platform secret storage.
- [ ] Privacy notice and retention policy published.
- [ ] Android/mobile web app path tested for Free-plan buyers.
- [ ] MCP compatibility tested only on supported ChatGPT plans/devices.
- [ ] No unverified product claims or sales promises in output.
