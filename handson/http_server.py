# The canteen as a small REST API. Open http://localhost:8080/menu in a browser.
from http.server import BaseHTTPRequestHandler, HTTPServer
import json

MENU = {"dosa": 50, "coffee": 20}
ORDERS = {}

class Canteen(BaseHTTPRequestHandler):
    def reply(self, code, obj=None):
        body = json.dumps(obj).encode() if obj is not None else b""
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/menu": self.reply(200, MENU)
        elif self.path == "/orders": self.reply(200, ORDERS)
        else: self.reply(404, {"error": "not here"})

    def do_POST(self):
        try:
            order = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))))
            dish = order["dish"]
        except (ValueError, KeyError, TypeError):
            return self.reply(400, {"error": "send JSON with a dish"})
        n = max(ORDERS, default=0) + 1
        ORDERS[n] = dish
        self.reply(201, {"id": n})

    def do_DELETE(self):
        n = self.path.rsplit("/", 1)[-1]
        if n.isdigit() and ORDERS.pop(int(n), None): self.reply(204)
        else: self.reply(404, {"error": "no such order"})

print("http://localhost:8080/menu")
HTTPServer(("", 8080), Canteen).serve_forever()
