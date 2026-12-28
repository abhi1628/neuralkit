// src/data/drive/core/theory2.js: fixed questions on operating systems, networks, object-oriented programming, C, Java and Python. The form is explained in theory1.js.
export const THEORY2 = String.raw`
## operating-systems
# os-process-thread 1 lockstep
What do the threads of one process share?
= Global variables and the heap
- The stack | Each thread has a stack of its own for its calls.
- The registers and the program counter | Each thread runs at its own place in the code.
- Nothing | That is true for two processes, unless they ask for shared memory.
e: Threads share code, global data, heap and open files. Each has its own stack, registers and program counter.
s: Shared: the house. Own: the place where you stand.
n: Why is a switch between threads cheaper than between processes? | The memory map stays the same, so the TLB and much of the cache stay useful.
# os-context 1 lockstep
What is saved in a context switch?
= The registers and the program counter
- The whole memory of the process | Memory stays where it is. Only the map changes.
- The files that are open | They are listed in the process control block already.
- The source code | The system knows only the machine code, and that stays in memory.
e: The system stores this in the process control block, and loads the one of the next process.
s: Enough to go on as if nothing had happened.
n: Is a context switch useful work? | No, it is pure overhead. That is why a time slice must not be too short.
# os-deadlock-four 1 lockstep
Which of these is not one of the four conditions for a deadlock?
= Starvation
- Mutual exclusion | It is one: a resource can be used by one process only.
- Hold and wait | It is one: a process holds something and waits for more.
- Circular wait | It is one: the waiting forms a loop.
e: The four are mutual exclusion, hold and wait, no preemption and circular wait. Starvation means that one process waits very long while others go on.
s: All four together, or no deadlock.
n: Which one is easiest to break in a program? | Circular wait: take the locks in the same order everywhere.
# os-race 1 lockstep
Two threads each run count = count + 1 a thousand times without a lock. What can be in count at the end, if it began at 0?
= Anything up to 2000, often less
- Always 2000 | Reading, adding and writing are three steps. Another thread can come between them.
- Always 1000 | The threads don't cancel each other exactly.
- More than 2000 | Updates can be lost, but none is added.
e: Both threads read 5, both write 6, and one update is lost.
s: Read, change, write is not one step.
n: How do you repair it? | With a lock (mutex) around the line, or with an atomic counter.
# os-mutex-sem 2 lockstep
What is the difference between a mutex and a counting semaphore?
= A mutex lets one in, a semaphore up to n
- A mutex is only for processes, a semaphore only for threads | Both exist for both.
- A semaphore can't make a thread wait | wait() blocks when the value is 0.
- A mutex may be unlocked by any thread | Only the thread that locked it should unlock it. A semaphore may be signalled by any.
e: A semaphore counts free places. A mutex has an owner.
s: Mutex: one key with an owner. Semaphore: a number of free places.
n: Where do you use a counting semaphore? | For a limited number of equal things, such as 5 connections or the free places of a buffer.
# os-thrashing 1 lockstep
A computer has too little memory. The CPU is hardly used, and the disk works all the time. What is this called?
= Thrashing
- Deadlock | There, nothing moves, not even the disk.
- Fragmentation | That is about memory wasted in small pieces.
- Spooling | That is a queue for slow devices such as printers.
e: The processes need more pages than there are frames. Each page fault throws out a page that is needed again soon.
s: Busy with swapping, not with working.
n: What helps? | More memory, fewer processes at the same time, or enough frames for the working set of each process.
# os-virtual 1 lockstep
What does virtual memory make possible?
= Processes larger than the memory
- Programs run faster than without it | It costs time. What it gives is space and protection.
- Data survives when the power fails | The swap area isn't meant for that.
- The CPU needs no main memory | The page in use must be in main memory.
e: Only the pages in use are in memory. The others wait on the disk and are fetched by a page fault.
s: Large on paper, small in memory.
n: What else does it give? | Protection: each process sees only its own address space.
# os-page-segment 2 lockstep
Paging and segmentation: which statement is right?
= Only pages all have the same size
- Segments all have the same size | A segment is as large as the thing in it, such as a function or a table.
- Paging leads to external fragmentation | Every free frame fits every page, so it doesn't.
- A programmer sees the pages of a program | Paging is invisible. Segments follow the parts of the program.
e: Paging wastes a part of the last page (internal). Segmentation leaves holes between segments (external).
s: Page: a fixed box. Segment: made to measure.
n: How much does paging waste on average? | About half a page for each process or segment.
# os-round-robin 2 lockstep
Round robin gets a very large time quantum. How does it behave then?
= Like first come, first served
- Like shortest job first | It never looks at the length of a job.
- It answers faster | Large slices make the others wait longer.
- It makes more context switches | It makes fewer.
e: If each job finishes within its slice, they simply run in the order of arrival.
s: Quantum → ∞: FCFS.
n: And if it is very small? | It feels fair, but much of the time goes into context switches.
# os-convoy 2 lockstep
One long job arrives just before ten short ones. Which method makes the short ones wait longest?
= First come, first served
- Round robin | The short jobs get their turn after one slice.
- Shortest remaining time first | The short jobs interrupt the long one.
- Priority with short jobs first | The short ones go first.
e: All ten wait behind the long one. This is called the convoy effect.
s: A lorry on a narrow road.
n: Which method gives the smallest average waiting time? | Shortest job first, if all jobs are there at the start. The problem is to know their length.
# os-aging 1 lockstep
With priority scheduling, a job with low priority may wait for ever. What is the usual remedy?
= Raise its priority slowly
- End the job | The job has done nothing wrong.
- Give all jobs the highest priority | Then priorities mean nothing.
- Buy a faster CPU | New important jobs could still always go first.
e: This is called aging. Sooner or later the old job is important enough.
s: Waiting makes important.
n: What is the difference to a deadlock? | In starvation the others go on working. In a deadlock nobody in the loop does.
# os-zombie 2 lockstep
On Linux, a child process has ended, but its parent hasn't called wait(). What is the child now?
= A zombie
- An orphan | An orphan still runs, and its parent has ended.
- A daemon | That is a service that runs in the background.
- A thread | Ending doesn't turn a process into a thread.
e: The child uses no CPU or memory any more. Only its entry with the exit code stays until the parent reads it.
s: Zombie: dead, not yet signed off. Orphan: alive, parent gone.
n: Who adopts an orphan? | The process with number 1, init or systemd, which later calls wait() for it.
# os-kernel-user 1 lockstep
A program wants to read a file. Why does it need a system call?
= Only the kernel may talk to the disk
- System calls are faster than normal calls | They are slower, because the CPU changes its mode.
- The program is written in C | It is the same for every language.
- The file is larger than the memory | It is needed for each file, however small.
e: The CPU runs programs in user mode. A system call changes to kernel mode, where the kernel checks the rights and does the work.
s: Ask the kernel, don't touch the hardware.
n: Name four system calls. | open, read, write and fork, for example.
# os-belady 2 lockstep
Which page replacement method can have more page faults when it gets more frames?
= FIFO
- LRU | With more frames, LRU always keeps at least the pages it kept before.
- Optimal | It is the best for each number of frames, so more can't hurt.
- None of them | It really happens, and it is called Belady's anomaly.
e: With 1 2 3 4 1 2 5 1 2 3 4 5, FIFO has 9 faults with 3 frames and 10 with 4.
s: FIFO throws out by age, not by use.
n: Why can't LRU have it? | It is a stack algorithm: the pages kept with n frames are always among those kept with n + 1.
# os-tlb 2 lockstep
What does the TLB store?
= Recent translations from page to frame
- Recently used data | That is the data cache.
- The pages that are on the disk | The page table knows that, with the valid bit.
- The next instructions | That is the instruction cache.
e: Without it, each access would need another access to the page table first.
s: A small, fast memory for addresses.
n: What often happens to it in a switch between processes? | It is emptied, unless its entries carry a number for the process.
# os-producer 2 lockstep
Producer and consumer share a buffer with n places. Which semaphores are used?
= empty = n, full = 0, mutex = 1
- empty = 0, full = n, mutex = 1 | At the start all places are empty, so it is the other way round.
- empty = n, full = 0, mutex = 0 | With mutex 0 nobody can enter, and all wait for ever.
- Only mutex = 1 | It protects the buffer, but nobody would wait for a free place or an item.
e: The producer waits for empty, the consumer for full. mutex protects the buffer itself.
s: One counter for each reason to wait, and one lock.
n: What happens if the producer takes mutex before empty? | A deadlock when the buffer is full: it holds the lock that the consumer needs.
# os-inode 2 lockstep
Where does Linux store the name of a file?
= In the directory
- In the inode | The inode has size, owner, rights and the blocks, but no name.
- In the first block of the file | That block holds only the content.
- In the process that opened it | The name must exist when no process runs.
e: A directory is a table of names and inode numbers. So one file can have several names, called hard links.
s: Name → directory, everything else → inode.
n: When is the content really deleted? | When the last name is removed and no process has the file open.

## computer-networks
# cn-tcp-udp 1 patchcord
A video call loses a few packets. Why does it use UDP and not TCP?
= A packet that comes late is useless
- UDP repairs lost packets faster | UDP repairs nothing at all.
- TCP can't carry video | It can. Video on demand uses it, with a buffer.
- UDP encrypts the video | Neither of them encrypts.
e: TCP sends lost data again and holds back what follows. In a call that means a pause. A short gap is better.
s: Live: UDP. Complete: TCP.
n: Which one does DNS use? | Mostly UDP, because one question and one answer are enough. For long answers it uses TCP.
# cn-handshake 1 patchcord
Which three messages open a TCP connection?
= SYN, SYN-ACK, ACK
- SYN, ACK, FIN | FIN closes a connection.
- ACK, SYN, ACK | The client begins with SYN. There is nothing to confirm before.
- HELLO, OK, START | TCP has no such messages. TLS has a Client Hello, but later.
e: Both sides tell each other their first sequence number, and each confirms that of the other.
s: Ask, agree and ask back, agree.
n: Why are two messages not enough? | The server wouldn't know that its number arrived, and old, late SYNs could open connections that nobody wants.
# cn-switch-router 1 patchcord
A switch looks at one address, and a router at another. Which ones?
= Switch: MAC address, router: IP address
- Switch: IP address, router: MAC address | It is the other way round.
- Both: IP address | A simple switch doesn't look into the IP packet.
- Both: port number | Ports belong to TCP and UDP, in layer 4.
e: A switch works in layer 2 within one network. A router works in layer 3 and joins networks.
s: Within the network: MAC. Between networks: IP.
n: What does a switch do if it doesn't know the MAC address? | It sends the frame out of all other ports.
# cn-arp 1 patchcord
A PC knows the IP address of its printer in the same network. What does it do with ARP?
= It asks for its MAC address
- It asks for the name of the printer | Names are the job of DNS.
- It asks for an IP address of its own | That is DHCP.
- It checks whether the printer has paper | ARP only finds addresses.
e: ARP asks all devices in the network "Who has this IP?". The owner answers with its MAC address.
s: ARP: IP known, MAC wanted.
n: Which MAC address does the PC need for a server on the internet? | That of its default gateway, because the frame goes there first.
# cn-url 2 patchcord
You type https://example.com for the first time. What happens first?
= DNS finds the IP address
- The TCP connection is opened | For that the IP address must be known.
- The certificate is checked | That comes later, in the TLS handshake.
- The page is drawn | It must be fetched first.
e: The order is DNS, TCP handshake, TLS handshake, HTTP request, answer, drawing.
s: Name, connection, protection, request.
n: What happens if you open the page again a minute later? | The address, and often the files too, are in a cache, so some steps are left out.
# cn-private 1 patchcord
Which address is private and can't be used on the internet?
= 172.20.5.9
- 172.40.5.9 | Private is only 172.16.0.0 to 172.31.255.255.
- 11.0.0.1 | Private is the network 10.0.0.0/8, not 11.
- 192.169.1.1 | Private is 192.168.x.x. This one is 192.169.
e: The private ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16.
s: 10, 172.16 to 31, 192.168.
n: How does a PC with such an address reach the internet? | Through NAT: the router puts its own public address in and remembers who asked.
# cn-http-codes 1
A web page answers with status 403. What does it mean?
= The server doesn't allow it
- The page doesn't exist | That is 404.
- The server has an error in its program | That is 500.
- The page has moved | That is 301 or 302.
e: 2xx worked, 3xx go elsewhere, 4xx the request is at fault, 5xx the server is at fault.
s: 401: who are you? 403: I know you, and no.
n: What is 401 then? | The server doesn't know who you are. Log in first.
# cn-get-post 1
Why should a login form use POST and not GET?
= GET puts the password into the address
- POST encrypts the data | It doesn't. HTTPS does.
- GET can't send text | It can, as part of the address.
- POST is faster | The speed is about the same.
e: Addresses are kept in the history of the browser and in the logs of servers. The body of a POST is not.
s: GET reads, POST sends.
n: So is POST safe without HTTPS? | No. Everybody on the way could read it.
# cn-osi 1 patchcord
In which layer of the OSI model does TCP work?
= Layer 4, transport
- Layer 3, network | That is IP.
- Layer 2, data link | That is Ethernet with its MAC addresses.
- Layer 7, application | That is HTTP or DNS.
e: From below: physical, data link, network, transport, session, presentation, application.
s: IP finds the computer, TCP finds the program.
n: What does TCP add to IP? | Port numbers, order, repeated sending of lost data, and flow control.
# cn-ports 1 patchcord
A server runs a website and an SSH service on one IP address. How does an arriving packet find the right program?
= By the port number
- By the MAC address | It is the same for both.
- By the source IP address | It tells who is asking, not what is wanted.
- By the length of the packet | Any program can send any length.
e: HTTPS waits at port 443 and SSH at port 22.
s: IP = house, port = door.
n: How can two browsers on one PC use the same website at once? | Each connection has a different source port.
# cn-dhcp 1 patchcord
A laptop joins a Wi-Fi network and gets an IP address by itself. Which service gives it?
= DHCP
- DNS | It turns names into addresses.
- ARP | It turns IP addresses into MAC addresses.
- NAT | It changes addresses at the border of the network.
e: DHCP gives address, mask, gateway and DNS server, for a limited time. The messages are Discover, Offer, Request, Acknowledge.
s: DORA.
n: What does an address like 169.254.3.7 tell you? | No DHCP server answered, so the laptop chose one itself.
# cn-ttl 2 patchcord
Why does an IP packet have a TTL field?
= So that it doesn't circle for ever
- So that the receiver knows when it was sent | It is no clock. Each router takes away 1.
- So that TCP knows when to send again | TCP has its own timer.
- So that old web pages are deleted | That is a cache setting. DNS has a TTL of that kind.
e: Each router lowers it by 1. At 0 the packet is dropped, and the sender gets a message.
s: A counter of routers, not of seconds.
n: Which tool uses this on purpose? | traceroute: it sends packets with TTL 1, 2, 3, … and collects the messages.
# cn-flow-congestion 2 patchcord
What is the difference between flow control and congestion control in TCP?
= Only flow control protects the receiver
- They are two names for the same thing in TCP and in UDP | They use two different windows.
- Flow control belongs to UDP | UDP has neither.
- Congestion control protects the sender's disk | It reacts to lost or late packets on the way.
e: The receiver tells how much it can take. The congestion window is a guess of the sender. The smaller of the two counts.
s: Slow reader or full road.
n: How does the sender notice a full road? | By lost packets: a timeout, or three equal acknowledgements.
# cn-mask 1 patchcord
PC A is 192.168.1.10/24 and PC B is 192.168.2.10/24. Both hang on the same switch. Can they talk directly?
= No, they need a router
- Yes, because they are on the same switch | The PC compares network parts first, and then sends to its gateway.
- Yes, because both begin with 192.168 | With /24 the first three numbers must be equal.
- No, because private addresses can't talk | They can, within the same network.
e: With /24 the networks are 192.168.1 and 192.168.2. A sends packets for B to its gateway.
s: Same network part: direct. Otherwise: gateway.
n: Which mask would put both into one network? | /22, for example: it covers 192.168.0.0 to 192.168.3.255.
# cn-https 2 patchcord
What does the certificate of a website prove?
= That the public key belongs to this name
- That the owner of the site is honest | A cheat can get a certificate for his own name too.
- That the page has no errors | It says nothing about the content.
- That nobody can see which site you visit | Your provider can still see the name or the address.
e: A certificate authority has signed the name together with the key. So nobody in between can pretend to be this site.
s: Right name, not right intention.
n: Why does TLS use two kinds of encryption? | The slow one with two keys agrees on a secret, and the fast one with that secret carries the data.
# cn-hub 1 patchcord
What is the main difference between a hub and a switch?
= A hub sends each frame to everybody
- A hub has more ports | The number has nothing to do with it.
- A switch works without electricity | Both need it.
- A hub knows IP addresses | A hub knows no addresses at all.
e: With a hub all devices share one line and collide. A switch learns which MAC address is behind which port.
s: Hub: shouts. Switch: tells one.
n: Why can an attacker see less on a switch? | Frames for others don't reach his port, unless he tricks the switch or uses ARP spoofing.
# cn-dns-record 2
A company moves its website to a new server and changes the A record. Some visitors still reach the old server for an hour. Why?
= Their DNS servers keep old answers
- Their browsers store the whole site | A cached page would not reach the old server.
- The new server isn't switched on | Then the others couldn't reach it either.
- TCP connections last for an hour | A new visit opens a new connection.
e: Each DNS answer carries a time for which it may be kept.
s: DNS changes need patience.
n: What do you do before a planned move? | Lower the TTL a day before, for example to 5 minutes.
# cn-loop-back 1
What is 127.0.0.1?
= Your own computer
- The router of your network | That is often 192.168.0.1 or 192.168.1.1.
- The DNS server of the provider | It has a normal address.
- An address for all computers in the network | That is the broadcast address.
e: Packets to it never leave the computer. It is called localhost.
s: Home.
n: A server listens only on 127.0.0.1. Who can reach it? | Only programs on the same computer. For others it must listen on 0.0.0.0 or on the network address.

## oop
# oo-override-overload 1
What is the difference between overloading and overriding?
= Overriding: a subclass replaces a method
- They are the same | One is decided when compiling, the other when running.
- Overriding: same name, other parameters | That is overloading.
- Overloading needs two classes | It happens in one class already.
e: The compiler chooses among overloaded methods by the arguments. Which overriding method runs depends on the real object.
s: Load: many versions side by side. Ride: the child takes over.
n: Can you overload by the return type alone? | No, neither in Java nor in C++. The call would not tell which one is meant.
# oo-encapsulation 1
Why are the fields of a class usually private?
= So that only the class can change them
- So that the program runs faster | Private changes nothing about the speed.
- So that nobody can read the source code | Private is a rule for the compiler, not secrecy.
- Because public fields are not allowed | They are allowed, but seldom wise.
e: balance can't become negative if only withdraw() can change it. And the inside can be changed later without breaking other code.
s: One door, one guard.
n: Is a getter and a setter for each field good encapsulation? | Not really. If everybody can set everything, the field is as good as public.
# oo-abstract-interface 2
In Java, what can an abstract class have that an interface can't?
= Instance fields and constructors
- Methods with a body | Interfaces can have them too, as default methods, since Java 8.
- Abstract methods | An interface has them as well.
- Constants | An interface can have static final fields.
e: A class can extend only one class but implement many interfaces.
s: Abstract class: common state. Interface: common ability.
n: Two interfaces have the same default method. What happens? | The class must override it, or it doesn't compile.
# oo-polymorphism 1
Animal a = new Dog(); a.sound(); Both classes have sound(). Which one runs in Java?
= The one of Dog
- The one of Animal, because a has this type | The type of the variable decides what you may call. The object decides what runs.
- Both, first Animal, then Dog | Only if Dog calls super.sound().
- None, it doesn't compile | A Dog is an Animal, so it is allowed.
e: Java looks at run time which class the object has. This is called dynamic binding.
s: The object decides.
n: Can you call a.fetch() if only Dog has it? | Not without a cast, because the compiler sees only an Animal.
# oo-composition 2
A Car has an Engine. Why not let Car inherit from Engine?
= A car is not a kind of engine
- Inheritance is slower | That is not the reason.
- A class can't inherit from a class with fields | It can.
- Engine would then be deleted | Inheritance deletes nothing.
e: Inheritance says "is a", composition says "has a". With composition you can also change the engine later.
s: Say it aloud: is a, or has a?
n: What does "prefer composition over inheritance" protect you from? | From subclasses that break when the superclass changes.
# oo-constructor 1
What is true about a constructor in Java and C++?
= It has no return type
- It must be called by hand after new | new calls it.
- A class can have only one | It can have several with different parameters.
- It returns void | It has no return type at all, not even void.
e: In Java, if you write void before it, it becomes an ordinary method, and new doesn't call it.
s: Class name, no type.
n: When does the compiler write one for you? | Only if you write none yourself.
# oo-static 1
A class has static int count. 100 objects are made. How many copies of count exist?
= One
- 100 | That is true for a field without static.
- 101 | There is no extra copy for the class besides the shared one.
- None until count is used | It belongs to the class and exists when the class is loaded.
e: A static field belongs to the class, not to an object.
s: Static = shared.
n: Why can a static method not use this? | It is called without an object, so there is no this.
# oo-virtual-dtor 2
C++: Base *p = new Derived; delete p; Why should ~Base() be virtual?
= Otherwise ~Derived() isn't called
- Otherwise the program doesn't compile | It compiles, sometimes with a warning.
- Otherwise ~Base() is called twice | It is called once, and ~Derived() is missing.
- Virtual destructors are faster | They are a little slower.
e: Without virtual, the behaviour is undefined. Usually only ~Base() runs, and what Derived owns is not freed.
s: Deleting through a base pointer: virtual destructor.
n: Does every class need one? | No, only classes that are used as a base in this way.
# oo-solid-single 2
A class Invoice computes the total, prints it and saves it in a database. Which principle does it break most clearly?
= Single responsibility
- Liskov substitution | That is about subclasses in place of the base class.
- Interface segregation | That is about interfaces that are too large.
- None | It has three reasons to change: tax rules, layout and storage.
e: Split it into Invoice, InvoicePrinter and InvoiceStore. Then each has one reason to change.
s: One class, one reason to change.
n: What do you gain when testing? | You can test the total without a printer or a database.
# oo-exception 1
In Java, when does the finally block run?
= Whether there is an exception or not
- Only after an exception | That is catch.
- Only if there is no exception | It is there to clean up in both cases.
- Never after a return in try | It runs before the method really returns.
e: It is used to close files and connections. try-with-resources does this for you.
s: Finally = in any case.
n: Is there a case in which it doesn't run? | Yes, for example after System.exit(), or when the power fails.
# oo-equals 2
Java: String a = new String("hi"); String b = new String("hi"); What do a == b and a.equals(b) give?
= false and true
- true and true | == compares whether it is the same object. new makes two.
- false and false | equals compares the letters, and they are equal.
- true and false | It is the other way round.
e: == compares references, equals compares content.
s: Strings: always equals.
n: And with String a = "hi"; String b = "hi";? | == gives true, because both point to the same string in the pool. Still use equals.
# oo-immutable 2
Why is String in Java immutable?
= So that it can be shared safely
- Because changing text is not possible in memory | StringBuilder changes text.
- To save the garbage collector work | Each change makes a new object, which gives it more work.
- Because char is a primitive type | An array of primitives can be changed.
e: If a string could change, all variables that share it would change with it. It also lets its hash code be stored.
s: Shared by many, changed by none.
n: What do you use to build a long text in a loop? | StringBuilder. With + each round copies the whole text.
# oo-gc 2
When may Java's garbage collector remove an object?
= When nothing can reach it any more
- At the end of the method that made it | It can live on if it was returned or stored.
- When you call System.gc() | That is only a request.
- When its variable is set to null once | Another variable may still point to it.
e: The collector starts from the stacks and static fields and marks everything that can be reached. The rest is garbage.
s: Not reachable = garbage.
n: Can Java have memory leaks then? | Yes: objects that nobody needs but a list or map still holds.
`;
