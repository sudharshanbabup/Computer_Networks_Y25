# Shows a text as numbers and bits. Usage: python show_bits.py "Hi Asha"
import sys

text = sys.argv[1] if len(sys.argv) > 1 else "Hi"
for ch in text:
    raw = ch.encode("utf-8")
    print(repr(ch), "number", ord(ch), " bytes", len(raw), " ", " ".join(f"{b:08b}" for b in raw))
bits = 8 * len(text.encode("utf-8"))
print("Total:", bits, "bits. At 1 Mb/s this needs", bits, "microseconds.")
