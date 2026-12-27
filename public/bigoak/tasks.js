// Made by build.mjs from content/tasks.mjs
export const GROUPS = [["Arrays","Places next to each other."],["Linked lists","Nodes that are held together by pointers."],["Stacks and recursion","The last one in is the first one out."],["Queues","The first one in is the first one out."],["Trees","Each node has children, and each child is a tree again."],["Graphs","Nodes and edges, as roads between towns."],["Sorting","The same result, very different work."],["Hashing","The key tells the place."],["Greedy","Always the best next step."],["Dynamic programming","Small answers are kept and used again."],["Backtracking","Try, and take it back."]];
export const TASKS = [
 {
  "id": "array-reverse",
  "group": "Arrays",
  "name": "Reverse an array",
  "task": "Turn the array around without a second array.",
  "hint": "Change the first with the last, then go one step inside from both ends.",
  "tests": [
   "5\n1 2 3 4 5\n",
   "4\n10 20 30 40\n",
   "1\n7\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid reverse(int a[], int n) {\n  // write here\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  reverse(a, n);\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid reverse(int a[], int n) {\n  int i, j, t;\n  for (i = 0, j = n - 1; i < j; i++, j--) {\n    t = a[i];\n    a[i] = a[j];\n    a[j] = t;\n  }\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  reverse(a, n);\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n",
  "must": [
   [
    "^(?!([\\s\\S]*malloc){2})",
    "No second array"
   ]
  ]
 },
 {
  "id": "first-index",
  "group": "Arrays",
  "name": "Binary search: the first of equal ones",
  "task": "The array is sorted, but values can be there several times. Give the index of the first x, or -1. It must stay a binary search.",
  "hint": "When a[mid] == x, remember mid and go on searching in the left half.",
  "tests": [
   "8\n2 4 4 4 7 9 9 12\n4\n",
   "8\n2 4 4 4 7 9 9 12\n9\n",
   "5\n1 2 3 4 5\n6\n",
   "6\n3 3 3 3 3 3\n3\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint first(int a[], int n, int x) {\n  int low = 0, high = n - 1, mid, at = -1;\n  while (low <= high) {\n    mid = (low + high) / 2;\n    if (a[mid] == x)\n      return mid;           // not always the first one\n    if (a[mid] < x)\n      low = mid + 1;\n    else\n      high = mid - 1;\n  }\n  return at;\n}\n\nint main() {\n  int n, i, x;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  scanf(\"%d\", &x);\n  printf(\"%d\\n\", first(a, n, x));\n  free(a);\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nint first(int a[], int n, int x) {\n  int low = 0, high = n - 1, mid, at = -1;\n  while (low <= high) {\n    mid = (low + high) / 2;\n    if (a[mid] == x)\n      at = mid;\n    if (a[mid] < x)\n      low = mid + 1;\n    else\n      high = mid - 1;\n  }\n  return at;\n}\n\nint main() {\n  int n, i, x;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  scanf(\"%d\", &x);\n  printf(\"%d\\n\", first(a, n, x));\n  free(a);\n  return 0;\n}\n",
  "fast": [
   "rd",
   "2000\n5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5\n5\n",
   60,
   "With 2000 equal numbers it must stay fast."
  ]
 },
 {
  "id": "merge-arrays",
  "group": "Arrays",
  "name": "Merge two sorted arrays",
  "task": "a and b are sorted. Fill c with all numbers, sorted, in one pass.",
  "hint": "Compare a[i] with b[j] and take the smaller one. At the end take what is left.",
  "tests": [
   "3\n1 5 9\n4\n2 3 6 10\n",
   "2\n1 2\n2\n3 4\n",
   "0\n3\n1 2 3\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int a[50], b[50], c[100], n, m, i, j, k;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  scanf(\"%d\", &m);\n  for (j = 0; j < m; j++)\n    scanf(\"%d\", &b[j]);\n  i = j = k = 0;\n  // write here\n\n  for (i = 0; i < k; i++)\n    printf(\"%d \", c[i]);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int a[50], b[50], c[100], n, m, i, j, k;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  scanf(\"%d\", &m);\n  for (j = 0; j < m; j++)\n    scanf(\"%d\", &b[j]);\n  i = j = k = 0;\n  while (i < n || j < m)\n    if (j == m || (i < n && a[i] <= b[j]))\n      c[k++] = a[i++];\n    else\n      c[k++] = b[j++];\n\n  for (i = 0; i < k; i++)\n    printf(\"%d \", c[i]);\n  printf(\"\\n\");\n  return 0;\n}\n"
 },
 {
  "id": "list-append",
  "group": "Linked lists",
  "name": "Add at the end",
  "task": "Write append(): a new node with x comes after the last one. The list can also be empty.",
  "hint": "For an empty list the new node is the head. Otherwise walk until p->next is NULL.",
  "tests": [
   "3\n1 2 3\n9\n",
   "0\n5\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nstruct node *append(struct node *head, int x) {\n  // write here\n  return head;\n}\n\nint main() {\n  int n, x;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  scanf(\"%d\", &x);\n  head = append(head, x);\n  show(head);\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nstruct node *append(struct node *head, int x) {\n  struct node *t = malloc(sizeof(struct node)), *p = head;\n  t->data = x;\n  t->next = NULL;\n  if (head == NULL)\n    return t;\n  while (p->next != NULL)\n    p = p->next;\n  p->next = t;\n  return head;\n}\n\nint main() {\n  int n, x;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  scanf(\"%d\", &x);\n  head = append(head, x);\n  show(head);\n  return 0;\n}\n"
 },
 {
  "id": "list-insert-bug",
  "group": "Linked lists",
  "name": "Find the mistake: the lost list",
  "task": "insertAfter() should put x behind the node p. But a part of the list disappears. Run it, press the red ! on the time line, and correct the order.",
  "hint": "Before p->next is overwritten, somebody must still know the old p->next.",
  "tests": [
   "4\n10 20 30 40\n25\n",
   "2\n1 2\n5\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nvoid insertAfter(struct node *p, int x) {\n  struct node *t = malloc(sizeof(struct node));\n  t->data = x;\n  p->next = t;\n  t->next = NULL;\n}\n\nint main() {\n  int n, x;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  scanf(\"%d\", &x);\n  insertAfter(head, x);\n  show(head);\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nvoid insertAfter(struct node *p, int x) {\n  struct node *t = malloc(sizeof(struct node));\n  t->data = x;\n  t->next = p->next;\n  p->next = t;\n}\n\nint main() {\n  int n, x;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  scanf(\"%d\", &x);\n  insertAfter(head, x);\n  show(head);\n  return 0;\n}\n",
  "bug": true
 },
 {
  "id": "list-remove-all",
  "group": "Linked lists",
  "name": "Remove every x",
  "task": "Remove all nodes with the value x, also at the head and several in a row. Give their memory back.",
  "hint": "A pointer to the pointer makes it easy: struct node **p = &head. If (*p)->data == x, let *p skip the node.",
  "tests": [
   "6\n5 1 5 5 2 5\n5\n",
   "3\n7 7 7\n7\n",
   "3\n1 2 3\n9\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nvoid freeAll(struct node *p) {\n  struct node *next;\n  for (; p != NULL; p = next) {\n    next = p->next;\n    free(p);\n  }\n}\n\nstruct node *removeAll(struct node *head, int x) {\n  // write here\n  return head;\n}\n\nint main() {\n  int n, x;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  scanf(\"%d\", &x);\n  head = removeAll(head, x);\n  show(head);\n  freeAll(head);\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nvoid freeAll(struct node *p) {\n  struct node *next;\n  for (; p != NULL; p = next) {\n    next = p->next;\n    free(p);\n  }\n}\n\nstruct node *removeAll(struct node *head, int x) {\n  struct node **p = &head, *t;\n  while (*p != NULL)\n    if ((*p)->data == x) {\n      t = *p;\n      *p = t->next;\n      free(t);\n    } else\n      p = &(*p)->next;\n  return head;\n}\n\nint main() {\n  int n, x;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  scanf(\"%d\", &x);\n  head = removeAll(head, x);\n  show(head);\n  freeAll(head);\n  return 0;\n}\n",
  "free": true
 },
 {
  "id": "list-reverse-fn",
  "group": "Linked lists",
  "name": "Reverse a list",
  "task": "Turn all arrows around. Make no new nodes.",
  "hint": "Three pointers: before, p and after. Save p->next first.",
  "tests": [
   "4\n1 2 3 4\n",
   "1\n5\n",
   "0\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nstruct node *reverse(struct node *head) {\n  // write here\n  return head;\n}\n\nint main() {\n  int n;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  head = reverse(head);\n  show(head);\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nstruct node *reverse(struct node *head) {\n  struct node *before = NULL, *after;\n  while (head != NULL) {\n    after = head->next;\n    head->next = before;\n    before = head;\n    head = after;\n  }\n  return before;\n}\n\nint main() {\n  int n;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  head = reverse(head);\n  show(head);\n  return 0;\n}\n",
  "must": [
   [
    "^(?!([\\s\\S]*malloc){2})",
    "No new nodes"
   ]
  ]
 },
 {
  "id": "list-from-end",
  "group": "Linked lists",
  "name": "The k-th node from the end",
  "task": "Print the k-th value counted from the end, in one walk through the list. k = 1 is the last one.",
  "hint": "Send one pointer k nodes ahead. Then move both until the first is at the end.",
  "tests": [
   "5\n10 20 30 40 50\n2\n",
   "5\n10 20 30 40 50\n5\n",
   "3\n1 2 3\n1\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nint fromEnd(struct node *head, int k) {\n  // write here\n  return 0;\n}\n\nint main() {\n  int n, k;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  scanf(\"%d\", &k);\n  printf(\"%d\\n\", fromEnd(head, k));\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nint fromEnd(struct node *head, int k) {\n  struct node *ahead = head;\n  while (k-- > 0)\n    ahead = ahead->next;\n  while (ahead != NULL) {\n    ahead = ahead->next;\n    head = head->next;\n  }\n  return head->data;\n}\n\nint main() {\n  int n, k;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  scanf(\"%d\", &k);\n  printf(\"%d\\n\", fromEnd(head, k));\n  return 0;\n}\n"
 },
 {
  "id": "doubly-bug",
  "group": "Linked lists",
  "name": "Find the mistake: one arrow is wrong",
  "task": "A node is removed from a doubly linked list. Forwards all is well, backwards not. Look at the arrows in the picture.",
  "hint": "Two arrows go around the removed node: one to the right and one to the left.",
  "tests": [
   "4\n1 2 3 4\n3\n",
   "3\n5 6 7\n6\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { struct node *prev; int data; struct node *next; };\n\nint main() {\n  struct node *head = NULL, *tail = NULL, *t, *p;\n  int n, x;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    t->prev = tail;\n    if (tail != NULL)\n      tail->next = t;\n    else\n      head = t;\n    tail = t;\n  }\n  scanf(\"%d\", &x);\n  for (p = head; p->data != x; p = p->next)\n    ;\n  p->prev->next = p->next;\n  for (t = head; t != NULL; t = t->next)\n    printf(\"%d \", t->data);\n  printf(\"\\n\");\n  for (t = tail; t != NULL; t = t->prev)\n    printf(\"%d \", t->data);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { struct node *prev; int data; struct node *next; };\n\nint main() {\n  struct node *head = NULL, *tail = NULL, *t, *p;\n  int n, x;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    t->prev = tail;\n    if (tail != NULL)\n      tail->next = t;\n    else\n      head = t;\n    tail = t;\n  }\n  scanf(\"%d\", &x);\n  for (p = head; p->data != x; p = p->next)\n    ;\n  p->prev->next = p->next;\n  p->next->prev = p->prev;\n  for (t = head; t != NULL; t = t->next)\n    printf(\"%d \", t->data);\n  printf(\"\\n\");\n  for (t = tail; t != NULL; t = t->prev)\n    printf(\"%d \", t->data);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "bug": true
 },
 {
  "id": "list-free-bug",
  "group": "Linked lists",
  "name": "Find the mistake: used after free()",
  "task": "The loop should give all nodes back. But it looks into a node that is already gone.",
  "hint": "Save p->next in a variable before free(p).",
  "tests": [
   "3\n1 2 3\n",
   "1\n9\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nint main() {\n  int n, count = 0;\n  scanf(\"%d\", &n);\n  struct node *p = readList(n), *next;\n  while (p != NULL) {\n    free(p);\n    count++;\n    p = p->next;\n  }\n  next = p;\n  printf(\"%d nodes given back\\n\", count);\n  return next != NULL;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nint main() {\n  int n, count = 0;\n  scanf(\"%d\", &n);\n  struct node *p = readList(n), *next;\n  while (p != NULL) {\n    next = p->next;\n    free(p);\n    count++;\n    p = next;\n  }\n  next = p;\n  printf(\"%d nodes given back\\n\", count);\n  return next != NULL;\n}\n",
  "bug": true,
  "free": true
 },
 {
  "id": "next-greater",
  "group": "Stacks and recursion",
  "name": "The next larger number",
  "task": "For each number print the next larger one to its right, or -1. A stack does it in one pass.",
  "hint": "Keep the indexes that still wait on the stack. A new number answers all smaller ones on top.",
  "tests": [
   "5\n4 5 2 25 7\n",
   "4\n9 7 5 3\n",
   "4\n1 2 3 4\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int n, i, top = -1;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  int *stack = malloc(n * sizeof(int)), *answer = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    answer[i] = -1;\n  // write here\n  for (i = 0; i < n; i++)\n    printf(\"%d \", answer[i]);\n  printf(\"\\n\");\n  free(a);\n  free(stack);\n  free(answer);\n  return top > n;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int n, i, top = -1;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  int *stack = malloc(n * sizeof(int)), *answer = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    answer[i] = -1;\n  for (i = 0; i < n; i++) {\n    while (top >= 0 && a[stack[top]] < a[i])\n      answer[stack[top--]] = a[i];\n    stack[++top] = i;\n  }\n  for (i = 0; i < n; i++)\n    printf(\"%d \", answer[i]);\n  printf(\"\\n\");\n  free(a);\n  free(stack);\n  free(answer);\n  return top > n;\n}\n",
  "fast": [
   "rd",
   "1000\n1000 999 998 997 996 995 994 993 992 991 990 989 988 987 986 985 984 983 982 981 980 979 978 977 976 975 974 973 972 971 970 969 968 967 966 965 964 963 962 961 960 959 958 957 956 955 954 953 952 951 950 949 948 947 946 945 944 943 942 941 940 939 938 937 936 935 934 933 932 931 930 929 928 927 926 925 924 923 922 921 920 919 918 917 916 915 914 913 912 911 910 909 908 907 906 905 904 903 902 901 900 899 898 897 896 895 894 893 892 891 890 889 888 887 886 885 884 883 882 881 880 879 878 877 876 875 874 873 872 871 870 869 868 867 866 865 864 863 862 861 860 859 858 857 856 855 854 853 852 851 850 849 848 847 846 845 844 843 842 841 840 839 838 837 836 835 834 833 832 831 830 829 828 827 826 825 824 823 822 821 820 819 818 817 816 815 814 813 812 811 810 809 808 807 806 805 804 803 802 801 800 799 798 797 796 795 794 793 792 791 790 789 788 787 786 785 784 783 782 781 780 779 778 777 776 775 774 773 772 771 770 769 768 767 766 765 764 763 762 761 760 759 758 757 756 755 754 753 752 751 750 749 748 747 746 745 744 743 742 741 740 739 738 737 736 735 734 733 732 731 730 729 728 727 726 725 724 723 722 721 720 719 718 717 716 715 714 713 712 711 710 709 708 707 706 705 704 703 702 701 700 699 698 697 696 695 694 693 692 691 690 689 688 687 686 685 684 683 682 681 680 679 678 677 676 675 674 673 672 671 670 669 668 667 666 665 664 663 662 661 660 659 658 657 656 655 654 653 652 651 650 649 648 647 646 645 644 643 642 641 640 639 638 637 636 635 634 633 632 631 630 629 628 627 626 625 624 623 622 621 620 619 618 617 616 615 614 613 612 611 610 609 608 607 606 605 604 603 602 601 600 599 598 597 596 595 594 593 592 591 590 589 588 587 586 585 584 583 582 581 580 579 578 577 576 575 574 573 572 571 570 569 568 567 566 565 564 563 562 561 560 559 558 557 556 555 554 553 552 551 550 549 548 547 546 545 544 543 542 541 540 539 538 537 536 535 534 533 532 531 530 529 528 527 526 525 524 523 522 521 520 519 518 517 516 515 514 513 512 511 510 509 508 507 506 505 504 503 502 501 500 499 498 497 496 495 494 493 492 491 490 489 488 487 486 485 484 483 482 481 480 479 478 477 476 475 474 473 472 471 470 469 468 467 466 465 464 463 462 461 460 459 458 457 456 455 454 453 452 451 450 449 448 447 446 445 444 443 442 441 440 439 438 437 436 435 434 433 432 431 430 429 428 427 426 425 424 423 422 421 420 419 418 417 416 415 414 413 412 411 410 409 408 407 406 405 404 403 402 401 400 399 398 397 396 395 394 393 392 391 390 389 388 387 386 385 384 383 382 381 380 379 378 377 376 375 374 373 372 371 370 369 368 367 366 365 364 363 362 361 360 359 358 357 356 355 354 353 352 351 350 349 348 347 346 345 344 343 342 341 340 339 338 337 336 335 334 333 332 331 330 329 328 327 326 325 324 323 322 321 320 319 318 317 316 315 314 313 312 311 310 309 308 307 306 305 304 303 302 301 300 299 298 297 296 295 294 293 292 291 290 289 288 287 286 285 284 283 282 281 280 279 278 277 276 275 274 273 272 271 270 269 268 267 266 265 264 263 262 261 260 259 258 257 256 255 254 253 252 251 250 249 248 247 246 245 244 243 242 241 240 239 238 237 236 235 234 233 232 231 230 229 228 227 226 225 224 223 222 221 220 219 218 217 216 215 214 213 212 211 210 209 208 207 206 205 204 203 202 201 200 199 198 197 196 195 194 193 192 191 190 189 188 187 186 185 184 183 182 181 180 179 178 177 176 175 174 173 172 171 170 169 168 167 166 165 164 163 162 161 160 159 158 157 156 155 154 153 152 151 150 149 148 147 146 145 144 143 142 141 140 139 138 137 136 135 134 133 132 131 130 129 128 127 126 125 124 123 122 121 120 119 118 117 116 115 114 113 112 111 110 109 108 107 106 105 104 103 102 101 100 99 98 97 96 95 94 93 92 91 90 89 88 87 86 85 84 83 82 81 80 79 78 77 76 75 74 73 72 71 70 69 68 67 66 65 64 63 62 61 60 59 58 57 56 55 54 53 52 51 50 49 48 47 46 45 44 43 42 41 40 39 38 37 36 35 34 33 32 31 30 29 28 27 26 25 24 23 22 21 20 19 18 17 16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1\n",
   9000,
   "One pass must be enough for 1000 numbers."
  ]
 },
 {
  "id": "prefix-eval",
  "group": "Stacks and recursion",
  "name": "Calculate a prefix expression",
  "task": "The operator stands before its two values: \"- * 5 6 7\" is 5 * 6 - 7. Read the parts, go through them from the right and use a stack. Only + - * are used.",
  "hint": "From right to left, the first value that is popped is the left one.",
  "tests": [
   "5\n- * 5 6 7\n",
   "7\n+ * 2 3 - 9 4\n",
   "1\n42\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  char part[20][8];\n  int n, i, a, b, stack[20], top = -1;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%7s\", part[i]);\n  // write here\n  printf(\"%d\\n\", stack[top]);\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  char part[20][8];\n  int n, i, a, b, stack[20], top = -1;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%7s\", part[i]);\n  for (i = n - 1; i >= 0; i--)\n    if (part[i][0] >= '0' && part[i][0] <= '9')\n      stack[++top] = atoi(part[i]);\n    else {\n      a = stack[top--];\n      b = stack[top--];\n      stack[++top] = part[i][0] == '+' ? a + b : part[i][0] == '-' ? a - b : a * b;\n    }\n  printf(\"%d\\n\", stack[top]);\n  return 0;\n}\n"
 },
 {
  "id": "queue-two-stacks",
  "group": "Stacks and recursion",
  "name": "A queue from two stacks",
  "task": "put() works. Write get(): the oldest number must come out first. Only push and pop of the two stacks are allowed.",
  "hint": "If the stack \"out\" is empty, move everything from \"in\" to \"out\". That turns the order around.",
  "tests": [
   "1 5\n1 6\n0\n1 7\n0\n0\n",
   "1 1\n1 2\n1 3\n0\n0\n0\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct stack { int item[50]; int top; };\nstruct stack in = {{0}, -1}, out = {{0}, -1};\n\nvoid push(struct stack *s, int x) { s->item[++s->top] = x; }\nint pop(struct stack *s) { return s->item[s->top--]; }\n\nvoid put(int x) { push(&in, x); }\n\nint get() {\n  // write here\n  return pop(&in);\n}\n\nint main() {\n  int what, x;\n  while (scanf(\"%d\", &what) == 1)\n    if (what == 1) {\n      scanf(\"%d\", &x);\n      put(x);\n    } else\n      printf(\"%d\\n\", get());\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct stack { int item[50]; int top; };\nstruct stack in = {{0}, -1}, out = {{0}, -1};\n\nvoid push(struct stack *s, int x) { s->item[++s->top] = x; }\nint pop(struct stack *s) { return s->item[s->top--]; }\n\nvoid put(int x) { push(&in, x); }\n\nint get() {\n  if (out.top == -1)\n    while (in.top >= 0)\n      push(&out, pop(&in));\n  return pop(&out);\n}\n\nint main() {\n  int what, x;\n  while (scanf(\"%d\", &what) == 1)\n    if (what == 1) {\n      scanf(\"%d\", &x);\n      put(x);\n    } else\n      printf(\"%d\\n\", get());\n  return 0;\n}\n"
 },
 {
  "id": "fast-power",
  "group": "Stacks and recursion",
  "name": "Power with few multiplications",
  "task": "Work out x to the power n with recursion, with about 2 log n multiplications. Results stay below 2 billion.",
  "hint": "x^10 = (x^5)^2. x^5 = x * (x^2)^2. Call the function once and keep its result.",
  "tests": [
   "2 10\n",
   "3 13\n",
   "7 0\n",
   "1 1000000\n"
  ],
  "code": "#include <stdio.h>\n\nlong power(long x, long n) {\n  if (n == 0)\n    return 1;\n  return x * power(x, n - 1);\n}\n\nint main() {\n  long x, n;\n  scanf(\"%ld %ld\", &x, &n);\n  printf(\"%ld\\n\", power(x, n));\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n\nlong power(long x, long n) {\n  long half;\n  if (n == 0)\n    return 1;\n  half = power(x, n / 2);\n  return n % 2 ? half * half * x : half * half;\n}\n\nint main() {\n  long x, n;\n  scanf(\"%ld %ld\", &x, &n);\n  printf(\"%ld\\n\", power(x, n));\n  return 0;\n}\n",
  "fast": [
   "call",
   "1 1000000\n",
   25,
   "For n = 1000000 about 20 calls are enough."
  ]
 },
 {
  "id": "gcd-bug",
  "group": "Stacks and recursion",
  "name": "Find the mistake: recursion without an end",
  "task": "The algorithm of Euclid should give the greatest common divisor. Look at the tab Calls to see what goes wrong.",
  "hint": "Each call must come nearer to the end: gcd(b, a % b).",
  "tests": [
   "48 18\n",
   "7 13\n",
   "100 25\n"
  ],
  "code": "#include <stdio.h>\n\nint gcd(int a, int b) {\n  if (b == 0)\n    return a;\n  return gcd(a % b, b);\n}\n\nint main() {\n  int a, b;\n  scanf(\"%d %d\", &a, &b);\n  printf(\"%d\\n\", gcd(a, b));\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n\nint gcd(int a, int b) {\n  if (b == 0)\n    return a;\n  return gcd(b, a % b);\n}\n\nint main() {\n  int a, b;\n  scanf(\"%d %d\", &a, &b);\n  printf(\"%d\\n\", gcd(a, b));\n  return 0;\n}\n",
  "bug": true
 },
 {
  "id": "circular-queue-write",
  "group": "Queues",
  "name": "Circular queue",
  "task": "Write enqueue() and dequeue() for an array with 4 places. enqueue() gives 0 when it is full, dequeue() gives -1 when it is empty.",
  "hint": "The place of a new one is (front + count) % MAX.",
  "tests": [
   "1 1\n1 2\n1 3\n1 4\n1 5\n0\n0\n1 6\n1 7\n0\n0\n0\n0\n0\n"
  ],
  "code": "#include <stdio.h>\n#define MAX 4\n\nint q[MAX], front = 0, count = 0;\n\nint enqueue(int x) {\n  // write here\n  return 0;\n}\n\nint dequeue() {\n  // write here\n  return -1;\n}\n\nint main() {\n  int what, x;\n  while (scanf(\"%d\", &what) == 1)\n    if (what == 1) {\n      scanf(\"%d\", &x);\n      if (!enqueue(x))\n        printf(\"%d: full\\n\", x);\n    } else\n      printf(\"%d\\n\", dequeue());\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#define MAX 4\n\nint q[MAX], front = 0, count = 0;\n\nint enqueue(int x) {\n  if (count == MAX)\n    return 0;\n  q[(front + count) % MAX] = x;\n  count++;\n  return 1;\n}\n\nint dequeue() {\n  int x;\n  if (count == 0)\n    return -1;\n  x = q[front];\n  front = (front + 1) % MAX;\n  count--;\n  return x;\n}\n\nint main() {\n  int what, x;\n  while (scanf(\"%d\", &what) == 1)\n    if (what == 1) {\n      scanf(\"%d\", &x);\n      if (!enqueue(x))\n        printf(\"%d: full\\n\", x);\n    } else\n      printf(\"%d\\n\", dequeue());\n  return 0;\n}\n"
 },
 {
  "id": "queue-bug",
  "group": "Queues",
  "name": "Find the mistake: the queue after it was empty",
  "task": "The queue works until it gets empty once. After that a new number disappears.",
  "hint": "When the last node goes, rear still points to it.",
  "tests": [
   "1 5\n0\n1 6\n0\n",
   "1 1\n1 2\n0\n0\n1 3\n1 4\n0\n0\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\nstruct node *front = NULL, *rear = NULL;\n\nvoid enqueue(int x) {\n  struct node *t = malloc(sizeof(struct node));\n  t->data = x;\n  t->next = NULL;\n  if (rear == NULL)\n    front = t;\n  else\n    rear->next = t;\n  rear = t;\n}\n\nvoid dequeue() {\n  struct node *t = front;\n  if (t == NULL) {\n    printf(\"empty\\n\");\n    return;\n  }\n  printf(\"%d\\n\", t->data);\n  front = t->next;\n  free(t);\n}\n\nint main() {\n  int what, x;\n  while (scanf(\"%d\", &what) == 1)\n    if (what == 1) {\n      scanf(\"%d\", &x);\n      enqueue(x);\n    } else\n      dequeue();\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\nstruct node *front = NULL, *rear = NULL;\n\nvoid enqueue(int x) {\n  struct node *t = malloc(sizeof(struct node));\n  t->data = x;\n  t->next = NULL;\n  if (rear == NULL)\n    front = t;\n  else\n    rear->next = t;\n  rear = t;\n}\n\nvoid dequeue() {\n  struct node *t = front;\n  if (t == NULL) {\n    printf(\"empty\\n\");\n    return;\n  }\n  printf(\"%d\\n\", t->data);\n  front = t->next;\n  if (front == NULL)\n    rear = NULL;\n  free(t);\n}\n\nint main() {\n  int what, x;\n  while (scanf(\"%d\", &what) == 1)\n    if (what == 1) {\n      scanf(\"%d\", &x);\n      enqueue(x);\n    } else\n      dequeue();\n  return 0;\n}\n",
  "bug": true
 },
 {
  "id": "tree-height",
  "group": "Trees",
  "name": "Height and leaves",
  "task": "Write height() (an empty tree has 0, a single node 1) and leaves() (nodes without children).",
  "hint": "Ask both children and combine their answers.",
  "tests": [
   "7\n50 30 70 20 40 60 80\n",
   "4\n1 2 3 4\n",
   "0\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\nstruct node *insert(struct node *t, int key) {\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->left = t->right = NULL;\n  } else if (key < t->key)\n    t->left = insert(t->left, key);\n  else\n    t->right = insert(t->right, key);\n  return t;\n}\n\nstruct node *readTree() {\n  int n, x;\n  struct node *t = NULL;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    t = insert(t, x);\n  }\n  return t;\n}\n\nint height(struct node *t) {\n  // write here\n  return 0;\n}\n\nint leaves(struct node *t) {\n  // write here\n  return 0;\n}\n\nint main() {\n  struct node *root = readTree();\n  printf(\"%d %d\\n\", height(root), leaves(root));\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\nstruct node *insert(struct node *t, int key) {\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->left = t->right = NULL;\n  } else if (key < t->key)\n    t->left = insert(t->left, key);\n  else\n    t->right = insert(t->right, key);\n  return t;\n}\n\nstruct node *readTree() {\n  int n, x;\n  struct node *t = NULL;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    t = insert(t, x);\n  }\n  return t;\n}\n\nint height(struct node *t) {\n  int l, r;\n  if (t == NULL)\n    return 0;\n  l = height(t->left);\n  r = height(t->right);\n  return (l > r ? l : r) + 1;\n}\n\nint leaves(struct node *t) {\n  if (t == NULL)\n    return 0;\n  if (t->left == NULL && t->right == NULL)\n    return 1;\n  return leaves(t->left) + leaves(t->right);\n}\n\nint main() {\n  struct node *root = readTree();\n  printf(\"%d %d\\n\", height(root), leaves(root));\n  return 0;\n}\n"
 },
 {
  "id": "kth-smallest",
  "group": "Trees",
  "name": "The k-th smallest key",
  "task": "Give the k-th smallest key of a binary search tree without storing all keys.",
  "hint": "Inorder visits the keys sorted. Count down k at each visit.",
  "tests": [
   "7\n50 30 70 20 40 60 80\n3\n",
   "5\n5 4 3 2 1\n5\n",
   "3\n2 1 3\n1\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\nstruct node *insert(struct node *t, int key) {\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->left = t->right = NULL;\n  } else if (key < t->key)\n    t->left = insert(t->left, key);\n  else\n    t->right = insert(t->right, key);\n  return t;\n}\n\nstruct node *readTree() {\n  int n, x;\n  struct node *t = NULL;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    t = insert(t, x);\n  }\n  return t;\n}\n\nint kth(struct node *t, int *k) {\n  // write here: give -1 when it is not in this part\n  return -1;\n}\n\nint main() {\n  struct node *root = readTree();\n  int k;\n  scanf(\"%d\", &k);\n  printf(\"%d\\n\", kth(root, &k));\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\nstruct node *insert(struct node *t, int key) {\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->left = t->right = NULL;\n  } else if (key < t->key)\n    t->left = insert(t->left, key);\n  else\n    t->right = insert(t->right, key);\n  return t;\n}\n\nstruct node *readTree() {\n  int n, x;\n  struct node *t = NULL;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    t = insert(t, x);\n  }\n  return t;\n}\n\nint kth(struct node *t, int *k) {\n  int x;\n  if (t == NULL)\n    return -1;\n  x = kth(t->left, k);\n  if (x != -1)\n    return x;\n  if (--*k == 0)\n    return t->key;\n  return kth(t->right, k);\n}\n\nint main() {\n  struct node *root = readTree();\n  int k;\n  scanf(\"%d\", &k);\n  printf(\"%d\\n\", kth(root, &k));\n  return 0;\n}\n"
 },
 {
  "id": "mirror",
  "group": "Trees",
  "name": "Mirror a tree",
  "task": "Change left and right in every node.",
  "hint": "Swap the two pointers of this node, then do the same for both children.",
  "tests": [
   "5\n50 30 70 20 40\n",
   "3\n1 2 3\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\nstruct node *insert(struct node *t, int key) {\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->left = t->right = NULL;\n  } else if (key < t->key)\n    t->left = insert(t->left, key);\n  else\n    t->right = insert(t->right, key);\n  return t;\n}\n\nstruct node *readTree() {\n  int n, x;\n  struct node *t = NULL;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    t = insert(t, x);\n  }\n  return t;\n}\n\nvoid mirror(struct node *t) {\n  // write here\n}\n\nvoid preorder(struct node *t) {\n  if (t == NULL)\n    return;\n  printf(\"%d \", t->key);\n  preorder(t->left);\n  preorder(t->right);\n}\n\nint main() {\n  struct node *root = readTree();\n  mirror(root);\n  preorder(root);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\nstruct node *insert(struct node *t, int key) {\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->left = t->right = NULL;\n  } else if (key < t->key)\n    t->left = insert(t->left, key);\n  else\n    t->right = insert(t->right, key);\n  return t;\n}\n\nstruct node *readTree() {\n  int n, x;\n  struct node *t = NULL;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    t = insert(t, x);\n  }\n  return t;\n}\n\nvoid mirror(struct node *t) {\n  struct node *x;\n  if (t == NULL)\n    return;\n  x = t->left;\n  t->left = t->right;\n  t->right = x;\n  mirror(t->left);\n  mirror(t->right);\n}\n\nvoid preorder(struct node *t) {\n  if (t == NULL)\n    return;\n  printf(\"%d \", t->key);\n  preorder(t->left);\n  preorder(t->right);\n}\n\nint main() {\n  struct node *root = readTree();\n  mirror(root);\n  preorder(root);\n  printf(\"\\n\");\n  return 0;\n}\n"
 },
 {
  "id": "is-bst",
  "group": "Trees",
  "name": "Is it a search tree?",
  "task": "Check the whole tree. It is not enough to compare each node with its children: look at the second input.",
  "hint": "Give each call the smallest and largest key that is still allowed.",
  "tests": [
   "7 50 30 70 20 40 60 80\n",
   "7 50 30 70 20 60 55 80\n",
   "3 10 5 20 -1 -1 -1 -1\n",
   "1 9\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\n/* The input is the tree level by level, -1 = nobody there */\nstruct node *read(int a[], int n, int i) {\n  struct node *t;\n  if (i >= n || a[i] == -1)\n    return NULL;\n  t = malloc(sizeof(struct node));\n  t->key = a[i];\n  t->left = read(a, n, 2 * i + 1);\n  t->right = read(a, n, 2 * i + 2);\n  return t;\n}\n\nint isBst(struct node *t, int low, int high) {\n  if (t == NULL)\n    return 1;\n  if (t->left != NULL && t->left->key > t->key)\n    return 0;\n  if (t->right != NULL && t->right->key < t->key)\n    return 0;\n  return isBst(t->left, low, high) && isBst(t->right, low, high);\n}\n\nint main() {\n  int a[50], n, i;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  printf(\"%s\\n\", isBst(read(a, n, 0), 0, 1000000) ? \"yes\" : \"no\");\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\n/* The input is the tree level by level, -1 = nobody there */\nstruct node *read(int a[], int n, int i) {\n  struct node *t;\n  if (i >= n || a[i] == -1)\n    return NULL;\n  t = malloc(sizeof(struct node));\n  t->key = a[i];\n  t->left = read(a, n, 2 * i + 1);\n  t->right = read(a, n, 2 * i + 2);\n  return t;\n}\n\nint isBst(struct node *t, int low, int high) {\n  if (t == NULL)\n    return 1;\n  if (t->key < low || t->key > high)\n    return 0;\n  return isBst(t->left, low, t->key) && isBst(t->right, t->key, high);\n}\n\nint main() {\n  int a[50], n, i;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  printf(\"%s\\n\", isBst(read(a, n, 0), 0, 1000000) ? \"yes\" : \"no\");\n  return 0;\n}\n"
 },
 {
  "id": "bst-insert-bug",
  "group": "Trees",
  "name": "Find the mistake: the tree stays empty",
  "task": "insert() makes a node, but the tree doesn't get it. The red ! shows when the node is lost.",
  "hint": "The parameter t is only a copy. The new address must go back to the caller.",
  "tests": [
   "3\n20 10 30\n",
   "1\n5\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\nstruct node *insert(struct node *t, int key) {\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->left = t->right = NULL;\n  } else if (key < t->key)\n    insert(t->left, key);\n  else\n    insert(t->right, key);\n  return t;\n}\n\nvoid inorder(struct node *t) {\n  if (t == NULL)\n    return;\n  inorder(t->left);\n  printf(\"%d \", t->key);\n  inorder(t->right);\n}\n\nint main() {\n  int n, x;\n  struct node *root = NULL;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    root = insert(root, x);\n  }\n  inorder(root);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\nstruct node *insert(struct node *t, int key) {\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->left = t->right = NULL;\n  } else if (key < t->key)\n    t->left = insert(t->left, key);\n  else\n    t->right = insert(t->right, key);\n  return t;\n}\n\nvoid inorder(struct node *t) {\n  if (t == NULL)\n    return;\n  inorder(t->left);\n  printf(\"%d \", t->key);\n  inorder(t->right);\n}\n\nint main() {\n  int n, x;\n  struct node *root = NULL;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    root = insert(root, x);\n  }\n  inorder(root);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "bug": true
 },
 {
  "id": "heap-bug",
  "group": "Trees",
  "name": "Find the mistake: a heap that is none",
  "task": "The numbers should come out from large to small. sink() lets a number go down, but takes the wrong child.",
  "hint": "The parent must change places with the larger child, not simply with the left one.",
  "tests": [
   "6\n4 10 3 5 1 8\n",
   "7\n1 2 3 4 5 6 7\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid sink(int a[], int n, int i) {\n  int c, t;\n  while ((c = 2 * i + 1) < n) {\n    if (a[i] >= a[c])\n      return;\n    t = a[i];\n    a[i] = a[c];\n    a[c] = t;\n    i = c;\n  }\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  for (i = n / 2 - 1; i >= 0; i--)\n    sink(a, n, i);\n  while (n > 0) {\n    printf(\"%d \", a[0]);\n    a[0] = a[--n];\n    sink(a, n, 0);\n  }\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid sink(int a[], int n, int i) {\n  int c, t;\n  while ((c = 2 * i + 1) < n) {\n    if (c + 1 < n && a[c + 1] > a[c])\n      c++;\n    if (a[i] >= a[c])\n      return;\n    t = a[i];\n    a[i] = a[c];\n    a[c] = t;\n    i = c;\n  }\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  for (i = n / 2 - 1; i >= 0; i--)\n    sink(a, n, i);\n  while (n > 0) {\n    printf(\"%d \", a[0]);\n    a[0] = a[--n];\n    sink(a, n, 0);\n  }\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n",
  "bug": true,
  "modes": {
   "a": "heap"
  }
 },
 {
  "id": "bfs-distance",
  "group": "Graphs",
  "name": "How many steps to each node?",
  "task": "Print for each node the smallest number of edges from node 0, or -1 if it can't be reached.",
  "hint": "Breadth-first search. A neighbour that is new gets the distance of u plus 1.",
  "tests": [
   "6 6\n0 1\n0 2\n1 3\n2 3\n3 4\n4 5\n",
   "4 2\n0 1\n2 3\n"
  ],
  "code": "#include <stdio.h>\n#define MAX 20\n\nint graph[MAX][MAX], n;\n\nvoid readGraph(int both) {\n  int m, a, b;\n  scanf(\"%d %d\", &n, &m);\n  while (m-- > 0) {\n    scanf(\"%d %d\", &a, &b);\n    graph[a][b] = 1;\n    if (both)\n      graph[b][a] = 1;\n  }\n}\n\nint main() {\n  int dist[MAX], queue[MAX], front = 0, rear = -1, u, v;\n  readGraph(1);\n  for (v = 0; v < n; v++)\n    dist[v] = -1;\n  dist[0] = 0;\n  queue[++rear] = 0;\n  while (front <= rear) {\n    u = queue[front++];\n    // write here\n    v = u;\n  }\n  for (v = 0; v < n; v++)\n    printf(\"%d \", dist[v]);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#define MAX 20\n\nint graph[MAX][MAX], n;\n\nvoid readGraph(int both) {\n  int m, a, b;\n  scanf(\"%d %d\", &n, &m);\n  while (m-- > 0) {\n    scanf(\"%d %d\", &a, &b);\n    graph[a][b] = 1;\n    if (both)\n      graph[b][a] = 1;\n  }\n}\n\nint main() {\n  int dist[MAX], queue[MAX], front = 0, rear = -1, u, v;\n  readGraph(1);\n  for (v = 0; v < n; v++)\n    dist[v] = -1;\n  dist[0] = 0;\n  queue[++rear] = 0;\n  while (front <= rear) {\n    u = queue[front++];\n    for (v = 0; v < n; v++)\n      if (graph[u][v] && dist[v] == -1) {\n        dist[v] = dist[u] + 1;\n        queue[++rear] = v;\n      }\n  }\n  for (v = 0; v < n; v++)\n    printf(\"%d \", dist[v]);\n  printf(\"\\n\");\n  return 0;\n}\n"
 },
 {
  "id": "components",
  "group": "Graphs",
  "name": "Count the separate parts",
  "task": "How many parts does the graph have that are not connected with each other?",
  "hint": "Start a depth-first search at each node that was not visited yet, and count the starts.",
  "tests": [
   "6 3\n0 1\n1 2\n4 5\n",
   "4 0\n",
   "3 3\n0 1\n1 2\n2 0\n"
  ],
  "code": "#include <stdio.h>\n#define MAX 20\n\nint graph[MAX][MAX], n;\n\nvoid readGraph(int both) {\n  int m, a, b;\n  scanf(\"%d %d\", &n, &m);\n  while (m-- > 0) {\n    scanf(\"%d %d\", &a, &b);\n    graph[a][b] = 1;\n    if (both)\n      graph[b][a] = 1;\n  }\n}\n\nint visited[MAX];\n\nvoid dfs(int u) {\n  // write here\n  visited[u] = 1;\n}\n\nint main() {\n  int v, parts = 0;\n  readGraph(1);\n  for (v = 0; v < n; v++)\n    dfs(v);\n  printf(\"%d\\n\", parts);\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#define MAX 20\n\nint graph[MAX][MAX], n;\n\nvoid readGraph(int both) {\n  int m, a, b;\n  scanf(\"%d %d\", &n, &m);\n  while (m-- > 0) {\n    scanf(\"%d %d\", &a, &b);\n    graph[a][b] = 1;\n    if (both)\n      graph[b][a] = 1;\n  }\n}\n\nint visited[MAX];\n\nvoid dfs(int u) {\n  int v;\n  visited[u] = 1;\n  for (v = 0; v < n; v++)\n    if (graph[u][v] && !visited[v])\n      dfs(v);\n}\n\nint main() {\n  int v, parts = 0;\n  readGraph(1);\n  for (v = 0; v < n; v++)\n    if (!visited[v]) {\n      dfs(v);\n      parts++;\n    }\n  printf(\"%d\\n\", parts);\n  return 0;\n}\n"
 },
 {
  "id": "cycle",
  "group": "Graphs",
  "name": "Is there a circle in a directed graph?",
  "task": "Print \"circle\" or \"no circle\". Being visited is not enough: two ways can lead to the same node.",
  "hint": "Three states: 0 new, 1 open (still in the recursion), 2 finished. An edge to an open node closes a circle.",
  "tests": [
   "4 4\n0 1\n1 2\n2 3\n3 1\n",
   "4 4\n0 1\n0 2\n1 3\n2 3\n",
   "2 0\n"
  ],
  "code": "#include <stdio.h>\n#define MAX 20\n\nint graph[MAX][MAX], n;\n\nvoid readGraph(int both) {\n  int m, a, b;\n  scanf(\"%d %d\", &n, &m);\n  while (m-- > 0) {\n    scanf(\"%d %d\", &a, &b);\n    graph[a][b] = 1;\n    if (both)\n      graph[b][a] = 1;\n  }\n}\n\nint state[MAX];\n\nint circle(int u) {\n  // write here\n  state[u] = 2;\n  return 0;\n}\n\nint main() {\n  int v, found = 0;\n  readGraph(0);\n  for (v = 0; v < n; v++)\n    if (state[v] == 0 && circle(v))\n      found = 1;\n  printf(\"%s\\n\", found ? \"circle\" : \"no circle\");\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#define MAX 20\n\nint graph[MAX][MAX], n;\n\nvoid readGraph(int both) {\n  int m, a, b;\n  scanf(\"%d %d\", &n, &m);\n  while (m-- > 0) {\n    scanf(\"%d %d\", &a, &b);\n    graph[a][b] = 1;\n    if (both)\n      graph[b][a] = 1;\n  }\n}\n\nint state[MAX];\n\nint circle(int u) {\n  int v;\n  state[u] = 1;\n  for (v = 0; v < n; v++)\n    if (graph[u][v] && (state[v] == 1 || (state[v] == 0 && circle(v))))\n      return 1;\n  state[u] = 2;\n  return 0;\n}\n\nint main() {\n  int v, found = 0;\n  readGraph(0);\n  for (v = 0; v < n; v++)\n    if (state[v] == 0 && circle(v))\n      found = 1;\n  printf(\"%s\\n\", found ? \"circle\" : \"no circle\");\n  return 0;\n}\n"
 },
 {
  "id": "dijkstra-bug",
  "group": "Graphs",
  "name": "Find the mistake: a shortest path that is too long",
  "task": "Dijkstra gives a wrong distance. Watch which node is chosen as the next one.",
  "hint": "The next node must be the nearest one that is not done, not simply the next number.",
  "tests": [
   "4 5\n0 1 10\n0 2 1\n2 1 2\n1 3 1\n2 3 9\n",
   "3 2\n0 2 3\n2 1 4\n"
  ],
  "code": "#include <stdio.h>\n#define MAX 20\n#define INF 999\n\nint graph[MAX][MAX], dist[MAX], done[MAX], n;\n\nint main() {\n  int m, a, b, w, i, k, u;\n  scanf(\"%d %d\", &n, &m);\n  while (m-- > 0) {\n    scanf(\"%d %d %d\", &a, &b, &w);\n    graph[a][b] = w;\n  }\n  for (i = 1; i < n; i++)\n    dist[i] = INF;\n  for (k = 0; k < n; k++) {\n    u = k;\n    done[u] = 1;\n    for (i = 0; i < n; i++)\n      if (graph[u][i] && dist[u] + graph[u][i] < dist[i])\n        dist[i] = dist[u] + graph[u][i];\n  }\n  for (i = 0; i < n; i++)\n    printf(\"%d \", dist[i]);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#define MAX 20\n#define INF 999\n\nint graph[MAX][MAX], dist[MAX], done[MAX], n;\n\nint main() {\n  int m, a, b, w, i, k, u;\n  scanf(\"%d %d\", &n, &m);\n  while (m-- > 0) {\n    scanf(\"%d %d %d\", &a, &b, &w);\n    graph[a][b] = w;\n  }\n  for (i = 1; i < n; i++)\n    dist[i] = INF;\n  for (k = 0; k < n; k++) {\n    u = -1;\n    for (i = 0; i < n; i++)\n      if (!done[i] && (u == -1 || dist[i] < dist[u]))\n        u = i;\n    done[u] = 1;\n    for (i = 0; i < n; i++)\n      if (graph[u][i] && dist[u] + graph[u][i] < dist[i])\n        dist[i] = dist[u] + graph[u][i];\n  }\n  for (i = 0; i < n; i++)\n    printf(\"%d \", dist[i]);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "bug": true
 },
 {
  "id": "list-sort",
  "group": "Sorting",
  "name": "Insertion sort for a list",
  "task": "Take the nodes one by one and put each into its place in a second, sorted list. Change only pointers.",
  "hint": "Save head->next first. Then look for the place in the sorted list, as in \"Sorted list: insert\".",
  "tests": [
   "5\n4 2 5 1 3\n",
   "4\n1 2 3 4\n",
   "3\n2 2 1\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nstruct node *sort(struct node *head) {\n  struct node *done = NULL;\n  // write here\n  done = head;\n  return done;\n}\n\nint main() {\n  int n;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  show(sort(head));\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nstruct node *sort(struct node *head) {\n  struct node *done = NULL;\n  struct node *t, **p;\n  while (head != NULL) {\n    t = head;\n    head = head->next;\n    for (p = &done; *p != NULL && (*p)->data <= t->data; p = &(*p)->next)\n      ;\n    t->next = *p;\n    *p = t;\n  }\n  return done;\n}\n\nint main() {\n  int n;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  show(sort(head));\n  return 0;\n}\n",
  "must": [
   [
    "^(?!([\\s\\S]*malloc){2})",
    "No new nodes"
   ]
  ]
 },
 {
  "id": "merge-bug",
  "group": "Sorting",
  "name": "Find the mistake: merge sort loses numbers",
  "task": "Some numbers come twice and others are gone. Look at b[] when merge() ends.",
  "hint": "When one half is used up, the rest of the other half must still be copied. Both halves can have a rest.",
  "tests": [
   "6\n6 5 4 3 2 1\n",
   "5\n3 1 4 1 5\n",
   "4\n1 2 3 4\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint *b;\n\nvoid merge(int a[], int low, int mid, int high) {\n  int i = low, j = mid + 1, k = low;\n  while (i <= mid && j <= high)\n    b[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n  while (j <= high)\n    b[k++] = a[j++];\n  for (k = low; k <= high; k++)\n    a[k] = b[k];\n}\n\nvoid sort(int a[], int low, int high) {\n  int mid = (low + high) / 2;\n  if (low >= high)\n    return;\n  sort(a, low, mid);\n  sort(a, mid + 1, high);\n  merge(a, low, mid, high);\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  b = calloc(n, sizeof(int));\n  sort(a, 0, n - 1);\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  free(b);\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nint *b;\n\nvoid merge(int a[], int low, int mid, int high) {\n  int i = low, j = mid + 1, k = low;\n  while (i <= mid && j <= high)\n    b[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n  while (i <= mid)\n    b[k++] = a[i++];\n  while (j <= high)\n    b[k++] = a[j++];\n  for (k = low; k <= high; k++)\n    a[k] = b[k];\n}\n\nvoid sort(int a[], int low, int high) {\n  int mid = (low + high) / 2;\n  if (low >= high)\n    return;\n  sort(a, low, mid);\n  sort(a, mid + 1, high);\n  merge(a, low, mid, high);\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  b = calloc(n, sizeof(int));\n  sort(a, 0, n - 1);\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  free(b);\n  return 0;\n}\n",
  "bug": true
 },
 {
  "id": "counting-sort",
  "group": "Sorting",
  "name": "Sort marks without comparing",
  "task": "The marks are from 0 to 100. Sort them by counting how often each one is there. Two numbers are never compared.",
  "hint": "count[a[i]]++ for all. Then write each value as often as it was counted.",
  "tests": [
   "8\n70 35 70 100 0 35 35 88\n",
   "3\n5 4 3\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int n, i, k, count[101] = {0};\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  // write here\n  k = 0;\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return k > n || count[0] > n;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int n, i, k, count[101] = {0};\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  for (i = 0; i < n; i++)\n    count[a[i]]++;\n  k = 0;\n  for (i = 0; i <= 100; i++)\n    while (count[i]-- > 0)\n      a[k++] = i;\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return k > n || count[0] > n;\n}\n",
  "fast": [
   "rd",
   "1000\n24 75 83 83 27 78 18 89 97 48 59 43 3 1 2 4 8 98 60 41 9 81 47 41 46 28 19 69 73 2 85 61 55 75 31 28 15 94 97 51 67 10 15 22 55 13 83 75 100 20 70 10 26 56 86 57 16 48 12 75 12 60 7 3 52 6 72 13 15 50 60 75 24 97 25 37 22 37 41 19 76 6 31 59 43 85 63 3 88 84 72 86 84 87 6 12 25 66 36 58 93 1 83 66 82 72 67 53 39 78 65 93 95 81 62 84 70 16 59 63 23 34 65 24 23 32 39 14 20 3 48 62 77 23 27 24 6 16 28 26 74 80 43 35 79 76 88 49 30 2 13 1 96 72 91 7 56 36 83 76 64 18 42 38 32 29 88 80 76 84 41 68 96 20 21 49 95 76 39 98 95 96 3 86 76 1 32 100 11 34 23 88 15 83 57 66 77 47 31 40 67 19 61 26 83 7 2 59 14 31 63 20 14 79 73 22 56 47 10 78 34 37 51 26 62 83 50 75 62 74 34 100 32 95 0 93 21 85 88 2 3 92 33 42 27 5 35 85 68 55 36 79 46 82 20 44 4 23 79 89 67 43 63 75 13 51 86 20 3 100 29 36 64 100 42 45 44 87 74 86 95 38 79 84 38 11 93 9 17 40 26 3 18 45 16 42 52 81 48 2 0 91 97 41 60 100 40 12 57 90 3 12 55 27 24 32 29 18 35 27 63 84 54 39 34 20 43 52 34 35 66 17 82 65 24 49 65 15 14 71 14 30 27 61 63 95 42 95 14 62 99 96 76 41 26 76 30 21 64 16 80 4 15 90 26 70 92 50 77 53 24 48 86 43 39 56 96 99 82 63 20 31 32 73 56 33 13 43 29 75 36 97 65 87 44 37 27 17 75 94 96 99 94 60 42 49 40 37 26 83 55 96 48 20 40 74 38 40 86 19 55 42 49 66 82 43 92 27 59 19 82 74 6 38 59 90 38 93 73 45 94 10 18 9 35 79 46 100 22 6 98 91 50 45 55 19 9 54 48 35 52 57 52 43 50 76 29 86 44 13 51 55 47 72 90 25 38 75 97 91 57 17 25 99 26 10 24 54 4 34 17 61 91 67 30 85 90 1 36 56 11 79 24 37 75 41 72 64 44 79 16 56 45 4 75 98 24 53 4 98 59 99 52 78 59 0 87 95 33 69 49 18 20 73 80 28 55 87 69 1 83 60 43 2 33 28 22 74 35 7 92 47 5 3 66 25 78 29 86 51 34 64 4 99 41 83 82 20 53 9 86 33 5 86 77 6 30 27 68 90 1 72 26 1 52 19 40 35 53 99 39 76 10 66 80 24 63 98 38 62 91 5 6 54 35 47 100 89 29 0 19 50 60 7 38 63 67 49 13 43 61 34 18 88 76 5 58 51 33 19 45 31 39 97 94 77 56 73 24 43 79 63 69 82 94 23 45 74 27 88 83 86 45 75 58 17 22 1 62 92 6 90 33 68 42 63 95 6 88 7 83 89 61 41 1 92 29 41 26 86 35 36 33 24 87 92 91 96 50 17 9 32 63 41 23 47 31 90 90 95 37 37 44 1 17 82 15 60 82 3 16 96 51 29 93 75 73 14 40 80 96 29 74 80 1 25 6 31 2 94 32 17 15 70 47 29 50 76 3 67 20 23 34 55 63 2 0 88 12 97 5 50 35 55 27 57 66 41 34 55 66 61 66 27 81 78 84 73 50 96 36 17 5 6 70 86 13 92 31 73 0 6 21 44 45 30 94 13 97 96 68 57 2 39 18 31 40 35 38 66 18 65 42 12 25 41 68 53 1 52 81 83 52 95 29 21 14 93 38 27 81 23 30 75 78 1 47 96 23 96 0 46 14 72 68 84 58 69 63 8 76 23 17 89 94 64 43 8 60 62 93 99 12 27 74 82 33 49 30 52 4 23 6 76 99 35 81 32 69 72 67 7 14 43 52 40 81 86 38 19 65 81 68 22 22 90 77 57 77 56 61 69 4 19 84 47 51 61 27 87 55 79 93 89 13 2 26 63 14 32 83 89 49 28 40 13 44 95 64 25 52 36 84 14 54 42 41 29 21 7 90 2 10 96 82 36 68 98 15 37 0 20 0 32 79 16 31 3 31 66 5 30 64 48 9 42 45 23 71 39 49 84 97 36 81 32 9 19 35 67 70 74 79 63 70 72 9 93 36 30 14 17 24 54 52 14 96 59 68 11 67 99 12 1 24 19 35 78 57 56\n",
   9000,
   "For 1000 marks a few passes are enough."
  ]
 },
 {
  "id": "quick-worst",
  "group": "Sorting",
  "name": "Quick sort for sorted input",
  "task": "With sorted input this quick sort is as slow as bubble sort. Press \"How does it grow?\" with Sorted. Choose a better pivot.",
  "hint": "Swap the middle element with the last one before the partition. Or take the median of first, middle and last.",
  "tests": [
   "8\n50 23 9 18 61 32 70 40\n",
   "5\n1 2 3 4 5\n"
  ],
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid swap(int *x, int *y) {\n  int t = *x;\n  *x = *y;\n  *y = t;\n}\n\nvoid sort(int a[], int low, int high) {\n  int i = low, j, pivot;\n  if (low >= high)\n    return;\n  pivot = a[high];\n  for (j = low; j < high; j++)\n    if (a[j] < pivot)\n      swap(&a[i++], &a[j]);\n  swap(&a[i], &a[high]);\n  sort(a, low, i - 1);\n  sort(a, i + 1, high);\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  sort(a, 0, n - 1);\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid swap(int *x, int *y) {\n  int t = *x;\n  *x = *y;\n  *y = t;\n}\n\nvoid sort(int a[], int low, int high) {\n  int i = low, j, pivot;\n  if (low >= high)\n    return;\n  swap(&a[(low + high) / 2], &a[high]);\n  pivot = a[high];\n  for (j = low; j < high; j++)\n    if (a[j] < pivot)\n      swap(&a[i++], &a[j]);\n  swap(&a[i], &a[high]);\n  sort(a, low, i - 1);\n  sort(a, i + 1, high);\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  sort(a, 0, n - 1);\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n",
  "bug": true,
  "fast": [
   "cmp",
   "500\n0 2 4 6 8 10 12 14 16 18 20 22 24 26 28 30 32 34 36 38 40 42 44 46 48 50 52 54 56 58 60 62 64 66 68 70 72 74 76 78 80 82 84 86 88 90 92 94 96 98 100 102 104 106 108 110 112 114 116 118 120 122 124 126 128 130 132 134 136 138 140 142 144 146 148 150 152 154 156 158 160 162 164 166 168 170 172 174 176 178 180 182 184 186 188 190 192 194 196 198 200 202 204 206 208 210 212 214 216 218 220 222 224 226 228 230 232 234 236 238 240 242 244 246 248 250 252 254 256 258 260 262 264 266 268 270 272 274 276 278 280 282 284 286 288 290 292 294 296 298 300 302 304 306 308 310 312 314 316 318 320 322 324 326 328 330 332 334 336 338 340 342 344 346 348 350 352 354 356 358 360 362 364 366 368 370 372 374 376 378 380 382 384 386 388 390 392 394 396 398 400 402 404 406 408 410 412 414 416 418 420 422 424 426 428 430 432 434 436 438 440 442 444 446 448 450 452 454 456 458 460 462 464 466 468 470 472 474 476 478 480 482 484 486 488 490 492 494 496 498 500 502 504 506 508 510 512 514 516 518 520 522 524 526 528 530 532 534 536 538 540 542 544 546 548 550 552 554 556 558 560 562 564 566 568 570 572 574 576 578 580 582 584 586 588 590 592 594 596 598 600 602 604 606 608 610 612 614 616 618 620 622 624 626 628 630 632 634 636 638 640 642 644 646 648 650 652 654 656 658 660 662 664 666 668 670 672 674 676 678 680 682 684 686 688 690 692 694 696 698 700 702 704 706 708 710 712 714 716 718 720 722 724 726 728 730 732 734 736 738 740 742 744 746 748 750 752 754 756 758 760 762 764 766 768 770 772 774 776 778 780 782 784 786 788 790 792 794 796 798 800 802 804 806 808 810 812 814 816 818 820 822 824 826 828 830 832 834 836 838 840 842 844 846 848 850 852 854 856 858 860 862 864 866 868 870 872 874 876 878 880 882 884 886 888 890 892 894 896 898 900 902 904 906 908 910 912 914 916 918 920 922 924 926 928 930 932 934 936 938 940 942 944 946 948 950 952 954 956 958 960 962 964 966 968 970 972 974 976 978 980 982 984 986 988 990 992 994 996 998\n",
   25000,
   "With 500 sorted numbers the first version needs about 250,000 comparisons."
  ]
 },
 {
  "id": "probe-search",
  "group": "Hashing",
  "name": "Search with linear probing",
  "task": "insert() works. Write search(): the index of the key, or -1. Stop as soon as it is sure that the key is not there.",
  "hint": "Begin at key % SIZE and go on to the next place. An empty place ends the search. The table could also be full.",
  "tests": [
   "4\n10 17 24 5\n24\n",
   "4\n10 17 24 5\n31\n",
   "7\n1 2 3 4 5 6 7\n8\n"
  ],
  "code": "#include <stdio.h>\n#define SIZE 7\n\nint table[SIZE];\n\nvoid insert(int key) {\n  int h = key % SIZE;\n  while (table[h] != 0)\n    h = (h + 1) % SIZE;\n  table[h] = key;\n}\n\nint search(int key) {\n  // write here\n  return -1;\n}\n\nint main() {\n  int n, x;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    insert(x);\n  }\n  scanf(\"%d\", &x);\n  printf(\"%d\\n\", search(x));\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#define SIZE 7\n\nint table[SIZE];\n\nvoid insert(int key) {\n  int h = key % SIZE;\n  while (table[h] != 0)\n    h = (h + 1) % SIZE;\n  table[h] = key;\n}\n\nint search(int key) {\n  int h = key % SIZE, k;\n  for (k = 0; k < SIZE && table[h] != 0; k++) {\n    if (table[h] == key)\n      return h;\n    h = (h + 1) % SIZE;\n  }\n  return -1;\n}\n\nint main() {\n  int n, x;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    insert(x);\n  }\n  scanf(\"%d\", &x);\n  printf(\"%d\\n\", search(x));\n  return 0;\n}\n"
 },
 {
  "id": "activities",
  "group": "Greedy",
  "name": "As many lectures as possible",
  "task": "One room, n lectures with start and end, sorted by their end. Print the largest number of lectures that don't overlap.",
  "hint": "Take the one that ends first. Then the next one that starts at or after this end.",
  "tests": [
   "6\n1 2\n3 4\n0 6\n5 7\n8 9\n5 9\n",
   "3\n1 5\n2 6\n3 7\n"
  ],
  "code": "#include <stdio.h>\n\nint main() {\n  int n, i, start[50], end[50], count = 0, free = 0;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%d %d\", &start[i], &end[i]);\n  // write here\n  printf(\"%d\\n\", count);\n  return free < 0;\n}\n",
  "answer": "#include <stdio.h>\n\nint main() {\n  int n, i, start[50], end[50], count = 0, free = 0;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%d %d\", &start[i], &end[i]);\n  for (i = 0; i < n; i++)\n    if (start[i] >= free) {\n      count++;\n      free = end[i];\n    }\n  printf(\"%d\\n\", count);\n  return free < 0;\n}\n"
 },
 {
  "id": "coins",
  "group": "Dynamic programming",
  "name": "The fewest coins",
  "task": "With the given coins pay the sum with as few coins as possible. Greedy fails for 1, 3, 4 and the sum 6.",
  "hint": "best[s] = 1 + the smallest best[s - coin]. Fill the table from 1 to the sum.",
  "tests": [
   "3\n1 3 4\n6\n",
   "3\n1 5 10\n18\n",
   "2\n2 5\n11\n"
  ],
  "code": "#include <stdio.h>\n#define MANY 9999\n\nint main() {\n  int coin[10], best[100], n, sum, i, s;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &coin[i]);\n  scanf(\"%d\", &sum);\n  best[0] = 0;\n  for (s = 1; s <= sum; s++) {\n    best[s] = MANY;\n    // write here\n  }\n  printf(\"%d\\n\", best[sum]);\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#define MANY 9999\n\nint main() {\n  int coin[10], best[100], n, sum, i, s;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &coin[i]);\n  scanf(\"%d\", &sum);\n  best[0] = 0;\n  for (s = 1; s <= sum; s++) {\n    best[s] = MANY;\n    for (i = 0; i < n; i++)\n      if (coin[i] <= s && best[s - coin[i]] + 1 < best[s])\n        best[s] = best[s - coin[i]] + 1;\n  }\n  printf(\"%d\\n\", best[sum]);\n  return 0;\n}\n"
 },
 {
  "id": "edit-distance",
  "group": "Dynamic programming",
  "name": "How different are two words?",
  "task": "The smallest number of steps from the first word to the second. A step inserts, deletes or changes one letter.",
  "hint": "Equal letters: d[i-1][j-1]. Otherwise 1 + the smallest of d[i-1][j], d[i][j-1] and d[i-1][j-1].",
  "tests": [
   "kitten sitting\n",
   "abc abc\n",
   "sunday saturday\n"
  ],
  "code": "#include <stdio.h>\n#include <string.h>\n\nint min(int a, int b) { return a < b ? a : b; }\n\nint main() {\n  char x[20], y[20];\n  int d[20][20], m, n, i, j;\n  scanf(\"%19s %19s\", x, y);\n  m = strlen(x);\n  n = strlen(y);\n  for (i = 0; i <= m; i++)\n    d[i][0] = i;\n  for (j = 0; j <= n; j++)\n    d[0][j] = j;\n  for (i = 1; i <= m; i++)\n    for (j = 1; j <= n; j++)\n      d[i][j] = min(d[i - 1][j], d[i][j - 1]);   // not complete\n  printf(\"%d\\n\", d[m][n]);\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <string.h>\n\nint min(int a, int b) { return a < b ? a : b; }\n\nint main() {\n  char x[20], y[20];\n  int d[20][20], m, n, i, j;\n  scanf(\"%19s %19s\", x, y);\n  m = strlen(x);\n  n = strlen(y);\n  for (i = 0; i <= m; i++)\n    d[i][0] = i;\n  for (j = 0; j <= n; j++)\n    d[0][j] = j;\n  for (i = 1; i <= m; i++)\n    for (j = 1; j <= n; j++)\n      if (x[i - 1] == y[j - 1])\n        d[i][j] = d[i - 1][j - 1];\n      else\n        d[i][j] = 1 + min(d[i - 1][j - 1], min(d[i - 1][j], d[i][j - 1]));\n  printf(\"%d\\n\", d[m][n]);\n  return 0;\n}\n",
  "modes": {
   "d": "table"
  }
 },
 {
  "id": "knapsack-bug",
  "group": "Dynamic programming",
  "name": "Find the mistake: things are taken twice",
  "task": "This 0/1 knapsack uses only one row. But it takes the same thing several times. Watch best[] during the second loop.",
  "hint": "If w goes from small to large, best[w - weight] already has this thing inside. Go from large to small.",
  "tests": [
   "1 7\n3 10\n",
   "3 5\n2 3\n3 4\n4 5\n"
  ],
  "code": "#include <stdio.h>\n\nint main() {\n  int n, room, i, w, weight, profit, best[50] = {0};\n  scanf(\"%d %d\", &n, &room);\n  for (i = 0; i < n; i++) {\n    scanf(\"%d %d\", &weight, &profit);\n    for (w = weight; w <= room; w++)\n      if (best[w - weight] + profit > best[w])\n        best[w] = best[w - weight] + profit;\n  }\n  printf(\"%d\\n\", best[room]);\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n\nint main() {\n  int n, room, i, w, weight, profit, best[50] = {0};\n  scanf(\"%d %d\", &n, &room);\n  for (i = 0; i < n; i++) {\n    scanf(\"%d %d\", &weight, &profit);\n    for (w = room; w >= weight; w--)\n      if (best[w - weight] + profit > best[w])\n        best[w] = best[w - weight] + profit;\n  }\n  printf(\"%d\\n\", best[room]);\n  return 0;\n}\n",
  "bug": true
 },
 {
  "id": "permutations",
  "group": "Backtracking",
  "name": "All orders of a word",
  "task": "Print all orders of the letters, in the order in which this frame produces them: swap each letter to place k, go deeper, swap back.",
  "hint": "After the call, swap the same two letters again. Then the word is as before.",
  "tests": [
   "ABC\n",
   "AB\n",
   "X\n"
  ],
  "code": "#include <stdio.h>\n#include <string.h>\n\nvoid swap(char *a, char *b) {\n  char t = *a;\n  *a = *b;\n  *b = t;\n}\n\nvoid go(char s[], int k, int n) {\n  int i;\n  if (k == n) {\n    printf(\"%s\\n\", s);\n    return;\n  }\n  for (i = k; i < n; i++)\n    go(s, k + 1, n);\n}\n\nint main() {\n  char s[10];\n  scanf(\"%9s\", s);\n  go(s, 0, strlen(s));\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n#include <string.h>\n\nvoid swap(char *a, char *b) {\n  char t = *a;\n  *a = *b;\n  *b = t;\n}\n\nvoid go(char s[], int k, int n) {\n  int i;\n  if (k == n) {\n    printf(\"%s\\n\", s);\n    return;\n  }\n  for (i = k; i < n; i++) {\n    swap(&s[k], &s[i]);\n    go(s, k + 1, n);\n    swap(&s[k], &s[i]);\n  }\n}\n\nint main() {\n  char s[10];\n  scanf(\"%9s\", s);\n  go(s, 0, strlen(s));\n  return 0;\n}\n"
 },
 {
  "id": "maze",
  "group": "Backtracking",
  "name": "Rat in a maze",
  "task": "From the top left to the bottom right, only over dots. Mark the way with *. Try right, then down, left and up. Take back every mark that led nowhere.",
  "hint": "Mark the cell, try all four directions. If none works, put the dot back and return 0.",
  "tests": [
   "4\n....\n##.#\n#...\n###.\n",
   "3\n.#.\n.#.\n..#\n",
   "4\n....\n.##.\n.#.#\n....\n"
  ],
  "code": "#include <stdio.h>\n\nchar m[20][20];\nint n;\n\nint go(int r, int c) {\n  // write here\n  return 0;\n}\n\nint main() {\n  int i;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%19s\", m[i]);\n  if (go(0, 0))\n    for (i = 0; i < n; i++)\n      printf(\"%s\\n\", m[i]);\n  else\n    printf(\"no way\\n\");\n  return 0;\n}\n",
  "answer": "#include <stdio.h>\n\nchar m[20][20];\nint n;\n\nint go(int r, int c) {\n  if (r < 0 || c < 0 || r >= n || c >= n || m[r][c] != '.')\n    return 0;\n  m[r][c] = '*';\n  if (r == n - 1 && c == n - 1)\n    return 1;\n  if (go(r, c + 1) || go(r + 1, c) || go(r, c - 1) || go(r - 1, c))\n    return 1;\n  m[r][c] = '.';\n  return 0;\n}\n\nint main() {\n  int i;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%19s\", m[i]);\n  if (go(0, 0))\n    for (i = 0; i < n; i++)\n      printf(\"%s\\n\", m[i]);\n  else\n    printf(\"no way\\n\");\n  return 0;\n}\n",
  "modes": {
   "m": "table"
  }
 }
];
