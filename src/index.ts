import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

const SERVER_NAME = "WINARA Affiliate Content Generator";
const SERVER_VERSION = "0.1.0";

function createServer() {
  const server = new McpServer({
    name: SERVER_NAME,
    version: SERVER_VERSION
  });

  server.registerTool(
    "winara_server_status",
    {
      description:
        "Checks the WINARA MCP server foundation and reports which product components are ready. This does not generate affiliate content.",
      inputSchema: z.object({})
    },
    async () => ({
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              name: SERVER_NAME,
              version: SERVER_VERSION,
              status: "foundation_ready",
              transport: "MCP Streamable HTTP",
              affiliate_generator_core: "not_integrated",
              licensing: "not_configured",
              deployment: "not_deployed",
              next_required_step:
                "Integrate and validate the approved WINARA 10.7 core before exposing any affiliate-generation tools."
            },
            null,
            2
          )
        }
      ]
    })
  );

  return server;
}

const mcpHandler = createMcpHandler(createServer);

export default {
  async fetch(request: Request, env: Record<string, unknown>, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return Response.json({
        service: SERVER_NAME,
        status: "foundation_ready",
        mcp_endpoint: "/mcp",
        core_integrated: false
      });
    }

    if (url.pathname !== "/mcp") {
      return new Response("Not found", { status: 404 });
    }

    return mcpHandler(request, env, ctx);
  }
};
