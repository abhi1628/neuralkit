// Made by build.mjs from content/programs. Edit those files, then run: node build.mjs
export const programs = [
 {
  "id": "first",
  "group": "First steps",
  "name": "Your first program",
  "note": "Press Step and watch the display. AL gets 5, then BL gets 3, then AL becomes 8.",
  "try": "Add a third number.",
  "viva": [
   "Which instruction ends a program in DOS?",
   "MOV AH, 4CH followed by INT 21H. It hands control back to DOS."
  ],
  "expect": "AL=8",
  "code": "; The smallest useful program: 5 + 3\n.MODEL SMALL          ; one segment for code, one for data\n.STACK 100H           ; 256 bytes for the stack\n.CODE\nSTART:\n    MOV AL, 5         ; put 5 in the register AL\n    MOV BL, 3         ; put 3 in BL\n    ADD AL, BL        ; AL = AL + BL. The answer always goes into the first one\n\n    MOV AH, 4CH       ; 4CH means \"end the program\"...\n    INT 21H           ; ...and INT 21H asks DOS to do it\nEND START             ; the program begins at START\n"
 },
 {
  "id": "add8",
  "group": "First steps",
  "name": "Add two numbers from memory",
  "note": "A and B are in memory. After running, look at SUM in the Memory tab.",
  "try": "Change A and B in the data segment and run again.",
  "viva": [
   "Why do we load DS at the start?",
   "DOS doesn't point DS at our data. Without it, names such as A would read from the wrong place."
  ],
  "in": "A=0..127 B=0..127",
  "out": "SUM",
  "expect": "SUM=57",
  "code": "; Add two bytes that are stored in memory\n.MODEL SMALL\n.STACK 100H\n.DATA                 ; everything here is data, not instructions\n    A   DB 25         ; DB = define byte (8 bits)\n    B   DB 32\n    SUM DB ?          ; ? means \"keep a place, no value yet\"\n.CODE\nSTART:\n    MOV AX, @DATA     ; @DATA is the address of the data segment\n    MOV DS, AX        ; a number can't go straight into DS, so use AX\n\n    MOV AL, A         ; copy the first number from memory\n    ADD AL, B         ; add the second\n    MOV SUM, AL       ; store the answer\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "carry",
  "group": "First steps",
  "name": "When the sum is too big: the carry flag",
  "note": "200 + 100 is 300, which doesn't fit in 8 bits. Watch CF turn on, then click it.",
  "try": "Use 100 + 100. Is there a carry now?",
  "viva": [
   "What does ADC do?",
   "It adds the two operands and also the carry flag."
  ],
  "in": "A=0..255 B=0..255",
  "out": "SUM",
  "expect": "SUM=300",
  "code": "; Add two bytes and keep the carry\n.MODEL SMALL\n.STACK 100H\n.DATA\n    A   DB 200\n    B   DB 100\n    SUM DW ?          ; DW = define word (16 bits), because 300 needs more than 8\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AH, 0         ; AH will catch the carry, so clear it first\n    MOV AL, A\n    ADD AL, B         ; AL keeps only the low 8 bits, the rest goes to CF\n    ADC AH, 0         ; AH = 0 + 0 + carry\n    MOV SUM, AX       ; AH and AL together are AX\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "sub8",
  "group": "First steps",
  "name": "Subtract, and what a negative answer looks like",
  "note": "5 - 9 gives FCH. As a signed number, that is -4.",
  "try": "Swap the two numbers and compare the flags.",
  "viva": [
   "How do you know that a subtraction went below zero?",
   "For unsigned numbers the carry flag is 1, meaning a borrow. For signed numbers look at the sign flag together with overflow."
  ],
  "in": "A=0..255 B=0..255",
  "out": "DIFF",
  "expect": "DIFF=252",
  "code": "; Subtract two bytes\n.MODEL SMALL\n.STACK 100H\n.DATA\n    A    DB 5\n    B    DB 9\n    DIFF DB ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AL, A\n    SUB AL, B         ; 5 - 9 = -4, stored as 0FCH in 2's complement\n    MOV DIFF, AL      ; CF = 1 says \"borrowed\", SF = 1 says \"negative\"\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "exchange",
  "group": "First steps",
  "name": "Exchange two values",
  "note": "X and Y swap places.",
  "try": "Do it again without XCHG, using a third register.",
  "viva": [
   "Can XCHG swap two memory locations directly?",
   "No. One of the two must be a register."
  ],
  "in": "X=0..255 Y=0..255",
  "out": "X Y",
  "expect": "X=20 Y=10",
  "code": "; Swap two bytes in memory\n.MODEL SMALL\n.STACK 100H\n.DATA\n    X DB 10\n    Y DB 20\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AL, X         ; AL holds the old X\n    XCHG AL, Y        ; AL and Y change places in one instruction\n    MOV X, AL         ; AL now holds the old Y\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "modes",
  "group": "First steps",
  "name": "Seven ways to find a number",
  "note": "Every line gets its number in a different way. Open the Inside tab to see which ones use memory.",
  "try": "Change SI to 2 and work out what the last line will load.",
  "viva": [
   "What is an effective address?",
   "The offset that the processor works out from the registers and number inside the square brackets."
  ],
  "expect": "AL=40",
  "code": "; A tour of the 8086 addressing modes\n.MODEL SMALL\n.STACK 100H\n.DATA\n    LIST DB 10, 20, 30, 40, 50\n.CODE\nSTART:\n    MOV AX, @DATA          ; immediate: the number is inside the instruction\n    MOV DS, AX             ; register: from one register to another\n\n    MOV AL, LIST           ; direct: the address is inside the instruction\n    MOV BX, OFFSET LIST    ; OFFSET gives the address, not the value\n    MOV AL, [BX]           ; register indirect: BX holds the address\n    MOV AL, [BX+1]         ; based: BX plus a fixed distance\n    MOV SI, 2\n    MOV AL, LIST[SI]       ; indexed: a name plus SI, good for arrays\n    MOV AL, [BX+SI]        ; based indexed: two registers added\n    MOV AL, [BX+SI+1]      ; based indexed with a distance: LIST[3] = 40\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "print-char",
  "group": "First steps",
  "name": "Print one letter",
  "note": "Open the Screen tab. The letter A appears.",
  "try": "Print your own initials.",
  "viva": [
   "What must be in DL before INT 21H with AH = 2?",
   "The ASCII code of the letter to print."
  ],
  "screen": "AB",
  "code": "; Print two letters on the screen\n.MODEL SMALL\n.STACK 100H\n.CODE\nSTART:\n    MOV AH, 2         ; service 2: print the letter in DL\n    MOV DL, 'A'       ; 'A' is the number 41H (65)\n    INT 21H\n\n    INC DL            ; the next ASCII code is 'B'\n    INT 21H           ; AH is still 2, so there's no need to set it again\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "print-text",
  "group": "First steps",
  "name": "Print a line of text",
  "note": "The $ sign tells DOS where the text ends. It is not printed.",
  "try": "Remove the $ and run it. Read the error.",
  "viva": [
   "Why must the text end with $?",
   "Service 9 prints letters one by one and stops only when it meets $."
  ],
  "screen": "Hello, 8086!",
  "code": "; Print a message\n.MODEL SMALL\n.STACK 100H\n.DATA\n    MSG DB 'Hello, 8086!$'   ; one byte for each letter, and $ to mark the end\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    LEA DX, MSG       ; DX = address of the text (LEA = load effective address)\n    MOV AH, 9         ; service 9: print text up to $\n    INT 21H\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "loop",
  "group": "First steps",
  "name": "Count down with LOOP",
  "note": "Prints 5 4 3 2 1. Watch CX go down by itself.",
  "try": "Make it count up from 1 to 5.",
  "viva": [
   "What exactly does LOOP do?",
   "It takes 1 away from CX, and jumps if CX is not 0."
  ],
  "screen": "54321",
  "code": "; Print 5 4 3 2 1\n.MODEL SMALL\n.STACK 100H\n.CODE\nSTART:\n    MOV CX, 5         ; LOOP always uses CX as its counter\nAGAIN:\n    MOV DL, CL        ; the number to print, 5 to 1\n    ADD DL, 30H       ; turn the number into its ASCII digit: 5 becomes '5'\n    MOV AH, 2\n    INT 21H\n    LOOP AGAIN        ; CX = CX - 1, and jump back if it is not 0\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "compare",
  "group": "First steps",
  "name": "Which one is bigger?",
  "note": "CMP subtracts but throws the answer away. Only the flags stay.",
  "try": "Print a message when the two are equal.",
  "viva": [
   "What is the difference between JA and JG?",
   "JA is for unsigned numbers and JG is for signed ones. They look at different flags."
  ],
  "in": "A=0..255 B=0..255",
  "out": "BIG",
  "expect": "BIG=73",
  "code": "; Store the bigger of two bytes\n.MODEL SMALL\n.STACK 100H\n.DATA\n    A   DB 45\n    B   DB 73\n    BIG DB ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AL, A\n    CMP AL, B         ; works out A - B, keeps only the flags\n    JAE KEEP          ; jump if above or equal: A is already the bigger one\n    MOV AL, B         ; otherwise take B\nKEEP:\n    MOV BIG, AL\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "add32",
  "group": "Arithmetic",
  "name": "Add two 32-bit numbers",
  "note": "The 8086 adds 16 bits at a time, so this takes two steps joined by the carry.",
  "try": "Extend it to 48 bits.",
  "viva": [
   "Why must the low words be added first?",
   "Their carry is needed when the high words are added."
  ],
  "in": "X=0..4294967295 Y=0..2000000000",
  "out": "Z",
  "expect": "Z=305425357",
  "code": "; 32-bit addition using 16-bit registers\n.MODEL SMALL\n.STACK 100H\n.DATA\n    X DD 12345678H       ; DD = define double word (32 bits)\n    Y DD 00001555H\n    Z DD ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AX, WORD PTR X       ; the low word is stored first\n    ADD AX, WORD PTR Y\n    MOV WORD PTR Z, AX\n\n    MOV AX, WORD PTR X+2     ; the high word is 2 bytes further on\n    ADC AX, WORD PTR Y+2     ; add, plus the carry from the low words\n    MOV WORD PTR Z+2, AX     ; MOV doesn't touch the flags, so CF was still safe\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "mul8",
  "group": "Arithmetic",
  "name": "Multiply two bytes",
  "note": "25 x 12 = 300. The answer needs 16 bits, so MUL puts it in AX.",
  "try": "Multiply two words. Where does the answer go?",
  "viva": [
   "Where is the result of MUL BL?",
   "In AX. One operand is always AL, and the answer has 16 bits."
  ],
  "in": "A=0..255 B=0..255",
  "out": "PROD",
  "expect": "PROD=300",
  "code": "; 8-bit x 8-bit = 16-bit\n.MODEL SMALL\n.STACK 100H\n.DATA\n    A    DB 25\n    B    DB 12\n    PROD DW ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AL, A         ; MUL always takes one number from AL\n    MUL B             ; AX = AL x B\n    MOV PROD, AX\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "mul-add",
  "group": "Arithmetic",
  "name": "Multiply by adding again and again",
  "note": "Works out 7 x 6 without MUL. This is how the very first small computers did it.",
  "try": "Swap A and B so that the loop runs fewer times.",
  "viva": [
   "What goes wrong here if B is 0?",
   "LOOP would run 65,536 times, because CX becomes FFFFH before it is checked. JCXZ prevents that."
  ],
  "in": "A=0..255 B=0..40",
  "out": "PROD",
  "expect": "PROD=42",
  "code": "; Multiplication by repeated addition\n.MODEL SMALL\n.STACK 100H\n.DATA\n    A    DB 7\n    B    DB 6\n    PROD DW ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AX, 0         ; the running total\n    MOV BL, A\n    MOV BH, 0         ; BX = A as a 16-bit number\n    MOV CL, B\n    MOV CH, 0         ; CX = how many times to add\n    JCXZ DONE         ; if B is 0, the answer is already 0\nNEXT:\n    ADD AX, BX\n    LOOP NEXT\nDONE:\n    MOV PROD, AX\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "div8",
  "group": "Arithmetic",
  "name": "Divide, with a remainder",
  "note": "100 divided by 7 is 14, remainder 2.",
  "try": "Remove the line that clears AH and see what happens.",
  "viva": [
   "Where are the quotient and remainder after DIV BL?",
   "The quotient is in AL and the remainder is in AH."
  ],
  "in": "N=0..255 D=1..255",
  "out": "Q R",
  "expect": "Q=14 R=2",
  "code": "; 8-bit division\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N DB 100\n    D DB 7\n    Q DB ?\n    R DB ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AL, N\n    MOV AH, 0         ; DIV divides the whole of AX, so the top half must be 0\n    DIV D             ; AL = AX / D, AH = the remainder\n    MOV Q, AL\n    MOV R, AH\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "signed",
  "group": "Arithmetic",
  "name": "Signed multiply and divide",
  "note": "-6 x 7 = -42, then -42 divided by 5 is -8 remainder -2.",
  "try": "Use MUL and DIV here and compare the answers.",
  "viva": [
   "Why is CWD needed before IDIV with a word?",
   "IDIV divides DX:AX. CWD copies the sign of AX into DX, so a negative number stays negative."
  ],
  "in": "A=-100..100 B=-100..100 C=1..100",
  "out": "P Q R",
  "expect": "P=65494 Q=65528 R=65534",
  "code": "; IMUL and IDIV understand negative numbers\n.MODEL SMALL\n.STACK 100H\n.DATA\n    A DW -6\n    B DW 7\n    C DW 5\n    P DW ?            ; product\n    Q DW ?            ; quotient\n    R DW ?            ; remainder\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AX, A\n    IMUL B            ; signed: DX:AX = AX x B\n    MOV P, AX\n\n    CWD               ; spread the sign of AX over DX\n    IDIV C            ; AX = quotient, DX = remainder\n    MOV Q, AX\n    MOV R, DX\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "sum-n",
  "group": "Arithmetic",
  "name": "Sum of 1 to N",
  "note": "1 + 2 + ... + 10 = 55.",
  "try": "Add only the even numbers.",
  "viva": [
   "Why add CX and not a separate counter?",
   "CX already goes N, N-1, ... 1, which are exactly the numbers we need."
  ],
  "in": "N=1..200",
  "out": "SUM",
  "expect": "SUM=55",
  "code": "; Add all numbers from 1 to N\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N   DW 10\n    SUM DW ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV CX, N\n    XOR AX, AX        ; a short way to write AX = 0\nNEXT:\n    ADD AX, CX        ; add 10, then 9, then 8 ...\n    LOOP NEXT\n    MOV SUM, AX\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "factorial",
  "group": "Arithmetic",
  "name": "Factorial",
  "note": "5! = 120. Try 8, which is the biggest that fits in 16 bits.",
  "try": "Set N to 9. The answer is wrong. Check DX to see why.",
  "viva": [
   "What is the largest factorial that fits in 16 bits?",
   "8! = 40320. 9! = 362880 is more than 65535."
  ],
  "in": "N=1..8",
  "out": "FACT",
  "expect": "FACT=120",
  "code": "; N! = N x (N-1) x ... x 1\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N    DW 5\n    FACT DW ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AX, 1         ; start with 1, not 0: anything x 0 is 0\n    MOV CX, N\nNEXT:\n    MUL CX            ; DX:AX = AX x CX. We keep only AX\n    LOOP NEXT\n    MOV FACT, AX\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "average",
  "group": "Arithmetic",
  "name": "Average of an array",
  "note": "(10 + 20 + 30 + 40 + 55) / 5 = 31.",
  "try": "Store the remainder too.",
  "viva": [
   "Why is the total kept in 16 bits when the numbers have 8?",
   "Several bytes added together can easily pass 255."
  ],
  "in": "LIST=0..255",
  "out": "AVG",
  "expect": "AVG=31",
  "code": "; Average of 5 bytes\n.MODEL SMALL\n.STACK 100H\n.DATA\n    LIST DB 10, 20, 30, 40, 55\n    N    EQU 5        ; EQU gives a name to a number. It takes no memory\n    AVG  DB ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    LEA SI, LIST\n    MOV CX, N\n    XOR AX, AX        ; the total\nNEXT:\n    ADD AL, [SI]      ; add one number to the low half\n    ADC AH, 0         ; and any carry to the high half\n    INC SI            ; move to the next byte\n    LOOP NEXT\n\n    MOV BL, N\n    DIV BL            ; AL = total / 5\n    MOV AVG, AL\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "bcd-add",
  "group": "Arithmetic",
  "name": "Decimal addition with DAA",
  "note": "47H + 38H in hex is 7FH. DAA corrects it to 85H, which reads as 47 + 38 = 85.",
  "try": "Add 58H and 67H and look at the carry.",
  "viva": [
   "What does DAA do?",
   "After adding two packed BCD numbers, it adds 6 where a digit went past 9, so the answer is decimal again."
  ],
  "expect": "SUM=133",
  "out": "SUM",
  "code": "; Add two packed BCD numbers (two decimal digits in one byte)\n.MODEL SMALL\n.STACK 100H\n.DATA\n    A   DB 47H        ; means the decimal number 47\n    B   DB 38H        ; means 38\n    SUM DB ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AL, A\n    ADD AL, B         ; 7FH: not a decimal number, as F is not a digit\n    DAA               ; decimal adjust after addition: 85H\n    MOV SUM, AL\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "gcd",
  "group": "Arithmetic",
  "name": "Greatest common divisor",
  "note": "The GCD of 48 and 36 is 12, found by Euclid's method.",
  "try": "Use the GCD to work out the LCM.",
  "viva": [
   "How does Euclid's method work?",
   "Replace the bigger number by the remainder of dividing the two, again and again. When the remainder is 0, the other number is the answer."
  ],
  "in": "A=1..5000 B=1..5000",
  "out": "GCD",
  "expect": "GCD=12",
  "code": "; GCD by repeated division\n.MODEL SMALL\n.STACK 100H\n.DATA\n    A   DW 48\n    B   DW 36\n    GCD DW ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AX, A\n    MOV BX, B\nNEXT:\n    CMP BX, 0\n    JE  DONE          ; nothing left to divide by: AX is the answer\n    XOR DX, DX        ; DIV BX divides DX:AX, so clear DX\n    DIV BX            ; DX = AX mod BX\n    MOV AX, BX        ; the old divisor becomes the number\n    MOV BX, DX        ; the remainder becomes the divisor\n    JMP NEXT\nDONE:\n    MOV GCD, AX\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "masks",
  "group": "Bits and logic",
  "name": "Set, clear and flip single bits",
  "note": "AND clears bits, OR sets them, XOR flips them.",
  "try": "Clear the top 4 bits and leave the rest.",
  "viva": [
   "How do you clear only bit 3 of AL?",
   "AND AL, 11110111B. A 0 in the mask clears that bit, and 1s leave the others alone."
  ],
  "in": "N=0..255",
  "out": "CLEARED SET FLIPPED",
  "expect": "CLEARED=160 SET=175 FLIPPED=90",
  "code": "; Change chosen bits and leave the others alone\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N       DB 10100101B\n    CLEARED DB ?\n    SET     DB ?\n    FLIPPED DB ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AL, N\n    AND AL, 11110000B     ; 0 in the mask clears: the low 4 bits become 0\n    MOV CLEARED, AL\n\n    MOV AL, N\n    OR  AL, 00001111B     ; 1 in the mask sets: the low 4 bits become 1\n    MOV SET, AL\n\n    MOV AL, N\n    XOR AL, 11111111B     ; 1 in the mask flips: here, every bit\n    MOV FLIPPED, AL\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "odd-even",
  "group": "Bits and logic",
  "name": "Odd or even?",
  "note": "Only the last bit matters: 1 is odd and 0 is even.",
  "try": "Check whether a number can be divided by 4.",
  "viva": [
   "What is the difference between TEST and AND?",
   "Both set the flags the same way, but TEST throws the answer away and leaves the register unchanged."
  ],
  "in": "N=0..255",
  "screen": "Odd",
  "code": "; Print Odd or Even\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N    DB 37\n    ODD  DB 'Odd$'\n    EVN  DB 'Even$'       ; EVEN itself is a reserved word\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    LEA DX, ODD           ; get ready for \"odd\"\n    TEST N, 1             ; look at the last bit only\n    JNZ SHOW              ; it is 1, so the number is odd\n    LEA DX, EVN\nSHOW:\n    MOV AH, 9\n    INT 21H\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "count-ones",
  "group": "Bits and logic",
  "name": "Count the 1s in a byte",
  "note": "10110110 has five 1s. Each shift pushes one bit into the carry flag.",
  "try": "Count the 0s without adding a new counter.",
  "viva": [
   "Why is ADC BL, 0 used?",
   "It adds the carry flag to BL. So BL goes up only when the bit pushed out was 1."
  ],
  "in": "N=0..255",
  "out": "ONES",
  "expect": "ONES=5",
  "code": "; Count how many bits are 1\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N    DB 10110110B\n    ONES DB ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AL, N\n    MOV BL, 0             ; the count\n    MOV CX, 8             ; 8 bits to look at\nNEXT:\n    SHR AL, 1             ; the last bit falls into the carry flag\n    ADC BL, 0             ; add that bit to the count\n    LOOP NEXT\n    MOV ONES, BL\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "times10",
  "group": "Bits and logic",
  "name": "Multiply by 10 with shifts",
  "note": "10n = 8n + 2n. Shifting is much quicker than MUL on an 8086.",
  "try": "Multiply by 9 with a single shift and one addition.",
  "viva": [
   "Why is shifting left the same as multiplying by 2?",
   "Every bit moves to a place worth twice as much, just as adding a 0 multiplies by 10 in decimal."
  ],
  "in": "N=0..6000",
  "out": "ANS",
  "expect": "ANS=230",
  "code": "; N x 10 without MUL\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N   DW 23\n    ANS DW ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AX, N\n    SHL AX, 1             ; 2n\n    MOV BX, AX            ; keep it for later\n    SHL AX, 1             ; 4n\n    SHL AX, 1             ; 8n\n    ADD AX, BX            ; 8n + 2n = 10n\n    MOV ANS, AX\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "complement",
  "group": "Bits and logic",
  "name": "1's and 2's complement",
  "note": "The 2's complement is every bit flipped, plus 1. NEG does both at once.",
  "try": "Find the 2's complement of 0. What do you notice?",
  "viva": [
   "Why do computers use 2's complement?",
   "Subtraction becomes addition, so one adder does both, and there is only one way to write zero."
  ],
  "in": "N=0..255",
  "out": "ONESC TWOSC CHECK",
  "expect": "ONESC=244 TWOSC=245 CHECK=245",
  "code": "; Two ways to make a number negative\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N     DB 11\n    ONESC DB ?\n    TWOSC DB ?\n    CHECK DB ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AL, N\n    NOT AL                ; 1's complement: flip every bit\n    MOV ONESC, AL\n    INC AL                ; plus 1 gives the 2's complement\n    MOV TWOSC, AL\n\n    MOV AL, N\n    NEG AL                ; the same answer in one instruction\n    MOV CHECK, AL\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "reverse-bits",
  "group": "Bits and logic",
  "name": "Reverse the bits of a byte",
  "note": "11010010 becomes 01001011. The bit pushed out of one register goes into the other.",
  "try": "Do it for a 16-bit word.",
  "viva": [
   "What is the difference between SHL and RCL?",
   "SHL brings in a 0. RCL brings in the old carry flag."
  ],
  "in": "N=0..255",
  "out": "REV",
  "expect": "REV=75",
  "code": "; Mirror a byte\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N   DB 11010010B\n    REV DB ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AL, N\n    MOV CX, 8\nNEXT:\n    SHR AL, 1             ; the right bit of AL goes to the carry flag\n    RCL BL, 1             ; the carry flag comes in at the right of BL\n    LOOP NEXT             ; after 8 turns the order is reversed\n    MOV REV, BL\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "swap-nibbles",
  "group": "Bits and logic",
  "name": "Swap the two halves of a byte",
  "note": "3AH becomes A3H.",
  "try": "Do it with AND, SHL, SHR and OR.",
  "viva": [
   "Why does the shift count go in CL?",
   "The 8086 can shift only by 1, or by the number in CL. Shifting by other fixed numbers came with later processors."
  ],
  "in": "N=0..255",
  "out": "ANS",
  "expect": "ANS=163",
  "code": "; Exchange the high and low 4 bits\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N   DB 3AH\n    ANS DB ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AL, N\n    MOV CL, 4\n    ROL AL, CL            ; rotate by 4: what falls off the left comes back on the right\n    MOV ANS, AL\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "gray",
  "group": "Bits and logic",
  "name": "Binary to Gray code",
  "note": "Each Gray bit is a binary bit XOR the one on its left.",
  "try": "Print the Gray codes of 0 to 7.",
  "viva": [
   "What is special about Gray code?",
   "Neighbouring numbers differ in exactly one bit."
  ],
  "in": "N=0..255",
  "out": "GRAY",
  "expect": "GRAY=15",
  "code": "; Gray = N XOR (N / 2)\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N    DB 00001010B\n    GRAY DB ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AL, N\n    MOV BL, AL\n    SHR BL, 1             ; now each bit sits under its right neighbour\n    XOR AL, BL\n    MOV GRAY, AL\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "largest",
  "group": "Arrays and strings",
  "name": "Largest number in an array",
  "note": "Keep the best so far in AL, and replace it when a bigger one appears.",
  "try": "Find the smallest by changing one instruction.",
  "viva": [
   "Why does the loop run one time less than the size?",
   "The first number is loaded before the loop, so only the others need checking."
  ],
  "in": "LIST=0..255",
  "out": "BIG",
  "expect": "BIG=91",
  "code": "; Find the largest of 6 bytes\n.MODEL SMALL\n.STACK 100H\n.DATA\n    LIST DB 23, 67, 12, 91, 45, 8\n    BIG  DB ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    LEA SI, LIST\n    MOV AL, [SI]          ; the first one is the biggest so far\n    MOV CX, 5             ; five more to check\nNEXT:\n    INC SI\n    CMP AL, [SI]\n    JAE SKIP              ; AL is still the biggest\n    MOV AL, [SI]          ; found a bigger one\nSKIP:\n    LOOP NEXT\n    MOV BIG, AL\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "count-neg",
  "group": "Arrays and strings",
  "name": "Count the negative numbers",
  "note": "In a signed byte, the leftmost bit is 1 for negative numbers.",
  "try": "Count the zeros as well.",
  "viva": [
   "Which flag shows that a number is negative?",
   "The sign flag. It is a copy of the leftmost bit of the result."
  ],
  "in": "LIST=-128..127",
  "out": "NEGS",
  "expect": "NEGS=3",
  "code": "; How many numbers are below zero?\n.MODEL SMALL\n.STACK 100H\n.DATA\n    LIST DB 5, -3, 12, -8, 0, -1\n    NEGS DB 0\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV SI, 0             ; SI is the position in the list\n    MOV CX, 6\nNEXT:\n    CMP LIST[SI], 0\n    JGE SKIP              ; signed jump: 0 or more is not negative\n    INC NEGS\nSKIP:\n    INC SI\n    LOOP NEXT\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "copy-block",
  "group": "Arrays and strings",
  "name": "Copy a block of memory",
  "note": "REP MOVSB copies all the bytes in one instruction.",
  "try": "Write the same thing with MOV and LOOP, and compare the number of steps.",
  "viva": [
   "Which registers does MOVSB use?",
   "It copies from DS:SI to ES:DI. With REP, CX says how many times."
  ],
  "in": "SRC=0..255",
  "out": "DST",
  "expect": "DST=1,2,3,4,5",
  "code": "; Copy 5 bytes with a string instruction\n.MODEL SMALL\n.STACK 100H\n.DATA\n    SRC DB 1, 2, 3, 4, 5\n    DST DB 5 DUP(0)       ; 5 bytes, all 0\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n    MOV ES, AX            ; string instructions write to ES, so set it too\n\n    LEA SI, SRC           ; from here\n    LEA DI, DST           ; to here\n    MOV CX, 5             ; this many\n    CLD                   ; go forward (DF = 0)\n    REP MOVSB             ; repeat until CX is 0\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "reverse-array",
  "group": "Arrays and strings",
  "name": "Reverse an array",
  "note": "Two fingers move towards each other, swapping as they go.",
  "try": "Reverse a list with an even number of items.",
  "viva": [
   "When does the loop stop?",
   "When SI meets or passes DI, which means that the middle has been reached."
  ],
  "in": "LIST=0..255",
  "out": "LIST",
  "expect": "LIST=50,40,30,20,10",
  "code": "; Reverse a list where it is, without a second list\n.MODEL SMALL\n.STACK 100H\n.DATA\n    LIST DB 10, 20, 30, 40, 50\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    LEA SI, LIST          ; one finger on the first item\n    LEA DI, LIST+4        ; the other on the last\nNEXT:\n    CMP SI, DI\n    JAE DONE              ; they met\n    MOV AL, [SI]\n    XCHG AL, [DI]         ; the last item gets the first...\n    MOV [SI], AL          ; ...and the first gets the last\n    INC SI\n    DEC DI\n    JMP NEXT\nDONE:\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "linear-search",
  "group": "Arrays and strings",
  "name": "Search one by one",
  "note": "Looks for 30 and stores its position, counting from 1. 0 means it isn't there.",
  "try": "Search for a number that is not in the list.",
  "viva": [
   "How many comparisons does a linear search need at most?",
   "As many as there are items. If the item is missing, every one is checked."
  ],
  "in": "LIST=0..9 KEY=0..9",
  "out": "POS",
  "expect": "POS=3",
  "code": "; Linear search\n.MODEL SMALL\n.STACK 100H\n.DATA\n    LIST DB 12, 45, 30, 7, 30\n    KEY  DB 30\n    POS  DB 0             ; stays 0 if nothing is found\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AL, KEY\n    MOV SI, 0\n    MOV CX, 5\nNEXT:\n    CMP AL, LIST[SI]\n    JE  FOUND\n    INC SI\n    LOOP NEXT\n    JMP DONE              ; reached the end without finding it\nFOUND:\n    MOV AX, SI\n    INC AL                ; people count from 1, not from 0\n    MOV POS, AL\nDONE:\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "binary-search",
  "group": "Arrays and strings",
  "name": "Binary search",
  "note": "The list must be sorted. Each step throws away half of it.",
  "try": "Count the steps, and compare with a linear search.",
  "viva": [
   "How many steps does binary search need for 1000 items?",
   "At most 10, because 2 to the power 10 is 1024."
  ],
  "in": "KEY=0..60",
  "out": "POS",
  "expect": "POS=6",
  "code": "; Binary search in a sorted list of 8\n.MODEL SMALL\n.STACK 100H\n.DATA\n    LIST DB 3, 9, 14, 22, 31, 40, 52, 60\n    KEY  DB 40\n    POS  DB 0             ; 0 = not found, otherwise 1 to 8\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AL, KEY\n    MOV CX, 0             ; CX = first place to look\n    MOV DX, 7             ; DX = last place to look\nNEXT:\n    CMP CX, DX\n    JG  DONE              ; the range is empty: not found\n    MOV BX, CX\n    ADD BX, DX\n    SHR BX, 1             ; BX = the middle\n    CMP AL, LIST[BX]\n    JE  FOUND\n    JB  LEFT\n    MOV CX, BX\n    INC CX                ; look in the right half\n    JMP NEXT\nLEFT:\n    MOV DX, BX\n    DEC DX                ; look in the left half\n    JMP NEXT\nFOUND:\n    INC BL\n    MOV POS, BL\nDONE:\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "bubble-sort",
  "group": "Arrays and strings",
  "name": "Bubble sort",
  "note": "Neighbours in the wrong order swap places. Watch LIST in the Memory tab.",
  "try": "Sort from largest to smallest by changing one letter.",
  "viva": [
   "Why is it called bubble sort?",
   "After each pass, the largest number left has moved to the end, like a bubble rising."
  ],
  "in": "LIST=0..255",
  "out": "LIST",
  "expect": "LIST=12,17,25,34,64,90",
  "code": "; Sort 6 bytes, smallest first\n.MODEL SMALL\n.STACK 100H\n.DATA\n    LIST DB 64, 34, 25, 12, 90, 17\n    N    EQU 6\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV BX, N-1           ; the number of passes\nPASS:\n    LEA SI, LIST\n    MOV CX, BX            ; each pass is one comparison shorter\nSTEP:\n    MOV AL, [SI]\n    CMP AL, [SI+1]\n    JBE OK                ; already in the right order\n    XCHG AL, [SI+1]       ; swap the two neighbours\n    MOV [SI], AL\nOK:\n    INC SI\n    LOOP STEP\n    DEC BX\n    JNZ PASS              ; another pass is needed\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "strlen",
  "group": "Arrays and strings",
  "name": "Length of a string",
  "note": "\"Computer\" has 8 letters. SCASB looks for the $ by itself.",
  "try": "Do it with CMP and INC, without SCASB.",
  "viva": [
   "What does REPNE SCASB do?",
   "It moves through memory until it finds a byte equal to AL, or until CX is 0."
  ],
  "expect": "LEN=8",
  "out": "LEN",
  "code": "; Count the letters before the $\n.MODEL SMALL\n.STACK 100H\n.DATA\n    TEXT DB 'Computer$'\n    LEN  DB ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n    MOV ES, AX            ; SCASB reads from ES:DI\n\n    LEA DI, TEXT\n    MOV AL, '$'           ; what we are looking for\n    MOV CX, 100           ; never look further than 100 letters\n    CLD\n    REPNE SCASB           ; stop just after the $\n\n    SUB DI, OFFSET TEXT   ; how far did we go?\n    DEC DI                ; the $ itself doesn't count\n    MOV AX, DI\n    MOV LEN, AL\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "palindrome",
  "group": "Arrays and strings",
  "name": "Is it a palindrome?",
  "note": "\"MADAM\" reads the same both ways.",
  "try": "Change the word to one with an even number of letters.",
  "viva": [
   "How many comparisons are needed for a 5-letter word?",
   "Two. The middle letter doesn't need checking."
  ],
  "screen": "Yes",
  "in": "WORD1=65..67",
  "code": "; Compare letters from both ends\n.MODEL SMALL\n.STACK 100H\n.DATA\n    WORD1 DB 'MADAM'\n    LAST  EQU 4           ; position of the last letter\n    YES   DB 'Yes$'\n    NO    DB 'No$'\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV SI, 0\n    MOV DI, LAST\n    LEA DX, YES           ; hope for the best\nNEXT:\n    CMP SI, DI\n    JAE SHOW              ; met in the middle: all pairs matched\n    MOV AL, WORD1[SI]\n    CMP AL, WORD1[DI]\n    JNE BAD\n    INC SI\n    DEC DI\n    JMP NEXT\nBAD:\n    LEA DX, NO\nSHOW:\n    MOV AH, 9\n    INT 21H\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "uppercase",
  "group": "Arrays and strings",
  "name": "Small letters to capitals",
  "note": "Prints HELLO 8086. Only letters between a and z are changed.",
  "try": "Turn capitals into small letters.",
  "viva": [
   "Why does subtracting 20H change a small letter to a capital?",
   "In ASCII, 'a' is 61H and 'A' is 41H. Every letter pair is exactly 20H apart."
  ],
  "screen": "HELLO 8086",
  "code": "; Change a string to capitals\n.MODEL SMALL\n.STACK 100H\n.DATA\n    TEXT DB 'Hello 8086$'\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    LEA SI, TEXT\nNEXT:\n    MOV AL, [SI]\n    CMP AL, '$'\n    JE  SHOW              ; the end of the text\n    CMP AL, 'a'\n    JB  SKIP              ; below 'a': not a small letter\n    CMP AL, 'z'\n    JA  SKIP              ; above 'z': not a small letter\n    SUB AL, 20H           ; 'a' (61H) becomes 'A' (41H)\n    MOV [SI], AL\nSKIP:\n    INC SI\n    JMP NEXT\nSHOW:\n    LEA DX, TEXT\n    MOV AH, 9\n    INT 21H\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "echo",
  "group": "Keyboard and screen",
  "name": "Read a key and print it back",
  "note": "Type a letter in the keyboard box, then run. It prints the letter after it.",
  "try": "Read two keys and print them in the opposite order.",
  "viva": [
   "What is the difference between services 1 and 8 of INT 21H?",
   "Both read a key into AL. Service 1 also shows it on the screen, and service 8 doesn't."
  ],
  "keys": "C",
  "screen": "D",
  "code": "; Read one key and print the next letter\n.MODEL SMALL\n.STACK 100H\n.CODE\nSTART:\n    MOV AH, 8             ; read a key without showing it\n    INT 21H               ; the ASCII code arrives in AL\n\n    INC AL                ; the next letter\n    MOV DL, AL\n    MOV AH, 2             ; print the letter in DL\n    INT 21H\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "add-keys",
  "group": "Keyboard and screen",
  "name": "Add two digits from the keyboard",
  "note": "Type two digits, such as 47. It prints 11.",
  "try": "Make it subtract.",
  "viva": [
   "Why subtract 30H from the key?",
   "The key '4' arrives as its ASCII code 34H. Taking away 30H leaves the number 4."
  ],
  "keys": "47",
  "screen": "11",
  "code": "; Read two digits and print their sum\n.MODEL SMALL\n.STACK 100H\n.CODE\nSTART:\n    MOV AH, 8\n    INT 21H\n    SUB AL, 30H           ; from the letter '4' to the number 4\n    MOV BL, AL            ; keep it, as the next key also comes in AL\n\n    MOV AH, 8\n    INT 21H\n    SUB AL, 30H\n\n    ADD AL, BL            ; 0 to 18\n    MOV AH, 0\n    AAM                   ; split into tens (AH) and ones (AL)\n    ADD AX, 3030H         ; turn both digits into letters\n    MOV BX, AX            ; INT 21H will change AL, so keep them in BX\n\n    MOV AH, 2\n    MOV DL, BH            ; the tens\n    INT 21H\n    MOV DL, BL            ; the ones\n    INT 21H\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "print-number",
  "group": "Keyboard and screen",
  "name": "Print a number in decimal",
  "note": "Prints 4096. Digits come out backwards, so the stack turns them round.",
  "try": "Print a negative number with a minus sign.",
  "viva": [
   "Why are the digits pushed on the stack?",
   "Dividing by 10 gives the last digit first. A stack returns things in the opposite order, which is what we need."
  ],
  "screen": "4096",
  "in": "N=0..65535",
  "code": "; Turn a 16-bit number into decimal digits\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N DW 4096\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AX, N\n    MOV BX, 10\n    MOV CX, 0             ; counts the digits\nSPLIT:\n    XOR DX, DX\n    DIV BX                ; DX = the last digit\n    PUSH DX               ; keep it for later\n    INC CX\n    CMP AX, 0\n    JNE SPLIT             ; more digits to come\n\nSHOW:\n    POP DX                ; the last one pushed is the first digit\n    ADD DL, 30H\n    MOV AH, 2\n    INT 21H\n    LOOP SHOW\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "print-binary",
  "group": "Keyboard and screen",
  "name": "Print a number in binary",
  "note": "Prints 10100101 for 0A5H.",
  "try": "Print a space after every 4 bits.",
  "viva": [
   "Why is SHL used and not SHR?",
   "SHL pushes out the leftmost bit first, which is the order in which we print."
  ],
  "screen": "10100101",
  "in": "N=0..255",
  "code": "; Print the 8 bits of a byte\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N DB 0A5H             ; a hex number must start with a digit, so 0A5H\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV BL, N\n    MOV CX, 8\nNEXT:\n    MOV DL, '0'\n    SHL BL, 1             ; the leftmost bit goes to the carry flag\n    ADC DL, 0             ; '0' + 1 = '1'\n    MOV AH, 2\n    INT 21H\n    LOOP NEXT\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "print-hex",
  "group": "Keyboard and screen",
  "name": "Print a byte in hexadecimal",
  "note": "Prints 7E. XLAT looks each digit up in a table.",
  "try": "Print a 16-bit number, as four digits.",
  "viva": [
   "What does XLAT do?",
   "It uses AL as a position in the table that BX points to, and puts the byte found there in AL."
  ],
  "screen": "7E",
  "in": "N=0..255",
  "code": "; Hex digits from a look-up table\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N      DB 126\n    DIGITS DB '0123456789ABCDEF'\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n    LEA BX, DIGITS        ; XLAT needs the table's address in BX\n\n    MOV AL, N\n    MOV CL, 4\n    SHR AL, CL            ; the left digit\n    XLAT                  ; AL = DIGITS[AL]\n    MOV DL, AL\n    MOV AH, 2\n    INT 21H\n\n    MOV AL, N\n    AND AL, 0FH           ; the right digit\n    XLAT\n    MOV DL, AL\n    MOV AH, 2\n    INT 21H\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "read-number",
  "group": "Keyboard and screen",
  "name": "Read a number from the keyboard",
  "note": "Type 253 and press Enter. The number is stored in N as real binary.",
  "try": "Print twice the number.",
  "viva": [
   "How does \"253\" become the number 253?",
   "Start at 0. For each digit, multiply by 10 and add the digit: 2, then 25, then 253."
  ],
  "keys": "253\\n",
  "out": "N",
  "expect": "N=253",
  "code": "; Decimal digits to a 16-bit number\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N DW 0\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV BX, 10\nNEXT:\n    MOV AH, 1             ; read a key and show it\n    INT 21H\n    CMP AL, 13            ; 13 is the Enter key\n    JE  DONE\n    SUB AL, 30H           ; the digit as a number\n    MOV AH, 0\n    MOV CX, AX            ; keep the new digit\n\n    MOV AX, N\n    MUL BX                ; everything so far moves one place left\n    ADD AX, CX            ; and the new digit takes the last place\n    MOV N, AX\n    JMP NEXT\nDONE:\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "procedure",
  "group": "Stack, procedures and more",
  "name": "A procedure",
  "note": "CALL pushes the return address, and RET takes it back. Watch the Stack.",
  "try": "Call it a third time with another number.",
  "viva": [
   "How does RET know where to go back to?",
   "CALL pushed the address of the next instruction on the stack. RET pops it into IP."
  ],
  "in": "A=0..15 B=0..15",
  "out": "SA SB",
  "expect": "SA=49 SB=81",
  "code": "; A procedure that squares AL\n.MODEL SMALL\n.STACK 100H\n.DATA\n    A  DB 7\n    B  DB 9\n    SA DW ?\n    SB DW ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AL, A\n    CALL SQUARE           ; the answer comes back in AX\n    MOV SA, AX\n\n    MOV AL, B\n    CALL SQUARE           ; the same code is used again\n    MOV SB, AX\n\n    MOV AH, 4CH\n    INT 21H\n\nSQUARE PROC               ; in: AL    out: AX = AL x AL\n    MUL AL\n    RET                   ; back to the line after CALL\nSQUARE ENDP\nEND START\n"
 },
 {
  "id": "stack-swap",
  "group": "Stack, procedures and more",
  "name": "Swap with the stack",
  "note": "Pushed in one order, popped in the same order: the values change places.",
  "try": "Pop them in the opposite order. What happens?",
  "viva": [
   "What does LIFO mean?",
   "Last in, first out. The last value pushed is the first one popped."
  ],
  "in": "X=0..65535 Y=0..65535",
  "out": "X Y",
  "expect": "X=2222 Y=1111",
  "code": "; Exchange two words using PUSH and POP\n.MODEL SMALL\n.STACK 100H\n.DATA\n    X DW 1111\n    Y DW 2222\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    PUSH X                ; stack: X\n    PUSH Y                ; stack: X Y   (Y is on top)\n    POP  X                ; X gets the old Y\n    POP  Y                ; Y gets the old X\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "stack-args",
  "group": "Stack, procedures and more",
  "name": "Parameters on the stack",
  "note": "BP is used to look inside the stack without removing anything. This is how C does it.",
  "try": "Pass a third number.",
  "viva": [
   "Why use BP and not SP to read the parameters?",
   "The 8086 can't use SP inside [ ]. BP can, and with BP it looks in the stack segment."
  ],
  "in": "A=0..20000 B=0..20000",
  "out": "SUM",
  "expect": "SUM=350",
  "code": "; Pass two numbers to a procedure through the stack\n.MODEL SMALL\n.STACK 100H\n.DATA\n    A   DW 100\n    B   DW 250\n    SUM DW ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    PUSH A                ; first parameter\n    PUSH B                ; second parameter\n    CALL ADDTWO\n    MOV SUM, AX\n\n    MOV AH, 4CH\n    INT 21H\n\nADDTWO PROC\n    PUSH BP               ; keep the caller's BP\n    MOV BP, SP            ; BP now marks our place in the stack\n    ; [BP] = old BP, [BP+2] = return address, then the parameters\n    MOV AX, [BP+4]        ; B, pushed last\n    ADD AX, [BP+6]        ; A\n    POP BP\n    RET 4                 ; return, and remove 4 bytes of parameters\nADDTWO ENDP\nEND START\n"
 },
 {
  "id": "recursion",
  "group": "Stack, procedures and more",
  "name": "Factorial by recursion",
  "note": "The procedure calls itself. Watch the stack grow, then shrink.",
  "try": "Set N to 1 and count the steps.",
  "viva": [
   "What happens if a recursive procedure has no stopping case?",
   "It keeps calling itself, the stack grows until it runs out of room, and the program crashes."
  ],
  "in": "N=0..8",
  "out": "FACT",
  "expect": "FACT=720",
  "code": "; N! = N x (N-1)!\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N    DW 6\n    FACT DW ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV BX, N\n    CALL FACTO\n    MOV FACT, AX\n\n    MOV AH, 4CH\n    INT 21H\n\nFACTO PROC                ; in: BX    out: AX = BX!\n    CMP BX, 1\n    JA  MORE\n    MOV AX, 1             ; the stopping case: 0! and 1! are 1\n    RET\nMORE:\n    PUSH BX               ; the next call will change BX, so keep it\n    DEC BX\n    CALL FACTO            ; AX = (BX-1)!\n    POP BX                ; our own number again\n    MUL BX                ; AX = BX x (BX-1)!\n    RET\nFACTO ENDP\nEND START\n"
 },
 {
  "id": "fibonacci",
  "group": "Stack, procedures and more",
  "name": "Fibonacci numbers",
  "note": "Each number is the sum of the two before it: 0 1 1 2 3 5 8 13 21 34.",
  "try": "Find the first Fibonacci number above 1000.",
  "viva": [
   "Why is XCHG handy here?",
   "After adding, the old value of one register becomes the new value of the other. XADD would do both, but it came with later processors."
  ],
  "out": "FIB",
  "expect": "FIB=0,1,1,2,3,5,8,13,21,34",
  "code": "; The first 10 Fibonacci numbers\n.MODEL SMALL\n.STACK 100H\n.DATA\n    FIB DW 10 DUP(?)\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    LEA SI, FIB\n    MOV AX, 0             ; this number\n    MOV BX, 1             ; the next one\n    MOV CX, 10\nNEXT:\n    MOV [SI], AX\n    ADD SI, 2             ; a word takes 2 bytes, so move by 2\n    ADD AX, BX            ; this + next = the one after\n    XCHG AX, BX           ; AX = next, BX = the one after\n    LOOP NEXT\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "prime",
  "group": "Stack, procedures and more",
  "name": "Is it a prime number?",
  "note": "Tries every divisor from 2 upwards. ANS is 1 for a prime.",
  "try": "Stop at the square root to save time.",
  "viva": [
   "Why can the search stop at the square root?",
   "If a number has a factor above its square root, it must also have one below it."
  ],
  "in": "N=2..250",
  "out": "ANS",
  "expect": "ANS=1",
  "code": "; Prime test by trying divisors\n.MODEL SMALL\n.STACK 100H\n.DATA\n    N   DB 97\n    ANS DB 1              ; think of it as prime until a divisor is found\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV BL, 2             ; the first divisor to try\nNEXT:\n    CMP BL, N\n    JAE DONE              ; tried them all\n    MOV AL, N\n    MOV AH, 0\n    DIV BL\n    CMP AH, 0             ; is there a remainder?\n    JE  NOTPRIME          ; no: BL divides N exactly\n    INC BL\n    JMP NEXT\nNOTPRIME:\n    MOV ANS, 0\nDONE:\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "matrix",
  "group": "Stack, procedures and more",
  "name": "Add two matrices",
  "note": "A 2 x 3 matrix is stored as 6 numbers in a row, one line after another.",
  "try": "Work out the transpose.",
  "viva": [
   "How is a matrix stored in memory?",
   "As one long list. In row-major order, item [i][j] is at i x columns + j."
  ],
  "in": "M1=0..100 M2=0..100",
  "out": "M3",
  "expect": "M3=11,22,33,44,55,66",
  "code": "; M3 = M1 + M2\n.MODEL SMALL\n.STACK 100H\n.DATA\n    M1 DB 1, 2, 3\n       DB 4, 5, 6\n    M2 DB 10, 20, 30\n       DB 40, 50, 60\n    M3 DB 6 DUP(?)\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV BX, 0             ; the same position is used in all three\n    MOV CX, 6             ; 2 rows x 3 columns\nNEXT:\n    MOV AL, M1[BX]\n    ADD AL, M2[BX]\n    MOV M3[BX], AL\n    INC BX\n    LOOP NEXT\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "booth",
  "group": "Stack, procedures and more",
  "name": "Booth's multiplication",
  "note": "Works out 7 x -3 = -21 with only additions, subtractions and shifts. Compare it with the Booth machine.",
  "try": "Print the value of DX after each round.",
  "viva": [
   "What does Booth's method look at in each step?",
   "The last bit of the multiplier and the bit dropped before it. 10 means subtract, 01 means add, and 00 or 11 mean only shift."
  ],
  "in": "M=-127..127 Q=-128..127",
  "out": "PROD",
  "expect": "PROD=65515",
  "code": "; Booth's algorithm for signed 8-bit numbers\n; AH:AL holds A and Q together, and the carry flag plays the part of Q-1\n.MODEL SMALL\n.STACK 100H\n.DATA\n    M    DB 7\n    Q    DB -3\n    PROD DW ?\n.CODE\nSTART:\n    MOV AX, @DATA\n    MOV DS, AX\n\n    MOV AH, 0             ; A = 0\n    MOV AL, Q\n    MOV BL, M\n    MOV BH, 0             ; BH remembers the bit dropped last (Q-1)\n    MOV CX, 8\nNEXT:\n    MOV DL, AL\n    AND DL, 1             ; the last bit of Q\n    CMP DL, BH\n    JE  SHIFT             ; 00 or 11: nothing to add\n    JA  SUBM              ; 1 and 0: subtract M\n    ADD AH, BL            ; 0 and 1: add M\n    JMP SHIFT\nSUBM:\n    SUB AH, BL\nSHIFT:\n    MOV BH, DL            ; this bit is about to be dropped\n    SAR AX, 1             ; shift A and Q together and keep the sign\n    LOOP NEXT\n    MOV PROD, AX\n\n    MOV AH, 4CH\n    INT 21H\nEND START\n"
 },
 {
  "id": "interrupt",
  "group": "Stack, procedures and more",
  "name": "Write your own interrupt",
  "note": "INT 60H is made to print a star. The address goes into the interrupt table at the start of memory.",
  "try": "Make INT 60H print the letter that is in DL.",
  "viva": [
   "What is the interrupt vector table?",
   "The first 1024 bytes of memory. It holds the address of the handler for each of the 256 interrupts, 4 bytes each."
  ],
  "screen": "***",
  "code": "; Install a handler for INT 60H and use it 3 times\n.MODEL SMALL\n.STACK 100H\n.CODE\nSTART:\n    MOV AX, CS\n    MOV DS, AX            ; the handler lives in the code segment\n    LEA DX, STAR\n    MOV AH, 25H           ; service 25H: set an interrupt address\n    MOV AL, 60H           ; for interrupt number 60H\n    INT 21H\n\n    INT 60H               ; the processor pushes the flags, CS and IP,\n    INT 60H               ; then jumps to our handler\n    INT 60H\n\n    MOV AH, 4CH\n    INT 21H\n\nSTAR PROC\n    PUSH AX               ; a handler must leave the registers as it found them\n    PUSH DX\n    MOV AH, 2\n    MOV DL, '*'\n    INT 21H\n    POP DX\n    POP AX\n    IRET                  ; not RET: the flags must come back too\nSTAR ENDP\nEND START\n"
 },
 {
  "id": "x85-first",
  "group": "8085 programs",
  "name": "8085: your first program",
  "cpu": "8085",
  "note": "A gets 5, B gets 3, and A becomes 8. Press Step and watch A.",
  "try": "Change ADD B to SUB B. What is in A now?",
  "viva": [
   "Why does the answer of ADD B go into A?",
   "A is the accumulator. Every 8-bit addition of the 8085 uses A as one number and puts the answer there."
  ],
  "expect": "A=8",
  "code": "; The smallest useful 8085 program: 5 + 3\n      ORG 2000H       ; the program is placed at address 2000H\n      MVI A, 05H      ; put 5 in A\n      MVI B, 03H      ; put 3 in B\n      ADD B           ; A = A + B\n      HLT             ; stop the processor\n"
 },
 {
  "id": "x85-move",
  "group": "8085 programs",
  "name": "8085: move data between registers and memory",
  "cpu": "8085",
  "note": "The same two bytes travel in four different ways: LDA, LHLD, LDAX and MOV with M.",
  "try": "Before each step, say which register holds the address.",
  "viva": [
   "What is the difference between LDA 2050H and LXI H, 2050H?",
   "LDA copies the byte that is stored at 2050H into A. LXI H puts the number 2050H itself into the pair HL."
  ],
  "in": "SRC=0..255",
  "out": "ONE TWO",
  "expect": "ONE=18 TWO=18,52",
  "code": "; Four ways to move data\n      ORG 2000H\n      LDA SRC         ; direct: the address is in the instruction\n      STA ONE         ; copy A to memory\n\n      LHLD SRC        ; L gets the first byte, H gets the second\n      SHLD TWO        ; store both with one instruction\n\n      LXI D, SRC      ; DE now holds the address of SRC\n      LDAX D          ; indirect: A gets the byte DE points to\n      XCHG            ; exchange DE and HL, so HL holds the address\n      MOV B, M        ; M means \"the byte HL points to\"\n      INX H           ; HL points to the next byte\n      MOV C, M\n      HLT\n\n      ORG 2050H       ; the data starts here\nSRC:  DB 12H, 34H\nONE:  DB 0\nTWO:  DB 0, 0\n"
 },
 {
  "id": "x85-add",
  "group": "8085 programs",
  "name": "8085: add two numbers, with the carry",
  "cpu": "8085",
  "note": "The sum of two bytes can need 9 bits. The carry goes into the second byte of SUM.",
  "try": "Add F0H and 20H. Is the second byte 1?",
  "viva": [
   "Which flag shows that the sum didn't fit in 8 bits?",
   "The carry flag, CY."
  ],
  "in": "NUM1=0..255 NUM2=0..255",
  "out": "SUM",
  "expect": "SUM=44,1",
  "code": "; SUM = NUM1 + NUM2, low byte first and then the carry\n      ORG 2000H\n      MVI C, 00H      ; C counts the carry\n      LXI H, NUM1     ; HL points to the first number\n      MOV A, M        ; A = first number\n      INX H           ; point to the second number\n      ADD M           ; A = A + second number\n      JNC SAVE        ; no carry? then go and store\n      INR C           ; there was a carry\nSAVE: STA SUM         ; low byte of the sum\n      MOV A, C\n      STA SUM+1       ; the carry\n      HLT\n\n      ORG 2050H\nNUM1: DB 200\nNUM2: DB 100\nSUM:  DB 0, 0\n"
 },
 {
  "id": "x85-sub",
  "group": "8085 programs",
  "name": "8085: subtract, and find the difference",
  "cpu": "8085",
  "note": "If the second number is bigger, CY becomes 1 and the answer is a 2's complement. The program turns it into the plain difference.",
  "try": "Make NUM1 bigger than NUM2. Which lines are skipped?",
  "viva": [
   "How do you get the 2's complement of A?",
   "CMA flips every bit, and then ADI 01H or INR A adds one."
  ],
  "in": "NUM1=0..255 NUM2=0..255",
  "out": "DIFF SIGN",
  "expect": "DIFF=30 SIGN=1",
  "code": "; DIFF = the distance between two numbers. SIGN = 1 if NUM1 is smaller\n      ORG 2000H\n      MVI C, 00H      ; C will be the sign\n      LDA NUM2\n      MOV B, A        ; B = second number\n      LDA NUM1        ; A = first number\n      SUB B           ; A = A - B. CY = 1 means a borrow\n      JNC SAVE        ; no borrow, so the answer is right\n      CMA             ; flip all the bits...\n      INR A           ; ...and add 1: this is the 2's complement\n      INR C           ; remember that the answer was negative\nSAVE: STA DIFF\n      MOV A, C\n      STA SIGN\n      HLT\n\n      ORG 2050H\nNUM1: DB 20\nNUM2: DB 50\nDIFF: DB 0\nSIGN: DB 0\n"
 },
 {
  "id": "x85-add16",
  "group": "8085 programs",
  "name": "8085: add two 16-bit numbers",
  "cpu": "8085",
  "note": "DAD adds a register pair to HL in one instruction. It changes only the carry flag.",
  "try": "Do the same with ADD for the low bytes and ADC for the high bytes.",
  "viva": [
   "Which flags does DAD change?",
   "Only CY."
  ],
  "in": "X=0..30000 Y=0..30000",
  "out": "SUM",
  "expect": "SUM=5555",
  "code": "; SUM = X + Y with 16 bits\n      ORG 2000H\n      LHLD X          ; HL = first number\n      XCHG            ; keep it in DE\n      LHLD Y          ; HL = second number\n      DAD D           ; HL = HL + DE\n      SHLD SUM        ; store L, then H\n      HLT\n\n      ORG 2050H\nX:    DW 1234\nY:    DW 4321\nSUM:  DW 0\n"
 },
 {
  "id": "x85-bcd",
  "group": "8085 programs",
  "name": "8085: decimal addition with DAA",
  "cpu": "8085",
  "note": "38H and 45H stand for the decimal numbers 38 and 45. ADD gives 7DH, and DAA makes 83H from it.",
  "try": "Take DAA out. What is the sum now?",
  "viva": [
   "When does DAA add 6 to the low digit?",
   "When the low digit is bigger than 9, or when the auxiliary carry flag AC is 1."
  ],
  "expect": "SUM=131",
  "out": "SUM",
  "code": "; Add two BCD numbers: 38 + 45 = 83\n      ORG 2000H\n      LDA NUM1\n      MOV B, A\n      LDA NUM2\n      ADD B           ; a binary addition: 38H + 45H = 7DH\n      DAA             ; correct it to decimal: 83H\n      STA SUM\n      HLT\n\n      ORG 2050H\nNUM1: DB 38H\nNUM2: DB 45H\nSUM:  DB 0\n"
 },
 {
  "id": "x85-mul-add",
  "group": "8085 programs",
  "name": "8085: multiply by adding again and again",
  "cpu": "8085",
  "note": "The 8085 has no multiply instruction. 12 x 5 is 12 added 5 times. HL collects the sum, so it can go up to 65535.",
  "try": "Swap the two numbers. Are there more or fewer steps?",
  "viva": [
   "Why is DAD used and not ADD?",
   "The product of two bytes can need 16 bits. DAD adds in the 16-bit pair HL."
  ],
  "in": "NUM1=0..255 NUM2=0..255",
  "out": "PROD",
  "expect": "PROD=60",
  "code": "; PROD = NUM1 x NUM2, by repeated addition\n      ORG 2000H\n      LDA NUM1\n      MOV E, A        ; DE = the number to add\n      MVI D, 00H\n      LXI H, 0000H    ; HL = 0, the sum so far\n      LDA NUM2        ; A = how many times\n      ORA A           ; set the flags: is it 0?\n      JZ SAVE         ; anything times 0 is 0\nNEXT: DAD D           ; HL = HL + DE\n      DCR A           ; one time less\n      JNZ NEXT\nSAVE: SHLD PROD\n      HLT\n\n      ORG 2050H\nNUM1: DB 12\nNUM2: DB 5\nPROD: DW 0\n"
 },
 {
  "id": "x85-mul-shift",
  "group": "8085 programs",
  "name": "8085: multiply by shifting and adding",
  "cpu": "8085",
  "note": "This is the way you multiply on paper, but in binary. It always needs 8 rounds, however big the numbers are.",
  "try": "Compare the T-states with the program that adds again and again, for 200 x 200.",
  "viva": [
   "What does DAD H do?",
   "It adds HL to itself, so every bit moves one place to the left."
  ],
  "in": "NUM1=0..255 NUM2=0..255",
  "out": "PROD",
  "expect": "PROD=40000",
  "code": "; PROD = NUM1 x NUM2, one bit of NUM2 at a time\n      ORG 2000H\n      LDA NUM1\n      MOV E, A        ; DE = the first number\n      MVI D, 00H\n      LDA NUM2        ; A = the second number\n      LXI H, 0000H    ; HL = the product so far\n      MVI C, 08H      ; 8 bits, so 8 rounds\nNEXT: DAD H           ; shift the product to the left\n      RAL             ; the next bit of A goes into CY\n      JNC SKIP        ; it is 0: nothing to add\n      DAD D           ; it is 1: add the first number\nSKIP: DCR C\n      JNZ NEXT\n      SHLD PROD\n      HLT\n\n      ORG 2050H\nNUM1: DB 200\nNUM2: DB 200\nPROD: DW 0\n"
 },
 {
  "id": "x85-div",
  "group": "8085 programs",
  "name": "8085: divide by subtracting",
  "cpu": "8085",
  "note": "Count how often NUM2 can be taken from NUM1. What is left is the remainder.",
  "try": "Divide a small number by a bigger one. What is the quotient?",
  "viva": [
   "What would happen with a divisor of 0?",
   "The loop would never end, so a real program must check for 0 first."
  ],
  "in": "NUM1=0..255 NUM2=1..255",
  "out": "QUOT REM",
  "expect": "QUOT=14 REM=2",
  "code": "; 100 / 7 gives 14, remainder 2\n      ORG 2000H\n      LDA NUM2\n      MOV B, A        ; B = the divisor\n      MVI C, 00H      ; C = the quotient\n      LDA NUM1        ; A = the number to divide\nNEXT: CMP B           ; is A smaller than B?\n      JC DONE         ; yes: A is the remainder\n      SUB B           ; take B away once more\n      INR C           ; and count it\n      JMP NEXT\nDONE: STA REM\n      MOV A, C\n      STA QUOT\n      HLT\n\n      ORG 2050H\nNUM1: DB 100\nNUM2: DB 7\nQUOT: DB 0\nREM:  DB 0\n"
 },
 {
  "id": "x85-logic",
  "group": "8085 programs",
  "name": "8085: AND, OR, XOR and complement",
  "cpu": "8085",
  "note": "ANI keeps chosen bits, ORI sets them, XRI flips them, and CMA flips all of them.",
  "try": "Which mask keeps only bit 7?",
  "viva": [
   "How can you clear A with one byte of code?",
   "XRA A. Any value XOR itself is 0. It also clears CY."
  ],
  "in": "NUM=0..255",
  "out": "LOW SETB FLIP NOTN",
  "expect": "LOW=6 SETB=246 FLIP=89 NOTN=89",
  "code": "; Four logic operations on the same number\n      ORG 2000H\n      LDA NUM         ; NUM = 1010 0110\n      MOV B, A        ; keep a copy\n\n      ANI 0FH         ; keep the low 4 bits\n      STA LOW\n      MOV A, B\n      ORI 0F0H        ; set the high 4 bits\n      STA SETB\n      MOV A, B\n      XRI 0FFH        ; flip every bit\n      STA FLIP\n      MOV A, B\n      CMA             ; the same with one byte of code\n      STA NOTN\n      HLT\n\n      ORG 2050H\nNUM:  DB 0A6H\nLOW:  DB 0\nSETB: DB 0\nFLIP: DB 0\nNOTN: DB 0\n"
 },
 {
  "id": "x85-digits",
  "group": "8085 programs",
  "name": "8085: split a byte into two digits",
  "cpu": "8085",
  "note": "RRC moves every bit one place to the right. After four of them, the high digit is in the low half.",
  "try": "Put the two digits together again with four RLC and one ORA.",
  "viva": [
   "What is the difference between RRC and RAR?",
   "RRC turns the 8 bits of A in a circle. RAR turns 9 bits, because CY is part of the circle."
  ],
  "in": "NUM=0..255",
  "out": "LOW HIGH",
  "expect": "LOW=12 HIGH=3",
  "code": "; 3CH becomes 0CH and 03H\n      ORG 2000H\n      LDA NUM\n      MOV B, A        ; keep a copy\n      ANI 0FH         ; the low digit\n      STA LOW\n      MOV A, B\n      RRC             ; four turns to the right\n      RRC\n      RRC\n      RRC\n      ANI 0FH         ; the high digit\n      STA HIGH\n      HLT\n\n      ORG 2050H\nNUM:  DB 3CH\nLOW:  DB 0\nHIGH: DB 0\n"
 },
 {
  "id": "x85-ones",
  "group": "8085 programs",
  "name": "8085: count the 1 bits in a byte",
  "cpu": "8085",
  "note": "Each RAL pushes one bit into the carry flag, where JNC can test it.",
  "try": "Count the zeros instead.",
  "viva": [
   "Why is B not changed by RAL?",
   "The rotate instructions of the 8085 work only on A."
  ],
  "in": "NUM=0..255",
  "out": "ONES",
  "expect": "ONES=5",
  "code": "; How many bits of NUM are 1?\n      ORG 2000H\n      LDA NUM\n      MVI B, 00H      ; the count\n      MVI C, 08H      ; 8 bits to look at\nNEXT: RAL             ; bit 7 goes into CY\n      JNC SKIP        ; it was 0\n      INR B           ; it was 1, so count it\nSKIP: DCR C           ; DCR doesn't touch CY\n      JNZ NEXT\n      MOV A, B\n      STA ONES\n      HLT\n\n      ORG 2050H\nNUM:  DB 0B5H         ; 1011 0101\nONES: DB 0\n"
 },
 {
  "id": "x85-larger",
  "group": "8085 programs",
  "name": "8085: which number is larger?",
  "cpu": "8085",
  "note": "CMP subtracts without keeping the answer. Only the flags change: CY = 1 means that A is smaller.",
  "try": "Find the smaller number. You need to change one instruction.",
  "viva": [
   "What do CY and Z show after CMP B?",
   "CY = 1: A is smaller than B. Z = 1: they are equal. Both 0: A is bigger."
  ],
  "in": "NUM1=0..255 NUM2=0..255",
  "out": "MAX",
  "expect": "MAX=73",
  "code": "; MAX = the larger of two numbers\n      ORG 2000H\n      LDA NUM1\n      MOV B, A        ; B = first number\n      LDA NUM2        ; A = second number\n      CMP B           ; compare A with B\n      JNC SAVE        ; A is not smaller, so keep it\n      MOV A, B        ; B is larger\nSAVE: STA MAX\n      HLT\n\n      ORG 2050H\nNUM1: DB 45\nNUM2: DB 73\nMAX:  DB 0\n"
 },
 {
  "id": "x85-sum",
  "group": "8085 programs",
  "name": "8085: add a list of numbers",
  "cpu": "8085",
  "note": "HL walks through the list, C counts, and the sum can go up to 65535.",
  "try": "Put one more number in the list. What else must change?",
  "viva": [
   "Why does INX H not disturb the loop?",
   "INX doesn't change any flag, so Z still belongs to DCR C."
  ],
  "in": "LIST=0..255",
  "out": "SUM",
  "expect": "SUM=350",
  "code": "; SUM = the sum of five bytes\n      ORG 2000H\n      LXI H, LIST     ; HL points to the list\n      MVI C, 05H      ; five numbers\n      XRA A           ; A = 0, the low byte of the sum\n      MOV D, A        ; D = 0, the high byte\nNEXT: ADD M           ; add the next number\n      JNC SKIP\n      INR D           ; count the carry\nSKIP: INX H           ; next place in the list\n      DCR C\n      JNZ NEXT\n      STA SUM         ; low byte\n      MOV A, D\n      STA SUM+1       ; high byte\n      HLT\n\n      ORG 2050H\nLIST: DB 90, 20, 75, 120, 45\nSUM:  DW 0\n"
 },
 {
  "id": "x85-largest",
  "group": "8085 programs",
  "name": "8085: the largest number in a list",
  "cpu": "8085",
  "note": "A holds the largest number so far. Every number that is larger takes its place.",
  "try": "Find the smallest number.",
  "viva": [
   "Why does the loop run only 5 times for 6 numbers?",
   "The first number is loaded before the loop, so five comparisons are left."
  ],
  "in": "LIST=0..255",
  "out": "MAX",
  "expect": "MAX=99",
  "code": "; MAX = the largest of six bytes\n      ORG 2000H\n      LXI H, LIST\n      MVI C, 05H      ; 6 numbers need 5 comparisons\n      MOV A, M        ; the first is the largest so far\nNEXT: INX H\n      CMP M           ; compare A with the next number\n      JNC SKIP        ; A is not smaller\n      MOV A, M        ; a new largest number\nSKIP: DCR C\n      JNZ NEXT\n      STA MAX\n      HLT\n\n      ORG 2050H\nLIST: DB 12, 45, 7, 99, 23, 56\nMAX:  DB 0\n"
 },
 {
  "id": "x85-block",
  "group": "8085 programs",
  "name": "8085: copy a block of memory",
  "cpu": "8085",
  "note": "HL points to the source and DE to the destination. Both move on after every byte.",
  "try": "Copy the block in reverse order.",
  "viva": [
   "Why is LDAX not needed here?",
   "The byte is read with MOV A, M through HL and written with STAX D through DE."
  ],
  "in": "FROM=0..255",
  "out": "TO",
  "expect": "TO=1,2,3,5,8,13,21,34",
  "code": "; Copy eight bytes\n      ORG 2000H\n      LXI H, FROM     ; where to read\n      LXI D, TO       ; where to write\n      MVI C, 08H      ; how many\nNEXT: MOV A, M        ; read one byte\n      STAX D          ; write it\n      INX H\n      INX D\n      DCR C\n      JNZ NEXT\n      HLT\n\n      ORG 2050H\nFROM: DB 1, 2, 3, 5, 8, 13, 21, 34\nTO:   DS 8\n"
 },
 {
  "id": "x85-sort",
  "group": "8085 programs",
  "name": "8085: sort a list in ascending order",
  "cpu": "8085",
  "note": "Bubble sort. Neighbours in the wrong order change places, and the largest number moves to the end in each round.",
  "try": "Sort in descending order. One jump has to change.",
  "viva": [
   "How many rounds does bubble sort need for 6 numbers?",
   "At most 5. After each round one more number is in its final place."
  ],
  "in": "LIST=0..255",
  "out": "LIST",
  "expect": "LIST=7,12,23,45,56,99",
  "code": "; Bubble sort of six bytes\n      ORG 2000H\n      MVI B, 05H      ; rounds\nROUND: LXI H, LIST    ; start again at the first number\n      MOV C, B        ; comparisons in this round\nNEXT: MOV A, M        ; A = this number\n      INX H\n      CMP M           ; compare it with the next one\n      JC SKIP         ; smaller: the order is right\n      JZ SKIP         ; equal: nothing to do\n      MOV D, M        ; exchange the two\n      MOV M, A\n      DCX H\n      MOV M, D\n      INX H\nSKIP: DCR C\n      JNZ NEXT\n      DCR B\n      JNZ ROUND\n      HLT\n\n      ORG 2050H\nLIST: DB 45, 12, 99, 7, 56, 23\n"
 },
 {
  "id": "x85-stack",
  "group": "8085 programs",
  "name": "8085: PUSH and POP",
  "cpu": "8085",
  "note": "Look at the Stack tab. The last pair pushed is the first one that comes back, so BC and DE change places.",
  "try": "Change the order of the two POP lines. What happens?",
  "viva": [
   "Why does PUSH store two bytes?",
   "The stack of the 8085 works with register pairs. SP goes down by 2 for each PUSH."
  ],
  "in": "P=0..65535 Q=0..65535",
  "out": "P Q",
  "expect": "P=8765 Q=4660",
  "code": "; Exchange two 16-bit numbers with the help of the stack\n      ORG 2000H\n      LXI SP, 3000H   ; the stack grows down from 3000H\n      LHLD P\n      PUSH H          ; P goes on the stack first\n      LHLD Q\n      PUSH H          ; then Q, on top of it\n      POP H           ; Q comes back first...\n      SHLD P          ; ...and goes to P\n      POP H           ; then P\n      SHLD Q\n      HLT\n\n      ORG 2050H\nP:    DW 1234H\nQ:    DW 8765\n"
 },
 {
  "id": "x85-call",
  "group": "8085 programs",
  "name": "8085: a subroutine with CALL and RET",
  "cpu": "8085",
  "note": "CALL puts the address of the next instruction on the stack. RET takes it back. The same routine runs three times.",
  "try": "Take out PUSH B and POP B. What goes wrong?",
  "viva": [
   "What is the difference between CALL and JMP?",
   "CALL saves the return address on the stack first, so RET can come back. JMP doesn't."
  ],
  "in": "LIST=0..15",
  "out": "SQR",
  "expect": "SQR=9,25,144",
  "code": "; Squares of three numbers. SQUARE works out A x A\n      ORG 2000H\n      LXI SP, 3000H\n      LXI H, LIST\n      LXI D, SQR\n      MVI C, 03H      ; three numbers\nNEXT: MOV A, M\n      CALL SQUARE     ; A comes back as A x A\n      STAX D\n      INX H\n      INX D\n      DCR C\n      JNZ NEXT\n      HLT\n\n; in: A from 0 to 15, out: A = A x A. B and C stay as they were\nSQUARE: PUSH B        ; save the pair that is used here\n      MOV B, A        ; the number to add\n      MOV C, A        ; how many times\n      ORA A\n      JZ BACK         ; 0 x 0 = 0\n      XRA A\nMORE: ADD B\n      DCR C\n      JNZ MORE\nBACK: POP B           ; put BC back\n      RET\n\n      ORG 2060H\nLIST: DB 3, 5, 12\nSQR:  DS 3\n"
 },
 {
  "id": "x85-todecimal",
  "group": "8085 programs",
  "name": "8085: binary to decimal digits",
  "cpu": "8085",
  "note": "157 is split into 1 hundred, 5 tens and 7 ones, by subtracting 100 and then 10.",
  "try": "Add 30H to each digit. What do you get?",
  "viva": [
   "What is unpacked BCD?",
   "One decimal digit in each byte. Packed BCD has two digits in a byte."
  ],
  "in": "NUM=0..255",
  "out": "DIG",
  "expect": "DIG=1,5,7",
  "code": "; DIG = hundreds, tens and ones of NUM\n      ORG 2000H\n      LXI SP, 3000H\n      LXI H, DIG\n      LDA NUM\n      MVI B, 100\n      CALL COUNT      ; hundreds\n      MVI B, 10\n      CALL COUNT      ; tens\n      MOV M, A        ; what is left are the ones\n      HLT\n\n; how often does B fit into A? The answer goes to M, the rest stays in A\nCOUNT: MVI C, 00H\nMORE: CMP B\n      JC STORE\n      SUB B\n      INR C\n      JMP MORE\nSTORE: MOV M, C\n      INX H\n      RET\n\n      ORG 2060H\nNUM:  DB 157\nDIG:  DS 3\n"
 },
 {
  "id": "x85-ascii",
  "group": "8085 programs",
  "name": "8085: a hex digit to its ASCII code",
  "cpu": "8085",
  "note": "0 to 9 need +30H. A to F need 7 more, because the letters don't follow directly after the digits.",
  "try": "Write the way back, from ASCII to the number.",
  "viva": [
   "What is the ASCII code of 0 and of A?",
   "30H and 41H."
  ],
  "in": "DIGIT=0..15",
  "out": "CODE",
  "expect": "CODE=67",
  "code": "; 0CH becomes 43H, the code of the letter C\n      ORG 2000H\n      LDA DIGIT\n      CPI 0AH         ; smaller than 10?\n      JC NUMBER\n      ADI 07H         ; a letter: skip the 7 signs in between\nNUMBER: ADI 30H\n      STA CODE\n      HLT\n\n      ORG 2050H\nDIGIT: DB 0CH\nCODE: DB 0\n"
 },
 {
  "id": "x85-delay",
  "group": "8085 programs",
  "name": "8085: a delay loop, and how long it takes",
  "cpu": "8085",
  "note": "The loop needs 14 T-states per round. The T box adds them up: at 3 MHz, 3 T-states take 1 microsecond.",
  "try": "Work out the time for a count of 0FFH, then run it and compare.",
  "viva": [
   "Why does the last JNZ take only 7 T-states?",
   "When the condition is not met, the 8085 doesn't read the third byte. So JNZ takes 7 and not 10."
  ],
  "in": "COUNT=1..255",
  "out": "DONE",
  "expect": "DONE=1",
  "code": "; Wait a little. One round: DCR C (4) + JNZ (10) = 14 T-states\n      ORG 2000H\n      LDA COUNT       ; 13 T-states\n      MOV C, A        ; 4\nWAIT: DCR C           ; 4 in every round\n      JNZ WAIT        ; 10 when it jumps, 7 the last time\n      MVI A, 01H      ; the time is over\n      STA DONE\n      HLT\n\n      ORG 2050H\nCOUNT: DB 20\nDONE: DB 0\n"
 },
 {
  "id": "x85-lamps",
  "group": "8085 programs",
  "name": "8085 and 8255: a running light",
  "cpu": "8085",
  "note": "Look at the Ports tab. Port A of the 8255 switches 8 lamps. One lamp is on, and it moves to the left.",
  "try": "Make the light run to the right.",
  "viva": [
   "What does the control word 80H mean?",
   "Bit 7 = 1 sets up the 8255, and all the other bits are 0: mode 0, and ports A, B and C are outputs."
  ],
  "ports": "80",
  "code": "; One light moves over 8 lamps\nPORTA EQU 80H         ; the addresses of the 8255\nCTRL  EQU 83H\n      ORG 2000H\n      LXI SP, 3000H\n      MVI A, 80H      ; all ports are outputs, mode 0\n      OUT CTRL\n      MVI A, 01H      ; the first lamp\n      MVI D, 08H      ; 8 places\nNEXT: OUT PORTA\n      CALL DELAY      ; leave time to see it\n      RLC             ; move the 1 to the next lamp\n      DCR D\n      JNZ NEXT\n      HLT\n\nDELAY: MVI C, 05H     ; short here. A real kit needs a longer one\nWAIT: DCR C\n      JNZ WAIT\n      RET\n"
 },
 {
  "id": "x85-switches",
  "group": "8085 programs",
  "name": "8085 and 8255: read switches, switch lamps",
  "cpu": "8085",
  "note": "Set the switches of port B in the Ports tab, then run. The lamps of port A show the opposite of the switches.",
  "try": "Take CMA out, so that each lamp follows its switch.",
  "viva": [
   "What does the control word 82H mean?",
   "Mode 0, port A output, port B input, port C output."
  ],
  "in": "PORTB=0..255",
  "ports": "80",
  "code": "; Lamps = the switches turned round\n      ORG 2000H\n      MVI A, 82H      ; port A output, port B input\n      OUT 83H\n      IN 81H          ; read the 8 switches\n      CMA             ; 0 becomes 1 and 1 becomes 0\n      OUT 80H         ; send them to the lamps\n      HLT\n"
 },
 {
  "id": "x85-seven",
  "group": "8085 programs",
  "name": "8085 and 8255: count on a 7-segment display",
  "cpu": "8085",
  "note": "Each digit has a pattern of segments. The program takes the patterns from a table and sends them to port A.",
  "try": "Add the patterns for A, b, C, d, E and F: 77H, 7CH, 39H, 5EH, 79H, 71H.",
  "viva": [
   "Why is a table used?",
   "There is no simple rule between a digit and its segments. A table gives the pattern in one step."
  ],
  "ports": "80",
  "code": "; Show 0 to 9 on a common cathode display. Bit 0 = segment a ... bit 6 = segment g\n      ORG 2000H\n      LXI SP, 3000H\n      MVI A, 80H\n      OUT 83H         ; all ports are outputs\n      LXI H, TABLE\n      MVI B, 0AH      ; ten digits\nNEXT: MOV A, M        ; the pattern of this digit\n      OUT 80H\n      CALL DELAY\n      INX H\n      DCR B\n      JNZ NEXT\n      HLT\n\nDELAY: MVI C, 05H\nWAIT: DCR C\n      JNZ WAIT\n      RET\n\n      ORG 2050H\nTABLE: DB 3FH, 06H, 5BH, 4FH, 66H, 6DH, 7DH, 07H, 7FH, 6FH\n"
 },
 {
  "id": "x85-stepper",
  "group": "8085 programs",
  "name": "8085 and 8255: turn a stepper motor",
  "cpu": "8085",
  "note": "The four coils are on the lower half of port C. Two neighbours are on at a time, and each new pattern turns the motor by 1.8 degrees.",
  "try": "Use RRC to turn the motor the other way.",
  "viva": [
   "How many steps does a 1.8 degree motor need for one turn?",
   "360 / 1.8 = 200 steps."
  ],
  "ports": "82",
  "code": "; Eight full steps. 33H turned left gives 66H, CCH, 99H, and then 33H again\n      ORG 2000H\n      LXI SP, 3000H\n      MVI A, 80H\n      OUT 83H         ; all ports are outputs\n      MVI A, 33H      ; coils 1 and 2 (only the low 4 bits are used)\n      OUT 82H\n      MVI D, 08H      ; eight steps\nNEXT: RLC             ; the next pair of coils\n      OUT 82H\n      CALL DELAY      ; a real motor needs a few milliseconds\n      DCR D\n      JNZ NEXT\n      HLT\n\nDELAY: MVI C, 05H\nWAIT: DCR C\n      JNZ WAIT\n      RET\n"
 },
 {
  "id": "x85-interrupt",
  "group": "8085 programs",
  "name": "8085: count key presses with RST 7.5",
  "cpu": "8085",
  "note": "Run it: the processor waits at HLT. Then press RST 7.5 in the Ports tab, and press Step or Run. The lamps count in binary.",
  "try": "Change the mask to 0CH. RST 7.5 is now blocked. Why?",
  "viva": [
   "Where does the 8085 go for RST 7.5?",
   "To the fixed address 003CH. 7.5 x 8 = 60, which is 3CH."
  ],
  "press": "RST 7.5",
  "code": "; Each press of RST 7.5 adds 1 to the lamps\n      ORG 003CH       ; RST 7.5 always comes here\n      JMP PRESS\n\n      ORG 2000H\nSTART: LXI SP, 3000H\n      MVI A, 80H\n      OUT 83H         ; port A is an output\n      MVI B, 00H      ; the count\n      MVI A, 0BH      ; 0000 1011: RST 7.5 is allowed, 6.5 and 5.5 are not\n      SIM\n      EI              ; allow interrupts\nWAIT: HLT             ; sleep until an interrupt comes\n      JMP WAIT\n\nPRESS: INR B          ; one more press\n      MOV A, B\n      OUT 80H         ; show it\n      EI              ; allow the next one\n      RET\n      END START\n"
 }
];
