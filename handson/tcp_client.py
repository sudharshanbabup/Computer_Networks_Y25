# TCP client. Usage: python tcp_client.py [address of the server]
import socket, sys

HOST = sys.argv[1] if len(sys.argv) > 1 else "127.0.0.1"
with socket.create_connection((HOST, 5000), timeout=5) as s:
    print("My address:    ", s.getsockname())
    print("Server address:", s.getpeername())
    s.sendall(b"hello from module 4")
    print("Answer:        ", s.recv(1024).decode())
