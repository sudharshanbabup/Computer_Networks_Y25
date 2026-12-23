# Address plan for departments. Usage: python subnet_plan.py 10.0.0.0/24 A=100 B=50 C=25 D=10
import ipaddress, sys

block = ipaddress.ip_network(sys.argv[1] if len(sys.argv) > 1 else "10.0.0.0/24")
wish = dict(a.split("=") for a in sys.argv[2:]) or {"A": 100, "B": 50, "C": 25, "D": 10}
start = int(block.network_address)
print("name  hosts  network             first host       last host        broadcast")
for name, n in sorted(wish.items(), key=lambda x: -int(x[1])):    # largest first
    bits = 2
    while 2 ** bits - 2 < int(n):
        bits += 1
    net = ipaddress.ip_network((start, 32 - bits))
    if net.broadcast_address > block.broadcast_address:
        sys.exit("The block is too small.")
    print(f"{name:5} {n:>5}  {str(net):18}  {str(net[1]):15}  {str(net[-2]):15}  {net[-1]}")
    start += 2 ** bits
print("free addresses:", int(block.broadcast_address) + 1 - start)
