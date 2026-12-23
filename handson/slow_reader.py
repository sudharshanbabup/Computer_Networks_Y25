# Opens a door and eats only 100,000 bytes per second. Start first.
import socket, time

s = socket.socket(); s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
s.setsockopt(socket.SOL_SOCKET, socket.SO_RCVBUF, 60000)       # a small plate
s.bind(("", 5060)); s.listen()
c, addr = s.accept()
total = 0
while data := c.recv(10000):
    total += len(data)
    time.sleep(0.1)
print("eaten:", total, "bytes")
