# Sends one mail to mail_server.py. The sender is invented: SMTP believes it.
import smtplib
from email.message import EmailMessage

m = EmailMessage()
m["From"], m["To"], m["Subject"] = "moon@sky.example", "me@laptop.example", "Holiday"
m.set_content("Tomorrow the moon is closed.")
with smtplib.SMTP("127.0.0.1", 2525) as s:
    s.send_message(m)
print("sent")
