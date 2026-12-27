// Made by build.mjs from content/
export const PROGRAMS = [
 {
  "id": "c-average",
  "kind": "c",
  "name": "Average of the marks",
  "group": "Small programs",
  "note": "One line with a division, a call and a conversion. Press any line to see what became of it.",
  "on": [
   "fold",
   "copies",
   "dead",
   "jumps"
  ],
  "code": "float average(int a[], int n) {\n  int sum = 0;\n  for (int i = 0; i < n; i++)\n    sum += a[i];\n  return sum / (float) n;\n}\n\nint main() {\n  int marks[5] = {72, 85, 64, 91, 58};\n  float m = average(marks, 5);\n  if (m >= 60 && m < 75)\n    print(\"First division\", m);\n  else\n    print(\"Mean\", m);\n  return 0;\n}\n",
  "input": ""
 },
 {
  "id": "c-60",
  "kind": "c",
  "name": "position = initial + rate * 60",
  "group": "Small programs",
  "note": "The example from every compiler book. 60 is an int and must become a float.",
  "on": [
   "fold",
   "copies",
   "dead"
  ],
  "code": "int main() {\n  float initial = 10, rate = 2.5, position;\n  position = initial + rate * 60;\n  print(position);\n  return 0;\n}\n",
  "input": ""
 },
 {
  "id": "c-swap",
  "kind": "c",
  "name": "Exchange two numbers",
  "group": "Small programs",
  "note": "Three assignments. How many registers are needed?",
  "on": [
   "copies",
   "dead"
  ],
  "code": "int main() {\n  int a = read();\n  int b = read();\n  int t = a;\n  a = b;\n  b = t;\n  print(a, b);\n  return 0;\n}\n",
  "input": "5 8"
 },
 {
  "id": "c-fact",
  "kind": "c",
  "name": "Factorial with recursion",
  "group": "Small programs",
  "note": "Look at Run: every call gets its own activation record.",
  "on": [
   "copies",
   "dead",
   "jumps"
  ],
  "code": "int fact(int n) {\n  if (n <= 1)\n    return 1;\n  return n * fact(n - 1);\n}\n\nint main() {\n  print(fact(read()));\n  return 0;\n}\n",
  "input": "5"
 },
 {
  "id": "c-gcd",
  "kind": "c",
  "name": "Greatest common divisor",
  "group": "Small programs",
  "note": "A while loop with a remainder.",
  "on": [
   "copies",
   "dead",
   "jumps"
  ],
  "code": "int gcd(int a, int b) {\n  while (b != 0) {\n    int r = a % b;\n    a = b;\n    b = r;\n  }\n  return a;\n}\n\nint main() {\n  print(gcd(read(), read()));\n  return 0;\n}\n",
  "input": "48 36"
 },
 {
  "id": "c-prime",
  "kind": "c",
  "name": "Prime numbers up to n",
  "group": "Small programs",
  "note": "Nested loops, break and a flag.",
  "on": [
   "fold",
   "copies",
   "dead",
   "jumps"
  ],
  "code": "int main() {\n  int n = read();\n  for (int i = 2; i <= n; i++) {\n    int prime = 1;\n    for (int j = 2; j * j <= i; j++)\n      if (i % j == 0) {\n        prime = 0;\n        break;\n      }\n    if (prime) print(i);\n  }\n  return 0;\n}\n",
  "input": "20"
 },
 {
  "id": "c-bubble",
  "kind": "c",
  "name": "Bubble sort",
  "group": "Small programs",
  "note": "a[j] and a[j + 1] are calculated again and again. Switch on common subexpressions.",
  "on": [
   "fold",
   "algebra",
   "copies",
   "cse",
   "dead",
   "jumps"
  ],
  "code": "void sort(int a[], int n) {\n  for (int i = 0; i < n - 1; i++)\n    for (int j = 0; j < n - 1 - i; j++)\n      if (a[j] > a[j + 1]) {\n        int t = a[j];\n        a[j] = a[j + 1];\n        a[j + 1] = t;\n      }\n}\n\nint main() {\n  int a[6] = {5, 2, 9, 1, 7, 3};\n  sort(a, 6);\n  for (int i = 0; i < 6; i++) print(a[i]);\n  return 0;\n}\n",
  "input": ""
 },
 {
  "id": "c-backpatch",
  "kind": "c",
  "name": "&& and || without calculating truth values",
  "group": "Conditions and jumps",
  "note": "No \"and\" operation appears in the code, only jumps. The tab Code shows how they are filled in.",
  "on": [
   "jumps"
  ],
  "code": "int main() {\n  int x = read(), y = read();\n  if (x < 100 || x > 200 && x != y)\n    print(\"inside\");\n  else\n    print(\"outside\");\n  return 0;\n}\n",
  "input": "150 3"
 },
 {
  "id": "c-short",
  "kind": "c",
  "name": "Short-circuit: the right side is not always calculated",
  "group": "Conditions and jumps",
  "note": "Without this rule the program would divide by zero.",
  "on": [
   "jumps"
  ],
  "code": "int main() {\n  int a = read(), b = read();\n  if (b != 0 && a / b > 2)\n    print(\"more than twice\");\n  else\n    print(\"no\");\n  return 0;\n}\n",
  "input": "10 0"
 },
 {
  "id": "c-switch",
  "kind": "c",
  "name": "A switch statement",
  "group": "Conditions and jumps",
  "note": "First all the tests, then all the parts. Without break the program runs into the next part.",
  "on": [
   "jumps"
  ],
  "code": "int main() {\n  int day = read();\n  switch (day) {\n    case 1:\n      print(\"Monday\");\n      break;\n    case 6:\n    case 7:\n      print(\"weekend\");\n      break;\n    default:\n      print(\"a working day\");\n  }\n  return 0;\n}\n",
  "input": "6"
 },
 {
  "id": "c-while",
  "kind": "c",
  "name": "while, do and for are the same",
  "group": "Conditions and jumps",
  "note": "Compare the code of the three loops.",
  "on": [
   "jumps"
  ],
  "code": "int main() {\n  int i = 0;\n  while (i < 3) {\n    print(\"while\", i);\n    i++;\n  }\n  i = 0;\n  do {\n    print(\"do\", i);\n    i++;\n  } while (i < 3);\n  for (i = 0; i < 3; i++)\n    print(\"for\", i);\n  return 0;\n}\n",
  "input": ""
 },
 {
  "id": "c-continue",
  "kind": "c",
  "name": "break and continue",
  "group": "Conditions and jumps",
  "note": "Both are only a jump whose target is known later.",
  "on": [
   "jumps"
  ],
  "code": "int main() {\n  for (int i = 0; i < 10; i++) {\n    if (i % 2 == 0) continue;\n    if (i > 7) break;\n    print(i);\n  }\n  return 0;\n}\n",
  "input": ""
 },
 {
  "id": "c-ternary",
  "kind": "c",
  "name": "The conditional operator ? :",
  "group": "Conditions and jumps",
  "note": "It is an if that has a value.",
  "on": [
   "copies",
   "jumps"
  ],
  "code": "int main() {\n  int a = read(), b = read();\n  int max = a > b ? a : b;\n  print(max);\n  return 0;\n}\n",
  "input": "4 9"
 },
 {
  "id": "c-convert",
  "kind": "c",
  "name": "int and float mixed",
  "group": "Types and names",
  "note": "The compiler puts in conversions. Where exactly, and what is 7 / 2?",
  "on": [
   "fold",
   "copies",
   "dead"
  ],
  "code": "int main() {\n  int a = 7, b = 2;\n  float x = a / b;\n  float y = a / 2.0;\n  int k = y * 3;\n  print(x, y, k);\n  return 0;\n}\n",
  "input": ""
 },
 {
  "id": "c-overload",
  "kind": "c",
  "name": "Two functions with the same name",
  "group": "Types and names",
  "note": "Overloading: the types of the arguments decide which one is called.",
  "on": [
   "fold",
   "copies",
   "dead"
  ],
  "code": "int twice(int a) { return a + a; }\nfloat twice(float a) { return a + a; }\n\nint main() {\n  print(twice(4));\n  print(twice(1.25));\n  return 0;\n}\n",
  "input": ""
 },
 {
  "id": "c-scope",
  "kind": "c",
  "name": "The same name in inner blocks",
  "group": "Types and names",
  "note": "The nearest declaration counts. The tab Names shows where each x lives.",
  "on": [
   "fold",
   "consts",
   "copies",
   "dead"
  ],
  "code": "int x = 1;\n\nint main() {\n  print(x);\n  int x = 2;\n  {\n    float x = 3.5;\n    print(x);\n  }\n  print(x);\n  return 0;\n}\n",
  "input": ""
 },
 {
  "id": "c-value",
  "kind": "c",
  "name": "Call by value, and arrays",
  "group": "Types and names",
  "note": "The number is copied, the array is not.",
  "on": [
   "copies",
   "dead"
  ],
  "code": "void change(int n, int a[]) {\n  n = 100;\n  a[0] = 100;\n}\n\nint main() {\n  int n = 1;\n  int a[2] = {1, 2};\n  change(n, a);\n  print(n, a[0]);\n  return 0;\n}\n",
  "input": ""
 },
 {
  "id": "c-matrix",
  "kind": "c",
  "name": "Address of m[i][j]",
  "group": "Types and names",
  "note": "Rows lie one after the other. The code multiplies by the number of columns.",
  "on": [
   "fold",
   "algebra",
   "copies",
   "cse",
   "dead"
  ],
  "code": "int main() {\n  int m[3][4];\n  for (int i = 0; i < 3; i++)\n    for (int j = 0; j < 4; j++)\n      m[i][j] = i * 10 + j;\n  print(m[2][3], m[1][0]);\n  return 0;\n}\n",
  "input": ""
 },
 {
  "id": "c-hanoi",
  "kind": "c",
  "name": "Towers of Hanoi",
  "group": "Types and names",
  "note": "Two calls inside a function: the activation records come and go.",
  "on": [
   "copies",
   "dead",
   "jumps"
  ],
  "code": "int moves = 0;\n\nvoid hanoi(int n, int from, int to, int over) {\n  if (n == 0) return;\n  hanoi(n - 1, from, over, to);\n  moves++;\n  hanoi(n - 1, over, to, from);\n}\n\nint main() {\n  hanoi(read(), 1, 3, 2);\n  print(moves);\n  return 0;\n}\n",
  "input": "4"
 },
 {
  "id": "c-fold",
  "kind": "c",
  "name": "The compiler calculates by itself",
  "group": "Code that can be better",
  "note": "After the optimization only print is left.",
  "on": [
   "fold",
   "algebra",
   "consts",
   "copies",
   "dead",
   "jumps"
  ],
  "code": "int main() {\n  int seconds = 24 * 60 * 60;\n  int week = 7 * seconds;\n  if (week > 1000000)\n    print(\"large\");\n  else\n    print(\"small\");\n  print(week + 0 * seconds);\n  return 0;\n}\n",
  "input": ""
 },
 {
  "id": "c-cse",
  "kind": "c",
  "name": "Common subexpressions",
  "group": "Code that can be better",
  "note": "b * c is calculated three times. How often afterwards?",
  "on": [
   "copies",
   "cse",
   "dead"
  ],
  "code": "int main() {\n  int b = read(), c = read();\n  int x = b * c + 1;\n  int y = b * c - 1;\n  b = 5;\n  int z = b * c;\n  print(x, y, z);\n  return 0;\n}\n",
  "input": "3 4"
 },
 {
  "id": "c-motion",
  "kind": "c",
  "name": "Move it out of the loop",
  "group": "Code that can be better",
  "note": "x * y never changes inside the loop.",
  "on": [
   "copies",
   "motion",
   "dead",
   "jumps"
  ],
  "code": "int main() {\n  int n = read(), x = read(), y = read();\n  int s = 0;\n  for (int i = 0; i < n; i++)\n    s += x * y + i;\n  print(s);\n  return 0;\n}\n",
  "input": "100 3 4"
 },
 {
  "id": "c-strength",
  "kind": "c",
  "name": "Add instead of multiply",
  "group": "Code that can be better",
  "note": "i * 12 grows by 12 in each round.",
  "on": [
   "copies",
   "strength",
   "dead",
   "jumps"
  ],
  "code": "int main() {\n  int n = read(), s = 0;\n  for (int i = 0; i < n; i++)\n    s += i * 12;\n  print(s);\n  return 0;\n}\n",
  "input": "100"
 },
 {
  "id": "c-matmul",
  "kind": "c",
  "name": "Matrix multiplication",
  "group": "Code that can be better",
  "note": "Switch on everything and compare the cost.",
  "on": [
   "fold",
   "algebra",
   "consts",
   "copies",
   "cse",
   "motion",
   "strength",
   "dead",
   "jumps"
  ],
  "code": "int main() {\n  int a[3][3], b[3][3], c[3][3];\n  for (int i = 0; i < 3; i++)\n    for (int j = 0; j < 3; j++) {\n      a[i][j] = i * 3 + j;\n      b[i][j] = i - j;\n    }\n  for (int i = 0; i < 3; i++)\n    for (int j = 0; j < 3; j++) {\n      c[i][j] = 0;\n      for (int k = 0; k < 3; k++)\n        c[i][j] += a[i][k] * b[k][j];\n    }\n  for (int i = 0; i < 3; i++) print(c[i][0], c[i][1], c[i][2]);\n  return 0;\n}\n",
  "input": ""
 },
 {
  "id": "c-dead",
  "kind": "c",
  "name": "Code that nobody needs",
  "group": "Code that can be better",
  "note": "One result is overwritten, one part is never reached.",
  "on": [
   "consts",
   "fold",
   "copies",
   "dead",
   "jumps"
  ],
  "code": "int main() {\n  int debug = 0;\n  int a = read();\n  int b = a * 100;\n  b = a + 1;\n  if (debug) print(\"debug\", a);\n  print(b);\n  return 0;\n  print(\"never\");\n}\n",
  "input": "4"
 },
 {
  "id": "c-registers",
  "kind": "c",
  "name": "Eight variables, few registers",
  "group": "Code that can be better",
  "note": "Open Machine code and try 3, 4, 6 and 8 registers with each method.",
  "on": [
   "copies",
   "dead"
  ],
  "code": "int main() {\n  int a = read(), b = read(), c = read(), d = read();\n  int e = a + b, f = c * d;\n  int g = e - f, h = a * d;\n  print(e * f + g * h - (a + c) * (b + d));\n  return 0;\n}\n",
  "input": "1 2 3 4"
 },
 {
  "id": "x-loop-div",
  "kind": "c",
  "name": "A division leaves the loop",
  "group": "Careless compilers",
  "note": "If n is 0, the original program never divides.",
  "on": [
   "x-motion",
   "copies",
   "dead"
  ],
  "code": "int main() {\n  int n = read(), a = read(), b = read();\n  int s = 0;\n  for (int i = 0; i < n; i++)\n    s += a / b;\n  print(s);\n  return 0;\n}\n",
  "input": "3 10 5"
 },
 {
  "id": "x-changed",
  "kind": "c",
  "name": "Reused, although b has changed",
  "group": "Careless compilers",
  "note": "The second a + b has another value.",
  "on": [
   "x-cse",
   "copies",
   "dead"
  ],
  "code": "int main() {\n  int a = read(), b = read();\n  int x = a + b;\n  if (x > 10) b = 0;\n  int y = a + b;\n  print(x, y);\n  return 0;\n}\n",
  "input": "2 3"
 },
 {
  "id": "x-alias",
  "kind": "c",
  "name": "Two parameters, one array",
  "group": "Careless compilers",
  "note": "p and q can be the same array. Then writing p[0] changes q[0].",
  "on": [
   "x-alias",
   "copies",
   "dead"
  ],
  "code": "void add(int p[], int q[]) {\n  int before = q[0];\n  p[0] = p[0] + 1;\n  int after = q[0];\n  print(before, after);\n}\n\nint main() {\n  int a[1], b[1];\n  a[0] = read();\n  b[0] = 7;\n  add(a, b);\n  if (a[0] > 3) add(a, a);\n  return 0;\n}\n",
  "input": "1"
 },
 {
  "id": "x-call",
  "kind": "c",
  "name": "The result is not used, but the call prints",
  "group": "Careless compilers",
  "note": "A call can do more than give a value.",
  "on": [
   "x-dead"
  ],
  "code": "int note(int n) {\n  if (n > 5) print(\"large value\", n);\n  return n * 2;\n}\n\nint main() {\n  int a = read();\n  int unused = note(a);\n  print(a);\n  return 0;\n}\n",
  "input": "3"
 },
 {
  "id": "x-loop-const",
  "kind": "c",
  "name": "x = 1 before the loop",
  "group": "Careless compilers",
  "note": "In the second round x is no longer 1.",
  "on": [
   "x-consts",
   "fold",
   "copies",
   "dead",
   "jumps"
  ],
  "code": "int main() {\n  int n = read();\n  int x = 1;\n  while (n > 0) {\n    print(x);\n    x = x * 2;\n    n--;\n  }\n  return 0;\n}\n",
  "input": "1"
 },
 {
  "id": "x-shift",
  "kind": "c",
  "name": "Shift instead of dividing by 2",
  "group": "Careless compilers",
  "note": "For positive numbers it is the same.",
  "on": [
   "x-shift"
  ],
  "code": "int main() {\n  int a = read();\n  print(a / 2, a / 8);\n  return 0;\n}\n",
  "input": "20"
 },
 {
  "id": "x-float",
  "kind": "c",
  "name": "(a + b) + c is not a + (b + c)",
  "group": "Careless compilers",
  "note": "Float numbers are rounded after each operation.",
  "on": [
   "x-regroup"
  ],
  "code": "int main() {\n  float a = readf(), b = readf(), c = readf();\n  print(a + b + c);\n  return 0;\n}\n",
  "input": "1 2 3"
 },
 {
  "id": "x-overflow",
  "kind": "c",
  "name": "x + 1 > x is not always true",
  "group": "Careless compilers",
  "note": "After the largest int comes the smallest one. gcc -O2 also does this, because C allows it.",
  "on": [
   "x-compare",
   "jumps"
  ],
  "code": "int main() {\n  int x = read();\n  if (x + 1 > x)\n    print(\"larger\");\n  else\n    print(\"smaller\");\n  return 0;\n}\n",
  "input": "5"
 },
 {
  "id": "e-words",
  "kind": "c",
  "name": "Errors in the words",
  "group": "Programs with errors",
  "note": "An unknown character and a text without an end. The compiler goes on after each error. |",
  "on": [],
  "code": "int main() {\n  int a = 5 @ 3;\n  int 2nd = 4;\n  print(\"the end is missing);\n  return 0;\n}\n",
  "input": ""
 },
 {
  "id": "e-syntax",
  "kind": "c",
  "name": "Errors in the sentence",
  "group": "Programs with errors",
  "note": "Missing semicolon, missing bracket. How does the parser find its way back? |",
  "on": [],
  "code": "int main() {\n  int a = 5\n  int b = (a + 2 * 3;\n  whlie (b > 0) b--;\n  if (a > b {\n    print(a);\n  }\n  return 0;\n}\n",
  "input": ""
 },
 {
  "id": "e-types",
  "kind": "c",
  "name": "Errors in the meaning",
  "group": "Programs with errors",
  "note": "Each sentence is correct, but the types and names don't fit. |",
  "on": [],
  "code": "int half(int n) { return n / 2; }\n\nint main() {\n  int total = 10;\n  float f = totel / 4;\n  int a[3];\n  a = 5;\n  print(half(1, 2));\n  print(f % 2);\n  int total = 3;\n  return 0;\n}\n",
  "input": ""
 },
 {
  "id": "g-expr",
  "kind": "gram",
  "name": "Expressions with rank: E, T, F",
  "group": "Grammars: expressions",
  "note": "The grammar of every textbook. * lies deeper in the tree, so it is calculated first.",
  "view": "lr",
  "method": "SLR",
  "code": "E -> E + T | T\nT -> T * F | F\nF -> ( E ) | id\n",
  "input": "id + id * id"
 },
 {
  "id": "g-expr-ll",
  "kind": "gram",
  "name": "The same without left recursion",
  "group": "Grammars: expressions",
  "note": "Made for a top-down parser.",
  "view": "ll",
  "method": "SLR",
  "code": "E -> T E'\nE' -> + T E' | ε\nT -> F T'\nT' -> * F T' | ε\nF -> ( E ) | id\n",
  "input": "id + id * id"
 },
 {
  "id": "g-amb",
  "kind": "gram",
  "name": "Short, but ambiguous",
  "group": "Grammars: expressions",
  "note": "4 conflicts. Every one is shown with two trees.",
  "view": "conf",
  "method": "LALR",
  "code": "E -> E + E | E * E | ( E ) | id\n",
  "input": "id + id * id"
 },
 {
  "id": "g-prec",
  "kind": "gram",
  "name": "Ambiguous, but with ranks",
  "group": "Grammars: expressions",
  "note": "%left decides each conflict. Delete the lines with % and see.",
  "view": "lr",
  "method": "LALR",
  "code": "%left +\n%left *\nE -> E + E | E * E | ( E ) | id\n",
  "input": "id + id * id"
 },
 {
  "id": "g-power",
  "kind": "gram",
  "name": "Power is right-associative",
  "group": "Grammars: expressions",
  "note": "2 ^ 3 ^ 2 means 2 ^ (3 ^ 2). Right recursion gives this tree.",
  "view": "lr",
  "method": "SLR",
  "code": "E -> E + T | T\nT -> P ^ T | P\nP -> ( E ) | id\n",
  "input": "id ^ id ^ id"
 },
 {
  "id": "g-unary",
  "kind": "gram",
  "name": "Unary minus",
  "group": "Grammars: expressions",
  "note": "- id * id: the minus stands deeper than *.",
  "view": "lr",
  "method": "SLR",
  "code": "E -> E - T | T\nT -> T * U | U\nU -> - U | F\nF -> ( E ) | id\n",
  "input": "- id * id - id"
 },
 {
  "id": "g-bool",
  "kind": "gram",
  "name": "Logical expressions",
  "group": "Grammars: expressions",
  "note": "not is stronger than and, and is stronger than or.",
  "view": "lr",
  "method": "SLR",
  "code": "B -> B or C | C\nC -> C and D | D\nD -> not D | ( B ) | id\n",
  "input": "not id or id and id"
 },
 {
  "id": "g-else",
  "kind": "gram",
  "name": "The dangling else",
  "group": "Grammars: statements",
  "note": "To which if does the else belong?",
  "view": "conf",
  "method": "LALR",
  "code": "S -> if c then S | if c then S else S | a\n",
  "input": "if c then if c then a else a"
 },
 {
  "id": "g-else2",
  "kind": "gram",
  "name": "Dangling else, solved in the grammar",
  "group": "Grammars: statements",
  "note": "M: complete, U: an else is still open.",
  "view": "lr",
  "method": "LALR",
  "code": "S -> M | U\nM -> if c then M else M | a\nU -> if c then S | if c then M else U\n",
  "input": "if c then if c then a else a"
 },
 {
  "id": "g-stmts",
  "kind": "gram",
  "name": "A list of statements",
  "group": "Grammars: statements",
  "note": "Left recursion keeps the stack small.",
  "view": "lr",
  "method": "SLR",
  "code": "P -> P S | S\nS -> id = E ; | { P }\nE -> id | num\n",
  "input": "id = id ; id = num ;"
 },
 {
  "id": "g-decl",
  "kind": "gram",
  "name": "Declarations",
  "group": "Grammars: statements",
  "note": "int a, b; float c;",
  "view": "lr",
  "method": "SLR",
  "code": "D -> D T L ; | T L ;\nT -> int | float\nL -> L , id | id\n",
  "input": "int id , id ; float id ;"
 },
 {
  "id": "g-call",
  "kind": "gram",
  "name": "Function calls with arguments",
  "group": "Grammars: statements",
  "note": "An empty list of arguments is allowed.",
  "view": "ll",
  "method": "SLR",
  "code": "S -> id ( A ) ;\nA -> E R | ε\nR -> , E R | ε\nE -> id | num\n",
  "input": "id ( id , num ) ;"
 },
 {
  "id": "g-while",
  "kind": "gram",
  "name": "while and blocks",
  "group": "Grammars: statements",
  "note": "A small language that LL(1) can read.",
  "view": "ll",
  "method": "SLR",
  "code": "S -> while id do S | begin L end | id = id\nL -> S M\nM -> ; S M | ε\n",
  "input": "while id do begin id = id end"
 },
 {
  "id": "g-cc",
  "kind": "gram",
  "name": "S → CC",
  "group": "Grammars: comparing the methods",
  "note": "The standard example for LR(1) items.",
  "view": "lr",
  "method": "LR(1)",
  "code": "S -> C C\nC -> c C | d\n",
  "input": "c d d"
 },
 {
  "id": "g-notslr",
  "kind": "gram",
  "name": "LALR, but not SLR",
  "group": "Grammars: comparing the methods",
  "note": "L = R and R. FOLLOW(R) contains =, but not in this state.",
  "view": "conf",
  "method": "SLR",
  "code": "S -> L = R | R\nL -> * R | id\nR -> L\n",
  "input": "* id = id"
 },
 {
  "id": "g-notlalr",
  "kind": "gram",
  "name": "LR(1), but not LALR",
  "group": "Grammars: comparing the methods",
  "note": "Joining two states makes a reduce/reduce conflict.",
  "view": "conf",
  "method": "LALR",
  "code": "S -> a A d | b B d | a B e | b A e\nA -> c\nB -> c\n",
  "input": "a c d"
 },
 {
  "id": "g-notlr1",
  "kind": "gram",
  "name": "Not LR(1), but not ambiguous",
  "group": "Grammars: comparing the methods",
  "note": "Two words of look-ahead would be needed.",
  "view": "conf",
  "method": "LR(1)",
  "code": "S -> A b d | B b e\nA -> a c\nB -> a c\n",
  "input": "a c b d"
 },
 {
  "id": "g-lr0",
  "kind": "gram",
  "name": "LR(0) is enough",
  "group": "Grammars: comparing the methods",
  "note": "No look-ahead is needed at all.",
  "view": "lr",
  "method": "LR(0)",
  "code": "S -> ( S ) | a\n",
  "input": "( ( a ) )"
 },
 {
  "id": "g-notlr0",
  "kind": "gram",
  "name": "SLR, but not LR(0)",
  "group": "Grammars: comparing the methods",
  "note": "After T the parser must look at the next word.",
  "view": "conf",
  "method": "LR(0)",
  "code": "E -> T + E | T\nT -> id\n",
  "input": "id + id"
 },
 {
  "id": "g-pal",
  "kind": "gram",
  "name": "Palindromes",
  "group": "Grammars: comparing the methods",
  "note": "No LR parser can find the middle.",
  "view": "conf",
  "method": "LR(1)",
  "code": "S -> a S a | b S b | ε\n",
  "input": "a b b a"
 },
 {
  "id": "g-brackets",
  "kind": "gram",
  "name": "Matching brackets",
  "group": "Grammars: small languages",
  "note": "Every ( has its ).",
  "view": "lr",
  "method": "SLR",
  "code": "S -> S ( S ) | ε\n",
  "input": "( ( ) ( ) )"
 },
 {
  "id": "g-anbn",
  "kind": "gram",
  "name": "a^n b^n",
  "group": "Grammars: small languages",
  "note": "A finite automaton can't do it, the stack can.",
  "view": "lr",
  "method": "SLR",
  "code": "S -> a S b | a b\n",
  "input": "a a b b"
 },
 {
  "id": "g-list",
  "kind": "gram",
  "name": "Lists in lists",
  "group": "Grammars: small languages",
  "note": "The grammar of Lisp and of JSON lists.",
  "view": "ll",
  "method": "SLR",
  "code": "L -> [ I ]\nI -> E R | ε\nR -> , E R | ε\nE -> x | L\n",
  "input": "[ x , [ x , x ] ]"
 },
 {
  "id": "g-json",
  "kind": "gram",
  "name": "JSON",
  "group": "Grammars: small languages",
  "note": "Objects, lists, texts and numbers.",
  "view": "lr",
  "method": "LALR",
  "code": "V -> O | A | str | num\nO -> { } | { M }\nM -> P | M , P\nP -> str : V\nA -> [ ] | [ L ]\nL -> V | L , V\n",
  "input": "{ str : [ num , num ] , str : { } }"
 },
 {
  "id": "g-regex",
  "kind": "gram",
  "name": "Regular expressions",
  "group": "Grammars: small languages",
  "note": "The scanner generator needs a parser too. + is the choice here.",
  "view": "lr",
  "method": "SLR",
  "code": "R -> R + C | C\nC -> C K | K\nK -> K * | ( R ) | a | b\n",
  "input": "( a + b ) * a"
 },
 {
  "id": "g-html",
  "kind": "gram",
  "name": "A small HTML",
  "group": "Grammars: small languages",
  "note": "Each open tag must be closed.",
  "view": "lr",
  "method": "SLR",
  "code": "D -> D N | ε\nN -> text | <b> D </b> | <i> D </i>\n",
  "input": "<b> text <i> text </i> </b>"
 },
 {
  "id": "g-sql",
  "kind": "gram",
  "name": "SELECT",
  "group": "Grammars: small languages",
  "note": "A query is parsed in the same way.",
  "view": "ll",
  "method": "SLR",
  "code": "Q -> select L from id W\nL -> id M\nM -> , id M | ε\nW -> where id = num | ε\n",
  "input": "select id , id from id where id = num"
 },
 {
  "id": "g-english",
  "kind": "gram",
  "name": "A small English",
  "group": "Grammars: small languages",
  "note": "\"saw the man with the telescope\": who has the telescope?",
  "view": "conf",
  "method": "LALR",
  "code": "S -> NP VP\nNP -> the N | NP PP\nVP -> saw NP | VP PP\nPP -> with NP\nN -> man | telescope\n",
  "input": "the man saw the man with the telescope"
 },
 {
  "id": "g-poland",
  "kind": "gram",
  "name": "Polish notation needs no brackets",
  "group": "Grammars: small languages",
  "note": "+ * a b c is read without any doubt.",
  "view": "ll",
  "method": "SLR",
  "code": "E -> + E E | * E E | id\n",
  "input": "+ * id id id"
 },
 {
  "id": "g-postfix",
  "kind": "gram",
  "name": "Postfix notation",
  "group": "Grammars: small languages",
  "note": "The parser reduces at each operator.",
  "view": "lr",
  "method": "SLR",
  "code": "E -> E E + | E E * | id\n",
  "input": "id id id * +"
 },
 {
  "id": "g-hidden",
  "kind": "gram",
  "name": "Hidden left recursion",
  "group": "Grammars: to repair",
  "note": "S → A a, and A → S d. Press \"Remove left recursion\".",
  "view": "ll",
  "method": "SLR",
  "code": "S -> A a | b\nA -> A c | S d | ε\n",
  "input": "b d a"
 },
 {
  "id": "g-factor",
  "kind": "gram",
  "name": "The same beginning",
  "group": "Grammars: to repair",
  "note": "With one word of look-ahead nobody can choose.",
  "view": "ll",
  "method": "SLR",
  "code": "S -> id | id [ E ] | id ( E )\nE -> id\n",
  "input": "id [ id ]"
 },
 {
  "id": "g-first-conflict",
  "kind": "gram",
  "name": "FIRST and FOLLOW overlap",
  "group": "Grammars: to repair",
  "note": "A can be empty, but a also follows.",
  "view": "ll",
  "method": "SLR",
  "code": "S -> A a b\nA -> a | ε\n",
  "input": "a b"
 },
 {
  "id": "g-cycle",
  "kind": "gram",
  "name": "A grammar with a circle",
  "group": "Grammars: to repair",
  "note": "A → B, B → A: infinitely many trees.",
  "view": "conf",
  "method": "LALR",
  "code": "A -> B | a\nB -> A | b\n",
  "input": "a"
 },
 {
  "id": "lx-chars",
  "kind": "lex",
  "name": "Count characters, words and lines",
  "group": "Lex: count and find",
  "note": "The variables stand outside of the rules. In a longer match many characters are read at once, so yyleng is added.",
  "l": "%{\nint chars = 0, words = 0, lines = 0;\n%}\n%%\n[^ \\t\\n]+   { words++; chars += yyleng; }\n\\n          { lines++; chars++; }\n.           { chars++; }\n%%\nint main() {\n    yylex();\n    printf(\"Lines: %d\\nWords: %d\\nCharacters: %d\\n\", lines, words, chars);\n    return 0;\n}\n",
  "y": "",
  "input": "A compiler reads a program\nand writes another one.\n"
 },
 {
  "id": "lx-vowels",
  "kind": "lex",
  "name": "Count vowels and consonants",
  "group": "Lex: count and find",
  "note": "The rule for vowels stands first. Both rules match one letter, so the first one wins.",
  "l": "%{\nint v = 0, c = 0;\n%}\n%%\n[aeiouAEIOU]   v++;\n[a-zA-Z]       c++;\n.|\\n           ;\n%%\nint main() {\n    yylex();\n    printf(\"Vowels: %d\\nConsonants: %d\\n\", v, c);\n    return 0;\n}\n",
  "y": "",
  "input": "Compiler Design in Jabalpur\n"
 },
 {
  "id": "lx-tokens",
  "kind": "lex",
  "name": "Count the tokens of a C program",
  "group": "Lex: count and find",
  "note": "Spaces are no tokens. Keywords, names, numbers, operators and brackets are.",
  "l": "%{\nint kw = 0, id = 0, num = 0, op = 0, sep = 0;\n%}\n%%\n\"int\"|\"float\"|\"char\"|\"if\"|\"else\"|\"while\"|\"for\"|\"return\"   kw++;\n[A-Za-z_][A-Za-z0-9_]*      id++;\n[0-9]+(\\.[0-9]+)?           num++;\n\"==\"|\"<=\"|\">=\"|\"!=\"|\"&&\"|\"||\"|\"++\"|\"--\"|[-+*/%=<>!&]      op++;\n[(){};,\\[\\]]                sep++;\n[ \\t\\n]+                    ;\n.                           printf(\"Unknown: %s\\n\", yytext);\n%%\nint main() {\n    yylex();\n    printf(\"Keywords %d\\nIdentifiers %d\\nNumbers %d\\nOperators %d\\nSeparators %d\\n\", kw, id, num, op, sep);\n    printf(\"Tokens %d\\n\", kw + id + num + op + sep);\n    return 0;\n}\n",
  "y": "",
  "input": "int main() {\n    int sum = 0;\n    while (sum <= 10) sum = sum + 2;\n    return sum;\n}\n"
 },
 {
  "id": "lx-kwid",
  "kind": "lex",
  "name": "Keywords and identifiers",
  "group": "Lex: words",
  "note": "Remove the first rule and int becomes an identifier. The order of the rules decides when the length is equal.",
  "l": "%%\nint|float|char|if|else|while|for|return|void   printf(\"%-8s keyword\\n\", yytext);\n[A-Za-z_][A-Za-z0-9_]*    printf(\"%-8s identifier\\n\", yytext);\n[0-9]+                    printf(\"%-8s number\\n\", yytext);\n[ \\t\\n]                   ;\n.                         printf(\"%-8s other\\n\", yytext);\n%%\n",
  "y": "",
  "input": "int total; if x1 integer\n"
 },
 {
  "id": "lx-ident",
  "kind": "lex",
  "name": "Is it a valid identifier?",
  "group": "Lex: words",
  "note": "$ means: the line ends here. So the whole line must fit.",
  "l": "%%\n^[A-Za-z_][A-Za-z0-9_]*$   printf(\"%s is valid\\n\", yytext);\n^.*$                       printf(\"%s is not valid\\n\", yytext);\n\\n                         ;\n%%\n",
  "y": "",
  "input": "total\n_x9\n9lives\ntwo words\na-b\n"
 },
 {
  "id": "lx-abc",
  "kind": "lex",
  "name": "Replace abc with ABC",
  "group": "Lex: change a text",
  "note": "What no rule matches is copied by itself.",
  "l": "%%\nabc    printf(\"ABC\");\n%%\n",
  "y": "",
  "input": "xabcabc ab abc cab\nabcabcabc\n"
 },
 {
  "id": "lx-patterns",
  "kind": "lex",
  "name": "Recognise a*, a*b+ and abb",
  "group": "Lex: words",
  "note": "abb fits a*b+ too. It must stand before it.",
  "l": "%%\n^abb$      printf(\"%s: abb\\n\", yytext);\n^a*$       printf(\"%s: a*\\n\", yytext);\n^a*b+$     printf(\"%s: a*b+\\n\", yytext);\n^.+$       printf(\"%s: none of them\\n\", yytext);\n\\n         ;\n%%\n",
  "y": "",
  "input": "aaa\nabb\naabbb\nbb\naba\n"
 },
 {
  "id": "lx-spaces",
  "kind": "lex",
  "name": "A scanner that ignores spaces, tabs and new lines",
  "group": "Lex: change a text",
  "note": "Write nothing for white space and the token is dropped. Lab list, experiment 1.",
  "l": "%%\n[ \\t\\n]+                  ;\n[0-9]+                    printf(\"<num,%s> \", yytext);\n[A-Za-z_][A-Za-z0-9_]*    printf(\"<id,%s> \", yytext);\n\"<=\"|\">=\"|\"==\"|\"!=\"       printf(\"<relop,%s> \", yytext);\n.                         printf(\"<%s> \", yytext);\n%%\nint main() {\n    yylex();\n    printf(\"\\n\");\n    return 0;\n}\n",
  "y": "",
  "input": "sum   =   a\t+ 25\n   * ( b <= 7 )\n"
 },
 {
  "id": "lx-commentline",
  "kind": "lex",
  "name": "Is this line a comment?",
  "group": "Lex: words",
  "note": "Both kinds of C comments. Lab list, experiment 2.",
  "l": "%%\n^[ \\t]*\"//\".*$                      printf(\"comment:     %s\\n\", yytext);\n^[ \\t]*\"/*\"([^*\\n]|\\*+[^*/\\n])*\\*+\"/\"[ \\t]*$   printf(\"comment:     %s\\n\", yytext);\n^.*$                                printf(\"no comment:  %s\\n\", yytext);\n\\n                                  ;\n%%\n",
  "y": "",
  "input": "// a remark\nx = a / b;\n/* one line */\n/* not closed\nint y; // at the end\n"
 },
 {
  "id": "lx-nocomment",
  "kind": "lex",
  "name": "Take the comments out of a C program",
  "group": "Lex: change a text",
  "note": "A start condition is a second set of rules. While COMMENT is on, only its own rules count.",
  "l": "%x COMMENT\n%{\nint n = 0;\n%}\n%%\n\"/*\"              { BEGIN COMMENT; n++; }\n<COMMENT>\"*/\"     BEGIN INITIAL;\n<COMMENT>.|\\n     ;\n\"//\".*            n++;\n%%\nint main() {\n    yylex();\n    printf(\"\\n%d comments removed\\n\", n);\n    return 0;\n}\n",
  "y": "",
  "input": "int a; /* first\n   value */ int b; // second\nint c = a /* here */ + b;\n"
 },
 {
  "id": "lx-string",
  "kind": "lex",
  "name": "Texts in quotes, with \\n and \\\" inside",
  "group": "Lex: words",
  "note": "Everything between the quotes is one token. A quote with \\ before it doesn't end it.",
  "l": "%%\n\\\"([^\"\\\\\\n]|\\\\.)*\\\"    printf(\"string of %d characters: %s\\n\", yyleng - 2, yytext);\n\\\"([^\"\\\\\\n]|\\\\.)*      printf(\"never closed: %s\\n\", yytext);\n.|\\n                   ;\n%%\n",
  "y": "",
  "input": "printf(\"Hello\"); puts(\"say \\\"hi\\\"\");\nx = \"open\n"
 },
 {
  "id": "lx-numbers",
  "kind": "lex",
  "name": "Whole numbers and decimal numbers, positive and negative",
  "group": "Lex: words",
  "note": "Four classes. The longest match keeps 2.5 together.",
  "l": "%{\nint pi = 0, ni = 0, pf = 0, nf = 0;\n%}\n%%\n\\+?[0-9]+             { pi++; printf(\"%s positive whole number\\n\", yytext); }\n-[0-9]+               { ni++; printf(\"%s negative whole number\\n\", yytext); }\n\\+?[0-9]*\\.[0-9]+     { pf++; printf(\"%s positive decimal number\\n\", yytext); }\n-[0-9]*\\.[0-9]+       { nf++; printf(\"%s negative decimal number\\n\", yytext); }\n[ \\t\\n]               ;\n%%\nint main() {\n    yylex();\n    printf(\"%d %d %d %d\\n\", pi, ni, pf, nf);\n    return 0;\n}\n",
  "y": "",
  "input": "12 -7 3.14 -0.5 +8 .25\n"
 },
 {
  "id": "lx-evenodd",
  "kind": "lex",
  "name": "Even and odd numbers",
  "group": "Lex: count and find",
  "note": "The last digit decides, so no calculation is needed.",
  "l": "%%\n[0-9]*[02468]    printf(\"%s even\\n\", yytext);\n[0-9]*[13579]    printf(\"%s odd\\n\", yytext);\n[ \\t\\n]          ;\n%%\n",
  "y": "",
  "input": "10 7 135 2048 9\n"
 },
 {
  "id": "lx-printf",
  "kind": "lex",
  "name": "Exchange printf and scanf with writef and readf",
  "group": "Lex: change a text",
  "note": "Counts them as well. A common lab question.",
  "l": "%{\nint p = 0, s = 0;\n%}\n%%\n\"printf\"    { p++; printf(\"writef\"); }\n\"scanf\"     { s++; printf(\"readf\"); }\n%%\nint main() {\n    yylex();\n    printf(\"\\nprintf: %d, scanf: %d\\n\", p, s);\n    return 0;\n}\n",
  "y": "",
  "input": "printf(\"n? \"); scanf(\"%d\", &n);\nprintf(\"%d\", n);\n"
 },
 {
  "id": "lx-longest",
  "kind": "lex",
  "name": "The longest word",
  "group": "Lex: count and find",
  "note": "yytext is overwritten by the next token, so the word is copied.",
  "l": "%{\nint max = 0;\nchar word[100];\n%}\n%%\n[A-Za-z]+    if (yyleng > max) { max = yyleng; strcpy(word, yytext); }\n.|\\n         ;\n%%\nint main() {\n    yylex();\n    printf(\"%s has %d letters\\n\", word, max);\n    return 0;\n}\n",
  "y": "",
  "input": "The optimizer moves loop invariant calculations\n"
 },
 {
  "id": "lx-capital",
  "kind": "lex",
  "name": "Words that begin with a capital letter",
  "group": "Lex: count and find",
  "note": "The second rule swallows all other words whole. Without it, the P in iPhone would start a word.",
  "l": "%%\n[A-Z][a-z]*    printf(\"%s\\n\", yytext);\n[a-z]+[A-Za-z]*   ;\n.|\\n           ;\n%%\n",
  "y": "",
  "input": "Ravi reads about Lex and Yacc in Bhopal on his iPhone\n"
 },
 {
  "id": "lx-lineno",
  "kind": "lex",
  "name": "Add line numbers",
  "group": "Lex: change a text",
  "note": "yylineno counts the lines by itself.",
  "l": "%option yylineno\n%%\n^.*\\n     printf(\"%3d  %s\", yylineno - 1, yytext);\n%%\n",
  "y": "",
  "input": "int main() {\n    return 0;\n}\n"
 },
 {
  "id": "lx-caesar",
  "kind": "lex",
  "name": "Caesar cipher: move every letter by three",
  "group": "Lex: change a text",
  "note": "The remainder brings x, y and z back to the start.",
  "l": "%%\n[a-z]    putchar((yytext[0] - 'a' + 3) % 26 + 'a');\n[A-Z]    putchar((yytext[0] - 'A' + 3) % 26 + 'A');\n%%\n",
  "y": "",
  "input": "Meet me at 5, xyz\n"
 },
 {
  "id": "lx-histogram",
  "kind": "lex",
  "name": "How long are the words? A histogram",
  "group": "Lex: count and find",
  "note": "An array counts the lengths.",
  "l": "%{\nint len[20], i, j;\n%}\n%%\n[A-Za-z]+    if (yyleng < 20) len[yyleng]++;\n.|\\n         ;\n%%\nint main() {\n    yylex();\n    for (i = 1; i < 20; i++)\n        if (len[i]) {\n            printf(\"%2d \", i);\n            for (j = 0; j < len[i]; j++) printf(\"*\");\n            printf(\"\\n\");\n        }\n    return 0;\n}\n",
  "y": "",
  "input": "a scanner cuts the text into words and a parser puts them into a tree\n"
 },
 {
  "id": "lx-html",
  "kind": "lex",
  "name": "Find the HTML tags",
  "group": "Lex: words",
  "note": "[^>]+ means: everything except the closing bracket.",
  "l": "%%\n\"<\"[^>]+\">\"    printf(\"%s\\n\", yytext);\n.|\\n           ;\n%%\n",
  "y": "",
  "input": "<html><body class=\"x\">Hello <b>World</b></body></html>\n"
 },
 {
  "id": "lx-email",
  "kind": "lex",
  "name": "E-mail addresses and phone numbers",
  "group": "Lex: words",
  "note": "Names for parts of a pattern make it readable: {NAME}@{NAME}",
  "l": "NAME    [A-Za-z0-9]+\nDOT     \\.\n%%\n{NAME}({DOT}{NAME})*@{NAME}({DOT}{NAME})+    printf(\"mail  %s\\n\", yytext);\n[6-9][0-9]{9}                                 printf(\"phone %s\\n\", yytext);\n[A-Za-z0-9]+                                  ;\n.|\\n                                          ;\n%%\n",
  "y": "",
  "input": "Write to asha.k@mail.example.in or call 9876543210, not 12345.\n"
 },
 {
  "id": "lx-date",
  "kind": "lex",
  "name": "Dates like 15/08/1947",
  "group": "Lex: words",
  "note": "The ranges of day and month are written as choices.",
  "l": "D    (0[1-9]|[12][0-9]|3[01])\nM    (0[1-9]|1[0-2])\n%%\n{D}\"/\"{M}\"/\"[0-9]{4}    printf(\"%s is a date\\n\", yytext);\n[0-9/]+                 printf(\"%s is no date\\n\", yytext);\n[ \\t\\n]                 ;\n%%\n",
  "y": "",
  "input": "15/08/1947 32/01/2026 26/01/1950 5/6/26\n"
 },
 {
  "id": "lx-operators",
  "kind": "lex",
  "name": "Arithmetic, relational and logical operators",
  "group": "Lex: words",
  "note": "== is longer than =, so it wins, whatever the order is.",
  "l": "%%\n\"+\"|\"-\"|\"*\"|\"/\"|\"%\"              printf(\"%-3s arithmetic\\n\", yytext);\n\"<\"|\">\"|\"<=\"|\">=\"|\"==\"|\"!=\"      printf(\"%-3s relational\\n\", yytext);\n\"&&\"|\"||\"|\"!\"                    printf(\"%-3s logical\\n\", yytext);\n\"=\"                              printf(\"%-3s assignment\\n\", yytext);\n[^-+*/%<>=!&|]                   ;\n%%\n",
  "y": "",
  "input": "a = b + c; if (a == b && a <= 4 || !x) y = y % 2;\n"
 },
 {
  "id": "lx-headers",
  "kind": "lex",
  "name": "Which header files does the program use?",
  "group": "Lex: words",
  "note": "The preprocessor lines start with #.",
  "l": "%x HEADER\n%%\n^#[ ]*include[ ]*       BEGIN(HEADER);\n<HEADER>[<\"][^>\"\\n]+    printf(\"%s\\n\", yytext + 1);\n<HEADER>.|\\n            BEGIN(INITIAL);\n.|\\n                    ;\n%%\n",
  "y": "",
  "input": "#include <stdio.h>\n# include \"tree.h\"\nint main() { return 0; }\n"
 },
 {
  "id": "lx-relop",
  "kind": "lex",
  "name": "Look ahead: DO loop or a name?",
  "group": "Lex: how it decides",
  "note": "r/s matches r only if s follows. s stays for the next token. The old problem of Fortran.",
  "l": "%%\nDO/[ ]*[A-Z]+[ ]*=[ ]*[0-9]+,    printf(\"[DO loop]\");\n[A-Z]+[0-9]*                      printf(\"[name %s]\", yytext);\n%%\n",
  "y": "",
  "input": "DO I = 1,25\nDO I = 1.25\n"
 },
 {
  "id": "lx-longestmatch",
  "kind": "lex",
  "name": "The longest match wins",
  "group": "Lex: how it decides",
  "note": "Look at the coloured input: ifx is one name, not if and x.",
  "l": "%%\nif              printf(\"IF \");\n[a-z]+          printf(\"NAME(%s) \", yytext);\n[0-9]+          printf(\"INT(%s) \", yytext);\n[0-9]+\\.[0-9]+  printf(\"REAL(%s) \", yytext);\n[ \\n]           ;\n%%\n",
  "y": "",
  "input": "if ifx fi 12 12.5 12.x\n"
 },
 {
  "id": "lx-dead",
  "kind": "lex",
  "name": "A rule that can never win",
  "group": "Lex: how it decides",
  "note": "The lab says which rule it is, as flex does. Put it before the name.",
  "l": "%%\n[a-z]+    printf(\"name %s\\n\", yytext);\nwhile     printf(\"keyword %s\\n\", yytext);\n[ \\n]     ;\n%%\n",
  "y": "",
  "input": "while count\n"
 },
 {
  "id": "lx-less",
  "kind": "lex",
  "name": "Give a part back with yyless",
  "group": "Lex: how it decides",
  "note": "yyless(3) keeps three characters, the others are read again.",
  "l": "%%\nfoobar    { printf(\"[%s]\", yytext); yyless(3); }\n[a-z]+    printf(\"(%s)\", yytext);\n\\n        printf(\"\\n\");\n%%\n",
  "y": "",
  "input": "foobar\n"
 },
 {
  "id": "lx-binary",
  "kind": "lex",
  "name": "Binary numbers divisible by 3",
  "group": "Lex: how it decides",
  "note": "The pattern is the machine with three remainders. Compare the tab Machine.",
  "l": "%%\n^(0|1(01*0)*1)+$    printf(\"%s is divisible by 3\\n\", yytext);\n^[01]+$             printf(\"%s is not\\n\", yytext);\n\\n                  ;\n%%\n",
  "y": "",
  "input": "0\n11\n101\n110\n1001\n"
 },
 {
  "id": "lx-roman",
  "kind": "lex",
  "name": "Roman numbers up to 3999",
  "group": "Lex: words",
  "note": "Each part can be missing, so the empty word would fit too. The lookahead for a letter at the start avoids that here.",
  "l": "%%\nM{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{1,3}|V)    printf(\"%s \", yytext);\n[A-Z]+    printf(\"(%s?) \", yytext);\n[ \\n]     ;\n%%\n",
  "y": "",
  "input": "XIV MCMXCIX IIII VIII\n"
 },
 {
  "id": "lx-frequency",
  "kind": "lex",
  "name": "How often does each word appear?",
  "group": "Lex: count and find",
  "note": "The small symbol table of a compiler works like this.",
  "l": "%{\nchar name[50][20];\nint count[50], n = 0;\nvoid add(char *s) {\n    int i;\n    for (i = 0; i < n; i++)\n        if (strcmp(name[i], s) == 0) { count[i]++; return; }\n    strcpy(name[n], s);\n    count[n++] = 1;\n}\n%}\n%%\n[a-z]+    add(yytext);\n.|\\n      ;\n%%\nint main() {\n    int i;\n    yylex();\n    for (i = 0; i < n; i++) printf(\"%-8s %d\\n\", name[i], count[i]);\n    return 0;\n}\n",
  "y": "",
  "input": "to be or not to be that is the question to ask\n"
 },
 {
  "id": "lx-calc",
  "kind": "lex",
  "name": "A calculator with Lex only",
  "group": "Lex: how it decides",
  "note": "It works from left to right and knows no rank: 2+3*4 gives 20. A parser is missing.",
  "l": "%{\nint value = 0, op = '+';\nvoid use(int x) {\n    if (op == '+') value += x;\n    if (op == '-') value -= x;\n    if (op == '*') value *= x;\n    if (op == '/') value /= x;\n}\n%}\n%%\n[0-9]+     use(atoi(yytext));\n[-+*/]     op = yytext[0];\n\\n         { printf(\"= %d\\n\", value); value = 0; op = '+'; }\n[ ]        ;\n%%\n",
  "y": "",
  "input": "2 + 3\n2 + 3 * 4\n"
 },
 {
  "id": "lx-nested",
  "kind": "lex",
  "name": "Nested comments with a counter",
  "group": "Lex: how it decides",
  "note": "A finite automaton can't count. The variable depth does it.",
  "l": "%x C\n%{\nint depth = 0;\n%}\n%%\n\"/*\"        { depth = 1; BEGIN(C); }\n<C>\"/*\"     depth++;\n<C>\"*/\"     if (--depth == 0) BEGIN(INITIAL);\n<C>.|\\n     ;\n<C><<EOF>>  { printf(\"[comment never closed, depth %d]\\n\", depth); BEGIN(INITIAL); }\n%%\n",
  "y": "",
  "input": "a /* one /* two */ still */ b\nc /* open\n"
 },
 {
  "id": "lx-symbols",
  "kind": "lex",
  "name": "A symbol table while scanning",
  "group": "Lex: count and find",
  "note": "Each new name gets the next place. Later the token carries only this place.",
  "l": "%{\nchar table[30][20];\nint n = 0;\nint lookup(char *s) {\n    int i;\n    for (i = 0; i < n; i++) if (!strcmp(table[i], s)) return i;\n    strcpy(table[n], s);\n    return n++;\n}\n%}\n%%\nint|float|return     printf(\"<%s> \", yytext);\n[a-z][a-z0-9]*       printf(\"<id,%d> \", lookup(yytext));\n[0-9]+               printf(\"<num,%s> \", yytext);\n[ \\t]                ;\n\\n                   printf(\"\\n\");\n.                    printf(\"<%s> \", yytext);\n%%\nint main() {\n    int i;\n    yylex();\n    for (i = 0; i < n; i++) printf(\"%d  %s\\n\", i, table[i]);\n    return 0;\n}\n",
  "y": "",
  "input": "int rate = 60;\nfloat pos = init + rate * 60;\n"
 },
 {
  "id": "yc-calc",
  "kind": "lex",
  "name": "A calculator",
  "group": "Yacc: expressions",
  "note": "$$ is the value of the left side, $1 the value of the first word. Lab list: calculator with semantic rules.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+    { yylval = atoi(yytext); return NUMBER; }\n[ \\t]     ;\n\\n        return '\\n';\n.         return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token NUMBER\n%%\nlines : lines expr '\\n'   { printf(\"= %d\\n\", $2); }\n      | lines '\\n'\n      |\n      ;\nexpr  : expr '+' term     { $$ = $1 + $3; }\n      | expr '-' term     { $$ = $1 - $3; }\n      | term\n      ;\nterm  : term '*' factor   { $$ = $1 * $3; }\n      | term '/' factor   { if ($3 == 0) { yyerror(\"division by zero\"); $$ = 0; } else $$ = $1 / $3; }\n      | factor\n      ;\nfactor: '(' expr ')'      { $$ = $2; }\n      | NUMBER\n      ;\n%%\nint main() { return yyparse(); }\n",
  "input": "2 + 3 * 4\n(2 + 3) * 4\n8 / (4 - 4)\n"
 },
 {
  "id": "yc-prec",
  "kind": "lex",
  "name": "The same calculator with %left and %right",
  "group": "Yacc: expressions",
  "note": "One variable and a table of ranks. The lower line binds tighter. Remove %left and look at the conflicts.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+    { yylval = atoi(yytext); return NUMBER; }\n[ \\t]     ;\n\\n        return '\\n';\n.         return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\n#include <math.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token NUMBER\n%left '+' '-'\n%left '*' '/'\n%right '^'\n%right UMINUS\n%%\nlines : lines expr '\\n'   { printf(\"= %d\\n\", $2); }\n      |\n      ;\nexpr  : expr '+' expr     { $$ = $1 + $3; }\n      | expr '-' expr     { $$ = $1 - $3; }\n      | expr '*' expr     { $$ = $1 * $3; }\n      | expr '/' expr     { $$ = $1 / $3; }\n      | expr '^' expr     { $$ = (int) pow($1, $3); }\n      | '-' expr %prec UMINUS   { $$ = -$2; }\n      | '(' expr ')'      { $$ = $2; }\n      | NUMBER\n      ;\n%%\nint main() { return yyparse(); }\n",
  "input": "10 - 4 - 3\n2 ^ 3 ^ 2\n-5 + 2 * 3\n"
 },
 {
  "id": "yc-vars",
  "kind": "lex",
  "name": "A calculator with variables",
  "group": "Yacc: expressions",
  "note": "a to z are kept in an array. The union gives each word its own type.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+(\\.[0-9]+)?   { yylval.num = atof(yytext); return NUMBER; }\n[a-z]               { yylval.var = yytext[0] - 'a'; return VAR; }\n[ \\t]               ;\n\\n                  return '\\n';\n.                   return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\ndouble mem[26];\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%union { double num; int var; }\n%token <num> NUMBER\n%token <var> VAR\n%type <num> expr\n%left '+' '-'\n%left '*' '/'\n%%\nlines : lines line\n      |\n      ;\nline  : VAR '=' expr '\\n'   { mem[$1] = $3; }\n      | expr '\\n'           { printf(\"%g\\n\", $1); }\n      | '\\n'\n      | error '\\n'          { yyerrok; }\n      ;\nexpr  : expr '+' expr       { $$ = $1 + $3; }\n      | expr '-' expr       { $$ = $1 - $3; }\n      | expr '*' expr       { $$ = $1 * $3; }\n      | expr '/' expr       { $$ = $1 / $3; }\n      | '(' expr ')'        { $$ = $2; }\n      | NUMBER\n      | VAR                 { $$ = mem[$1]; }\n      ;\n%%\nint main() { return yyparse(); }\n",
  "input": "a = 2.5\nb = a * 4\nb - 1\na + + 3\nb / a\n"
 },
 {
  "id": "yc-valid",
  "kind": "lex",
  "name": "Is this arithmetic expression valid?",
  "group": "Yacc: valid or not",
  "note": "No actions are needed. yyparse gives 0 for yes.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[a-zA-Z_][a-zA-Z0-9_]*    return ID;\n[0-9]+                    return NUMBER;\n[ \\t]                     ;\n\\n                        return 0;\n.                         return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\nint yylex();\nint yyerror(char *s) { return 0; }\n%}\n%token ID NUMBER\n%left '+' '-'\n%left '*' '/'\n%%\ne : e '+' e | e '-' e | e '*' e | e '/' e\n  | '(' e ')'\n  | ID | NUMBER\n  ;\n%%\nint main() {\n    int i;\n    for (i = 0; i < 3; i++) {\n        if (yyparse() == 0) printf(\"valid\\n\");\n        else { printf(\"not valid\\n\"); while (yychar > 0) yychar = yylex(); }\n    }\n    return 0;\n}\n",
  "input": "a + b * 3\n(x - 2\ny * (z / 4)\n"
 },
 {
  "id": "yc-anb",
  "kind": "lex",
  "name": "Strings a^n b with at least ten a",
  "group": "Yacc: valid or not",
  "note": "The rule counts, the action checks the number.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\na      return 'a';\nb      return 'b';\n\\n     return 0;\n.      return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\nint n = 0;\nint yylex();\nint yyerror(char *s) { printf(\"wrong form\\n\"); return 0; }\n%}\n%%\ns : list 'b'      { if (n >= 10) printf(\"valid, %d times a\\n\", n); else printf(\"only %d times a\\n\", n); }\n  ;\nlist : list 'a'   { n++; }\n     |\n     ;\n%%\nint main() { return yyparse(); }\n",
  "input": "aaaaaaaaaaaab\n"
 },
 {
  "id": "yc-anbn",
  "kind": "lex",
  "name": "Strings a^n b^n",
  "group": "Yacc: valid or not",
  "note": "No finite automaton can do this. The stack of the parser remembers every a.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\na      return A;\nb      return B;\n\\n     return 0;\n.      return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\nint yylex();\nint yyerror(char *s) { printf(\"not of the form a^n b^n\\n\"); return 0; }\n%}\n%token A B\n%%\nline : s          { printf(\"yes, n = %d\\n\", $1); }\n     ;\ns : A s B         { $$ = $2 + 1; }\n  |               { $$ = 0; }\n  ;\n%%\nint main() { return yyparse(); }\n",
  "input": "aaabbb\n"
 },
 {
  "id": "yc-postfix",
  "kind": "lex",
  "name": "Infix to postfix",
  "group": "Yacc: translate",
  "note": "An S-attributed translation: print when a rule is finished.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[a-z]     { yylval = yytext[0]; return ID; }\n[ \\t]     ;\n\\n        return '\\n';\n.         return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token ID\n%left '+' '-'\n%left '*' '/'\n%right '^'\n%%\nlines : lines e '\\n'   { printf(\"\\n\"); }\n      |\n      ;\ne : e '+' e   { printf(\"+\"); }\n  | e '-' e   { printf(\"-\"); }\n  | e '*' e   { printf(\"*\"); }\n  | e '/' e   { printf(\"/\"); }\n  | e '^' e   { printf(\"^\"); }\n  | '(' e ')'\n  | ID        { printf(\"%c\", $1); }\n  ;\n%%\nint main() { return yyparse(); }\n",
  "input": "a + b * c\n(a + b) * c - d\na ^ b ^ c\n"
 },
 {
  "id": "yc-prefix",
  "kind": "lex",
  "name": "Infix to Polish notation (prefix)",
  "group": "Yacc: translate",
  "note": "The parts must be joined as texts, because the operator comes first.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[a-z]     { yylval.s = strdup(yytext); return ID; }\n[ \\t]     ;\n\\n        return '\\n';\n.         return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nchar *join(char c, char *a, char *b) {\n    char *r = malloc(strlen(a) + strlen(b) + 2);\n    sprintf(r, \"%c%s%s\", c, a, b);\n    return r;\n}\n%}\n%union { char *s; }\n%token <s> ID\n%type <s> e\n%left '+' '-'\n%left '*' '/'\n%%\nlines : lines e '\\n'   { printf(\"%s\\n\", $2); }\n      |\n      ;\ne : e '+' e   { $$ = join('+', $1, $3); }\n  | e '-' e   { $$ = join('-', $1, $3); }\n  | e '*' e   { $$ = join('*', $1, $3); }\n  | e '/' e   { $$ = join('/', $1, $3); }\n  | '(' e ')' { $$ = $2; }\n  | ID\n  ;\n%%\nint main() { return yyparse(); }\n",
  "input": "a + b * c\n(a + b) * (c - d)\n"
 },
 {
  "id": "yc-tac",
  "kind": "lex",
  "name": "Three-address code",
  "group": "Yacc: translate",
  "note": "Each operation gets a new temporary name. The value of a rule is the name in which its result stands.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[a-z]+|[0-9]+    { strcpy(yylval.place, yytext); return ID; }\n[ \\t]            ;\n\\n               return '\\n';\n.                return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\n#include <string.h>\nint t = 0;\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%union { char place[20]; }\n%token <place> ID\n%type <place> e\n%left '+' '-'\n%left '*' '/'\n%right UMINUS\n%%\nlines : lines ID '=' e '\\n'   { printf(\"%s = %s\\n\", $2, $4); }\n      |\n      ;\ne : e '+' e   { sprintf($$, \"t%d\", ++t); printf(\"%s = %s + %s\\n\", $$, $1, $3); }\n  | e '-' e   { sprintf($$, \"t%d\", ++t); printf(\"%s = %s - %s\\n\", $$, $1, $3); }\n  | e '*' e   { sprintf($$, \"t%d\", ++t); printf(\"%s = %s * %s\\n\", $$, $1, $3); }\n  | e '/' e   { sprintf($$, \"t%d\", ++t); printf(\"%s = %s / %s\\n\", $$, $1, $3); }\n  | '-' e %prec UMINUS   { sprintf($$, \"t%d\", ++t); printf(\"%s = minus %s\\n\", $$, $2); }\n  | '(' e ')' { strcpy($$, $2); }\n  | ID\n  ;\n%%\nint main() { return yyparse(); }\n",
  "input": "a = b * -c + b * -c\nx = (p + q) * (p + q) * 2\n"
 },
 {
  "id": "yc-quads",
  "kind": "lex",
  "name": "Quadruples in a table",
  "group": "Yacc: translate",
  "note": "Operator, first, second, result. The code is kept and printed at the end.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[a-z]     { yylval = yytext[0]; return ID; }\n[ \\t]     ;\n\\n        return 0;\n.         return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\nstruct quad { char op; int a, b, r; } q[50];\nint n = 0, temp = 0;\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nint emit(char op, int a, int b) {\n    q[n].op = op; q[n].a = a; q[n].b = b;\n    q[n].r = 1000 + temp++;\n    return q[n++].r;\n}\nvoid name(int x) {\n    if (x >= 1000) printf(\"  t%-3d\", x - 1000);\n    else if (x) printf(\"  %-4c\", x);\n    else printf(\"      \");\n}\n%}\n%token ID\n%left '+' '-'\n%left '*' '/'\n%%\ns : ID '=' e   { q[n].op = '='; q[n].a = $3; q[n].b = 0; q[n].r = $1; n++; }\n  ;\ne : e '+' e    { $$ = emit('+', $1, $3); }\n  | e '-' e    { $$ = emit('-', $1, $3); }\n  | e '*' e    { $$ = emit('*', $1, $3); }\n  | e '/' e    { $$ = emit('/', $1, $3); }\n  | '(' e ')'  { $$ = $2; }\n  | ID\n  ;\n%%\nint main() {\n    int i;\n    yyparse();\n    printf(\"     op   arg1  arg2  result\\n\");\n    for (i = 0; i < n; i++) {\n        printf(\"(%d)  %c \", i, q[i].op);\n        name(q[i].a); name(q[i].b); name(q[i].r);\n        printf(\"\\n\");\n    }\n    return 0;\n}\n",
  "input": "x = a + b * (c - d)\n"
 },
 {
  "id": "yc-tree",
  "kind": "lex",
  "name": "Build the syntax tree",
  "group": "Yacc: translate",
  "note": "Every action makes one node with malloc. Afterwards the tree is walked twice.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[a-z]     { yylval.c = yytext[0]; return ID; }\n[ \\t]     ;\n\\n        return 0;\n.         return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\n#include <stdlib.h>\nstruct node { char c; struct node *l, *r; };\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nstruct node *mk(char c, struct node *l, struct node *r) {\n    struct node *n = malloc(sizeof(struct node));\n    n->c = c; n->l = l; n->r = r;\n    return n;\n}\nvoid show(struct node *n, int d) {\n    if (!n) return;\n    show(n->r, d + 1);\n    printf(\"%*s%c\\n\", d * 4 + 1, \"\", n->c);\n    show(n->l, d + 1);\n}\nstruct node *root;\n%}\n%union { char c; struct node *n; }\n%token <c> ID\n%type <n> e\n%left '+' '-'\n%left '*' '/'\n%%\ns : e          { root = $1; }\n  ;\ne : e '+' e    { $$ = mk('+', $1, $3); }\n  | e '-' e    { $$ = mk('-', $1, $3); }\n  | e '*' e    { $$ = mk('*', $1, $3); }\n  | e '/' e    { $$ = mk('/', $1, $3); }\n  | '(' e ')'  { $$ = $2; }\n  | ID         { $$ = mk($1, NULL, NULL); }\n  ;\n%%\nint main() {\n    yyparse();\n    printf(\"The tree, turned to the left:\\n\");\n    show(root, 0);\n    return 0;\n}\n",
  "input": "a * (b + c) - d\n"
 },
 {
  "id": "yc-ifelse",
  "kind": "lex",
  "name": "Nested if and else: how deep?",
  "group": "Yacc: statements",
  "note": "%prec LOWER solves the conflict: an else belongs to the nearest if.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\nif        return IF;\nelse      return ELSE;\n[a-z]+    return ID;\n[ \\t\\n]   ;\n.         return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nint max(int a, int b) { return a > b ? a : b; }\n%}\n%token IF ELSE ID\n%nonassoc LOWER\n%nonassoc ELSE\n%%\nprog : s                  { printf(\"Depth of the if statements: %d\\n\", $1); }\n     ;\ns : IF '(' ID ')' s %prec LOWER     { $$ = $5 + 1; }\n  | IF '(' ID ')' s ELSE s          { $$ = max($5, $7) + 1; }\n  | ID ';'                          { $$ = 0; }\n  | '{' list '}'                    { $$ = $2; }\n  ;\nlist : list s             { $$ = max($1, $2); }\n     |                    { $$ = 0; }\n     ;\n%%\nint main() { return yyparse(); }\n",
  "input": "if (a) if (b) { x; if (c) y; } else z;\n"
 },
 {
  "id": "yc-loops",
  "kind": "lex",
  "name": "Check the syntax of for and while",
  "group": "Yacc: statements",
  "note": "With yylineno the message names the line. Lab list: syntactic categories.",
  "l": "%option yylineno\n%{\n#include \"y.tab.h\"\n%}\n%%\nfor       return FOR;\nwhile     return WHILE;\n\"++\"      return INC;\n\"<=\"      return LE;\n[a-z]+    return ID;\n[0-9]+    return NUM;\n[ \\t\\n]   ;\n.         return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\nextern int yylineno;\nint yylex();\nvoid yyerror(char *s) { printf(\"line %d: %s\\n\", yylineno, s); }\n%}\n%token FOR WHILE INC LE ID NUM\n%left '<' LE\n%left '+' '-'\n%left '*'\n%%\nprog : prog s\n     |\n     ;\ns : FOR '(' a ';' e ';' u ')' s    { printf(\"for loop is right\\n\"); }\n  | WHILE '(' e ')' s              { printf(\"while loop is right\\n\"); }\n  | a ';'\n  | u ';'\n  | '{' prog '}'\n  | error ';'                      { yyerrok; }\n  ;\na : ID '=' e ;\nu : ID INC | a ;\ne : e '+' e | e '-' e | e '*' e | e '<' e | e LE e | ID | NUM ;\n%%\nint main() { return yyparse(); }\n",
  "input": "for (i = 0; i < 10; i++) x = x + i;\nwhile (x <= 100) {\n    x = x * 2;\n    y = ;\n}\nz = 4;\n"
 },
 {
  "id": "yc-decl",
  "kind": "lex",
  "name": "Declarations and a symbol table",
  "group": "Yacc: statements",
  "note": "An inherited attribute: the type stands at the left, the names come later. A global variable carries it.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\nint       return INT;\nfloat     return FLOAT;\n[a-z]+    { yylval.name = strdup(yytext); return ID; }\n[0-9]+    { yylval.n = atoi(yytext); return NUM; }\n[ \\t\\n]   ;\n.         return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\n#include <string.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nint type, offset = 0, count = 0;\nchar *names[30];\nvoid enter(char *s, int n) {\n    int i, w = (type == 1 ? 4 : 8) * n;\n    for (i = 0; i < count; i++)\n        if (!strcmp(names[i], s)) { printf(\"%s is declared twice\\n\", s); return; }\n    names[count++] = s;\n    printf(\"%-6s %-6s offset %d\\n\", s, type == 1 ? \"int\" : \"float\", offset);\n    offset += w;\n}\n%}\n%union { char *name; int n; }\n%token INT FLOAT\n%token <name> ID\n%token <n> NUM\n%%\ndecls : decls type list ';'\n      |\n      ;\ntype  : INT      { type = 1; }\n      | FLOAT    { type = 2; }\n      ;\nlist  : list ',' var\n      | var\n      ;\nvar   : ID                { enter($1, 1); }\n      | ID '[' NUM ']'    { enter($1, $3); }\n      ;\n%%\nint main() {\n    yyparse();\n    printf(\"%d bytes\\n\", offset);\n    return 0;\n}\n",
  "input": "int i, a[10];\nfloat x, y;\nint i;\n"
 },
 {
  "id": "yc-bool",
  "kind": "lex",
  "name": "True or false: logical expressions",
  "group": "Yacc: expressions",
  "note": "|| has the lowest rank, then &&, then the comparisons, then !",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\ntrue      { yylval = 1; return BOOL; }\nfalse     { yylval = 0; return BOOL; }\n\"&&\"      return AND;\n\"||\"      return OR;\n[0-9]+    { yylval = atoi(yytext); return NUM; }\n[ \\t]     ;\n\\n        return '\\n';\n.         return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token BOOL NUM AND OR\n%left OR\n%left AND\n%right '!'\n%%\nlines : lines b '\\n'   { printf(\"%s\\n\", $2 ? \"true\" : \"false\"); }\n      |\n      ;\nb : b OR b         { $$ = $1 || $3; }\n  | b AND b        { $$ = $1 && $3; }\n  | '!' b          { $$ = !$2; }\n  | '(' b ')'      { $$ = $2; }\n  | NUM '<' NUM    { $$ = $1 < $3; }\n  | NUM '>' NUM    { $$ = $1 > $3; }\n  | BOOL\n  ;\n%%\nint main() { return yyparse(); }\n",
  "input": "true && !false\n3 < 5 && 2 > 7 || true\n!(1 < 2)\n"
 },
 {
  "id": "yc-errors",
  "kind": "lex",
  "name": "Go on after an error",
  "group": "Yacc: errors",
  "note": "The token error stands for everything up to the next semicolon. So one mistake doesn't hide the others.",
  "l": "%option yylineno\n%{\n#include \"y.tab.h\"\n%}\n%%\n[a-z]+    return ID;\n[0-9]+    return NUM;\n[ \\t\\n]   ;\n.         return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\nextern int yylineno;\nint yylex(), bad = 0;\nvoid yyerror(char *s) { printf(\"line %d: %s\\n\", yylineno, s); bad++; }\n%}\n%token ID NUM\n%left '+' '*'\n%%\nprog : prog stmt\n     |\n     ;\nstmt : ID '=' e ';'     { printf(\"line %d: fine\\n\", yylineno); }\n     | error ';'        { yyerrok; }\n     ;\ne : e '+' e | e '*' e | '(' e ')' | ID | NUM ;\n%%\nint main() {\n    yyparse();\n    printf(\"%d mistakes\\n\", bad);\n    return 0;\n}\n",
  "input": "a = 4 + 5;\nb = * 3;\nc = (a + b;\nd = a;\n"
 },
 {
  "id": "yc-switch",
  "kind": "lex",
  "name": "Print a case statement as jumps",
  "group": "Yacc: statements",
  "note": "Actions in the middle of a rule run before the rest is read.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\nswitch    return SWITCH;\ncase      return CASE;\ndefault   return DEFAULT;\nbreak     return BREAK;\n[a-z]+    { strcpy(yylval.s, yytext); return ID; }\n[0-9]+    { strcpy(yylval.s, yytext); return NUM; }\n[ \\t\\n]   ;\n.         return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\n#include <string.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nchar on[20];\nint next = 0;\n%}\n%union { char s[20]; }\n%token SWITCH CASE DEFAULT BREAK\n%token <s> ID NUM\n%%\nsw : SWITCH '(' ID ')'  { strcpy(on, $3); } '{' cases '}'   { printf(\"END:\\n\"); }\n   ;\ncases : cases one\n      |\n      ;\none : CASE NUM ':'   { printf(\"L%d: if %s != %s goto L%d\\n\", next, on, $2, next + 1); next++; } body\n    | DEFAULT ':'    { printf(\"L%d:\\n\", next++); } body\n    ;\nbody : ID ';' BREAK ';'   { printf(\"    call %s\\n    goto END\\n\", $1); }\n     ;\n%%\nint main() { return yyparse(); }\n",
  "input": "switch (day) {\n    case 1: work; break;\n    case 7: rest; break;\n    default: wait; break;\n}\n"
 },
 {
  "id": "yc-json",
  "kind": "lex",
  "name": "Is it valid JSON?",
  "group": "Yacc: valid or not",
  "note": "Lists in lists in objects: a grammar for the format that nearly every website uses.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n\\\"([^\"\\\\]|\\\\.)*\\\"                      return STRING;\n-?[0-9]+(\\.[0-9]+)?([eE][+-]?[0-9]+)?  return NUMBER;\ntrue|false|null                        return WORD;\n[ \\t\\n]                                ;\n.                                      return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\nint yylex(), pairs = 0;\nvoid yyerror(char *s) { printf(\"not valid: %s\\n\", s); }\n%}\n%token STRING NUMBER WORD\n%%\ntop : value               { printf(\"valid, %d pairs\\n\", pairs); }\n    ;\nvalue : STRING | NUMBER | WORD\n      | '{' '}' | '{' members '}'\n      | '[' ']' | '[' items ']'\n      ;\nmembers : pair | members ',' pair ;\npair : STRING ':' value   { pairs++; }\n     ;\nitems : value | items ',' value ;\n%%\nint main() { return yyparse(); }\n",
  "input": "{ \"lab\": \"ParseTree\", \"units\": [1, 2, 3, 4, 5], \"free\": true, \"by\": { \"name\": \"A\" } }\n"
 },
 {
  "id": "yc-typecheck",
  "kind": "lex",
  "name": "A small type checker",
  "group": "Yacc: errors",
  "note": "The value of a rule is its type. int and float give float, a comparison gives bool.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+\\.[0-9]+   return FLOAT;\n[0-9]+           return INT;\ntrue|false       return BOOL;\n[ \\t]            ;\n\\n               return '\\n';\n.                return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nchar *name[] = { \"type error\", \"int\", \"float\", \"bool\" };\nint arith(int a, int b) {\n    if (a == 0 || b == 0 || a == 3 || b == 3) return 0;\n    return a > b ? a : b;\n}\n%}\n%token INT FLOAT BOOL\n%left '<'\n%left '+' '-'\n%left '*' '/'\n%%\nlines : lines e '\\n'  { printf(\"%s\\n\", name[$2]); }\n      |\n      ;\ne : e '+' e    { $$ = arith($1, $3); }\n  | e '-' e    { $$ = arith($1, $3); }\n  | e '*' e    { $$ = arith($1, $3); }\n  | e '/' e    { $$ = arith($1, $3); }\n  | e '<' e    { $$ = arith($1, $3) ? 3 : 0; }\n  | '(' e ')'  { $$ = $2; }\n  | INT        { $$ = 1; }\n  | FLOAT      { $$ = 2; }\n  | BOOL       { $$ = 3; }\n  ;\n%%\nint main() { return yyparse(); }\n",
  "input": "2 + 3\n2 + 3.5 * 4\n1 < 2.5\ntrue + 1\n"
 },
 {
  "id": "yc-interp",
  "kind": "lex",
  "name": "An interpreter for a tiny language",
  "group": "Yacc: statements",
  "note": "Loops can't be executed while they are read. So a tree is built first and then run.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\nwhile     return WHILE;\nprint     return PRINT;\n[0-9]+    { yylval.n = atoi(yytext); return NUM; }\n[a-z]     { yylval.n = yytext[0] - 'a'; return VAR; }\n[ \\t\\n]   ;\n.         return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\n#include <stdlib.h>\ntypedef struct node { int k, n; struct node *a, *b; } node;\nint mem[26];\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nnode *mk(int k, int n, node *a, node *b) {\n    node *p = malloc(sizeof(node));\n    p->k = k; p->n = n; p->a = a; p->b = b;\n    return p;\n}\nint run(node *p) {\n    if (!p) return 0;\n    switch (p->k) {\n        case 'n': return p->n;\n        case 'v': return mem[p->n];\n        case '=': return mem[p->n] = run(p->a);\n        case 'w': while (run(p->a)) run(p->b); return 0;\n        case 'p': printf(\"%d\\n\", run(p->a)); return 0;\n        case ';': run(p->a); return run(p->b);\n        case '+': return run(p->a) + run(p->b);\n        case '-': return run(p->a) - run(p->b);\n        case '*': return run(p->a) * run(p->b);\n        case '<': return run(p->a) < run(p->b);\n    }\n    return 0;\n}\n%}\n%union { int n; struct node *t; }\n%token WHILE PRINT\n%token <n> NUM VAR\n%type <t> prog stmt e\n%left '<'\n%left '+' '-'\n%left '*'\n%%\ntop  : prog                      { run($1); }\n     ;\nprog : prog stmt                 { $$ = mk(';', 0, $1, $2); }\n     |                           { $$ = NULL; }\n     ;\nstmt : VAR '=' e ';'             { $$ = mk('=', $1, $3, NULL); }\n     | PRINT e ';'               { $$ = mk('p', 0, $2, NULL); }\n     | WHILE '(' e ')' stmt      { $$ = mk('w', 0, $3, $5); }\n     | '{' prog '}'              { $$ = $2; }\n     ;\ne    : e '+' e                   { $$ = mk('+', 0, $1, $3); }\n     | e '-' e                   { $$ = mk('-', 0, $1, $3); }\n     | e '*' e                   { $$ = mk('*', 0, $1, $3); }\n     | e '<' e                   { $$ = mk('<', 0, $1, $3); }\n     | '(' e ')'                 { $$ = $2; }\n     | NUM                       { $$ = mk('n', $1, NULL, NULL); }\n     | VAR                       { $$ = mk('v', $1, NULL, NULL); }\n     ;\n%%\nint main() { return yyparse(); }\n",
  "input": "n = 5; f = 1;\nwhile (0 < n) { f = f * n; n = n - 1; }\nprint f;\n"
 },
 {
  "id": "yc-conflict",
  "kind": "lex",
  "name": "A grammar with a conflict",
  "group": "Yacc: errors",
  "note": "Yacc shifts and only warns. The result is wrong: 10-4-3 becomes 9. The tab Conflicts shows both trees.",
  "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+    { yylval = atoi(yytext); return NUM; }\n[ \\t]     ;\n\\n        return '\\n';\n.         return yytext[0];\n%%\n",
  "y": "%{\n#include <stdio.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token NUM\n%%\nlines : lines e '\\n'  { printf(\"= %d\\n\", $2); }\n      |\n      ;\ne : e '-' e   { $$ = $1 - $3; }\n  | NUM\n  ;\n%%\nint main() { return yyparse(); }\n",
  "input": "10 - 4 - 3\n"
 },
 {
  "id": "t-sum",
  "kind": "tac",
  "name": "Sum of an array",
  "group": "Three-address code",
  "note": "Written as in the books: 4 * i is the offset in bytes.",
  "on": [
   "motion",
   "strength",
   "copies",
   "dead"
  ],
  "code": "     n = read\n     s = 0\n     i = 0\nL1:  if i >= n goto L2\n     t1 = read\n     s = s + t1\n     i = i + 1\n     goto L1\nL2:  print s\n",
  "input": "3 10 20 30"
 },
 {
  "id": "t-dot",
  "kind": "tac",
  "name": "Dot product with 4 * i",
  "group": "Three-address code",
  "note": "The classic for strength reduction and common subexpressions.",
  "on": [
   "cse",
   "copies",
   "strength",
   "dead",
   "jumps"
  ],
  "code": "     i = 0\nL0:  a[i] = i\n     b[i] = 2\n     i = i + 1\n     if i < 40 goto L0\n     prod = 0\n     i = 0\nL1:  t1 = 4 * i\n     t2 = a[t1]\n     t3 = 4 * i\n     t4 = b[t3]\n     t5 = t2 * t4\n     prod = prod + t5\n     i = i + 1\n     if i < 10 goto L1\n     print prod\n",
  "input": ""
 },
 {
  "id": "t-block",
  "kind": "tac",
  "name": "One basic block",
  "group": "Three-address code",
  "note": "Look at the DAG and at the machine code.",
  "on": [
   "cse",
   "copies",
   "dead"
  ],
  "code": "a = read\nb = read\nc = read\nd = a + b\ne = d * c\nf = a + b\ng = f * c\nprint e, g\n",
  "input": "1 2 3"
 },
 {
  "id": "t-power",
  "kind": "tac",
  "name": "Fast power",
  "group": "Three-address code",
  "note": "Square and halve: few rounds even for large exponents.",
  "on": [
   "copies",
   "dead",
   "jumps"
  ],
  "code": "     x = read\n     n = read\n     r = 1\nL1:  if n == 0 goto L3\n     t = n % 2\n     if t == 0 goto L2\n     r = r * x\nL2:  x = x * x\n     n = n / 2\n     goto L1\nL3:  print r\n",
  "input": "3 5"
 },
 {
  "id": "t-irreducible",
  "kind": "tac",
  "name": "A loop with two entrances",
  "group": "Three-address code",
  "note": "Not reducible: goto can jump into the middle. No structured program gives this graph.",
  "on": [
   "copies",
   "dead"
  ],
  "code": "     n = read\n     if n > 5 goto L2\nL1:  n = n + 1\nL2:  n = n + 2\n     if n < 20 goto L1\n     print n\n",
  "input": "3"
 }
];
