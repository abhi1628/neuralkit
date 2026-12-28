// Made by build.mjs from content/
export const MEANS = {
 "c-average": [
  [
   "#1",
   "The mean of the five marks is 370 / 5 = 74. It lies between 60 and 75, so the first branch printed it."
  ]
 ],
 "c-60": [
  [
   "#1",
   "10 + 2.5 × 60 = 160. The number is a float: the compiler turned 60 into 60.0 before it multiplied."
  ]
 ],
 "c-swap": [
  [
   "/^(-?\\d+) (-?\\d+)$/",
   "First a, then b: they have changed places. The old value of a was kept in t for a moment."
  ]
 ],
 "c-fact": [
  [
   "#1",
   "The factorial of the number you typed: {1}. The product is formed on the way back, when each open call gets its answer."
  ]
 ],
 "c-gcd": [
  [
   "#1",
   "{1} is the largest number that divides both inputs without a rest."
  ]
 ],
 "c-prime": [
  [
   "*",
   "{#} prime numbers. No number up to its root divides any of them."
  ]
 ],
 "c-bubble": [
  [
   "*",
   "The six numbers of the array after sorting, one in each line."
  ]
 ],
 "c-backpatch": [
  [
   "/^(inside|outside)$/",
   "Only one of the two words can be printed. The condition itself was never stored as a number: it is only the place to which the program jumped."
  ]
 ],
 "c-short": [
  [
   "/^no$/",
   "If the second number is 0, the division was never tried. The first test had already decided the answer."
  ],
  [
   "/^more than twice$/",
   "The second number isn't 0, so the division was done, and its result is above 2."
  ]
 ],
 "c-switch": [
  [
   "#1",
   "The part of the switch that fits to the number of the day. break stopped the program from running into the next part."
  ]
 ],
 "c-while": [
  [
   "*",
   "Three loops, and each counts 0, 1, 2. So their code does the same, only the jumps lie in other places."
  ]
 ],
 "c-continue": [
  [
   "*",
   "Only odd numbers: continue skipped the even ones. After 7 comes nothing, because break ended the loop at 9."
  ]
 ],
 "c-ternary": [
  [
   "#1",
   "{1} is the larger of the two inputs."
  ]
 ],
 "c-convert": [
  [
   "#1",
   "x is {1.1}, because 7 / 2 divides two whole numbers and drops the rest. y is {1.2}, because 2.0 makes it a float division. k is {1.3}: 10.5 without its decimals."
  ]
 ],
 "c-overload": [
  [
   "#1",
   "twice(4) with an int. This function gives a whole number."
  ],
  [
   "#2",
   "twice(1.25) with a float. The same name, but another function was called."
  ]
 ],
 "c-scope": [
  [
   "#1",
   "The global x: the inner ones aren't declared yet."
  ],
  [
   "#2",
   "The x of the innermost block, a float."
  ],
  [
   "#3",
   "That block has ended, so x is the one of main() again."
  ]
 ],
 "c-value": [
  [
   "#1",
   "n is still 1: the function got a copy. a[0] is 100: for an array only its address is passed on, so the function changed the original."
  ]
 ],
 "c-matrix": [
  [
   "#1",
   "m[2][3] is 2 × 10 + 3 = 23, and m[1][0] is 10. In memory they are elements 11 and 4 of one long row."
  ]
 ],
 "c-hanoi": [
  [
   "#1",
   "So many moves are needed: 2ⁿ − 1 for n disks."
  ]
 ],
 "c-fold": [
  [
   "/^small$/",
   "604800 isn't above 1000000. The compiler knew this before the program ran, so the test disappears."
  ],
  [
   "/^604800$/",
   "The seconds of a week. Adding 0 × seconds changes nothing, so this is dropped too."
  ]
 ],
 "c-cse": [
  [
   "#1",
   "b × c + 1, then b × c − 1, then b × c with the new b = 5. The third one must be calculated again, because b has changed."
  ]
 ],
 "c-motion": [
  [
   "#1",
   "The result is the same with and without the optimization. What gets smaller is the work: look at Optimize."
  ]
 ],
 "c-strength": [
  [
   "#1",
   "The result is the same with and without the optimization. Only the multiplications have become additions."
  ]
 ],
 "c-matmul": [
  [
   "*",
   "The product of two 3 × 3 matrices, one row in each line. It stays the same however you optimize. Compare the cost in Machine code."
  ]
 ],
 "c-dead": [
  [
   "#1",
   "a + 1. The value a × 100 was overwritten before anybody read it, and \"never\" stands behind return."
  ]
 ],
 "c-registers": [
  [
   "#1",
   "The value of the long expression for your four numbers. It is the same with 3 and with 8 registers, but with few registers values must go to memory and back."
  ]
 ],
 "x-loop-div": [
  [
   "#1",
   "n times a / b, added up. This is the program as it is written. The careless step gives the same here, but not for every input."
  ]
 ],
 "x-changed": [
  [
   "/^(-?\\d+) (-?\\d+)$/",
   "x and y, both calculated as a + b. They are equal as long as x isn't above 10, because then b isn't changed. Try 0 and 100."
  ]
 ],
 "x-alias": [
  [
   "#1",
   "q[0] before and after p[0] was changed. Equal, because here p and q are two arrays."
  ],
  [
   "#2",
   "The same with p and q as one array. Now the second number is larger: writing p[0] has changed q[0]."
  ]
 ],
 "x-call": [
  [
   "/^large value/",
   "This line comes from inside of note(). If the call is removed because nobody uses its result, the line is lost."
  ],
  [
   "#-1",
   "The number that was typed in."
  ]
 ],
 "x-loop-const": [
  [
   "*",
   "In each round x is printed and then doubled. x = 1 is only true in the first round."
  ]
 ],
 "x-shift": [
  [
   "#1",
   "a / 2 and a / 8. For this number a shift would give the same. Try −7."
  ]
 ],
 "x-float": [
  [
   "#1",
   "The sum of your three numbers. In whichever order you add small numbers, you see no difference. Try 1e20, −1e20 and 1."
  ]
 ],
 "x-overflow": [
  [
   "/^larger$/",
   "x + 1 is larger than x, as in mathematics. For the largest int, 2147483647, it isn't true."
  ],
  [
   "/^smaller$/",
   "After the largest int comes the smallest one, so x + 1 is suddenly smaller than x."
  ]
 ],
 "lx-chars": [
  [
   "/^Lines: (\\d+)/",
   "{$1} times the end of a line was found."
  ],
  [
   "/^Characters: (\\d+)/",
   "Spaces and line ends are counted too."
  ]
 ],
 "lx-vowels": [
  [
   "/^Vowels: (\\d+)/",
   "{$1} letters were taken by the first rule. The second rule got only what was left. Spaces are in neither number."
  ]
 ],
 "lx-tokens": [
  [
   "/^Tokens (\\d+)/",
   "The sum of the five numbers above it. For the parser the whole program is only this row of {$1} tokens."
  ]
 ],
 "lx-kwid": [
  [
   "/^integer/",
   "int is the beginning of integer, but the longest match wins. So it is one name and no keyword."
  ],
  [
   "#1",
   "The word on the left, its kind on the right."
  ]
 ],
 "lx-ident": [
  [
   "/^(\\S+) is not valid/",
   "A name can't begin with a digit and can't hold a space or a sign such as −."
  ]
 ],
 "lx-abc": [
  [
   "#1",
   "Every abc is replaced, also in the middle of a word. All other letters are copied unchanged."
  ]
 ],
 "lx-patterns": [
  [
   "/: abb$/",
   "abb fits a*b+ too. Its own rule stands higher, and the length is equal, so it wins."
  ],
  [
   "/none/",
   "After the b comes an a again. No rule allows that for the whole line."
  ]
 ],
 "lx-spaces": [
  [
   "#1",
   "Each pair of brackets is one token: its kind, and its value if it needs one. All spaces are gone."
  ]
 ],
 "lx-commentline": [
  [
   "/^no comment: +\\/\\*/",
   "It begins like a comment, but the end is missing."
  ],
  [
   "/^comment/",
   "The whole line is a comment, so a compiler would skip it."
  ]
 ],
 "lx-nocomment": [
  [
   "/^(\\d+) comments? removed/",
   "The rest is the program without them. The compiler sees only this."
  ]
 ],
 "lx-string": [
  [
   "/^string of (\\d+) characters/",
   "One token, whatever stands between the quotes. A sign such as \\\" is counted as two characters here."
  ],
  [
   "/^never closed/",
   "The line ended before the second quote. That is an error."
  ]
 ],
 "lx-numbers": [
  [
   "/^(\\d+) (\\d+) (\\d+) (\\d+)$/",
   "The four counts: positive and negative whole numbers, then positive and negative decimal numbers."
  ]
 ],
 "lx-evenodd": [
  [
   "#1",
   "The number and its kind. Only the last digit was looked at."
  ]
 ],
 "lx-printf": [
  [
   "/^printf: (\\d+), scanf: (\\d+)/",
   "So often each word was exchanged. The text above it is the changed program."
  ]
 ],
 "lx-longest": [
  [
   "/^(\\S+) has (\\d+) letters/",
   "{$1} is the longest word. If two are equally long, the first one stays."
  ]
 ],
 "lx-capital": [
  [
   "*",
   "{#} words begin with a capital letter. A capital letter in the middle of a word doesn't count."
  ]
 ],
 "lx-lineno": [
  [
   "*",
   "Your text with a number in front of each line. The text itself isn't changed."
  ]
 ],
 "lx-caesar": [
  [
   "#1",
   "Every letter has moved three places: a became d. Digits, commas and spaces stay as they are."
  ]
 ],
 "lx-histogram": [
  [
   "/^(\\d+) (\\*+)$/",
   "The number is the length of a word, and each star is one word of that length. A length that never occurs is left out."
  ]
 ],
 "lx-html": [
  [
   "*",
   "Only the tags, each in its own line. The text between them was thrown away."
  ]
 ],
 "lx-email": [
  [
   "/^mail/",
   "It has the form name@place.ending."
  ],
  [
   "/^phone/",
   "Ten digits in a row. The shorter number in the text wasn't taken."
  ]
 ],
 "lx-date": [
  [
   "/(\\S+) is no date/",
   "It doesn't fit the pattern: a day above 31, or a day and month without two digits. The pattern can't know that February has no 30th."
  ]
 ],
 "lx-operators": [
  [
   "/^== /",
   "One token with two characters. It wins over =, because it is longer."
  ]
 ],
 "lx-headers": [
  [
   "*",
   "The names of the header files, without # include and without the brackets."
  ]
 ],
 "lx-relop": [
  [
   "#1",
   "Here a comma follows later, so DO is the keyword of a loop."
  ],
  [
   "#2",
   "Here a point follows. In old Fortran spaces didn't count, so this is no loop."
  ]
 ],
 "lx-longestmatch": [
  [
   "#1",
   "Each word in capitals is one token. ifx is one NAME and not IF and x, because the longest match wins."
  ]
 ],
 "lx-dead": [
  [
   "/^name while/",
   "while should be a keyword, but the rule for names stands higher and has the same length. So the rule for while never wins."
  ]
 ],
 "lx-less": [
  [
   "#1",
   "In [ ] is what the first rule took. yyless(3) kept only foo, so bar was read a second time and stands in ( )."
  ]
 ],
 "lx-binary": [
  [
   "/^(\\S+) is divisible/",
   "The machine ended in the state for remainder 0. It never knew the whole number, only the remainder so far."
  ],
  [
   "/is not$/",
   "The machine ended in another state, for remainder 1 or 2."
  ]
 ],
 "lx-roman": [
  [
   "/\\((\\S+)\\?\\)/",
   "In ( ) with a question mark: {$1} is no Roman number."
  ]
 ],
 "lx-frequency": [
  [
   "#1",
   "{1.1} appears {1.2} times. The words stand in the order in which they came first."
  ]
 ],
 "lx-calc": [
  [
   "/^= 20$/",
   "2 + 3 × 4 should be 14. The program works from left to right and calculates (2 + 3) × 4. This is why a parser is needed."
  ]
 ],
 "lx-nested": [
  [
   "#1",
   "Everything between the outer /* and */ is gone, also the comment inside of it."
  ],
  [
   "/never closed/",
   "At the end of the text the counter wasn't back at 0."
  ]
 ],
 "lx-symbols": [
  [
   "/^<int>|^<float>/",
   "<id,0> means: a name, and it stands at place 0 of the table."
  ],
  [
   "/^0 +(\\S+)/",
   "The table: place 0 holds {$1}. Wherever it appears again, the token gets the same number."
  ]
 ],
 "yc-calc": [
  [
   "/^= 14$/",
   "Multiplication first: 2 + 12."
  ],
  [
   "/^= 20$/",
   "The brackets come first: 5 × 4."
  ],
  [
   "/division by zero/",
   "The action noticed it and printed a message. The = 0 behind it is only what the action gave back."
  ]
 ],
 "yc-prec": [
  [
   "/^= 3$/",
   "(10 − 4) − 3, from left to right. This is %left."
  ],
  [
   "/^= 512$/",
   "2 ^ (3 ^ 2) = 2 ^ 9, from right to left. This is %right."
  ]
 ],
 "yc-vars": [
  [
   "/^syntax error/",
   "a + + 3 fits to no rule. The calculator went on with the next line."
  ],
  [
   "#-1",
   "The variables still have their values after the error."
  ]
 ],
 "yc-valid": [
  [
   "/^valid/",
   "The line can be formed with the rules of the grammar."
  ],
  [
   "/^not valid/",
   "At some word no rule could go on, for example because a bracket stays open."
  ]
 ],
 "yc-anb": [
  [
   "/^valid, (\\d+) times a/",
   "{$1} is at least 10, and one b follows."
  ]
 ],
 "yc-anbn": [
  [
   "/^yes, n = (\\d+)/",
   "{$1} times a and then exactly as many b."
  ],
  [
   "/^no|error/",
   "The numbers of a and b differ, or their order is wrong."
  ]
 ],
 "yc-postfix": [
  [
   "#1",
   "The operator stands behind its two parts. No brackets are needed any more."
  ]
 ],
 "yc-prefix": [
  [
   "#1",
   "The operator stands in front of its two parts. No brackets are needed any more."
  ]
 ],
 "yc-tac": [
  [
   "#1",
   "Each line does only one operation. t1, t2 … are names that the compiler has invented for the results in between."
  ]
 ],
 "yc-quads": [
  [
   "*",
   "One operation in each row: the operator, its two inputs, and where the result goes. t0 stands for the result of row 0."
  ]
 ],
 "yc-tree": [
  [
   "*",
   "Tilt your head to the left: the root is at the left edge, and its two parts stand above and below it."
  ]
 ],
 "yc-ifelse": [
  [
   "/: (\\d+)/",
   "{$1} if statements lie inside each other at the deepest place."
  ]
 ],
 "yc-loops": [
  [
   "/^line (\\d+): syntax error/",
   "The sentence breaks in line {$1}. The parser went on after it and still judged the next loop."
  ]
 ],
 "yc-decl": [
  [
   "/offset 4$/",
   "The table of names: name, type, and where it begins in memory. An int takes 4 bytes, so the next one begins at 4."
  ],
  [
   "/declared twice/",
   "The name stood in the table already."
  ],
  [
   "/^(\\d+) bytes/",
   "So much memory all variables need together."
  ]
 ],
 "yc-bool": [
  [
   "#1",
   "The value of each line. && was calculated before ||."
  ]
 ],
 "yc-errors": [
  [
   "/^line (\\d+): syntax error/",
   "After the mistake in line {$1} the parser skipped to the next semicolon. So the lines after it are checked too."
  ]
 ],
 "yc-switch": [
  [
   "*",
   "The switch as jumps. Each case is one test, and break became goto END."
  ]
 ],
 "yc-json": [
  [
   "/^valid, (\\d+) pairs/",
   "The text follows all rules of JSON. It holds {$1} pairs of name and value."
  ]
 ],
 "yc-typecheck": [
  [
   "/^type error/",
   "A truth value and a number can't be added."
  ],
  [
   "#1",
   "Not the value of the line, but its type."
  ]
 ],
 "yc-interp": [
  [
   "#1",
   "The program calculated 5! in a loop. It was run from its tree, not while it was read."
  ]
 ],
 "yc-conflict": [
  [
   "/^= 9$/",
   "10 − 4 − 3 is 3. Here 10 − (4 − 3) was calculated, because Yacc chose to shift."
  ]
 ],
 "t-sum": [
  [
   "#1",
   "The sum of the numbers that were read. The first input says how many follow."
  ]
 ],
 "t-dot": [
  [
   "#1",
   "The sum of the ten products a × b. It stays the same after every optimization, only the work gets less."
  ]
 ],
 "t-block": [
  [
   "#1",
   "e and g are equal, because both are (a + b) × c. The DAG calculates them only once."
  ]
 ],
 "t-power": [
  [
   "#1",
   "x to the power n: {1}. Only as many rounds were needed as n has binary digits."
  ]
 ],
 "t-irreducible": [
  [
   "#1",
   "The first value of n that isn't below 20. In each round n grows by 3."
  ]
 ]
};
