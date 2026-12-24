# Talks to http_server.py: GET, POST, GET, DELETE and one mistake
import http.client, json, time

SLOW = 1                         # seconds after each request, 0 = full speed

def ask(method, path, body=None):
    c = http.client.HTTPConnection("127.0.0.1", 8080, timeout=5)
    c.request(method, path, json.dumps(body) if body else None, {"Content-Type": "application/json"})
    r = c.getresponse()
    print(f"{method:6} {path:12} {r.status} {r.reason:11} {r.read().decode()}")
    c.close(); time.sleep(SLOW)

ask("GET", "/menu")
ask("POST", "/orders", {"dish": "dosa"})
ask("GET", "/orders")
ask("DELETE", "/orders/1")
ask("DELETE", "/orders/1")
ask("GET", "/biryani")
