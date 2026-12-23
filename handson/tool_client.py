# The client part of a host: lists the tools, calls one, then calls a wrong one
import http.client, json

VERSION = "2026-07-28"
number = 0

def rpc(method, params=None, name=None):
    global number
    number += 1
    params = dict(params or {}, _meta={
        "io.modelcontextprotocol/protocolVersion": VERSION,
        "io.modelcontextprotocol/clientInfo": {"name": "class-client", "version": "1.0"},
        "io.modelcontextprotocol/clientCapabilities": {}})
    head = {"Content-Type": "application/json", "Accept": "application/json, text/event-stream",
            "MCP-Protocol-Version": VERSION, "Mcp-Method": method}
    if name: head["Mcp-Name"] = name
    c = http.client.HTTPConnection("127.0.0.1", 8090, timeout=5)
    c.request("POST", "/mcp", json.dumps({"jsonrpc": "2.0", "id": number, "method": method, "params": params}), head)
    a = json.loads(c.getresponse().read())
    c.close()
    return a

print("tools:", [t["name"] for t in rpc("tools/list")["result"]["tools"]])
print("menu: ", rpc("tools/call", {"name": "get_menu", "arguments": {"day": "monday"}}, "get_menu")["result"]["content"][0]["text"])
print("error:", rpc("tools/call", {"name": "get_exam", "arguments": {}}, "get_exam")["error"])
