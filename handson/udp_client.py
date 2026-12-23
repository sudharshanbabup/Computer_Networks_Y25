# UDP client. Usage: python udp_client.py [address of the server]
import socket, sys

HOST = sys.argv[1] if len(sys.argv) > 1 else "127.0.0.1"
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.settimeout(1)                     # UDP never says "lost"
for i in range(1, 4):
    s.sendto(f"ball {i}".encode(), (HOST, 9999))
    try:
        data, addr = s.recvfrom(2048)
        print(data.decode())
    except (socket.timeout, ConnectionError):
        print(f"ball {i}: no answer")
