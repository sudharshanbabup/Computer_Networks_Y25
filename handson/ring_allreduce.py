# Ring all-reduce with real processes and sockets. Usage: python ring_allreduce.py 4 1000000
import array, multiprocessing as mp, socket, sys, threading

def read_all(c, n):
    b = b""
    while len(b) < n: b += c.recv(min(65536, n - len(b)))
    return b

def worker(me, N, size, ready, out):
    data = array.array("d", [float(me + 1)]) * size             # my numbers: all me + 1
    door = socket.create_server(("127.0.0.1", 9300 + me))
    ready.wait()
    right = socket.create_connection(("127.0.0.1", 9300 + (me + 1) % N))
    left, _ = door.accept()
    cut = [size * k // N for k in range(N + 1)]
    sent = 0
    for step in range(2 * (N - 1)):
        shift = me - step if step < N - 1 else me + 1 - (step - N + 1)
        a, b = shift % N, (shift - 1) % N                       # piece to send, piece to get
        piece = data[cut[a]:cut[a + 1]].tobytes()
        t = threading.Thread(target=right.sendall, args=(piece,)); t.start()
        new = array.array("d", read_all(left, 8 * (cut[b + 1] - cut[b])))
        t.join(); sent += len(piece)
        if step < N - 1:
            for i, v in enumerate(new): data[cut[b] + i] += v   # collect sums
        else:
            data[cut[b]:cut[b + 1]] = new                       # take finished sums
    out.put((me, sent, data[0], data[-1], min(data) == max(data)))

if __name__ == "__main__":
    N, size = int(sys.argv[1]), int(sys.argv[2])
    ready, out = mp.Barrier(N), mp.Queue()
    ps = [mp.Process(target=worker, args=(k, N, size, ready, out)) for k in range(N)]
    for p in ps: p.start()
    for me, sent, first, last, same in sorted(out.get() for _ in ps):
        print(f"process {me}: sent {sent:,} bytes = {sent / (8 * size):.2f} x the data, sum {first:.0f}, all correct {same and first == N * (N + 1) / 2}")
