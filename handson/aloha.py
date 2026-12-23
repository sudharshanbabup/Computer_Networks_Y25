# Simulates pure and slotted ALOHA. Usage: python aloha.py 0.5
import math, random, sys

G = float(sys.argv[1]) if len(sys.argv) > 1 else 0.5
random.seed(1)
T = 100000                                   # length of the test in frame times
t, starts = 0.0, []
while t < T:
    t += random.expovariate(G)               # time until the next message
    starts.append(t)

pure = sum(1 for a, b, c in zip(starts, starts[1:], starts[2:]) if b - a > 1 and c - b > 1)
slots = {}
for s in starts:
    slots[int(s) + 1] = slots.get(int(s) + 1, 0) + 1
slotted = sum(1 for n in slots.values() if n == 1)

print(f"G = {G}")
print(f"pure ALOHA:    measured {pure/T:.3f}   formula {G*math.exp(-2*G):.3f}")
print(f"slotted ALOHA: measured {slotted/T:.3f}   formula {G*math.exp(-G):.3f}")
