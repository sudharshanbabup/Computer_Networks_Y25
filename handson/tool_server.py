# A small tool server that shows the messages of MCP (version 2026-07-28).
# Teaching version: tools/list and tools/call only. For real projects use the official SDK.
from http.server import BaseHTTPRequestHandler, HTTPServer
import json

MENU = {"monday": "dosa 50, coffee 20", "tuesday": "idli 40, tea 15"}
TOOLS = [{"name": "get_menu", "description": "Menu of the canteen for one day",
          "inputSchema": {"type": "object", "properties": {"day": {"type": "string"}}, "required": ["day"]}}]

def handle(m):
    answer, p = {"jsonrpc": "2.0", "id": m.get("id")}, m.get("params", {})
    if m.get("method") == "tools/list":
        answer["result"] = {"resultType": "complete", "tools": TOOLS}
    elif m.get("method") == "tools/call" and p.get("name") == "get_menu":
        text = MENU.get(p.get("arguments", {}).get("day", ""), "closed")
        answer["result"] = {"resultType": "complete", "content": [{"type": "text", "text": text}]}
    elif m.get("method") == "tools/call":
        answer["error"] = {"code": -32602, "message": "Unknown tool: " + str(p.get("name"))}
    else:
        answer["error"] = {"code": -32601, "message": "Method not found"}
    return answer

class MCP(BaseHTTPRequestHandler):
    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        print(self.headers.get("Mcp-Method"), self.headers.get("Mcp-Name") or "", flush=True)
        out = json.dumps(handle(body)).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(out)))
        self.end_headers()
        self.wfile.write(out)
    def log_message(self, *a): pass

HTTPServer(("127.0.0.1", 8090), MCP).serve_forever()
