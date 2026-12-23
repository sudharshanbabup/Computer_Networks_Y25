# A small mail server for your own laptop. Start: python mail_server.py
import socket

s = socket.create_server(("127.0.0.1", 2525))
print("mail server at port 2525", flush=True)
while True:
    c, _ = s.accept()
    f = c.makefile("rw", encoding="utf-8", newline="\r\n")
    def say(x): print("S:", x, flush=True); f.write(x + "\r\n"); f.flush()
    say("220 hello, this is my laptop")
    for line in f:
        line = line.rstrip(); print("C:", line, flush=True); word = line.upper()[:4]
        if word == "QUIT": say("221 bye"); break
        elif word == "DATA":
            say("354 write, end with a single dot")
            for text in f:
                print("  ", text.rstrip(), flush=True)
                if text.strip() == ".": break
            say("250 I have it")
        elif word in ("EHLO", "HELO", "MAIL", "RCPT"): say("250 OK")
        else: say("500 I do not understand")
    c.close()
