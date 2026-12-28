// Made by build.mjs from content/means.txt
export const MEANS = {
 "array-insert": [
  [
   "#1",
   "The array after both changes. 99 went in at index 2, and everything behind it moved one place to the right. Then the first element was deleted, and all others moved one place to the left. So 99 is at index 1 now."
  ]
 ],
 "linear-search": [
  [
   "/(\\S+) found at index (\\S+)/",
   "{$1} stands at index {$2}. Counting starts at 0, so {$2} elements were looked at before it."
  ],
  [
   "/(\\S+) not found/",
   "All elements were looked at, and none is {$1}. This is the worst case."
  ]
 ],
 "binary-search": [
  [
   "/index (\\d+)/",
   "The searched number stands at index {$1}, counted from 0. Every comparison threw away half of what was left."
  ],
  [
   "/index -1/",
   "-1 is no place. It means: the number isn't in the array."
  ]
 ],
 "binary-search-rec": [
  [
   "/index (\\d+)/",
   "The searched number stands at index {$1}, counted from 0. The innermost call found it, and the others handed the answer up."
  ],
  [
   "/index -1/",
   "-1 is no place. It means: the number isn't in the array."
  ]
 ],
 "sparse": [
  [
   "*",
   "Each line is one value that isn't zero, written as row, column, value. It is the transposed matrix, so the lines are sorted by the old column."
  ],
  [
   "#1",
   "Row {1.1}, column {1.2} holds {1.3}. In the matrix before, the {1.3} stood in row {1.2}, column {1.1}."
  ]
 ],
 "matrix-multiply": [
  [
   "*",
   "The product a × b, one row in each line."
  ],
  [
   "#1",
   "The first 5 is row 0 of a times column 0 of b: 1·2 + 2·0 + 3·1."
  ]
 ],
 "list-insert": [
  [
   "#1",
   "The list from head to NULL. The numbers came in another order, but each was put in at its place, so no sorting was needed."
  ]
 ],
 "list-delete": [
  [
   "#1",
   "33 and 11 are gone. 33 lay in the middle, so its neighbour now points past it. 11 was the first node, so head moved on."
  ]
 ],
 "list-reverse": [
  [
   "#1",
   "The same nodes from the new head on. No value was moved, only the arrows point the other way."
  ]
 ],
 "list-middle": [
  [
   "/middle: (\\S+)/",
   "When fast had reached the end, slow stood at {$1}. As many nodes lie before it as behind it, and nobody had to count them."
  ]
 ],
 "list-merge": [
  [
   "#1",
   "Both lists as one sorted list. Each time the smaller of the two front nodes was hung on."
  ]
 ],
 "list-loop": [
  [
   "/they meet at (\\S+)/",
   "Slow and fast stand on the same node, {$1}. In a list without a loop, fast would have come to NULL instead. It isn't the place where the loop begins: that is node 3."
  ]
 ],
 "circular-list": [
  [
   "#1",
   "The first who leaves is number {1.1}, because every third one goes."
  ],
  [
   "#-1",
   "Number {-1.1} is the last in the circle: the answer of the Josephus game."
  ]
 ],
 "doubly-list": [
  [
   "#1",
   "The list read backwards, from tail to head, with the prev pointers. 10 was removed, and 30 was put in behind 20."
  ]
 ],
 "polynomial": [
  [
   "#1",
   "The sum of 5x³ + 4x² + 2 and 5x² + 7x + 1. Only 4x² + 5x² and 2 + 1 could be added, because their exponents are equal. x^0 is 1, so the last term is just 3."
  ]
 ],
 "stack-array": [
  [
   "#1",
   "{1} went in last of the first three, so it comes out first (LIFO)."
  ],
  [
   "#2",
   "40 was pushed after that pop. So it lies on top of 20 and 10."
  ],
  [
   "#-1",
   "The very first one comes out last."
  ]
 ],
 "stack-list": [
  [
   "#1",
   "{1} went in last of the first three, so it comes out first (LIFO)."
  ],
  [
   "#2",
   "40 was pushed after that pop. So it lies on top of 20 and 10."
  ],
  [
   "#-1",
   "The very first one comes out last."
  ]
 ],
 "two-stacks": [
  [
   "#1",
   "One push was refused, because the two stacks had met in the middle."
  ],
  [
   "#-1",
   "The top of the left stack and the top of the right stack. Neither can see the other one's numbers."
  ]
 ],
 "infix-postfix": [
  [
   "#1",
   "The same calculation without brackets: each operator stands behind its two values. Read it from left to right with a stack to calculate it."
  ]
 ],
 "postfix-eval": [
  [
   "#1",
   "The last number left on the stack is the result: {1}. If more than one were left, the expression would be wrong."
  ]
 ],
 "brackets": [
  [
   "/balanced/",
   "Every closing bracket found its partner on top of the stack, and the stack is empty at the end."
  ],
  [
   "/wrong at position (\\d+)/",
   "Character {$1}, counted from 1, is where it was noticed: a closing bracket without a fitting partner, or the end of the text with a bracket still open."
  ]
 ],
 "factorial": [
  [
   "#1",
   "5! = 5 × 4 × 3 × 2 × 1 = 120. The multiplications happen on the way back, when each open call gets its answer."
  ]
 ],
 "fibonacci": [
  [
   "#1",
   "Only one number comes out: fib(n) = {1}. How often the same value was calculated for it stands in the tab Calls."
  ]
 ],
 "hanoi": [
  [
   "#1",
   "Each line is one move. The smallest disk is number 1."
  ],
  [
   "*",
   "{#} moves. With n disks it is always 2ⁿ − 1, so one more disk doubles the work and adds one."
  ]
 ],
 "queue-array": [
  [
   "#1",
   "{1} came first, so it leaves first (FIFO). {2} follows."
  ],
  [
   "/full, (\\S+) is not added/",
   "Two places on the left are free, but rear stands at the last place and can't go on. This is the fault that a circular queue repairs."
  ]
 ],
 "circular-queue": [
  [
   "#1",
   "{1} came first, so it leaves first (FIFO)."
  ],
  [
   "#-1",
   "60 and 70 were stored in the two places that 10 and 20 had left, at the start of the array. They still come out in the right order."
  ]
 ],
 "queue-list": [
  [
   "*",
   "The numbers leave in the order in which they came (FIFO). 40 came when 10 had already left, and still it has to wait for all others."
  ]
 ],
 "deque": [
  [
   "#1",
   "popRear() took the last one: {1}."
  ],
  [
   "#2",
   "popFront() took the first one. {2} was put in at the front, and so was 5 before it."
  ]
 ],
 "priority-queue": [
  [
   "*",
   "Letter and priority, the most urgent first. A smaller number is more urgent."
  ],
  [
   "#2",
   "B and D have the same priority. B came earlier, so B leaves before D."
  ]
 ],
 "queue-simulation": [
  [
   "/([\\d.]+) minutes/",
   "From coming to being served, each of the 6 customers waited {$1} minutes on average. The 3 minutes at the counter aren't counted."
  ]
 ],
 "bst": [
  [
   "#1",
   "Inorder: left, root, right. In a search tree this is always sorted."
  ],
  [
   "#2",
   "Preorder: root, left, right. So the first number, {2.1}, is the root."
  ],
  [
   "#3",
   "Postorder: left, right, root. So the root {3.last} comes last."
  ]
 ],
 "bst-delete": [
  [
   "#1",
   "The keys that are left, in inorder. They are still sorted, so the tree is still a search tree after 20, 30 and 50 were removed."
  ]
 ],
 "tree-stack": [
  [
   "#1",
   "Inorder: left, root, right. It is the same order as with recursion, but the program kept the stack itself."
  ]
 ],
 "level-order": [
  [
   "#1",
   "Level by level from the top, each level from left to right. {1.1} is the root, and 2 and 3 are its children."
  ]
 ],
 "expression-tree": [
  [
   "/^(.*) = (-?\\d+)$/",
   "The brackets come from the tree: each operator puts a pair around its two parts. The value of the root is {$2}."
  ]
 ],
 "tree-from-traversals": [
  [
   "#1",
   "The postorder of the tree that was built. A was the root, so it stands last. The postorder was not given: it proves that the tree is right."
  ]
 ],
 "threaded-tree": [
  [
   "#1",
   "Inorder, and therefore sorted. Neither recursion nor a stack was needed, because the threads show the next node."
  ]
 ],
 "forest": [
  [
   "*",
   "The deeper a node lies, the further to the right it stands. A and G have no parent, so there are two trees."
  ]
 ],
 "avl": [
  [
   "/^rotate left at 10/",
   "10, 20, 30 had become a chain. The rotation made 20 the root."
  ],
  [
   "/right, then/",
   "A double rotation: 25 went in on the inner side, so one rotation alone isn't enough."
  ],
  [
   "/root (\\d+), height (\\d+)/",
   "Six keys in {$2} levels. Without rotations 10, 20, 30, 40, 50 would hang in one long chain."
  ]
 ],
 "red-black": [
  [
   "#1",
   "The keys in inorder, r for red and b for black. Here every node is black: 7 keys fill 3 levels completely, and every way down has 3 black nodes."
  ]
 ],
 "b-tree": [
  [
   "#1",
   "All keys in order. How they are spread over the nodes can't be seen here, but in the picture."
  ]
 ],
 "trie": [
  [
   "/in the trie/",
   "The walk b, e, d found a node for each letter, and the last one is marked as the end of a word."
  ],
  [
   "/missing/",
   "A letter had no node, or the last node isn't marked as the end of a word."
  ]
 ],
 "heap": [
  [
   "#1",
   "Each pop gives the largest that is left. So the numbers come out sorted, from large to small, though the array itself was never sorted."
  ]
 ],
 "graph-list": [
  [
   "/^(\\d+): \\d/",
   "Node {$1} has edges to all numbers behind the colon. The newest edge stands first, because it was put in at the head of the list."
  ],
  [
   "*",
   "Each edge appears twice, once at each of its ends, because the graph has no directions."
  ]
 ],
 "bfs": [
  [
   "#1",
   "The order of the visits, ring by ring: {1.1} is the start, then come all nodes one edge away, then those two edges away."
  ]
 ],
 "dfs": [
  [
   "#1",
   "The order of the visits. After {1.1} it went as deep as it could. 2 comes last, though it is a neighbour of 0, because the way from the other side reached it first."
  ]
 ],
 "topological": [
  [
   "#1",
   "A possible order of the work: no node stands before one that it needs. {1.1} and {1.2} need nothing, so they come first. Other orders can be right too."
  ]
 ],
 "kruskal": [
  [
   "#1",
   "The first edge taken: node {1.1} to node {1.3}, weight {1.4}. The edges come from cheap to expensive."
  ],
  [
   "/cost (\\d+)/",
   "All 6 nodes are connected with 5 edges, and no other choice is cheaper than {$1}."
  ]
 ],
 "prim": [
  [
   "#1",
   "Node {1.3} was joined to the tree by the edge from node {1.1}, weight {1.4}."
  ],
  [
   "/cost (\\d+)/",
   "The sum of the weights. All nodes are connected, and there is no cheaper tree."
  ]
 ],
 "dijkstra": [
  [
   "/0 to 1: (\\d+)/",
   "The direct edge from 0 to 1 costs 4. The way over node 2 costs 2 + 1 = 3 and is shorter."
  ],
  [
   "#-1",
   "The shortest way from node 0 to the last node costs {-1.last} in all."
  ]
 ],
 "bellman-ford": [
  [
   "#1",
   "The shortest way from node 0 to each node, node 0 first. Node 3 costs −2: 0 → 1 → 4 → 3 is −1 + 2 − 3."
  ],
  [
   "/negative circle/",
   "Something still got shorter after the last round. So there is a circle with a negative sum, and no shortest way exists."
  ]
 ],
 "floyd-warshall": [
  [
   "*",
   "Row i, column j: the shortest way from node i to node j. The diagonal is 0, because nobody has to go anywhere."
  ],
  [
   "#1",
   "From node 0 to node 2 it costs {1.3}. There is no direct edge: the way goes over node 1, 3 + 2."
  ]
 ],
 "bubble-sort": [
  [
   "#1",
   "All {1.n} numbers in rising order. The output looks the same for every sorting method. The work behind it differs: press \"How does it grow?\"."
  ]
 ],
 "selection-sort": [
  [
   "#1",
   "All {1.n} numbers in rising order. The output looks the same for every sorting method. The work behind it differs: press \"How does it grow?\"."
  ]
 ],
 "insertion-sort": [
  [
   "#1",
   "All {1.n} numbers in rising order. The output looks the same for every sorting method. The work behind it differs: press \"How does it grow?\"."
  ]
 ],
 "shell-sort": [
  [
   "#1",
   "All {1.n} numbers in rising order. The output looks the same for every sorting method. The work behind it differs: press \"How does it grow?\"."
  ]
 ],
 "merge-sort": [
  [
   "#1",
   "All {1.n} numbers in rising order. The output looks the same for every sorting method. The work behind it differs: press \"How does it grow?\"."
  ]
 ],
 "quick-sort": [
  [
   "#1",
   "All {1.n} numbers in rising order. The output looks the same for every sorting method. The work behind it differs: press \"How does it grow?\"."
  ]
 ],
 "heap-sort": [
  [
   "#1",
   "All {1.n} numbers in rising order. The output looks the same for every sorting method. The work behind it differs: press \"How does it grow?\"."
  ]
 ],
 "radix-sort": [
  [
   "#1",
   "All {1.n} numbers in rising order, though no two of them were ever compared. Only their digits were used."
  ]
 ],
 "hash-chain": [
  [
   "#1",
   "85 divided by 7 leaves 1, so it hangs at place 1. It was the second key in this chain."
  ],
  [
   "#2",
   "99 divided by 7 leaves 1 too. All 3 keys of this chain were tried, and then came the end: that is look 4."
  ]
 ],
 "hash-probe": [
  [
   "#1",
   "The table from place 0 to place 10. A 0 is an empty place. 45 belongs at place 1, but 23 was there already, so it went to place 2."
  ],
  [
   "/(\\d+) probes/",
   "So many places were tried for 7 keys. Without collisions it would be 7."
  ]
 ],
 "max-min": [
  [
   "#1",
   "The largest is {1.1}, the smallest is {1.2}."
  ]
 ],
 "strassen": [
  [
   "*",
   "The first four lines are the product a × b, one row in each line."
  ],
  [
   "/(\\d+) calls/",
   "The function was called {$1} times: once for 4 × 4, 7 times for 2 × 2 and 49 times for 1 × 1."
  ]
 ],
 "huffman": [
  [
   "#1",
   "a is the most frequent letter, so it has the shortest code: one bit."
  ],
  [
   "#4",
   "f and e are the two rarest letters, so they get the longest codes: 4 bits. No code is the beginning of another one, so no gaps are needed between them."
  ]
 ],
 "optimal-merge": [
  [
   "#1",
   "The two shortest files are merged first. The new file has {1.last} records."
  ],
  [
   "/(\\d+) record moves/",
   "The sum of all the new files: 15 + 35 + 60 + 95. Every other order needs at least as many."
  ]
 ],
 "knapsack-greedy": [
  [
   "#1",
   "The last number is the part that was taken: 1.00 is the whole thing."
  ],
  [
   "#2",
   "0.50: only half of it still fitted, so only half of its profit counts."
  ],
  [
   "/^profit ([\\d.]+)/",
   "24 for the first thing and half of 15 for the second one."
  ]
 ],
 "job-sequencing": [
  [
   "#1",
   "Time slot 1 does job c, slot 2 job a, slot 3 job e. b and d found no free slot before their deadline. The profit is 27 + 100 + 15."
  ]
 ],
 "knapsack-dp": [
  [
   "#1",
   "Things 4 and 2 are taken: weight 5 + 3 = 8, profit 6 + 2 = 8. Exactly full, and no other choice gives more."
  ]
 ],
 "lcs": [
  [
   "/^(\\S+), length (\\d+)/",
   "{$1} can be found in both texts from left to right, with gaps allowed. No common one has more than {$2} letters. There can be others of the same length."
  ]
 ],
 "matrix-chain": [
  [
   "#1",
   "Multiply A2 and A3 first, then A1 with the result, then A4. This needs {1.last} multiplications of numbers, and no other order needs fewer."
  ]
 ],
 "multistage": [
  [
   "#1",
   "The cheapest way goes over nodes 3 and 6: 5 + 2 + 2. The first step isn't the cheapest edge at node 0. A greedy choice would have missed this way."
  ]
 ],
 "reliability": [
  [
   "#1",
   "Buy {1.1}, {1.2} and {1.3} pieces of the three devices. Then the whole chain works with a probability of {1.last}, for at most 105 of money."
  ]
 ],
 "fib-memo": [
  [
   "#1",
   "fib(n) = {1}. The same number as with plain recursion, but every value was calculated only once."
  ]
 ],
 "queens": [
  [
   "/no solution/",
   "For this size no arrangement exists."
  ],
  [
   "/^[.Q]*Q[.Q]*$/",
   "Each line is a row of the board, Q is a queen. No two of them share a column or a diagonal."
  ],
  [
   "/(\\d+) tries/",
   "So many squares were tested until every queen had one. The more queens, the faster this number grows."
  ]
 ],
 "hamiltonian": [
  [
   "/no cycle/",
   "Every way was tried, and none visits all nodes and comes back."
  ],
  [
   "#1",
   "A round trip: it starts at {1.1}, visits every node once and ends at {1.last} again."
  ]
 ],
 "colouring": [
  [
   "/node 0: colour (\\d+)/",
   "Colours are only numbers. No two nodes with an edge between them have the same one."
  ],
  [
   "/(\\d+) colours are not enough/",
   "Every choice was tried. Three nodes are all neighbours of each other, so with {$1} it can't work."
  ]
 ],
 "subset-sum": [
  [
   "*",
   "Each line is one choice of numbers with the sum 30. There are {#} of them."
  ],
  [
   "#1",
   "5 + 10 + 15 = 30."
  ]
 ],
 "tsp": [
  [
   "#1",
   "The shortest round trip, node by node. It starts and ends at {1.1}."
  ],
  [
   "/cost (\\d+), (\\d+) visits/",
   "Its length is {$1}. The search went into {$2} nodes. Trips that were already too long were cut off."
  ]
 ]
};
