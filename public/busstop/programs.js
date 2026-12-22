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
 }
];
