// Made by build.mjs from content/means.txt
export const MEANS = {
 "my-ls": [
  [
   "*",
   "One line for each entry of the directory, in the order in which the directory keeps them. The real ls sorts them first."
  ]
 ],
 "my-cp": [
  [
   "*",
   "What stands on the screen isn't the result here. The result is the file copy.txt."
  ]
 ],
 "my-grep": [
  [
   "/^(\\d+): (.*)$/",
   "Line {$1} of log.txt contains the word. The number in front is counted by your program, it doesn't stand in the file."
  ]
 ],
 "my-wc": [
  [
   "#1",
   "{1.1} lines, {1.2} words and {1.3} characters."
  ]
 ],
 "my-stat": [
  [
   "/^size (\\d+)/",
   "The file has {$1} bytes."
  ],
  [
   "/^inode (\\d+)/",
   "The number of the file for the system. The name stands only in the directory, not in the inode."
  ],
  [
   "/^rights (\\d+)/",
   "One digit each for the owner, the group and all others: 4 is read, 2 is write, 1 is execute. 644: the owner may read and write, all others only read."
  ]
 ],
 "lseek-hole": [
  [
   "/^[A-J]{3}$/",
   "Three bytes from the place where the file pointer stood. Byte 0 is A, so byte 4 is E."
  ],
  [
   "/^size (\\d+)/",
   "lseek() to the end gives the position there, and that is the size."
  ]
 ],
 "fork-first": [
  [
   "/^child$/",
   "This line was printed by the new process, where fork() had returned 0."
  ],
  [
   "/^parent$/",
   "This one by the old process, where fork() had returned the number of the child. Which of the two lines comes first is up to the scheduler."
  ]
 ],
 "fork-count": [
  [
   "*",
   "{#} lines, so {#} processes printed. Each fork() doubles the number of processes that reach it."
  ]
 ],
 "fork-buffer": [
  [
   "*",
   "printf() only put \"start\" into a buffer. If the buffer isn't empty at fork(), the child gets a copy of it, and both print it at their end."
  ]
 ],
 "wait-order": [
  [
   "/^parent/",
   "If this line is last only because of a sleep(), it is luck. With wait() it is certain."
  ]
 ],
 "exit-code": [
  [
   "/said (-?\\d+)/",
   "The parent took {$1} out of the status that wait() had filled in. If it isn't 7, the status wasn't unpacked with WEXITSTATUS."
  ]
 ],
 "zombie": [
  [
   "/PID/",
   "One line for each process: number, terminal, state, command."
  ],
  [
   "/defunct|<def/",
   "The child has ended, but its parent never asked for the result. So the entry stays: a zombie."
  ],
  [
   "/\\bR\\b/",
   "R is a process that runs now, S is one that sleeps. No Z in the list means: no zombie."
  ]
 ],
 "exec-date": [
  [
   "/^done$/",
   "Printed by the parent after the child had ended. The lines before it come from ls, which took the place of the child's program."
  ]
 ],
 "my-shell": [
  [
   "#1",
   "The answer to the first command. A child ran it, so the shell itself is still there for the next line."
  ]
 ],
 "signal-count": [
  [
   "/^got it$/",
   "Printed by the handler, in the middle of whatever the parent was doing."
  ],
  [
   "/^alive$/",
   "The parent went on after the handler. Without a handler, SIGUSR1 would have ended it."
  ]
 ],
 "pipe-one": [
  [
   "/child got: (.*)/",
   "\"{$1}\" was written by the parent and travelled through the pipe."
  ]
 ],
 "pipe-shell": [
  [
   "/^\\d+$/",
   "The number of lines that ls wrote into the pipe, counted by wc. So the directory has {1} entries that can be seen."
  ]
 ],
 "pipe-two": [
  [
   "/square: (-?\\d+)/",
   "The number went to the child through one pipe, and {$1} came back through the other one."
  ]
 ],
 "shared-memory": [
  [
   "/(-?\\d+)$/",
   "What the parent finds after the child has written 42. If it is 0, the child wrote into its own copy. If it is 42, both saw the same memory."
  ]
 ],
 "msg-queue": [
  [
   "/server got: (.*)/",
   "The text of the client, taken out of the queue by the server."
  ]
 ],
 "rpc": [
  [
   "/= (\\S+)$/",
   "The client only sent the two numbers. {$1} was calculated in the other process."
  ]
 ],
 "fifo": [
  [
   "/reader got: (.*)/",
   "The text went from one program to the other through a file name. The FIFO itself keeps nothing on the disk."
  ]
 ],
 "thread-sum": [
  [
   "/sum (-?\\d+)/",
   "The right sum is 36. If it is smaller, main printed before the threads were ready."
  ]
 ],
 "thread-arg": [
  [
   "*",
   "Each thread should print its own number, in any order. If a number comes twice, two threads read the same variable i."
  ]
 ],
 "race": [
  [
   "/^(\\d+)$/",
   "Two threads add 1 three times, so 6 is right. {$1} came out in this one order. A smaller number means: both read the same old value, and one addition was lost."
  ]
 ],
 "sem-order": [
  [
   "*",
   "B may eat only after A has cooked. The semaphore makes this certain, whichever thread starts first."
  ]
 ],
 "producer": [
  [
   "*",
   "The numbers that the consumer took. They must be 1 2 3 4: none missing, none twice."
  ]
 ],
 "producer-cond": [
  [
   "/got 5/",
   "The value went from the producer to the consumer. The question is whether it arrives in every order, because a signal that nobody waits for is lost."
  ]
 ],
 "readers": [
  [
   "*",
   "\"same\" means: data and copy fitted together when a reader looked at them. \"broken\" would mean that a writer had changed only one of them so far."
  ]
 ],
 "philosophers": [
  [
   "/^(\\d) eats/",
   "Philosopher {$1} had both forks. All three must appear. If a line is missing, somebody waits for ever."
  ]
 ],
 "peterson": [
  [
   "/^done$/",
   "Both threads came to their end. It doesn't prove that they were never inside together: only \"Break it\" does."
  ]
 ],
 "spinlock": [
  [
   "/^(\\d+)$/",
   "Two threads add 1 each, so 2 is right. A smaller number means that both were inside at once."
  ]
 ],
 "barrier": [
  [
   "*",
   "All three lines of phase 1 must stand before the first line of phase 2."
  ]
 ],
 "sem-process": [
  [
   "/^(\\d+)$/",
   "The number in the shared memory when both processes have ended. 20 is right. Less means that one addition was lost."
  ]
 ],
 "fcfs": [
  [
   "/^P +at/",
   "P is the process, at its arrival, bt the time it needs (burst). ct is the moment when it is ready, tat = ct − at the whole time in the system, and wt = tat − bt the time it only waited."
  ],
  [
   "/^average wait (-?[\\d.]+)/",
   "The mean of the last column. The long process came first, so all others wait for it."
  ]
 ],
 "sjf": [
  [
   "/^P +at/",
   "P is the process, at its arrival, bt the time it needs (burst), ct the moment when it is ready, and wt = ct − at − bt the time it waited."
  ],
  [
   "/^average wait (-?[\\d.]+)/",
   "The mean of the last column. If all processes are there at the start, no other fixed order gives a smaller one."
  ]
 ],
 "priority": [
  [
   "/^P +at/",
   "P is the process, at its arrival, bt the time it needs (burst), ct the moment when it is ready, and wt = ct − at − bt the time it waited."
  ],
  [
   "/^average wait (-?[\\d.]+)/",
   "The mean of the last column. Important processes wait less, the others pay for it."
  ]
 ],
 "srtf": [
  [
   "/^P(\\d) ends at (\\d+), waited (\\d+)/",
   "Process {$1} was ready at time {$2}. For {$3} units of that time it was there and ready, but another one had the CPU."
  ],
  [
   "/^average wait (-?[\\d.]+)/",
   "The mean of all waiting times. No other method can make it smaller."
  ]
 ],
 "round-robin": [
  [
   "/^(\\d+): P(\\d)/",
   "At time {$1} the CPU goes to P{$2}. Each line is one turn, so in round robin the same process appears several times."
  ],
  [
   "/^average wait (-?[\\d.]+)/",
   "With turns of 4 units, 24, 3 and 3 give 5.67. A larger number, such as 17.00, means that the first process ran to its end and nobody took turns."
  ]
 ],
 "compare": [
  [
   "/^FCFS ([\\d.]+)/",
   "The average wait when the long process of 24 goes first."
  ],
  [
   "/^SJF ([\\d.]+)/",
   "The same three processes, the short ones first. Only the order is different."
  ]
 ],
 "bankers": [
  [
   "/^P\\d/",
   "A safe order: each of these processes can get all it needs from what is free and from what the ones before it gave back."
  ],
  [
   "/^safe/",
   "At least one order lets everybody finish. So no deadlock has to happen."
  ],
  [
   "/not safe|unsafe/",
   "No order lets everybody finish. A deadlock can happen, though it need not."
  ]
 ],
 "lock-order": [
  [
   "/^(\\d+) (\\d+)$/",
   "The two accounts after both transfers. 100 100 is right: the same amount went there and back."
  ]
 ],
 "detect": [
  [
   "/^deadlock/",
   "Somebody waits, over some others, for himself: a circle. None of them can go on."
  ],
  [
   "/^no deadlock/",
   "Every chain of waiting ends at a process that can still run."
  ]
 ],
 "fit": [
  [
   "/^(\\d+): hole (\\d+)/",
   "The process of {$1} went into hole {$2}, counted from 1. What is left of the hole stays usable."
  ],
  [
   "/must wait/",
   "The free memory would be enough in all, but no single hole is large enough. This is external fragmentation."
  ]
 ],
 "paging": [
  [
   "/^(\\d+): page (\\d+), offset (\\d+), physical (\\d+)/",
   "Address {$1} is byte {$3} of page {$2}. The page table names the frame, and frame × 1024 + {$3} = {$4}."
  ],
  [
   "/page fault/",
   "This page has no frame at the moment. The system would have to bring it from the disk first."
  ]
 ],
 "segments": [
  [
   "/^(\\d+)$/",
   "The physical address: the base of the segment plus the offset."
  ],
  [
   "/^trap/",
   "The offset is behind the end of the segment. The process is stopped."
  ]
 ],
 "fifo-page": [
  [
   "#1",
   "First the page that was asked for, then what the frames hold afterwards. \"fault\" means that the page wasn't there and had to be brought."
  ],
  [
   "/^faults (\\d+)/",
   "{$1} times a page had to come from the disk. The smaller this number, the better."
  ]
 ],
 "lru-page": [
  [
   "#1",
   "First the page that was asked for, then what the frames hold afterwards. \"fault\" means that the page wasn't there and had to be brought."
  ],
  [
   "/^faults (\\d+)/",
   "{$1} times a page had to come from the disk. The smaller this number, the better."
  ]
 ],
 "opt-page": [
  [
   "/^faults (\\d+)/",
   "{$1} times a page had to come from the disk. No method can do with fewer than the optimal one, so it is the measure for FIFO and LRU."
  ]
 ],
 "malloc-bugs": [
  [
   "/^[\\d -]+$/",
   "What the five places of the array hold. The right output alone proves nothing here: the lab also counts blocks that were never given back."
  ]
 ],
 "cow": [
  [
   "*",
   "The address behind \"at\" is the same in both lines, though the values can differ. It is a logical address, and each process has its own page table."
  ]
 ],
 "disk-fcfs": [
  [
   "#1",
   "The requests in the order in which the head visits them."
  ],
  [
   "/^total (\\d+)/",
   "The head moved over {$1} cylinders in all. Less is better."
  ]
 ],
 "disk-sstf": [
  [
   "#1",
   "The requests in the order in which the head visits them."
  ],
  [
   "/^total (\\d+)/",
   "The head moved over {$1} cylinders in all. First come, first served needs 640 for the same requests."
  ]
 ],
 "disk-scan": [
  [
   "#1",
   "The order of the visits. 0 is no request: the head goes to the edge before it turns."
  ],
  [
   "/^total (\\d+)/",
   "The head moved over {$1} cylinders in all: from 53 down to 0, and then up to 183."
  ]
 ],
 "alloc-linked": [
  [
   "#1",
   "The blocks of the file in their order. They lie all over the disk, only the chain in the FAT connects them."
  ],
  [
   "/^(\\d+) blocks/",
   "To reach the last one, the system must walk through the whole chain."
  ]
 ],
 "alloc-indexed": [
  [
   "/^byte (\\d+): block (\\d+)/",
   "Byte {$1} of the file lies in block {$2} of the disk. Up to byte 299 the inode knows the block itself. From 300 on it has to look into the indirect block."
  ]
 ],
 "bitmap": [
  [
   "/^start (\\d+)/",
   "From block {$1} on, enough blocks in a row are free."
  ],
  [
   "/no space/",
   "There may be free blocks, but not enough of them side by side."
  ]
 ],
 "driver": [
  [
   "/user read: (.*)/",
   "This text comes out of the kernel. The program only opened /dev/greet and read it like a file."
  ]
 ],
 "driver-write": [
  [
   "/note: (.*)/",
   "\"{$1}\" was kept by the driver between write() and read()."
  ]
 ],
 "lottery": [
  [
   "/^P(\\d) ran (\\d+) times/",
   "Out of 1000 drawings P{$1} won {$2}. With 10 of 100 tickets about 100 are expected, but it is chance, so the number isn't exact."
  ]
 ]
};
export const OUT = {
 "my-ls": [
  "docs\nbackup\nnotes.txt\nmarks.txt\nnames.txt\nnumbers.txt\nlog.txt",
  false
 ],
 "my-grep": [
  "2: 10:05 error disk full\n4: 10:11 error printer offline",
  false
 ],
 "my-wc": [
  "5 41 223",
  false
 ],
 "my-stat": [
  "size 71\ninode 12\nrights 644",
  false
 ],
 "lseek-hole": [
  "EFG\nsize 10",
  false
 ],
 "fork-first": [
  "parent\nchild",
  true
 ],
 "fork-count": [
  "hello\nhello\nhello\nhello",
  false
 ],
 "fork-buffer": [
  "start end\nend",
  false
 ],
 "wait-order": [
  "child: working\nparent: all done",
  false
 ],
 "exit-code": [
  "child said 7",
  false
 ],
 "zombie": [
  "PID TTY      STAT CMD\n 1000 tty1     S    sh\n 1001 tty1     R    ./main",
  false
 ],
 "exec-date": [
  "plan.txt\ntodo.txt\ndone",
  false
 ],
 "my-shell": [
  "hello\nplan.txt\ntodo.txt",
  false
 ],
 "signal-count": [
  "got it\nalive",
  false
 ],
 "pipe-one": [
  "child got: hello",
  false
 ],
 "pipe-shell": [
  "2",
  false
 ],
 "pipe-two": [
  "square: 144",
  false
 ],
 "shared-memory": [
  "42",
  false
 ],
 "msg-queue": [
  "server got: good morning",
  false
 ],
 "rpc": [
  "5 + 7 = 12\n20 + 1 = 21",
  false
 ],
 "fifo": [
  "reader got: see you",
  false
 ],
 "thread-sum": [
  "sum 36",
  false
 ],
 "thread-arg": [
  "thread 0\nthread 1\nthread 2",
  true
 ],
 "race": [
  "6",
  false
 ],
 "sem-order": [
  "A: cooks\nB: eats",
  false
 ],
 "producer": [
  "1\n2\n3\n4",
  false
 ],
 "producer-cond": [
  "got 5",
  false
 ],
 "readers": [
  "same\nsame",
  false
 ],
 "philosophers": [
  "0 eats\n1 eats\n2 eats",
  true
 ],
 "peterson": [
  "done",
  false
 ],
 "spinlock": [
  "2",
  false
 ],
 "barrier": [
  "phase 1\nphase 1\nphase 1\nphase 2\nphase 2\nphase 2",
  false
 ],
 "sem-process": [
  "20",
  false
 ],
 "fcfs": [
  "P  at  bt  ct  tat  wt\n1   0  24  24   24   0\n2   1   3  27   26  23\n3   2   3  30   28  25\naverage wait 16.00",
  false
 ],
 "sjf": [
  "P  at  bt  ct  wt\n1   0   7   7   0\n2   2   4  12   6\n3   4   1   8   3\n4   5   4  16   7\naverage wait 4.00",
  false
 ],
 "priority": [
  "P  at  bt  ct  wt\n1   0  10  16   6\n2   0   1   1   0\n3   0   2  18  16\n4   0   1  19  18\n5   0   5   6   1\naverage wait 8.20",
  false
 ],
 "srtf": [
  "P1 ends at 17, waited 9\nP2 ends at 5, waited 0\nP3 ends at 26, waited 15\nP4 ends at 10, waited 2\naverage wait 6.50",
  false
 ],
 "round-robin": [
  "0: P1\n4: P2\n7: P3\n10: P1\n14: P1\n18: P1\n22: P1\n26: P1\naverage wait 5.67",
  false
 ],
 "compare": [
  "FCFS 17.00\nSJF 3.00",
  false
 ],
 "bankers": [
  "P1 P3 P4 P0 P2 \nsafe",
  false
 ],
 "lock-order": [
  "100 100",
  false
 ],
 "detect": [
  "deadlock",
  false
 ],
 "fit": [
  "212: hole 4\n417: hole 2\n112: hole 3\n426: hole 5",
  false
 ],
 "paging": [
  "1030: page 1, offset 6, physical 2054\n0: page 0, offset 0, physical 5120\n2100: page 2, offset 52, page fault\n4000: page 3, offset 928, physical 8096",
  false
 ],
 "segments": [
  "4353\ntrap\n2399",
  false
 ],
 "fifo-page": [
  "1:  1  -  -  fault\n2:  1  2  -  fault\n3:  1  2  3  fault\n4:  4  2  3  fault\n1:  4  1  3  fault\n2:  4  1  2  fault\n5:  5  1  2  fault\n1:  5  1  2\n2:  5  1  2\n3:  5  3  2  fault\n4:  5  3  4  fault\n5:  5  3  4\nfaults 9",
  false
 ],
 "lru-page": [
  "7:  7  -  -  fault\n0:  7  0  -  fault\n1:  7  0  1  fault\n2:  2  0  1  fault\n0:  2  0  1\n3:  2  0  3  fault\n0:  2  0  3\n4:  4  0  3  fault\n2:  4  0  2  fault\n3:  4  3  2  fault\n0:  0  3  2  fault\n3:  0  3  2\n2:  0  3  2\n1:  1  3  2  fault\n2:  1  3  2\n0:  1  0  2  fault\n1:  1  0  2\n7:  1  0  7  fault\n0:  1  0  7\n1:  1  0  7\nfaults 12",
  false
 ],
 "opt-page": [
  "faults 9",
  false
 ],
 "malloc-bugs": [
  "0 1 2 3 4",
  false
 ],
 "cow": [
  "child:  99 at 0x600000\nparent: 5 at 0x600000",
  false
 ],
 "disk-fcfs": [
  "98 183 37 122 14 124 65 67 \ntotal 640",
  false
 ],
 "disk-sstf": [
  "65 67 37 14 98 122 124 183 \ntotal 236",
  false
 ],
 "disk-scan": [
  "37 14 0 65 67 98 122 124 183 \ntotal 236",
  false
 ],
 "alloc-linked": [
  "4 9 1 7 2 \n5 blocks",
  false
 ],
 "alloc-indexed": [
  "byte 0: block 21\nbyte 250: block 17\nbyte 300: block 60\nbyte 560: block 80",
  false
 ],
 "bitmap": [
  "start 5",
  false
 ],
 "driver": [
  "greet: loaded\nuser read: hello from the kernel\ngreet: removed",
  false
 ],
 "driver-write": [
  "note: buy milk",
  false
 ],
 "lottery": [
  "P1 ran 88 times\nP2 ran 221 times\nP3 ran 691 times",
  false
 ]
};
