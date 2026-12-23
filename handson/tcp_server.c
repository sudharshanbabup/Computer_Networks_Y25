/* TCP server in C (Linux, WSL, Mac): answers in capital letters.
   gcc tcp_server.c -o tcp_server && ./tcp_server */
#include <arpa/inet.h>
#include <ctype.h>
#include <stdio.h>
#include <sys/socket.h>
#include <unistd.h>

int main(void) {
    int s = socket(AF_INET, SOCK_STREAM, 0), on = 1;
    setsockopt(s, SOL_SOCKET, SO_REUSEADDR, &on, sizeof on);

    struct sockaddr_in me = {0}, guest;
    me.sin_family = AF_INET;
    me.sin_addr.s_addr = htonl(INADDR_ANY);
    me.sin_port = htons(5000);              /* network byte order */
    if (bind(s, (struct sockaddr *)&me, sizeof me) < 0) { perror("bind"); return 1; }
    listen(s, 5);
    puts("Waiting at port 5000");
    fflush(stdout);

    for (;;) {
        socklen_t len = sizeof guest;
        int c = accept(s, (struct sockaddr *)&guest, &len);
        if (c < 0) { perror("accept"); continue; }
        char buf[1024];
        ssize_t n = read(c, buf, sizeof buf - 1);
        if (n > 0) {
            buf[n] = 0;
            printf("Guest %s:%d says %s\n", inet_ntoa(guest.sin_addr), ntohs(guest.sin_port), buf);
            fflush(stdout);
            for (ssize_t i = 0; i < n; i++) buf[i] = toupper((unsigned char)buf[i]);
            if (write(c, buf, n) < 0) perror("write");
        }
        close(c);
    }
}
