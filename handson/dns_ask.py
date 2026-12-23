# Builds a DNS question byte by byte and sends it with UDP.
# Usage: python dns_ask.py www.python.org [DNS server]
import socket, struct, sys

name = sys.argv[1]
server, port = (sys.argv[2] if len(sys.argv) > 2 else "8.8.8.8:53").split(":")

q = struct.pack("!HHHHHH", 0x1234, 0x0100, 1, 0, 0, 0)   # id, flags, 1 question
for part in name.split("."):
    q += bytes([len(part)]) + part.encode()
q += b"\0" + struct.pack("!HH", 1, 1)                    # type A, class IN
print("Question:", len(q), "bytes:", q.hex(" "))

s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.settimeout(3)
s.sendto(q, (server, int(port)))
a = s.recv(2048)
code, answers = a[3] & 15, struct.unpack("!H", a[6:8])[0]
print("Answer:  ", len(a), "bytes, code", code, {0: "(fine)", 3: "(name does not exist)"}.get(code, ""))

i = len(q)
for _ in range(answers):
    while a[i] and a[i] < 192: i += a[i] + 1             # name, or pointer to it
    i += 2 if a[i] >= 192 else 1
    typ, _, ttl, n = struct.unpack("!HHIH", a[i:i+10]); i += 10
    if typ == 1: print("Address: ", ".".join(map(str, a[i:i+n])), " TTL", ttl, "s")
    i += n
