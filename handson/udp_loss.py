# Counts lost datagrams. Start:  python udp_loss.py receive
# On the second laptop:          python udp_loss.py ADDRESS
import socket, sys, time

N = 1000
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
if sys.argv[1] == "receive":
    s.bind(("0.0.0.0", 9998))
    s.settimeout(3)
    got = []
    try:
        s.settimeout(60); got.append(int(s.recv(2000)[:6])); s.settimeout(2)
        while True:
            got.append(int(s.recv(2000)[:6]))
    except socket.timeout:
        pass
    late = sum(b < a for a, b in zip(got, got[1:]))
    print("received", len(got), "of", N, ", missing", N - len(set(got)), ", out of order", late)
else:
    for i in range(N):
        s.sendto(f"{i:06d}".encode() + b"x" * 1000, (sys.argv[1], 9998))
        time.sleep(0.0002)
    print("sent", N)
