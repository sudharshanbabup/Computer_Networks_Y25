# The same network, two methods: distance vector and Dijkstra.
# python routing.py        normal run
# python routing.py cut    when all is quiet, the link D to E is cut: count to infinity
import heapq, sys, time

SLOW = 1.5                             # seconds after each round, 0 = full speed
LINKS = [("A", "B", 4), ("A", "C", 2), ("B", "C", 1), ("B", "D", 5), ("C", "D", 3), ("D", "E", 1)]
G = {}
for a, b, c in LINKS:
    G.setdefault(a, {})[b] = c
    G.setdefault(b, {})[a] = c
INF = float("inf")

def show(D, title):
    print(title)
    print("      " + "  ".join(f"{y:>3}" for y in sorted(G)))
    for x in sorted(G):
        print("  ", x, " ", "  ".join(f"{D[x][y]:>3}" for y in sorted(G)))
    time.sleep(SLOW)

def one_round(D):                      # everybody listens to the old tables of the neighbours
    return {x: {y: 0 if x == y else min([G[x][n] + D[n][y] for n in G[x]], default=INF)
                for y in G} for x in G}

def distance_vector(D, limit=99):
    rounds = 0
    while rounds < limit:
        new = one_round(D)
        rounds += 1
        if new == D:
            print("round", rounds, "changes nothing: quiet")
            break
        D = new
        show(D, f"after round {rounds}")
    return D

def dijkstra(start):
    dist, before, queue = {start: 0}, {}, [(0, start)]
    while queue:
        d, x = heapq.heappop(queue)
        if d > dist[x]:
            continue
        for n, c in G[x].items():
            if d + c < dist.get(n, INF):
                dist[n], before[n] = d + c, x
                heapq.heappush(queue, (d + c, n))
    return dist, before

start = {x: {y: 0 if x == y else G[x].get(y, INF) for y in G} for x in G}
show(start, "start: only the neighbours are known")
D = distance_vector(start)
if "cut" in sys.argv:
    del G["D"]["E"], G["E"]["D"]
    print("\nSnip! The link D to E is cut. Look at the column E.")
    distance_vector(D, 8)
else:
    dist, before = dijkstra("A")
    print("Dijkstra from A:", dist)
    print("previous node:  ", before)
