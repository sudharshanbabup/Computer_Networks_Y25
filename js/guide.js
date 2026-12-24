// Directions for the demos of the 45 sessions. [what you find out, [[do this, you see this], ...]]
const DG={
m1s1:['You find out who may talk on a line, and when.',[
['Go down to "Who may talk, and when?" and press "Simplex".','Only A sends. B can never answer, like a radio station.'],
['Press "Half-duplex".','One envelope goes to B, then one comes back. Two files of 100 MB need 16 s.'],
['Press "Full-duplex".','Both envelopes fly at the same time. The same two files need only 8 s.'],
['Write one example from daily life for each of the three.','For example radio, walkie-talkie, phone call.']]],
m1s2:['You find out why a digital signal survives a little noise.',[
['Type your name into "Text (up to 8 letters)".','Each letter becomes a number and eight bits. The dark line is the voltage on the cable.'],
['Move "Noise on the cable" slowly to the right.','The line shakes. With a little noise all letters still arrive correctly.'],
['Go on until the first bit at the bottom becomes red.','One wrong bit is enough: "Asha" can become "Asia".'],
['Stay at this level and press "New noise" five times.','Each time other bits break. Write down your level in volt.']]],
m1s3:['You find out which network survives a cut cable, and what it costs.',[
['Press "Star" and read cables and price.','6 computers, 6 cables, about Rs. 3,800.'],
['Click one cable. Click it again to repair it. Then click the switch in the middle.','One cable: one computer is offline. The switch: everybody is offline.'],
['Press "Mesh" and cut a cable.','15 cables, and everybody stays online.'],
['Press "Ring", then "Bus", and cut one cable in each. In the bus take the thick line.','In both cases the whole network is down.'],
['Press "Mesh" and move "Computers" to 12.','66 cables. Now you know why nobody builds a large mesh.']]],
m1s4:['You find out when the size of a file matters, and when only the distance.',[
['Move "Zoom out" to the left end (your desk) and press "Send a packet".','The travel time is almost zero, but a photo needs 4,000 ms on slow Bluetooth.'],
['Move "Zoom out" one step to the right and press "Send a packet" again. Do this until you reach the world.','The travel time grows from below 0.01 ms to 60 ms.'],
['At each step read the owner in the picture.','From Bengaluru on, somebody else owns the line and you pay.']]],
m1s5:['You find out why we cut a message into packets.',[
['Set "Links" to 5 and "Packets" to 1. Press "Start the race".','Both need 20 s. One packet is the same as one block.'],
['Set "Packets" to 20 and start again.','4.8 s. Many links work at the same time.'],
['Set "Header of each packet" to 50 kb and "Packets" to 100.','6.76 s. Now the headers cost more than the packets save.'],
['Keep the header. Move "Packets" and look for the smallest time.','The best is between 20 and 30 packets.']]],
m1s6:['You find out which of the four delays is guilty.',[
['Press "Next room". Then press "Delhi".','Next room: queueing is the largest part. Delhi: propagation is the largest.'],
['Press "London" and move "Line" to 1 Gb/s.','The total falls by only about one millisecond. A faster line does not make London nearer.'],
['Move "Line" back to 100 Mb/s and "Packets waiting before you" to 500.','60 ms of queueing. This is the lag in your game when somebody starts a large download.']]],
m1s7:['You find out that every layer talks only to its partner on the other side.',[
['Type a message into "Message of Asha" and press "Send". Use Slow at the top.','The message goes down on the left, across, and up on the right. It changes in each layer.'],
['Move "Code of Ravi: move back by" to another number and send again.','Ravi reads nonsense. Only the code layers disagree, the post did a perfect job.'],
['Set both codes to the same number again. Then press the button "Postman: working".','The postman is on strike. Without the lowest layer nothing arrives.']]],
m1s8:['You find out how many bytes travel with a message of two letters.',[
['Press "Send "ok"" and click the first byte a4.','The text tells you: Ethernet, layer 2, MAC address of your home router.'],
['Click some bytes of every colour.','Each colour is one layer: Ethernet, IP, TCP, and your text.'],
['Find the two bytes of your message. Click 6f and 6b.','o and k. All other bytes are headers and padding.'],
['Press "Send a long text".','The efficiency grows from 3.1% to 67.4%.']]],
m1s9:['You practise which protocol belongs to which layer.',[
['Press "OSI, 7 layers". Read the name of the card, then click its layer.','Right: the next card comes. Wrong: you get a hint. There are 14 cards.'],
['Play again with "TCP/IP, 5 layers".','The cards of layers 5 and 6 now belong to Application.'],
['Go down to "Find the fault". Read the symptom and click the layer that is broken.','Start from the bottom in your head: cable, link, address, port, program.'],
['Press "Next fault" and do all of them.','You think like a network engineer: one layer after the other.']]],
m2s1:['You find out what stays the same and what changes on each link.',[
['Press "Next link" and wait until the box has stopped.','The frame has another colour and name on each link. The box IP inside is always the same.'],
['Press "Damage the frame on link 2", then "Next link".','The frame breaks in the middle and is sent again. The laptop does not notice anything.'],
['Go on with "Next link" to the server. Read the table.','Four links, four frames, one datagram.'],
['Press "Next link" for a new trip. Switch on "Slow link 3" and go to the end.','One slow link decides the time of the whole trip.']]],
m2s2:['You find out how a laptop learns the MAC address of a friend.',[
['Leave A and C and press "Send data".','A asks everybody: "Who has 10.0.0.3?" Only C answers. Then the data frame goes to C.'],
['Read the ARP table of A below the picture.','A new row with the address of C.'],
['Press "Send data" again.','No question now. The answer is in the table.'],
['Choose google.com as "Receiver" and send.','A asks for the router, not for Google. ARP never leaves the own network.'],
['Press "Empty all tables" and send once more.','The question comes back.']]],
m2s3:['You find out how the receiver knows where a frame ends.',[
['Press "Only ones" and look at the red zeros.','After five ones one zero is added. 25 bits become 30.'],
['Press "A flag in the data".','The data look like the flag, but on the line they do not any more.'],
['Go to "Byte stuffing" and type FEE.','An E is put before each F and each E: 3 letters become 6.'],
['Now you are the receiver. Read the bits, count five ones, jump over the next zero. Type the rest and press "Check".','Five correct answers and you may leave earlier. (Please ask first.)']]],
m2s4:['You find out what a CRC notices, and what it does not.',[
['Leave data 101101 and generator 1101. Follow the division line by line with your finger.','The remainder is put behind the data: this is the code word.'],
['Click one bit of the code word.','The remainder at the receiver is not zero. The error is found.'],
['Press "Repair", then "Flip the pattern of the generator".','Three bits are wrong, and the remainder is 000. The CRC was cheated.'],
['Press "Repair" and look for another error that is not found.','Tip: move the pattern 1101 one place to the left or right.']]],
m2s5:['You find out how one frame at a time survives a bad line.',[
['Press "Slow" at the top, then "Send HELLO".','A frame flies to the right, an ACK comes back, then the next letter goes.'],
['Click a flying frame (upper line).','It is destroyed. Wait: when the timer ends, the same letter is sent again.'],
['Send again and click a flying ACK (lower line).','The receiver gets the same letter twice and throws the duplicate away.'],
['Set "Timer" to 2 s and send again.','A round trip needs 3 s, so every frame is sent again too early.'],
['Go down to "How much of the line is used?" and move "Distance", then "Speed".','Far and fast is bad for Stop-and-Wait: the sender mostly waits.']]],
m2s6:['You find out how much chaos a radio channel can take.',[
['Leave "Pure ALOHA" and move "Messages (G)" from left to right.','Green frames arrived, orange frames collided. The best point is at 0.5 with about 18%.'],
['Press "Slotted" and move the slider again.','The best point is at 1 with about 37%, twice as good.'],
['Press "Listen first" with 1 message.','About half of the channel is used. First listen, then talk.'],
['Press "New random messages" a few times.','The yellow point jumps a little around the line: simulation and formula agree.']]],
m2s7:['You find out why an Ethernet frame has a minimum size.',[
['Press "100 Mb/s", leave 1,000 m and 64 bytes, and press "Play".','A has finished sending before the collision comes back. A does not notice it.'],
['Move "Frame" to 125 bytes and press "Play" again.','Now A is still sending when the collision arrives.'],
['Make "Cable length" shorter with 64 bytes.','At about 500 m, 64 bytes are enough.'],
['Go down to "Backoff dice" and press "Throw both dice" until one goes first.','The same number is a new collision. After each collision the dice have more numbers.']]],
m2s8:['You find out how a switch learns without a teacher.',[
['Leave A and C and press "Send a frame".','The switch learns where A is. It does not know C, so it floods.'],
['Choose From C, To A and send.','The switch learns C. A is known, so the frame goes to one port only.'],
['Press "Swap the cables of C and D". Then send from A to C.','The table is old: the frame goes to the wrong port and is lost.'],
['Send from C to A, then again from A to C.','C has spoken, the table is correct again.'],
['Press "Clear the table" and send.','The switch has forgotten everything and floods again.']]],
m2s9:['You find out why listening is not enough in Wi-Fi.',[
['Press "Hidden", then "Send 200 times".','A and B do not hear each other. Read the table: many collisions, and a lot of air time is wasted.'],
['Press "RTS and CTS: off" to switch it on and send again.','Only short RTS frames still collide. Look at the last column: almost no air time is wasted.'],
['Press "Close together" and send again.','A and B hear each other and wait politely.'],
['Go down to "Hidden or exposed?" Choose "B sends to A" and "C sends to D".','C waits, although nothing would be destroyed: an exposed station.']]],
m3s1:['You find out that no router knows the whole way.',[
['Click R1, R2, R4 and read their tables.','Each table has only the next hop.'],
['Press "Send a packet to B".','R1, R2, R4, R6. Write the way on paper.'],
['Click R2, press "Break or repair this router", and send again.','The tables change and the packet takes another way.'],
['Repair R2. Press "Write nonsense into R4" and send.','The packet walks in a circle. Only the TTL can end this.']]],
m3s2:['You find out the difference between datagrams and a virtual circuit.',[
['Press "Datagrams", then "Send ten packets".','Every packet finds its own way. Write down the order in which they arrive.'],
['Press "Virtual circuit" and send again.','All packets use one path with labels and arrive in order.'],
['Choose "Very slow" and send again. Click R2 or R4 while the packets are on the way.','The circuit is broken when the router is on its path. Repair it with another click.'],
['Do the same with "Datagrams".','The packets simply go around the broken router.']]],
m3s3:['You learn to read and write binary numbers with eight fingers.',[
['Read the number after "Show me". Press the buttons whose sum is this number.','Start from the left. Does 128 fit? Then take it and go on with the rest.'],
['Press "Next number" and play against your neighbour.','The time is shown. Below 5 seconds is very good.'],
['Go down to "Which class?" and press each of the four addresses. Guess before you look.','A, B, C and D. Only the first number decides.']]],
m3s4:['You find out what the number behind the slash means.',[
['Type any address and look at first address, last address and size.','The orange point shows where your address is in its block.'],
['Move "Prefix" from /27 to /26, then to /24.','One step to the left doubles the block: 32, 64, then 256 addresses.'],
['Move "I need addresses for this many hosts" to 300.','/23 with 510 usable addresses. /24 is too small.'],
['Press "Classful (1981)".','The old rule looks only at the class. Compare how many addresses are wasted.']]],
m3s5:['You find out in which order you must cut a block of addresses.',[
['Leave the sliders and read the table from top to bottom.','Four departments, no holes, 16 addresses are free.'],
['Press "Smallest first".','Grey holes appear and nothing is left at the end.'],
['Press "Largest first" and move all four sliders to the right.','At some point there is no space for somebody.'],
['Make a plan for your own college on paper, then check it here.','Hosts + 2, then the next power of two.']]],
m3s6:['You find out how a whole home lives with one address, and who gives addresses.',[
['Go down to "NAT: one address for the whole home". Press "laptop opens a page", then "phone opens a page".','Two rows. Outside there is one address with two different ports.'],
['Press "Answer arrives".','The router looks into the table and knows who asked.'],
['Press "Stranger knocks".','No row in the table, so the packet is thrown away.'],
['Go down to "DHCP: the reception". Set the pool to 1 and press "A new phone arrives" twice.','The first phone gets an address. The second gets 169.254... and has no internet.'],
['Let the first phone leave, then a new phone arrives.','The address is used again.']]],
m3s7:['You are a router and choose the exit with the longest match.',[
['First read the table on the right. Choose "Slow" at the top, then press "Start".','An address appears. You have some time, the green bar shows how much.'],
['Click the exit. If several rows match, the longest prefix wins.','The text explains every answer. Ten packets are one game.'],
['Press "Add a row for the printer" and play again.','10.1.2.57 now has its own row with /32.'],
['Go down to "Fragmentation" and leave 4,000 and 1,500 bytes.','Three fragments with the offsets 0, 185 and 370.']]],
m3s8:['You find out how good news travels fast and bad news slowly.',[
['Press "One round" and look at the tables.','Every router tells its neighbours what it knows. 10 numbers change.'],
['Press "One round" until nothing changes.','The network is quiet.'],
['Press "Cut the link D to E". Then press "One round" again and again. Look at the distance to E.','The numbers grow slowly to 16. This is count to infinity.'],
['Press "Five in a row", switch on "Split horizon: off", press "Until it is quiet", cut the link, and go on with "One round".','Nobody sends a story back to the one who told it. The bad news now travels fast.']]],
m3s9:['You run the algorithm of Dijkstra with your own hands.',[
['A is closed with distance 0. Click the open node with the smallest distance.','Right: its neighbours get new distances. Wrong: it is counted as a mistake.'],
['Go on until all nodes are closed. Stuck? Press "Show me".','The tree of the shortest ways is ready.'],
['Press "Random costs" and do it again on paper first.','Compare your table with the screen.'],
['Press "Break a random link".','Does the tree change? Only when the link was a part of it.']]],
m4s1:['You find out what a port number is good for.',[
['Choose "Slow" at the top and press "Start".','Segments fall down. Each has a port number.'],
['Click the program with this number before the segment lands. Nobody has it? Press "Reject".','15 segments are one game. Count your mistakes.'],
['Close a program below "Close or open a program:" and play again.','Its segments must now be rejected.'],
['Go down to "Connections of one web server" and open three tabs.','The server has only one port. The port of the client is different each time.']]],
m4s2:['You learn the seven calls of a server in the right order.',[
['Click the call that a server needs first.','A wrong click tells you what is missing. The first one is socket().'],
['Click the other calls in the right order.','Think of a shop: rent, address, open, guest, listen, answer, goodbye.'],
['Go down to "Three guests at once" and press "Without threads".','One guest after the other. Guest 3 waits for two others.'],
['Press "With threads".','All three are served at the same time.']]],
m4s3:['You find out what the checksum of UDP sees, and what it does not.',[
['Type a short text and read the words and the sum.','Two letters are one word of 16 bits. The last row must be ffff.'],
['Press "Flip one bit", then "Repair".','The sum is wrong, the datagram is thrown away.'],
['Press "Exchange two words".','The sum is the same. The program would read wrong text.'],
['Go down to "Throw twenty datagrams", set "Loss" to 30% and press "Throw".','Some never arrive, and the sender notices nothing.']]],
m4s4:['You write every segment of a connection yourself.',[
['Read the grey line. Click the flag "SYN", type the number of the client, leave the acknowledgement empty, press "Send".','The first arrow appears in the diagram.'],
['Now you are the server: click "SYN" and "ACK". Sequence is the number of the server, acknowledgement is the number of the client + 1.','Wrong? The text says which field you should look at again.'],
['Go on with the third segment and the 300 bytes.','The ACK for 300 bytes is the old number + 300.'],
['Close the connection with "FIN" and "ACK". Stuck? Press "Show me this one".','Eight segments from hello to goodbye.']]],
m4s5:['You take a connection from birth to death.',[
['Press in this order: "send SYN", "get SYN + ACK".','CLOSED, SYN-SENT, ESTABLISHED.'],
['You close first: "send FIN", "get ACK", "get FIN", "time is over".','FIN-WAIT-1, FIN-WAIT-2, TIME-WAIT, CLOSED. You must wait at the end.'],
['Open again. Now the other side closes first: "get FIN", "send FIN", "get ACK".','CLOSE-WAIT, LAST-ACK, CLOSED. This time you do not wait.'],
['Open again and press "RST: slam the door".','CLOSED at once, without goodbye.']]],
m4s6:['You find out who decides how fast TCP may send.',[
['Choose "Slow" at the top. Look at the frame around the numbers.','Grey is confirmed, orange is on the way, green may be sent.'],
['Move "Speed of the reading program" to 0 and wait.','The buffer fills until the window is zero. The sender stops.'],
['Move it to 4 a second.','The window opens and the sender goes on.'],
['Go down to "Speed = window ÷ round trip". Set "Round trip" to 40 ms and move "Window" to the right.','At about 490 kB the line of 100 Mb/s is full.']]],
m4s7:['You find out how TCP repairs a hole.',[
['Choose "Slow" at the top and set "Window of the sender" to 8.','Eight segments may be on the way.'],
['Press "Destroy the next segment" and count the duplicate ACKs.','After three duplicates the segment is sent again at once.'],
['Set the window to 2 and destroy a segment again.','Not enough duplicates. TCP must wait for the timeout, and this takes much longer.'],
['Press "One step" at the top to follow one repair picture by picture.','Write down: which ACK number is repeated? It is the number of the missing segment.']]],
m4s8:['You drive TCP with a gas pedal and a brake.',[
['Press "Round without loss" six times and read cwnd.','1, 2, 4, 8, 16, then only + 1. Slow start, then careful.'],
['Press "Three duplicate ACKs".','cwnd is halved.'],
['Drive a few rounds and press "Timeout".','cwnd falls to 1. A timeout is much worse than three duplicates.'],
['Press "Drive alone" and press a loss from time to time.','You see the famous saw. The speed buttons at the top work here too.'],
['Go down to "Two downloads, one line: 90% against 10%" and press both buttons.','Halving makes it fair. Subtracting does not.']]],
m4s9:['You find out how a network calms down a burst.',[
['Look at the three rows: what arrives, leaky bucket, token bucket.','The leaky bucket sends the same amount in every tick. The token bucket lets a burst pass.'],
['Move "Size of the token bucket" to 20 and press "Another burst".','The larger the bucket, the larger the burst that passes.'],
['Go down to "Who may go first?" Press "FIFO", then "Next vehicle" until all are gone.','The ambulance waits behind the trucks.'],
['Press "Priority", then "Weighted fair 3 : 2 : 1", and do the same.','Priority: ambulance first, trucks last. Weighted: everybody gets a share.']]],
m5s1:['You find out when friends are faster than a server.',[
['Leave 30 friends and press "Start the race".','Peer-to-peer wins, 1.6 times faster.'],
['Move "Friends" to 200 and start again.','The more friends, the larger the difference. Everybody who downloads also helps.'],
['Go back to 30 and move "Upload of the server" to 20 Gb/s.','No difference. Now the download line of each friend is the limit.'],
['Set the server to 1 Gb/s again and move "Friends who leave after the download" to 100%.','The advantage is gone. Peer-to-peer lives from friends who stay.']]],
m5s2:['You are the local DNS server and ask your way through the world.',[
['Press "Ask for www.college.ac.in".','The question goes to the local server. Its cache is empty.'],
['Click the server that must be asked next. Start at the top: root.','Each server knows only the next one. A wrong click is counted.'],
['Press the first button again.','The answer comes from the cache in 5 ms.'],
['Press "The web server moves" and ask again.','You still get the old address, until the TTL is over.'],
['Press "Empty the cache" and ask again.','All steps from the beginning, and the new address.']]],
m5s3:['You speak HTTP without a browser.',[
['Leave GET and /menu, press "Send", and read request and answer.','200 OK and the menu.'],
['Choose POST and /orders. Then GET and /old-menu. Then GET and /biryani.','201 Created, 301 Moved Permanently, 404 Not Found.'],
['Press "Exam results today: server busy" and send. Press it again to switch it off.','503: the server has a problem, not you.'],
['Choose GET and /login and send twice.','First you get a cookie. In the second request the cookie is sent back, and the server knows you.'],
['Press "TLS: off" to switch it on.','The spy in the cafe now sees only the name of the server and random bytes.']]],
m5s4:['You find out how two people make a secret in front of everybody.',[
['Move "Secret of Asha" and "Secret of Ravi".','The two numbers on the line change, but both always compute the same key.'],
['Press "Be the spy: try all secrets".','It works, because our number 23 is tiny. Real numbers have hundreds of digits.'],
['Go down to "Be the browser: accept the certificate?" Read name, date and signature.','All three must be right.'],
['Press "Show the lock" or "Red warning", then "Next certificate".','Do all of them. Only one kind deserves the lock.']]],
m5s5:['You follow a mail through all its servers.',[
['Press "Next step" and read the talk on the right after each press.','Three steps: to the own server, to the server of Ravi, to the phone.'],
['Press "Be the principal" and send a new mail with "Next step".','The sender is false. With SPF the server of Ravi notices it.'],
['Press "SPF is on" to switch it off and send the false mail again.','Now it arrives. SMTP believes everything.'],
['Go down to "Base64 by hand" and type three letters.','3 bytes become 4 letters. Follow the bits in groups of 6.']]],
m5s6:['You order food with an API and look into the database.',[
['Leave GET and /orders and press "Send".','200 and the list. The table on the right is the database.'],
['Choose POST and send three times.','201 each time, and three new orders. POST is not idempotent.'],
['Choose PUT, type /orders/2 and send twice.','One change, two times 200. PUT is idempotent.'],
['Choose DELETE with /orders/2 and send twice.','204, then 404. The order is gone in both cases.'],
['Choose POST and /orders, press "Break the JSON" and send.','400 Bad Request. Find the two mistakes in the text.']]],
m5s7:['You build a network for GPUs and look for red links.',[
['Leave 32 ports and 16 down. Press "All GPUs send".','512 GPUs, ratio 1 : 1, no red link.'],
['Move "Ports down to GPUs" to 24.','More GPUs for the money, but red links: everybody waits.'],
['Go back to 16 and click one spine.','All GPUs are still connected, only the speed falls.'],
['Press "64", then "128".','Write down the number of GPUs each time. It grows with the square of the ports.']]],
m5s8:['You find out how many GPUs add their numbers without a boss.',[
['Write down the four numbers of the first column and their sum.','You need it at the end.'],
['Press "Next step" and look at the orange circles.','Every GPU gives one piece to its right neighbour.'],
['Press "Next step" until step 3.','Every GPU has one finished sum (green).'],
['Three more steps.','All GPUs have all sums. Compare the first column with your paper.'],
['Go down to "Boss or ring?" and move "GPUs".','The time of the boss grows with every GPU. The time of the ring almost does not change.'],
['Press "One line is four times slower".','One slow line makes everybody slow.']]],
m5s9:['You are the program between a person, a model and its tools.',[
['Read the question and click the tool that the model needs.','On the right you see the request as JSON and the answer with the same id.'],
['Click "get_exam".','This tool does not exist: an error comes back, not a result.'],
['Press "Next question" and choose the tool for the dosas.','It costs money, so you are asked first. The human decides.'],
['Go down to "A poisoned web page" and read the small grey text.','A page gives orders to your assistant. Do you allow the next call?']]]};
