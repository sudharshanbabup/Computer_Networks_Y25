# UDP server: sends every datagram back
import socket

server = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
server.bind(("0.0.0.0", 9999))
print("Waiting for datagrams at port 9999")
while True:
    data, addr = server.recvfrom(2048)
    print("From", addr, ":", data.decode())
    server.sendto(b"got " + data, addr)
