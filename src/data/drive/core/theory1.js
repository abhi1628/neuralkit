// src/data/drive/core/theory1.js: fixed questions on data structures, algorithms, DBMS and SQL.
// "# id level lab" starts a question. Then: the question, "= right answer", "- wrong answer | why it is wrong", "e: explanation", "s: short way", "n: what they may ask next | answer".
// Read by lib/drive/core.js, checked by scripts/check-core.mjs.
export const THEORY1 = String.raw`
## data-structures
# ds-hash-collide 1 bigoak
Two different keys get the same index in a hash table with chaining. What happens to the second key?
= It is added to the list at that index
- It replaces the first key | It replaces only an entry with the same key. Two different keys can share an index.
- The table is made larger at once | A table grows when it gets too full, not because of one collision.
- It is refused, because an index holds one key | With chaining, each index holds a list of entries.
e: Chaining keeps a list, or a tree, at each index. A search goes to the index and compares the keys there one by one.
s: Same index is normal. Same key means replace.
n: When does a hash table become slow? | When many keys share few indexes, because of a poor hash function or a table that is too full. A search then comes close to O(n).
# ds-queue-two-stacks 2 bigoak
A queue is built from two stacks: enqueue pushes on the first, dequeue pops from the second and refills it from the first when it is empty. What does one dequeue cost on average over many operations?
= O(1)
- O(n) | That is the worst single dequeue. Each element is moved only once, so the average over many is constant.
- O(log n) | Nothing is halved here. Elements are only moved.
- O(n²) | Even the worst single dequeue moves each element once.
e: Each element is pushed twice and popped twice in its whole life. So n operations cost O(n) together, which is O(1) for each.
s: Count the work of one element, not of one operation.
n: What is the worst single dequeue? | O(n), when the second stack is empty and all n elements must be moved.
# ds-array-or-list 1 bigoak
A program often reads the element at position i and hardly ever inserts. Which structure fits best?
= An array
- A singly linked list | It must walk from the head to position i, which is O(n).
- A doubly linked list | It can start from the nearer end, but it still has to walk.
- A stack | It gives only the element on top.
e: The address of element i is base + i × size, so an array reaches it in one step.
s: Reading by position: array. Many inserts in the middle at a known node: list.
n: When is a linked list the better choice? | When you insert or delete at a node that you already hold, because no elements have to move.
# ds-bst-sorted 2 bigoak
The keys 1, 2, 3, …, n are inserted into an empty binary search tree in this order. What does a search cost in the worst case?
= O(n)
- O(log n) | Only a balanced tree guarantees that. Here each new key goes to the right.
- O(1) | A search still has to compare on its way down.
- O(n log n) | That is the cost of building a balanced tree, not of one search.
e: Each key is larger than all before it, so it becomes the right child of the last one. The tree is a chain of height n − 1.
s: Sorted input turns a plain search tree into a list.
n: How do you prevent it? | With a tree that balances itself, such as an AVL or red-black tree, or by shuffling the keys first.
# ds-inorder 1 bigoak
Which traversal of a binary search tree gives the keys in ascending order?
= Inorder
- Preorder | It visits the root before the smaller keys on its left.
- Postorder | It visits the root last, after the larger keys.
- Level order | It goes row by row, and rows are not sorted against each other.
e: Inorder visits the left subtree, then the node, then the right subtree. In a search tree that means smaller, equal, larger.
s: Left, node, right = small, middle, large.
n: How do you check that a tree is a search tree? | Walk it inorder and see that each key is larger than the one before. Comparing each node only with its two children is not enough.
# ds-min-heap 1 bigoak
What does it cost to read the smallest key of a min-heap, and what to remove it?
= O(1) and O(log n)
- O(1) and O(1) | After removing, the last key moves to the top and must sink down.
- O(log n) and O(log n) | Reading needs no search: the smallest key is at the top.
- O(n) and O(log n) | That would be right for an unsorted array when reading.
e: The smallest key is always the root. After removing it, the last key takes its place and sinks at most one level at a time, which is log n steps.
s: Look: O(1). Take out: one way down the tree.
n: How long does it take to build a heap from n keys? | O(n) if you heapify from the bottom up. Inserting one by one can take O(n log n).
# ds-heap-search 2 bigoak
How long does it take to find any given key in a min-heap with n keys?
= O(n)
- O(log n) | That works in a balanced search tree. A heap has no order between left and right.
- O(1) | Only the smallest key has a fixed place.
- O(n log n) | That is enough to sort all keys. Looking at each once is cheaper.
e: A heap only promises that a parent is not larger than its children. A key can be on either side, so in the worst case all are looked at.
s: A heap is good for the smallest key, not for searching.
n: Which structure gives you both, the minimum and a fast search? | A balanced search tree: both take O(log n).
# ds-recursion-stack 1 bigoak
Which data structure keeps the open calls of a recursive function?
= Stack
- Queue | The call that began last must end first, and a queue works the other way.
- Heap | The heap area holds data made with new or malloc, not the open calls.
- Linked list | A list could store them, but what counts is the order: last in, first out.
e: Each call puts a frame with its parameters, local variables and return address on the call stack. The last call returns first.
s: Last call, first return: a stack.
n: What happens without a base case? | The calls never end, the stack area fills up, and the program stops with a stack overflow.
# ds-bfs-queue 1 bigoak
Which data structure does breadth-first search use to remember the nodes that come next?
= Queue
- Stack | With a stack the newest node comes first. That is depth-first search.
- Priority queue | Dijkstra's algorithm uses that, for edges with weights.
- Hash table | It can mark visited nodes, but it doesn't give an order.
e: BFS visits all nodes at distance 1, then all at distance 2. First found, first visited is a queue.
s: BFS: queue. DFS: stack.
n: What does BFS find in a graph without weights? | A shortest path, counted in edges, from the start to each node it reaches.
# ds-middle-list 1 bigoak
How do you find the middle of a singly linked list in one pass, without knowing its length?
= Two pointers, one moving two steps at a time
- Count the nodes, then walk half of them | It works, but it needs a second walk.
- Go to index n/2 directly | A list has no direct access by index, and n is not known.
- Read the list backwards from the end | A singly linked list can't be read backwards.
e: When the fast pointer reaches the end, the slow one has done half the way.
s: Slow by one, fast by two.
n: What else can slow and fast pointers find? | A loop in the list: if there is one, the fast pointer meets the slow one again.
# ds-circular-why 2 bigoak
A queue in an array of 5 places has had 5 enqueues and 3 dequeues. A simple queue, where both ends only move forward, reports "full" now. Why does a circular queue not?
= It uses the freed places again
- It makes the array longer | The array keeps its size. Only the index wraps round.
- It moves all elements to the front | That would cost O(n) for each dequeue, and it isn't needed.
- It writes over the oldest elements | It may use only places that are already free.
e: The next index is (rear + 1) mod 5, so after the last place comes place 0 again.
s: Mod size turns the array into a ring.
n: How do you tell a full ring from an empty one? | Keep a count, or leave one place always free, because front = rear could mean both.
# ds-avl-why 2 bigoak
What does an AVL tree guarantee?
= Both subtrees differ by at most 1 in height
- Both subtrees of each node have the same number of nodes | It compares heights, not numbers of nodes.
- All leaves are on the same level | That is true for a B-tree, not for an AVL tree.
- Each node has zero or two children | That is a full binary tree. An AVL node may have one child.
e: Because the heights stay close, the height of the whole tree is O(log n). After an insert, at most two rotations repair it.
s: AVL: the height difference is −1, 0 or 1.
n: AVL or red-black: what is the difference in use? | AVL trees are flatter, so searches are a little faster. Red-black trees need fewer rotations when a lot is changed.
# ds-graph-matrix 2 bigoak
A graph has 10,000 nodes and 30,000 edges. Why is an adjacency list better than a matrix here?
= The matrix would be nearly empty
- A matrix can't store a graph without weights | It can: 0 and 1 are enough.
- The list answers "is there an edge from a to b?" faster | That is what the matrix does faster, in O(1).
- A matrix works only for directed graphs | It works for both. For undirected graphs it is symmetric.
e: A matrix needs n² cells. A list needs about n + 2e entries, here 70,000.
s: Few edges: list. Nearly all edges: matrix.
n: When would you take the matrix? | When the graph is dense or small, or when you often ask whether one certain edge exists.
# ds-trie 2 bigoak
Which structure finds all words that begin with "pre" without looking at every word?
= Trie
- Hash table | It finds whole words. Words with the same beginning are spread all over the table.
- Stack | It gives access only to the last word.
- Min-heap | It gives the smallest word, not all with one beginning.
e: In a trie, words with the same beginning share the same path. Walk p, r, e and everything below that node fits.
s: Same beginning, same path.
n: Which simple structure could also do it? | A sorted array: binary search finds the first word with "pre", and the others follow it.
# ds-stack-undo 1 bigoak
A text editor offers Undo. Which structure keeps the changes?
= Stack
- Queue | It would take back the oldest change first.
- Binary search tree | It sorts by key. Undo needs the order in time.
- Array sorted by position | Undo depends on when a change was made, not on where.
e: The last change is undone first: last in, first out. Redo uses a second stack.
s: Undo = pop.
n: What happens to the redo stack when the user types something new? | It is emptied, because those changes no longer fit.
# ds-complete-tree 1 bigoak
A heap is stored in an array that starts at index 0. Where are the children of the node at index i?
= At 2i + 1 and 2i + 2
- At 2i and 2i + 1 | That is right if the array starts at index 1.
- At i + 1 and i + 2 | That is true only for the root.
- At i/2 and i/2 + 1 | Halving leads towards the parent, not to the children.
e: Row by row, the children of 0 are 1 and 2, of 1 are 3 and 4, of 2 are 5 and 6.
s: Test it with the root: its children must be 1 and 2.
n: Where is the parent of index i? | At (i − 1) / 2, rounded down.

## algorithms
# al-binary-need 1 bigoak
What must be true before you can use binary search on an array?
= It is sorted
- It has no equal values | Equal values are allowed. You then find one of them.
- Its length is a power of 2 | Any length works. The halves may differ by one.
- It contains the value | If the value isn't there, the search ends and says so.
e: Binary search throws away one half after each comparison. That is right only if everything on that side is smaller, or larger.
s: No order, no halving.
n: How many comparisons are needed for 1,000,000 values? | About 20, because 2 to the power 20 is a little more than a million.
# al-quick-worst 2 bigoak
Quicksort always takes the first element as pivot. For which input is it slowest?
= For a sorted array
- For an array in random order | That is where quicksort is fast on average.
- For an array with an odd length | The length being odd changes nothing important.
- It is equally fast for all inputs | That is true for merge sort. Quicksort depends on the pivot.
e: In a sorted array the first element is the smallest, so one side is empty and the other has n − 1 elements. That gives O(n²).
s: A bad pivot splits 0 : n − 1.
n: How do you avoid it? | Take a random pivot, or the median of the first, middle and last element.
# al-merge-space 1 bigoak
What is the usual disadvantage of merge sort on arrays compared with quicksort?
= It needs O(n) extra memory
- It is O(n²) in the worst case | That is quicksort. Merge sort is always O(n log n).
- It works only on numbers | It sorts everything that can be compared.
- It is not stable | It is stable if equal elements are taken from the left half first.
e: Merging two halves needs a second array. Quicksort works inside the array and needs only O(log n) stack on average.
s: Merge: safe time, more memory.
n: When is merge sort the natural choice? | For linked lists, for data that doesn't fit into memory, and when equal elements must keep their order.
# al-stable 1 bigoak
What does it mean that a sorting algorithm is stable?
= Equal elements keep their order
- It takes the same time for each input | That is about time. Stable is about order.
- It never uses extra memory | That is called in place.
- It can't fail with large inputs | Stable has nothing to do with crashes.
e: If you sort students by name and then with a stable sort by class, the names stay in order within each class.
s: Equal keys don't overtake each other.
n: Name one stable and one unstable algorithm. | Merge sort and insertion sort are stable. Heapsort and the usual quicksort are not.
# al-lower-bound 2
Why can no sorting method that only compares elements be faster than O(n log n) in the worst case?
= A comparison has only two results
- Every pair must be compared once | That would give O(n²), and merge sort shows that it isn't needed.
- Memory is read one element at a time | Reading takes O(n). It doesn't explain the log.
- It can, for example with radix sort | Radix sort doesn't compare elements. It uses their digits.
e: With k comparisons you can tell apart at most 2 to the power k orders. To reach n! orders, k must be about n log n.
s: log₂(n!) is about n log n.
n: How does counting sort get below it? | It doesn't compare. It uses the values as indexes, which needs a small range of numbers.
# al-dp-when 2 bigoak
When does dynamic programming help?
= When the same subproblems come back
- When the subproblems have nothing in common | Then there is nothing to reuse. Divide and conquer is enough.
- When the first good choice is always the best | Then a greedy method is simpler.
- When the input is sorted | Order may help, but it isn't the reason.
e: DP solves each subproblem once and stores it. It also needs that a best solution is made of best solutions of its parts.
s: Repeated parts + best of best parts = DP.
n: What is the difference between memoization and tabulation? | Memoization is recursion that stores results, from the top down. Tabulation fills a table from the small cases up.
# al-greedy-coins 2 bigoak
Coins of 1, 3 and 4 exist. Greedy takes the largest coin that fits. For which amount does it use more coins than needed?
= 6
- 4 | One coin of 4. That is the best.
- 7 | 4 + 3 is two coins, and one coin isn't enough.
- 5 | 4 + 1 is two coins, and one coin isn't enough.
e: For 6, greedy takes 4 + 1 + 1, three coins. The best is 3 + 3, two coins.
s: Greedy can be wrong for unusual coins.
n: How do you always find the best? | With dynamic programming: best(a) = 1 + the smallest best(a − coin) over all coins.
# al-dijkstra-neg 2 bigoak
Why can Dijkstra's algorithm be wrong if an edge has a negative weight?
= It never changes a finished node
- It can't add negative numbers | Adding works. The order of the visits is the problem.
- It visits only half of the nodes | It visits all nodes that can be reached.
- Negative edges always make a loop | A negative edge alone makes no loop.
e: Dijkstra finishes the nearest node and trusts that no later way is shorter. A negative edge can make a later way shorter.
s: Finished means final, and that needs weights ≥ 0.
n: Which algorithm do you use then? | Bellman-Ford. It also reports a cycle with a negative sum.
# al-bfs-shortest 1 bigoak
All edges of a graph have the same length. Which is the simplest way to find a shortest path?
= Breadth-first search
- Depth-first search | It finds a path, but often a longer one.
- Dijkstra's algorithm | It is right, but it does more work than needed here.
- Sorting the edges | That is the beginning of Kruskal's algorithm for a spanning tree.
e: BFS reaches nodes in the order of their distance. The first time it meets the goal, the path is a shortest one.
s: Equal lengths: BFS.
n: How do you print the path itself? | Remember for each node from where it was reached, and walk back from the goal.
# al-two-loops 1 bigoak
for i = 1 to n: for j = i to n: print. How often is something printed?
= n(n + 1) / 2
- n² | The inner loop gets shorter. It runs n, n − 1, …, 1 times.
- n log n | Nothing is halved in the inner loop.
- 2n | The loops are nested, not one after the other.
e: The sum n + (n − 1) + … + 1 is n(n + 1) / 2. The complexity is still O(n²).
s: Half of the square, plus half of the diagonal.
n: So is it O(n²) or O(n²/2)? | O(n²). Constant factors are left out.
# al-halving 1 bigoak
while n > 1: n = n / 2. What is the complexity?
= O(log n)
- O(n) | n is halved, not made smaller by 1.
- O(n/2) | That is the same as O(n), and it would be right for one loop to n/2.
- O(1) | The number of rounds grows with n, only slowly.
e: After k rounds n / 2 to the power k is left. It reaches 1 when k = log₂ n.
s: Halving: log. Subtracting: linear.
n: And if the loop stands inside a loop from 1 to n? | O(n log n), as long as the inner loop starts again from n each time.
# al-dup-fast 2 bigoak
What is the usual way to check in O(n) on average whether an array has a value twice?
= Put the values into a hash set
- Compare each value with all others | That is O(n²).
- Sort the array and compare neighbours | It is right, but sorting takes O(n log n).
- Binary search for each value | It needs a sorted array, and n searches take O(n log n).
e: A lookup in a hash set takes O(1) on average, so n values take O(n).
s: "Seen before?" is a job for a set.
n: What do you pay for it? | O(n) extra memory. Sorting needs less memory and more time.
# al-mst 2 bigoak
What does a minimum spanning tree give you?
= The cheapest way to connect all nodes
- The shortest path between each pair of nodes | A path inside the tree can be longer than the shortest one.
- The shortest path from one node to all others | That is the tree that Dijkstra's algorithm builds.
- A round trip through all nodes | That is the travelling salesman problem.
e: It uses n − 1 edges and no loop. Kruskal and Prim both build it by taking cheap edges first.
s: Cheapest network, not shortest ways.
n: When does Kruskal leave out an edge? | When both ends are already connected, because the edge would close a loop.

## dbms
# db-pk-unique 1 rowcall
What is the difference between a primary key and a unique constraint?
= A primary key can't be NULL
- A primary key allows equal values | Neither allows them. That is what both have in common.
- Unique works only on numbers | Both work on any type that can be compared.
- There is no difference | A table can have several unique columns, and in most databases they may hold NULL.
e: The primary key identifies the row. Unique columns are other keys, such as an e-mail address.
s: Primary key = unique + not null, once per table.
n: Can a primary key have two columns? | Yes. A composite key, such as (roll, course) in a table of enrolments.
# db-3nf 2 rowcall
Student(roll, name, dept, dept_head). Each department has one head. Which normal form is broken?
= Third normal form
- First normal form | Each cell holds one value, so 1NF is kept.
- Second normal form | The key is one column, so nothing can depend on a part of it.
- None | dept_head depends on dept, and dept is not a key.
e: roll → dept → dept_head: a column depends on the key only through another column. Move (dept, dept_head) into a table of its own.
s: Non-key depends on non-key: 3NF is broken.
n: What goes wrong if you leave it? | If the head changes, many rows must change. Forget one, and the table contradicts itself.
# db-2nf 2 rowcall
Marks(roll, course, marks, student_name) has the key (roll, course). Which normal form is broken?
= Second normal form
- First normal form | Each cell holds one value.
- Only Boyce-Codd normal form | It is broken earlier: a column depends on a part of the key.
- None, because there is a key | A key alone isn't enough. Each column must need the whole key.
e: student_name depends on roll alone, which is only a part of the key. It belongs into a table of students.
s: Part of the key → column: 2NF is broken.
n: When is a table in 2NF without any check? | When it is in 1NF and each key has only one column.
# db-acid 1 rowcall
Money is taken from account A. Then the server fails before it arrives in B. After the restart A has its old balance. Which property is that?
= Atomicity
- Isolation | That is about transactions running at the same time.
- Durability | That keeps what was committed. This transfer was not committed.
- Consistency | It means that the rules hold before and after. Undoing half a transaction is atomicity.
e: A transaction happens as a whole or not at all. The log lets the database undo the first half.
s: All or nothing.
n: What does the database need to do that? | A log that is written before the data (write-ahead logging).
# db-dirty 2 rowcall
Transaction 1 changes a price and hasn't committed. Transaction 2 reads the new price. Then transaction 1 rolls back. What is this called?
= Dirty read
- Phantom read | There, new rows appear when a query is run a second time.
- Non-repeatable read | There, a row is read twice, and a committed change lies between.
- Deadlock | There, two transactions wait for each other.
e: Transaction 2 has used a value that never existed officially. READ COMMITTED already prevents it.
s: Dirty = read before commit.
n: Which level prevents all three kinds of wrong reads? | SERIALIZABLE.
# db-index-cost 1 rowcall
What is the price of an index on a column?
= Each insert takes longer
- Each SELECT takes longer | An index never makes a SELECT wrong, and usually makes some faster.
- The table can't have a primary key | Both exist together. The primary key has an index itself.
- The rows are sorted again after each query | The index is kept in order when data changes, not when it is read.
e: The index is a second structure that must be updated, and it needs memory on the disk.
s: Faster to read, slower to write.
n: On which columns is an index of little use? | On columns with very few different values, such as gender, and on small tables.
# db-bplus 2 rowcall
Why do databases use B+ trees for an index and not binary search trees?
= Few disk blocks are read
- A B+ tree needs no sorted keys | Its keys are sorted. That is what makes ranges fast.
- A binary tree can't hold text | It can hold anything that can be compared.
- A B+ tree is always found in memory | It is made for the disk. Only the upper levels usually stay in memory.
e: One node fills one block. With 200 children each, three levels reach 8 million rows. A binary tree would need about 23 levels.
s: Wide nodes, flat tree, few reads.
n: Why is BETWEEN fast with it? | The leaves are linked in order. Find the first one and follow the links.
# db-deadlock 2 rowcall
T1 has locked row A and wants B. T2 has locked B and wants A. What does the database do?
= It rolls one of them back
- It gives both the lock | Then the lock would protect nothing.
- It waits until one of them gives up | Neither can go on, so waiting alone never ends.
- It locks the whole table | That doesn't free either of them.
e: The database finds the loop in the wait-for graph, or sees that time runs out. One transaction becomes the victim, and the other goes on.
s: A loop of waiting is broken by one victim.
n: How can a programmer avoid it? | Lock the rows in the same order everywhere, and keep transactions short.
# db-delete-cascade 1 rowcall
orders.cust_id points to customer with ON DELETE CASCADE. You delete a customer who has 3 orders. What happens?
= The 3 orders are deleted too
- The delete is refused | That is what happens without CASCADE.
- cust_id of the orders becomes NULL | That is ON DELETE SET NULL.
- Only the customer is deleted | Then three orders would point to nobody. The foreign key prevents that.
e: CASCADE passes the delete on to the rows that point to the deleted one.
s: Cascade = the children go too.
n: Why is that dangerous? | One delete can remove many rows in several tables, and no error warns you.
# db-er-many 1 rowcall
A student takes many courses, and a course has many students. How is this stored in tables?
= In a third table with the keys of both
- With a column course_id in student | Then a student could take only one course.
- With a column holding a list of course numbers | It breaks 1NF, and joins and foreign keys don't work on it.
- With course1, course2 and course3 in student | It limits the number and makes each query hard.
e: The table enrol(roll, code) has one row for each pair. Its key is the pair.
s: Many to many needs a table between.
n: Where do the marks go? | Into the table between, because they belong to the pair of student and course.
# db-view 1 rowcall
What does an ordinary view store?
= Only the query
- A copy of the rows | That is a materialized view.
- An index over the tables | An index is something else, though it also speeds up queries.
- The result of the last query | An ordinary view works out its rows each time it is used.
e: When you select from a view, the database puts the view's query into yours. So a view always shows the present data.
s: A view is a query with a name.
n: What is it good for? | To hide columns from some users, and to write a long join only once.
# db-truncate 2 rowcall
What is the difference between DELETE FROM t and TRUNCATE TABLE t?
= Only DELETE can have a WHERE
- DELETE removes the table itself, TRUNCATE only its rows | That is DROP TABLE.
- TRUNCATE can have a WHERE | Only DELETE can.
- DELETE is faster on large tables | It writes each row to the log, so it is usually slower.
e: DELETE is DML: it logs each row and fires row triggers. TRUNCATE is counted as DDL in many databases, and in Oracle and MySQL it can't be rolled back.
s: DELETE chooses, TRUNCATE empties, DROP removes.
n: Can you roll back a TRUNCATE? | It depends on the database: yes in PostgreSQL and SQL Server inside a transaction, no in Oracle and MySQL.
# db-superkey 2 rowcall
Which statement about keys is right?
= Every candidate key is a superkey
- Every superkey is a candidate key | A superkey may have columns that aren't needed.
- A table has only one candidate key | It can have several. One of them is chosen as the primary key.
- A foreign key must be unique | Many orders can point to the same customer.
e: A superkey identifies each row. A candidate key does so too, and no column can be left out.
s: Candidate key = smallest possible superkey.
n: How many superkeys has R(A, B, C) if A is the only candidate key? | Four: A, AB, AC and ABC.
# db-nosql 1
A shop stores products whose fields differ a lot: a shirt has a size, a phone has a battery. Which is an honest reason for a document database?
= Each product has its own fields
- It is always faster than SQL | That depends on the data and the queries.
- Joins are easier there | Joins are what document databases do less well.
- SQL databases can't store text | They can, and many also have a JSON type.
e: In a table, most cells would be NULL, or you would need many tables. A document holds just the fields it has.
s: Flexible fields: documents. Many relations: tables.
n: What do you give up? | Often joins, and rules such as foreign keys that the database checks for you.

## sql
# sq-where-having 1 rowcall
What is the difference between WHERE and HAVING?
= WHERE filters rows, HAVING filters groups
- They are the same | HAVING can test count(*) or sum(…). WHERE can't.
- HAVING is run before WHERE | It is the other way round: rows first, groups later.
- HAVING works only without GROUP BY | It is made for groups.
e: The order is FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.
s: Condition on a row: WHERE. Condition on a sum or a count: HAVING.
n: Where do you put "city = 'Pune'" if both are possible? | Into WHERE. Then fewer rows have to be grouped.
# sq-null-equal 1 rowcall
phone is NULL for some customers. What does SELECT * FROM customer WHERE phone = NULL return?
= No rows
- All customers without a phone | For that you need IS NULL.
- An error | The query is allowed. It just never finds anything.
- All customers | The condition would have to be true for each row.
e: A comparison with NULL is neither true nor false but unknown. WHERE keeps only rows for which the condition is true.
s: Never = NULL, always IS NULL.
n: And WHERE phone <> '123'? | It leaves out the customers without a phone, because that comparison is unknown too.
# sq-left-where 2 rowcall
FROM customer c LEFT JOIN orders o ON o.cust_id = c.cust_id WHERE o.amount > 100. Do customers without orders appear?
= No, WHERE removes them again
- Yes, because it is a LEFT JOIN | LEFT JOIN keeps them, but their amount is NULL, and NULL > 100 isn't true.
- Yes, with amount 0 | The missing columns are NULL, not 0.
- The query is not allowed | It is allowed, and it gives the same as an inner join.
e: Put the condition into ON if the customers should stay: … ON o.cust_id = c.cust_id AND o.amount > 100.
s: Condition on the right table: into ON, not into WHERE.
n: How do you find only the customers without orders? | LEFT JOIN, then WHERE o.order_id IS NULL.
# sq-union-all 1 rowcall
What does UNION do that UNION ALL does not?
= It removes equal rows
- It sorts the rows by the first column | It may do so on the way, but only ORDER BY promises an order.
- It joins tables side by side | That is a JOIN. Both UNIONs put rows below each other.
- It keeps equal rows | That is what UNION ALL does.
e: To find equal rows the database must sort or hash them. UNION ALL is faster if you know that there are none, or if they should stay.
s: ALL means: all rows, also the equal ones.
n: What must both queries have in common? | The same number of columns, with types that fit.
# sq-count-col 1 rowcall
A table has 10 rows, and phone is NULL in 3 of them. What are count(*) and count(phone)?
= 10 and 7
- 10 and 10 | count(column) leaves out NULL.
- 7 and 7 | count(*) counts rows, whatever is in them.
- 10 and 3 | 3 is the number of NULLs. count(phone) counts the others.
e: count(*) counts rows. count(column) counts the values that are not NULL. sum and avg leave out NULL as well.
s: Star: rows. Column: values.
n: What is avg(phone_bill) if 3 of 10 are NULL? | The sum of the 7 values divided by 7, not by 10.
# sq-order-run 2 rowcall
SELECT sal * 12 AS yearly FROM emp WHERE yearly > 100000. Why do most databases refuse this?
= WHERE runs before SELECT
- A column can't be multiplied in SELECT | It can. The name is the problem.
- yearly is a reserved word | It is not.
- WHERE accepts only whole numbers | It accepts any condition.
e: When WHERE runs, the name yearly doesn't exist yet. Write WHERE sal * 12 > 100000, or use a subquery.
s: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.
n: Where can you use the name? | In ORDER BY, because it comes after SELECT.
# sq-injection 2 rowcall
A program builds "SELECT * FROM users WHERE name = '" + input + "'". What is the right protection?
= A prepared statement with a parameter
- Checking that the input is not empty | An attack is not empty.
- Hiding the error messages | It makes the attack harder to see, but it still works.
- Writing the query in capital letters | SQL doesn't care about that.
e: The input ' OR '1'='1 would change the query. With a parameter, the input is only a value and never becomes SQL.
s: Never glue input into SQL.
n: Can you use a parameter for a table name? | No, only for values. Check a table name against a fixed list.
# sq-rank 2 rowcall
Salaries: 90, 80, 80, 70. Which numbers does dense_rank() OVER (ORDER BY sal DESC) give?
= 1, 2, 2, 3
- 1, 2, 2, 4 | That is rank(). It leaves a gap after equal values.
- 1, 2, 3, 4 | That is row_number().
- 4, 2, 2, 1 | DESC puts the largest first, so 90 gets 1.
e: dense_rank gives equal values the same number and goes on without a gap.
s: Dense = no gaps.
n: How do you get the second highest salary with it? | Put the query into a subquery and keep the rows with number 2.
`;
