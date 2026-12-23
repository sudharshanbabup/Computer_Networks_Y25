# Usage: python chat_client.py 192.168.1.7 Asha      (Ctrl + C to leave, /who shows all guests)
import socket, sys, threading

s = socket.create_connection((sys.argv[1], 5050))
s.sendall((sys.argv[2] + "\n").encode())

def listen():
    for line in s.makefile(encoding="utf-8"):
        print(line, end="", flush=True)

threading.Thread(target=listen, daemon=True).start()
for line in sys.stdin:
    s.sendall(line.encode())
s.shutdown(socket.SHUT_WR)
