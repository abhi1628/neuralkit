// Made by build.mjs from content/
export const GROUPS = [["Repair the grammar","The language stays the same, only the grammar changes. All short sentences of both grammars are compared."],["Write a grammar","From a description to the rules."],["Lex","Patterns and actions. Your program runs with several inputs."],["Lex and Yacc","Two files that work together."],["Prove the optimizer wrong","An optimizer was too careless. Prove it with one input."],["Write three-address code","You are the compiler. Only one operation in each line."],["Find the mistakes","Programs that the compiler refuses, or that give a wrong result."],["Choose the optimizations","Few steps, large effect."]];
export const TASKS = [
 {
  "id": "t-ll1",
  "kind": "gram",
  "group": "Repair the grammar",
  "name": "Make it LL(1)",
  "task": "Change this grammar for sums so that an LL(1) parser can read it. The language must stay the same.",
  "hint": "E → E + id | id is left recursive. Write E -> id E' and a rule for E'.",
  "start": "E -> E + id | id",
  "answer": "E -> id E'\nE' -> + id E' | ε",
  "need": [
   "LL(1)"
  ]
 },
 {
  "id": "t-ll1-full",
  "kind": "gram",
  "group": "Repair the grammar",
  "name": "Expressions for a top-down parser",
  "task": "Remove the left recursion from the grammar with E, T and F.",
  "hint": "Do it for E and for T. F has none.",
  "start": "E -> E + T | T\nT -> T * F | F\nF -> ( E ) | id",
  "answer": "E -> T E'\nE' -> + T E' | ε\nT -> F T'\nT' -> * F T' | ε\nF -> ( E ) | id",
  "need": [
   "LL(1)"
  ]
 },
 {
  "id": "t-factor",
  "kind": "gram",
  "group": "Repair the grammar",
  "name": "Three choices, one beginning",
  "task": "All choices begin with id. Factor, so that one word of look-ahead is enough.",
  "hint": "S -> id R. R is one of the three endings, and one of them is empty.",
  "start": "S -> id | id [ E ] | id ( E )\nE -> id | num",
  "answer": "S -> id R\nR -> [ E ] | ( E ) | ε\nE -> id | num",
  "need": [
   "LL(1)"
  ]
 },
 {
  "id": "t-rank",
  "kind": "gram",
  "group": "Repair the grammar",
  "name": "Take away the ambiguity",
  "task": "This grammar has two trees for id + id * id. Rewrite it without %left, so that * is stronger than + and both group from the left.",
  "hint": "One variable for each rank: E for sums, T for products, F for the rest.",
  "start": "E -> E + E | E * E | ( E ) | id",
  "answer": "E -> E + T | T\nT -> T * F | F\nF -> ( E ) | id",
  "need": [
   "SLR",
   "no %"
  ],
  "tree": [
   [
    "id + id * id",
    "*"
   ]
  ]
 },
 {
  "id": "t-else",
  "kind": "gram",
  "group": "Repair the grammar",
  "name": "The dangling else",
  "task": "Rewrite the grammar so that it is not ambiguous. Every else must belong to the nearest if.",
  "hint": "Two kinds of statements: matched ones, in which every if has its else, and unmatched ones. Between then and else only a matched one is allowed.",
  "start": "S -> if c then S | if c then S else S | a",
  "answer": "S -> M | U\nM -> if c then M else M | a\nU -> if c then S | if c then M else U",
  "need": [
   "LALR",
   "no %"
  ],
  "maxLen": 13
 },
 {
  "id": "t-slr",
  "kind": "gram",
  "group": "Repair the grammar",
  "name": "From LALR to SLR",
  "task": "The well-known grammar for assignments has a conflict with SLR. Change it so that SLR is enough. The language must stay the same.",
  "hint": "Which sentences are there? Any number of * before id, and then perhaps = and the same again.",
  "start": "S -> L = R | R\nL -> * R | id\nR -> L",
  "answer": "S -> R = R | R\nR -> * R | id",
  "need": [
   "SLR"
  ]
 },
 {
  "id": "t-hidden",
  "kind": "gram",
  "group": "Repair the grammar",
  "name": "Hidden left recursion",
  "task": "S starts with A, and A starts with S. Repair it for LL(1).",
  "hint": "The language is b, followed by any number of c d … Write down the shortest sentences first, or use the button \"Remove left recursion\" and then simplify.",
  "start": "S -> A a | b\nA -> S d",
  "answer": "S -> b S'\nS' -> d a S' | ε",
  "need": [
   "LL(1)"
  ]
 },
 {
  "id": "w-anbn",
  "kind": "gram",
  "group": "Write a grammar",
  "name": "a^n b^n",
  "task": "Write a grammar for all words with some a, then the same number of b. At least one of each.",
  "hint": "The first a belongs to the last b.",
  "start": "S -> a b",
  "answer": "S -> a S b | a b",
  "need": [],
  "words": "a b"
 },
 {
  "id": "w-list",
  "kind": "gram",
  "group": "Write a grammar",
  "name": "A list with commas",
  "task": "Words like  x   x , x   x , x , x  in square brackets. An empty list [ ] is allowed too. A comma at the end is not.",
  "hint": "Say separately: a list is empty, or it has at least one element.",
  "start": "S -> [ ]",
  "answer": "S -> [ ] | [ L ]\nL -> L , x | x",
  "need": [
   "LALR"
  ],
  "words": "[ ] , x"
 },
 {
  "id": "w-brackets",
  "kind": "gram",
  "group": "Write a grammar",
  "name": "Two kinds of brackets",
  "task": "All sequences of ( ) and [ ] in which every bracket is closed in the right order. The empty word belongs to it.",
  "hint": "A word is empty, or a bracket with a word inside, followed by a word.",
  "start": "S -> ( )",
  "answer": "S -> ( S ) S | [ S ] S | ε",
  "need": [
   "LL(1)"
  ],
  "words": "( ) [ ]"
 },
 {
  "id": "w-decl",
  "kind": "gram",
  "group": "Write a grammar",
  "name": "Declarations",
  "task": "One or more declarations. Each one is int or char, then one or more names (id) with commas, then a semicolon.",
  "hint": "Three rules: the sequence, one declaration, the names.",
  "start": "P -> int id ;",
  "answer": "P -> D P1\nP1 -> D P1 | ε\nD -> T id L ;\nT -> int | char\nL -> , id L | ε",
  "need": [
   "LL(1)"
  ],
  "words": "int char id , ;",
  "maxLen": 8
 },
 {
  "id": "w-compare",
  "kind": "gram",
  "group": "Write a grammar",
  "name": "Comparisons can't be chained",
  "task": "Sums of id with +, and at most one < between two sums. id < id < id is wrong.",
  "hint": "The comparison is only possible at the top.",
  "start": "C -> id",
  "answer": "C -> E < E | E\nE -> E + id | id",
  "need": [
   "SLR"
  ],
  "words": "id + <",
  "maxLen": 9
 },
 {
  "id": "w-power",
  "kind": "gram",
  "group": "Write a grammar",
  "name": "Power groups from the right",
  "task": "id with - and ^. Power is stronger and groups from the right, minus groups from the left.",
  "hint": "Left recursion for -, right recursion for ^.",
  "start": "E -> id",
  "answer": "E -> E - P | P\nP -> id ^ P | id",
  "need": [
   "SLR",
   "no %"
  ],
  "words": "id - ^",
  "maxLen": 7,
  "shape": [
   [
    "id - id - id",
    "E"
   ],
   [
    "id ^ id ^ id",
    "P"
   ]
  ]
 },
 {
  "id": "l-count",
  "kind": "lex",
  "group": "Lex",
  "name": "Count the lines and the words",
  "task": "Print the number of lines, then the number of words, each in its own line. A word is everything without space, tab or new line.",
  "hint": "Two rules and a rule that swallows the rest.",
  "start": {
   "l": "%{\nint lines = 0, words = 0;\n%}\n%%\n\\n      { lines++; }\n.       { }\n%%\nint main() {\n    yylex();\n    printf(\"%d\\n%d\\n\", lines, words);\n    return 0;\n}\n",
   "y": ""
  },
  "answer": {
   "l": "%{\nint lines = 0, words = 0;\n%}\n%%\n[^ \\t\\n]+  { words++; }\n\\n         { lines++; }\n.          { }\n%%\nint main() {\n    yylex();\n    printf(\"%d\\n%d\\n\", lines, words);\n    return 0;\n}\n",
   "y": ""
  },
  "tests": [
   "one two\nthree\n",
   "\n\n",
   "a\tb  c\nd e\n"
  ]
 },
 {
  "id": "l-kw",
  "kind": "lex",
  "group": "Lex",
  "name": "Keyword or name?",
  "task": "Print K for if, else and while, and I for every other name, each in its own line. ifx is a name. Ignore everything else.",
  "hint": "The longest match wins. If two are equally long, the first rule wins.",
  "start": {
   "l": "%%\n[a-z]+   { printf(\"I\\n\"); }\n\"if\"     { printf(\"K\\n\"); }\n.|\\n     { }\n%%\nint main() {\n    yylex();\n    return 0;\n}\n",
   "y": ""
  },
  "answer": {
   "l": "%%\nif|else|while  { printf(\"K\\n\"); }\n[a-z]+   { printf(\"I\\n\"); }\n.|\\n     { }\n%%\nint main() {\n    yylex();\n    return 0;\n}\n",
   "y": ""
  },
  "tests": [
   "if x else ifx",
   "while whiles elsewhere",
   "a if"
  ]
 },
 {
  "id": "l-number",
  "kind": "lex",
  "group": "Lex",
  "name": "Whole numbers and decimals",
  "task": "For each number print INT or REAL, in its own line. 12.5 is one REAL. Ignore everything else.",
  "hint": "A REAL has digits, a point and digits. In a pattern the point needs a backslash or square brackets.",
  "start": {
   "l": "%%\n[0-9]+   { printf(\"INT\\n\"); }\n.|\\n     { }\n%%\nint main() {\n    yylex();\n    return 0;\n}\n",
   "y": ""
  },
  "answer": {
   "l": "%%\n[0-9]+\".\"[0-9]+  { printf(\"REAL\\n\"); }\n[0-9]+   { printf(\"INT\\n\"); }\n.|\\n     { }\n%%\nint main() {\n    yylex();\n    return 0;\n}\n",
   "y": ""
  },
  "tests": [
   "12 12.5 0.25",
   "7",
   "3.x 44.44 5"
  ]
 },
 {
  "id": "l-comment",
  "kind": "lex",
  "group": "Lex",
  "name": "Remove // comments",
  "task": "Copy the input, but leave out everything from // to the end of the line. The new line stays.",
  "hint": "What no rule matches is copied. One rule is enough.",
  "start": {
   "l": "%%\n\"//\"   { }\n%%\nint main() {\n    yylex();\n    return 0;\n}\n",
   "y": ""
  },
  "answer": {
   "l": "%%\n\"//\".*   { }\n%%\nint main() {\n    yylex();\n    return 0;\n}\n",
   "y": ""
  },
  "tests": [
   "int a; // first\nint b;\n",
   "// all\nx / y\n",
   "a // b // c\n"
  ]
 },
 {
  "id": "l-identifier",
  "kind": "lex",
  "group": "Lex",
  "name": "Valid or not?",
  "task": "Every line has one word. Print valid if it is a correct C identifier, otherwise not valid.",
  "hint": "The dollar sign at the end of a pattern means: here the line ends. Without it 9ab would be partly right.",
  "start": {
   "l": "%%\n[a-z]+$   { printf(\"valid\\n\"); }\n.+        { printf(\"not valid\\n\"); }\n\\n        { }\n%%\nint main() {\n    yylex();\n    return 0;\n}\n",
   "y": ""
  },
  "answer": {
   "l": "%%\n[A-Za-z_][A-Za-z0-9_]*$   { printf(\"valid\\n\"); }\n.+        { printf(\"not valid\\n\"); }\n\\n        { }\n%%\nint main() {\n    yylex();\n    return 0;\n}\n",
   "y": ""
  },
  "tests": [
   "total\n",
   "9ab\n_x9\n",
   "a-b\nMAX_9\nint 5\n"
  ]
 },
 {
  "id": "l-even",
  "kind": "lex",
  "group": "Lex",
  "name": "Binary words with an even number of 1",
  "task": "Each line has a word of 0 and 1. Print yes if the number of 1 is even, otherwise no.",
  "hint": "A word is made of two kinds of parts: a 0, or a pair of 1 with zeros between them.",
  "start": {
   "l": "%%\n[01]+$   { printf(\"yes\\n\"); }\n.+       { printf(\"no\\n\"); }\n\\n       { }\n%%\nint main() {\n    yylex();\n    return 0;\n}\n",
   "y": ""
  },
  "answer": {
   "l": "%%\n(0|10*1)+$   { printf(\"yes\\n\"); }\n.+       { printf(\"no\\n\"); }\n\\n       { }\n%%\nint main() {\n    yylex();\n    return 0;\n}\n",
   "y": ""
  },
  "tests": [
   "1010\n",
   "1\n0\n111\n",
   "1111\n10101\n00\n"
  ]
 },
 {
  "id": "y-sub",
  "kind": "lex",
  "group": "Lex and Yacc",
  "name": "The calculator learns minus and divide",
  "task": "The calculator knows only + and *. Add - and / with the usual ranks. / divides whole numbers.",
  "hint": "%left '+' '-' in one line gives both the same rank. The scanner already returns every other character by itself.",
  "start": {
   "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+   { yylval = atoi(yytext); return NUM; }\n[ \\t]    { }\n\\n|.     { return yytext[0]; }\n%%\n",
   "y": "%{\n#include <stdio.h>\n#include <stdlib.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token NUM\n%left '+'\n%left '*'\n%%\nline: e '\\n'   { printf(\"%d\\n\", $1); }\n    ;\ne: e '+' e     { $$ = $1 + $3; }\n | e '*' e     { $$ = $1 * $3; }\n | NUM\n ;\n%%\nint main() { return yyparse(); }\n"
  },
  "answer": {
   "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+   { yylval = atoi(yytext); return NUM; }\n[ \\t]    { }\n\\n|.     { return yytext[0]; }\n%%\n",
   "y": "%{\n#include <stdio.h>\n#include <stdlib.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token NUM\n%left '+' '-'\n%left '*' '/'\n%%\nline: e '\\n'   { printf(\"%d\\n\", $1); }\n    ;\ne: e '+' e     { $$ = $1 + $3; }\n | e '-' e     { $$ = $1 - $3; }\n | e '*' e     { $$ = $1 * $3; }\n | e '/' e     { $$ = $1 / $3; }\n | NUM\n ;\n%%\nint main() { return yyparse(); }\n"
  },
  "tests": [
   "1 + 2 * 3\n",
   "10 - 4 - 3\n",
   "20 / 2 / 5 + 1 - 2\n"
  ]
 },
 {
  "id": "y-power",
  "kind": "lex",
  "group": "Lex and Yacc",
  "name": "Power goes the wrong way",
  "task": "2 ^ 3 ^ 2 should be 512, because power groups from the right. The program prints 64. Repair it.",
  "hint": "One word in the file for Yacc is wrong.",
  "start": {
   "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+   { yylval = atoi(yytext); return NUM; }\n[ \\t]    { }\n\\n|.     { return yytext[0]; }\n%%\n",
   "y": "%{\n#include <stdio.h>\n#include <stdlib.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nint power(int a, int n) { int r = 1; while (n-- > 0) r *= a; return r; }\n%}\n%token NUM\n%left '+' '-'\n%left '^'\n%%\nline: e '\\n'   { printf(\"%d\\n\", $1); }\n    ;\ne: e '+' e     { $$ = $1 + $3; }\n | e '-' e     { $$ = $1 - $3; }\n | e '^' e     { $$ = power($1, $3); }\n | NUM\n ;\n%%\nint main() { return yyparse(); }\n"
  },
  "answer": {
   "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+   { yylval = atoi(yytext); return NUM; }\n[ \\t]    { }\n\\n|.     { return yytext[0]; }\n%%\n",
   "y": "%{\n#include <stdio.h>\n#include <stdlib.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\nint power(int a, int n) { int r = 1; while (n-- > 0) r *= a; return r; }\n%}\n%token NUM\n%left '+' '-'\n%right '^'\n%%\nline: e '\\n'   { printf(\"%d\\n\", $1); }\n    ;\ne: e '+' e     { $$ = $1 + $3; }\n | e '-' e     { $$ = $1 - $3; }\n | e '^' e     { $$ = power($1, $3); }\n | NUM\n ;\n%%\nint main() { return yyparse(); }\n"
  },
  "tests": [
   "2 ^ 3 ^ 2\n",
   "2 ^ 2 + 1\n",
   "10 - 2 - 3\n"
  ]
 },
 {
  "id": "y-postfix",
  "kind": "lex",
  "group": "Lex and Yacc",
  "name": "Infix to postfix",
  "task": "Print the expression in postfix form: 1 + 2 * 3 gives  1 2 3 * +  with a space after each part. The actions are missing.",
  "hint": "Print an operator when its rule is finished, a number when it is read.",
  "start": {
   "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+   { yylval = atoi(yytext); return NUM; }\n[ \\t]    { }\n\\n|.     { return yytext[0]; }\n%%\n",
   "y": "%{\n#include <stdio.h>\n#include <stdlib.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token NUM\n%left '+'\n%left '*'\n%%\nline: e '\\n'   { printf(\"\\n\"); }\n    ;\ne: e '+' e\n | e '*' e\n | '(' e ')'\n | NUM         { printf(\"%d \", $1); }\n ;\n%%\nint main() { return yyparse(); }\n"
  },
  "answer": {
   "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+   { yylval = atoi(yytext); return NUM; }\n[ \\t]    { }\n\\n|.     { return yytext[0]; }\n%%\n",
   "y": "%{\n#include <stdio.h>\n#include <stdlib.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token NUM\n%left '+'\n%left '*'\n%%\nline: e '\\n'   { printf(\"\\n\"); }\n    ;\ne: e '+' e     { printf(\"+ \"); }\n | e '*' e     { printf(\"* \"); }\n | '(' e ')'\n | NUM         { printf(\"%d \", $1); }\n ;\n%%\nint main() { return yyparse(); }\n"
  },
  "tests": [
   "1 + 2 * 3\n",
   "(1 + 2) * 3\n",
   "7\n"
  ]
 },
 {
  "id": "y-list",
  "kind": "lex",
  "group": "Lex and Yacc",
  "name": "The sum of a list",
  "task": "The input is a list such as [4, 5, 6]. Print the sum. An empty list has the sum 0.",
  "hint": "$$ = $1 + $3 for a longer list, and a rule without anything for the empty one.",
  "start": {
   "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+   { yylval = atoi(yytext); return NUM; }\n[ \\t\\n]  { }\n.        { return yytext[0]; }\n%%\n",
   "y": "%{\n#include <stdio.h>\n#include <stdlib.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token NUM\n%%\ns: '[' items ']'   { printf(\"%d\\n\", $2); }\n ;\nitems: NUM\n ;\n%%\nint main() { return yyparse(); }\n"
  },
  "answer": {
   "l": "%{\n#include \"y.tab.h\"\n%}\n%%\n[0-9]+   { yylval = atoi(yytext); return NUM; }\n[ \\t\\n]  { }\n.        { return yytext[0]; }\n%%\n",
   "y": "%{\n#include <stdio.h>\n#include <stdlib.h>\nint yylex();\nvoid yyerror(char *s) { printf(\"%s\\n\", s); }\n%}\n%token NUM\n%%\ns: '[' list ']'   { printf(\"%d\\n\", $2); }\n ;\nlist:              { $$ = 0; }\n | items\n ;\nitems: NUM\n | items ',' NUM   { $$ = $1 + $3; }\n ;\n%%\nint main() { return yyparse(); }\n"
  },
  "tests": [
   "[4, 5, 6]\n",
   "[]\n",
   "[10]\n"
  ]
 },
 {
  "id": "b-motion",
  "kind": "break",
  "group": "Prove the optimizer wrong",
  "name": "The division outside of the loop",
  "task": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "When is a / b never calculated in the original? Then choose b so that it hurts.",
  "code": "int main() {\n  int n = read(), a = read(), b = read();\n  int i = 0, s = 0;\n  while (i < n) {\n    s = s + a / b;\n    i++;\n  }\n  print(s);\n  return 0;\n}\n",
  "pass": "x-motion",
  "answer": "0 1 0",
  "start": "3 10 5"
 },
 {
  "id": "b-cse",
  "kind": "break",
  "group": "Prove the optimizer wrong",
  "name": "Used again without looking",
  "task": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "The condition must be true, otherwise nothing changes between the two products.",
  "code": "int main() {\n  int a = read(), b = read();\n  int x = a * b;\n  if (a > b) a = a - b;\n  int y = a * b;\n  print(x + y);\n  return 0;\n}\n",
  "pass": "x-cse",
  "answer": "5 2",
  "start": "1 2"
 },
 {
  "id": "b-const",
  "kind": "break",
  "group": "Prove the optimizer wrong",
  "name": "x is 10, isn't it?",
  "task": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "How often must the loop run until x is no longer 10 when it is used?",
  "code": "int main() {\n  int n = read();\n  int x = 10, s = 0;\n  while (n > 0) {\n    s = s + x;\n    x = x - 1;\n    n = n - 1;\n  }\n  print(s);\n  return 0;\n}\n",
  "pass": "x-consts",
  "answer": "2",
  "start": "0"
 },
 {
  "id": "b-shift",
  "kind": "break",
  "group": "Prove the optimizer wrong",
  "name": "Half of a number",
  "task": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "Division cuts towards zero. Shifting always rounds down.",
  "code": "int main() {\n  int a = read();\n  print(a / 4);\n  return 0;\n}\n",
  "pass": "x-shift",
  "answer": "-1",
  "start": "8"
 },
 {
  "id": "b-over",
  "kind": "break",
  "group": "Prove the optimizer wrong",
  "name": "Always larger?",
  "task": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "An int has 32 bits. The largest is 2147483647.",
  "code": "int main() {\n  int a = read(), b = read();\n  if (a > b && a + 1 > a)\n    print(\"up\");\n  else\n    print(\"down\");\n  return 0;\n}\n",
  "pass": "x-compare",
  "answer": "2147483647 0",
  "start": "5 3"
 },
 {
  "id": "b-float",
  "kind": "break",
  "group": "Prove the optimizer wrong",
  "name": "Another order of additions",
  "task": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "Decimal numbers such as 0.1 are rounded. Or: add a tiny number to a very large one.",
  "code": "int main() {\n  float a = readf(), b = readf(), c = readf();\n  if (a + b + c == 0)\n    print(\"zero\");\n  else\n    print(\"not zero\");\n  return 0;\n}\n",
  "pass": "x-regroup",
  "answer": "1e20 -1e20 1",
  "start": "1 2 -3"
 },
 {
  "id": "b-alias",
  "kind": "break",
  "group": "Prove the optimizer wrong",
  "name": "The same array twice",
  "task": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "Both names mean the array a. When does q[j] change exactly p[i]?",
  "code": "int f(int p[], int q[], int i, int j) {\n  int x = p[i];\n  q[j] = 50;\n  return x + p[i];\n}\n\nint main() {\n  int a[4] = {1, 2, 3, 4};\n  int i = read(), j = read();\n  if (i < 0 || i > 3 || j < 0 || j > 3) return 0;\n  print(f(a, a, i, j));\n  return 0;\n}\n",
  "pass": "x-alias",
  "answer": "2 2",
  "start": "0 1"
 },
 {
  "id": "b-dead",
  "kind": "break",
  "group": "Prove the optimizer wrong",
  "name": "The result is not needed",
  "task": "This careless optimization changes what the program does. Find numbers for the input so that both versions print something different.",
  "hint": "The call changes a global variable, but not always.",
  "code": "int count = 0;\n\nint visit(int n) {\n  if (n > 100) count++;\n  return n;\n}\n\nint main() {\n  int n = read();\n  visit(n);\n  print(count);\n  return 0;\n}\n",
  "pass": "x-dead",
  "answer": "101",
  "start": "7"
 },
 {
  "id": "a-sum",
  "kind": "tac",
  "group": "Write three-address code",
  "name": "Sum from 1 to n",
  "task": "Read n and print 1 + 2 + … + n. Use a loop. For n = 0 the sum is 0.",
  "hint": "A label at the test, one jump out of the loop and one back.",
  "start": "     n = read\n     s = 0\n     print s\n",
  "answer": "     n = read\n     s = 0\n     i = 1\nL1:  if i > n goto L2\n     s = s + i\n     i = i + 1\n     goto L1\nL2:  print s\n",
  "tests": [
   "5",
   "0",
   "1",
   "10"
  ]
 },
 {
  "id": "a-max",
  "kind": "tac",
  "group": "Write three-address code",
  "name": "The larger number",
  "task": "Read a and b and print the larger one.",
  "hint": "if a >= b goto L1 jumps over one instruction.",
  "start": "     a = read\n     b = read\n     print a\n",
  "answer": "     a = read\n     b = read\n     if a >= b goto L1\n     a = b\nL1:  print a\n",
  "tests": [
   "3 8",
   "8 3",
   "5 5",
   "-1 -4"
  ]
 },
 {
  "id": "a-expr",
  "kind": "tac",
  "group": "Write three-address code",
  "name": "a * (b + c) - (b + c) / d",
  "task": "Translate the expression. b + c should be calculated only once: at most 9 instructions run, with reading and printing.",
  "hint": "One temporary name for b + c, used twice.",
  "start": "     a = read\n     b = read\n     c = read\n     d = read\n     print a\n",
  "answer": "     a = read\n     b = read\n     c = read\n     d = read\n     t1 = b + c\n     t2 = a * t1\n     t3 = t1 / d\n     t4 = t2 - t3\n     print t4\n",
  "tests": [
   "2 3 5 4",
   "1 1 1 1",
   "-3 4 2 5"
  ],
  "max": 9
 },
 {
  "id": "a-and",
  "kind": "tac",
  "group": "Write three-address code",
  "name": "if (a < b && c < d)",
  "task": "Print 1 if both comparisons are true, otherwise 0. If the first one is false, the second must not be tested.",
  "hint": "Turn the comparisons round and jump to the place that prints 0.",
  "start": "     a = read\n     b = read\n     c = read\n     d = read\n     print 1\n",
  "answer": "     a = read\n     b = read\n     c = read\n     d = read\n     if a >= b goto L1\n     if c >= d goto L1\n     print 1\n     goto L2\nL1:  print 0\nL2:  return\n",
  "tests": [
   "1 2 3 4",
   "2 1 3 4",
   "1 2 4 3",
   "1 1 1 1"
  ]
 },
 {
  "id": "a-loop",
  "kind": "tac",
  "group": "Write three-address code",
  "name": "A cheap loop",
  "task": "Print 0, 12, 24, … up to 12 * (n - 1), one number in each line. No multiplication, and at most 3 instructions in each round.",
  "hint": "Count with the multiple itself. Calculate the end before the loop, or test at the end of the loop.",
  "start": "     n = read\n     i = 0\nL1:  if i >= n goto L2\n     t = i * 12\n     print t\n     i = i + 1\n     goto L1\nL2:  return\n",
  "answer": "     n = read\n     e = n * 12\n     t = 0\n     if t >= e goto L2\nL1:  print t\n     t = t + 12\n     if t < e goto L1\nL2:  return\n",
  "tests": [
   "4",
   "0",
   "1",
   "10"
  ],
  "max": 36
 },
 {
  "id": "a-array",
  "kind": "tac",
  "group": "Write three-address code",
  "name": "Turn an array round",
  "task": "Read five numbers and print them in reverse order, one in each line.",
  "hint": "a[i] = x stores, x = a[i] loads. The second loop counts down.",
  "start": "     i = 0\nL1:  x = read\n     a[i] = x\n     i = i + 1\n     if i < 5 goto L1\n     x = a[0]\n     print x\n",
  "answer": "     i = 0\nL1:  x = read\n     a[i] = x\n     i = i + 1\n     if i < 5 goto L1\n     i = 4\nL2:  x = a[i]\n     print x\n     i = i - 1\n     if i >= 0 goto L2\n",
  "tests": [
   "1 2 3 4 5",
   "9 8 7 6 5"
  ]
 },
 {
  "id": "a-gcd",
  "kind": "tac",
  "group": "Write three-address code",
  "name": "Greatest common divisor",
  "task": "Read a and b and print their greatest common divisor.",
  "hint": "While b is not 0: r = a % b, a = b, b = r.",
  "start": "     a = read\n     b = read\n     print a\n",
  "answer": "     a = read\n     b = read\nL1:  if b == 0 goto L2\n     r = a % b\n     a = b\n     b = r\n     goto L1\nL2:  print a\n",
  "tests": [
   "48 36",
   "7 0",
   "17 5"
  ]
 },
 {
  "id": "f-syntax",
  "kind": "c",
  "group": "Find the mistakes",
  "name": "Four errors for the parser",
  "task": "The program should print the sum of the even numbers up to 10. Repair everything that the compiler finds.",
  "hint": "Begin with the first message. Later ones are often only a consequence.",
  "start": "int main() {\n  int sum = 0\n  for (int i = 0; i <= 10; i++ {\n    if (i % 2 = 0) sum += i;\n  }\n  print(sum;\n  return 0;\n}\n",
  "answer": "int main() {\n  int sum = 0;\n  for (int i = 0; i <= 10; i++) {\n    if (i % 2 == 0) sum += i;\n  }\n  print(sum);\n  return 0;\n}\n",
  "tests": [
   ""
  ]
 },
 {
  "id": "f-types",
  "kind": "c",
  "group": "Find the mistakes",
  "name": "Types and names",
  "task": "The program should print the area of a circle and then the whole part of it. The input is the radius.",
  "hint": "Which names are declared, and with which type? What do the functions want?",
  "start": "float area(float r) {\n  return pi * r * r;\n}\n\nint main() {\n  int r = readf();\n  float a = area(r, 2);\n  print(a);\n  int whole = a % 1;\n  print(whole);\n  return 0;\n}\n",
  "answer": "float pi = 3.14159;\n\nfloat area(float r) {\n  return pi * r * r;\n}\n\nint main() {\n  float r = readf();\n  float a = area(r);\n  print(a);\n  int whole = a;\n  print(whole);\n  return 0;\n}\n",
  "tests": [
   "2",
   "1.5"
  ]
 },
 {
  "id": "f-convert",
  "kind": "c",
  "group": "Find the mistakes",
  "name": "The average is always too small",
  "task": "The compiler finds no error, but the average of 1 and 2 is 1. Repair the line. Look at the tree: where does the conversion stand?",
  "hint": "Two whole numbers are divided first. The conversion to float comes too late.",
  "start": "int main() {\n  int a = read(), b = read();\n  float average = (a + b) / 2;\n  print(average);\n  return 0;\n}\n",
  "answer": "int main() {\n  int a = read(), b = read();\n  float average = (a + b) / 2.0;\n  print(average);\n  return 0;\n}\n",
  "tests": [
   "1 2",
   "4 4",
   "0 7"
  ]
 },
 {
  "id": "f-scope",
  "kind": "c",
  "group": "Find the mistakes",
  "name": "Two variables with one name",
  "task": "The largest number should be printed. The program always prints 0. The input: how many numbers, then the numbers.",
  "hint": "Open the tab Names. How many variables with the name max are there?",
  "start": "int main() {\n  int n = read();\n  int max = 0;\n  for (int i = 0; i < n; i++) {\n    int x = read();\n    if (x > max) {\n      int max = x;\n    }\n  }\n  print(max);\n  return 0;\n}\n",
  "answer": "int main() {\n  int n = read();\n  int max = 0;\n  for (int i = 0; i < n; i++) {\n    int x = read();\n    if (x > max) {\n      max = x;\n    }\n  }\n  print(max);\n  return 0;\n}\n",
  "tests": [
   "3 4 9 2",
   "1 5",
   "4 1 2 3 4"
  ]
 },
 {
  "id": "o-fold",
  "kind": "passes",
  "group": "Choose the optimizations",
  "name": "Everything is known",
  "task": "Choose at most 3 optimizations, so that the program needs at most 2 instructions with this input. The output must stay the same.",
  "hint": "Look at what each one does. Some only help after another one.",
  "code": "int main() {\n  int width = 12, height = 5;\n  int area = width * height;\n  int double_area = area * 2;\n  print(double_area);\n  return 0;\n}\n",
  "n": 3,
  "steps": 2,
  "answer": [
   "fold",
   "consts",
   "dead"
  ],
  "input": ""
 },
 {
  "id": "o-loop",
  "kind": "passes",
  "group": "Choose the optimizations",
  "name": "A hundred rounds",
  "task": "Choose at most 3 optimizations, so that the program needs at most 420 instructions with this input. The output must stay the same.",
  "hint": "Look at what each one does. Some only help after another one.",
  "code": "int main() {\n  int n = read(), x = read();\n  int k = 4, s = 0;\n  for (int i = 0; i < n; i++) {\n    int step = k * 3;\n    if (step > 100) s = s - 1;\n    s = s + step * x;\n  }\n  print(s);\n  return 0;\n}\n",
  "n": 3,
  "steps": 420,
  "answer": [
   "consts",
   "fold",
   "motion"
  ],
  "input": "100 3"
 },
 {
  "id": "o-cse",
  "kind": "passes",
  "group": "Choose the optimizations",
  "name": "Bubble sort, the inner loop",
  "task": "Choose at most 4 optimizations, so that the program needs at most 340 instructions with this input. The output must stay the same.",
  "hint": "Look at what each one does. Some only help after another one.",
  "code": "int main() {\n  int a[8] = {8, 7, 6, 5, 4, 3, 2, 1};\n  for (int i = 0; i < 7; i++)\n    for (int j = 0; j < 7 - i; j++)\n      if (a[j] > a[j + 1]) {\n        int t = a[j];\n        a[j] = a[j + 1];\n        a[j + 1] = t;\n      }\n  print(a[0], a[7]);\n  return 0;\n}\n",
  "n": 4,
  "steps": 340,
  "answer": [
   "cse",
   "copies",
   "dead",
   "motion"
  ],
  "input": ""
 }
];
