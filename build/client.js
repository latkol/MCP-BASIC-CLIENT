import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
// ─── Configuration ────────────────────────────────────────────────────────────
// UPDATE THIS PATH to point to your compiled server's index.js
const SERVER_PATH = "/Users/lpkollagmail.com/Documents/codebase/mcp-server/build/index.js";
// ─── Create the MCP Client ───────────────────────────────────────────────────
const client = new Client({
    name: "my-mcp-client",
    version: "1.0.0",
});
// ─── Helper: Call a Tool and extract text ────────────────────────────────────
async function callTool(name, args) {
    const result = await client.callTool({ name, arguments: args });
    const text = result.content
        .filter((block) => block.type === "text")
        .map((block) => block.text ?? "")
        .join("\n");
    return text;
}
// ─── Main ────────────────────────────────────────────────────────────────────
async function main() {
    // Connect to the server via stdio (launches server as a child process)
    const transport = new StdioClientTransport({
        command: "node",
        args: [SERVER_PATH],
    });
    await client.connect(transport);
    console.log("✅ Connected to MCP server\n");
    // ── 1. List all available tools ──────────────────────────────────────────
    const { tools } = await client.listTools();
    console.log("📦 Available tools:");
    for (const tool of tools) {
        console.log(`   • ${tool.name} — ${tool.description}`);
    }
    console.log();
    // ── 2. Call: echo ────────────────────────────────────────────────────────
    console.log("🔁 Calling: echo");
    const echoResult = await callTool("echo", {
        message: "Hello from the MCP client!",
    });
    console.log("   Result:", echoResult);
    console.log();
    // ── 3. Call: calculator ──────────────────────────────────────────────────
    console.log("🧮 Calling: calculator (add)");
    const addResult = await callTool("calculator", {
        operation: "add",
        a: 42,
        b: 58,
    });
    console.log("   Result:", addResult);
    console.log("🧮 Calling: calculator (divide)");
    const divResult = await callTool("calculator", {
        operation: "divide",
        a: 100,
        b: 4,
    });
    console.log("   Result:", divResult);
    console.log("🧮 Calling: calculator (divide by zero)");
    const divZeroResult = await callTool("calculator", {
        operation: "divide",
        a: 10,
        b: 0,
    });
    console.log("   Result:", divZeroResult);
    console.log();
    // ── 4. Call: get-current-time ────────────────────────────────────────────
    console.log("🕐 Calling: get-current-time (UTC)");
    const utcTime = await callTool("get-current-time", {});
    console.log("   Result:", utcTime);
    console.log("🕐 Calling: get-current-time (Houston)");
    const houstonTime = await callTool("get-current-time", {
        timezone: "America/Chicago",
    });
    console.log("   Result:", houstonTime);
    console.log();
    console.log("✅ All done!");
    await client.close();
}
main().catch((err) => {
    console.error("❌ Fatal error:", err);
    process.exit(1);
});
