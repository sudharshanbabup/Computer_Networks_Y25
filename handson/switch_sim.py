# A learning switch with four ports. Add your own frames to the list.
import time

SLOW = 1.5                                                 # seconds between two frames, 0 = full speed
table = {}
frames = [("A", 1, "C"), ("C", 3, "A"), ("D", 4, "A"), ("A", 1, "C"), ("B", 2, "FF")]

def switch(source, port, destination):
    table[source] = port                                   # learn the sender
    if destination in table:                               # known: one port
        return [table[destination]] if table[destination] != port else []
    return [p for p in (1, 2, 3, 4) if p != port]          # unknown: flood

for s, p, d in frames:
    print(f"{s} to {d:2} came in at port {p}, goes out at {switch(s, p, d)}   table {table}")
    time.sleep(SLOW)
