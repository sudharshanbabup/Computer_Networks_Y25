# A tiny DNS server for the class. Ask it:  python dns_ask.py dosa.y25 127.0.0.1:5353
import socket, struct

NAMES = {"dosa.y25": "10.1.1.1", "idli.y25": "10.1.1.2", "wifi.y25": "192.168.1.1"}

def read_name(msg):
    parts, i = [], 12
    while msg[i]:
        parts.append(msg[i + 1:i + 1 + msg[i]].decode()); i += msg[i] + 1
    return ".".join(parts).lower(), i + 5                      # end of name, type and class

s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.bind(("0.0.0.0", 5353))
print("DNS server at port 5353", flush=True)
while True:
    msg, who = s.recvfrom(512)
    name, end = read_name(msg)
    ip = NAMES.get(name)
    flags = 0x8580 if ip else 0x8583                           # 3 = this name does not exist
    answer = struct.pack("!2sHHHHH", msg[:2], flags, 1, 1 if ip else 0, 0, 0) + msg[12:end]
    if ip:
        answer += struct.pack("!HHHIH", 0xC00C, 1, 1, 60, 4) + socket.inet_aton(ip)
    s.sendto(answer, who)
    print(name, "->", ip or "no such name", flush=True)
