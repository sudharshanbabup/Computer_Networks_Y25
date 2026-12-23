# Stop-and-Wait over UDP with artificial loss.
# Terminal 1: python stopwait.py receive     Terminal 2: python stopwait.py send 0.3
import random, socket, sys

s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
if sys.argv[1] == "receive":
    s.bind(("0.0.0.0", 9100))
    want, text = 0, ""
    while not text.endswith("."):
        msg, who = s.recvfrom(100)
        number, letter = msg.decode()[0], msg.decode()[1:]
        if int(number) == want:
            text += letter
            want = 1 - want
        else:
            print("duplicate", repr(letter), "thrown away")
        s.sendto(f"ACK{want}".encode(), who)
    print("received:", text)
else:
    loss = float(sys.argv[2]) if len(sys.argv) > 2 else 0.3
    target = (sys.argv[3] if len(sys.argv) > 3 else "127.0.0.1", 9100)
    random.seed(4)
    s.settimeout(0.2)
    number = sent = 0
    for letter in "HELLO CMR.":
        while True:
            sent += 1
            if random.random() > loss:                     # frame survives
                s.sendto(f"{number}{letter}".encode(), target)
            else:
                print("frame", repr(letter), "lost")
            try:
                ack = s.recv(100).decode()
                if random.random() < loss:                 # ACK gets lost
                    print("ACK for", repr(letter), "lost")
                    raise socket.timeout
                break
            except socket.timeout:
                print("  timeout, send", repr(letter), "again")
        number = 1 - number
    print("10 letters,", sent, "frames")
