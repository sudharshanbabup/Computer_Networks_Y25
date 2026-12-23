/* TCP client in C.  gcc tcp_client.c -o tcp_client && ./tcp_client 127.0.0.1 */
#include <arpa/inet.h>
#include <stdio.h>
#include <string.h>
#include <sys/socket.h>
#include <unistd.h>

int main(int argc, char **argv) {
    struct sockaddr_in to = {0};
    to.sin_family = AF_INET;
    to.sin_port = htons(5000);
    if (inet_pton(AF_INET, argc > 1 ? argv[1] : "127.0.0.1", &to.sin_addr) != 1) {
        puts("This is not an IPv4 address"); return 1;
    }
    int s = socket(AF_INET, SOCK_STREAM, 0);
    if (connect(s, (struct sockaddr *)&to, sizeof to) < 0) { perror("connect"); return 1; }

    const char *msg = "hello from C";
    if (write(s, msg, strlen(msg)) < 0) { perror("write"); return 1; }
    char buf[1024];
    ssize_t n = read(s, buf, sizeof buf - 1);
    if (n > 0) { buf[n] = 0; printf("Answer: %s\n", buf); }
    close(s);
    return 0;
}
