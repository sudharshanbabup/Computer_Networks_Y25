# Class chat. Start: python chat_server.py     Guests: python chat_client.py ADDRESS NAME
import socket, threading

guests, lock = {}, threading.Lock()

def tell(text, but=None):
    with lock:
        for c in list(guests):
            if c is not but:
                try: c.sendall((text + "\n").encode())
                except OSError: guests.pop(c, None)

def talk(c):
    lines = c.makefile(encoding="utf-8")
    name = lines.readline().strip()[:20] or "somebody"
    with lock: guests[c] = name
    print(name, "is here"); tell(f"* {name} is here", c)
    for line in lines:
        if line.strip() == "/who": c.sendall((", ".join(guests.values()) + "\n").encode())
        else: tell(f"{name}: {line.strip()}", c)
    with lock: guests.pop(c, None)
    print(name, "has left"); tell(f"* {name} has left"); c.close()

s = socket.create_server(("", 5050))
print("Chat is open at port 5050", flush=True)
while True:
    c, addr = s.accept()
    threading.Thread(target=talk, args=(c,), daemon=True).start()
