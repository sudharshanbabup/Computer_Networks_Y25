# TCP server: answers every message in capital letters
import socket

PORT = 5000
server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
server.bind(("0.0.0.0", PORT))      # choose the door
server.listen()                     # open it
print("Waiting at port", PORT)

guest = 0
while True:
    conn, addr = server.accept()    # a guest is here
    guest += 1
    with conn:
        data = conn.recv(1024)
        print(f"Guest {guest} from {addr}: {data.decode()}")
        conn.sendall(data.upper())
