// Made by build.mjs from content/
// The list of the programs and exercises for the website
export const labs = [
 {
  "id": "c-average",
  "group": "Small programs",
  "name": "Average of the marks",
  "note": "One line with a division, a call and a conversion. Press any line to see what became of it.",
  "code": "float average(int a[], int n) {\n  int sum = 0;\n  for (int i = 0; i < n; i++)\n    sum += a[i];\n  return sum / (float) n;\n}\n\nint main() {\n  int marks[5] = {72, 85, 64, 91, 58};\n  float m = average(marks, 5);\n  if (m >= 60 && m < 75)\n    print(\"First division\", m);\n  else\n    print(\"Mean\", m);\n  return 0;\n}\n",
  "input": "",
  "out": "Output:\nFirst division 74\n\nThree-address code:\naverage:\n   0  sum = 0\n   1  i = 0\n   2  if i < n goto 4\n   3  goto 8\n   4  t1 = a[i]\n   5  sum = sum + t1\n   6  i = i + 1\n   7  goto 2\n   8  t2 = (float) sum\n   9  t3 = (float) n\n  10  t4 = t2 / t3\n  11  return t4\nmain:\n   0  marks[0] = 72\n   1  marks[1] = 85\n   2  marks[2] = 64\n   3  marks[3] = 91\n   4  marks[4] = 58\n   5  param marks\n   6  param 5\n   7  m = call average, 2\n   8  if m >= 60.0 goto 10\n   9  goto 14\n  10  if m < 75.0 goto 12\n  11  goto 14\n  12  print \"First division\", m\n  13  goto 15\n  14  print \"Mean\", m\n  15  return 0\n"
 },
 {
  "id": "c-60",
  "group": "Small programs",
  "name": "position = initial + rate * 60",
  "note": "The example from every compiler book. 60 is an int and must become a float.",
  "code": "int main() {\n  float initial = 10, rate = 2.5, position;\n  position = initial + rate * 60;\n  print(position);\n  return 0;\n}\n",
  "input": "",
  "out": "Output:\n160\n\nThree-address code:\nmain:\n   0  initial = 10.0\n   1  rate = 2.5\n   2  t1 = rate * 60.0\n   3  position = initial + t1\n   4  print position\n   5  return 0\n"
 },
 {
  "id": "c-swap",
  "group": "Small programs",
  "name": "Exchange two numbers",
  "note": "Three assignments. How many registers are needed?",
  "code": "int main() {\n  int a = read();\n  int b = read();\n  int t = a;\n  a = b;\n  b = t;\n  print(a, b);\n  return 0;\n}\n",
  "input": "5 8",
  "out": "Output:\n8 5\n\nThree-address code:\nmain:\n   0  a = read\n   1  b = read\n   2  t = a\n   3  a = b\n   4  b = t\n   5  print a, b\n   6  return 0\n"
 },
 {
  "id": "c-fact",
  "group": "Small programs",
  "name": "Factorial with recursion",
  "note": "Look at Run: every call gets its own activation record.",
  "code": "int fact(int n) {\n  if (n <= 1)\n    return 1;\n  return n * fact(n - 1);\n}\n\nint main() {\n  print(fact(read()));\n  return 0;\n}\n",
  "input": "5",
  "out": "Output:\n120\n\nThree-address code:\nfact:\n   0  if n <= 1 goto 2\n   1  goto 3\n   2  return 1\n   3  t1 = n\n   4  t2 = n - 1\n   5  param t2\n   6  t3 = call fact, 1\n   7  t4 = t1 * t3\n   8  return t4\nmain:\n   0  t5 = read\n   1  param t5\n   2  t6 = call fact, 1\n   3  print t6\n   4  return 0\n"
 },
 {
  "id": "c-gcd",
  "group": "Small programs",
  "name": "Greatest common divisor",
  "note": "A while loop with a remainder.",
  "code": "int gcd(int a, int b) {\n  while (b != 0) {\n    int r = a % b;\n    a = b;\n    b = r;\n  }\n  return a;\n}\n\nint main() {\n  print(gcd(read(), read()));\n  return 0;\n}\n",
  "input": "48 36",
  "out": "Output:\n12\n\nThree-address code:\ngcd:\n   0  if b != 0 goto 2\n   1  goto 6\n   2  r = a % b\n   3  a = b\n   4  b = r\n   5  goto 0\n   6  return a\nmain:\n   0  t1 = read\n   1  t2 = read\n   2  param t1\n   3  param t2\n   4  t3 = call gcd, 2\n   5  print t3\n   6  return 0\n"
 },
 {
  "id": "c-prime",
  "group": "Small programs",
  "name": "Prime numbers up to n",
  "note": "Nested loops, break and a flag.",
  "code": "int main() {\n  int n = read();\n  for (int i = 2; i <= n; i++) {\n    int prime = 1;\n    for (int j = 2; j * j <= i; j++)\n      if (i % j == 0) {\n        prime = 0;\n        break;\n      }\n    if (prime) print(i);\n  }\n  return 0;\n}\n",
  "input": "20",
  "out": "Output:\n2\n3\n5\n7\n11\n13\n17\n19\n\nThree-address code:\nmain:\n   0  n = read\n   1  i = 2\n   2  if i <= n goto 4\n   3  goto 21\n   4  prime = 1\n   5  j = 2\n   6  t1 = j * j\n   7  if t1 <= i goto 9\n   8  goto 16\n   9  t2 = i % j\n  10  if t2 == 0 goto 12\n  11  goto 14\n  12  prime = 0\n  13  goto 16\n  14  j = j + 1\n  15  goto 6\n  16  if prime != 0 goto 18\n  17  goto 19\n  18  print i\n  19  i = i + 1\n  20  goto 2\n  21  return 0\n"
 },
 {
  "id": "c-bubble",
  "group": "Small programs",
  "name": "Bubble sort",
  "note": "a[j] and a[j + 1] are calculated again and again. Switch on common subexpressions.",
  "code": "void sort(int a[], int n) {\n  for (int i = 0; i < n - 1; i++)\n    for (int j = 0; j < n - 1 - i; j++)\n      if (a[j] > a[j + 1]) {\n        int t = a[j];\n        a[j] = a[j + 1];\n        a[j + 1] = t;\n      }\n}\n\nint main() {\n  int a[6] = {5, 2, 9, 1, 7, 3};\n  sort(a, 6);\n  for (int i = 0; i < 6; i++) print(a[i]);\n  return 0;\n}\n",
  "input": "",
  "out": "Output:\n1\n2\n3\n5\n7\n9\n\nThree-address code:\nsort:\n   0  i = 0\n   1  t1 = n - 1\n   2  if i < t1 goto 4\n   3  goto 24\n   4  j = 0\n   5  t2 = n - 1\n   6  t3 = t2 - i\n   7  if j < t3 goto 9\n   8  goto 22\n   9  t4 = a[j]\n  10  t5 = j + 1\n  11  t6 = a[t5]\n  12  if t4 > t6 goto 14\n  13  goto 20\n  14  t = a[j]\n  15  t7 = j + 1\n  16  t8 = a[t7]\n  17  a[j] = t8\n  18  t9 = j + 1\n  19  a[t9] = t\n  20  j = j + 1\n  21  goto 5\n  22  i = i + 1\n  23  goto 1\n  24  return\nmain:\n   0  a[0] = 5\n   1  a[1] = 2\n   2  a[2] = 9\n   3  a[3] = 1\n   4  a[4] = 7\n   5  a[5] = 3\n   6  param a\n   7  param 6\n   8  call sort, 2\n   9  i = 0\n  10  if i < 6 goto 12\n  11  goto 16\n  12  t10 = a[i]\n  13  print t10\n  14  i = i + 1\n  15  goto 10\n  16  return 0\n"
 },
 {
  "id": "c-backpatch",
  "group": "Conditions and jumps",
  "name": "&& and || without calculating truth values",
  "note": "No \"and\" operation appears in the code, only jumps. The tab Code shows how they are filled in.",
  "code": "int main() {\n  int x = read(), y = read();\n  if (x < 100 || x > 200 && x != y)\n    print(\"inside\");\n  else\n    print(\"outside\");\n  return 0;\n}\n",
  "input": "150 3",
  "out": "Output:\noutside\n\nThree-address code:\nmain:\n   0  x = read\n   1  y = read\n   2  if x < 100 goto 8\n   3  goto 4\n   4  if x > 200 goto 6\n   5  goto 10\n   6  if x != y goto 8\n   7  goto 10\n   8  print \"inside\"\n   9  goto 11\n  10  print \"outside\"\n  11  return 0\n"
 },
 {
  "id": "c-short",
  "group": "Conditions and jumps",
  "name": "Short-circuit: the right side is not always calculated",
  "note": "Without this rule the program would divide by zero.",
  "code": "int main() {\n  int a = read(), b = read();\n  if (b != 0 && a / b > 2)\n    print(\"more than twice\");\n  else\n    print(\"no\");\n  return 0;\n}\n",
  "input": "10 0",
  "out": "Output:\nno\n\nThree-address code:\nmain:\n   0  a = read\n   1  b = read\n   2  if b != 0 goto 4\n   3  goto 9\n   4  t1 = a / b\n   5  if t1 > 2 goto 7\n   6  goto 9\n   7  print \"more than twice\"\n   8  goto 10\n   9  print \"no\"\n  10  return 0\n"
 },
 {
  "id": "c-switch",
  "group": "Conditions and jumps",
  "name": "A switch statement",
  "note": "First all the tests, then all the parts. Without break the program runs into the next part.",
  "code": "int main() {\n  int day = read();\n  switch (day) {\n    case 1:\n      print(\"Monday\");\n      break;\n    case 6:\n    case 7:\n      print(\"weekend\");\n      break;\n    default:\n      print(\"a working day\");\n  }\n  return 0;\n}\n",
  "input": "6",
  "out": "Output:\nweekend\n\nThree-address code:\nmain:\n   0  day = read\n   1  t1 = day\n   2  goto 9\n   3  print \"Monday\"\n   4  goto 13\n   5  print \"weekend\"\n   6  goto 13\n   7  print \"a working day\"\n   8  goto 13\n   9  if t1 == 1 goto 3\n  10  if t1 == 6 goto 5\n  11  if t1 == 7 goto 5\n  12  goto 7\n  13  return 0\n"
 },
 {
  "id": "c-while",
  "group": "Conditions and jumps",
  "name": "while, do and for are the same",
  "note": "Compare the code of the three loops.",
  "code": "int main() {\n  int i = 0;\n  while (i < 3) {\n    print(\"while\", i);\n    i++;\n  }\n  i = 0;\n  do {\n    print(\"do\", i);\n    i++;\n  } while (i < 3);\n  for (i = 0; i < 3; i++)\n    print(\"for\", i);\n  return 0;\n}\n",
  "input": "",
  "out": "Output:\nwhile 0\nwhile 1\nwhile 2\ndo 0\ndo 1\ndo 2\nfor 0\nfor 1\nfor 2\n\nThree-address code:\nmain:\n   0  i = 0\n   1  if i < 3 goto 3\n   2  goto 6\n   3  print \"while\", i\n   4  i = i + 1\n   5  goto 1\n   6  i = 0\n   7  print \"do\", i\n   8  i = i + 1\n   9  if i < 3 goto 7\n  10  goto 11\n  11  i = 0\n  12  if i < 3 goto 14\n  13  goto 17\n  14  print \"for\", i\n  15  i = i + 1\n  16  goto 12\n  17  return 0\n"
 },
 {
  "id": "c-continue",
  "group": "Conditions and jumps",
  "name": "break and continue",
  "note": "Both are only a jump whose target is known later.",
  "code": "int main() {\n  for (int i = 0; i < 10; i++) {\n    if (i % 2 == 0) continue;\n    if (i > 7) break;\n    print(i);\n  }\n  return 0;\n}\n",
  "input": "",
  "out": "Output:\n1\n3\n5\n7\n\nThree-address code:\nmain:\n   0  i = 0\n   1  if i < 10 goto 3\n   2  goto 13\n   3  t1 = i % 2\n   4  if t1 == 0 goto 6\n   5  goto 7\n   6  goto 11\n   7  if i > 7 goto 9\n   8  goto 10\n   9  goto 13\n  10  print i\n  11  i = i + 1\n  12  goto 1\n  13  return 0\n"
 },
 {
  "id": "c-ternary",
  "group": "Conditions and jumps",
  "name": "The conditional operator ? :",
  "note": "It is an if that has a value.",
  "code": "int main() {\n  int a = read(), b = read();\n  int max = a > b ? a : b;\n  print(max);\n  return 0;\n}\n",
  "input": "4 9",
  "out": "Output:\n9\n\nThree-address code:\nmain:\n   0  a = read\n   1  b = read\n   2  if a > b goto 4\n   3  goto 6\n   4  t1 = a\n   5  goto 7\n   6  t1 = b\n   7  max = t1\n   8  print max\n   9  return 0\n"
 },
 {
  "id": "c-convert",
  "group": "Types and names",
  "name": "int and float mixed",
  "note": "The compiler puts in conversions. Where exactly, and what is 7 / 2?",
  "code": "int main() {\n  int a = 7, b = 2;\n  float x = a / b;\n  float y = a / 2.0;\n  int k = y * 3;\n  print(x, y, k);\n  return 0;\n}\n",
  "input": "",
  "out": "Output:\n3 3.5 10\n\nThree-address code:\nmain:\n   0  a = 7\n   1  b = 2\n   2  t1 = a / b\n   3  x = (float) t1\n   4  t2 = (float) a\n   5  y = t2 / 2.0\n   6  t3 = y * 3.0\n   7  k = (int) t3\n   8  print x, y, k\n   9  return 0\n"
 },
 {
  "id": "c-overload",
  "group": "Types and names",
  "name": "Two functions with the same name",
  "note": "Overloading: the types of the arguments decide which one is called.",
  "code": "int twice(int a) { return a + a; }\nfloat twice(float a) { return a + a; }\n\nint main() {\n  print(twice(4));\n  print(twice(1.25));\n  return 0;\n}\n",
  "input": "",
  "out": "Output:\n8\n2.5\n\nThree-address code:\ntwice_i:\n   0  t1 = a + a\n   1  return t1\ntwice_f:\n   0  t2 = a + a\n   1  return t2\nmain:\n   0  param 4\n   1  t3 = call twice_i, 1\n   2  print t3\n   3  param 1.25\n   4  t4 = call twice_f, 1\n   5  print t4\n   6  return 0\n"
 },
 {
  "id": "c-scope",
  "group": "Types and names",
  "name": "The same name in inner blocks",
  "note": "The nearest declaration counts. The tab Names shows where each x lives.",
  "code": "int x = 1;\n\nint main() {\n  print(x);\n  int x = 2;\n  {\n    float x = 3.5;\n    print(x);\n  }\n  print(x);\n  return 0;\n}\n",
  "input": "",
  "out": "Output:\n1\n3.5\n2\n\nThree-address code:\nmain:\n   0  print x\n   1  x' = 2\n   2  x'' = 3.5\n   3  print x''\n   4  print x'\n   5  return 0\n"
 },
 {
  "id": "c-value",
  "group": "Types and names",
  "name": "Call by value, and arrays",
  "note": "The number is copied, the array is not.",
  "code": "void change(int n, int a[]) {\n  n = 100;\n  a[0] = 100;\n}\n\nint main() {\n  int n = 1;\n  int a[2] = {1, 2};\n  change(n, a);\n  print(n, a[0]);\n  return 0;\n}\n",
  "input": "",
  "out": "Output:\n1 100\n\nThree-address code:\nchange:\n   0  n = 100\n   1  a[0] = 100\n   2  return\nmain:\n   0  n = 1\n   1  a[0] = 1\n   2  a[1] = 2\n   3  param n\n   4  param a\n   5  call change, 2\n   6  t1 = a[0]\n   7  print n, t1\n   8  return 0\n"
 },
 {
  "id": "c-matrix",
  "group": "Types and names",
  "name": "Address of m[i][j]",
  "note": "Rows lie one after the other. The code multiplies by the number of columns.",
  "code": "int main() {\n  int m[3][4];\n  for (int i = 0; i < 3; i++)\n    for (int j = 0; j < 4; j++)\n      m[i][j] = i * 10 + j;\n  print(m[2][3], m[1][0]);\n  return 0;\n}\n",
  "input": "",
  "out": "Output:\n23 10\n\nThree-address code:\nmain:\n   0  i = 0\n   1  if i < 3 goto 3\n   2  goto 15\n   3  j = 0\n   4  if j < 4 goto 6\n   5  goto 13\n   6  t1 = i * 4\n   7  t2 = t1 + j\n   8  t3 = i * 10\n   9  t4 = t3 + j\n  10  m[t2] = t4\n  11  j = j + 1\n  12  goto 4\n  13  i = i + 1\n  14  goto 1\n  15  t5 = 2 * 4\n  16  t6 = t5 + 3\n  17  t7 = m[t6]\n  18  t8 = 1 * 4\n  19  t9 = t8 + 0\n  20  t10 = m[t9]\n  21  print t7, t10\n  22  return 0\n"
 },
 {
  "id": "c-hanoi",
  "group": "Types and names",
  "name": "Towers of Hanoi",
  "note": "Two calls inside a function: the activation records come and go.",
  "code": "int moves = 0;\n\nvoid hanoi(int n, int from, int to, int over) {\n  if (n == 0) return;\n  hanoi(n - 1, from, over, to);\n  moves++;\n  hanoi(n - 1, over, to, from);\n}\n\nint main() {\n  hanoi(read(), 1, 3, 2);\n  print(moves);\n  return 0;\n}\n",
  "input": "4",
  "out": "Output:\n15\n\nThree-address code:\nhanoi:\n   0  if n == 0 goto 2\n   1  goto 3\n   2  return\n   3  t1 = n - 1\n   4  param t1\n   5  param from\n   6  param over\n   7  param to\n   8  call hanoi, 4\n   9  moves = moves + 1\n  10  t2 = n - 1\n  11  param t2\n  12  param over\n  13  param to\n  14  param from\n  15  call hanoi, 4\n  16  return\nmain:\n   0  t3 = read\n   1  param t3\n   2  param 1\n   3  param 3\n   4  param 2\n   5  call hanoi, 4\n   6  print moves\n   7  return 0\n"
 },
 {
  "id": "c-fold",
  "group": "Code that can be better",
  "name": "The compiler calculates by itself",
  "note": "After the optimization only print is left.",
  "code": "int main() {\n  int seconds = 24 * 60 * 60;\n  int week = 7 * seconds;\n  if (week > 1000000)\n    print(\"large\");\n  else\n    print(\"small\");\n  print(week + 0 * seconds);\n  return 0;\n}\n",
  "input": "",
  "out": "Output:\nsmall\n604800\n\nThree-address code:\nmain:\n   0  t1 = 24 * 60\n   1  seconds = t1 * 60\n   2  week = 7 * seconds\n   3  if week > 1000000 goto 5\n   4  goto 7\n   5  print \"large\"\n   6  goto 8\n   7  print \"small\"\n   8  t2 = 0 * seconds\n   9  t3 = week + t2\n  10  print t3\n  11  return 0\n\nOptimized:\nmain:\n   0  print \"small\"\n   1  print 604800\n   2  return 0\n"
 },
 {
  "id": "c-cse",
  "group": "Code that can be better",
  "name": "Common subexpressions",
  "note": "b * c is calculated three times. How often afterwards?",
  "code": "int main() {\n  int b = read(), c = read();\n  int x = b * c + 1;\n  int y = b * c - 1;\n  b = 5;\n  int z = b * c;\n  print(x, y, z);\n  return 0;\n}\n",
  "input": "3 4",
  "out": "Output:\n13 11 20\n\nThree-address code:\nmain:\n   0  b = read\n   1  c = read\n   2  t1 = b * c\n   3  x = t1 + 1\n   4  t2 = b * c\n   5  y = t2 - 1\n   6  b = 5\n   7  z = b * c\n   8  print x, y, z\n   9  return 0\n\nOptimized:\nmain:\n   0  b = read\n   1  c = read\n   2  u1 = b * c\n   3  x = u1 + 1\n   4  y = u1 - 1\n   5  b = 5\n   6  u1 = b * c\n   7  print x, y, u1\n   8  return 0\n"
 },
 {
  "id": "c-motion",
  "group": "Code that can be better",
  "name": "Move it out of the loop",
  "note": "x * y never changes inside the loop.",
  "code": "int main() {\n  int n = read(), x = read(), y = read();\n  int s = 0;\n  for (int i = 0; i < n; i++)\n    s += x * y + i;\n  print(s);\n  return 0;\n}\n",
  "input": "100 3 4",
  "out": "Output:\n6150\n\nThree-address code:\nmain:\n   0  n = read\n   1  x = read\n   2  y = read\n   3  s = 0\n   4  i = 0\n   5  if i < n goto 7\n   6  goto 12\n   7  t1 = x * y\n   8  t2 = t1 + i\n   9  s = s + t2\n  10  i = i + 1\n  11  goto 5\n  12  print s\n  13  return 0\n\nOptimized:\nmain:\n   0  n = read\n   1  x = read\n   2  y = read\n   3  s = 0\n   4  i = 0\n   5  t1 = x * y\n   6  if i < n goto 9\n   7  print s\n   8  return 0\n   9  t2 = t1 + i\n  10  s = s + t2\n  11  i = i + 1\n  12  goto 6\n"
 },
 {
  "id": "c-strength",
  "group": "Code that can be better",
  "name": "Add instead of multiply",
  "note": "i * 12 grows by 12 in each round.",
  "code": "int main() {\n  int n = read(), s = 0;\n  for (int i = 0; i < n; i++)\n    s += i * 12;\n  print(s);\n  return 0;\n}\n",
  "input": "100",
  "out": "Output:\n59400\n\nThree-address code:\nmain:\n   0  n = read\n   1  s = 0\n   2  i = 0\n   3  if i < n goto 5\n   4  goto 9\n   5  t1 = i * 12\n   6  s = s + t1\n   7  i = i + 1\n   8  goto 3\n   9  print s\n  10  return 0\n\nOptimized:\nmain:\n   0  n = read\n   1  s = 0\n   2  i = 0\n   3  s1 = i * 12\n   4  if i < n goto 7\n   5  print s\n   6  return 0\n   7  s = s + s1\n   8  i = i + 1\n   9  s1 = s1 + 12\n  10  goto 4\n"
 },
 {
  "id": "c-matmul",
  "group": "Code that can be better",
  "name": "Matrix multiplication",
  "note": "Switch on everything and compare the cost.",
  "code": "int main() {\n  int a[3][3], b[3][3], c[3][3];\n  for (int i = 0; i < 3; i++)\n    for (int j = 0; j < 3; j++) {\n      a[i][j] = i * 3 + j;\n      b[i][j] = i - j;\n    }\n  for (int i = 0; i < 3; i++)\n    for (int j = 0; j < 3; j++) {\n      c[i][j] = 0;\n      for (int k = 0; k < 3; k++)\n        c[i][j] += a[i][k] * b[k][j];\n    }\n  for (int i = 0; i < 3; i++) print(c[i][0], c[i][1], c[i][2]);\n  return 0;\n}\n",
  "input": "",
  "out": "Output:\n5 2 -1\n14 2 -10\n23 2 -19\n\nThree-address code:\nmain:\n   0  i = 0\n   1  if i < 3 goto 3\n   2  goto 19\n   3  j = 0\n   4  if j < 3 goto 6\n   5  goto 17\n   6  t1 = i * 3\n   7  t2 = t1 + j\n   8  t3 = i * 3\n   9  t4 = t3 + j\n  10  a[t2] = t4\n  11  t5 = i * 3\n  12  t6 = t5 + j\n  13  t7 = i - j\n  14  b[t6] = t7\n  15  j = j + 1\n  16  goto 4\n  17  i = i + 1\n  18  goto 1\n  19  i' = 0\n  20  if i' < 3 goto 22\n  21  goto 49\n  22  j' = 0\n  23  if j' < 3 goto 25\n  24  goto 47\n  25  t8 = i' * 3\n  26  t9 = t8 + j'\n  27  c[t9] = 0\n  28  k = 0\n  29  if k < 3 goto 31\n  30  goto 45\n  31  t10 = i' * 3\n  32  t11 = t10 + j'\n  33  t12 = c[t11]\n  34  t13 = i' * 3\n  35  t14 = t13 + k\n  36  t15 = a[t14]\n  37  t16 = k * 3\n  38  t17 = t16 + j'\n  39  t18 = b[t17]\n  40  t19 = t15 * t18\n  41  t20 = t12 + t19\n  42  c[t11] = t20\n  43  k = k + 1\n  44  goto 29\n  45  j' = j' + 1\n  46  goto 23\n  47  i' = i' + 1\n  48  goto 20\n  49  i'' = 0\n  50  if i'' < 3 goto 52\n  51  goto 64\n  52  t21 = i'' * 3\n  53  t22 = t21 + 0\n  54  t23 = c[t22]\n  55  t24 = i'' * 3\n  56  t25 = t24 + 1\n  57  t26 = c[t25]\n  58  t27 = i'' * 3\n  59  t28 = t27 + 2\n  60  t29 = c[t28]\n  61  print t23, t26, t29\n  62  i'' = i'' + 1\n  63  goto 50\n  64  return 0\n\nOptimized:\nmain:\n   0  i = 0\n   1  s3 = 0\n   2  if i < 3 goto 10\n   3  i' = 0\n   4  s4 = 0\n   5  if i' < 3 goto 21\n   6  i'' = 0\n   7  s1 = 0\n   8  if i'' < 3 goto 44\n   9  return 0\n  10  j = 0\n  11  if j < 3 goto 15\n  12  i = i + 1\n  13  s3 = s3 + 3\n  14  goto 2\n  15  u6 = s3 + j\n  16  a[u6] = u6\n  17  t7 = i - j\n  18  b[u6] = t7\n  19  j = j + 1\n  20  goto 11\n  21  j' = 0\n  22  if j' < 3 goto 26\n  23  i' = i' + 1\n  24  s4 = s4 + 3\n  25  goto 5\n  26  u5 = s4 + j'\n  27  c[u5] = 0\n  28  k = 0\n  29  s2 = 0\n  30  if k < 3 goto 33\n  31  j' = j' + 1\n  32  goto 22\n  33  t12 = c[u5]\n  34  t14 = s4 + k\n  35  t15 = a[t14]\n  36  t17 = s2 + j'\n  37  t18 = b[t17]\n  38  t19 = t15 * t18\n  39  t20 = t12 + t19\n  40  c[u5] = t20\n  41  k = k + 1\n  42  s2 = s2 + 3\n  43  goto 30\n  44  t23 = c[s1]\n  45  t25 = s1 + 1\n  46  t26 = c[t25]\n  47  t28 = s1 + 2\n  48  t29 = c[t28]\n  49  print t23, t26, t29\n  50  i'' = i'' + 1\n  51  s1 = s1 + 3\n  52  goto 8\n"
 },
 {
  "id": "c-dead",
  "group": "Code that can be better",
  "name": "Code that nobody needs",
  "note": "One result is overwritten, one part is never reached.",
  "code": "int main() {\n  int debug = 0;\n  int a = read();\n  int b = a * 100;\n  b = a + 1;\n  if (debug) print(\"debug\", a);\n  print(b);\n  return 0;\n  print(\"never\");\n}\n",
  "input": "4",
  "out": "Output:\n5\n\nThree-address code:\nmain:\n   0  debug = 0\n   1  a = read\n   2  b = a * 100\n   3  b = a + 1\n   4  if debug != 0 goto 6\n   5  goto 7\n   6  print \"debug\", a\n   7  print b\n   8  return 0\n   9  print \"never\"\n  10  return 0\n\nOptimized:\nmain:\n   0  a = read\n   1  b = a + 1\n   2  print b\n   3  return 0\n"
 },
 {
  "id": "c-registers",
  "group": "Code that can be better",
  "name": "Eight variables, few registers",
  "note": "Open Machine code and try 3, 4, 6 and 8 registers with each method.",
  "code": "int main() {\n  int a = read(), b = read(), c = read(), d = read();\n  int e = a + b, f = c * d;\n  int g = e - f, h = a * d;\n  print(e * f + g * h - (a + c) * (b + d));\n  return 0;\n}\n",
  "input": "1 2 3 4",
  "out": "Output:\n-24\n\nThree-address code:\nmain:\n   0  a = read\n   1  b = read\n   2  c = read\n   3  d = read\n   4  e = a + b\n   5  f = c * d\n   6  g = e - f\n   7  h = a * d\n   8  t1 = e * f\n   9  t2 = g * h\n  10  t3 = t1 + t2\n  11  t4 = a + c\n  12  t5 = b + d\n  13  t6 = t4 * t5\n  14  t7 = t3 - t6\n  15  print t7\n  16  return 0\n\nOptimized:\nmain:\n   0  a = read\n   1  b = read\n   2  c = read\n   3  d = read\n   4  e = a + b\n   5  f = c * d\n   6  g = e - f\n   7  h = a * d\n   8  t1 = e * f\n   9  t2 = g * h\n  10  t3 = t1 + t2\n  11  t4 = a + c\n  12  t5 = b + d\n  13  t6 = t4 * t5\n  14  t7 = t3 - t6\n  15  print t7\n  16  return 0\n"
 },
 {
  "id": "x-loop-div",
  "group": "Careless compilers",
  "name": "A division leaves the loop",
  "note": "If n is 0, the original program never divides.",
  "code": "int main() {\n  int n = read(), a = read(), b = read();\n  int s = 0;\n  for (int i = 0; i < n; i++)\n    s += a / b;\n  print(s);\n  return 0;\n}\n",
  "input": "3 10 5",
  "out": "Output:\n6\n\nThree-address code:\nmain:\n   0  n = read\n   1  a = read\n   2  b = read\n   3  s = 0\n   4  i = 0\n   5  if i < n goto 7\n   6  goto 11\n   7  t1 = a / b\n   8  s = s + t1\n   9  i = i + 1\n  10  goto 5\n  11  print s\n  12  return 0\n\nAfter the careless step:\nmain:\n   0  n = read\n   1  a = read\n   2  b = read\n   3  s = 0\n   4  i = 0\n   5  t1 = a / b\n   6  if i < n goto 9\n   7  print s\n   8  return 0\n   9  s = s + t1\n  10  i = i + 1\n  11  goto 6\n  12  return 0\n\nWith the input 0 0 0\n  the original prints: 0\n  the optimized one stops: division by zero\n"
 },
 {
  "id": "x-changed",
  "group": "Careless compilers",
  "name": "Reused, although b has changed",
  "note": "The second a + b has another value.",
  "code": "int main() {\n  int a = read(), b = read();\n  int x = a + b;\n  if (x > 10) b = 0;\n  int y = a + b;\n  print(x, y);\n  return 0;\n}\n",
  "input": "2 3",
  "out": "Output:\n5 5\n\nThree-address code:\nmain:\n   0  a = read\n   1  b = read\n   2  x = a + b\n   3  if x > 10 goto 5\n   4  goto 6\n   5  b = 0\n   6  y = a + b\n   7  print x, y\n   8  return 0\n\nAfter the careless step:\nmain:\n   0  a = read\n   1  b = read\n   2  u1 = a + b\n   3  if u1 > 10 goto 6\n   4  print u1, u1\n   5  return 0\n   6  goto 4\n   7  return 0\n\nWith the input 0 100\n  the original prints: 100 0\n  the optimized one prints: 100 100\n"
 },
 {
  "id": "x-alias",
  "group": "Careless compilers",
  "name": "Two parameters, one array",
  "note": "p and q can be the same array. Then writing p[0] changes q[0].",
  "code": "void add(int p[], int q[]) {\n  int before = q[0];\n  p[0] = p[0] + 1;\n  int after = q[0];\n  print(before, after);\n}\n\nint main() {\n  int a[1], b[1];\n  a[0] = read();\n  b[0] = 7;\n  add(a, b);\n  if (a[0] > 3) add(a, a);\n  return 0;\n}\n",
  "input": "1",
  "out": "Output:\n7 7\n\nThree-address code:\nadd:\n   0  before = q[0]\n   1  t1 = p[0]\n   2  t2 = t1 + 1\n   3  p[0] = t2\n   4  after = q[0]\n   5  print before, after\n   6  return\nmain:\n   0  t3 = read\n   1  a[0] = t3\n   2  b[0] = 7\n   3  param a\n   4  param b\n   5  call add, 2\n   6  t4 = a[0]\n   7  if t4 > 3 goto 9\n   8  goto 12\n   9  param a\n  10  param a\n  11  call add, 2\n  12  return 0\n\nAfter the careless step:\nadd:\n   0  u1 = q[0]\n   1  t1 = p[0]\n   2  t2 = t1 + 1\n   3  p[0] = t2\n   4  print u1, u1\n   5  return\nmain:\n   0  t3 = read\n   1  a[0] = t3\n   2  b[0] = 7\n   3  param a\n   4  param b\n   5  call add, 2\n   6  t4 = a[0]\n   7  if t4 > 3 goto 9\n   8  return 0\n   9  param a\n  10  param a\n  11  call add, 2\n  12  goto 8\n  13  return 0\n\nWith the input 3\n  the original prints: 7 7 / 4 5\n  the optimized one prints: 7 7 / 4 4\n"
 },
 {
  "id": "x-call",
  "group": "Careless compilers",
  "name": "The result is not used, but the call prints",
  "note": "A call can do more than give a value.",
  "code": "int note(int n) {\n  if (n > 5) print(\"large value\", n);\n  return n * 2;\n}\n\nint main() {\n  int a = read();\n  int unused = note(a);\n  print(a);\n  return 0;\n}\n",
  "input": "3",
  "out": "Output:\n3\n\nThree-address code:\nnote:\n   0  if n > 5 goto 2\n   1  goto 3\n   2  print \"large value\", n\n   3  t1 = n * 2\n   4  return t1\nmain:\n   0  a = read\n   1  param a\n   2  unused = call note, 1\n   3  print a\n   4  return 0\n\nAfter the careless step:\nnote:\n   0  if n > 5 goto 3\n   1  t1 = n * 2\n   2  return t1\n   3  print \"large value\", n\n   4  goto 1\n   5  return 0\nmain:\n   0  a = read\n   1  print a\n   2  return 0\n\nWith the input 10\n  the original prints: large value 10 / 10\n  the optimized one prints: 10\n"
 },
 {
  "id": "x-loop-const",
  "group": "Careless compilers",
  "name": "x = 1 before the loop",
  "note": "In the second round x is no longer 1.",
  "code": "int main() {\n  int n = read();\n  int x = 1;\n  while (n > 0) {\n    print(x);\n    x = x * 2;\n    n--;\n  }\n  return 0;\n}\n",
  "input": "1",
  "out": "Output:\n1\n\nThree-address code:\nmain:\n   0  n = read\n   1  x = 1\n   2  if n > 0 goto 4\n   3  goto 8\n   4  print x\n   5  x = x * 2\n   6  n = n - 1\n   7  goto 2\n   8  return 0\n\nAfter the careless step:\nmain:\n   0  n = read\n   1  if n > 0 goto 3\n   2  return 0\n   3  print 1\n   4  n = n - 1\n   5  goto 1\n\nWith the input 2\n  the original prints: 1 / 2\n  the optimized one prints: 1 / 1\n"
 },
 {
  "id": "x-shift",
  "group": "Careless compilers",
  "name": "Shift instead of dividing by 2",
  "note": "For positive numbers it is the same.",
  "code": "int main() {\n  int a = read();\n  print(a / 2, a / 8);\n  return 0;\n}\n",
  "input": "20",
  "out": "Output:\n10 2\n\nThree-address code:\nmain:\n   0  a = read\n   1  t1 = a / 2\n   2  t2 = a / 8\n   3  print t1, t2\n   4  return 0\n\nAfter the careless step:\nmain:\n   0  a = read\n   1  t1 = a >> 1\n   2  t2 = a >> 3\n   3  print t1, t2\n   4  return 0\n\nWith the input -1\n  the original prints: 0 0\n  the optimized one prints: -1 -1\n"
 },
 {
  "id": "x-float",
  "group": "Careless compilers",
  "name": "(a + b) + c is not a + (b + c)",
  "note": "Float numbers are rounded after each operation.",
  "code": "int main() {\n  float a = readf(), b = readf(), c = readf();\n  print(a + b + c);\n  return 0;\n}\n",
  "input": "1 2 3",
  "out": "Output:\n6\n\nThree-address code:\nmain:\n   0  a = read\n   1  b = read\n   2  c = read\n   3  t1 = a + b\n   4  t2 = t1 + c\n   5  print t2\n   6  return 0\n\nAfter the careless step:\nmain:\n   0  a = read\n   1  b = read\n   2  c = read\n   3  t1 = a + b\n   4  v1 = b + c\n   5  t2 = a + v1\n   6  print t2\n   7  return 0\n\nWith the input 100000000000000000000 -100000000000000000000 -1\n  the original prints: -1\n  the optimized one prints: 0\n"
 },
 {
  "id": "x-overflow",
  "group": "Careless compilers",
  "name": "x + 1 > x is not always true",
  "note": "After the largest int comes the smallest one. gcc -O2 also does this, because C allows it.",
  "code": "int main() {\n  int x = read();\n  if (x + 1 > x)\n    print(\"larger\");\n  else\n    print(\"smaller\");\n  return 0;\n}\n",
  "input": "5",
  "out": "Output:\nlarger\n\nThree-address code:\nmain:\n   0  x = read\n   1  t1 = x + 1\n   2  if t1 > x goto 4\n   3  goto 6\n   4  print \"larger\"\n   5  goto 7\n   6  print \"smaller\"\n   7  return 0\n\nAfter the careless step:\nmain:\n   0  x = read\n   1  t1 = x + 1\n   2  print \"larger\"\n   3  return 0\n\nWith the input 2147483647\n  the original prints: smaller\n  the optimized one prints: larger\n"
 },
 {
  "id": "e-words",
  "group": "Programs with errors",
  "name": "Errors in the words",
  "note": "An unknown character and a text without an end. The compiler goes on after each error. |",
  "code": "int main() {\n  int a = 5 @ 3;\n  int 2nd = 4;\n  print(\"the end is missing);\n  return 0;\n}\n",
  "input": "",
  "out": "Line 2: A ; is missing after 5 to end the declaration.\nLine 2: The character @ doesn't belong to the language.\nLine 3: 2nd is no number, and a name can't begin with a digit.\nLine 3: A name is needed after the type, not 2.\nLine 4: This text is never closed with \"\nLine 4: A ) is missing after a text to close the call.\n"
 },
 {
  "id": "e-syntax",
  "group": "Programs with errors",
  "name": "Errors in the sentence",
  "note": "Missing semicolon, missing bracket. How does the parser find its way back? |",
  "code": "int main() {\n  int a = 5\n  int b = (a + 2 * 3;\n  whlie (b > 0) b--;\n  if (a > b {\n    print(a);\n  }\n  return 0;\n}\n",
  "input": "",
  "out": "Line 2: A ; is missing after 5 to end the declaration.\nLine 3: A ) is missing after 3 to close the bracket.\nLine 4: A ; is missing after ) to end the statement.\nLine 5: A ) is missing after b to close the condition.\n"
 },
 {
  "id": "e-types",
  "group": "Programs with errors",
  "name": "Errors in the meaning",
  "note": "Each sentence is correct, but the types and names don't fit. |",
  "code": "int half(int n) { return n / 2; }\n\nint main() {\n  int total = 10;\n  float f = totel / 4;\n  int a[3];\n  a = 5;\n  print(half(1, 2));\n  print(f % 2);\n  int total = 3;\n  return 0;\n}\n",
  "input": "",
  "out": "Line 4: total is never used.\nLine 5: totel isn't declared. Do you mean total?\nLine 7: a is an array. = needs one number: a[…]\nLine 8: half() needs 1 argument, not 2.\nLine 9: % needs two int values.\nLine 10: total is declared twice in the same block. The first one is in line 4.\n"
 },
 {
  "id": "g-expr",
  "group": "Grammars: expressions",
  "name": "Expressions with rank: E, T, F",
  "note": "The grammar of every textbook. * lies deeper in the tree, so it is calculated first.",
  "code": "E -> E + T | T\nT -> T * F | F\nF -> ( E ) | id\n",
  "input": "id + id * id",
  "out": "id + id * id\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-expr-ll",
  "group": "Grammars: expressions",
  "name": "The same without left recursion",
  "note": "Made for a top-down parser.",
  "code": "E -> T E'\nE' -> + T E' | ε\nT -> F T'\nT' -> * F T' | ε\nF -> ( E ) | id\n",
  "input": "id + id * id",
  "out": "id + id * id\nis a sentence of this grammar.\n\nLL(1): yes\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-amb",
  "group": "Grammars: expressions",
  "name": "Short, but ambiguous",
  "note": "4 conflicts. Every one is shown with two trees.",
  "code": "E -> E + E | E * E | ( E ) | id\n",
  "input": "id + id * id",
  "out": "id + id * id\nis a sentence of this grammar.\n\nLL(1): no\nSLR: no\nLALR: no\nLR(1): no\n"
 },
 {
  "id": "g-prec",
  "group": "Grammars: expressions",
  "name": "Ambiguous, but with ranks",
  "note": "%left decides each conflict. Delete the lines with % and see.",
  "code": "%left +\n%left *\nE -> E + E | E * E | ( E ) | id\n",
  "input": "id + id * id",
  "out": "id + id * id\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-power",
  "group": "Grammars: expressions",
  "name": "Power is right-associative",
  "note": "2 ^ 3 ^ 2 means 2 ^ (3 ^ 2). Right recursion gives this tree.",
  "code": "E -> E + T | T\nT -> P ^ T | P\nP -> ( E ) | id\n",
  "input": "id ^ id ^ id",
  "out": "id ^ id ^ id\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-unary",
  "group": "Grammars: expressions",
  "name": "Unary minus",
  "note": "- id * id: the minus stands deeper than *.",
  "code": "E -> E - T | T\nT -> T * U | U\nU -> - U | F\nF -> ( E ) | id\n",
  "input": "- id * id - id",
  "out": "- id * id - id\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-bool",
  "group": "Grammars: expressions",
  "name": "Logical expressions",
  "note": "not is stronger than and, and is stronger than or.",
  "code": "B -> B or C | C\nC -> C and D | D\nD -> not D | ( B ) | id\n",
  "input": "not id or id and id",
  "out": "not id or id and id\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-else",
  "group": "Grammars: statements",
  "name": "The dangling else",
  "note": "To which if does the else belong?",
  "code": "S -> if c then S | if c then S else S | a\n",
  "input": "if c then if c then a else a",
  "out": "if c then if c then a else a\nis a sentence of this grammar.\n\nLL(1): no\nSLR: no\nLALR: no\nLR(1): no\n"
 },
 {
  "id": "g-else2",
  "group": "Grammars: statements",
  "name": "Dangling else, solved in the grammar",
  "note": "M: complete, U: an else is still open.",
  "code": "S -> M | U\nM -> if c then M else M | a\nU -> if c then S | if c then M else U\n",
  "input": "if c then if c then a else a",
  "out": "if c then if c then a else a\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-stmts",
  "group": "Grammars: statements",
  "name": "A list of statements",
  "note": "Left recursion keeps the stack small.",
  "code": "P -> P S | S\nS -> id = E ; | { P }\nE -> id | num\n",
  "input": "id = id ; id = num ;",
  "out": "id = id ; id = num ;\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-decl",
  "group": "Grammars: statements",
  "name": "Declarations",
  "note": "int a, b; float c;",
  "code": "D -> D T L ; | T L ;\nT -> int | float\nL -> L , id | id\n",
  "input": "int id , id ; float id ;",
  "out": "int id , id ; float id ;\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-call",
  "group": "Grammars: statements",
  "name": "Function calls with arguments",
  "note": "An empty list of arguments is allowed.",
  "code": "S -> id ( A ) ;\nA -> E R | ε\nR -> , E R | ε\nE -> id | num\n",
  "input": "id ( id , num ) ;",
  "out": "id ( id , num ) ;\nis a sentence of this grammar.\n\nLL(1): yes\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-while",
  "group": "Grammars: statements",
  "name": "while and blocks",
  "note": "A small language that LL(1) can read.",
  "code": "S -> while id do S | begin L end | id = id\nL -> S M\nM -> ; S M | ε\n",
  "input": "while id do begin id = id end",
  "out": "while id do begin id = id end\nis a sentence of this grammar.\n\nLL(1): yes\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-cc",
  "group": "Grammars: comparing the methods",
  "name": "S → CC",
  "note": "The standard example for LR(1) items.",
  "code": "S -> C C\nC -> c C | d\n",
  "input": "c d d",
  "out": "c d d\nis a sentence of this grammar.\n\nLL(1): yes\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-notslr",
  "group": "Grammars: comparing the methods",
  "name": "LALR, but not SLR",
  "note": "L = R and R. FOLLOW(R) contains =, but not in this state.",
  "code": "S -> L = R | R\nL -> * R | id\nR -> L\n",
  "input": "* id = id",
  "out": "* id = id\nis a sentence of this grammar.\n\nLL(1): no\nSLR: no\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-notlalr",
  "group": "Grammars: comparing the methods",
  "name": "LR(1), but not LALR",
  "note": "Joining two states makes a reduce/reduce conflict.",
  "code": "S -> a A d | b B d | a B e | b A e\nA -> c\nB -> c\n",
  "input": "a c d",
  "out": "a c d\nis a sentence of this grammar.\n\nLL(1): no\nSLR: no\nLALR: no\nLR(1): yes\n"
 },
 {
  "id": "g-notlr1",
  "group": "Grammars: comparing the methods",
  "name": "Not LR(1), but not ambiguous",
  "note": "Two words of look-ahead would be needed.",
  "code": "S -> A b d | B b e\nA -> a c\nB -> a c\n",
  "input": "a c b d",
  "out": "a c b d\nis a sentence of this grammar.\n\nLL(1): no\nSLR: no\nLALR: no\nLR(1): no\n"
 },
 {
  "id": "g-lr0",
  "group": "Grammars: comparing the methods",
  "name": "LR(0) is enough",
  "note": "No look-ahead is needed at all.",
  "code": "S -> ( S ) | a\n",
  "input": "( ( a ) )",
  "out": "( ( a ) )\nis a sentence of this grammar.\n\nLL(1): yes\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-notlr0",
  "group": "Grammars: comparing the methods",
  "name": "SLR, but not LR(0)",
  "note": "After T the parser must look at the next word.",
  "code": "E -> T + E | T\nT -> id\n",
  "input": "id + id",
  "out": "id + id\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-pal",
  "group": "Grammars: comparing the methods",
  "name": "Palindromes",
  "note": "No LR parser can find the middle.",
  "code": "S -> a S a | b S b | ε\n",
  "input": "a b b a",
  "out": "a b b a\nThe table has conflicts, so this parser fails here.\n\nLL(1): no\nSLR: no\nLALR: no\nLR(1): no\n"
 },
 {
  "id": "g-brackets",
  "group": "Grammars: small languages",
  "name": "Matching brackets",
  "note": "Every ( has its ).",
  "code": "S -> S ( S ) | ε\n",
  "input": "( ( ) ( ) )",
  "out": "( ( ) ( ) )\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-anbn",
  "group": "Grammars: small languages",
  "name": "a^n b^n",
  "note": "A finite automaton can't do it, the stack can.",
  "code": "S -> a S b | a b\n",
  "input": "a a b b",
  "out": "a a b b\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-list",
  "group": "Grammars: small languages",
  "name": "Lists in lists",
  "note": "The grammar of Lisp and of JSON lists.",
  "code": "L -> [ I ]\nI -> E R | ε\nR -> , E R | ε\nE -> x | L\n",
  "input": "[ x , [ x , x ] ]",
  "out": "[ x , [ x , x ] ]\nis a sentence of this grammar.\n\nLL(1): yes\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-json",
  "group": "Grammars: small languages",
  "name": "JSON",
  "note": "Objects, lists, texts and numbers.",
  "code": "V -> O | A | str | num\nO -> { } | { M }\nM -> P | M , P\nP -> str : V\nA -> [ ] | [ L ]\nL -> V | L , V\n",
  "input": "{ str : [ num , num ] , str : { } }",
  "out": "{ str : [ num , num ] , str : { } }\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-regex",
  "group": "Grammars: small languages",
  "name": "Regular expressions",
  "note": "The scanner generator needs a parser too. + is the choice here.",
  "code": "R -> R + C | C\nC -> C K | K\nK -> K * | ( R ) | a | b\n",
  "input": "( a + b ) * a",
  "out": "( a + b ) * a\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-html",
  "group": "Grammars: small languages",
  "name": "A small HTML",
  "note": "Each open tag must be closed.",
  "code": "D -> D N | ε\nN -> text | <b> D </b> | <i> D </i>\n",
  "input": "<b> text <i> text </i> </b>",
  "out": "<b> text <i> text </i> </b>\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-sql",
  "group": "Grammars: small languages",
  "name": "SELECT",
  "note": "A query is parsed in the same way.",
  "code": "Q -> select L from id W\nL -> id M\nM -> , id M | ε\nW -> where id = num | ε\n",
  "input": "select id , id from id where id = num",
  "out": "select id , id from id where id = num\nis a sentence of this grammar.\n\nLL(1): yes\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-english",
  "group": "Grammars: small languages",
  "name": "A small English",
  "note": "\"saw the man with the telescope\": who has the telescope?",
  "code": "S -> NP VP\nNP -> the N | NP PP\nVP -> saw NP | VP PP\nPP -> with NP\nN -> man | telescope\n",
  "input": "the man saw the man with the telescope",
  "out": "the man saw the man with the telescope\nis a sentence of this grammar.\n\nLL(1): no\nSLR: no\nLALR: no\nLR(1): no\n"
 },
 {
  "id": "g-poland",
  "group": "Grammars: small languages",
  "name": "Polish notation needs no brackets",
  "note": "+ * a b c is read without any doubt.",
  "code": "E -> + E E | * E E | id\n",
  "input": "+ * id id id",
  "out": "+ * id id id\nis a sentence of this grammar.\n\nLL(1): yes\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-postfix",
  "group": "Grammars: small languages",
  "name": "Postfix notation",
  "note": "The parser reduces at each operator.",
  "code": "E -> E E + | E E * | id\n",
  "input": "id id id * +",
  "out": "id id id * +\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-hidden",
  "group": "Grammars: to repair",
  "name": "Hidden left recursion",
  "note": "S → A a, and A → S d. Press \"Remove left recursion\".",
  "code": "S -> A a | b\nA -> A c | S d | ε\n",
  "input": "b d a",
  "out": "b d a\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-factor",
  "group": "Grammars: to repair",
  "name": "The same beginning",
  "note": "With one word of look-ahead nobody can choose.",
  "code": "S -> id | id [ E ] | id ( E )\nE -> id\n",
  "input": "id [ id ]",
  "out": "id [ id ]\nis a sentence of this grammar.\n\nLL(1): no\nSLR: yes\nLALR: yes\nLR(1): yes\n"
 },
 {
  "id": "g-first-conflict",
  "group": "Grammars: to repair",
  "name": "FIRST and FOLLOW overlap",
  "note": "A can be empty, but a also follows.",
  "code": "S -> A a b\nA -> a | ε\n",
  "input": "a b",
  "out": "a b\nThe table has conflicts, so this parser fails here.\n\nLL(1): no\nSLR: no\nLALR: no\nLR(1): no\n"
 },
 {
  "id": "g-cycle",
  "group": "Grammars: to repair",
  "name": "A grammar with a circle",
  "note": "A → B, B → A: infinitely many trees.",
  "code": "A -> B | a\nB -> A | b\n",
  "input": "a",
  "out": "a\nis a sentence of this grammar.\n\nLL(1): no\nSLR: no\nLALR: no\nLR(1): no\n"
 },
 {
  "id": "lx-chars",
  "group": "Lex: count and find",
  "name": "Count characters, words and lines",
  "note": "The variables stand outside of the rules. In a longer match many characters are read at once, so yyleng is added.",
  "code": "%{\nint chars = 0, words = 0, lines = 0;\n%}\n%%\n[^ \\t\\n]+   { words++; chars += yyleng; }\n\\n          { lines++; chars++; }\n.           { chars++; }\n%%\nint main() {\n    yylex();\n    printf(\"Lines: %d\\nWords: %d\\nCharacters: %d\\n\", lines, words, chars);\n    return 0;\n}\n",
  "input": "A compiler reads a program\nand writes another one.\n",
  "out": "Lines: 2\nWords: 9\nCharacters: 51\n"
 },
 {
  "id": "lx-vowels",
  "group": "Lex: count and find",
  "name": "Count vowels and consonants",
  "note": "The rule for vowels stands first. Both rules match one letter, so the first one wins.",
  "code": "%{\nint v = 0, c = 0;\n%}\n%%\n[aeiouAEIOU]   v++;\n[a-zA-Z]       c++;\n.|\\n           ;\n%%\nint main() {\n    yylex();\n    printf(\"Vowels: %d\\nConsonants: %d\\n\", v, c);\n    return 0;\n}\n",
  "input": "Compiler Design in Jabalpur\n",
  "out": "Vowels: 9\nConsonants: 15\n"
 },
 {
  "id": "lx-tokens",
  "group": "Lex: count and find",
  "name": "Count the tokens of a C program",
  "note": "Spaces are no tokens. Keywords, names, numbers, operators and brackets are.",
  "code": "%{\nint kw = 0, id = 0, num = 0, op = 0, sep = 0;\n%}\n%%\n\"int\"|\"float\"|\"char\"|\"if\"|\"else\"|\"while\"|\"for\"|\"return\"   kw++;\n[A-Za-z_][A-Za-z0-9_]*      id++;\n[0-9]+(\\.[0-9]+)?           num++;\n\"==\"|\"<=\"|\">=\"|\"!=\"|\"&&\"|\"||\"|\"++\"|\"--\"|[-+*/%=<>!&]      op++;\n[(){};,\\[\\]]                sep++;\n[ \\t\\n]+                    ;\n.                           printf(\"Unknown: %s\\n\", yytext);\n%%\nint main() {\n    yylex();\n    printf(\"Keywords %d\\nIdentifiers %d\\nNumbers %d\\nOperators %d\\nSeparators %d\\n\", kw, id, num, op, sep);\n    printf(\"Tokens %d\\n\", kw + id + num + op + sep);\n    return 0;\n}\n",
  "input": "int main() {\n    int sum = 0;\n    while (sum <= 10) sum = sum + 2;\n    return sum;\n}\n",
  "out": "Keywords 4\nIdentifiers 6\nNumbers 3\nOperators 4\nSeparators 9\nTokens 26\n"
 },
 {
  "id": "lx-kwid",
  "group": "Lex: words",
  "name": "Keywords and identifiers",
  "note": "Remove the first rule and int becomes an identifier. The order of the rules decides when the length is equal.",
  "code": "%%\nint|float|char|if|else|while|for|return|void   printf(\"%-8s keyword\\n\", yytext);\n[A-Za-z_][A-Za-z0-9_]*    printf(\"%-8s identifier\\n\", yytext);\n[0-9]+                    printf(\"%-8s number\\n\", yytext);\n[ \\t\\n]                   ;\n.                         printf(\"%-8s other\\n\", yytext);\n%%\n",
  "input": "int total; if x1 integer\n",
  "out": "int      keyword\ntotal    identifier\n;        other\nif       keyword\nx1       identifier\ninteger  identifier\n"
 },
 {
  "id": "lx-ident",
  "group": "Lex: words",
  "name": "Is it a valid identifier?",
  "note": "$ means: the line ends here. So the whole line must fit.",
  "code": "%%\n^[A-Za-z_][A-Za-z0-9_]*$   printf(\"%s is valid\\n\", yytext);\n^.*$                       printf(\"%s is not valid\\n\", yytext);\n\\n                         ;\n%%\n",
  "input": "total\n_x9\n9lives\ntwo words\na-b\n",
  "out": "total is valid\n_x9 is valid\n9lives is not valid\ntwo words is not valid\na-b is not valid\n"
 },
 {
  "id": "lx-abc",
  "group": "Lex: change a text",
  "name": "Replace abc with ABC",
  "note": "What no rule matches is copied by itself.",
  "code": "%%\nabc    printf(\"ABC\");\n%%\n",
  "input": "xabcabc ab abc cab\nabcabcabc\n",
  "out": "xABCABC ab ABC cab\nABCABCABC\n"
 },
 {
  "id": "lx-patterns",
  "group": "Lex: words",
  "name": "Recognise a*, a*b+ and abb",
  "note": "abb fits a*b+ too. It must stand before it.",
  "code": "%%\n^abb$      printf(\"%s: abb\\n\", yytext);\n^a*$       printf(\"%s: a*\\n\", yytext);\n^a*b+$     printf(\"%s: a*b+\\n\", yytext);\n^.+$       printf(\"%s: none of them\\n\", yytext);\n\\n         ;\n%%\n",
  "input": "aaa\nabb\naabbb\nbb\naba\n",
  "out": "aaa: a*\nabb: abb\naabbb: a*b+\nbb: a*b+\naba: none of them\n"
 },
 {
  "id": "lx-spaces",
  "group": "Lex: change a text",
  "name": "A scanner that ignores spaces, tabs and new lines",
  "note": "Write nothing for white space and the token is dropped. Lab list, experiment 1.",
  "code": "%%\n[ \\t\\n]+                  ;\n[0-9]+                    printf(\"<num,%s> \", yytext);\n[A-Za-z_][A-Za-z0-9_]*    printf(\"<id,%s> \", yytext);\n\"<=\"|\">=\"|\"==\"|\"!=\"       printf(\"<relop,%s> \", yytext);\n.                         printf(\"<%s> \", yytext);\n%%\nint main() {\n    yylex();\n    printf(\"\\n\");\n    return 0;\n}\n",
  "input": "sum   =   a\t+ 25\n   * ( b <= 7 )\n",
  "out": "<id,sum> <=> <id,a> <+> <num,25> <*> <(> <id,b> <relop,<=> <num,7> <)> \n"
 },
 {
  "id": "lx-commentline",
  "group": "Lex: words",
  "name": "Is this line a comment?",
  "note": "Both kinds of C comments. Lab list, experiment 2.",
  "code": "%%\n^[ \\t]*\"//\".*$                      printf(\"comment:     %s\\n\", yytext);\n^[ \\t]*\"/*\"([^*\\n]|\\*+[^*/\\n])*\\*+\"/\"[ \\t]*$   printf(\"comment:     %s\\n\", yytext);\n^.*$                                printf(\"no comment:  %s\\n\", yytext);\n\\n                                  ;\n%%\n",
  "input": "// a remark\nx = a / b;\n/* one line */\n/* not closed\nint y; // at the end\n",
  "out": "comment:     // a remark\nno comment:  x = a / b;\ncomment:     /* one line */\nno comment:  /* not closed\nno comment:  int y; // at the end\n"
 },
 {
  "id": "lx-nocomment",
  "group": "Lex: change a text",
  "name": "Take the comments out of a C program",
  "note": "A start condition is a second set of rules. While COMMENT is on, only its own rules count.",
  "code": "%x COMMENT\n%{\nint n = 0;\n%}\n%%\n\"/*\"              { BEGIN COMMENT; n++; }\n<COMMENT>\"*/\"     BEGIN INITIAL;\n<COMMENT>.|\\n     ;\n\"//\".*            n++;\n%%\nint main() {\n    yylex();\n    printf(\"\\n%d comments removed\\n\", n);\n    return 0;\n}\n",
  "input": "int a; /* first\n   value */ int b; // second\nint c = a /* here */ + b;\n",
  "out": "int a;  int b; \nint c = a  + b;\n\n3 comments removed\n"
 },
 {
  "id": "lx-string",
  "group": "Lex: words",
  "name": "Texts in quotes, with \\n and \\\" inside",
  "note": "Everything between the quotes is one token. A quote with \\ before it doesn't end it.",
  "code": "%%\n\\\"([^\"\\\\\\n]|\\\\.)*\\\"    printf(\"string of %d characters: %s\\n\", yyleng - 2, yytext);\n\\\"([^\"\\\\\\n]|\\\\.)*      printf(\"never closed: %s\\n\", yytext);\n.|\\n                   ;\n%%\n",
  "input": "printf(\"Hello\"); puts(\"say \\\"hi\\\"\");\nx = \"open\n",
  "out": "string of 5 characters: \"Hello\"\nstring of 10 characters: \"say \\\"hi\\\"\"\nnever closed: \"open\n"
 },
 {
  "id": "lx-numbers",
  "group": "Lex: words",
  "name": "Whole numbers and decimal numbers, positive and negative",
  "note": "Four classes. The longest match keeps 2.5 together.",
  "code": "%{\nint pi = 0, ni = 0, pf = 0, nf = 0;\n%}\n%%\n\\+?[0-9]+             { pi++; printf(\"%s positive whole number\\n\", yytext); }\n-[0-9]+               { ni++; printf(\"%s negative whole number\\n\", yytext); }\n\\+?[0-9]*\\.[0-9]+     { pf++; printf(\"%s positive decimal number\\n\", yytext); }\n-[0-9]*\\.[0-9]+       { nf++; printf(\"%s negative decimal number\\n\", yytext); }\n[ \\t\\n]               ;\n%%\nint main() {\n    yylex();\n    printf(\"%d %d %d %d\\n\", pi, ni, pf, nf);\n    return 0;\n}\n",
  "input": "12 -7 3.14 -0.5 +8 .25\n",
  "out": "12 positive whole number\n-7 negative whole number\n3.14 positive decimal number\n-0.5 negative decimal number\n+8 positive whole number\n.25 positive decimal number\n2 1 2 1\n"
 },
 {
  "id": "lx-evenodd",
  "group": "Lex: count and find",
  "name": "Even and odd numbers",
  "note": "The last digit decides, so no calculation is needed.",
  "code": "%%\n[0-9]*[02468]    printf(\"%s even\\n\", yytext);\n[0-9]*[13579]    printf(\"%s odd\\n\", yytext);\n[ \\t\\n]          ;\n%%\n",
  "input": "10 7 135 2048 9\n",
  "out": "10 even\n7 odd\n135 odd\n2048 even\n9 odd\n"
 },
 {
  "id": "lx-printf",
  "group": "Lex: change a text",
  "name": "Exchange printf and scanf with writef and readf",
  "note": "Counts them as well. A common lab question.",
  "code": "%{\nint p = 0, s = 0;\n%}\n%%\n\"printf\"    { p++; printf(\"writef\"); }\n\"scanf\"     { s++; printf(\"readf\"); }\n%%\nint main() {\n    yylex();\n    printf(\"\\nprintf: %d, scanf: %d\\n\", p, s);\n    return 0;\n}\n",
  "input": "printf(\"n? \"); scanf(\"%d\", &n);\nprintf(\"%d\", n);\n",
  "out": "writef(\"n? \"); readf(\"%d\", &n);\nwritef(\"%d\", n);\n\nprintf: 2, scanf: 1\n"
 },
 {
  "id": "lx-longest",
  "group": "Lex: count and find",
  "name": "The longest word",
  "note": "yytext is overwritten by the next token, so the word is copied.",
  "code": "%{\nint max = 0;\nchar word[100];\n%}\n%%\n[A-Za-z]+    if (yyleng > max) { max = yyleng; strcpy(word, yytext); }\n.|\\n         ;\n%%\nint main() {\n    yylex();\n    printf(\"%s has %d letters\\n\", word, max);\n    return 0;\n}\n",
  "input": "The optimizer moves loop invariant calculations\n",
  "out": "calculations has 12 letters\n"
 },
 {
  "id": "lx-capital",
  "group": "Lex: count and find",
  "name": "Words that begin with a capital letter",
  "note": "The second rule swallows all other words whole. Without it, the P in iPhone would start a word.",
  "code": "%%\n[A-Z][a-z]*    printf(\"%s\\n\", yytext);\n[a-z]+[A-Za-z]*   ;\n.|\\n           ;\n%%\n",
  "input": "Ravi reads about Lex and Yacc in Bhopal on his iPhone\n",
  "out": "Ravi\nLex\nYacc\nBhopal\n"
 },
 {
  "id": "lx-lineno",
  "group": "Lex: change a text",
  "name": "Add line numbers",
  "note": "yylineno counts the lines by itself.",
  "code": "%option yylineno\n%%\n^.*\\n     printf(\"%3d  %s\", yylineno - 1, yytext);\n%%\n",
  "input": "int main() {\n    return 0;\n}\n",
  "out": "  1  int main() {\n  2      return 0;\n  3  }\n"
 },
 {
  "id": "lx-caesar",
  "group": "Lex: change a text",
  "name": "Caesar cipher: move every letter by three",
  "note": "The remainder brings x, y and z back to the start.",
  "code": "%%\n[a-z]    putchar((yytext[0] - 'a' + 3) % 26 + 'a');\n[A-Z]    putchar((yytext[0] - 'A' + 3) % 26 + 'A');\n%%\n",
  "input": "Meet me at 5, xyz\n",
  "out": "Phhw ph dw 5, abc\n"
 },
 {
  "id": "lx-histogram",
  "group": "Lex: count and find",
  "name": "How long are the words? A histogram",
  "note": "An array counts the lengths.",
  "code": "%{\nint len[20], i, j;\n%}\n%%\n[A-Za-z]+    if (yyleng < 20) len[yyleng]++;\n.|\\n         ;\n%%\nint main() {\n    yylex();\n    for (i = 1; i < 20; i++)\n        if (len[i]) {\n            printf(\"%2d \", i);\n            for (j = 0; j < len[i]; j++) printf(\"*\");\n            printf(\"\\n\");\n        }\n    return 0;\n}\n",
  "input": "a scanner cuts the text into words and a parser puts them into a tree\n",
  "out": " 1 ***\n 3 **\n 4 *******\n 5 *\n 6 *\n 7 *\n"
 },
 {
  "id": "lx-html",
  "group": "Lex: words",
  "name": "Find the HTML tags",
  "note": "[^>]+ means: everything except the closing bracket.",
  "code": "%%\n\"<\"[^>]+\">\"    printf(\"%s\\n\", yytext);\n.|\\n           ;\n%%\n",
  "input": "<html><body class=\"x\">Hello <b>World</b></body></html>\n",
  "out": "<html>\n<body class=\"x\">\n<b>\n</b>\n</body>\n</html>\n"
 },
 {
  "id": "lx-email",
  "group": "Lex: words",
  "name": "E-mail addresses and phone numbers",
  "note": "Names for parts of a pattern make it readable: {NAME}@{NAME}",
  "code": "NAME    [A-Za-z0-9]+\nDOT     \\.\n%%\n{NAME}({DOT}{NAME})*@{NAME}({DOT}{NAME})+    printf(\"mail  %s\\n\", yytext);\n[6-9][0-9]{9}                                 printf(\"phone %s\\n\", yytext);\n[A-Za-z0-9]+                                  ;\n.|\\n                                          ;\n%%\n",
  "input": "Write to asha.k@mail.example.in or call 9876543210, not 12345.\n",
  "out": "mail  asha.k@mail.example.in\nphone 9876543210\n"
 },
 {
  "id": "lx-date",
  "group": "Lex: words",
  "name": "Dates like 15/08/1947",
  "note": "The ranges of day and month are written as choices.",
  "code": "D    (0[1-9]|[12][0-9]|3[01])\nM    (0[1-9]|1[0-2])\n%%\n{D}\"/\"{M}\"/\"[0-9]{4}    printf(\"%s is a date\\n\", yytext);\n[0-9/]+                 printf(\"%s is no date\\n\", yytext);\n[ \\t\\n]                 ;\n%%\n",
  "input": "15/08/1947 32/01/2026 26/01/1950 5/6/26\n",
  "out": "15/08/1947 is a date\n32/01/2026 is no date\n26/01/1950 is a date\n5/6/26 is no date\n"
 },
 {
  "id": "lx-operators",
  "group": "Lex: words",
  "name": "Arithmetic, relational and logical operators",
  "note": "== is longer than =, so it wins, whatever the order is.",
  "code": "%%\n\"+\"|\"-\"|\"*\"|\"/\"|\"%\"              printf(\"%-3s arithmetic\\n\", yytext);\n\"<\"|\">\"|\"<=\"|\">=\"|\"==\"|\"!=\"      printf(\"%-3s relational\\n\", yytext);\n\"&&\"|\"||\"|\"!\"                    printf(\"%-3s logical\\n\", yytext);\n\"=\"                              printf(\"%-3s assignment\\n\", yytext);\n[^-+*/%<>=!&|]                   ;\n%%\n",
  "input": "a = b + c; if (a == b && a <= 4 || !x) y = y % 2;\n",
  "out": "=   assignment\n+   arithmetic\n==  relational\n&&  logical\n<=  relational\n||  logical\n!   logical\n=   assignment\n%   arithmetic\n"
 },
 {
  "id": "lx-headers",
  "group": "Lex: words",
  "name": "Which header files does the program use?",
  "note": "The preprocessor lines start with #.",
  "code": "%x HEADER\n%%\n^#[ ]*include[ ]*       BEGIN(HEADER);\n<HEADER>[<\"][^>\"\\n]+    printf(\"%s\\n\", yytext + 1);\n<HEADER>.|\\n            BEGIN(INITIAL);\n.|\\n                    ;\n%%\n",
  "input": "#include <stdio.h>\n# include \"tree.h\"\nint main() { return 0; }\n",
  "out": "stdio.h\ntree.h\n"
 },
 {
  "id": "lx-relop",
  "group": "Lex: how it decides",
  "name": "Look ahead: DO loop or a name?",
  "note": "r/s matches r only if s follows. s stays for the next token. The old problem of Fortran.",
  "code": "%%\nDO/[ ]*[A-Z]+[ ]*=[ ]*[0-9]+,    printf(\"[DO loop]\");\n[A-Z]+[0-9]*                      printf(\"[name %s]\", yytext);\n%%\n",
  "input": "DO I = 1,25\nDO I = 1.25\n",
  "out": "[DO loop] [name I] = 1,25\n[name DO] [name I] = 1.25\n"
 },
 {
  "id": "lx-longestmatch",
  "group": "Lex: how it decides",
  "name": "The longest match wins",
  "note": "Look at the coloured input: ifx is one name, not if and x.",
  "code": "%%\nif              printf(\"IF \");\n[a-z]+          printf(\"NAME(%s) \", yytext);\n[0-9]+          printf(\"INT(%s) \", yytext);\n[0-9]+\\.[0-9]+  printf(\"REAL(%s) \", yytext);\n[ \\n]           ;\n%%\n",
  "input": "if ifx fi 12 12.5 12.x\n",
  "out": "IF NAME(ifx) NAME(fi) INT(12) REAL(12.5) INT(12) .NAME(x) "
 },
 {
  "id": "lx-dead",
  "group": "Lex: how it decides",
  "name": "A rule that can never win",
  "note": "The lab says which rule it is, as flex does. Put it before the name.",
  "code": "%%\n[a-z]+    printf(\"name %s\\n\", yytext);\nwhile     printf(\"keyword %s\\n\", yytext);\n[ \\n]     ;\n%%\n",
  "input": "while count\n",
  "out": "name while\nname count\n"
 },
 {
  "id": "lx-less",
  "group": "Lex: how it decides",
  "name": "Give a part back with yyless",
  "note": "yyless(3) keeps three characters, the others are read again.",
  "code": "%%\nfoobar    { printf(\"[%s]\", yytext); yyless(3); }\n[a-z]+    printf(\"(%s)\", yytext);\n\\n        printf(\"\\n\");\n%%\n",
  "input": "foobar\n",
  "out": "[foobar](bar)\n"
 },
 {
  "id": "lx-binary",
  "group": "Lex: how it decides",
  "name": "Binary numbers divisible by 3",
  "note": "The pattern is the machine with three remainders. Compare the tab Machine.",
  "code": "%%\n^(0|1(01*0)*1)+$    printf(\"%s is divisible by 3\\n\", yytext);\n^[01]+$             printf(\"%s is not\\n\", yytext);\n\\n                  ;\n%%\n",
  "input": "0\n11\n101\n110\n1001\n",
  "out": "0 is divisible by 3\n11 is divisible by 3\n101 is not\n110 is divisible by 3\n1001 is divisible by 3\n"
 },
 {
  "id": "lx-roman",
  "group": "Lex: words",
  "name": "Roman numbers up to 3999",
  "note": "Each part can be missing, so the empty word would fit too. The lookahead for a letter at the start avoids that here.",
  "code": "%%\nM{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{1,3}|V)    printf(\"%s \", yytext);\n[A-Z]+    printf(\"(%s?) \", yytext);\n[ \\n]     ;\n%%\n",
  "input": "XIV MCMXCIX IIII VIII\n",
  "out": "XIV MCMXCIX (IIII?) VIII "
 },
 {
  "id": "lx-frequency",
  "group": "Lex: count and find",
  "name": "How often does each word appear?",
  "note": "The small symbol table of a compiler works like this.",
  "code": "%{\nchar name[50][20];\nint count[50], n = 0;\nvoid add(char *s) {\n    int i;\n    for (i = 0; i < n; i++)\n        if (strcmp(name[i], s) == 0) { count[i]++; return; }\n    strcpy(name[n], s);\n    count[n++] = 1;\n}\n%}\n%%\n[a-z]+    add(yytext);\n.|\\n      ;\n%%\nint main() {\n    int i;\n    yylex();\n    for (i = 0; i < n; i++) printf(\"%-8s %d\\n\", name[i], count[i]);\n    return 0;\n}\n",
  "input": "to be or not to be that is the question to ask\n",
  "out": "to       3\nbe       2\nor       1\nnot      1\nthat     1\nis       1\nthe      1\nquestion 1\nask      1\n"
 },
 {
  "id": "lx-calc",
  "group": "Lex: how it decides",
  "name": "A calculator with Lex only",
  "note": "It works from left to right and knows no rank: 2+3*4 gives 20. A parser is missing.",
  "code": "%{\nint value = 0, op = '+';\nvoid use(int x) {\n    if (op == '+') value += x;\n    if (op == '-') value -= x;\n    if (op == '*') value *= x;\n    if (op == '/') value /= x;\n}\n%}\n%%\n[0-9]+     use(atoi(yytext));\n[-+*/]     op = yytext[0];\n\\n         { printf(\"= %d\\n\", value); value = 0; op = '+'; }\n[ ]        ;\n%%\n",
  "input": "2 + 3\n2 + 3 * 4\n",
  "out": "= 5\n= 20\n"
 },
 {
  "id": "lx-nested",
  "group": "Lex: how it decides",
  "name": "Nested comments with a counter",
  "note": "A finite automaton can't count. The variable depth does it.",
  "code": "%x C\n%{\nint depth = 0;\n%}\n%%\n\"/*\"        { depth = 1; BEGIN(C); }\n<C>\"/*\"     depth++;\n<C>\"*/\"     if (--depth == 0) BEGIN(INITIAL);\n<C>.|\\n     ;\n<C><<EOF>>  { printf(\"[comment never closed, depth %d]\\n\", depth); BEGIN(INITIAL); }\n%%\n",
  "input": "a /* one /* two */ still */ b\nc /* open\n",
  "out": "a  b\nc [comment never closed, depth 1]\n"
 },
 {
  "id": "lx-symbols",
  "group": "Lex: count and find",
  "name": "A symbol table while scanning",
  "note": "Each new name gets the next place. Later the token carries only this place.",
  "code": "%{\nchar table[30][20];\nint n = 0;\nint lookup(char *s) {\n    int i;\n    for (i = 0; i < n; i++) if (!strcmp(table[i], s)) return i;\n    strcpy(table[n], s);\n    return n++;\n}\n%}\n%%\nint|float|return     printf(\"<%s> \", yytext);\n[a-z][a-z0-9]*       printf(\"<id,%d> \", lookup(yytext));\n[0-9]+               printf(\"<num,%s> \", yytext);\n[ \\t]                ;\n\\n                   printf(\"\\n\");\n.                    printf(\"<%s> \", yytext);\n%%\nint main() {\n    int i;\n    yylex();\n    for (i = 0; i < n; i++) printf(\"%d  %s\\n\", i, table[i]);\n    return 0;\n}\n",
  "input": "int rate = 60;\nfloat pos = init + rate * 60;\n",
  "out": "<int> <id,0> <=> <num,60> <;> \n<float> <id,1> <=> <id,2> <+> <id,0> <*> <num,60> <;> \n0  rate\n1  pos\n2  init\n"
 },
 {
  "id": "yc-calc",
  "group": "Yacc: expressions",
  "name": "A calculator",
  "note": "$$ is the value of the left side, $1 the value of the first word. Lab list: calculator with semantic rules.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+    { yylval = atoi(yytext); return NUMBER; }\n[ \\t]     ;\n\\n        return '\\n';\n.         return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token NUMBER\n%%\nlines : lines expr '\\n'   { printf(\"= %d\\n\", $2); }\n      | lines '\\n'\n      |\n      ;\nexpr  : expr '+' term     { $$ = $1 + $3; }\n      | expr '-' term     { $$ = $1 - $3; }\n      | term\n      ;\nterm  : term '*' factor   { $$ = $1 * $3; }\n      | term '/' factor   { if ($3 == 0) { yyerror(\"division by zero\"); $$ = 0; } else $$ = $1 / $3; }\n      | factor\n      ;\nfactor: '(' expr ')'      { $$ = $2; }\n      | NUMBER\n      ;\n%%\nint main() { return yyparse(); }\n",
  "input": "2 + 3 * 4\n(2 + 3) * 4\n8 / (4 - 4)\n",
  "out": "= 14\n= 20\ndivision by zero\n= 0\n"
 },
 {
  "id": "yc-prec",
  "group": "Yacc: expressions",
  "name": "The same calculator with %left and %right",
  "note": "One variable and a table of ranks. The lower line binds tighter. Remove %left and look at the conflicts.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+    { yylval = atoi(yytext); return NUMBER; }\n[ \\t]     ;\n\\n        return '\\n';\n.         return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\n#include <math.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token NUMBER\n%left '+' '-'\n%left '*' '/'\n%right '^'\n%right UMINUS\n%%\nlines : lines expr '\\n'   { printf(\"= %d\\n\", $2); }\n      |\n      ;\nexpr  : expr '+' expr     { $$ = $1 + $3; }\n      | expr '-' expr     { $$ = $1 - $3; }\n      | expr '*' expr     { $$ = $1 * $3; }\n      | expr '/' expr     { $$ = $1 / $3; }\n      | expr '^' expr     { $$ = (int) pow($1, $3); }\n      | '-' expr %prec UMINUS   { $$ = -$2; }\n      | '(' expr ')'      { $$ = $2; }\n      | NUMBER\n      ;\n%%\nint main() { return yyparse(); }\n",
  "input": "10 - 4 - 3\n2 ^ 3 ^ 2\n-5 + 2 * 3\n",
  "out": "= 3\n= 512\n= 1\n"
 },
 {
  "id": "yc-vars",
  "group": "Yacc: expressions",
  "name": "A calculator with variables",
  "note": "a to z are kept in an array. The union gives each word its own type.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+(\\.[0-9]+)?   { yylval.num = atof(yytext); return NUMBER; }\n[a-z]               { yylval.var = yytext[0] - 'a'; return VAR; }\n[ \\t]               ;\n\\n                  return '\\n';\n.                   return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\ndouble mem[26];\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%union { double num; int var; }\n%token <num> NUMBER\n%token <var> VAR\n%type <num> expr\n%left '+' '-'\n%left '*' '/'\n%%\nlines : lines line\n      |\n      ;\nline  : VAR '=' expr '\\n'   { mem[$1] = $3; }\n      | expr '\\n'           { printf(\"%g\\n\", $1); }\n      | '\\n'\n      | error '\\n'          { yyerrok; }\n      ;\nexpr  : expr '+' expr       { $$ = $1 + $3; }\n      | expr '-' expr       { $$ = $1 - $3; }\n      | expr '*' expr       { $$ = $1 * $3; }\n      | expr '/' expr       { $$ = $1 / $3; }\n      | '(' expr ')'        { $$ = $2; }\n      | NUMBER\n      | VAR                 { $$ = mem[$1]; }\n      ;\n%%\nint main() { return yyparse(); }\n",
  "input": "a = 2.5\nb = a * 4\nb - 1\na + + 3\nb / a\n",
  "out": "9\nsyntax error\n4\n"
 },
 {
  "id": "yc-valid",
  "group": "Yacc: valid or not",
  "name": "Is this arithmetic expression valid?",
  "note": "No actions are needed. yyparse gives 0 for yes.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n[a-zA-Z_][a-zA-Z0-9_]*    return ID;\n[0-9]+                    return NUMBER;\n[ \\t]                     ;\n\\n                        return 0;\n.                         return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\nint yylex();\nint yyerror(char *s) { return 0; }\n%}\n%token ID NUMBER\n%left '+' '-'\n%left '*' '/'\n%%\ne : e '+' e | e '-' e | e '*' e | e '/' e\n  | '(' e ')'\n  | ID | NUMBER\n  ;\n%%\nint main() {\n    int i;\n    for (i = 0; i < 3; i++) {\n        if (yyparse() == 0) printf(\"valid\\n\");\n        else { printf(\"not valid\\n\"); while (yychar > 0) yychar = yylex(); }\n    }\n    return 0;\n}\n",
  "input": "a + b * 3\n(x - 2\ny * (z / 4)\n",
  "out": "valid\nnot valid\nvalid\n"
 },
 {
  "id": "yc-anb",
  "group": "Yacc: valid or not",
  "name": "Strings a^n b with at least ten a",
  "note": "The rule counts, the action checks the number.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\na      return 'a';\nb      return 'b';\n\\n     return 0;\n.      return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\nint n = 0;\nint yylex();\nint yyerror(char *s) { printf(\"wrong form\\n\"); return 0; }\n%}\n%%\ns : list 'b'      { if (n >= 10) printf(\"valid, %d times a\\n\", n); else printf(\"only %d times a\\n\", n); }\n  ;\nlist : list 'a'   { n++; }\n     |\n     ;\n%%\nint main() { return yyparse(); }\n",
  "input": "aaaaaaaaaaaab\n",
  "out": "valid, 12 times a\n"
 },
 {
  "id": "yc-anbn",
  "group": "Yacc: valid or not",
  "name": "Strings a^n b^n",
  "note": "No finite automaton can do this. The stack of the parser remembers every a.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\na      return A;\nb      return B;\n\\n     return 0;\n.      return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\nint yylex();\nint yyerror(char *s) { printf(\"not of the form a^n b^n\\n\"); return 0; }\n%}\n%token A B\n%%\nline : s          { printf(\"yes, n = %d\\n\", $1); }\n     ;\ns : A s B         { $$ = $2 + 1; }\n  |               { $$ = 0; }\n  ;\n%%\nint main() { return yyparse(); }\n",
  "input": "aaabbb\n",
  "out": "yes, n = 3\n"
 },
 {
  "id": "yc-postfix",
  "group": "Yacc: translate",
  "name": "Infix to postfix",
  "note": "An S-attributed translation: print when a rule is finished.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n[a-z]     { yylval = yytext[0]; return ID; }\n[ \\t]     ;\n\\n        return '\\n';\n.         return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token ID\n%left '+' '-'\n%left '*' '/'\n%right '^'\n%%\nlines : lines e '\\n'   { printf(\"\\n\"); }\n      |\n      ;\ne : e '+' e   { printf(\"+\"); }\n  | e '-' e   { printf(\"-\"); }\n  | e '*' e   { printf(\"*\"); }\n  | e '/' e   { printf(\"/\"); }\n  | e '^' e   { printf(\"^\"); }\n  | '(' e ')'\n  | ID        { printf(\"%c\", $1); }\n  ;\n%%\nint main() { return yyparse(); }\n",
  "input": "a + b * c\n(a + b) * c - d\na ^ b ^ c\n",
  "out": "abc*+\nab+c*d-\nabc^^\n"
 },
 {
  "id": "yc-prefix",
  "group": "Yacc: translate",
  "name": "Infix to Polish notation (prefix)",
  "note": "The parts must be joined as texts, because the operator comes first.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n[a-z]     { yylval.s = strdup(yytext); return ID; }\n[ \\t]     ;\n\\n        return '\\n';\n.         return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nchar *join(char c, char *a, char *b) {\n    char *r = malloc(strlen(a) + strlen(b) + 2);\n    sprintf(r, \"%c%s%s\", c, a, b);\n    return r;\n}\n%}\n%union { char *s; }\n%token <s> ID\n%type <s> e\n%left '+' '-'\n%left '*' '/'\n%%\nlines : lines e '\\n'   { printf(\"%s\\n\", $2); }\n      |\n      ;\ne : e '+' e   { $$ = join('+', $1, $3); }\n  | e '-' e   { $$ = join('-', $1, $3); }\n  | e '*' e   { $$ = join('*', $1, $3); }\n  | e '/' e   { $$ = join('/', $1, $3); }\n  | '(' e ')' { $$ = $2; }\n  | ID\n  ;\n%%\nint main() { return yyparse(); }\n",
  "input": "a + b * c\n(a + b) * (c - d)\n",
  "out": "+a*bc\n*+ab-cd\n"
 },
 {
  "id": "yc-tac",
  "group": "Yacc: translate",
  "name": "Three-address code",
  "note": "Each operation gets a new temporary name. The value of a rule is the name in which its result stands.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n[a-z]+|[0-9]+    { strcpy(yylval.place, yytext); return ID; }\n[ \\t]            ;\n\\n               return '\\n';\n.                return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\n#include <string.h>\nint t = 0;\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%union { char place[20]; }\n%token <place> ID\n%type <place> e\n%left '+' '-'\n%left '*' '/'\n%right UMINUS\n%%\nlines : lines ID '=' e '\\n'   { printf(\"%s = %s\\n\", $2, $4); }\n      |\n      ;\ne : e '+' e   { sprintf($$, \"t%d\", ++t); printf(\"%s = %s + %s\\n\", $$, $1, $3); }\n  | e '-' e   { sprintf($$, \"t%d\", ++t); printf(\"%s = %s - %s\\n\", $$, $1, $3); }\n  | e '*' e   { sprintf($$, \"t%d\", ++t); printf(\"%s = %s * %s\\n\", $$, $1, $3); }\n  | e '/' e   { sprintf($$, \"t%d\", ++t); printf(\"%s = %s / %s\\n\", $$, $1, $3); }\n  | '-' e %prec UMINUS   { sprintf($$, \"t%d\", ++t); printf(\"%s = minus %s\\n\", $$, $2); }\n  | '(' e ')' { strcpy($$, $2); }\n  | ID\n  ;\n%%\nint main() { return yyparse(); }\n",
  "input": "a = b * -c + b * -c\nx = (p + q) * (p + q) * 2\n",
  "out": "t1 = minus c\nt2 = b * t1\nt3 = minus c\nt4 = b * t3\nt5 = t2 + t4\na = t5\nt6 = p + q\nt7 = p + q\nt8 = t6 * t7\nt9 = t8 * 2\nx = t9\n"
 },
 {
  "id": "yc-quads",
  "group": "Yacc: translate",
  "name": "Quadruples in a table",
  "note": "Operator, first, second, result. The code is kept and printed at the end.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n[a-z]     { yylval = yytext[0]; return ID; }\n[ \\t]     ;\n\\n        return 0;\n.         return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\nstruct quad { char op; int a, b, r; } q[50];\nint n = 0, temp = 0;\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nint emit(char op, int a, int b) {\n    q[n].op = op; q[n].a = a; q[n].b = b;\n    q[n].r = 1000 + temp++;\n    return q[n++].r;\n}\nvoid name(int x) {\n    if (x >= 1000) printf(\"  t%-3d\", x - 1000);\n    else if (x) printf(\"  %-4c\", x);\n    else printf(\"      \");\n}\n%}\n%token ID\n%left '+' '-'\n%left '*' '/'\n%%\ns : ID '=' e   { q[n].op = '='; q[n].a = $3; q[n].b = 0; q[n].r = $1; n++; }\n  ;\ne : e '+' e    { $$ = emit('+', $1, $3); }\n  | e '-' e    { $$ = emit('-', $1, $3); }\n  | e '*' e    { $$ = emit('*', $1, $3); }\n  | e '/' e    { $$ = emit('/', $1, $3); }\n  | '(' e ')'  { $$ = $2; }\n  | ID\n  ;\n%%\nint main() {\n    int i;\n    yyparse();\n    printf(\"     op   arg1  arg2  result\\n\");\n    for (i = 0; i < n; i++) {\n        printf(\"(%d)  %c \", i, q[i].op);\n        name(q[i].a); name(q[i].b); name(q[i].r);\n        printf(\"\\n\");\n    }\n    return 0;\n}\n",
  "input": "x = a + b * (c - d)\n",
  "out": "     op   arg1  arg2  result\n(0)  -   c     d     t0  \n(1)  *   b     t0    t1  \n(2)  +   a     t1    t2  \n(3)  =   t2          x   \n"
 },
 {
  "id": "yc-tree",
  "group": "Yacc: translate",
  "name": "Build the syntax tree",
  "note": "Every action makes one node with malloc. Afterwards the tree is walked twice.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n[a-z]     { yylval.c = yytext[0]; return ID; }\n[ \\t]     ;\n\\n        return 0;\n.         return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\n#include <stdlib.h>\nstruct node { char c; struct node *l, *r; };\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nstruct node *mk(char c, struct node *l, struct node *r) {\n    struct node *n = malloc(sizeof(struct node));\n    n->c = c; n->l = l; n->r = r;\n    return n;\n}\nvoid show(struct node *n, int d) {\n    if (!n) return;\n    show(n->r, d + 1);\n    printf(\"%*s%c\\n\", d * 4 + 1, \"\", n->c);\n    show(n->l, d + 1);\n}\nstruct node *root;\n%}\n%union { char c; struct node *n; }\n%token <c> ID\n%type <n> e\n%left '+' '-'\n%left '*' '/'\n%%\ns : e          { root = $1; }\n  ;\ne : e '+' e    { $$ = mk('+', $1, $3); }\n  | e '-' e    { $$ = mk('-', $1, $3); }\n  | e '*' e    { $$ = mk('*', $1, $3); }\n  | e '/' e    { $$ = mk('/', $1, $3); }\n  | '(' e ')'  { $$ = $2; }\n  | ID         { $$ = mk($1, NULL, NULL); }\n  ;\n%%\nint main() {\n    yyparse();\n    printf(\"The tree, turned to the left:\\n\");\n    show(root, 0);\n    return 0;\n}\n",
  "input": "a * (b + c) - d\n",
  "out": "The tree, turned to the left:\n     d\n -\n             c\n         +\n             b\n     *\n         a\n"
 },
 {
  "id": "yc-ifelse",
  "group": "Yacc: statements",
  "name": "Nested if and else: how deep?",
  "note": "%prec LOWER solves the conflict: an else belongs to the nearest if.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\nif        return IF;\nelse      return ELSE;\n[a-z]+    return ID;\n[ \\t\\n]   ;\n.         return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nint max(int a, int b) { return a > b ? a : b; }\n%}\n%token IF ELSE ID\n%nonassoc LOWER\n%nonassoc ELSE\n%%\nprog : s                  { printf(\"Depth of the if statements: %d\\n\", $1); }\n     ;\ns : IF '(' ID ')' s %prec LOWER     { $$ = $5 + 1; }\n  | IF '(' ID ')' s ELSE s          { $$ = max($5, $7) + 1; }\n  | ID ';'                          { $$ = 0; }\n  | '{' list '}'                    { $$ = $2; }\n  ;\nlist : list s             { $$ = max($1, $2); }\n     |                    { $$ = 0; }\n     ;\n%%\nint main() { return yyparse(); }\n",
  "input": "if (a) if (b) { x; if (c) y; } else z;\n",
  "out": "Depth of the if statements: 3\n"
 },
 {
  "id": "yc-loops",
  "group": "Yacc: statements",
  "name": "Check the syntax of for and while",
  "note": "With yylineno the message names the line. Lab list: syntactic categories.",
  "code": "%option yylineno\n%{\n#include \"y.tab.h\"\n%}\n%%\nfor       return FOR;\nwhile     return WHILE;\n\"++\"      return INC;\n\"<=\"      return LE;\n[a-z]+    return ID;\n[0-9]+    return NUM;\n[ \\t\\n]   ;\n.         return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\nextern int yylineno;\nint yylex();\nvoid yyerror(char *s) { printf(\"line %d: %s\\n\", yylineno, s); }\n%}\n%token FOR WHILE INC LE ID NUM\n%left '<' LE\n%left '+' '-'\n%left '*'\n%%\nprog : prog s\n     |\n     ;\ns : FOR '(' a ';' e ';' u ')' s    { printf(\"for loop is right\\n\"); }\n  | WHILE '(' e ')' s              { printf(\"while loop is right\\n\"); }\n  | a ';'\n  | u ';'\n  | '{' prog '}'\n  | error ';'                      { yyerrok; }\n  ;\na : ID '=' e ;\nu : ID INC | a ;\ne : e '+' e | e '-' e | e '*' e | e '<' e | e LE e | ID | NUM ;\n%%\nint main() { return yyparse(); }\n",
  "input": "for (i = 0; i < 10; i++) x = x + i;\nwhile (x <= 100) {\n    x = x * 2;\n    y = ;\n}\nz = 4;\n",
  "out": "for loop is right\nline 4: syntax error\nwhile loop is right\n"
 },
 {
  "id": "yc-decl",
  "group": "Yacc: statements",
  "name": "Declarations and a symbol table",
  "note": "An inherited attribute: the type stands at the left, the names come later. A global variable carries it.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\nint       return INT;\nfloat     return FLOAT;\n[a-z]+    { yylval.name = strdup(yytext); return ID; }\n[0-9]+    { yylval.n = atoi(yytext); return NUM; }\n[ \\t\\n]   ;\n.         return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\n#include <string.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nint type, offset = 0, count = 0;\nchar *names[30];\nvoid enter(char *s, int n) {\n    int i, w = (type == 1 ? 4 : 8) * n;\n    for (i = 0; i < count; i++)\n        if (!strcmp(names[i], s)) { printf(\"%s is declared twice\\n\", s); return; }\n    names[count++] = s;\n    printf(\"%-6s %-6s offset %d\\n\", s, type == 1 ? \"int\" : \"float\", offset);\n    offset += w;\n}\n%}\n%union { char *name; int n; }\n%token INT FLOAT\n%token <name> ID\n%token <n> NUM\n%%\ndecls : decls type list ';'\n      |\n      ;\ntype  : INT      { type = 1; }\n      | FLOAT    { type = 2; }\n      ;\nlist  : list ',' var\n      | var\n      ;\nvar   : ID                { enter($1, 1); }\n      | ID '[' NUM ']'    { enter($1, $3); }\n      ;\n%%\nint main() {\n    yyparse();\n    printf(\"%d bytes\\n\", offset);\n    return 0;\n}\n",
  "input": "int i, a[10];\nfloat x, y;\nint i;\n",
  "out": "i      int    offset 0\na      int    offset 4\nx      float  offset 44\ny      float  offset 52\ni is declared twice\n60 bytes\n"
 },
 {
  "id": "yc-bool",
  "group": "Yacc: expressions",
  "name": "True or false: logical expressions",
  "note": "|| has the lowest rank, then &&, then the comparisons, then !",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\ntrue      { yylval = 1; return BOOL; }\nfalse     { yylval = 0; return BOOL; }\n\"&&\"      return AND;\n\"||\"      return OR;\n[0-9]+    { yylval = atoi(yytext); return NUM; }\n[ \\t]     ;\n\\n        return '\\n';\n.         return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token BOOL NUM AND OR\n%left OR\n%left AND\n%right '!'\n%%\nlines : lines b '\\n'   { printf(\"%s\\n\", $2 ? \"true\" : \"false\"); }\n      |\n      ;\nb : b OR b         { $$ = $1 || $3; }\n  | b AND b        { $$ = $1 && $3; }\n  | '!' b          { $$ = !$2; }\n  | '(' b ')'      { $$ = $2; }\n  | NUM '<' NUM    { $$ = $1 < $3; }\n  | NUM '>' NUM    { $$ = $1 > $3; }\n  | BOOL\n  ;\n%%\nint main() { return yyparse(); }\n",
  "input": "true && !false\n3 < 5 && 2 > 7 || true\n!(1 < 2)\n",
  "out": "true\ntrue\nfalse\n"
 },
 {
  "id": "yc-errors",
  "group": "Yacc: errors",
  "name": "Go on after an error",
  "note": "The token error stands for everything up to the next semicolon. So one mistake doesn't hide the others.",
  "code": "%option yylineno\n%{\n#include \"y.tab.h\"\n%}\n%%\n[a-z]+    return ID;\n[0-9]+    return NUM;\n[ \\t\\n]   ;\n.         return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\nextern int yylineno;\nint yylex(), bad = 0;\nvoid yyerror(char *s) { printf(\"line %d: %s\\n\", yylineno, s); bad++; }\n%}\n%token ID NUM\n%left '+' '*'\n%%\nprog : prog stmt\n     |\n     ;\nstmt : ID '=' e ';'     { printf(\"line %d: fine\\n\", yylineno); }\n     | error ';'        { yyerrok; }\n     ;\ne : e '+' e | e '*' e | '(' e ')' | ID | NUM ;\n%%\nint main() {\n    yyparse();\n    printf(\"%d mistakes\\n\", bad);\n    return 0;\n}\n",
  "input": "a = 4 + 5;\nb = * 3;\nc = (a + b;\nd = a;\n",
  "out": "line 1: fine\nline 2: syntax error\nline 3: syntax error\nline 4: fine\n2 mistakes\n"
 },
 {
  "id": "yc-switch",
  "group": "Yacc: statements",
  "name": "Print a case statement as jumps",
  "note": "Actions in the middle of a rule run before the rest is read.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\nswitch    return SWITCH;\ncase      return CASE;\ndefault   return DEFAULT;\nbreak     return BREAK;\n[a-z]+    { strcpy(yylval.s, yytext); return ID; }\n[0-9]+    { strcpy(yylval.s, yytext); return NUM; }\n[ \\t\\n]   ;\n.         return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\n#include <string.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nchar on[20];\nint next = 0;\n%}\n%union { char s[20]; }\n%token SWITCH CASE DEFAULT BREAK\n%token <s> ID NUM\n%%\nsw : SWITCH '(' ID ')'  { strcpy(on, $3); } '{' cases '}'   { printf(\"END:\\n\"); }\n   ;\ncases : cases one\n      |\n      ;\none : CASE NUM ':'   { printf(\"L%d: if %s != %s goto L%d\\n\", next, on, $2, next + 1); next++; } body\n    | DEFAULT ':'    { printf(\"L%d:\\n\", next++); } body\n    ;\nbody : ID ';' BREAK ';'   { printf(\"    call %s\\n    goto END\\n\", $1); }\n     ;\n%%\nint main() { return yyparse(); }\n",
  "input": "switch (day) {\n    case 1: work; break;\n    case 7: rest; break;\n    default: wait; break;\n}\n",
  "out": "L0: if day != 1 goto L1\n    call work\n    goto END\nL1: if day != 7 goto L2\n    call rest\n    goto END\nL2:\n    call wait\n    goto END\nEND:\n"
 },
 {
  "id": "yc-json",
  "group": "Yacc: valid or not",
  "name": "Is it valid JSON?",
  "note": "Lists in lists in objects: a grammar for the format that nearly every website uses.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n\\\"([^\"\\\\]|\\\\.)*\\\"                      return STRING;\n-?[0-9]+(\\.[0-9]+)?([eE][+-]?[0-9]+)?  return NUMBER;\ntrue|false|null                        return WORD;\n[ \\t\\n]                                ;\n.                                      return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\nint yylex(), pairs = 0;\nvoid yyerror(char *s) { printf(\"not valid: %s\\n\", s); }\n%}\n%token STRING NUMBER WORD\n%%\ntop : value               { printf(\"valid, %d pairs\\n\", pairs); }\n    ;\nvalue : STRING | NUMBER | WORD\n      | '{' '}' | '{' members '}'\n      | '[' ']' | '[' items ']'\n      ;\nmembers : pair | members ',' pair ;\npair : STRING ':' value   { pairs++; }\n     ;\nitems : value | items ',' value ;\n%%\nint main() { return yyparse(); }\n",
  "input": "{ \"lab\": \"ParseTree\", \"units\": [1, 2, 3, 4, 5], \"free\": true, \"by\": { \"name\": \"A\" } }\n",
  "out": "valid, 5 pairs\n"
 },
 {
  "id": "yc-typecheck",
  "group": "Yacc: errors",
  "name": "A small type checker",
  "note": "The value of a rule is its type. int and float give float, a comparison gives bool.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+\\.[0-9]+   return FLOAT;\n[0-9]+           return INT;\ntrue|false       return BOOL;\n[ \\t]            ;\n\\n               return '\\n';\n.                return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nchar *name[] = { \"type error\", \"int\", \"float\", \"bool\" };\nint arith(int a, int b) {\n    if (a == 0 || b == 0 || a == 3 || b == 3) return 0;\n    return a > b ? a : b;\n}\n%}\n%token INT FLOAT BOOL\n%left '<'\n%left '+' '-'\n%left '*' '/'\n%%\nlines : lines e '\\n'  { printf(\"%s\\n\", name[$2]); }\n      |\n      ;\ne : e '+' e    { $$ = arith($1, $3); }\n  | e '-' e    { $$ = arith($1, $3); }\n  | e '*' e    { $$ = arith($1, $3); }\n  | e '/' e    { $$ = arith($1, $3); }\n  | e '<' e    { $$ = arith($1, $3) ? 3 : 0; }\n  | '(' e ')'  { $$ = $2; }\n  | INT        { $$ = 1; }\n  | FLOAT      { $$ = 2; }\n  | BOOL       { $$ = 3; }\n  ;\n%%\nint main() { return yyparse(); }\n",
  "input": "2 + 3\n2 + 3.5 * 4\n1 < 2.5\ntrue + 1\n",
  "out": "int\nfloat\nbool\ntype error\n"
 },
 {
  "id": "yc-interp",
  "group": "Yacc: statements",
  "name": "An interpreter for a tiny language",
  "note": "Loops can't be executed while they are read. So a tree is built first and then run.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\nwhile     return WHILE;\nprint     return PRINT;\n[0-9]+    { yylval.n = atoi(yytext); return NUM; }\n[a-z]     { yylval.n = yytext[0] - 'a'; return VAR; }\n[ \\t\\n]   ;\n.         return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\n#include <stdlib.h>\ntypedef struct node { int k, n; struct node *a, *b; } node;\nint mem[26];\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nnode *mk(int k, int n, node *a, node *b) {\n    node *p = malloc(sizeof(node));\n    p->k = k; p->n = n; p->a = a; p->b = b;\n    return p;\n}\nint run(node *p) {\n    if (!p) return 0;\n    switch (p->k) {\n        case 'n': return p->n;\n        case 'v': return mem[p->n];\n        case '=': return mem[p->n] = run(p->a);\n        case 'w': while (run(p->a)) run(p->b); return 0;\n        case 'p': printf(\"%d\\n\", run(p->a)); return 0;\n        case ';': run(p->a); return run(p->b);\n        case '+': return run(p->a) + run(p->b);\n        case '-': return run(p->a) - run(p->b);\n        case '*': return run(p->a) * run(p->b);\n        case '<': return run(p->a) < run(p->b);\n    }\n    return 0;\n}\n%}\n%union { int n; struct node *t; }\n%token WHILE PRINT\n%token <n> NUM VAR\n%type <t> prog stmt e\n%left '<'\n%left '+' '-'\n%left '*'\n%%\ntop  : prog                      { run($1); }\n     ;\nprog : prog stmt                 { $$ = mk(';', 0, $1, $2); }\n     |                           { $$ = NULL; }\n     ;\nstmt : VAR '=' e ';'             { $$ = mk('=', $1, $3, NULL); }\n     | PRINT e ';'               { $$ = mk('p', 0, $2, NULL); }\n     | WHILE '(' e ')' stmt      { $$ = mk('w', 0, $3, $5); }\n     | '{' prog '}'              { $$ = $2; }\n     ;\ne    : e '+' e                   { $$ = mk('+', 0, $1, $3); }\n     | e '-' e                   { $$ = mk('-', 0, $1, $3); }\n     | e '*' e                   { $$ = mk('*', 0, $1, $3); }\n     | e '<' e                   { $$ = mk('<', 0, $1, $3); }\n     | '(' e ')'                 { $$ = $2; }\n     | NUM                       { $$ = mk('n', $1, NULL, NULL); }\n     | VAR                       { $$ = mk('v', $1, NULL, NULL); }\n     ;\n%%\nint main() { return yyparse(); }\n",
  "input": "n = 5; f = 1;\nwhile (0 < n) { f = f * n; n = n - 1; }\nprint f;\n",
  "out": "120\n"
 },
 {
  "id": "yc-conflict",
  "group": "Yacc: errors",
  "name": "A grammar with a conflict",
  "note": "Yacc shifts and only warns. The result is wrong: 10-4-3 becomes 9. The tab Conflicts shows both trees.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+    { yylval = atoi(yytext); return NUM; }\n[ \\t]     ;\n\\n        return '\\n';\n.         return yytext[0];\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token NUM\n%%\nlines : lines e '\\n'  { printf(\"= %d\\n\", $2); }\n      |\n      ;\ne : e '-' e   { $$ = $1 - $3; }\n  | NUM\n  ;\n%%\nint main() { return yyparse(); }\n",
  "input": "10 - 4 - 3\n",
  "out": "= 9\n"
 },
 {
  "id": "t-sum",
  "group": "Three-address code",
  "name": "Sum of an array",
  "note": "Written as in the books: 4 * i is the offset in bytes.",
  "code": "     n = read\n     s = 0\n     i = 0\nL1:  if i >= n goto L2\n     t1 = read\n     s = s + t1\n     i = i + 1\n     goto L1\nL2:  print s\n",
  "input": "3 10 20 30",
  "out": "60\n"
 },
 {
  "id": "t-dot",
  "group": "Three-address code",
  "name": "Dot product with 4 * i",
  "note": "The classic for strength reduction and common subexpressions.",
  "code": "     i = 0\nL0:  a[i] = i\n     b[i] = 2\n     i = i + 1\n     if i < 40 goto L0\n     prod = 0\n     i = 0\nL1:  t1 = 4 * i\n     t2 = a[t1]\n     t3 = 4 * i\n     t4 = b[t3]\n     t5 = t2 * t4\n     prod = prod + t5\n     i = i + 1\n     if i < 10 goto L1\n     print prod\n",
  "input": "",
  "out": "360\n"
 },
 {
  "id": "t-block",
  "group": "Three-address code",
  "name": "One basic block",
  "note": "Look at the DAG and at the machine code.",
  "code": "a = read\nb = read\nc = read\nd = a + b\ne = d * c\nf = a + b\ng = f * c\nprint e, g\n",
  "input": "1 2 3",
  "out": "9 9\n"
 },
 {
  "id": "t-power",
  "group": "Three-address code",
  "name": "Fast power",
  "note": "Square and halve: few rounds even for large exponents.",
  "code": "     x = read\n     n = read\n     r = 1\nL1:  if n == 0 goto L3\n     t = n % 2\n     if t == 0 goto L2\n     r = r * x\nL2:  x = x * x\n     n = n / 2\n     goto L1\nL3:  print r\n",
  "input": "3 5",
  "out": "243\n"
 },
 {
  "id": "t-irreducible",
  "group": "Three-address code",
  "name": "A loop with two entrances",
  "note": "Not reducible: goto can jump into the middle. No structured program gives this graph.",
  "code": "     n = read\n     if n > 5 goto L2\nL1:  n = n + 1\nL2:  n = n + 2\n     if n < 20 goto L1\n     print n\n",
  "input": "3",
  "out": "21\n"
 },
 {
  "id": "t-ll1",
  "group": "Repair the grammar",
  "name": "Make it LL(1)",
  "note": "Change this grammar for sums so that an LL(1) parser can read it. The language must stay the same.",
  "hint": "E → E + id | id is left recursive. Write E -> id E' and a rule for E'.",
  "code": "E -> id E'\nE' -> + id E' | ε",
  "input": "",
  "out": "No wrong sentence\nNo sentence is missing: All 4 sentences with up to 8 words are the same.\nThe grammar is LL(1)\n"
 },
 {
  "id": "t-ll1-full",
  "group": "Repair the grammar",
  "name": "Expressions for a top-down parser",
  "note": "Remove the left recursion from the grammar with E, T and F.",
  "hint": "Do it for E and for T. F has none.",
  "code": "E -> T E'\nE' -> + T E' | ε\nT -> F T'\nT' -> * F T' | ε\nF -> ( E ) | id",
  "input": "",
  "out": "No wrong sentence\nNo sentence is missing: All 60 sentences with up to 8 words are the same.\nThe grammar is LL(1)\n"
 },
 {
  "id": "t-factor",
  "group": "Repair the grammar",
  "name": "Three choices, one beginning",
  "note": "All choices begin with id. Factor, so that one word of look-ahead is enough.",
  "hint": "S -> id R. R is one of the three endings, and one of them is empty.",
  "code": "S -> id R\nR -> [ E ] | ( E ) | ε\nE -> id | num",
  "input": "",
  "out": "No wrong sentence\nNo sentence is missing: All 5 sentences with up to 8 words are the same.\nThe grammar is LL(1)\n"
 },
 {
  "id": "t-rank",
  "group": "Repair the grammar",
  "name": "Take away the ambiguity",
  "note": "This grammar has two trees for id + id * id. Rewrite it without %left, so that * is stronger than + and both group from the left.",
  "hint": "One variable for each rank: E for sums, T for products, F for the rest.",
  "code": "E -> E + T | T\nT -> T * F | F\nF -> ( E ) | id",
  "input": "",
  "out": "No wrong sentence\nNo sentence is missing: All 60 sentences with up to 8 words are the same.\nThe grammar is SLR\nNo %left or %right: The ranks should be in the grammar itself.\nid + id * id is grouped in the right way\n"
 },
 {
  "id": "t-else",
  "group": "Repair the grammar",
  "name": "The dangling else",
  "note": "Rewrite the grammar so that it is not ambiguous. Every else must belong to the nearest if.",
  "hint": "Two kinds of statements: matched ones, in which every if has its else, and unmatched ones. Between then and else only a matched one is allowed.",
  "code": "S -> M | U\nM -> if c then M else M | a\nU -> if c then S | if c then M else U",
  "input": "",
  "out": "No wrong sentence\nNo sentence is missing: All 13 sentences with up to 13 words are the same.\nThe grammar is LALR\nNo %left or %right: The ranks should be in the grammar itself.\n"
 },
 {
  "id": "t-slr",
  "group": "Repair the grammar",
  "name": "From LALR to SLR",
  "note": "The well-known grammar for assignments has a conflict with SLR. Change it so that SLR is enough. The language must stay the same.",
  "hint": "Which sentences are there? Any number of * before id, and then perhaps = and the same again.",
  "code": "S -> R = R | R\nR -> * R | id",
  "input": "",
  "out": "No wrong sentence\nNo sentence is missing: All 29 sentences with up to 8 words are the same.\nThe grammar is SLR\n"
 },
 {
  "id": "t-hidden",
  "group": "Repair the grammar",
  "name": "Hidden left recursion",
  "note": "S starts with A, and A starts with S. Repair it for LL(1).",
  "hint": "The language is b, followed by any number of c d … Write down the shortest sentences first, or use the button \"Remove left recursion\" and then simplify.",
  "code": "S -> b S'\nS' -> d a S' | ε",
  "input": "",
  "out": "No wrong sentence\nNo sentence is missing: All 4 sentences with up to 8 words are the same.\nThe grammar is LL(1)\n"
 },
 {
  "id": "w-anbn",
  "group": "Write a grammar",
  "name": "a^n b^n",
  "note": "Write a grammar for all words with some a, then the same number of b. At least one of each.",
  "hint": "The first a belongs to the last b.",
  "code": "S -> a S b | a b",
  "input": "",
  "out": "No wrong sentence\nNo sentence is missing: All 4 sentences with up to 8 words are the same.\n"
 },
 {
  "id": "w-list",
  "group": "Write a grammar",
  "name": "A list with commas",
  "note": "Words like  x   x , x   x , x , x  in square brackets. An empty list [ ] is allowed too. A comma at the end is not.",
  "hint": "Say separately: a list is empty, or it has at least one element.",
  "code": "S -> [ ] | [ L ]\nL -> L , x | x",
  "input": "",
  "out": "No wrong sentence\nNo sentence is missing: All 4 sentences with up to 8 words are the same.\nThe grammar is LALR\n"
 },
 {
  "id": "w-brackets",
  "group": "Write a grammar",
  "name": "Two kinds of brackets",
  "note": "All sequences of ( ) and [ ] in which every bracket is closed in the right order. The empty word belongs to it.",
  "hint": "A word is empty, or a bracket with a word inside, followed by a word.",
  "code": "S -> ( S ) S | [ S ] S | ε",
  "input": "",
  "out": "No wrong sentence\nNo sentence is missing: All 275 sentences with up to 8 words are the same.\nThe grammar is LL(1)\n"
 },
 {
  "id": "w-decl",
  "group": "Write a grammar",
  "name": "Declarations",
  "note": "One or more declarations. Each one is int or char, then one or more names (id) with commas, then a semicolon.",
  "hint": "Three rules: the sequence, one declaration, the names.",
  "code": "P -> D P1\nP1 -> D P1 | ε\nD -> T id L ;\nT -> int | char\nL -> , id L | ε",
  "input": "",
  "out": "No wrong sentence\nNo sentence is missing: All 18 sentences with up to 8 words are the same.\nThe grammar is LL(1)\n"
 },
 {
  "id": "w-compare",
  "group": "Write a grammar",
  "name": "Comparisons can't be chained",
  "note": "Sums of id with +, and at most one < between two sums. id < id < id is wrong.",
  "hint": "The comparison is only possible at the top.",
  "code": "C -> E < E | E\nE -> E + id | id",
  "input": "",
  "out": "No wrong sentence\nNo sentence is missing: All 15 sentences with up to 9 words are the same.\nThe grammar is SLR\n"
 },
 {
  "id": "w-power",
  "group": "Write a grammar",
  "name": "Power groups from the right",
  "note": "id with - and ^. Power is stronger and groups from the right, minus groups from the left.",
  "hint": "Left recursion for -, right recursion for ^.",
  "code": "E -> E - P | P\nP -> id ^ P | id",
  "input": "",
  "out": "No wrong sentence\nNo sentence is missing: All 15 sentences with up to 7 words are the same.\nThe grammar is SLR\nNo %left or %right: The ranks should be in the grammar itself.\nid - id - id is grouped in the right way\nid ^ id ^ id is grouped in the right way\n"
 },
 {
  "id": "l-count",
  "group": "Lex",
  "name": "Count the lines and the words",
  "note": "Print the number of lines, then the number of words, each in its own line. A word is everything without space, tab or new line.",
  "hint": "Two rules and a rule that swallows the rest.",
  "code": "%{\nint lines = 0, words = 0;\n%}\n%%\n[^ \\t\\n]+  { words++; }\n\\n         { lines++; }\n.          { }\n%%\nint main() {\n    yylex();\n    printf(\"%d\\n%d\\n\", lines, words);\n    return 0;\n}\n",
  "input": "one two\nthree\n",
  "out": "2\n3\n"
 },
 {
  "id": "l-kw",
  "group": "Lex",
  "name": "Keyword or name?",
  "note": "Print K for if, else and while, and I for every other name, each in its own line. ifx is a name. Ignore everything else.",
  "hint": "The longest match wins. If two are equally long, the first rule wins.",
  "code": "%%\nif|else|while  { printf(\"K\\n\"); }\n[a-z]+   { printf(\"I\\n\"); }\n.|\\n     { }\n%%\nint main() {\n    yylex();\n    return 0;\n}\n",
  "input": "if x else ifx",
  "out": "K\nI\nK\nI\n"
 },
 {
  "id": "l-number",
  "group": "Lex",
  "name": "Whole numbers and decimals",
  "note": "For each number print INT or REAL, in its own line. 12.5 is one REAL. Ignore everything else.",
  "hint": "A REAL has digits, a point and digits. In a pattern the point needs a backslash or square brackets.",
  "code": "%%\n[0-9]+\".\"[0-9]+  { printf(\"REAL\\n\"); }\n[0-9]+   { printf(\"INT\\n\"); }\n.|\\n     { }\n%%\nint main() {\n    yylex();\n    return 0;\n}\n",
  "input": "12 12.5 0.25",
  "out": "INT\nREAL\nREAL\n"
 },
 {
  "id": "l-comment",
  "group": "Lex",
  "name": "Remove // comments",
  "note": "Copy the input, but leave out everything from // to the end of the line. The new line stays.",
  "hint": "What no rule matches is copied. One rule is enough.",
  "code": "%%\n\"//\".*   { }\n%%\nint main() {\n    yylex();\n    return 0;\n}\n",
  "input": "int a; // first\nint b;\n",
  "out": "int a; \nint b;\n"
 },
 {
  "id": "l-identifier",
  "group": "Lex",
  "name": "Valid or not?",
  "note": "Every line has one word. Print valid if it is a correct C identifier, otherwise not valid.",
  "hint": "The dollar sign at the end of a pattern means: here the line ends. Without it 9ab would be partly right.",
  "code": "%%\n[A-Za-z_][A-Za-z0-9_]*$   { printf(\"valid\\n\"); }\n.+        { printf(\"not valid\\n\"); }\n\\n        { }\n%%\nint main() {\n    yylex();\n    return 0;\n}\n",
  "input": "total\n",
  "out": "valid\n"
 },
 {
  "id": "l-even",
  "group": "Lex",
  "name": "Binary words with an even number of 1",
  "note": "Each line has a word of 0 and 1. Print yes if the number of 1 is even, otherwise no.",
  "hint": "A word is made of two kinds of parts: a 0, or a pair of 1 with zeros between them.",
  "code": "%%\n(0|10*1)+$   { printf(\"yes\\n\"); }\n.+       { printf(\"no\\n\"); }\n\\n       { }\n%%\nint main() {\n    yylex();\n    return 0;\n}\n",
  "input": "1010\n",
  "out": "yes\n"
 },
 {
  "id": "y-sub",
  "group": "Lex and Yacc",
  "name": "The calculator learns minus and divide",
  "note": "The calculator knows only + and *. Add - and / with the usual ranks. / divides whole numbers.",
  "hint": "%left '+' '-' in one line gives both the same rank. The scanner already returns every other character by itself.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+   { yylval = atoi(yytext); return NUM; }\n[ \\t]    { }\n\\n|.     { return yytext[0]; }\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\n#include <stdlib.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token NUM\n%left '+' '-'\n%left '*' '/'\n%%\nline: e '\\n'   { printf(\"%d\\n\", $1); }\n    ;\ne: e '+' e     { $$ = $1 + $3; }\n | e '-' e     { $$ = $1 - $3; }\n | e '*' e     { $$ = $1 * $3; }\n | e '/' e     { $$ = $1 / $3; }\n | NUM\n ;\n%%\nint main() { return yyparse(); }\n",
  "input": "1 + 2 * 3\n",
  "out": "7\n"
 },
 {
  "id": "y-power",
  "group": "Lex and Yacc",
  "name": "Power goes the wrong way",
  "note": "2 ^ 3 ^ 2 should be 512, because power groups from the right. The program prints 64. Repair it.",
  "hint": "One word in the file for Yacc is wrong.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+   { yylval = atoi(yytext); return NUM; }\n[ \\t]    { }\n\\n|.     { return yytext[0]; }\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\n#include <stdlib.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nint power(int a, int n) { int r = 1; while (n-- > 0) r *= a; return r; }\n%}\n%token NUM\n%left '+' '-'\n%right '^'\n%%\nline: e '\\n'   { printf(\"%d\\n\", $1); }\n    ;\ne: e '+' e     { $$ = $1 + $3; }\n | e '-' e     { $$ = $1 - $3; }\n | e '^' e     { $$ = power($1, $3); }\n | NUM\n ;\n%%\nint main() { return yyparse(); }\n",
  "input": "2 ^ 3 ^ 2\n",
  "out": "512\n"
 },
 {
  "id": "y-postfix",
  "group": "Lex and Yacc",
  "name": "Infix to postfix",
  "note": "Print the expression in postfix form: 1 + 2 * 3 gives  1 2 3 * +  with a space after each part. The actions are missing.",
  "hint": "Print an operator when its rule is finished, a number when it is read.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+   { yylval = atoi(yytext); return NUM; }\n[ \\t]    { }\n\\n|.     { return yytext[0]; }\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\n#include <stdlib.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token NUM\n%left '+'\n%left '*'\n%%\nline: e '\\n'   { printf(\"\\n\"); }\n    ;\ne: e '+' e     { printf(\"+ \"); }\n | e '*' e     { printf(\"* \"); }\n | '(' e ')'\n | NUM         { printf(\"%d \", $1); }\n ;\n%%\nint main() { return yyparse(); }\n",
  "input": "1 + 2 * 3\n",
  "out": "1 2 3 * + \n"
 },
 {
  "id": "y-list",
  "group": "Lex and Yacc",
  "name": "The sum of a list",
  "note": "The input is a list such as [4, 5, 6]. Print the sum. An empty list has the sum 0.",
  "hint": "$$ = $1 + $3 for a longer list, and a rule without anything for the empty one.",
  "code": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+   { yylval = atoi(yytext); return NUM; }\n[ \\t\\n]  { }\n.        { return yytext[0]; }\n%%\n\n/* ── file for Yacc ── */\n%{\n#include <stdio.h>\n#include <stdlib.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token NUM\n%%\ns: '[' list ']'   { printf(\"%d\\n\", $2); }\n ;\nlist:              { $$ = 0; }\n | items\n ;\nitems: NUM\n | items ',' NUM   { $$ = $1 + $3; }\n ;\n%%\nint main() { return yyparse(); }\n",
  "input": "[4, 5, 6]\n",
  "out": "15\n"
 },
 {
  "id": "b-motion",
  "group": "Prove the optimizer wrong",
  "name": "The division outside of the loop",
  "note": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "When is a / b never calculated in the original? Then choose b so that it hurts.",
  "code": "int main() {\n  int n = read(), a = read(), b = read();\n  int i = 0, s = 0;\n  while (i < n) {\n    s = s + a / b;\n    i++;\n  }\n  print(s);\n  return 0;\n}\n",
  "input": "0 1 0",
  "out": "Original:\n0\nOptimized:\nstops: division by zero\n"
 },
 {
  "id": "b-cse",
  "group": "Prove the optimizer wrong",
  "name": "Used again without looking",
  "note": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "The condition must be true, otherwise nothing changes between the two products.",
  "code": "int main() {\n  int a = read(), b = read();\n  int x = a * b;\n  if (a > b) a = a - b;\n  int y = a * b;\n  print(x + y);\n  return 0;\n}\n",
  "input": "5 2",
  "out": "Original:\n16\nOptimized:\n20\n"
 },
 {
  "id": "b-const",
  "group": "Prove the optimizer wrong",
  "name": "x is 10, isn't it?",
  "note": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "How often must the loop run until x is no longer 10 when it is used?",
  "code": "int main() {\n  int n = read();\n  int x = 10, s = 0;\n  while (n > 0) {\n    s = s + x;\n    x = x - 1;\n    n = n - 1;\n  }\n  print(s);\n  return 0;\n}\n",
  "input": "2",
  "out": "Original:\n19\nOptimized:\n0\n"
 },
 {
  "id": "b-shift",
  "group": "Prove the optimizer wrong",
  "name": "Half of a number",
  "note": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "Division cuts towards zero. Shifting always rounds down.",
  "code": "int main() {\n  int a = read();\n  print(a / 4);\n  return 0;\n}\n",
  "input": "-1",
  "out": "Original:\n0\nOptimized:\n-1\n"
 },
 {
  "id": "b-over",
  "group": "Prove the optimizer wrong",
  "name": "Always larger?",
  "note": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "An int has 32 bits. The largest is 2147483647.",
  "code": "int main() {\n  int a = read(), b = read();\n  if (a > b && a + 1 > a)\n    print(\"up\");\n  else\n    print(\"down\");\n  return 0;\n}\n",
  "input": "2147483647 0",
  "out": "Original:\ndown\nOptimized:\nup\n"
 },
 {
  "id": "b-float",
  "group": "Prove the optimizer wrong",
  "name": "Another order of additions",
  "note": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "Decimal numbers such as 0.1 are rounded. Or: add a tiny number to a very large one.",
  "code": "int main() {\n  float a = readf(), b = readf(), c = readf();\n  if (a + b + c == 0)\n    print(\"zero\");\n  else\n    print(\"not zero\");\n  return 0;\n}\n",
  "input": "1e20 -1e20 1",
  "out": "Original:\nnot zero\nOptimized:\nzero\n"
 },
 {
  "id": "b-alias",
  "group": "Prove the optimizer wrong",
  "name": "The same array twice",
  "note": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "Both names mean the array a. When does q[j] change exactly p[i]?",
  "code": "int f(int p[], int q[], int i, int j) {\n  int x = p[i];\n  q[j] = 50;\n  return x + p[i];\n}\n\nint main() {\n  int a[4] = {1, 2, 3, 4};\n  int i = read(), j = read();\n  if (i < 0 || i > 3 || j < 0 || j > 3) return 0;\n  print(f(a, a, i, j));\n  return 0;\n}\n",
  "input": "2 2",
  "out": "Original:\n53\nOptimized:\n6\n"
 },
 {
  "id": "b-dead",
  "group": "Prove the optimizer wrong",
  "name": "The result is not needed",
  "note": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "The call changes a global variable, but not always.",
  "code": "int count = 0;\n\nint visit(int n) {\n  if (n > 100) count++;\n  return n;\n}\n\nint main() {\n  int n = read();\n  visit(n);\n  print(count);\n  return 0;\n}\n",
  "input": "101",
  "out": "Original:\n1\nOptimized:\n0\n"
 },
 {
  "id": "a-sum",
  "group": "Write three-address code",
  "name": "Sum from 1 to n",
  "note": "Read n and print 1 + 2 + … + n. Use a loop. For n = 0 the sum is 0.",
  "hint": "A label at the test, one jump out of the loop and one back.",
  "code": "     n = read\n     s = 0\n     i = 1\nL1:  if i > n goto L2\n     s = s + i\n     i = i + 1\n     goto L1\nL2:  print s\n",
  "input": "5",
  "out": "15\n"
 },
 {
  "id": "a-max",
  "group": "Write three-address code",
  "name": "The larger number",
  "note": "Read a and b and print the larger one.",
  "hint": "if a >= b goto L1 jumps over one instruction.",
  "code": "     a = read\n     b = read\n     if a >= b goto L1\n     a = b\nL1:  print a\n",
  "input": "3 8",
  "out": "8\n"
 },
 {
  "id": "a-expr",
  "group": "Write three-address code",
  "name": "a * (b + c) - (b + c) / d",
  "note": "Translate the expression. b + c should be calculated only once: at most 9 instructions run, with reading and printing.",
  "hint": "One temporary name for b + c, used twice.",
  "code": "     a = read\n     b = read\n     c = read\n     d = read\n     t1 = b + c\n     t2 = a * t1\n     t3 = t1 / d\n     t4 = t2 - t3\n     print t4\n",
  "input": "2 3 5 4",
  "out": "14\n"
 },
 {
  "id": "a-and",
  "group": "Write three-address code",
  "name": "if (a < b && c < d)",
  "note": "Print 1 if both comparisons are true, otherwise 0. If the first one is false, the second must not be tested.",
  "hint": "Turn the comparisons round and jump to the place that prints 0.",
  "code": "     a = read\n     b = read\n     c = read\n     d = read\n     if a >= b goto L1\n     if c >= d goto L1\n     print 1\n     goto L2\nL1:  print 0\nL2:  return\n",
  "input": "1 2 3 4",
  "out": "1\n"
 },
 {
  "id": "a-loop",
  "group": "Write three-address code",
  "name": "A cheap loop",
  "note": "Print 0, 12, 24, … up to 12 * (n - 1), one number in each line. No multiplication, and at most 3 instructions in each round.",
  "hint": "Count with the multiple itself. Calculate the end before the loop, or test at the end of the loop.",
  "code": "     n = read\n     e = n * 12\n     t = 0\n     if t >= e goto L2\nL1:  print t\n     t = t + 12\n     if t < e goto L1\nL2:  return\n",
  "input": "4",
  "out": "0\n12\n24\n36\n"
 },
 {
  "id": "a-array",
  "group": "Write three-address code",
  "name": "Turn an array round",
  "note": "Read five numbers and print them in reverse order, one in each line.",
  "hint": "a[i] = x stores, x = a[i] loads. The second loop counts down.",
  "code": "     i = 0\nL1:  x = read\n     a[i] = x\n     i = i + 1\n     if i < 5 goto L1\n     i = 4\nL2:  x = a[i]\n     print x\n     i = i - 1\n     if i >= 0 goto L2\n",
  "input": "1 2 3 4 5",
  "out": "5\n4\n3\n2\n1\n"
 },
 {
  "id": "a-gcd",
  "group": "Write three-address code",
  "name": "Greatest common divisor",
  "note": "Read a and b and print their greatest common divisor.",
  "hint": "While b is not 0: r = a % b, a = b, b = r.",
  "code": "     a = read\n     b = read\nL1:  if b == 0 goto L2\n     r = a % b\n     a = b\n     b = r\n     goto L1\nL2:  print a\n",
  "input": "48 36",
  "out": "12\n"
 },
 {
  "id": "f-syntax",
  "group": "Find the mistake",
  "name": "Four errors for the parser",
  "note": "The program should print the sum of the even numbers up to 10. Repair everything that the compiler finds.",
  "hint": "Begin with the first message. Later ones are often only a consequence.",
  "code": "int main() {\n  int sum = 0;\n  for (int i = 0; i <= 10; i++) {\n    if (i % 2 == 0) sum += i;\n  }\n  print(sum);\n  return 0;\n}\n",
  "input": "",
  "out": "30\n",
  "start": "int main() {\n  int sum = 0\n  for (int i = 0; i <= 10; i++ {\n    if (i % 2 = 0) sum += i;\n  }\n  print(sum;\n  return 0;\n}\n"
 },
 {
  "id": "f-types",
  "group": "Find the mistake",
  "name": "Types and names",
  "note": "The program should print the area of a circle and then the whole part of it. The input is the radius.",
  "hint": "Which names are declared, and with which type? What do the functions want?",
  "code": "float pi = 3.14159;\n\nfloat area(float r) {\n  return pi * r * r;\n}\n\nint main() {\n  float r = readf();\n  float a = area(r);\n  print(a);\n  int whole = a;\n  print(whole);\n  return 0;\n}\n",
  "input": "2",
  "out": "12.5664\n12\n",
  "start": "float area(float r) {\n  return pi * r * r;\n}\n\nint main() {\n  int r = readf();\n  float a = area(r, 2);\n  print(a);\n  int whole = a % 1;\n  print(whole);\n  return 0;\n}\n"
 },
 {
  "id": "f-convert",
  "group": "Find the mistake",
  "name": "The average is always too small",
  "note": "The compiler finds no error, but the average of 1 and 2 is 1. Repair the line. Look at the tree: where does the conversion stand?",
  "hint": "Two whole numbers are divided first. The conversion to float comes too late.",
  "code": "int main() {\n  int a = read(), b = read();\n  float average = (a + b) / 2.0;\n  print(average);\n  return 0;\n}\n",
  "input": "1 2",
  "out": "1.5\n",
  "start": "int main() {\n  int a = read(), b = read();\n  float average = (a + b) / 2;\n  print(average);\n  return 0;\n}\n"
 },
 {
  "id": "f-scope",
  "group": "Find the mistake",
  "name": "Two variables with one name",
  "note": "The largest number should be printed. The program always prints 0. The input: how many numbers, then the numbers.",
  "hint": "Open the tab Names. How many variables with the name max are there?",
  "code": "int main() {\n  int n = read();\n  int max = 0;\n  for (int i = 0; i < n; i++) {\n    int x = read();\n    if (x > max) {\n      max = x;\n    }\n  }\n  print(max);\n  return 0;\n}\n",
  "input": "3 4 9 2",
  "out": "9\n",
  "start": "int main() {\n  int n = read();\n  int max = 0;\n  for (int i = 0; i < n; i++) {\n    int x = read();\n    if (x > max) {\n      int max = x;\n    }\n  }\n  print(max);\n  return 0;\n}\n"
 },
 {
  "id": "o-fold",
  "group": "Choose the optimizations",
  "name": "Everything is known",
  "note": "Choose at most 3 optimizations, so that the program needs at most 2 instructions with this input. The output must stay the same.",
  "hint": "Look at what each one does. Some only help after another one.",
  "code": "int main() {\n  int width = 12, height = 5;\n  int area = width * height;\n  int double_area = area * 2;\n  print(double_area);\n  return 0;\n}\n",
  "input": "",
  "out": "120\n"
 },
 {
  "id": "o-loop",
  "group": "Choose the optimizations",
  "name": "A hundred rounds",
  "note": "Choose at most 3 optimizations, so that the program needs at most 420 instructions with this input. The output must stay the same.",
  "hint": "Look at what each one does. Some only help after another one.",
  "code": "int main() {\n  int n = read(), x = read();\n  int k = 4, s = 0;\n  for (int i = 0; i < n; i++) {\n    int step = k * 3;\n    if (step > 100) s = s - 1;\n    s = s + step * x;\n  }\n  print(s);\n  return 0;\n}\n",
  "input": "100 3",
  "out": "3600\n"
 },
 {
  "id": "o-cse",
  "group": "Choose the optimizations",
  "name": "Bubble sort, the inner loop",
  "note": "Choose at most 4 optimizations, so that the program needs at most 340 instructions with this input. The output must stay the same.",
  "hint": "Look at what each one does. Some only help after another one.",
  "code": "int main() {\n  int a[8] = {8, 7, 6, 5, 4, 3, 2, 1};\n  for (int i = 0; i < 7; i++)\n    for (int j = 0; j < 7 - i; j++)\n      if (a[j] > a[j + 1]) {\n        int t = a[j];\n        a[j] = a[j + 1];\n        a[j + 1] = t;\n      }\n  print(a[0], a[7]);\n  return 0;\n}\n",
  "input": "",
  "out": "1 8\n"
 }
];
