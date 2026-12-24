# Sends a file over UDP with numbers, ACKs, a window and repetition.
# Terminal 1: python reliable_udp.py receive copy.png
# Terminal 2: python reliable_udp.py send photo.png 0.2        (20% of all packets are lost)
import random, socket, struct, sys, time

SIZE, WINDOW, WAIT = 1000, 32, 0.05
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
if sys.argv[1] == "receive":
    s.bind(("0.0.0.0", 9200))
    pieces, last = {}, None
    while last is None or len(pieces) <= last:
        msg, who = s.recvfrom(SIZE + 100)
        n, end = struct.unpack("!IB", msg[:5])
        pieces[n] = msg[5:]
        if end: last = n
        s.sendto(struct.pack("!I", n), who)
    s.settimeout(0.5)                                          # answer late copies
    try:
        while True:
            msg, who = s.recvfrom(SIZE + 100); s.sendto(msg[:4], who)
    except socket.timeout: pass
    data = b"".join(pieces[i] for i in range(last + 1))
    open(sys.argv[2], "wb").write(data)
    print("received", len(data), "bytes in", len(pieces), "pieces")
else:
    data = open(sys.argv[2], "rb").read()
    loss = float(sys.argv[3]) if len(sys.argv) > 3 else 0
    target = (sys.argv[4] if len(sys.argv) > 4 else "127.0.0.1", 9200)
    parts = [data[i:i + SIZE] for i in range(0, len(data), SIZE)]
    waiting, when, sent, start = set(range(len(parts))), {}, 0, time.time()
    s.settimeout(0.005)
    while waiting:
        now = time.time()
        for n in sorted(waiting)[:WINDOW]:
            if now - when.get(n, 0) > WAIT:
                when[n] = now; sent += 1
                if random.random() >= loss:
                    s.sendto(struct.pack("!IB", n, n == len(parts) - 1) + parts[n], target)
        try:
            while True: waiting.discard(struct.unpack("!I", s.recv(10))[0])
        except (socket.timeout, ConnectionError): pass
    print(f"{len(parts)} pieces, {sent} packets sent, {time.time() - start:.2f} s")
