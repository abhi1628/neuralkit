// Made by build.mjs: the list of the programs and exercises for the website
export const labs = [
 {
  "id": "array-insert",
  "group": "Arrays and searching",
  "name": "Insert and delete in an array",
  "note": "Every insert moves all elements behind it one place to the right. Every delete moves them back.",
  "code": "#include <stdio.h>\n\nint a[10] = {12, 25, 31, 47, 58}, n = 5;\n\nvoid insert(int pos, int x) {\n  int i;\n  for (i = n; i > pos; i--)\n    a[i] = a[i - 1];\n  a[pos] = x;\n  n++;\n}\n\nvoid delete(int pos) {\n  int i;\n  for (i = pos; i < n - 1; i++)\n    a[i] = a[i + 1];\n  n--;\n}\n\nint main() {\n  int i;\n  insert(2, 99);\n  delete(0);\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "25 99 31 47 58"
 },
 {
  "id": "linear-search",
  "group": "Arrays and searching",
  "name": "Sequential search",
  "note": "Looks at one element after the other. In the worst case all n.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int n, x, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  scanf(\"%d\", &x);\n  for (i = 0; i < n; i++)\n    if (a[i] == x)\n      break;\n  if (i < n)\n    printf(\"%d found at index %d\\n\", x, i);\n  else\n    printf(\"%d not found\\n\", x);\n  free(a);\n  return 0;\n}\n",
  "input": "8\n34 7 23 32 5 62 14 9\n62\n",
  "out": "62 found at index 5"
 },
 {
  "id": "binary-search",
  "group": "Arrays and searching",
  "name": "Binary search, with a loop",
  "note": "Each comparison throws away half of what is left. The array must be sorted.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int n, x, i, low, high, mid, at = -1;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  scanf(\"%d\", &x);\n  low = 0;\n  high = n - 1;\n  while (low <= high) {\n    mid = (low + high) / 2;\n    if (a[mid] == x) {\n      at = mid;\n      break;\n    }\n    if (a[mid] < x)\n      low = mid + 1;\n    else\n      high = mid - 1;\n  }\n  printf(\"index %d\\n\", at);\n  free(a);\n  return 0;\n}\n",
  "input": "10\n4 9 15 22 31 40 53 68 77 90\n68\n",
  "out": "index 7"
 },
 {
  "id": "binary-search-rec",
  "group": "Arrays and searching",
  "name": "Binary search, recursive",
  "note": "The same idea as a function that calls itself with one half. See the tab Calls.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint search(int a[], int low, int high, int x) {\n  int mid;\n  if (low > high)\n    return -1;\n  mid = (low + high) / 2;\n  if (a[mid] == x)\n    return mid;\n  if (a[mid] < x)\n    return search(a, mid + 1, high, x);\n  return search(a, low, mid - 1, x);\n}\n\nint main() {\n  int n, x, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  scanf(\"%d\", &x);\n  printf(\"index %d\\n\", search(a, 0, n - 1, x));\n  free(a);\n  return 0;\n}\n",
  "input": "10\n4 9 15 22 31 40 53 68 77 90\n15\n",
  "out": "index 2"
 },
 {
  "id": "sparse",
  "group": "Arrays and searching",
  "name": "Sparse matrix as triplets",
  "note": "Only the values that are not zero are stored: row, column, value. The transpose swaps rows and columns and keeps the order.",
  "code": "#include <stdio.h>\n\nstruct term { int row, col, value; };\n\nint main() {\n  int m[4][5] = {{0, 0, 3, 0, 4}, {0, 0, 5, 7, 0}, {0, 0, 0, 0, 0}, {0, 2, 6, 0, 0}};\n  struct term s[8], t[8];\n  int i, j, k = 0, p = 0;\n  for (i = 0; i < 4; i++)\n    for (j = 0; j < 5; j++)\n      if (m[i][j] != 0) {\n        s[k].row = i;\n        s[k].col = j;\n        s[k].value = m[i][j];\n        k++;\n      }\n  for (j = 0; j < 5; j++)\n    for (i = 0; i < k; i++)\n      if (s[i].col == j) {\n        t[p].row = s[i].col;\n        t[p].col = s[i].row;\n        t[p].value = s[i].value;\n        p++;\n      }\n  for (i = 0; i < p; i++)\n    printf(\"%d %d %d\\n\", t[i].row, t[i].col, t[i].value);\n  return 0;\n}\n",
  "input": "",
  "out": "1 3 2\n2 0 3\n2 1 5\n2 3 6\n3 1 7\n4 0 4"
 },
 {
  "id": "matrix-multiply",
  "group": "Arrays and searching",
  "name": "Matrix multiplication",
  "note": "Three loops: n x n x n multiplications.",
  "code": "#include <stdio.h>\n\nint a[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\nint b[3][3] = {{2, 0, 1}, {0, 1, 3}, {1, 1, 0}};\nint c[3][3];\n\nint main() {\n  int i, j, k;\n  for (i = 0; i < 3; i++)\n    for (j = 0; j < 3; j++) {\n      c[i][j] = 0;\n      for (k = 0; k < 3; k++)\n        c[i][j] += a[i][k] * b[k][j];\n    }\n  for (i = 0; i < 3; i++)\n    printf(\"%d %d %d\\n\", c[i][0], c[i][1], c[i][2]);\n  return 0;\n}\n",
  "input": "",
  "out": "5 5 7\n14 11 19\n23 17 31"
 },
 {
  "id": "list-insert",
  "group": "Linked lists",
  "name": "Sorted list: insert",
  "note": "Each number gets its place in the list. Watch how two pointers change and nothing moves.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node {\n  int data;\n  struct node *next;\n};\n\nstruct node *insert(struct node *head, int x) {\n  struct node *n = malloc(sizeof(struct node));\n  struct node *p = head;\n  n->data = x;\n  n->next = NULL;\n  if (head == NULL || x < head->data) {\n    n->next = head;\n    return n;\n  }\n  while (p->next != NULL && p->next->data < x)\n    p = p->next;\n  n->next = p->next;\n  p->next = n;\n  return head;\n}\n\nint main() {\n  struct node *head = NULL, *p;\n  head = insert(head, 30);\n  head = insert(head, 10);\n  head = insert(head, 40);\n  head = insert(head, 20);\n  for (p = head; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "10 20 30 40"
 },
 {
  "id": "list-delete",
  "group": "Linked lists",
  "name": "Delete a node",
  "note": "First the neighbours are connected, then the node is given back with free().",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *push(struct node *head, int x) {\n  struct node *n = malloc(sizeof(struct node));\n  n->data = x;\n  n->next = head;\n  return n;\n}\n\nstruct node *delete(struct node *head, int x) {\n  struct node *p = head, *before = NULL;\n  while (p != NULL && p->data != x) {\n    before = p;\n    p = p->next;\n  }\n  if (p == NULL)\n    return head;\n  if (before == NULL)\n    head = p->next;\n  else\n    before->next = p->next;\n  free(p);\n  return head;\n}\n\nint main() {\n  struct node *head = NULL, *p;\n  int i;\n  for (i = 5; i >= 1; i--)\n    head = push(head, i * 11);\n  head = delete(head, 33);\n  head = delete(head, 11);\n  for (p = head; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n  while (head != NULL)\n    head = delete(head, head->data);\n  return 0;\n}\n",
  "input": "",
  "out": "22 44 55"
 },
 {
  "id": "list-reverse",
  "group": "Linked lists",
  "name": "Reverse a list",
  "note": "Three pointers walk through the list and turn every arrow around.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nint main() {\n  struct node *head = NULL, *before = NULL, *p, *after;\n  int i;\n  for (i = 5; i >= 1; i--) {\n    p = malloc(sizeof(struct node));\n    p->data = i;\n    p->next = head;\n    head = p;\n  }\n  p = head;\n  while (p != NULL) {\n    after = p->next;\n    p->next = before;\n    before = p;\n    p = after;\n  }\n  head = before;\n  for (p = head; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "5 4 3 2 1"
 },
 {
  "id": "list-middle",
  "group": "Linked lists",
  "name": "Find the middle with two pointers",
  "note": "fast takes two steps while slow takes one. When fast is at the end, slow is in the middle.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nint main() {\n  struct node *head = NULL, *slow, *fast, *n;\n  int i;\n  for (i = 7; i >= 1; i--) {\n    n = malloc(sizeof(struct node));\n    n->data = i * 10;\n    n->next = head;\n    head = n;\n  }\n  slow = fast = head;\n  while (fast->next != NULL && fast->next->next != NULL) {\n    slow = slow->next;\n    fast = fast->next->next;\n  }\n  printf(\"middle: %d\\n\", slow->data);\n  return 0;\n}\n",
  "input": "",
  "out": "middle: 40"
 },
 {
  "id": "list-merge",
  "group": "Linked lists",
  "name": "Merge two sorted lists",
  "note": "No new node is made. Only the arrows are set again.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *make(int a[], int n) {\n  struct node *head = NULL;\n  while (n > 0) {\n    struct node *t = malloc(sizeof(struct node));\n    t->data = a[--n];\n    t->next = head;\n    head = t;\n  }\n  return head;\n}\n\nstruct node *merge(struct node *a, struct node *b) {\n  if (a == NULL)\n    return b;\n  if (b == NULL)\n    return a;\n  if (a->data <= b->data) {\n    a->next = merge(a->next, b);\n    return a;\n  }\n  b->next = merge(a, b->next);\n  return b;\n}\n\nint main() {\n  int x[] = {3, 8, 15}, y[] = {5, 9, 20};\n  struct node *a = make(x, 3), *b = make(y, 3), *p;\n  a = merge(a, b);\n  for (p = a; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "3 5 8 9 15 20"
 },
 {
  "id": "list-loop",
  "group": "Linked lists",
  "name": "Does the list have a loop?",
  "note": "Floyd's test: a slow and a fast pointer. If there is a loop, they meet.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nint main() {\n  struct node *head = NULL, *third = NULL, *last, *slow, *fast;\n  int i;\n  for (i = 6; i >= 1; i--) {\n    slow = malloc(sizeof(struct node));\n    slow->data = i;\n    slow->next = head;\n    head = slow;\n    if (i == 6)\n      last = slow;\n    if (i == 3)\n      third = slow;\n  }\n  last->next = third;\n  slow = fast = head;\n  do {\n    slow = slow->next;\n    fast = fast->next->next;\n  } while (slow != fast);\n  printf(\"they meet at %d\\n\", slow->data);\n  return 0;\n}\n",
  "input": "",
  "out": "they meet at 5"
 },
 {
  "id": "circular-list",
  "group": "Linked lists",
  "name": "Circular list: the Josephus game",
  "note": "Seven people stand in a circle. Every third one leaves, until one is left.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nint main() {\n  struct node *last = NULL, *t;\n  int i, k;\n  for (i = 1; i <= 7; i++) {\n    t = malloc(sizeof(struct node));\n    t->data = i;\n    if (last == NULL)\n      t->next = t;\n    else {\n      t->next = last->next;\n      last->next = t;\n    }\n    last = t;\n  }\n  while (last->next != last) {\n    for (k = 1; k < 3; k++)\n      last = last->next;\n    t = last->next;\n    last->next = t->next;\n    printf(\"%d leaves\\n\", t->data);\n    free(t);\n  }\n  printf(\"%d is left\\n\", last->data);\n  free(last);\n  return 0;\n}\n",
  "input": "",
  "out": "3 leaves\n6 leaves\n2 leaves\n7 leaves\n5 leaves\n1 leaves\n4 is left"
 },
 {
  "id": "doubly-list",
  "group": "Linked lists",
  "name": "Doubly linked list",
  "note": "Every node knows both neighbours. An insert changes four pointers, a delete changes two.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node {\n  struct node *prev;\n  int data;\n  struct node *next;\n};\nstruct node *head = NULL, *tail = NULL;\n\nvoid append(int x) {\n  struct node *n = malloc(sizeof(struct node));\n  n->data = x;\n  n->next = NULL;\n  n->prev = tail;\n  if (tail == NULL)\n    head = n;\n  else\n    tail->next = n;\n  tail = n;\n}\n\nvoid insertAfter(struct node *p, int x) {\n  struct node *n = malloc(sizeof(struct node));\n  n->data = x;\n  n->prev = p;\n  n->next = p->next;\n  if (p->next != NULL)\n    p->next->prev = n;\n  else\n    tail = n;\n  p->next = n;\n}\n\nvoid removeNode(struct node *p) {\n  if (p->prev != NULL)\n    p->prev->next = p->next;\n  else\n    head = p->next;\n  if (p->next != NULL)\n    p->next->prev = p->prev;\n  else\n    tail = p->prev;\n  free(p);\n}\n\nint main() {\n  struct node *p;\n  append(10);\n  append(20);\n  append(40);\n  insertAfter(head->next, 30);\n  removeNode(head);\n  for (p = tail; p != NULL; p = p->prev)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "40 30 20"
 },
 {
  "id": "polynomial",
  "group": "Linked lists",
  "name": "Add two polynomials",
  "note": "Each term is a node with coefficient and exponent, the largest exponent first.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct term { int coef, exp; struct term *next; };\n\nstruct term *add(struct term *p, int c, int e) {\n  struct term *t = malloc(sizeof(struct term)), *q = p;\n  t->coef = c;\n  t->exp = e;\n  t->next = NULL;\n  if (p == NULL)\n    return t;\n  while (q->next != NULL)\n    q = q->next;\n  q->next = t;\n  return p;\n}\n\nint main() {\n  struct term *a = NULL, *b = NULL, *c = NULL, *p, *q;\n  a = add(a, 5, 3); a = add(a, 4, 2); a = add(a, 2, 0);\n  b = add(b, 5, 2); b = add(b, 7, 1); b = add(b, 1, 0);\n  p = a;\n  q = b;\n  while (p != NULL || q != NULL) {\n    if (q == NULL || (p != NULL && p->exp > q->exp)) {\n      c = add(c, p->coef, p->exp);\n      p = p->next;\n    } else if (p == NULL || q->exp > p->exp) {\n      c = add(c, q->coef, q->exp);\n      q = q->next;\n    } else {\n      c = add(c, p->coef + q->coef, p->exp);\n      p = p->next;\n      q = q->next;\n    }\n  }\n  for (p = c; p != NULL; p = p->next)\n    printf(\"%dx^%d%s\", p->coef, p->exp, p->next ? \" + \" : \"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "5x^3 + 9x^2 + 7x^1 + 3x^0"
 },
 {
  "id": "stack-array",
  "group": "Stacks and recursion",
  "name": "Stack in an array",
  "note": "push puts a value on top, pop takes the top one. The old value stays in the array, but it no longer counts.",
  "code": "#include <stdio.h>\n#define MAX 6\n\nstruct stack { int item[MAX]; int top; };\n\nint push(struct stack *s, int x) {\n  if (s->top == MAX - 1)\n    return 0;\n  s->item[++s->top] = x;\n  return 1;\n}\n\nint pop(struct stack *s) {\n  if (s->top == -1)\n    return -1;\n  return s->item[s->top--];\n}\n\nint main() {\n  struct stack s;\n  s.top = -1;\n  push(&s, 10);\n  push(&s, 20);\n  push(&s, 30);\n  printf(\"%d\\n\", pop(&s));\n  push(&s, 40);\n  while (s.top >= 0)\n    printf(\"%d\\n\", pop(&s));\n  return 0;\n}\n",
  "input": "",
  "out": "30\n40\n20\n10"
 },
 {
  "id": "stack-list",
  "group": "Stacks and recursion",
  "name": "Stack as a linked list",
  "note": "It is never full. push and pop work at the head of the list.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\nstruct node *top = NULL;\n\nvoid push(int x) {\n  struct node *n = malloc(sizeof(struct node));\n  n->data = x;\n  n->next = top;\n  top = n;\n}\n\nint pop() {\n  struct node *n = top;\n  int x = n->data;\n  top = n->next;\n  free(n);\n  return x;\n}\n\nint main() {\n  push(10);\n  push(20);\n  push(30);\n  printf(\"%d\\n\", pop());\n  push(40);\n  while (top != NULL)\n    printf(\"%d\\n\", pop());\n  return 0;\n}\n",
  "input": "",
  "out": "30\n40\n20\n10"
 },
 {
  "id": "two-stacks",
  "group": "Stacks and recursion",
  "name": "Two stacks in one array",
  "note": "One grows from the left, the other from the right. It is full only when they meet.",
  "code": "#include <stdio.h>\n#define MAX 8\n\nint a[MAX], top1 = -1, top2 = MAX;\n\nvoid push1(int x) {\n  if (top1 + 1 == top2)\n    printf(\"full\\n\");\n  else\n    a[++top1] = x;\n}\n\nvoid push2(int x) {\n  if (top1 + 1 == top2)\n    printf(\"full\\n\");\n  else\n    a[--top2] = x;\n}\n\nint main() {\n  int i;\n  for (i = 1; i <= 5; i++)\n    push1(i);\n  for (i = 91; i <= 94; i++)\n    push2(i);\n  printf(\"%d %d\\n\", a[top1--], a[top2++]);\n  return 0;\n}\n",
  "input": "",
  "out": "full\n5 93"
 },
 {
  "id": "infix-postfix",
  "group": "Stacks and recursion",
  "name": "Infix to postfix",
  "note": "Operators wait on the stack until one of lower rank or a closing bracket comes.",
  "code": "#include <stdio.h>\n#include <ctype.h>\n\nchar stack[50], out[50];\nint top = -1;\n\nint rank(char c) {\n  if (c == '^') return 3;\n  if (c == '*' || c == '/') return 2;\n  if (c == '+' || c == '-') return 1;\n  return 0;\n}\n\nint main() {\n  char in[50];\n  int i, k = 0;\n  scanf(\"%49s\", in);\n  for (i = 0; in[i] != '\\0'; i++) {\n    char c = in[i];\n    if (isalnum(c))\n      out[k++] = c;\n    else if (c == '(')\n      stack[++top] = c;\n    else if (c == ')') {\n      while (stack[top] != '(')\n        out[k++] = stack[top--];\n      top--;\n    } else {\n      while (top >= 0 && (rank(stack[top]) > rank(c) || (rank(stack[top]) == rank(c) && c != '^')))\n        out[k++] = stack[top--];\n      stack[++top] = c;\n    }\n  }\n  while (top >= 0)\n    out[k++] = stack[top--];\n  out[k] = '\\0';\n  printf(\"%s\\n\", out);\n  return 0;\n}\n",
  "input": "(a+b)*c-d/e^f\n",
  "out": "ab+c*def^/-"
 },
 {
  "id": "postfix-eval",
  "group": "Stacks and recursion",
  "name": "Calculate a postfix expression",
  "note": "Numbers go onto the stack. An operator takes the top two and puts the result back.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n#include <ctype.h>\n\nint stack[20], top = -1;\n\nint main() {\n  char t[10];\n  while (scanf(\"%9s\", t) == 1) {\n    if (isdigit(t[0]))\n      stack[++top] = atoi(t);\n    else {\n      int b = stack[top--];\n      int a = stack[top--];\n      int r = 0;\n      switch (t[0]) {\n        case '+': r = a + b; break;\n        case '-': r = a - b; break;\n        case '*': r = a * b; break;\n        case '/': r = a / b; break;\n      }\n      stack[++top] = r;\n    }\n  }\n  printf(\"%d\\n\", stack[top]);\n  return 0;\n}\n",
  "input": "6 2 3 + - 3 8 2 / + *\n",
  "out": "7"
 },
 {
  "id": "brackets",
  "group": "Stacks and recursion",
  "name": "Do the brackets match?",
  "note": "An opening bracket goes onto the stack, a closing one must fit to the top.",
  "code": "#include <stdio.h>\n\nint main() {\n  char s[50], stack[50];\n  int i, top = -1, ok = 1;\n  scanf(\"%49s\", s);\n  for (i = 0; s[i] != '\\0' && ok; i++) {\n    char c = s[i];\n    if (c == '(' || c == '[' || c == '{')\n      stack[++top] = c;\n    else if (c == ')' || c == ']' || c == '}') {\n      char want = c == ')' ? '(' : c == ']' ? '[' : '{';\n      if (top < 0 || stack[top] != want)\n        ok = 0;\n      else\n        top--;\n    }\n  }\n  if (ok && top == -1)\n    printf(\"balanced\\n\");\n  else\n    printf(\"wrong at position %d\\n\", i);\n  return 0;\n}\n",
  "input": "{[a+b]*(c-d)}]\n",
  "out": "wrong at position 14"
 },
 {
  "id": "factorial",
  "group": "Stacks and recursion",
  "name": "Recursion: factorial",
  "note": "Every call waits for the next one. The stack of open calls is what the computer keeps for you.",
  "code": "#include <stdio.h>\n\nint factorial(int n) {\n  if (n <= 1)\n    return 1;\n  return n * factorial(n - 1);\n}\n\nint main() {\n  int f = factorial(5);\n  printf(\"%d\\n\", f);\n  return 0;\n}\n",
  "input": "",
  "out": "120"
 },
 {
  "id": "fibonacci",
  "group": "Stacks and recursion",
  "name": "Recursion: Fibonacci, and why it is slow",
  "note": "See the tab Calls: the same values are worked out again and again.",
  "code": "#include <stdio.h>\n\nint fib(int n) {\n  if (n < 2)\n    return n;\n  return fib(n - 1) + fib(n - 2);\n}\n\nint main() {\n  int n;\n  scanf(\"%d\", &n);\n  printf(\"%d\\n\", fib(n));\n  return 0;\n}\n",
  "input": "5\n",
  "out": "5"
 },
 {
  "id": "hanoi",
  "group": "Stacks and recursion",
  "name": "Towers of Hanoi",
  "note": "n disks need 2^n - 1 moves. Each row of the matrix is one peg.",
  "code": "#include <stdio.h>\n\nint peg[3][20], count[3];\n\nvoid move(int n, int from, int to, int other) {\n  if (n == 0)\n    return;\n  move(n - 1, from, other, to);\n  count[from]--;\n  peg[to][count[to]] = peg[from][count[from]];\n  peg[from][count[from]] = 0;\n  count[to]++;\n  printf(\"disk %d from %c to %c\\n\", n, 'A' + from, 'A' + to);\n  move(n - 1, other, to, from);\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    peg[0][i] = n - i;\n  count[0] = n;\n  move(n, 0, 2, 1);\n  return 0;\n}\n",
  "input": "3\n",
  "out": "disk 1 from A to C\ndisk 2 from A to B\ndisk 1 from C to B\ndisk 3 from A to C\ndisk 1 from B to A\ndisk 2 from B to C\ndisk 1 from A to C"
 },
 {
  "id": "queue-array",
  "group": "Queues",
  "name": "Queue in an array, and its problem",
  "note": "front and rear only move to the right. The queue says full, although places on the left are free.",
  "code": "#include <stdio.h>\n#define MAX 5\n\nint q[MAX], front = 0, rear = -1;\n\nvoid enqueue(int x) {\n  if (rear == MAX - 1)\n    printf(\"full, %d is not added\\n\", x);\n  else\n    q[++rear] = x;\n}\n\nint dequeue() {\n  if (front > rear)\n    return -1;\n  return q[front++];\n}\n\nint main() {\n  int i;\n  for (i = 1; i <= 5; i++)\n    enqueue(i * 10);\n  printf(\"%d\\n\", dequeue());\n  printf(\"%d\\n\", dequeue());\n  enqueue(60);\n  return 0;\n}\n",
  "input": "",
  "out": "10\n20\nfull, 60 is not added"
 },
 {
  "id": "circular-queue",
  "group": "Queues",
  "name": "Circular queue",
  "note": "After the last place comes the first one again: (rear + 1) % MAX.",
  "code": "#include <stdio.h>\n#define MAX 5\n\nint q[MAX], front = 0, count = 0;\n\nint enqueue(int x) {\n  int rear;\n  if (count == MAX)\n    return 0;\n  rear = (front + count) % MAX;\n  q[rear] = x;\n  count++;\n  return 1;\n}\n\nint dequeue() {\n  int x = q[front];\n  q[front] = 0;\n  front = (front + 1) % MAX;\n  count--;\n  return x;\n}\n\nint main() {\n  int i;\n  for (i = 1; i <= 5; i++)\n    enqueue(i * 10);\n  printf(\"%d\\n\", dequeue());\n  printf(\"%d\\n\", dequeue());\n  enqueue(60);\n  enqueue(70);\n  while (count > 0)\n    printf(\"%d \", dequeue());\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "10\n20\n30 40 50 60 70"
 },
 {
  "id": "queue-list",
  "group": "Queues",
  "name": "Queue as a linked list",
  "note": "New ones join at the rear, the oldest leaves at the front.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\nstruct node *front = NULL, *rear = NULL;\n\nvoid enqueue(int x) {\n  struct node *n = malloc(sizeof(struct node));\n  n->data = x;\n  n->next = NULL;\n  if (rear == NULL)\n    front = n;\n  else\n    rear->next = n;\n  rear = n;\n}\n\nint dequeue() {\n  struct node *n = front;\n  int x = n->data;\n  front = n->next;\n  if (front == NULL)\n    rear = NULL;\n  free(n);\n  return x;\n}\n\nint main() {\n  enqueue(10);\n  enqueue(20);\n  enqueue(30);\n  printf(\"%d\\n\", dequeue());\n  enqueue(40);\n  while (front != NULL)\n    printf(\"%d\\n\", dequeue());\n  return 0;\n}\n",
  "input": "",
  "out": "10\n20\n30\n40"
 },
 {
  "id": "deque",
  "group": "Queues",
  "name": "Deque: both ends are open",
  "note": "Insert and delete work at the front and at the rear.",
  "code": "#include <stdio.h>\n#define MAX 7\n\nint d[MAX], front = 0, count = 0;\n\nvoid pushFront(int x) {\n  front = (front + MAX - 1) % MAX;\n  d[front] = x;\n  count++;\n}\n\nvoid pushRear(int x) {\n  d[(front + count) % MAX] = x;\n  count++;\n}\n\nint popFront() {\n  int x = d[front];\n  front = (front + 1) % MAX;\n  count--;\n  return x;\n}\n\nint popRear() {\n  count--;\n  return d[(front + count) % MAX];\n}\n\nint main() {\n  pushRear(10);\n  pushRear(20);\n  pushFront(5);\n  pushFront(1);\n  printf(\"%d\\n\", popRear());\n  printf(\"%d\\n\", popFront());\n  printf(\"%d\\n\", popFront());\n  return 0;\n}\n",
  "input": "",
  "out": "20\n1\n5"
 },
 {
  "id": "priority-queue",
  "group": "Queues",
  "name": "Priority queue as a sorted list",
  "note": "The most urgent one (smallest number) always stands in front.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct job { char name; int prio; struct job *next; };\nstruct job *front = NULL;\n\nvoid add(char name, int prio) {\n  struct job *n = malloc(sizeof(struct job)), **p = &front;\n  n->name = name;\n  n->prio = prio;\n  while (*p != NULL && (*p)->prio <= prio)\n    p = &(*p)->next;\n  n->next = *p;\n  *p = n;\n}\n\nint main() {\n  struct job *t;\n  add('A', 3);\n  add('B', 1);\n  add('C', 2);\n  add('D', 1);\n  while (front != NULL) {\n    t = front;\n    printf(\"%c (%d)\\n\", t->name, t->prio);\n    front = t->next;\n    free(t);\n  }\n  return 0;\n}\n",
  "input": "",
  "out": "B (1)\nD (1)\nC (2)\nA (3)"
 },
 {
  "id": "queue-simulation",
  "group": "Queues",
  "name": "Simulation: one ticket counter",
  "note": "Customers arrive at given minutes, each one needs 3 minutes. The queue tells how long they wait.",
  "code": "#include <stdio.h>\n#define NEED 3\n\nint arrives[6] = {0, 1, 2, 7, 8, 9};\nint queue[6], front = 0, rear = -1;\n\nint main() {\n  int minute, next = 0, busy = 0, waited = 0, served = 0;\n  for (minute = 0; served < 6; minute++) {\n    while (next < 6 && arrives[next] == minute)\n      queue[++rear] = arrives[next++];\n    if (busy > 0)\n      busy--;\n    if (busy == 0 && front <= rear) {\n      waited += minute - queue[front++];\n      served++;\n      busy = NEED;\n    }\n  }\n  printf(\"average waiting time: %.2f minutes\\n\", waited / 6.0);\n  return 0;\n}\n",
  "input": "",
  "out": "average waiting time: 3.00 minutes"
 },
 {
  "id": "bst",
  "group": "Trees",
  "name": "Binary search tree: insert and traverse",
  "note": "Smaller keys go left, larger ones go right. Inorder prints them sorted.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\nstruct node *insert(struct node *root, int key) {\n  if (root == NULL) {\n    root = malloc(sizeof(struct node));\n    root->key = key;\n    root->left = root->right = NULL;\n  } else if (key < root->key)\n    root->left = insert(root->left, key);\n  else\n    root->right = insert(root->right, key);\n  return root;\n}\n\nvoid inorder(struct node *t) {\n  if (t == NULL)\n    return;\n  inorder(t->left);\n  printf(\"%d \", t->key);\n  inorder(t->right);\n}\n\nvoid preorder(struct node *t) {\n  if (t == NULL)\n    return;\n  printf(\"%d \", t->key);\n  preorder(t->left);\n  preorder(t->right);\n}\n\nvoid postorder(struct node *t) {\n  if (t == NULL)\n    return;\n  postorder(t->left);\n  postorder(t->right);\n  printf(\"%d \", t->key);\n}\n\nint main() {\n  int a[] = {50, 30, 70, 20, 40, 60, 80}, i;\n  struct node *root = NULL;\n  for (i = 0; i < 7; i++)\n    root = insert(root, a[i]);\n  inorder(root);\n  printf(\"\\n\");\n  preorder(root);\n  printf(\"\\n\");\n  postorder(root);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "20 30 40 50 60 70 80 \n50 30 20 40 70 60 80 \n20 40 30 60 80 70 50"
 },
 {
  "id": "bst-delete",
  "group": "Trees",
  "name": "Binary search tree: delete",
  "note": "No child, one child, two children. With two, the next larger key takes the place.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\nstruct node *insert(struct node *t, int key) {\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->left = t->right = NULL;\n  } else if (key < t->key)\n    t->left = insert(t->left, key);\n  else\n    t->right = insert(t->right, key);\n  return t;\n}\n\nstruct node *delete(struct node *t, int key) {\n  struct node *s;\n  if (t == NULL)\n    return NULL;\n  if (key < t->key)\n    t->left = delete(t->left, key);\n  else if (key > t->key)\n    t->right = delete(t->right, key);\n  else if (t->left != NULL && t->right != NULL) {\n    s = t->right;\n    while (s->left != NULL)\n      s = s->left;\n    t->key = s->key;\n    t->right = delete(t->right, s->key);\n  } else {\n    s = t->left != NULL ? t->left : t->right;\n    free(t);\n    return s;\n  }\n  return t;\n}\n\nvoid inorder(struct node *t) {\n  if (t != NULL) {\n    inorder(t->left);\n    printf(\"%d \", t->key);\n    inorder(t->right);\n  }\n}\n\nint main() {\n  int a[] = {50, 30, 70, 20, 40, 60, 80, 65}, i;\n  struct node *root = NULL;\n  for (i = 0; i < 8; i++)\n    root = insert(root, a[i]);\n  root = delete(root, 20);\n  root = delete(root, 30);\n  root = delete(root, 50);\n  inorder(root);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "40 60 65 70 80"
 },
 {
  "id": "tree-stack",
  "group": "Trees",
  "name": "Inorder without recursion",
  "note": "The program keeps its own stack of pointers, as recursion would do it.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { char data; struct node *left, *right; };\n\nstruct node *make(char c, struct node *l, struct node *r) {\n  struct node *t = malloc(sizeof(struct node));\n  t->data = c;\n  t->left = l;\n  t->right = r;\n  return t;\n}\n\nint main() {\n  struct node *root, *t, *stack[10];\n  int top = -1;\n  root = make('A', make('B', make('D', NULL, NULL), make('E', NULL, NULL)), make('C', NULL, make('F', NULL, NULL)));\n  t = root;\n  while (t != NULL || top >= 0) {\n    while (t != NULL) {\n      stack[++top] = t;\n      t = t->left;\n    }\n    t = stack[top--];\n    printf(\"%c \", t->data);\n    t = t->right;\n  }\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "D B E A C F"
 },
 {
  "id": "level-order",
  "group": "Trees",
  "name": "Level order with a queue",
  "note": "Each node that leaves the queue puts its children at the end.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *left, *right; };\n\nstruct node *make(int x) {\n  struct node *t = malloc(sizeof(struct node));\n  t->data = x;\n  t->left = t->right = NULL;\n  return t;\n}\n\nint main() {\n  struct node *root = make(1), *queue[10], *t;\n  int front = 0, rear = -1;\n  root->left = make(2);\n  root->right = make(3);\n  root->left->left = make(4);\n  root->left->right = make(5);\n  root->right->right = make(6);\n  queue[++rear] = root;\n  while (front <= rear) {\n    t = queue[front++];\n    printf(\"%d \", t->data);\n    if (t->left != NULL)\n      queue[++rear] = t->left;\n    if (t->right != NULL)\n      queue[++rear] = t->right;\n  }\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "1 2 3 4 5 6"
 },
 {
  "id": "expression-tree",
  "group": "Trees",
  "name": "Expression tree from postfix",
  "note": "A letter or number becomes a leaf. An operator takes the last two trees as children.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n#include <ctype.h>\n\nstruct node { char data; struct node *left, *right; };\n\nint value(struct node *t) {\n  int a, b;\n  if (t->left == NULL)\n    return t->data - '0';\n  a = value(t->left);\n  b = value(t->right);\n  switch (t->data) {\n    case '+': return a + b;\n    case '-': return a - b;\n    case '*': return a * b;\n  }\n  return a / b;\n}\n\nvoid infix(struct node *t) {\n  if (t->left == NULL) {\n    printf(\"%c\", t->data);\n    return;\n  }\n  printf(\"(\");\n  infix(t->left);\n  printf(\"%c\", t->data);\n  infix(t->right);\n  printf(\")\");\n}\n\nint main() {\n  char s[30];\n  struct node *stack[15], *t;\n  int i, top = -1;\n  scanf(\"%29s\", s);\n  for (i = 0; s[i] != '\\0'; i++) {\n    t = malloc(sizeof(struct node));\n    t->data = s[i];\n    t->left = t->right = NULL;\n    if (!isdigit(s[i])) {\n      t->right = stack[top--];\n      t->left = stack[top--];\n    }\n    stack[++top] = t;\n  }\n  infix(stack[0]);\n  printf(\" = %d\\n\", value(stack[0]));\n  return 0;\n}\n",
  "input": "34+52-*\n",
  "out": "((3+4)*(5-2)) = 21"
 },
 {
  "id": "tree-from-traversals",
  "group": "Trees",
  "name": "Build a tree from inorder and preorder",
  "note": "The first of the preorder is the root. The inorder tells what lies left and right of it.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { char data; struct node *left, *right; };\nchar pre[] = \"ABDECF\", in[] = \"DBEAFC\";\nint next = 0;\n\nstruct node *build(int low, int high) {\n  struct node *t;\n  int i;\n  if (low > high)\n    return NULL;\n  t = malloc(sizeof(struct node));\n  t->data = pre[next++];\n  t->left = t->right = NULL;\n  for (i = low; in[i] != t->data; i++)\n    ;\n  t->left = build(low, i - 1);\n  t->right = build(i + 1, high);\n  return t;\n}\n\nvoid postorder(struct node *t) {\n  if (t == NULL)\n    return;\n  postorder(t->left);\n  postorder(t->right);\n  printf(\"%c\", t->data);\n}\n\nint main() {\n  struct node *root = build(0, 5);\n  postorder(root);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "DEBFCA"
 },
 {
  "id": "threaded-tree",
  "group": "Trees",
  "name": "Threaded binary tree",
  "note": "Empty right pointers show the next node in inorder. So the walk needs no stack.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data, thread; struct node *left, *right; };\n\nstruct node *insert(struct node *root, int x) {\n  struct node *n = malloc(sizeof(struct node)), *t = root;\n  n->data = x;\n  n->left = NULL;\n  n->right = NULL;\n  n->thread = 1;\n  if (root == NULL)\n    return n;\n  for (;;) {\n    if (x < t->data) {\n      if (t->left == NULL) {\n        n->right = t;\n        t->left = n;\n        return root;\n      }\n      t = t->left;\n    } else {\n      if (t->thread) {\n        n->right = t->right;\n        t->right = n;\n        t->thread = 0;\n        return root;\n      }\n      t = t->right;\n    }\n  }\n}\n\nint main() {\n  int a[] = {40, 20, 60, 10, 30, 50}, i;\n  struct node *root = NULL, *t;\n  for (i = 0; i < 6; i++)\n    root = insert(root, a[i]);\n  t = root;\n  while (t->left != NULL)\n    t = t->left;\n  while (t != NULL) {\n    printf(\"%d \", t->data);\n    if (t->thread)\n      t = t->right;\n    else {\n      t = t->right;\n      while (t->left != NULL)\n        t = t->left;\n    }\n  }\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "10 20 30 40 50 60"
 },
 {
  "id": "forest",
  "group": "Trees",
  "name": "A forest as a binary tree",
  "note": "Each node has its first child and its next sibling. So any tree fits into two pointers.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { char name; struct node *child, *sibling; };\n\nstruct node *make(char c) {\n  struct node *t = malloc(sizeof(struct node));\n  t->name = c;\n  t->child = t->sibling = NULL;\n  return t;\n}\n\nvoid add(struct node *parent, struct node *c) {\n  struct node *p = parent->child;\n  if (p == NULL) {\n    parent->child = c;\n    return;\n  }\n  while (p->sibling != NULL)\n    p = p->sibling;\n  p->sibling = c;\n}\n\nvoid show(struct node *t, int depth) {\n  for (; t != NULL; t = t->sibling) {\n    printf(\"%*s%c\\n\", depth * 2, \"\", t->name);\n    show(t->child, depth + 1);\n  }\n}\n\nint main() {\n  struct node *a = make('A'), *b = make('B'), *g = make('G');\n  add(a, b);\n  add(a, make('C'));\n  add(a, make('D'));\n  add(b, make('E'));\n  add(b, make('F'));\n  a->sibling = g;\n  add(g, make('H'));\n  show(a, 0);\n  return 0;\n}\n",
  "input": "",
  "out": "A\n  B\n    E\n    F\n  C\n  D\nG\n  H"
 },
 {
  "id": "avl",
  "group": "Trees",
  "name": "AVL tree with rotations",
  "note": "When one side gets two levels higher, a rotation puts it right again.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key, h; struct node *left, *right; };\n\nint height(struct node *t) { return t == NULL ? 0 : t->h; }\n\nvoid update(struct node *t) {\n  int l = height(t->left), r = height(t->right);\n  t->h = (l > r ? l : r) + 1;\n}\n\nstruct node *rotateRight(struct node *y) {\n  struct node *x = y->left;\n  y->left = x->right;\n  x->right = y;\n  update(y);\n  update(x);\n  return x;\n}\n\nstruct node *rotateLeft(struct node *x) {\n  struct node *y = x->right;\n  x->right = y->left;\n  y->left = x;\n  update(x);\n  update(y);\n  return y;\n}\n\nstruct node *insert(struct node *t, int key) {\n  int balance;\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->h = 1;\n    t->left = t->right = NULL;\n    return t;\n  }\n  if (key < t->key)\n    t->left = insert(t->left, key);\n  else\n    t->right = insert(t->right, key);\n  update(t);\n  balance = height(t->left) - height(t->right);\n  if (balance > 1) {\n    if (key > t->left->key) {\n      printf(\"%d: left, then \", t->left->key);\n      t->left = rotateLeft(t->left);\n    }\n    printf(\"rotate right at %d\\n\", t->key);\n    return rotateRight(t);\n  }\n  if (balance < -1) {\n    if (key < t->right->key) {\n      printf(\"%d: right, then \", t->right->key);\n      t->right = rotateRight(t->right);\n    }\n    printf(\"rotate left at %d\\n\", t->key);\n    return rotateLeft(t);\n  }\n  return t;\n}\n\nint main() {\n  int a[] = {10, 20, 30, 40, 50, 25}, i;\n  struct node *root = NULL;\n  for (i = 0; i < 6; i++)\n    root = insert(root, a[i]);\n  printf(\"root %d, height %d\\n\", root->key, root->h);\n  return 0;\n}\n",
  "input": "",
  "out": "rotate left at 10\nrotate left at 30\n40: right, then rotate left at 20\nroot 30, height 3"
 },
 {
  "id": "red-black",
  "group": "Trees",
  "name": "Red-black tree",
  "note": "A red node never has a red child, and all ways down have the same number of black nodes. This short version is the left-leaning one by Sedgewick.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n#define BLACK 0\n#define RED 1\n\nstruct node { int key, color; struct node *left, *right; };\n\nint isRed(struct node *t) { return t != NULL && t->color == RED; }\n\nstruct node *rotateLeft(struct node *t) {\n  struct node *x = t->right;\n  t->right = x->left;\n  x->left = t;\n  x->color = t->color;\n  t->color = RED;\n  return x;\n}\n\nstruct node *rotateRight(struct node *t) {\n  struct node *x = t->left;\n  t->left = x->right;\n  x->right = t;\n  x->color = t->color;\n  t->color = RED;\n  return x;\n}\n\nstruct node *insert(struct node *t, int key) {\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->color = RED;\n    t->left = t->right = NULL;\n    return t;\n  }\n  if (key < t->key)\n    t->left = insert(t->left, key);\n  else\n    t->right = insert(t->right, key);\n  if (isRed(t->right) && !isRed(t->left))\n    t = rotateLeft(t);\n  if (isRed(t->left) && isRed(t->left->left))\n    t = rotateRight(t);\n  if (isRed(t->left) && isRed(t->right)) {\n    t->color = RED;\n    t->left->color = BLACK;\n    t->right->color = BLACK;\n  }\n  return t;\n}\n\nvoid show(struct node *t) {\n  if (t == NULL)\n    return;\n  show(t->left);\n  printf(\"%d%c \", t->key, t->color == RED ? 'r' : 'b');\n  show(t->right);\n}\n\nint main() {\n  int a[] = {10, 20, 30, 40, 50, 60, 70}, i;\n  struct node *root = NULL;\n  for (i = 0; i < 7; i++) {\n    root = insert(root, a[i]);\n    root->color = BLACK;\n  }\n  show(root);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "10b 20b 30b 40b 50b 60b 70b"
 },
 {
  "id": "b-tree",
  "group": "Trees",
  "name": "B-tree: insert and split",
  "note": "Every node holds up to 3 keys. A full node is split and its middle key goes up.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n#define MAX 3\n\nstruct node { int key[MAX]; int n; struct node *child[MAX + 1]; };\n\nstruct node *make() {\n  struct node *t = calloc(1, sizeof(struct node));\n  return t;\n}\n\nvoid split(struct node *p, int i) {\n  struct node *full = p->child[i], *right = make();\n  int j;\n  right->n = 1;\n  right->key[0] = full->key[2];\n  right->child[0] = full->child[2];\n  right->child[1] = full->child[3];\n  full->child[2] = full->child[3] = NULL;\n  full->n = 1;\n  for (j = p->n; j > i; j--) {\n    p->key[j] = p->key[j - 1];\n    p->child[j + 1] = p->child[j];\n  }\n  p->key[i] = full->key[1];\n  p->child[i + 1] = right;\n  p->n++;\n  full->key[1] = full->key[2] = 0;\n}\n\nstruct node *insert(struct node *root, int k) {\n  struct node *t = root;\n  int i;\n  if (t->n == MAX) {\n    root = make();\n    root->child[0] = t;\n    split(root, 0);\n    t = root;\n  }\n  while (t->child[0] != NULL) {\n    for (i = 0; i < t->n && k > t->key[i]; i++)\n      ;\n    if (t->child[i]->n == MAX) {\n      split(t, i);\n      if (k > t->key[i])\n        i++;\n    }\n    t = t->child[i];\n  }\n  for (i = t->n; i > 0 && t->key[i - 1] > k; i--)\n    t->key[i] = t->key[i - 1];\n  t->key[i] = k;\n  t->n++;\n  return root;\n}\n\nvoid show(struct node *t) {\n  int i;\n  for (i = 0; i <= t->n; i++) {\n    if (t->child[i] != NULL)\n      show(t->child[i]);\n    if (i < t->n)\n      printf(\"%d \", t->key[i]);\n  }\n}\n\nint main() {\n  int a[] = {10, 20, 30, 40, 50, 60, 70, 80, 25}, i;\n  struct node *root = make();\n  for (i = 0; i < 9; i++)\n    root = insert(root, a[i]);\n  show(root);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "10 20 25 30 40 50 60 70 80"
 },
 {
  "id": "trie",
  "group": "Trees",
  "name": "Trie: a tree with many ways",
  "note": "One level for each letter. Words with the same beginning share their nodes.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n#define LETTERS 5\n\nstruct node { int end; struct node *next[LETTERS]; };\n\nint main() {\n  char *words[] = {\"bad\", \"bed\", \"be\", \"ad\"}, *w;\n  struct node *root = calloc(1, sizeof(struct node)), *t;\n  int i;\n  for (i = 0; i < 4; i++) {\n    t = root;\n    for (w = words[i]; *w; w++) {\n      if (t->next[*w - 'a'] == NULL)\n        t->next[*w - 'a'] = calloc(1, sizeof(struct node));\n      t = t->next[*w - 'a'];\n    }\n    t->end = 1;\n  }\n  t = root;\n  for (w = \"bed\"; *w && t != NULL; w++)\n    t = t->next[*w - 'a'];\n  printf(\"bed is %s\\n\", t != NULL && t->end ? \"in the trie\" : \"missing\");\n  return 0;\n}\n",
  "input": "",
  "out": "bed is in the trie"
 },
 {
  "id": "heap",
  "group": "Trees",
  "name": "Binary heap as a priority queue",
  "note": "The largest stands in front. The children of i are 2i + 1 and 2i + 2. An array is enough for the tree.",
  "code": "#include <stdio.h>\n#define MAX 10\n\nint heap[MAX], size = 0;\n\nvoid push(int x) {\n  int i = size++, t;\n  heap[i] = x;\n  while (i > 0 && heap[(i - 1) / 2] < heap[i]) {\n    t = heap[i];\n    heap[i] = heap[(i - 1) / 2];\n    heap[(i - 1) / 2] = t;\n    i = (i - 1) / 2;\n  }\n}\n\nint pop() {\n  int x = heap[0], i = 0, c, t;\n  heap[0] = heap[--size];\n  heap[size] = 0;\n  while ((c = 2 * i + 1) < size) {\n    if (c + 1 < size && heap[c + 1] > heap[c])\n      c++;\n    if (heap[i] >= heap[c])\n      break;\n    t = heap[i];\n    heap[i] = heap[c];\n    heap[c] = t;\n    i = c;\n  }\n  return x;\n}\n\nint main() {\n  int a[] = {20, 35, 10, 50, 40, 15}, i;\n  for (i = 0; i < 6; i++)\n    push(a[i]);\n  while (size > 0)\n    printf(\"%d \", pop());\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "50 40 35 20 15 10"
 },
 {
  "id": "graph-list",
  "group": "Graphs",
  "name": "Adjacency list",
  "note": "An array of lists: for each node the list of its neighbours.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n#define V 5\n\nstruct node { int to; struct node *next; };\nstruct node *adj[V];\n\nvoid edge(int a, int b) {\n  struct node *n = malloc(sizeof(struct node));\n  n->to = b;\n  n->next = adj[a];\n  adj[a] = n;\n}\n\nint main() {\n  int e[][2] = {{0, 1}, {0, 4}, {1, 2}, {1, 3}, {1, 4}, {2, 3}, {3, 4}}, i;\n  struct node *p;\n  for (i = 0; i < 7; i++) {\n    edge(e[i][0], e[i][1]);\n    edge(e[i][1], e[i][0]);\n  }\n  for (i = 0; i < V; i++) {\n    printf(\"%d:\", i);\n    for (p = adj[i]; p != NULL; p = p->next)\n      printf(\" %d\", p->to);\n    printf(\"\\n\");\n  }\n  return 0;\n}\n",
  "input": "",
  "out": "0: 4 1\n1: 4 3 2 0\n2: 3 1\n3: 4 2 1\n4: 3 1 0"
 },
 {
  "id": "bfs",
  "group": "Graphs",
  "name": "Breadth-first search",
  "note": "A queue: first all neighbours, then their neighbours.",
  "code": "#include <stdio.h>\n#define V 7\n\nint graph[V][V], visited[V], queue[V], front = 0, rear = -1;\n\nint main() {\n  int e[][2] = {{0, 1}, {0, 2}, {1, 3}, {1, 4}, {2, 5}, {4, 6}, {5, 6}}, i, u, v;\n  for (i = 0; i < 7; i++)\n    graph[e[i][0]][e[i][1]] = graph[e[i][1]][e[i][0]] = 1;\n  queue[++rear] = 0;\n  visited[0] = 1;\n  while (front <= rear) {\n    u = queue[front++];\n    printf(\"%d \", u);\n    for (v = 0; v < V; v++)\n      if (graph[u][v] && !visited[v]) {\n        visited[v] = 1;\n        queue[++rear] = v;\n      }\n  }\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "0 1 2 3 4 5 6"
 },
 {
  "id": "dfs",
  "group": "Graphs",
  "name": "Depth-first search",
  "note": "Goes on as far as it can, then comes back. The stack is the recursion.",
  "code": "#include <stdio.h>\n#define V 7\n\nint graph[V][V], visited[V];\n\nvoid dfs(int u) {\n  int v;\n  visited[u] = 1;\n  printf(\"%d \", u);\n  for (v = 0; v < V; v++)\n    if (graph[u][v] && !visited[v])\n      dfs(v);\n}\n\nint main() {\n  int e[][2] = {{0, 1}, {0, 2}, {1, 3}, {1, 4}, {2, 5}, {4, 6}, {5, 6}}, i;\n  for (i = 0; i < 7; i++)\n    graph[e[i][0]][e[i][1]] = graph[e[i][1]][e[i][0]] = 1;\n  dfs(0);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "0 1 3 4 6 5 2"
 },
 {
  "id": "topological",
  "group": "Graphs",
  "name": "Topological sort",
  "note": "Which course can be taken now? One without open conditions (indegree 0).",
  "code": "#include <stdio.h>\n#define V 6\n\nint graph[V][V], indegree[V], queue[V], front = 0, rear = -1;\n\nint main() {\n  int e[][2] = {{5, 2}, {5, 0}, {4, 0}, {4, 1}, {2, 3}, {3, 1}}, i, u, v;\n  for (i = 0; i < 6; i++) {\n    graph[e[i][0]][e[i][1]] = 1;\n    indegree[e[i][1]]++;\n  }\n  for (v = 0; v < V; v++)\n    if (indegree[v] == 0)\n      queue[++rear] = v;\n  while (front <= rear) {\n    u = queue[front++];\n    printf(\"%d \", u);\n    for (v = 0; v < V; v++)\n      if (graph[u][v] && --indegree[v] == 0)\n        queue[++rear] = v;\n  }\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "4 5 0 2 3 1"
 },
 {
  "id": "kruskal",
  "group": "Graphs",
  "name": "Kruskal's minimum spanning tree",
  "note": "Takes the cheapest edge that makes no circle. parent[] shows which nodes are already connected.",
  "code": "#include <stdio.h>\n#define V 6\n#define E 9\n\nstruct edge { int u, v, w; };\nint parent[V];\n\nint find(int x) {\n  while (parent[x] != x)\n    x = parent[x];\n  return x;\n}\n\nint main() {\n  struct edge e[E] = {{0, 1, 4}, {0, 2, 4}, {1, 2, 2}, {2, 3, 3}, {2, 5, 2}, {2, 4, 4}, {3, 4, 3}, {5, 4, 3}, {3, 5, 6}}, t;\n  int i, j, a, b, cost = 0;\n  for (i = 1; i < E; i++) {\n    t = e[i];\n    for (j = i - 1; j >= 0 && e[j].w > t.w; j--)\n      e[j + 1] = e[j];\n    e[j + 1] = t;\n  }\n  for (i = 0; i < V; i++)\n    parent[i] = i;\n  for (i = 0; i < E; i++) {\n    a = find(e[i].u);\n    b = find(e[i].v);\n    if (a != b) {\n      parent[a] = b;\n      cost += e[i].w;\n      printf(\"%d - %d  %d\\n\", e[i].u, e[i].v, e[i].w);\n    }\n  }\n  printf(\"cost %d\\n\", cost);\n  return 0;\n}\n",
  "input": "",
  "out": "1 - 2  2\n2 - 5  2\n2 - 3  3\n3 - 4  3\n0 - 1  4\ncost 14"
 },
 {
  "id": "prim",
  "group": "Graphs",
  "name": "Prim's minimum spanning tree",
  "note": "The tree grows from node 0. key[] is the cheapest edge from the tree to each node.",
  "code": "#include <stdio.h>\n#define V 5\n#define INF 999\n\nint graph[V][V] = {{0, 2, 0, 6, 0}, {2, 0, 3, 8, 5}, {0, 3, 0, 0, 7}, {6, 8, 0, 0, 9}, {0, 5, 7, 9, 0}};\nint key[V], from[V], done[V];\n\nint main() {\n  int i, k, u, v, cost = 0;\n  for (i = 0; i < V; i++)\n    key[i] = INF;\n  key[0] = 0;\n  from[0] = -1;\n  for (k = 0; k < V; k++) {\n    u = -1;\n    for (i = 0; i < V; i++)\n      if (!done[i] && (u == -1 || key[i] < key[u]))\n        u = i;\n    done[u] = 1;\n    cost += key[u];\n    for (v = 0; v < V; v++)\n      if (graph[u][v] && !done[v] && graph[u][v] < key[v]) {\n        key[v] = graph[u][v];\n        from[v] = u;\n      }\n  }\n  for (i = 1; i < V; i++)\n    printf(\"%d - %d  %d\\n\", from[i], i, key[i]);\n  printf(\"cost %d\\n\", cost);\n  return 0;\n}\n",
  "input": "",
  "out": "0 - 1  2\n1 - 2  3\n0 - 3  6\n1 - 4  5\ncost 16"
 },
 {
  "id": "dijkstra",
  "group": "Graphs",
  "name": "Dijkstra: shortest paths from one node",
  "note": "The nearest node that is not done is final. Then its neighbours may get a shorter way. No negative weights.",
  "code": "#include <stdio.h>\n#define V 6\n#define INF 999\n\nint graph[V][V] = {{0, 4, 2, 0, 0, 0}, {4, 0, 1, 5, 0, 0}, {2, 1, 0, 8, 10, 0},\n                   {0, 5, 8, 0, 2, 6}, {0, 0, 10, 2, 0, 3}, {0, 0, 0, 6, 3, 0}};\nint dist[V], done[V];\n\nint main() {\n  int i, k, u, v;\n  for (i = 0; i < V; i++)\n    dist[i] = INF;\n  dist[0] = 0;\n  for (k = 0; k < V; k++) {\n    u = -1;\n    for (i = 0; i < V; i++)\n      if (!done[i] && (u == -1 || dist[i] < dist[u]))\n        u = i;\n    done[u] = 1;\n    for (v = 0; v < V; v++)\n      if (graph[u][v] && dist[u] + graph[u][v] < dist[v])\n        dist[v] = dist[u] + graph[u][v];\n  }\n  for (i = 0; i < V; i++)\n    printf(\"0 to %d: %d\\n\", i, dist[i]);\n  return 0;\n}\n",
  "input": "",
  "out": "0 to 0: 0\n0 to 1: 3\n0 to 2: 2\n0 to 3: 8\n0 to 4: 10\n0 to 5: 13"
 },
 {
  "id": "bellman-ford",
  "group": "Graphs",
  "name": "Bellman-Ford: negative weights allowed",
  "note": "Goes over all edges V - 1 times. If something still gets shorter after that, there is a negative circle.",
  "code": "#include <stdio.h>\n#define V 5\n#define E 8\n#define INF 999\n\nstruct edge { int u, v, w; } e[E] = {{0, 1, -1}, {0, 2, 4}, {1, 2, 3}, {1, 3, 2}, {1, 4, 2}, {3, 2, 5}, {3, 1, 1}, {4, 3, -3}};\nint dist[V];\n\nint main() {\n  int i, k;\n  for (i = 1; i < V; i++)\n    dist[i] = INF;\n  for (k = 1; k < V; k++)\n    for (i = 0; i < E; i++)\n      if (dist[e[i].u] != INF && dist[e[i].u] + e[i].w < dist[e[i].v])\n        dist[e[i].v] = dist[e[i].u] + e[i].w;\n  for (i = 0; i < E; i++)\n    if (dist[e[i].u] + e[i].w < dist[e[i].v])\n      printf(\"negative circle\\n\");\n  for (i = 0; i < V; i++)\n    printf(\"%d \", dist[i]);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "0 -1 2 -2 1"
 },
 {
  "id": "floyd-warshall",
  "group": "Graphs",
  "name": "Floyd-Warshall: all pairs",
  "note": "For every k: is the way from i to j shorter through k?",
  "code": "#include <stdio.h>\n#define V 4\n#define INF 999\n\nint d[V][V] = {{0, 3, INF, 7}, {8, 0, 2, INF}, {5, INF, 0, 1}, {2, INF, INF, 0}};\n\nint main() {\n  int i, j, k;\n  for (k = 0; k < V; k++)\n    for (i = 0; i < V; i++)\n      for (j = 0; j < V; j++)\n        if (d[i][k] + d[k][j] < d[i][j])\n          d[i][j] = d[i][k] + d[k][j];\n  for (i = 0; i < V; i++)\n    printf(\"%d %d %d %d\\n\", d[i][0], d[i][1], d[i][2], d[i][3]);\n  return 0;\n}\n",
  "input": "",
  "out": "0 3 5 6\n5 0 2 3\n3 6 0 1\n2 5 7 0"
 },
 {
  "id": "bubble-sort",
  "group": "Sorting",
  "name": "Bubble sort",
  "note": "Neighbours in the wrong order change places. After each round the largest one is at the end.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int n, i, j, t, swapped;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  for (i = 0; i < n - 1; i++) {\n    swapped = 0;\n    for (j = 0; j < n - 1 - i; j++)\n      if (a[j] > a[j + 1]) {\n        t = a[j];\n        a[j] = a[j + 1];\n        a[j + 1] = t;\n        swapped = 1;\n      }\n    if (!swapped)\n      break;\n  }\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n",
  "input": "7\n64 34 25 12 22 11 90\n",
  "out": "11 12 22 25 34 64 90"
 },
 {
  "id": "selection-sort",
  "group": "Sorting",
  "name": "Selection sort",
  "note": "Looks for the smallest of the rest and puts it in front. Few writes, but always the same number of comparisons.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int n, i, j, min, t;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  for (i = 0; i < n - 1; i++) {\n    min = i;\n    for (j = i + 1; j < n; j++)\n      if (a[j] < a[min])\n        min = j;\n    t = a[i];\n    a[i] = a[min];\n    a[min] = t;\n  }\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n",
  "input": "7\n64 34 25 12 22 11 90\n",
  "out": "11 12 22 25 34 64 90"
 },
 {
  "id": "insertion-sort",
  "group": "Sorting",
  "name": "Insertion sort",
  "note": "As with playing cards: the left part is sorted, the next one is put into its place. Very fast if nearly sorted.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int n, i, j, x;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  for (i = 1; i < n; i++) {\n    x = a[i];\n    for (j = i - 1; j >= 0 && a[j] > x; j--)\n      a[j + 1] = a[j];\n    a[j + 1] = x;\n  }\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n",
  "input": "7\n64 34 25 12 22 11 90\n",
  "out": "11 12 22 25 34 64 90"
 },
 {
  "id": "shell-sort",
  "group": "Sorting",
  "name": "Shell sort",
  "note": "Insertion sort with large jumps first. The gap becomes smaller until it is 1.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int n, i, j, gap, x;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  for (gap = n / 2; gap > 0; gap /= 2)\n    for (i = gap; i < n; i++) {\n      x = a[i];\n      for (j = i - gap; j >= 0 && a[j] > x; j -= gap)\n        a[j + gap] = a[j];\n      a[j + gap] = x;\n    }\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n",
  "input": "8\n35 33 42 10 14 19 27 44\n",
  "out": "10 14 19 27 33 35 42 44"
 },
 {
  "id": "merge-sort",
  "group": "Sorting",
  "name": "Merge sort",
  "note": "Halves are sorted by the same function, then merged. Always n log n, but it needs a second array.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint *a, *b;\n\nvoid merge(int low, int mid, int high) {\n  int i = low, j = mid + 1, k = low;\n  while (i <= mid && j <= high)\n    if (a[i] <= a[j])\n      b[k++] = a[i++];\n    else\n      b[k++] = a[j++];\n  while (i <= mid)\n    b[k++] = a[i++];\n  while (j <= high)\n    b[k++] = a[j++];\n  for (k = low; k <= high; k++)\n    a[k] = b[k];\n}\n\nvoid sort(int low, int high) {\n  int mid;\n  if (low >= high)\n    return;\n  mid = (low + high) / 2;\n  sort(low, mid);\n  sort(mid + 1, high);\n  merge(low, mid, high);\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  a = malloc(n * sizeof(int));\n  b = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  sort(0, n - 1);\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  free(b);\n  return 0;\n}\n",
  "input": "7\n38 27 43 3 9 82 10\n",
  "out": "3 9 10 27 38 43 82"
 },
 {
  "id": "quick-sort",
  "group": "Sorting",
  "name": "Quick sort",
  "note": "The last element is the pivot. Smaller ones go left, the pivot gets its final place. Try sorted input with \"How does it grow?\".",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid swap(int *x, int *y) {\n  int t = *x;\n  *x = *y;\n  *y = t;\n}\n\nint partition(int a[], int low, int high) {\n  int pivot = a[high], i = low, j;\n  for (j = low; j < high; j++)\n    if (a[j] < pivot)\n      swap(&a[i++], &a[j]);\n  swap(&a[i], &a[high]);\n  return i;\n}\n\nvoid sort(int a[], int low, int high) {\n  int p;\n  if (low < high) {\n    p = partition(a, low, high);\n    sort(a, low, p - 1);\n    sort(a, p + 1, high);\n  }\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  sort(a, 0, n - 1);\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n",
  "input": "8\n50 23 9 18 61 32 70 40\n",
  "out": "9 18 23 32 40 50 61 70"
 },
 {
  "id": "heap-sort",
  "group": "Sorting",
  "name": "Heap sort",
  "note": "First the array becomes a heap. Then the largest goes to the end, again and again.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid sink(int a[], int n, int i) {\n  int big, t;\n  for (;;) {\n    big = i;\n    if (2 * i + 1 < n && a[2 * i + 1] > a[big])\n      big = 2 * i + 1;\n    if (2 * i + 2 < n && a[2 * i + 2] > a[big])\n      big = 2 * i + 2;\n    if (big == i)\n      return;\n    t = a[i];\n    a[i] = a[big];\n    a[big] = t;\n    i = big;\n  }\n}\n\nint main() {\n  int n, i, t;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  for (i = n / 2 - 1; i >= 0; i--)\n    sink(a, n, i);\n  for (i = n - 1; i > 0; i--) {\n    t = a[0];\n    a[0] = a[i];\n    a[i] = t;\n    sink(a, i, 0);\n  }\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n",
  "input": "7\n12 11 13 5 6 7 20\n",
  "out": "5 6 7 11 12 13 20"
 },
 {
  "id": "radix-sort",
  "group": "Sorting",
  "name": "Radix sort",
  "note": "Sorts by the last digit, then the one before it. No element is ever compared with another.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int n, i, d, max = 0, count[10];\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int)), *b = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++) {\n    scanf(\"%d\", &a[i]);\n    if (a[i] > max)\n      max = a[i];\n  }\n  for (d = 1; max / d > 0; d *= 10) {\n    for (i = 0; i < 10; i++)\n      count[i] = 0;\n    for (i = 0; i < n; i++)\n      count[a[i] / d % 10]++;\n    for (i = 1; i < 10; i++)\n      count[i] += count[i - 1];\n    for (i = n - 1; i >= 0; i--)\n      b[--count[a[i] / d % 10]] = a[i];\n    for (i = 0; i < n; i++)\n      a[i] = b[i];\n  }\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  free(b);\n  return 0;\n}\n",
  "input": "8\n170 45 75 90 802 24 2 66\n",
  "out": "2 24 45 66 75 90 170 802"
 },
 {
  "id": "hash-chain",
  "group": "Hashing",
  "name": "Hash table with chains",
  "note": "Keys with the same remainder hang in the same list.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n#define SIZE 7\n\nstruct node { int key; struct node *next; };\nstruct node *table[SIZE];\n\nvoid insert(int key) {\n  int h = key % SIZE;\n  struct node *n = malloc(sizeof(struct node));\n  n->key = key;\n  n->next = table[h];\n  table[h] = n;\n}\n\nint search(int key) {\n  struct node *p = table[key % SIZE];\n  int looks = 1;\n  while (p != NULL && p->key != key) {\n    p = p->next;\n    looks++;\n  }\n  printf(\"%d: %s after %d looks\\n\", key, p ? \"found\" : \"missing\", looks);\n  return p != NULL;\n}\n\nint main() {\n  int k[] = {50, 700, 76, 85, 92, 73, 101}, i;\n  for (i = 0; i < 7; i++)\n    insert(k[i]);\n  search(85);\n  search(99);\n  return 0;\n}\n",
  "input": "",
  "out": "85: found after 2 looks\n99: missing after 4 looks"
 },
 {
  "id": "hash-probe",
  "group": "Hashing",
  "name": "Hash table with linear probing",
  "note": "If the place is taken, the next one is tried. Groups of full places grow together (clustering).",
  "code": "#include <stdio.h>\n#define SIZE 11\n\nint table[SIZE], probes = 0;\n\nvoid insert(int key) {\n  int h = key % SIZE;\n  probes++;\n  while (table[h] != 0) {\n    h = (h + 1) % SIZE;\n    probes++;\n  }\n  table[h] = key;\n}\n\nint main() {\n  int k[] = {23, 45, 12, 37, 34, 56, 78}, i;\n  for (i = 0; i < 7; i++)\n    insert(k[i]);\n  for (i = 0; i < SIZE; i++)\n    printf(\"%d \", table[i]);\n  printf(\"\\n%d probes\\n\", probes);\n  return 0;\n}\n",
  "input": "",
  "out": "0 23 45 12 37 34 56 78 0 0 0 \n25 probes"
 },
 {
  "id": "max-min",
  "group": "Divide and conquer",
  "name": "Largest and smallest together",
  "note": "Divide and conquer needs about 3n/2 comparisons, two loops need 2n.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint *a;\n\nvoid maxmin(int low, int high, int *max, int *min) {\n  int mid, max2, min2;\n  if (low == high)\n    *max = *min = a[low];\n  else if (low == high - 1) {\n    if (a[low] < a[high]) {\n      *max = a[high];\n      *min = a[low];\n    } else {\n      *max = a[low];\n      *min = a[high];\n    }\n  } else {\n    mid = (low + high) / 2;\n    maxmin(low, mid, max, min);\n    maxmin(mid + 1, high, &max2, &min2);\n    if (max2 > *max)\n      *max = max2;\n    if (min2 < *min)\n      *min = min2;\n  }\n}\n\nint main() {\n  int n, i, max, min;\n  scanf(\"%d\", &n);\n  a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  maxmin(0, n - 1, &max, &min);\n  printf(\"%d %d\\n\", max, min);\n  free(a);\n  return 0;\n}\n",
  "input": "8\n22 13 -5 -8 15 60 17 31\n",
  "out": "60 -8"
 },
 {
  "id": "strassen",
  "group": "Divide and conquer",
  "name": "Strassen's matrix multiplication",
  "note": "Seven products of halves in place of eight. For large n that is n^2.81 and not n^3.",
  "code": "#include <stdio.h>\n#define N 4\n\nint calls = 0;\n\nvoid multiply(int n, int a[][N], int b[][N], int c[][N]) {\n  int x[7][N][N], y[7][N][N], p[7][N][N], h = n / 2, i, j;\n  calls++;\n  if (n == 1) {\n    c[0][0] = a[0][0] * b[0][0];\n    return;\n  }\n  for (i = 0; i < h; i++)\n    for (j = 0; j < h; j++) {\n      int a11 = a[i][j], a12 = a[i][j + h], a21 = a[i + h][j], a22 = a[i + h][j + h];\n      int b11 = b[i][j], b12 = b[i][j + h], b21 = b[i + h][j], b22 = b[i + h][j + h];\n      x[0][i][j] = a11 + a22; y[0][i][j] = b11 + b22;\n      x[1][i][j] = a21 + a22; y[1][i][j] = b11;\n      x[2][i][j] = a11;       y[2][i][j] = b12 - b22;\n      x[3][i][j] = a22;       y[3][i][j] = b21 - b11;\n      x[4][i][j] = a11 + a12; y[4][i][j] = b22;\n      x[5][i][j] = a21 - a11; y[5][i][j] = b11 + b12;\n      x[6][i][j] = a12 - a22; y[6][i][j] = b21 + b22;\n    }\n  for (i = 0; i < 7; i++)\n    multiply(h, x[i], y[i], p[i]);\n  for (i = 0; i < h; i++)\n    for (j = 0; j < h; j++) {\n      c[i][j] = p[0][i][j] + p[3][i][j] - p[4][i][j] + p[6][i][j];\n      c[i][j + h] = p[2][i][j] + p[4][i][j];\n      c[i + h][j] = p[1][i][j] + p[3][i][j];\n      c[i + h][j + h] = p[0][i][j] - p[1][i][j] + p[2][i][j] + p[5][i][j];\n    }\n}\n\nint main() {\n  int a[N][N] = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 1, 2, 3}, {4, 5, 6, 7}};\n  int b[N][N] = {{1, 0, 2, 1}, {0, 1, 1, 2}, {2, 1, 0, 1}, {1, 2, 1, 0}};\n  int c[N][N], i, j;\n  multiply(N, a, b, c);\n  for (i = 0; i < N; i++) {\n    for (j = 0; j < N; j++)\n      printf(\"%d \", c[i][j]);\n    printf(\"\\n\");\n  }\n  printf(\"%d calls\\n\", calls);\n  return 0;\n}\n",
  "input": "",
  "out": "11 13 8 8 \n27 29 24 24 \n16 9 22 13 \n23 25 20 20 \n57 calls"
 },
 {
  "id": "huffman",
  "group": "Greedy",
  "name": "Huffman coding",
  "note": "The two rarest trees become one, until a single tree is left. Rare letters get long codes.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int freq; char c; struct node *left, *right; };\nstruct node *t[10];\nint n = 6;\n\nstruct node *takeSmallest() {\n  int i, m = 0;\n  struct node *x;\n  for (i = 1; i < n; i++)\n    if (t[i]->freq < t[m]->freq)\n      m = i;\n  x = t[m];\n  n--;\n  for (i = m; i < n; i++)\n    t[i] = t[i + 1];\n  t[n] = NULL;\n  return x;\n}\n\nvoid codes(struct node *x, char s[], int len) {\n  if (x->left == NULL) {\n    s[len] = '\\0';\n    printf(\"%c %s\\n\", x->c, s);\n    return;\n  }\n  s[len] = '0';\n  codes(x->left, s, len + 1);\n  s[len] = '1';\n  codes(x->right, s, len + 1);\n}\n\nint main() {\n  char c[] = \"abcdef\", s[10];\n  int f[] = {45, 13, 12, 16, 9, 5}, i;\n  struct node *x;\n  for (i = 0; i < 6; i++) {\n    t[i] = calloc(1, sizeof(struct node));\n    t[i]->c = c[i];\n    t[i]->freq = f[i];\n  }\n  while (n > 1) {\n    x = malloc(sizeof(struct node));\n    x->c = '-';\n    x->left = takeSmallest();\n    x->right = takeSmallest();\n    x->freq = x->left->freq + x->right->freq;\n    t[n++] = x;\n  }\n  codes(t[0], s, 0);\n  return 0;\n}\n",
  "input": "",
  "out": "a 0\nc 100\nb 101\nf 1100\ne 1101\nd 111"
 },
 {
  "id": "optimal-merge",
  "group": "Greedy",
  "name": "Optimal merge pattern",
  "note": "Which files should be merged first? Always the two shortest.",
  "code": "#include <stdio.h>\n\nint size[] = {20, 30, 10, 5, 30}, n = 5;\n\nint takeSmallest() {\n  int i, m = 0, x;\n  for (i = 1; i < n; i++)\n    if (size[i] < size[m])\n      m = i;\n  x = size[m];\n  size[m] = size[--n];\n  size[n] = 0;\n  return x;\n}\n\nint main() {\n  int a, b, moves = 0;\n  while (n > 1) {\n    a = takeSmallest();\n    b = takeSmallest();\n    printf(\"%d + %d = %d\\n\", a, b, a + b);\n    moves += a + b;\n    size[n++] = a + b;\n  }\n  printf(\"%d record moves\\n\", moves);\n  return 0;\n}\n",
  "input": "",
  "out": "5 + 10 = 15\n15 + 20 = 35\n30 + 30 = 60\n35 + 60 = 95\n205 record moves"
 },
 {
  "id": "knapsack-greedy",
  "group": "Greedy",
  "name": "Fractional knapsack",
  "note": "The best profit for each kilogram comes first. Of the last thing a part is taken.",
  "code": "#include <stdio.h>\n\nstruct item { int profit, weight; float part; };\n\nint main() {\n  struct item a[] = {{25, 18, 0}, {24, 15, 0}, {15, 10, 0}}, t;\n  int n = 3, room = 20, i, j;\n  float total = 0;\n  for (i = 0; i < n - 1; i++)\n    for (j = 0; j < n - 1 - i; j++)\n      if (a[j].profit * a[j + 1].weight < a[j + 1].profit * a[j].weight) {\n        t = a[j];\n        a[j] = a[j + 1];\n        a[j + 1] = t;\n      }\n  for (i = 0; i < n && room > 0; i++) {\n    if (a[i].weight <= room)\n      a[i].part = 1;\n    else\n      a[i].part = (float)room / a[i].weight;\n    room -= a[i].part * a[i].weight;\n    total += a[i].part * a[i].profit;\n  }\n  for (i = 0; i < n; i++)\n    printf(\"weight %d, profit %d: %.2f\\n\", a[i].weight, a[i].profit, a[i].part);\n  printf(\"profit %.2f\\n\", total);\n  return 0;\n}\n",
  "input": "",
  "out": "weight 15, profit 24: 1.00\nweight 10, profit 15: 0.50\nweight 18, profit 25: 0.00\nprofit 31.50"
 },
 {
  "id": "job-sequencing",
  "group": "Greedy",
  "name": "Job sequencing with deadlines",
  "note": "The best paid job first, as late as its deadline allows.",
  "code": "#include <stdio.h>\n\nstruct job { char id; int deadline, profit; };\n\nint main() {\n  struct job j[] = {{'a', 2, 100}, {'c', 2, 27}, {'d', 1, 25}, {'b', 1, 19}, {'e', 3, 15}};\n  char slot[4] = {'-', '-', '-', '-'};\n  int i, k, total = 0;\n  for (i = 0; i < 5; i++)\n    for (k = j[i].deadline; k >= 1; k--)\n      if (slot[k] == '-') {\n        slot[k] = j[i].id;\n        total += j[i].profit;\n        break;\n      }\n  printf(\"%c %c %c, profit %d\\n\", slot[1], slot[2], slot[3], total);\n  return 0;\n}\n",
  "input": "",
  "out": "c a e, profit 142"
 },
 {
  "id": "knapsack-dp",
  "group": "Dynamic programming",
  "name": "0/1 knapsack",
  "note": "best[i][w]: the best profit with the first i things and room w. Each cell looks at two cells above it.",
  "code": "#include <stdio.h>\n#define N 4\n#define W 8\n\nint profit[N + 1] = {0, 1, 2, 5, 6}, weight[N + 1] = {0, 2, 3, 4, 5};\nint best[N + 1][W + 1];\n\nint main() {\n  int i, w;\n  for (i = 1; i <= N; i++)\n    for (w = 0; w <= W; w++) {\n      best[i][w] = best[i - 1][w];\n      if (weight[i] <= w && best[i - 1][w - weight[i]] + profit[i] > best[i][w])\n        best[i][w] = best[i - 1][w - weight[i]] + profit[i];\n    }\n  printf(\"profit %d, things:\", best[N][W]);\n  w = W;\n  for (i = N; i > 0; i--)\n    if (best[i][w] != best[i - 1][w]) {\n      printf(\" %d\", i);\n      w -= weight[i];\n    }\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "profit 8, things: 4 2"
 },
 {
  "id": "lcs",
  "group": "Dynamic programming",
  "name": "Longest common subsequence",
  "note": "If the letters are equal: the cell diagonally above plus one. If not: the larger of above and left.",
  "code": "#include <stdio.h>\n#include <string.h>\n\nchar x[] = \"ABCBDAB\", y[] = \"BDCABA\", out[8];\nint c[8][7];\n\nint main() {\n  int m = strlen(x), n = strlen(y), i, j, k;\n  for (i = 1; i <= m; i++)\n    for (j = 1; j <= n; j++)\n      if (x[i - 1] == y[j - 1])\n        c[i][j] = c[i - 1][j - 1] + 1;\n      else\n        c[i][j] = c[i - 1][j] >= c[i][j - 1] ? c[i - 1][j] : c[i][j - 1];\n  k = c[m][n];\n  i = m;\n  j = n;\n  while (k > 0)\n    if (x[i - 1] == y[j - 1]) {\n      out[--k] = x[i - 1];\n      i--;\n      j--;\n    } else if (c[i - 1][j] >= c[i][j - 1])\n      i--;\n    else\n      j--;\n  printf(\"%s, length %d\\n\", out, c[m][n]);\n  return 0;\n}\n",
  "input": "",
  "out": "BCBA, length 4"
 },
 {
  "id": "matrix-chain",
  "group": "Dynamic programming",
  "name": "Matrix chain multiplication",
  "note": "Where should the brackets be? m[i][j] is the smallest number of multiplications for the matrices i to j.",
  "code": "#include <stdio.h>\n#define N 4\n\nint p[N + 1] = {5, 4, 6, 2, 7}, m[N + 1][N + 1], split[N + 1][N + 1];\n\nvoid show(int i, int j) {\n  if (i == j) {\n    printf(\"A%d\", i);\n    return;\n  }\n  printf(\"(\");\n  show(i, split[i][j]);\n  show(split[i][j] + 1, j);\n  printf(\")\");\n}\n\nint main() {\n  int len, i, j, k, q;\n  for (len = 2; len <= N; len++)\n    for (i = 1; i <= N - len + 1; i++) {\n      j = i + len - 1;\n      m[i][j] = 1000000;\n      for (k = i; k < j; k++) {\n        q = m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j];\n        if (q < m[i][j]) {\n          m[i][j] = q;\n          split[i][j] = k;\n        }\n      }\n    }\n  show(1, N);\n  printf(\" %d\\n\", m[1][N]);\n  return 0;\n}\n",
  "input": "",
  "out": "((A1(A2A3))A4) 158"
 },
 {
  "id": "multistage",
  "group": "Dynamic programming",
  "name": "Multistage graph",
  "note": "From the end to the start: the cheapest way from each node to the target.",
  "code": "#include <stdio.h>\n#define V 8\n#define INF 999\n\nint c[V][V], cost[V], next[V];\n\nint main() {\n  int e[][3] = {{0, 1, 1}, {0, 2, 2}, {0, 3, 5}, {1, 4, 4}, {1, 5, 11}, {2, 4, 9}, {2, 5, 5}, {2, 6, 16}, {3, 6, 2}, {4, 7, 18}, {5, 7, 13}, {6, 7, 2}};\n  int i, j;\n  for (i = 0; i < 12; i++)\n    c[e[i][0]][e[i][1]] = e[i][2];\n  cost[V - 1] = 0;\n  for (i = V - 2; i >= 0; i--) {\n    cost[i] = INF;\n    for (j = i + 1; j < V; j++)\n      if (c[i][j] && c[i][j] + cost[j] < cost[i]) {\n        cost[i] = c[i][j] + cost[j];\n        next[i] = j;\n      }\n  }\n  printf(\"0\");\n  for (i = 0; i != V - 1; i = next[i])\n    printf(\" -> %d\", next[i]);\n  printf(\", cost %d\\n\", cost[0]);\n  return 0;\n}\n",
  "input": "",
  "out": "0 -> 3 -> 6 -> 7, cost 9"
 },
 {
  "id": "reliability",
  "group": "Dynamic programming",
  "name": "Reliability design",
  "note": "How many copies of each device can we buy, so that the whole chain works most often?",
  "code": "#include <stdio.h>\n#define ROOM 105\n\nint cost[3] = {30, 15, 20};\nfloat r[3] = {0.9, 0.8, 0.5}, best = 0;\nint m[3], bestM[3];\n\nvoid choose(int i, int left, float so_far) {\n  float fail = 1;\n  int k, rest = 0, j;\n  if (i == 3) {\n    if (so_far > best) {\n      best = so_far;\n      for (k = 0; k < 3; k++)\n        bestM[k] = m[k];\n    }\n    return;\n  }\n  for (j = i + 1; j < 3; j++)\n    rest += cost[j];\n  for (k = 1; k * cost[i] + rest <= left; k++) {\n    fail *= 1 - r[i];\n    m[i] = k;\n    choose(i + 1, left - k * cost[i], so_far * (1 - fail));\n  }\n}\n\nint main() {\n  choose(0, ROOM, 1);\n  printf(\"%d %d %d copies, reliability %.3f\\n\", bestM[0], bestM[1], bestM[2], best);\n  return 0;\n}\n",
  "input": "",
  "out": "1 2 2 copies, reliability 0.648"
 },
 {
  "id": "fib-memo",
  "group": "Dynamic programming",
  "name": "Fibonacci with a memory",
  "note": "Compare the tab Calls with plain recursion: each value is worked out only once.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint *known;\n\nint fib(int n) {\n  if (n < 2)\n    return n;\n  if (known[n] == 0)\n    known[n] = fib(n - 1) + fib(n - 2);\n  return known[n];\n}\n\nint main() {\n  int n;\n  scanf(\"%d\", &n);\n  known = calloc(n + 1, sizeof(int));\n  printf(\"%d\\n\", fib(n));\n  free(known);\n  return 0;\n}\n",
  "input": "7\n",
  "out": "13"
 },
 {
  "id": "queens",
  "group": "Backtracking",
  "name": "N queens",
  "note": "One queen for each row. If no column is free, go one row back and move that queen on.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n#define MAX 20\n\nchar board[MAX][MAX];\nint n, tries = 0;\n\nint safe(int row, int col) {\n  int i;\n  for (i = 1; i <= row; i++) {\n    if (board[row - i][col] == 'Q')\n      return 0;\n    if (col - i >= 0 && board[row - i][col - i] == 'Q')\n      return 0;\n    if (col + i < n && board[row - i][col + i] == 'Q')\n      return 0;\n  }\n  return 1;\n}\n\nint place(int row) {\n  int col;\n  if (row == n)\n    return 1;\n  for (col = 0; col < n; col++) {\n    tries++;\n    if (safe(row, col)) {\n      board[row][col] = 'Q';\n      if (place(row + 1))\n        return 1;\n      board[row][col] = '.';\n    }\n  }\n  return 0;\n}\n\nint main() {\n  int i, j;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    for (j = 0; j < n; j++)\n      board[i][j] = '.';\n  if (place(0))\n    for (i = 0; i < n; i++)\n      printf(\"%.*s\\n\", n, board[i]);\n  else\n    printf(\"no solution\\n\");\n  printf(\"%d tries\\n\", tries);\n  return 0;\n}\n",
  "input": "5\n",
  "out": "Q....\n..Q..\n....Q\n.Q...\n...Q.\n15 tries"
 },
 {
  "id": "hamiltonian",
  "group": "Backtracking",
  "name": "Hamiltonian cycle",
  "note": "A round trip that visits every node once. If it gets stuck, the last node is taken back.",
  "code": "#include <stdio.h>\n#define V 5\n\nint graph[V][V] = {{0, 1, 0, 1, 0}, {1, 0, 1, 1, 1}, {0, 1, 0, 0, 1}, {1, 1, 0, 0, 1}, {0, 1, 1, 1, 0}};\nint path[V], visited[V];\n\nint go(int k) {\n  int v;\n  if (k == V)\n    return graph[path[k - 1]][path[0]];\n  for (v = 1; v < V; v++)\n    if (!visited[v] && graph[path[k - 1]][v]) {\n      path[k] = v;\n      visited[v] = 1;\n      if (go(k + 1))\n        return 1;\n      visited[v] = 0;\n      path[k] = -1;\n    }\n  return 0;\n}\n\nint main() {\n  int i;\n  visited[0] = 1;\n  if (go(1)) {\n    for (i = 0; i < V; i++)\n      printf(\"%d \", path[i]);\n    printf(\"%d\\n\", path[0]);\n  } else\n    printf(\"no cycle\\n\");\n  return 0;\n}\n",
  "input": "",
  "out": "0 1 2 4 3 0"
 },
 {
  "id": "colouring",
  "group": "Backtracking",
  "name": "Graph colouring",
  "note": "Neighbours must have different colours. With three colours it works here, with two it doesn't.",
  "code": "#include <stdio.h>\n#define V 5\n\nint graph[V][V] = {{0, 1, 1, 0, 0}, {1, 0, 1, 1, 0}, {1, 1, 0, 1, 0}, {0, 1, 1, 0, 1}, {0, 0, 0, 1, 0}};\nint color[V], m;\n\nint ok(int v, int c) {\n  int i;\n  for (i = 0; i < V; i++)\n    if (graph[v][i] && color[i] == c)\n      return 0;\n  return 1;\n}\n\nint paint(int v) {\n  int c;\n  if (v == V)\n    return 1;\n  for (c = 1; c <= m; c++)\n    if (ok(v, c)) {\n      color[v] = c;\n      if (paint(v + 1))\n        return 1;\n      color[v] = 0;\n    }\n  return 0;\n}\n\nint main() {\n  int i;\n  scanf(\"%d\", &m);\n  if (paint(0))\n    for (i = 0; i < V; i++)\n      printf(\"node %d: colour %d\\n\", i, color[i]);\n  else\n    printf(\"%d colours are not enough\\n\", m);\n  return 0;\n}\n",
  "input": "3\n",
  "out": "node 0: colour 1\nnode 1: colour 2\nnode 2: colour 3\nnode 3: colour 1\nnode 4: colour 2"
 },
 {
  "id": "subset-sum",
  "group": "Backtracking",
  "name": "Sum of subsets",
  "note": "Each number is taken or left out. A branch ends when the sum gets too large.",
  "code": "#include <stdio.h>\n#define N 5\n\nint w[N] = {5, 10, 12, 13, 15}, taken[N], target = 30;\n\nvoid go(int i, int sum) {\n  int k;\n  if (sum == target) {\n    for (k = 0; k < i; k++)\n      if (taken[k])\n        printf(\"%d \", w[k]);\n    printf(\"\\n\");\n    return;\n  }\n  if (i == N || sum > target)\n    return;\n  taken[i] = 1;\n  go(i + 1, sum + w[i]);\n  taken[i] = 0;\n  go(i + 1, sum);\n}\n\nint main() {\n  go(0, 0);\n  return 0;\n}\n",
  "input": "",
  "out": "5 10 15 \n5 12 13"
 },
 {
  "id": "tsp",
  "group": "Branch and bound",
  "name": "Travelling salesman",
  "note": "A tour that is already longer than the best one is cut off. Count the visits with and without this test.",
  "code": "#include <stdio.h>\n#define V 4\n#define INF 9999\n\nint cost[V][V] = {{0, 10, 15, 20}, {10, 0, 35, 25}, {15, 35, 0, 30}, {20, 25, 30, 0}};\nint path[V + 1], bestPath[V + 1], visited[V], best = INF, visits = 0;\n\nvoid go(int k, int length) {\n  int v, i;\n  visits++;\n  if (length >= best)\n    return;\n  if (k == V) {\n    length += cost[path[V - 1]][0];\n    if (length < best) {\n      best = length;\n      for (i = 0; i < V; i++)\n        bestPath[i] = path[i];\n    }\n    return;\n  }\n  for (v = 1; v < V; v++)\n    if (!visited[v]) {\n      visited[v] = 1;\n      path[k] = v;\n      go(k + 1, length + cost[path[k - 1]][v]);\n      visited[v] = 0;\n    }\n}\n\nint main() {\n  int i;\n  visited[0] = 1;\n  go(1, 0);\n  for (i = 0; i <= V; i++)\n    printf(\"%d \", bestPath[i]);\n  printf(\"\\ncost %d, %d visits\\n\", best, visits);\n  return 0;\n}\n",
  "input": "",
  "out": "0 1 3 2 0 \ncost 80, 16 visits"
 },
 {
  "id": "array-reverse",
  "group": "Write it yourself",
  "name": "Reverse an array",
  "note": "Turn the array around without a second array.",
  "hint": "Change the first with the last, then go one step inside from both ends.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid reverse(int a[], int n) {\n  int i, j, t;\n  for (i = 0, j = n - 1; i < j; i++, j--) {\n    t = a[i];\n    a[i] = a[j];\n    a[j] = t;\n  }\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  reverse(a, n);\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n",
  "input": "5\n1 2 3 4 5\n",
  "out": "5 4 3 2 1"
 },
 {
  "id": "first-index",
  "group": "Write it yourself",
  "name": "Binary search: the first of equal ones",
  "note": "The array is sorted, but values can be there several times. Give the index of the first x, or -1. It must stay a binary search.",
  "hint": "When a[mid] == x, remember mid and go on searching in the left half.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint first(int a[], int n, int x) {\n  int low = 0, high = n - 1, mid, at = -1;\n  while (low <= high) {\n    mid = (low + high) / 2;\n    if (a[mid] == x)\n      at = mid;\n    if (a[mid] < x)\n      low = mid + 1;\n    else\n      high = mid - 1;\n  }\n  return at;\n}\n\nint main() {\n  int n, i, x;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  scanf(\"%d\", &x);\n  printf(\"%d\\n\", first(a, n, x));\n  free(a);\n  return 0;\n}\n",
  "input": "8\n2 4 4 4 7 9 9 12\n4\n",
  "out": "1"
 },
 {
  "id": "merge-arrays",
  "group": "Write it yourself",
  "name": "Merge two sorted arrays",
  "note": "a and b are sorted. Fill c with all numbers, sorted, in one pass.",
  "hint": "Compare a[i] with b[j] and take the smaller one. At the end take what is left.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int a[50], b[50], c[100], n, m, i, j, k;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  scanf(\"%d\", &m);\n  for (j = 0; j < m; j++)\n    scanf(\"%d\", &b[j]);\n  i = j = k = 0;\n  while (i < n || j < m)\n    if (j == m || (i < n && a[i] <= b[j]))\n      c[k++] = a[i++];\n    else\n      c[k++] = b[j++];\n\n  for (i = 0; i < k; i++)\n    printf(\"%d \", c[i]);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "3\n1 5 9\n4\n2 3 6 10\n",
  "out": "1 2 3 5 6 9 10"
 },
 {
  "id": "list-append",
  "group": "Write it yourself",
  "name": "Add at the end",
  "note": "Write append(): a new node with x comes after the last one. The list can also be empty.",
  "hint": "For an empty list the new node is the head. Otherwise walk until p->next is NULL.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nstruct node *append(struct node *head, int x) {\n  struct node *t = malloc(sizeof(struct node)), *p = head;\n  t->data = x;\n  t->next = NULL;\n  if (head == NULL)\n    return t;\n  while (p->next != NULL)\n    p = p->next;\n  p->next = t;\n  return head;\n}\n\nint main() {\n  int n, x;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  scanf(\"%d\", &x);\n  head = append(head, x);\n  show(head);\n  return 0;\n}\n",
  "input": "3\n1 2 3\n9\n",
  "out": "1 2 3 9"
 },
 {
  "id": "list-insert-bug",
  "group": "Find the mistake",
  "name": "The lost list",
  "note": "insertAfter() should put x behind the node p. But a part of the list disappears. Run it, press the red ! on the time line, and correct the order.",
  "hint": "Before p->next is overwritten, somebody must still know the old p->next.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nvoid insertAfter(struct node *p, int x) {\n  struct node *t = malloc(sizeof(struct node));\n  t->data = x;\n  t->next = p->next;\n  p->next = t;\n}\n\nint main() {\n  int n, x;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  scanf(\"%d\", &x);\n  insertAfter(head, x);\n  show(head);\n  return 0;\n}\n",
  "input": "4\n10 20 30 40\n25\n",
  "out": "10 25 20 30 40",
  "start": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nvoid insertAfter(struct node *p, int x) {\n  struct node *t = malloc(sizeof(struct node));\n  t->data = x;\n  p->next = t;\n  t->next = NULL;\n}\n\nint main() {\n  int n, x;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  scanf(\"%d\", &x);\n  insertAfter(head, x);\n  show(head);\n  return 0;\n}\n"
 },
 {
  "id": "list-remove-all",
  "group": "Write it yourself",
  "name": "Remove every x",
  "note": "Remove all nodes with the value x, also at the head and several in a row. Give their memory back.",
  "hint": "A pointer to the pointer makes it easy: struct node **p = &head. If (*p)->data == x, let *p skip the node.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nvoid freeAll(struct node *p) {\n  struct node *next;\n  for (; p != NULL; p = next) {\n    next = p->next;\n    free(p);\n  }\n}\n\nstruct node *removeAll(struct node *head, int x) {\n  struct node **p = &head, *t;\n  while (*p != NULL)\n    if ((*p)->data == x) {\n      t = *p;\n      *p = t->next;\n      free(t);\n    } else\n      p = &(*p)->next;\n  return head;\n}\n\nint main() {\n  int n, x;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  scanf(\"%d\", &x);\n  head = removeAll(head, x);\n  show(head);\n  freeAll(head);\n  return 0;\n}\n",
  "input": "6\n5 1 5 5 2 5\n5\n",
  "out": "1 2"
 },
 {
  "id": "list-reverse-fn",
  "group": "Write it yourself",
  "name": "Reverse a list",
  "note": "Turn all arrows around. Make no new nodes.",
  "hint": "Three pointers: before, p and after. Save p->next first.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nstruct node *reverse(struct node *head) {\n  struct node *before = NULL, *after;\n  while (head != NULL) {\n    after = head->next;\n    head->next = before;\n    before = head;\n    head = after;\n  }\n  return before;\n}\n\nint main() {\n  int n;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  head = reverse(head);\n  show(head);\n  return 0;\n}\n",
  "input": "4\n1 2 3 4\n",
  "out": "4 3 2 1"
 },
 {
  "id": "list-from-end",
  "group": "Write it yourself",
  "name": "The k-th node from the end",
  "note": "Print the k-th value counted from the end, in one walk through the list. k = 1 is the last one.",
  "hint": "Send one pointer k nodes ahead. Then move both until the first is at the end.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nint fromEnd(struct node *head, int k) {\n  struct node *ahead = head;\n  while (k-- > 0)\n    ahead = ahead->next;\n  while (ahead != NULL) {\n    ahead = ahead->next;\n    head = head->next;\n  }\n  return head->data;\n}\n\nint main() {\n  int n, k;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  scanf(\"%d\", &k);\n  printf(\"%d\\n\", fromEnd(head, k));\n  return 0;\n}\n",
  "input": "5\n10 20 30 40 50\n2\n",
  "out": "40"
 },
 {
  "id": "doubly-bug",
  "group": "Find the mistake",
  "name": "One arrow is wrong",
  "note": "A node is removed from a doubly linked list. Forwards all is well, backwards not. Look at the arrows in the picture.",
  "hint": "Two arrows go around the removed node: one to the right and one to the left.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { struct node *prev; int data; struct node *next; };\n\nint main() {\n  struct node *head = NULL, *tail = NULL, *t, *p;\n  int n, x;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    t->prev = tail;\n    if (tail != NULL)\n      tail->next = t;\n    else\n      head = t;\n    tail = t;\n  }\n  scanf(\"%d\", &x);\n  for (p = head; p->data != x; p = p->next)\n    ;\n  p->prev->next = p->next;\n  p->next->prev = p->prev;\n  for (t = head; t != NULL; t = t->next)\n    printf(\"%d \", t->data);\n  printf(\"\\n\");\n  for (t = tail; t != NULL; t = t->prev)\n    printf(\"%d \", t->data);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "4\n1 2 3 4\n3\n",
  "out": "1 2 4 \n4 2 1",
  "start": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { struct node *prev; int data; struct node *next; };\n\nint main() {\n  struct node *head = NULL, *tail = NULL, *t, *p;\n  int n, x;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    t->prev = tail;\n    if (tail != NULL)\n      tail->next = t;\n    else\n      head = t;\n    tail = t;\n  }\n  scanf(\"%d\", &x);\n  for (p = head; p->data != x; p = p->next)\n    ;\n  p->prev->next = p->next;\n  for (t = head; t != NULL; t = t->next)\n    printf(\"%d \", t->data);\n  printf(\"\\n\");\n  for (t = tail; t != NULL; t = t->prev)\n    printf(\"%d \", t->data);\n  printf(\"\\n\");\n  return 0;\n}\n"
 },
 {
  "id": "list-free-bug",
  "group": "Find the mistake",
  "name": "Used after free()",
  "note": "The loop should give all nodes back. But it looks into a node that is already gone.",
  "hint": "Save p->next in a variable before free(p).",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nint main() {\n  int n, count = 0;\n  scanf(\"%d\", &n);\n  struct node *p = readList(n), *next;\n  while (p != NULL) {\n    next = p->next;\n    free(p);\n    count++;\n    p = next;\n  }\n  next = p;\n  printf(\"%d nodes given back\\n\", count);\n  return next != NULL;\n}\n",
  "input": "3\n1 2 3\n",
  "out": "3 nodes given back",
  "start": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nint main() {\n  int n, count = 0;\n  scanf(\"%d\", &n);\n  struct node *p = readList(n), *next;\n  while (p != NULL) {\n    free(p);\n    count++;\n    p = p->next;\n  }\n  next = p;\n  printf(\"%d nodes given back\\n\", count);\n  return next != NULL;\n}\n"
 },
 {
  "id": "next-greater",
  "group": "Write it yourself",
  "name": "The next larger number",
  "note": "For each number print the next larger one to its right, or -1. A stack does it in one pass.",
  "hint": "Keep the indexes that still wait on the stack. A new number answers all smaller ones on top.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int n, i, top = -1;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  int *stack = malloc(n * sizeof(int)), *answer = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    answer[i] = -1;\n  for (i = 0; i < n; i++) {\n    while (top >= 0 && a[stack[top]] < a[i])\n      answer[stack[top--]] = a[i];\n    stack[++top] = i;\n  }\n  for (i = 0; i < n; i++)\n    printf(\"%d \", answer[i]);\n  printf(\"\\n\");\n  free(a);\n  free(stack);\n  free(answer);\n  return top > n;\n}\n",
  "input": "5\n4 5 2 25 7\n",
  "out": "5 25 25 -1 -1"
 },
 {
  "id": "prefix-eval",
  "group": "Write it yourself",
  "name": "Calculate a prefix expression",
  "note": "The operator stands before its two values: \"- * 5 6 7\" is 5 * 6 - 7. Read the parts, go through them from the right and use a stack. Only + - * are used.",
  "hint": "From right to left, the first value that is popped is the left one.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  char part[20][8];\n  int n, i, a, b, stack[20], top = -1;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%7s\", part[i]);\n  for (i = n - 1; i >= 0; i--)\n    if (part[i][0] >= '0' && part[i][0] <= '9')\n      stack[++top] = atoi(part[i]);\n    else {\n      a = stack[top--];\n      b = stack[top--];\n      stack[++top] = part[i][0] == '+' ? a + b : part[i][0] == '-' ? a - b : a * b;\n    }\n  printf(\"%d\\n\", stack[top]);\n  return 0;\n}\n",
  "input": "5\n- * 5 6 7\n",
  "out": "23"
 },
 {
  "id": "queue-two-stacks",
  "group": "Write it yourself",
  "name": "A queue from two stacks",
  "note": "put() works. Write get(): the oldest number must come out first. Only push and pop of the two stacks are allowed.",
  "hint": "If the stack \"out\" is empty, move everything from \"in\" to \"out\". That turns the order around.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct stack { int item[50]; int top; };\nstruct stack in = {{0}, -1}, out = {{0}, -1};\n\nvoid push(struct stack *s, int x) { s->item[++s->top] = x; }\nint pop(struct stack *s) { return s->item[s->top--]; }\n\nvoid put(int x) { push(&in, x); }\n\nint get() {\n  if (out.top == -1)\n    while (in.top >= 0)\n      push(&out, pop(&in));\n  return pop(&out);\n}\n\nint main() {\n  int what, x;\n  while (scanf(\"%d\", &what) == 1)\n    if (what == 1) {\n      scanf(\"%d\", &x);\n      put(x);\n    } else\n      printf(\"%d\\n\", get());\n  return 0;\n}\n",
  "input": "1 5\n1 6\n0\n1 7\n0\n0\n",
  "out": "5\n6\n7"
 },
 {
  "id": "fast-power",
  "group": "Write it yourself",
  "name": "Power with few multiplications",
  "note": "Work out x to the power n with recursion, with about 2 log n multiplications. Results stay below 2 billion.",
  "hint": "x^10 = (x^5)^2. x^5 = x * (x^2)^2. Call the function once and keep its result.",
  "code": "#include <stdio.h>\n\nlong power(long x, long n) {\n  long half;\n  if (n == 0)\n    return 1;\n  half = power(x, n / 2);\n  return n % 2 ? half * half * x : half * half;\n}\n\nint main() {\n  long x, n;\n  scanf(\"%ld %ld\", &x, &n);\n  printf(\"%ld\\n\", power(x, n));\n  return 0;\n}\n",
  "input": "2 10\n",
  "out": "1024"
 },
 {
  "id": "gcd-bug",
  "group": "Find the mistake",
  "name": "Recursion without an end",
  "note": "The algorithm of Euclid should give the greatest common divisor. Look at the tab Calls to see what goes wrong.",
  "hint": "Each call must come nearer to the end: gcd(b, a % b).",
  "code": "#include <stdio.h>\n\nint gcd(int a, int b) {\n  if (b == 0)\n    return a;\n  return gcd(b, a % b);\n}\n\nint main() {\n  int a, b;\n  scanf(\"%d %d\", &a, &b);\n  printf(\"%d\\n\", gcd(a, b));\n  return 0;\n}\n",
  "input": "48 18\n",
  "out": "6",
  "start": "#include <stdio.h>\n\nint gcd(int a, int b) {\n  if (b == 0)\n    return a;\n  return gcd(a % b, b);\n}\n\nint main() {\n  int a, b;\n  scanf(\"%d %d\", &a, &b);\n  printf(\"%d\\n\", gcd(a, b));\n  return 0;\n}\n"
 },
 {
  "id": "circular-queue-write",
  "group": "Write it yourself",
  "name": "Circular queue",
  "note": "Write enqueue() and dequeue() for an array with 4 places. enqueue() gives 0 when it is full, dequeue() gives -1 when it is empty.",
  "hint": "The place of a new one is (front + count) % MAX.",
  "code": "#include <stdio.h>\n#define MAX 4\n\nint q[MAX], front = 0, count = 0;\n\nint enqueue(int x) {\n  if (count == MAX)\n    return 0;\n  q[(front + count) % MAX] = x;\n  count++;\n  return 1;\n}\n\nint dequeue() {\n  int x;\n  if (count == 0)\n    return -1;\n  x = q[front];\n  front = (front + 1) % MAX;\n  count--;\n  return x;\n}\n\nint main() {\n  int what, x;\n  while (scanf(\"%d\", &what) == 1)\n    if (what == 1) {\n      scanf(\"%d\", &x);\n      if (!enqueue(x))\n        printf(\"%d: full\\n\", x);\n    } else\n      printf(\"%d\\n\", dequeue());\n  return 0;\n}\n",
  "input": "1 1\n1 2\n1 3\n1 4\n1 5\n0\n0\n1 6\n1 7\n0\n0\n0\n0\n0\n",
  "out": "5: full\n1\n2\n3\n4\n6\n7\n-1"
 },
 {
  "id": "queue-bug",
  "group": "Find the mistake",
  "name": "The queue after it was empty",
  "note": "The queue works until it gets empty once. After that a new number disappears.",
  "hint": "When the last node goes, rear still points to it.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\nstruct node *front = NULL, *rear = NULL;\n\nvoid enqueue(int x) {\n  struct node *t = malloc(sizeof(struct node));\n  t->data = x;\n  t->next = NULL;\n  if (rear == NULL)\n    front = t;\n  else\n    rear->next = t;\n  rear = t;\n}\n\nvoid dequeue() {\n  struct node *t = front;\n  if (t == NULL) {\n    printf(\"empty\\n\");\n    return;\n  }\n  printf(\"%d\\n\", t->data);\n  front = t->next;\n  if (front == NULL)\n    rear = NULL;\n  free(t);\n}\n\nint main() {\n  int what, x;\n  while (scanf(\"%d\", &what) == 1)\n    if (what == 1) {\n      scanf(\"%d\", &x);\n      enqueue(x);\n    } else\n      dequeue();\n  return 0;\n}\n",
  "input": "1 5\n0\n1 6\n0\n",
  "out": "5\n6",
  "start": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\nstruct node *front = NULL, *rear = NULL;\n\nvoid enqueue(int x) {\n  struct node *t = malloc(sizeof(struct node));\n  t->data = x;\n  t->next = NULL;\n  if (rear == NULL)\n    front = t;\n  else\n    rear->next = t;\n  rear = t;\n}\n\nvoid dequeue() {\n  struct node *t = front;\n  if (t == NULL) {\n    printf(\"empty\\n\");\n    return;\n  }\n  printf(\"%d\\n\", t->data);\n  front = t->next;\n  free(t);\n}\n\nint main() {\n  int what, x;\n  while (scanf(\"%d\", &what) == 1)\n    if (what == 1) {\n      scanf(\"%d\", &x);\n      enqueue(x);\n    } else\n      dequeue();\n  return 0;\n}\n"
 },
 {
  "id": "tree-height",
  "group": "Write it yourself",
  "name": "Height and leaves",
  "note": "Write height() (an empty tree has 0, a single node 1) and leaves() (nodes without children).",
  "hint": "Ask both children and combine their answers.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\nstruct node *insert(struct node *t, int key) {\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->left = t->right = NULL;\n  } else if (key < t->key)\n    t->left = insert(t->left, key);\n  else\n    t->right = insert(t->right, key);\n  return t;\n}\n\nstruct node *readTree() {\n  int n, x;\n  struct node *t = NULL;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    t = insert(t, x);\n  }\n  return t;\n}\n\nint height(struct node *t) {\n  int l, r;\n  if (t == NULL)\n    return 0;\n  l = height(t->left);\n  r = height(t->right);\n  return (l > r ? l : r) + 1;\n}\n\nint leaves(struct node *t) {\n  if (t == NULL)\n    return 0;\n  if (t->left == NULL && t->right == NULL)\n    return 1;\n  return leaves(t->left) + leaves(t->right);\n}\n\nint main() {\n  struct node *root = readTree();\n  printf(\"%d %d\\n\", height(root), leaves(root));\n  return 0;\n}\n",
  "input": "7\n50 30 70 20 40 60 80\n",
  "out": "3 4"
 },
 {
  "id": "kth-smallest",
  "group": "Write it yourself",
  "name": "The k-th smallest key",
  "note": "Give the k-th smallest key of a binary search tree without storing all keys.",
  "hint": "Inorder visits the keys sorted. Count down k at each visit.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\nstruct node *insert(struct node *t, int key) {\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->left = t->right = NULL;\n  } else if (key < t->key)\n    t->left = insert(t->left, key);\n  else\n    t->right = insert(t->right, key);\n  return t;\n}\n\nstruct node *readTree() {\n  int n, x;\n  struct node *t = NULL;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    t = insert(t, x);\n  }\n  return t;\n}\n\nint kth(struct node *t, int *k) {\n  int x;\n  if (t == NULL)\n    return -1;\n  x = kth(t->left, k);\n  if (x != -1)\n    return x;\n  if (--*k == 0)\n    return t->key;\n  return kth(t->right, k);\n}\n\nint main() {\n  struct node *root = readTree();\n  int k;\n  scanf(\"%d\", &k);\n  printf(\"%d\\n\", kth(root, &k));\n  return 0;\n}\n",
  "input": "7\n50 30 70 20 40 60 80\n3\n",
  "out": "40"
 },
 {
  "id": "mirror",
  "group": "Write it yourself",
  "name": "Mirror a tree",
  "note": "Change left and right in every node.",
  "hint": "Swap the two pointers of this node, then do the same for both children.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\nstruct node *insert(struct node *t, int key) {\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->left = t->right = NULL;\n  } else if (key < t->key)\n    t->left = insert(t->left, key);\n  else\n    t->right = insert(t->right, key);\n  return t;\n}\n\nstruct node *readTree() {\n  int n, x;\n  struct node *t = NULL;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    t = insert(t, x);\n  }\n  return t;\n}\n\nvoid mirror(struct node *t) {\n  struct node *x;\n  if (t == NULL)\n    return;\n  x = t->left;\n  t->left = t->right;\n  t->right = x;\n  mirror(t->left);\n  mirror(t->right);\n}\n\nvoid preorder(struct node *t) {\n  if (t == NULL)\n    return;\n  printf(\"%d \", t->key);\n  preorder(t->left);\n  preorder(t->right);\n}\n\nint main() {\n  struct node *root = readTree();\n  mirror(root);\n  preorder(root);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "5\n50 30 70 20 40\n",
  "out": "50 70 30 40 20"
 },
 {
  "id": "is-bst",
  "group": "Write it yourself",
  "name": "Is it a search tree?",
  "note": "Check the whole tree. It is not enough to compare each node with its children: look at the second input.",
  "hint": "Give each call the smallest and largest key that is still allowed.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\n/* The input is the tree level by level, -1 = nobody there */\nstruct node *read(int a[], int n, int i) {\n  struct node *t;\n  if (i >= n || a[i] == -1)\n    return NULL;\n  t = malloc(sizeof(struct node));\n  t->key = a[i];\n  t->left = read(a, n, 2 * i + 1);\n  t->right = read(a, n, 2 * i + 2);\n  return t;\n}\n\nint isBst(struct node *t, int low, int high) {\n  if (t == NULL)\n    return 1;\n  if (t->key < low || t->key > high)\n    return 0;\n  return isBst(t->left, low, t->key) && isBst(t->right, t->key, high);\n}\n\nint main() {\n  int a[50], n, i;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  printf(\"%s\\n\", isBst(read(a, n, 0), 0, 1000000) ? \"yes\" : \"no\");\n  return 0;\n}\n",
  "input": "7 50 30 70 20 40 60 80\n",
  "out": "yes"
 },
 {
  "id": "bst-insert-bug",
  "group": "Find the mistake",
  "name": "The tree stays empty",
  "note": "insert() makes a node, but the tree doesn't get it. The red ! shows when the node is lost.",
  "hint": "The parameter t is only a copy. The new address must go back to the caller.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\nstruct node *insert(struct node *t, int key) {\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->left = t->right = NULL;\n  } else if (key < t->key)\n    t->left = insert(t->left, key);\n  else\n    t->right = insert(t->right, key);\n  return t;\n}\n\nvoid inorder(struct node *t) {\n  if (t == NULL)\n    return;\n  inorder(t->left);\n  printf(\"%d \", t->key);\n  inorder(t->right);\n}\n\nint main() {\n  int n, x;\n  struct node *root = NULL;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    root = insert(root, x);\n  }\n  inorder(root);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "3\n20 10 30\n",
  "out": "10 20 30",
  "start": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int key; struct node *left, *right; };\n\nstruct node *insert(struct node *t, int key) {\n  if (t == NULL) {\n    t = malloc(sizeof(struct node));\n    t->key = key;\n    t->left = t->right = NULL;\n  } else if (key < t->key)\n    insert(t->left, key);\n  else\n    insert(t->right, key);\n  return t;\n}\n\nvoid inorder(struct node *t) {\n  if (t == NULL)\n    return;\n  inorder(t->left);\n  printf(\"%d \", t->key);\n  inorder(t->right);\n}\n\nint main() {\n  int n, x;\n  struct node *root = NULL;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    root = insert(root, x);\n  }\n  inorder(root);\n  printf(\"\\n\");\n  return 0;\n}\n"
 },
 {
  "id": "heap-bug",
  "group": "Find the mistake",
  "name": "A heap that is none",
  "note": "The numbers should come out from large to small. sink() lets a number go down, but takes the wrong child.",
  "hint": "The parent must change places with the larger child, not simply with the left one.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid sink(int a[], int n, int i) {\n  int c, t;\n  while ((c = 2 * i + 1) < n) {\n    if (c + 1 < n && a[c + 1] > a[c])\n      c++;\n    if (a[i] >= a[c])\n      return;\n    t = a[i];\n    a[i] = a[c];\n    a[c] = t;\n    i = c;\n  }\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  for (i = n / 2 - 1; i >= 0; i--)\n    sink(a, n, i);\n  while (n > 0) {\n    printf(\"%d \", a[0]);\n    a[0] = a[--n];\n    sink(a, n, 0);\n  }\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n",
  "input": "6\n4 10 3 5 1 8\n",
  "out": "10 8 5 4 3 1",
  "start": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid sink(int a[], int n, int i) {\n  int c, t;\n  while ((c = 2 * i + 1) < n) {\n    if (a[i] >= a[c])\n      return;\n    t = a[i];\n    a[i] = a[c];\n    a[c] = t;\n    i = c;\n  }\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  for (i = n / 2 - 1; i >= 0; i--)\n    sink(a, n, i);\n  while (n > 0) {\n    printf(\"%d \", a[0]);\n    a[0] = a[--n];\n    sink(a, n, 0);\n  }\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n"
 },
 {
  "id": "bfs-distance",
  "group": "Write it yourself",
  "name": "How many steps to each node?",
  "note": "Print for each node the smallest number of edges from node 0, or -1 if it can't be reached.",
  "hint": "Breadth-first search. A neighbour that is new gets the distance of u plus 1.",
  "code": "#include <stdio.h>\n#define MAX 20\n\nint graph[MAX][MAX], n;\n\nvoid readGraph(int both) {\n  int m, a, b;\n  scanf(\"%d %d\", &n, &m);\n  while (m-- > 0) {\n    scanf(\"%d %d\", &a, &b);\n    graph[a][b] = 1;\n    if (both)\n      graph[b][a] = 1;\n  }\n}\n\nint main() {\n  int dist[MAX], queue[MAX], front = 0, rear = -1, u, v;\n  readGraph(1);\n  for (v = 0; v < n; v++)\n    dist[v] = -1;\n  dist[0] = 0;\n  queue[++rear] = 0;\n  while (front <= rear) {\n    u = queue[front++];\n    for (v = 0; v < n; v++)\n      if (graph[u][v] && dist[v] == -1) {\n        dist[v] = dist[u] + 1;\n        queue[++rear] = v;\n      }\n  }\n  for (v = 0; v < n; v++)\n    printf(\"%d \", dist[v]);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "6 6\n0 1\n0 2\n1 3\n2 3\n3 4\n4 5\n",
  "out": "0 1 1 2 3 4"
 },
 {
  "id": "components",
  "group": "Write it yourself",
  "name": "Count the separate parts",
  "note": "How many parts does the graph have that are not connected with each other?",
  "hint": "Start a depth-first search at each node that was not visited yet, and count the starts.",
  "code": "#include <stdio.h>\n#define MAX 20\n\nint graph[MAX][MAX], n;\n\nvoid readGraph(int both) {\n  int m, a, b;\n  scanf(\"%d %d\", &n, &m);\n  while (m-- > 0) {\n    scanf(\"%d %d\", &a, &b);\n    graph[a][b] = 1;\n    if (both)\n      graph[b][a] = 1;\n  }\n}\n\nint visited[MAX];\n\nvoid dfs(int u) {\n  int v;\n  visited[u] = 1;\n  for (v = 0; v < n; v++)\n    if (graph[u][v] && !visited[v])\n      dfs(v);\n}\n\nint main() {\n  int v, parts = 0;\n  readGraph(1);\n  for (v = 0; v < n; v++)\n    if (!visited[v]) {\n      dfs(v);\n      parts++;\n    }\n  printf(\"%d\\n\", parts);\n  return 0;\n}\n",
  "input": "6 3\n0 1\n1 2\n4 5\n",
  "out": "3"
 },
 {
  "id": "cycle",
  "group": "Write it yourself",
  "name": "Is there a circle in a directed graph?",
  "note": "Print \"circle\" or \"no circle\". Being visited is not enough: two ways can lead to the same node.",
  "hint": "Three states: 0 new, 1 open (still in the recursion), 2 finished. An edge to an open node closes a circle.",
  "code": "#include <stdio.h>\n#define MAX 20\n\nint graph[MAX][MAX], n;\n\nvoid readGraph(int both) {\n  int m, a, b;\n  scanf(\"%d %d\", &n, &m);\n  while (m-- > 0) {\n    scanf(\"%d %d\", &a, &b);\n    graph[a][b] = 1;\n    if (both)\n      graph[b][a] = 1;\n  }\n}\n\nint state[MAX];\n\nint circle(int u) {\n  int v;\n  state[u] = 1;\n  for (v = 0; v < n; v++)\n    if (graph[u][v] && (state[v] == 1 || (state[v] == 0 && circle(v))))\n      return 1;\n  state[u] = 2;\n  return 0;\n}\n\nint main() {\n  int v, found = 0;\n  readGraph(0);\n  for (v = 0; v < n; v++)\n    if (state[v] == 0 && circle(v))\n      found = 1;\n  printf(\"%s\\n\", found ? \"circle\" : \"no circle\");\n  return 0;\n}\n",
  "input": "4 4\n0 1\n1 2\n2 3\n3 1\n",
  "out": "circle"
 },
 {
  "id": "dijkstra-bug",
  "group": "Find the mistake",
  "name": "A shortest path that is too long",
  "note": "Dijkstra gives a wrong distance. Watch which node is chosen as the next one.",
  "hint": "The next node must be the nearest one that is not done, not simply the next number.",
  "code": "#include <stdio.h>\n#define MAX 20\n#define INF 999\n\nint graph[MAX][MAX], dist[MAX], done[MAX], n;\n\nint main() {\n  int m, a, b, w, i, k, u;\n  scanf(\"%d %d\", &n, &m);\n  while (m-- > 0) {\n    scanf(\"%d %d %d\", &a, &b, &w);\n    graph[a][b] = w;\n  }\n  for (i = 1; i < n; i++)\n    dist[i] = INF;\n  for (k = 0; k < n; k++) {\n    u = -1;\n    for (i = 0; i < n; i++)\n      if (!done[i] && (u == -1 || dist[i] < dist[u]))\n        u = i;\n    done[u] = 1;\n    for (i = 0; i < n; i++)\n      if (graph[u][i] && dist[u] + graph[u][i] < dist[i])\n        dist[i] = dist[u] + graph[u][i];\n  }\n  for (i = 0; i < n; i++)\n    printf(\"%d \", dist[i]);\n  printf(\"\\n\");\n  return 0;\n}\n",
  "input": "4 5\n0 1 10\n0 2 1\n2 1 2\n1 3 1\n2 3 9\n",
  "out": "0 3 1 4",
  "start": "#include <stdio.h>\n#define MAX 20\n#define INF 999\n\nint graph[MAX][MAX], dist[MAX], done[MAX], n;\n\nint main() {\n  int m, a, b, w, i, k, u;\n  scanf(\"%d %d\", &n, &m);\n  while (m-- > 0) {\n    scanf(\"%d %d %d\", &a, &b, &w);\n    graph[a][b] = w;\n  }\n  for (i = 1; i < n; i++)\n    dist[i] = INF;\n  for (k = 0; k < n; k++) {\n    u = k;\n    done[u] = 1;\n    for (i = 0; i < n; i++)\n      if (graph[u][i] && dist[u] + graph[u][i] < dist[i])\n        dist[i] = dist[u] + graph[u][i];\n  }\n  for (i = 0; i < n; i++)\n    printf(\"%d \", dist[i]);\n  printf(\"\\n\");\n  return 0;\n}\n"
 },
 {
  "id": "list-sort",
  "group": "Write it yourself",
  "name": "Insertion sort for a list",
  "note": "Take the nodes one by one and put each into its place in a second, sorted list. Change only pointers.",
  "hint": "Save head->next first. Then look for the place in the sorted list, as in \"Sorted list: insert\".",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct node { int data; struct node *next; };\n\nstruct node *readList(int n) {\n  struct node *head = NULL, *last = NULL, *t;\n  while (n-- > 0) {\n    t = malloc(sizeof(struct node));\n    scanf(\"%d\", &t->data);\n    t->next = NULL;\n    if (head == NULL)\n      head = t;\n    else\n      last->next = t;\n    last = t;\n  }\n  return head;\n}\n\nvoid show(struct node *p) {\n  for (; p != NULL; p = p->next)\n    printf(\"%d \", p->data);\n  printf(\"\\n\");\n}\n\nstruct node *sort(struct node *head) {\n  struct node *done = NULL;\n  struct node *t, **p;\n  while (head != NULL) {\n    t = head;\n    head = head->next;\n    for (p = &done; *p != NULL && (*p)->data <= t->data; p = &(*p)->next)\n      ;\n    t->next = *p;\n    *p = t;\n  }\n  return done;\n}\n\nint main() {\n  int n;\n  scanf(\"%d\", &n);\n  struct node *head = readList(n);\n  show(sort(head));\n  return 0;\n}\n",
  "input": "5\n4 2 5 1 3\n",
  "out": "1 2 3 4 5"
 },
 {
  "id": "merge-bug",
  "group": "Find the mistake",
  "name": "Merge sort loses numbers",
  "note": "Some numbers come twice and others are gone. Look at b[] when merge() ends.",
  "hint": "When one half is used up, the rest of the other half must still be copied. Both halves can have a rest.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint *b;\n\nvoid merge(int a[], int low, int mid, int high) {\n  int i = low, j = mid + 1, k = low;\n  while (i <= mid && j <= high)\n    b[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n  while (i <= mid)\n    b[k++] = a[i++];\n  while (j <= high)\n    b[k++] = a[j++];\n  for (k = low; k <= high; k++)\n    a[k] = b[k];\n}\n\nvoid sort(int a[], int low, int high) {\n  int mid = (low + high) / 2;\n  if (low >= high)\n    return;\n  sort(a, low, mid);\n  sort(a, mid + 1, high);\n  merge(a, low, mid, high);\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  b = calloc(n, sizeof(int));\n  sort(a, 0, n - 1);\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  free(b);\n  return 0;\n}\n",
  "input": "6\n6 5 4 3 2 1\n",
  "out": "1 2 3 4 5 6",
  "start": "#include <stdio.h>\n#include <stdlib.h>\n\nint *b;\n\nvoid merge(int a[], int low, int mid, int high) {\n  int i = low, j = mid + 1, k = low;\n  while (i <= mid && j <= high)\n    b[k++] = a[i] <= a[j] ? a[i++] : a[j++];\n  while (j <= high)\n    b[k++] = a[j++];\n  for (k = low; k <= high; k++)\n    a[k] = b[k];\n}\n\nvoid sort(int a[], int low, int high) {\n  int mid = (low + high) / 2;\n  if (low >= high)\n    return;\n  sort(a, low, mid);\n  sort(a, mid + 1, high);\n  merge(a, low, mid, high);\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  b = calloc(n, sizeof(int));\n  sort(a, 0, n - 1);\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  free(b);\n  return 0;\n}\n"
 },
 {
  "id": "counting-sort",
  "group": "Write it yourself",
  "name": "Sort marks without comparing",
  "note": "The marks are from 0 to 100. Sort them by counting how often each one is there. Two numbers are never compared.",
  "hint": "count[a[i]]++ for all. Then write each value as often as it was counted.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int n, i, k, count[101] = {0};\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  for (i = 0; i < n; i++)\n    count[a[i]]++;\n  k = 0;\n  for (i = 0; i <= 100; i++)\n    while (count[i]-- > 0)\n      a[k++] = i;\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return k > n || count[0] > n;\n}\n",
  "input": "8\n70 35 70 100 0 35 35 88\n",
  "out": "0 35 35 35 70 70 88 100"
 },
 {
  "id": "quick-worst",
  "group": "Find the mistake",
  "name": "Quick sort for sorted input",
  "note": "With sorted input this quick sort is as slow as bubble sort. Press \"How does it grow?\" with Sorted. Choose a better pivot.",
  "hint": "Swap the middle element with the last one before the partition. Or take the median of first, middle and last.",
  "code": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid swap(int *x, int *y) {\n  int t = *x;\n  *x = *y;\n  *y = t;\n}\n\nvoid sort(int a[], int low, int high) {\n  int i = low, j, pivot;\n  if (low >= high)\n    return;\n  swap(&a[(low + high) / 2], &a[high]);\n  pivot = a[high];\n  for (j = low; j < high; j++)\n    if (a[j] < pivot)\n      swap(&a[i++], &a[j]);\n  swap(&a[i], &a[high]);\n  sort(a, low, i - 1);\n  sort(a, i + 1, high);\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  sort(a, 0, n - 1);\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n",
  "input": "8\n50 23 9 18 61 32 70 40\n",
  "out": "9 18 23 32 40 50 61 70",
  "start": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid swap(int *x, int *y) {\n  int t = *x;\n  *x = *y;\n  *y = t;\n}\n\nvoid sort(int a[], int low, int high) {\n  int i = low, j, pivot;\n  if (low >= high)\n    return;\n  pivot = a[high];\n  for (j = low; j < high; j++)\n    if (a[j] < pivot)\n      swap(&a[i++], &a[j]);\n  swap(&a[i], &a[high]);\n  sort(a, low, i - 1);\n  sort(a, i + 1, high);\n}\n\nint main() {\n  int n, i;\n  scanf(\"%d\", &n);\n  int *a = malloc(n * sizeof(int));\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &a[i]);\n  sort(a, 0, n - 1);\n  for (i = 0; i < n; i++)\n    printf(\"%d \", a[i]);\n  printf(\"\\n\");\n  free(a);\n  return 0;\n}\n"
 },
 {
  "id": "probe-search",
  "group": "Write it yourself",
  "name": "Search with linear probing",
  "note": "insert() works. Write search(): the index of the key, or -1. Stop as soon as it is sure that the key is not there.",
  "hint": "Begin at key % SIZE and go on to the next place. An empty place ends the search. The table could also be full.",
  "code": "#include <stdio.h>\n#define SIZE 7\n\nint table[SIZE];\n\nvoid insert(int key) {\n  int h = key % SIZE;\n  while (table[h] != 0)\n    h = (h + 1) % SIZE;\n  table[h] = key;\n}\n\nint search(int key) {\n  int h = key % SIZE, k;\n  for (k = 0; k < SIZE && table[h] != 0; k++) {\n    if (table[h] == key)\n      return h;\n    h = (h + 1) % SIZE;\n  }\n  return -1;\n}\n\nint main() {\n  int n, x;\n  scanf(\"%d\", &n);\n  while (n-- > 0) {\n    scanf(\"%d\", &x);\n    insert(x);\n  }\n  scanf(\"%d\", &x);\n  printf(\"%d\\n\", search(x));\n  return 0;\n}\n",
  "input": "4\n10 17 24 5\n24\n",
  "out": "5"
 },
 {
  "id": "activities",
  "group": "Write it yourself",
  "name": "As many lectures as possible",
  "note": "One room, n lectures with start and end, sorted by their end. Print the largest number of lectures that don't overlap.",
  "hint": "Take the one that ends first. Then the next one that starts at or after this end.",
  "code": "#include <stdio.h>\n\nint main() {\n  int n, i, start[50], end[50], count = 0, free = 0;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%d %d\", &start[i], &end[i]);\n  for (i = 0; i < n; i++)\n    if (start[i] >= free) {\n      count++;\n      free = end[i];\n    }\n  printf(\"%d\\n\", count);\n  return free < 0;\n}\n",
  "input": "6\n1 2\n3 4\n0 6\n5 7\n8 9\n5 9\n",
  "out": "4"
 },
 {
  "id": "coins",
  "group": "Write it yourself",
  "name": "The fewest coins",
  "note": "With the given coins pay the sum with as few coins as possible. Greedy fails for 1, 3, 4 and the sum 6.",
  "hint": "best[s] = 1 + the smallest best[s - coin]. Fill the table from 1 to the sum.",
  "code": "#include <stdio.h>\n#define MANY 9999\n\nint main() {\n  int coin[10], best[100], n, sum, i, s;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%d\", &coin[i]);\n  scanf(\"%d\", &sum);\n  best[0] = 0;\n  for (s = 1; s <= sum; s++) {\n    best[s] = MANY;\n    for (i = 0; i < n; i++)\n      if (coin[i] <= s && best[s - coin[i]] + 1 < best[s])\n        best[s] = best[s - coin[i]] + 1;\n  }\n  printf(\"%d\\n\", best[sum]);\n  return 0;\n}\n",
  "input": "3\n1 3 4\n6\n",
  "out": "2"
 },
 {
  "id": "edit-distance",
  "group": "Write it yourself",
  "name": "How different are two words?",
  "note": "The smallest number of steps from the first word to the second. A step inserts, deletes or changes one letter.",
  "hint": "Equal letters: d[i-1][j-1]. Otherwise 1 + the smallest of d[i-1][j], d[i][j-1] and d[i-1][j-1].",
  "code": "#include <stdio.h>\n#include <string.h>\n\nint min(int a, int b) { return a < b ? a : b; }\n\nint main() {\n  char x[20], y[20];\n  int d[20][20], m, n, i, j;\n  scanf(\"%19s %19s\", x, y);\n  m = strlen(x);\n  n = strlen(y);\n  for (i = 0; i <= m; i++)\n    d[i][0] = i;\n  for (j = 0; j <= n; j++)\n    d[0][j] = j;\n  for (i = 1; i <= m; i++)\n    for (j = 1; j <= n; j++)\n      if (x[i - 1] == y[j - 1])\n        d[i][j] = d[i - 1][j - 1];\n      else\n        d[i][j] = 1 + min(d[i - 1][j - 1], min(d[i - 1][j], d[i][j - 1]));\n  printf(\"%d\\n\", d[m][n]);\n  return 0;\n}\n",
  "input": "kitten sitting\n",
  "out": "3"
 },
 {
  "id": "knapsack-bug",
  "group": "Find the mistake",
  "name": "Things are taken twice",
  "note": "This 0/1 knapsack uses only one row. But it takes the same thing several times. Watch best[] during the second loop.",
  "hint": "If w goes from small to large, best[w - weight] already has this thing inside. Go from large to small.",
  "code": "#include <stdio.h>\n\nint main() {\n  int n, room, i, w, weight, profit, best[50] = {0};\n  scanf(\"%d %d\", &n, &room);\n  for (i = 0; i < n; i++) {\n    scanf(\"%d %d\", &weight, &profit);\n    for (w = room; w >= weight; w--)\n      if (best[w - weight] + profit > best[w])\n        best[w] = best[w - weight] + profit;\n  }\n  printf(\"%d\\n\", best[room]);\n  return 0;\n}\n",
  "input": "1 7\n3 10\n",
  "out": "10",
  "start": "#include <stdio.h>\n\nint main() {\n  int n, room, i, w, weight, profit, best[50] = {0};\n  scanf(\"%d %d\", &n, &room);\n  for (i = 0; i < n; i++) {\n    scanf(\"%d %d\", &weight, &profit);\n    for (w = weight; w <= room; w++)\n      if (best[w - weight] + profit > best[w])\n        best[w] = best[w - weight] + profit;\n  }\n  printf(\"%d\\n\", best[room]);\n  return 0;\n}\n"
 },
 {
  "id": "permutations",
  "group": "Write it yourself",
  "name": "All orders of a word",
  "note": "Print all orders of the letters, in the order in which this frame produces them: swap each letter to place k, go deeper, swap back.",
  "hint": "After the call, swap the same two letters again. Then the word is as before.",
  "code": "#include <stdio.h>\n#include <string.h>\n\nvoid swap(char *a, char *b) {\n  char t = *a;\n  *a = *b;\n  *b = t;\n}\n\nvoid go(char s[], int k, int n) {\n  int i;\n  if (k == n) {\n    printf(\"%s\\n\", s);\n    return;\n  }\n  for (i = k; i < n; i++) {\n    swap(&s[k], &s[i]);\n    go(s, k + 1, n);\n    swap(&s[k], &s[i]);\n  }\n}\n\nint main() {\n  char s[10];\n  scanf(\"%9s\", s);\n  go(s, 0, strlen(s));\n  return 0;\n}\n",
  "input": "ABC\n",
  "out": "ABC\nACB\nBAC\nBCA\nCBA\nCAB"
 },
 {
  "id": "maze",
  "group": "Write it yourself",
  "name": "Rat in a maze",
  "note": "From the top left to the bottom right, only over dots. Mark the way with *. Try right, then down, left and up. Take back every mark that led nowhere.",
  "hint": "Mark the cell, try all four directions. If none works, put the dot back and return 0.",
  "code": "#include <stdio.h>\n\nchar m[20][20];\nint n;\n\nint go(int r, int c) {\n  if (r < 0 || c < 0 || r >= n || c >= n || m[r][c] != '.')\n    return 0;\n  m[r][c] = '*';\n  if (r == n - 1 && c == n - 1)\n    return 1;\n  if (go(r, c + 1) || go(r + 1, c) || go(r, c - 1) || go(r - 1, c))\n    return 1;\n  m[r][c] = '.';\n  return 0;\n}\n\nint main() {\n  int i;\n  scanf(\"%d\", &n);\n  for (i = 0; i < n; i++)\n    scanf(\"%19s\", m[i]);\n  if (go(0, 0))\n    for (i = 0; i < n; i++)\n      printf(\"%s\\n\", m[i]);\n  else\n    printf(\"no way\\n\");\n  return 0;\n}\n",
  "input": "4\n....\n##.#\n#...\n###.\n",
  "out": "***.\n##*#\n#.**\n###*"
 }
];
