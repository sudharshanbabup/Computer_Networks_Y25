# Sends as fast as it can for 5 seconds. Usage: python fast_sender.py ADDRESS
import socket, sys, time

s = socket.socket()
s.setsockopt(socket.SOL_SOCKET, socket.SO_SNDBUF, 60000)
s.connect((sys.argv[1] if len(sys.argv) > 1 else "127.0.0.1", 5060))
start, total, second = time.time(), 0, 1
while time.time() - start < 5:
    total += s.send(b"d" * 10000)                              # waits when the window is zero
    if time.time() - start >= second:
        print(f"after {second} s: {total:9,} bytes sent"); second += 1
s.close()
