# The same network, two methods: distance vector and Dijkstra.
import heapq

LINKS = [("A", "B", 4), ("A", "C", 2), ("B", "C", 1), ("B", "D", 5), ("C", "D", 3), ("D", "E", 1)]
G = {}
for a, b, c in LINKS:
    G.setdefault(a, {})[b] = c
    G.setdefault(b, {})[a] = c
INF = float("inf")

def distance_vector():
    D = {x: {y: 0 if x == y else G[x].get(y, INF) for y in G} for x in G}
    rounds, changed = 0, True
    while changed:
        old, changed = {x: dict(v) for x, v in D.items()}, False
        for x in G:
            for y in G:
                best = min([old[x][y]] + [G[x][n] + old[n][y] for n in G[x]])
                if best < D[x][y]:
                    D[x][y], changed = best, True
        rounds += 1
    return D, rounds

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

D, rounds = distance_vector()
print("distance vector, quiet after round", rounds)
print("     " + "  ".join(sorted(G)))
for x in sorted(G):
    print("  ", x, "  ".join(str(D[x][y]) for y in sorted(G)))
dist, before = dijkstra("A")
print("Dijkstra from A:", dist)
print("previous node:  ", before)
