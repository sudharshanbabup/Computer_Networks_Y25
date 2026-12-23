# Damages many frames and counts which test finds the error.
import random, zlib

def crc(bits, gen="1011"):
    work = [int(b) for b in bits + "0" * (len(gen) - 1)]
    for i in range(len(bits)):
        if work[i]:
            for j, g in enumerate(gen):
                work[i + j] ^= int(g)
    return "".join(map(str, work[len(bits):]))

print("CRC of 1001 with 1011:", crc("1001"))
random.seed(1)
N = 20000
print("flipped  parity finds  CRC-3 finds  CRC-32 finds")
for flips in (1, 2, 3, 4):
    p = c = z = 0
    for _ in range(N):
        data = "".join(random.choice("01") for _ in range(32))
        word = list(data)
        for k in random.sample(range(32), flips):
            word[k] = "10"[int(word[k])]
        bad = "".join(word)
        p += data.count("1") % 2 != bad.count("1") % 2
        c += crc(data) != crc(bad)
        z += zlib.crc32(data.encode()) != zlib.crc32(bad.encode())
    print(f"{flips:7}  {100*p/N:11.1f}%  {100*c/N:10.1f}%  {100*z/N:11.1f}%")
