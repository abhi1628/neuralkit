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
 },
 {
  "id": "x85-anyzero",
  "group": "8085 programs",
  "name": "8085: is any bit 0?",
  "cpu": "8085",
  "note": "Only FFH has no 0. So one comparison answers the question for all eight bits.",
  "try": "Write 0FFH at address 2000H and run it again.",
  "viva": [
   "Which instruction could replace CPI 0FFH?",
   "INR A. FFH + 1 gives 00, and the zero flag is set."
  ],
  "in": "BYTE=0..255",
  "out": "ANS",
  "expect": "ANS=0",
  "code": "; 2001H = 00 if the byte at 2000H has a 0 in any bit, otherwise FF\n      ORG 2100H\n      LDA BYTE        ; the byte at 2000H\n      CPI 0FFH        ; all eight bits 1?\n      MVI A, 00H      ; MVI doesn't change the flags\n      JNZ SAVE        ; no: at least one bit is 0\n      MVI A, 0FFH     ; yes\nSAVE: STA ANS\n      HLT\n\n      ORG 2000H\nBYTE: DB 0F7H\nANS:  DB 0\n"
 },
 {
  "id": "x85-load",
  "group": "8085 programs",
  "name": "8085: load C, D, E and A from three bytes",
  "cpu": "8085",
  "note": "HL walks through the memory. A gets the byte at 2001H, the same as D.",
  "try": "Load the same registers with LDA and MOV. Which way is shorter?",
  "viva": [
   "Why is HL called the memory pointer?",
   "M in an instruction always means the byte at the address in HL."
  ],
  "expect": "A=34",
  "code": "; C = (2000H), D = (2001H), E = (2002H), A = (2001H)\n      ORG 2100H\n      LXI H, 2000H    ; HL points to the first byte\n      MOV C, M\n      INX H\n      MOV D, M\n      INX H\n      MOV E, M\n      LDA 2001H       ; A directly from its address\n      HLT\n\n      ORG 2000H\nLIST: DB 11H, 22H, 33H\n"
 },
 {
  "id": "x85-increase",
  "group": "8085 programs",
  "name": "8085: add 1 to each of sixteen bytes",
  "cpu": "8085",
  "note": "INR M changes the byte in memory without going through a register.",
  "try": "Make the last byte 0FFH. What does it become?",
  "viva": [
   "Which flag does INR not change?",
   "The carry flag. All others follow the result."
  ],
  "out": "LIST",
  "in": "LIST=0..255",
  "expect": "LIST=2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17",
  "code": "; Sixteen bytes from 2000H on, each becomes 1 larger\n      ORG 2100H\n      LXI H, LIST\n      MVI C, 10H      ; 16 bytes\nNEXT: INR M           ; add 1 in memory\n      INX H\n      DCR C\n      JNZ NEXT\n      HLT\n\n      ORG 2000H\nLIST: DB 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16\n"
 },
 {
  "id": "x85-ten",
  "group": "8085 programs",
  "name": "8085: add ten bytes, store at 300AH",
  "cpu": "8085",
  "note": "The sum of ten bytes can need two. The low byte goes to 300AH and the carry to 300BH.",
  "try": "Put ten times 0FFH there. The answer is 9F6H.",
  "viva": [
   "How large can the sum of ten bytes be?",
   "10 x 255 = 2550, which is 9F6H, so two bytes are enough."
  ],
  "in": "LIST=0..255",
  "out": "SUM",
  "expect": "SUM=550",
  "code": "; Ten bytes at 3000H to 3009H, the sum at 300AH and 300BH\n      ORG 2100H\n      LXI H, LIST\n      MVI C, 0AH      ; ten numbers\n      XRA A           ; A = 0\n      MOV D, A        ; D counts the carries\nNEXT: ADD M\n      JNC SKIP\n      INR D\nSKIP: INX H\n      DCR C\n      JNZ NEXT\n      MOV L, A        ; HL = the whole sum\n      MOV H, D\n      SHLD SUM        ; low byte first\n      HLT\n\n      ORG 3000H\nLIST: DB 10, 20, 30, 40, 50, 60, 70, 80, 90, 100\nSUM:  DW 0\n"
 },
 {
  "id": "x51-first",
  "group": "8051 programs",
  "name": "8051: your first program",
  "cpu": "8051",
  "note": "A gets 5, then 3 is added, and A becomes 8. Press Step and watch A.",
  "try": "Remove the # from MOV A, #5. Now A gets the byte at RAM address 05H, and not the number 5.",
  "viva": [
   "What does the # mean in MOV A, #5?",
   "It says that 5 is the number itself. Without #, the 5 would be an address in RAM."
  ],
  "expect": "A=8",
  "code": "; The smallest useful 8051 program: 5 + 3\n      ORG 0000H       ; the 8051 always starts at address 0\n      MOV A, #5       ; put the number 5 in A\n      ADD A, #3       ; A = A + 3\nHERE: SJMP HERE       ; stop: jump to yourself for ever\n      END\n"
 },
 {
  "id": "x51-modes",
  "group": "8051 programs",
  "name": "8051: five ways to say where the data is",
  "cpu": "8051",
  "note": "The same number 25H reaches A in five different ways.",
  "try": "Change R0 to point to 41H and put another number there first.",
  "viva": [
   "Which registers can be used as pointers to internal RAM?",
   "Only R0 and R1, written @R0 and @R1. DPTR points to program memory and external memory."
  ],
  "expect": "A=37",
  "code": "; Five addressing modes, one after another\n      ORG 0000H\n      MOV A, #25H     ; immediate: the number is in the instruction\n      MOV 40H, A      ; direct: 40H is an address in RAM\n      CLR A\n      MOV A, 40H      ; direct again, now reading\n      MOV R3, A\n      CLR A\n      MOV A, R3       ; register: from R3\n      MOV R0, #40H    ; R0 holds an address\n      CLR A\n      MOV A, @R0      ; register indirect: the byte R0 points to\n      MOV DPTR, #TAB  ; DPTR = address of the table\n      CLR A\n      MOVC A, @A+DPTR ; indexed: a byte from program memory\nHERE: SJMP HERE\n\nTAB:  DB 25H\n      END\n"
 },
 {
  "id": "x51-add",
  "group": "8051 programs",
  "name": "8051: add two numbers, with the carry",
  "cpu": "8051",
  "note": "The sum of two bytes can need 9 bits. The carry goes into the second byte of the answer.",
  "try": "Click CY after ADD and read why it is 1.",
  "viva": [
   "How do you keep the carry in RAM?",
   "Clear A and write ADDC A, #0 or RLC A. Both bring the carry into A, and then MOV stores it."
  ],
  "ram": "NUM1=200 NUM2=100",
  "in": "NUM1=0..255 NUM2=0..255",
  "out": "SUML SUMH",
  "expect": "SUML=44 SUMH=1",
  "code": "; SUMH SUML = NUM1 + NUM2. The two numbers are already in RAM.\nNUM1  DATA 30H        ; names for places in internal RAM\nNUM2  DATA 31H\nSUML  DATA 32H\nSUMH  DATA 33H\n\n      ORG 0000H\n      MOV A, NUM1     ; A = first number\n      ADD A, NUM2     ; A = A + second number\n      MOV SUML, A     ; low byte of the sum\n      CLR A           ; A = 0, and CY stays as it is\n      ADDC A, #0      ; A = 0 + 0 + carry\n      MOV SUMH, A     ; high byte of the sum\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-sub",
  "group": "8051 programs",
  "name": "8051: subtract, and find the difference",
  "cpu": "8051",
  "note": "The 8051 has only SUBB, which also subtracts the carry. So the carry must be cleared first.",
  "try": "Delete CLR C and put SETB C in its place. The answer is wrong by 1.",
  "viva": [
   "Why is CLR C written before SUBB?",
   "SUBB computes A - number - CY. An old carry of 1 would make the answer 1 too small."
  ],
  "ram": "NUM1=30 NUM2=75",
  "in": "NUM1=0..255 NUM2=0..255",
  "out": "DIFF",
  "expect": "DIFF=45",
  "code": "; DIFF = the distance between NUM1 and NUM2, never negative\nNUM1  DATA 30H\nNUM2  DATA 31H\nDIFF  DATA 32H\n\n      ORG 0000H\n      MOV A, NUM1\n      CLR C           ; SUBB also subtracts CY, so clear it\n      SUBB A, NUM2    ; A = NUM1 - NUM2\n      JNC SAVE        ; no borrow? then A is the answer\n      CPL A           ; it was negative: flip all bits\n      INC A           ; and add 1 (two's complement)\nSAVE: MOV DIFF, A\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-add16",
  "group": "8051 programs",
  "name": "8051: add two 16-bit numbers",
  "cpu": "8051",
  "note": "ADD does the low bytes and ADDC the high bytes, so the carry travels between them.",
  "try": "Use ADD for the high bytes too, and try 00FFH + 0001H.",
  "viva": [
   "What is the difference between ADD and ADDC?",
   "ADDC also adds the carry flag. It is used for every byte after the first one."
  ],
  "ram": "XL=210 XH=4 YL=100 YH=1",
  "in": "XL=0..255 XH=0..255 YL=0..255 YH=0..255",
  "out": "ZL ZH CARRY",
  "expect": "ZL=54 ZH=6 CARRY=0",
  "code": "; CARRY ZH ZL = XH XL + YH YL\nXL    DATA 30H\nXH    DATA 31H\nYL    DATA 32H\nYH    DATA 33H\nZL    DATA 34H\nZH    DATA 35H\nCARRY DATA 36H\n\n      ORG 0000H\n      MOV A, XL\n      ADD A, YL       ; low bytes first\n      MOV ZL, A\n      MOV A, XH\n      ADDC A, YH      ; high bytes, with the carry of the low ones\n      MOV ZH, A\n      CLR A\n      RLC A           ; bring the last carry into A\n      MOV CARRY, A\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-muldiv",
  "group": "8051 programs",
  "name": "8051: multiply and divide",
  "cpu": "8051",
  "note": "MUL AB and DIV AB are single instructions, but they always use A and B.",
  "try": "Divide by 0 and look at the OV flag.",
  "viva": [
   "Where is the product after MUL AB?",
   "The low byte is in A and the high byte in B. OV is 1 if the product is more than 255."
  ],
  "ram": "X=200 Y=7",
  "in": "X=0..255 Y=1..255",
  "out": "PLOW PHIGH QUO REM",
  "expect": "PLOW=120 PHIGH=5 QUO=28 REM=4",
  "code": "; X * Y in two bytes, and X / Y with its remainder\nX     DATA 30H\nY     DATA 31H\nPLOW  DATA 32H\nPHIGH DATA 33H\nQUO   DATA 34H\nREM   DATA 35H\n\n      ORG 0000H\n      MOV A, X\n      MOV B, Y\n      MUL AB          ; B A = A x B\n      MOV PLOW, A\n      MOV PHIGH, B\n      MOV A, X\n      MOV B, Y\n      DIV AB          ; A = quotient, B = remainder\n      MOV QUO, A\n      MOV REM, B\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-bcd",
  "group": "8051 programs",
  "name": "8051: decimal addition with DA A",
  "cpu": "8051",
  "note": "48 + 35 = 83 in decimal digits. ADD gives 7DH, and DA A turns it into 83H.",
  "try": "Leave out DA A and compare the answers.",
  "viva": [
   "When does DA A work correctly?",
   "Only straight after ADD or ADDC with two BCD numbers."
  ],
  "ram": "NUM1=72 NUM2=53",
  "out": "SUM",
  "expect": "SUM=131",
  "code": "; Each byte holds two decimal digits: 48H means 48\nNUM1  DATA 30H        ; 48H\nNUM2  DATA 31H        ; 35H\nSUM   DATA 32H\n\n      ORG 0000H\n      MOV A, NUM1\n      ADD A, NUM2     ; a binary addition: 7DH\n      DA A            ; corrected to decimal digits: 83H\n      MOV SUM, A\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-digits",
  "group": "8051 programs",
  "name": "8051: split a byte into decimal digits",
  "cpu": "8051",
  "note": "Dividing by 100 and then by 10 gives hundreds, tens and ones.",
  "try": "Divide by 16 instead of 10 to get the hex digits.",
  "viva": [
   "Why is DIV AB useful for a display?",
   "Its remainder is the last decimal digit, so two divisions give the three digits of a byte."
  ],
  "ram": "NUM=237",
  "in": "NUM=0..255",
  "out": "HUND TENS ONES",
  "expect": "HUND=2 TENS=3 ONES=7",
  "code": "; NUM = 237 becomes 2, 3 and 7\nNUM   DATA 30H\nHUND  DATA 31H\nTENS  DATA 32H\nONES  DATA 33H\n\n      ORG 0000H\n      MOV A, NUM\n      MOV B, #100\n      DIV AB          ; A = hundreds, B = the rest\n      MOV HUND, A\n      MOV A, B\n      MOV B, #10\n      DIV AB          ; A = tens, B = ones\n      MOV TENS, A\n      MOV ONES, B\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-logic",
  "group": "8051 programs",
  "name": "8051: AND, OR and XOR with a mask",
  "cpu": "8051",
  "note": "ANL clears bits, ORL sets bits and XRL turns bits round.",
  "try": "Change the masks so that only bit 7 is touched.",
  "viva": [
   "Which instruction makes some bits 0 and leaves the others alone?",
   "ANL with a mask that has 0 in those places."
  ],
  "ram": "X=182",
  "in": "X=0..255",
  "out": "LOW4 HIGHON FLIP",
  "expect": "LOW4=6 HIGHON=246 FLIP=73",
  "code": "; X = 10110110\nX      DATA 30H\nLOW4   DATA 31H\nHIGHON DATA 32H\nFLIP   DATA 33H\n\n      ORG 0000H\n      MOV A, X\n      ANL A, #0FH     ; keep only bits 0 to 3\n      MOV LOW4, A\n      MOV A, X\n      ORL A, #0F0H    ; make bits 4 to 7 all 1\n      MOV HIGHON, A\n      MOV A, X\n      XRL A, #0FFH    ; turn every bit round\n      MOV FLIP, A\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-ones",
  "group": "8051 programs",
  "name": "8051: count the 1 bits in a byte",
  "cpu": "8051",
  "note": "RLC pushes the bits out into CY one by one, and each 1 is counted.",
  "try": "Count the zeros by changing JNC to JC.",
  "viva": [
   "How often must the loop run?",
   "Eight times, once for each bit. DJNZ R2 counts the rounds."
  ],
  "ram": "NUM=182",
  "in": "NUM=0..255",
  "out": "ONES",
  "expect": "ONES=5",
  "code": "; How many bits of NUM are 1?\nNUM   DATA 30H\nONES  DATA 31H\n\n      ORG 0000H\n      MOV R2, #8      ; eight bits to look at\n      MOV R3, #0      ; counts the ones\n      MOV A, NUM\nNEXT: RLC A           ; the top bit moves into CY\n      JNC SKIP        ; it was 0\n      INC R3          ; it was 1: count it\nSKIP: DJNZ R2, NEXT   ; R2 = R2 - 1, and again until it is 0\n      MOV ONES, R3\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-bits",
  "group": "8051 programs",
  "name": "8051: work with single bits",
  "cpu": "8051",
  "note": "The 8051 can set, clear, test and combine single bits. RAM 20H to 2FH has 128 of them.",
  "try": "Click bit names in RAM 20H and see how the byte changes with them.",
  "viva": [
   "Which part of internal RAM is bit-addressable?",
   "20H to 2FH, which gives the bit addresses 00H to 7FH."
  ],
  "ram": "INPUT=3",
  "in": "INPUT=0..255",
  "out": "ANSWER",
  "expect": "ANSWER=1",
  "code": "; Y = A AND B AND NOT C, with one instruction for each gate\nINPUT  DATA 20H       ; bit 0 is A, bit 1 is B, bit 2 is C\nANSWER DATA 30H\nA0     BIT INPUT.0\nB0     BIT INPUT.1\nC0     BIT INPUT.2\n\n      ORG 0000H\n      MOV C, A0       ; CY = A\n      ANL C, B0       ; CY = A AND B\n      ANL C, /C0      ; CY = A AND B AND NOT C\n      CLR A\n      RLC A           ; the carry becomes bit 0 of A\n      MOV ANSWER, A\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-larger",
  "group": "8051 programs",
  "name": "8051: which number is larger?",
  "cpu": "8051",
  "note": "CJNE compares two numbers. It jumps if they differ, and sets CY if the first is smaller.",
  "try": "Find the smaller number by changing JNC to JC.",
  "viva": [
   "What does CJNE do to the carry flag?",
   "CY becomes 1 if the first number is smaller than the second, and 0 otherwise."
  ],
  "ram": "NUM1=45 NUM2=73",
  "in": "NUM1=0..255 NUM2=0..255",
  "out": "BIG",
  "expect": "BIG=73",
  "code": "; BIG = the larger of the two numbers\nNUM1  DATA 30H\nNUM2  DATA 31H\nBIG   DATA 32H\n\n      ORG 0000H\n      MOV A, NUM1\n      CJNE A, NUM2, DIFF ; compare, and jump if they differ\nDIFF: JNC SAVE        ; CY = 0: A is not smaller, so keep it\n      MOV A, NUM2     ; A was smaller: take the other one\nSAVE: MOV BIG, A\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-sum",
  "group": "8051 programs",
  "name": "8051: add a list of numbers",
  "cpu": "8051",
  "note": "R0 walks through the list, and the carries are counted in a second byte.",
  "try": "Put your own five numbers into RAM in the Memory tab and run it again.",
  "viva": [
   "Why is @R0 used and not 30H?",
   "The address must change in every round. R0 can be increased with INC R0, but an address inside an instruction can't."
  ],
  "ram": "N1=90 N2=80 N3=70 N4=60 N5=50",
  "in": "N1=0..255 N2=0..255 N3=0..255 N4=0..255 N5=0..255",
  "out": "SUML SUMH",
  "expect": "SUML=94 SUMH=1",
  "code": "; Adds the five bytes at 40H to 44H\nN1    DATA 40H\nN2    DATA 41H\nN3    DATA 42H\nN4    DATA 43H\nN5    DATA 44H\nSUML  DATA 50H\nSUMH  DATA 51H\n\n      ORG 0000H\n      MOV R0, #40H    ; R0 points to the first number\n      MOV R2, #5      ; five numbers\n      CLR A\n      MOV SUMH, A     ; counts the carries\nNEXT: ADD A, @R0      ; add the number R0 points to\n      JNC SKIP\n      INC SUMH        ; the sum went past 255\nSKIP: INC R0          ; point to the next number\n      DJNZ R2, NEXT\n      MOV SUML, A\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-largest",
  "group": "8051 programs",
  "name": "8051: the largest number in a list",
  "cpu": "8051",
  "note": "A holds the best number so far. Each number is compared with it.",
  "try": "Find the smallest number with one change.",
  "viva": [
   "How is a list compared when CJNE can't take A and @R0?",
   "The byte is first copied to RAM or B, and then CJNE A, address, label is used."
  ],
  "ram": "N1=34 N2=190 N3=12 N4=201 N5=77 N6=8",
  "in": "N1=0..255 N2=0..255 N3=0..255 N4=0..255 N5=0..255 N6=0..255",
  "out": "BIG",
  "expect": "BIG=201",
  "code": "; The largest of the six bytes at 40H to 45H\nN1    DATA 40H\nN2    DATA 41H\nN3    DATA 42H\nN4    DATA 43H\nN5    DATA 44H\nN6    DATA 45H\nBIG   DATA 50H\n\n      ORG 0000H\n      MOV R0, #40H    ; R0 points to the list\n      MOV R2, #6      ; six numbers\n      CLR A           ; the largest so far\nNEXT: MOV B, @R0      ; B = the next number\n      CJNE A, B, DIFF ; compare A with it\nDIFF: JNC KEEP        ; A is not smaller: keep it\n      MOV A, B        ; a new largest number\nKEEP: INC R0\n      DJNZ R2, NEXT\n      MOV BIG, A\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-block",
  "group": "8051 programs",
  "name": "8051: copy a table from program memory to RAM",
  "cpu": "8051",
  "note": "MOVC reads the table with DPTR, and @R0 writes it into RAM.",
  "try": "Make the table longer. Which line must also change?",
  "viva": [
   "Why can't the program write into the table?",
   "It is in program memory, which the 8051 can only read. Values that change belong in RAM."
  ],
  "out": "PLACE",
  "expect": "PLACE=17",
  "code": "; Copies five bytes from the table to RAM 40H to 44H\nPLACE DATA 40H\n\n      ORG 0000H\n      MOV DPTR, #TAB  ; DPTR points to the table\n      MOV R0, #40H    ; R0 points to RAM\n      MOV R2, #5      ; five bytes\nNEXT: CLR A\n      MOVC A, @A+DPTR ; A = byte from program memory\n      MOV @R0, A      ; store it in RAM\n      INC DPTR\n      INC R0\n      DJNZ R2, NEXT\nSTOP: SJMP STOP\n\nTAB:  DB 11H, 22H, 33H, 44H, 55H\n      END\n"
 },
 {
  "id": "x51-external",
  "group": "8051 programs",
  "name": "8051: external memory with MOVX",
  "cpu": "8051",
  "note": "Ten bytes from external memory at 2000H are copied to 3000H.",
  "try": "Watch the bus map. DPTR gives the address for every MOVX.",
  "viva": [
   "Which instruction reaches external data memory?",
   "MOVX, with DPTR for a 16-bit address or with R0 or R1 for an 8-bit address."
  ],
  "out": "LAST",
  "expect": "LAST=9",
  "code": "; Fills 2000H to 2009H with 0 to 9, then copies them to 3000H\nLAST  XDATA 3009H\n\n      ORG 0000H\n      MOV DPTR, #2000H\n      CLR A\nFILL: MOVX @DPTR, A   ; write to external memory\n      INC DPTR\n      INC A\n      CJNE A, #10, FILL\n\n      MOV R7, #0      ; the low byte of both addresses\nCOPY: MOV DPH, #20H   ; from 20xxH\n      MOV DPL, R7\n      MOVX A, @DPTR\n      MOV DPH, #30H   ; to 30xxH\n      MOVX @DPTR, A\n      INC R7\n      CJNE R7, #10, COPY\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-sort",
  "group": "8051 programs",
  "name": "8051: sort a list in ascending order",
  "cpu": "8051",
  "note": "Neighbours in the wrong order change places with XCH. After five rounds the list is in order.",
  "try": "Sort in descending order by changing JC to JNC.",
  "viva": [
   "What is this method called?",
   "Bubble sort. The largest number moves to the end in every round."
  ],
  "ram": "N1=90 N2=12 N3=200 N4=45 N5=3 N6=120",
  "in": "N1=0..255 N2=0..255 N3=0..255 N4=0..255 N5=0..255 N6=0..255",
  "out": "N1 N2 N3 N4 N5 N6",
  "expect": "N1=3 N2=12 N3=45 N4=90 N5=120 N6=200",
  "code": "; Sorts the six bytes at 40H to 45H\nN1    DATA 40H\nN2    DATA 41H\nN3    DATA 42H\nN4    DATA 43H\nN5    DATA 44H\nN6    DATA 45H\n\n      ORG 0000H\n      MOV R3, #5      ; five rounds for six numbers\nLOOP: MOV R0, #40H    ; start of the list\n      MOV R2, #5      ; five pairs of neighbours\nPAIR: MOV A, @R0      ; A = left number\n      INC R0\n      MOV B, @R0      ; B = right number\n      CJNE A, B, DIFF\nDIFF: JC GOOD         ; left is smaller: nothing to do\n      XCH A, @R0      ; the left number goes to the right place\n      DEC R0\n      MOV @R0, A      ; and the right number to the left place\n      INC R0\nGOOD: DJNZ R2, PAIR\n      DJNZ R3, LOOP\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-stack",
  "group": "8051 programs",
  "name": "8051: PUSH, POP and the stack",
  "cpu": "8051",
  "note": "The stack begins at 08H and grows upwards. The two values come back in the opposite order.",
  "try": "Move the stack with MOV SP, #5FH as the first line, and look at the Stack tab.",
  "viva": [
   "Which address is used by the first PUSH after a reset?",
   "08H. SP starts at 07H, and PUSH adds 1 before it stores."
  ],
  "ram": "X=17 Y=99",
  "in": "X=0..255 Y=0..255",
  "out": "X Y",
  "expect": "X=99 Y=17",
  "code": "; X and Y change places with the help of the stack\nX     DATA 30H\nY     DATA 31H\n\n      ORG 0000H\n      PUSH X          ; SP = SP + 1, then store\n      PUSH Y\n      POP X           ; the last one in is the first one out\n      POP Y\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-banks",
  "group": "8051 programs",
  "name": "8051: four banks of registers",
  "cpu": "8051",
  "note": "RS1 and RS0 choose which eight bytes of RAM are called R0 to R7.",
  "try": "Choose bank 3 with MOV PSW, #18H. Where is R0 now?",
  "viva": [
   "Why are there four register banks?",
   "A subroutine or an interrupt can switch to its own bank and leave the registers of the main program untouched."
  ],
  "out": "SEEN",
  "expect": "SEEN=22",
  "code": "; R0 of bank 0 and R0 of bank 1 are different places\nSEEN  DATA 30H\n\n      ORG 0000H\n      MOV R0, #11     ; bank 0: this is RAM 00H\n      SETB RS0        ; choose bank 1\n      MOV R0, #22     ; now R0 is RAM 08H\n      CLR RS0         ; back to bank 0\n      MOV A, 08H      ; look at the other R0 by its address\n      MOV SEEN, A\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-call",
  "group": "8051 programs",
  "name": "8051: a subroutine with LCALL and RET",
  "cpu": "8051",
  "note": "SQUARE is used twice. The stack remembers where to go back to.",
  "try": "Step into the subroutine and open the Stack tab.",
  "viva": [
   "How many bytes does LCALL put on the stack?",
   "Two: the return address, low byte first."
  ],
  "ram": "X=7 Y=12",
  "in": "X=0..15 Y=0..15",
  "out": "SX SY",
  "expect": "SX=49 SY=144",
  "code": "; SX = X squared, SY = Y squared\nX     DATA 30H\nY     DATA 31H\nSX    DATA 32H\nSY    DATA 33H\n\n      ORG 0000H\n      MOV SP, #5FH    ; move the stack away from the registers\n      MOV A, X\n      LCALL SQUARE\n      MOV SX, A\n      MOV A, Y\n      LCALL SQUARE\n      MOV SY, A\nSTOP: SJMP STOP\n\n; A = A x A. Answers up to 255.\nSQUARE:\n      MOV B, A\n      MUL AB\n      RET\n      END\n"
 },
 {
  "id": "x51-table",
  "group": "8051 programs",
  "name": "8051: squares from a look-up table",
  "cpu": "8051",
  "note": "The answer isn't computed. It is read from a table in program memory.",
  "try": "Make a table of cubes for 0 to 6.",
  "viva": [
   "What does MOVC A, @A+DPTR do?",
   "It adds A to DPTR and reads that byte from program memory into A."
  ],
  "ram": "X=9",
  "in": "X=0..15",
  "out": "SQ",
  "expect": "SQ=81",
  "code": "; SQ = X squared, for X from 0 to 15\nX     DATA 30H\nSQ    DATA 31H\n\n      ORG 0000H\n      MOV DPTR, #TAB  ; start of the table\n      MOV A, X        ; which entry?\n      MOVC A, @A+DPTR ; read it\n      MOV SQ, A\nSTOP: SJMP STOP\n\nTAB:  DB 0, 1, 4, 9, 16, 25, 36, 49\n      DB 64, 81, 100, 121, 144, 169, 196, 225\n      END\n"
 },
 {
  "id": "x51-ascii",
  "group": "8051 programs",
  "name": "8051: packed BCD to two ASCII letters",
  "cpu": "8051",
  "note": "29H becomes the letters 2 and 9, ready for a display or the serial port.",
  "try": "Turn two ASCII letters back into one BCD byte with SWAP and ORL.",
  "viva": [
   "Why is 30H added to a digit?",
   "The ASCII codes of the digits 0 to 9 are 30H to 39H."
  ],
  "ram": "BCD=41",
  "out": "HI LO",
  "expect": "HI=50 LO=57",
  "code": "; BCD = 29H gives HI = '2' and LO = '9'\nBCD   DATA 30H\nHI    DATA 31H\nLO    DATA 32H\n\n      ORG 0000H\n      MOV A, BCD\n      ANL A, #0FH     ; the right digit\n      ORL A, #30H     ; make it ASCII\n      MOV LO, A\n      MOV A, BCD\n      SWAP A          ; the left digit comes to the right\n      ANL A, #0FH\n      ORL A, #30H\n      MOV HI, A\nSTOP: SJMP STOP\n      END\n"
 },
 {
  "id": "x51-blink",
  "group": "8051 timers, serial port and devices",
  "name": "8051: blink the lamps on P1",
  "cpu": "8051",
  "note": "Press Run. The program never ends, so it runs live at the real speed of the chip.",
  "try": "Change 5 to 10 in the delay. The lamps blink half as fast.",
  "viva": [
   "How long is one machine cycle at 12 MHz?",
   "12 clock periods, which is 1 microsecond."
  ],
  "ports": "90",
  "code": "; All eight lamps on P1 change every half second\n      ORG 0000H\n      MOV A, #55H     ; 01010101: every second lamp\nAGAIN: MOV P1, A\n      LCALL HALF\n      CPL A           ; the other lamps\n      SJMP AGAIN\n\n; about half a second at 12 MHz: 5 x 200 x 250 x 2 microseconds\nHALF: MOV R5, #5\nH1:   MOV R6, #200\nH2:   MOV R7, #250\nH3:   DJNZ R7, H3     ; 2 microseconds each\n      DJNZ R6, H2\n      DJNZ R5, H1\n      RET\n      END\n"
 },
 {
  "id": "x51-running",
  "group": "8051 timers, serial port and devices",
  "name": "8051: a running light",
  "cpu": "8051",
  "note": "RL A moves the single lit lamp one place to the left.",
  "try": "Use RR A and start with 80H.",
  "viva": [
   "What is the difference between RL and RLC?",
   "RL turns the 8 bits of A in a circle. RLC puts CY into the circle, so 9 bits turn."
  ],
  "ports": "90",
  "code": "; One lamp runs from P1.0 to P1.7 and starts again\n      ORG 0000H\n      MOV A, #01H     ; only lamp 0\nAGAIN: MOV P1, A\n      LCALL WAIT\n      RL A            ; the next lamp\n      SJMP AGAIN\n\nWAIT: MOV R6, #200    ; about 0.1 second\nW1:   MOV R7, #250\nW2:   DJNZ R7, W2\n      DJNZ R6, W1\n      RET\n      END\n"
 },
 {
  "id": "x51-switch",
  "group": "8051 timers, serial port and devices",
  "name": "8051: read switches, switch lamps",
  "cpu": "8051",
  "note": "The switches on P1 decide which lamps on P2 are lit. Press Run, then click the switches.",
  "try": "Make the lamps show the opposite of the switches with CPL A.",
  "viva": [
   "What must be done before a port is used as an input?",
   "Write 1s to it. A 0 in the latch would pull the pin low for ever."
  ],
  "press": "1",
  "ports": "A0",
  "in": "P1=0..255",
  "code": "; P2 always shows the switches on P1\n      ORG 0000H\n      MOV P1, #0FFH   ; 1s make P1 an input\nAGAIN: MOV A, P1      ; read the switches\n      MOV P2, A       ; show them\n      SJMP AGAIN\n      END\n"
 },
 {
  "id": "x51-seven",
  "group": "8051 timers, serial port and devices",
  "name": "8051: count on a 7-segment display",
  "cpu": "8051",
  "note": "A table turns each digit into its segments. The display on P1 counts from 0 to 9.",
  "try": "Let it count down.",
  "viva": [
   "What is the pattern for 7 on a common cathode display?",
   "Segments a, b and c, so 00000111B or 07H."
  ],
  "dev": "seg",
  "ports": "90",
  "code": "; Segments a to g on P1.0 to P1.6, a 1 lights a segment\n      ORG 0000H\n      MOV DPTR, #SEG\nSTART: MOV R2, #0     ; the digit\nSHOW: MOV A, R2\n      MOVC A, @A+DPTR ; its pattern\n      MOV P1, A\n      LCALL HALF\n      INC R2\n      CJNE R2, #10, SHOW\n      SJMP START\n\nHALF: MOV R5, #5\nH1:   MOV R6, #200\nH2:   MOV R7, #250\nH3:   DJNZ R7, H3\n      DJNZ R6, H2\n      DJNZ R5, H1\n      RET\n\nSEG:  DB 3FH, 06H, 5BH, 4FH, 66H, 6DH, 7DH, 07H, 7FH, 6FH\n      END\n"
 },
 {
  "id": "x51-four",
  "group": "8051 timers, serial port and devices",
  "name": "8051: four digits on one port",
  "cpu": "8051",
  "note": "Only one digit is on at a time, but they change so fast that the eye sees 2026.",
  "try": "Make DELAY much longer, or choose the 1/100 speed, and watch the digits take turns.",
  "viva": [
   "Why are the displays multiplexed?",
   "Four digits need 32 lines on their own. Shared segments and four select lines need only 12."
  ],
  "dev": "seg4",
  "ports": "90",
  "code": "; Segments on P1, and P2.0 to P2.3 choose the digit\n      ORG 0000H\n      MOV DPTR, #SEG\nAGAIN: MOV R0, #40H   ; the four digits are in RAM 40H to 43H\n      MOV 40H, #2\n      MOV 41H, #0\n      MOV 42H, #2\n      MOV 43H, #6\n      MOV R3, #01H    ; select the leftmost digit\nNEXT: MOV P2, #0      ; all digits off while the pattern changes\n      MOV A, @R0\n      MOVC A, @A+DPTR\n      MOV P1, A\n      MOV A, R3\n      MOV P2, A       ; this digit on\n      LCALL DELAY\n      RL A\n      MOV R3, A\n      INC R0\n      CJNE R0, #44H, NEXT\n      SJMP AGAIN\n\nDELAY: MOV R6, #10    ; 5 milliseconds\nD1:   MOV R7, #250\nD2:   DJNZ R7, D2\n      DJNZ R6, D1\n      RET\n\nSEG:  DB 3FH, 06H, 5BH, 4FH, 66H, 6DH, 7DH, 07H, 7FH, 6FH\n      END\n"
 },
 {
  "id": "x51-timer",
  "group": "8051 timers, serial port and devices",
  "name": "8051: a square wave with timer 0",
  "cpu": "8051",
  "note": "Timer 0 counts 500 microseconds, then P1.0 changes. Look at the frequency below the pins.",
  "try": "Make it 2 kHz. The timer must then count 250.",
  "viva": [
   "Which value is loaded to count 500 in mode 1?",
   "65536 - 500 = 65036, which is FE0CH."
  ],
  "dev": "scope",
  "ports": "90",
  "code": "; About 1 kHz on P1.0. Mode 1 is a 16-bit timer.\n      ORG 0000H\n      MOV TMOD, #01H  ; timer 0 in mode 1\nAGAIN: MOV TH0, #0FEH ; 65536 - 500 = FE0CH\n      MOV TL0, #0CH\n      SETB TR0        ; start\nWAIT: JNB TF0, WAIT   ; until it overflows\n      CLR TR0         ; stop\n      CLR TF0\n      CPL P1.0        ; the other half of the wave\n      SJMP AGAIN\n      END\n"
 },
 {
  "id": "x51-reload",
  "group": "8051 timers, serial port and devices",
  "name": "8051: exact timing with automatic reload",
  "cpu": "8051",
  "note": "In mode 2, TL0 is filled again from TH0 by the hardware, so no time is lost.",
  "try": "Compare the frequency with the mode 1 program. Which one is exact?",
  "viva": [
   "Which timer mode reloads itself?",
   "Mode 2. It has only 8 bits, so it counts at most 256."
  ],
  "dev": "scope",
  "ports": "90",
  "code": "; Exactly 2 kHz on P1.0: a change every 250 microseconds\n      ORG 0000H\n      MOV TMOD, #02H  ; timer 0 in mode 2\n      MOV TH0, #6     ; 256 - 250\n      MOV TL0, #6\n      SETB TR0\nWAIT: JBC TF0, FLIP   ; overflow? clear TF0 and go\n      SJMP WAIT\nFLIP: CPL P1.0\n      SJMP WAIT\n      END\n"
 },
 {
  "id": "x51-second",
  "group": "8051 timers, serial port and devices",
  "name": "8051: seconds with a timer interrupt",
  "cpu": "8051",
  "note": "Timer 0 interrupts every 50 ms. After 20 of them, one second is over.",
  "try": "Click IE in the timers part and see which bits allow this interrupt.",
  "viva": [
   "Why is one second not possible with one timer overflow?",
   "At 12 MHz a 16-bit timer counts at most 65536 microseconds, so the program counts overflows."
  ],
  "dev": "seg",
  "ports": "90",
  "code": "; The display counts seconds. The main program does nothing.\n      ORG 0000H\n      LJMP MAIN\n      ORG 000BH       ; timer 0 interrupts come here\n      LJMP TICK\n\n      ORG 0030H\nMAIN: MOV SP, #5FH\n      MOV DPTR, #SEG\n      MOV R2, #0      ; seconds\n      MOV R3, #20     ; 20 x 50 ms\n      MOV P1, #3FH    ; show 0\n      MOV TMOD, #01H\n      MOV TH0, #3CH   ; 65536 - 50000 = 3CB0H\n      MOV TL0, #0B0H\n      MOV IE, #82H    ; EA and ET0\n      SETB TR0\nHERE: SJMP HERE       ; the interrupt does all the work\n\nTICK: MOV TH0, #3CH   ; start the next 50 ms\n      MOV TL0, #0B0H\n      DJNZ R3, BACK\n      MOV R3, #20     ; one second is over\n      INC R2\n      CJNE R2, #10, SHOW\n      MOV R2, #0\nSHOW: MOV A, R2\n      MOVC A, @A+DPTR\n      MOV P1, A\nBACK: RETI\n\nSEG:  DB 3FH, 06H, 5BH, 4FH, 66H, 6DH, 7DH, 07H, 7FH, 6FH\n      END\n"
 },
 {
  "id": "x51-counter",
  "group": "8051 timers, serial port and devices",
  "name": "8051: count pulses on pin T0",
  "cpu": "8051",
  "note": "Timer 0 as a counter. Press Run, then the Pulse button, or choose a pulse generator.",
  "try": "Choose 100 pulses in a second and watch P1 count.",
  "viva": [
   "Which bit turns a timer into a counter?",
   "C/T in TMOD. It is bit 2 for timer 0 and bit 6 for timer 1."
  ],
  "press": "1",
  "code": "; P1 shows how many pulses came on T0 (P3.4)\n      ORG 0000H\n      MOV TMOD, #06H  ; counter 0, mode 2\n      MOV TH0, #0\n      MOV TL0, #0\n      SETB P3.4       ; T0 is an input\n      SETB TR0\nSHOW: MOV A, TL0      ; read the count\n      MOV P1, A\n      SJMP SHOW\n      END\n"
 },
 {
  "id": "x51-pwm",
  "group": "8051 timers, serial port and devices",
  "name": "8051: dim a lamp with PWM",
  "cpu": "8051",
  "note": "P1.0 is on for a quarter of each period of 0.2 milliseconds. The duty cycle is shown below the pins.",
  "try": "Change ONTIME to 75.",
  "viva": [
   "What is the duty cycle?",
   "The part of each period in which the signal is 1, given in percent."
  ],
  "dev": "scope",
  "ports": "90",
  "code": "; A 25 percent duty cycle on P1.0\nONTIME EQU 25\n\n      ORG 0000H\nAGAIN: SETB P1.0\n      MOV R7, #ONTIME\nON:   DJNZ R7, ON\n      CLR P1.0\n      MOV R7, #100-ONTIME\nOFF:  DJNZ R7, OFF\n      SJMP AGAIN\n      END\n"
 },
 {
  "id": "x51-ext",
  "group": "8051 timers, serial port and devices",
  "name": "8051: count key presses with INT0",
  "cpu": "8051",
  "note": "Press Run, then the INT0 button. Each press calls the routine at 0003H.",
  "try": "Remove SETB IT0. Now a low level calls it, and not the moment of pressing.",
  "viva": [
   "Where does the 8051 go when INT0 comes?",
   "To address 0003H. Every interrupt has its own fixed address, 8 bytes apart."
  ],
  "press": "1",
  "code": "; P1 counts the presses of the button on INT0 (P3.2)\n      ORG 0000H\n      LJMP MAIN\n      ORG 0003H       ; INT0 comes here\n      INC A\n      MOV P1, A\n      RETI\n\n      ORG 0030H\nMAIN: CLR A\n      MOV P1, A       ; all lamps off\n      SETB IT0        ; react to the edge\n      MOV IE, #81H    ; EA and EX0\nHERE: SJMP HERE\n      END\n"
 },
 {
  "id": "x51-priority",
  "group": "8051 timers, serial port and devices",
  "name": "8051: an interrupt inside an interrupt",
  "cpu": "8051",
  "note": "INT0 has a long routine. INT1 has high priority, so it can interrupt that routine.",
  "try": "Remove MOV IP. Press INT0 and then INT1 at once: now INT1 has to wait.",
  "viva": [
   "Which register gives an interrupt high priority?",
   "IP. A high interrupt can stop a low one, but never the other way round."
  ],
  "press": "1",
  "code": "; INT0 lights P1 for about a second. INT1 turns P2.0 round.\n      ORG 0000H\n      LJMP MAIN\n      ORG 0003H\n      LJMP LONG\n      ORG 0013H       ; INT1 comes here\n      CPL P2.0\n      RETI\n\n      ORG 0030H\nMAIN: MOV SP, #5FH\n      MOV P1, #0\n      MOV P2, #0\n      SETB IT0\n      SETB IT1\n      MOV IP, #04H    ; PX1: INT1 is more important\n      MOV IE, #85H    ; EA, EX1 and EX0\nHERE: SJMP HERE\n\nLONG: MOV P1, #0FFH\n      MOV R5, #10\nL1:   MOV R6, #200\nL2:   MOV R7, #250\nL3:   DJNZ R7, L3\n      DJNZ R6, L2\n      DJNZ R5, L1\n      MOV P1, #0\n      RETI\n      END\n"
 },
 {
  "id": "x51-send",
  "group": "8051 timers, serial port and devices",
  "name": "8051: send HELLO through the serial port",
  "cpu": "8051",
  "note": "Each letter goes into SBUF, and TI says when it has left. Look at the serial window.",
  "try": "Choose the 12 MHz crystal in the Ports tab and read what happens to the baud rate.",
  "viva": [
   "Which value of TH1 gives 9600 baud?",
   "FDH (-3) with a crystal of 11.0592 MHz, because 28800 / 3 = 9600."
  ],
  "mhz": "11.0592",
  "screen": "HELLO",
  "code": "; 9600 baud, 8 data bits, 1 stop bit\n      ORG 0000H\n      MOV TMOD, #20H  ; timer 1 in mode 2 makes the baud rate\n      MOV TH1, #0FDH  ; 9600 baud at 11.0592 MHz\n      MOV SCON, #50H  ; serial mode 1, receiver on\n      SETB TR1\n      MOV DPTR, #TEXT\nNEXT: CLR A\n      MOVC A, @A+DPTR ; the next letter\n      JZ STOP         ; 0 marks the end\n      MOV SBUF, A     ; send it\nWAIT: JNB TI, WAIT    ; until it has gone\n      CLR TI\n      INC DPTR\n      SJMP NEXT\nSTOP: SJMP STOP\n\nTEXT: DB 'HELLO', 0\n      END\n"
 },
 {
  "id": "x51-echo",
  "group": "8051 timers, serial port and devices",
  "name": "8051: receive a letter and send it back",
  "cpu": "8051",
  "note": "Press Run and type in the serial window. Small letters come back as capitals.",
  "try": "Send every letter twice.",
  "viva": [
   "What does RI = 1 mean?",
   "A whole byte has arrived in SBUF. The program must clear RI itself."
  ],
  "mhz": "11.0592",
  "press": "1",
  "code": "; Waits for a letter, makes it a capital and sends it back\n      ORG 0000H\n      MOV TMOD, #20H\n      MOV TH1, #0FDH  ; 9600 baud\n      MOV SCON, #50H\n      SETB TR1\nWAIT: JNB RI, WAIT    ; until a letter has come\n      MOV A, SBUF\n      CLR RI\n      CJNE A, #'a', CMP1\nCMP1: JC SEND         ; before 'a': not a small letter\n      CJNE A, #'z'+1, CMP2\nCMP2: JNC SEND        ; after 'z'\n      ANL A, #0DFH    ; bit 5 to 0 makes it a capital\nSEND: MOV SBUF, A\nOUT1: JNB TI, OUT1\n      CLR TI\n      SJMP WAIT\n      END\n"
 },
 {
  "id": "x51-lcd",
  "group": "8051 timers, serial port and devices",
  "name": "8051: write on a 16 x 2 LCD",
  "cpu": "8051",
  "note": "Commands go in with RS = 0 and letters with RS = 1. A pulse on E makes the display read P1.",
  "try": "Write your own name in the second line.",
  "viva": [
   "What does the command 0C0H do?",
   "It moves the cursor to the start of the second line."
  ],
  "dev": "lcd",
  "code": "; Data on P1, RS = P2.0, RW = P2.1, E = P2.2\nRS    BIT P2.0\nRW    BIT P2.1\nE     BIT P2.2\n\n      ORG 0000H\n      MOV SP, #5FH\n      MOV A, #38H     ; 8 bits, 2 lines\n      LCALL CMD\n      MOV A, #0CH     ; display on, no cursor\n      LCALL CMD\n      MOV A, #01H     ; clear the display\n      LCALL CMD\n      MOV DPTR, #MSG1\n      LCALL TEXT\n      MOV A, #0C0H    ; second line\n      LCALL CMD\n      MOV DPTR, #MSG2\n      LCALL TEXT\nSTOP: SJMP STOP\n\nTEXT: CLR A           ; writes the text DPTR points to\n      MOVC A, @A+DPTR\n      JZ TDONE\n      LCALL PUT\n      INC DPTR\n      SJMP TEXT\nTDONE: RET\n\nCMD:  CLR RS          ; A is a command\n      SJMP OUT1\nPUT:  SETB RS         ; A is a letter\nOUT1: CLR RW          ; write\n      MOV P1, A\n      SETB E          ; the pulse on E\n      NOP\n      CLR E\n      MOV R6, #8      ; 2 ms, enough for every command\nD1:   MOV R7, #125\nD2:   DJNZ R7, D2\n      DJNZ R6, D1\n      RET\n\nMSG1: DB '8051 IN BUSSTOP', 0\nMSG2: DB 'HELLO, STUDENT!', 0\n      END\n"
 },
 {
  "id": "x51-keypad",
  "group": "8051 timers, serial port and devices",
  "name": "8051: read a 4 x 4 keypad",
  "cpu": "8051",
  "note": "One row at a time gets a 0. The pressed key pulls its column low, and P2 shows the key.",
  "try": "Press Run, then hold a key. Step through with a key held to see the rows change.",
  "viva": [
   "Why does the program look at the rows one by one?",
   "All keys of a column share one pin. Only the row that is 0 can pull it low, so the row tells the key."
  ],
  "dev": "keypad",
  "press": "1",
  "code": "; Rows on P1.0 to P1.3, columns on P1.4 to P1.7, display on P2\n      ORG 0000H\n      MOV DPTR, #SEG\n      MOV P2, #0\nSCAN: MOV R2, #0      ; key number of the first key in this row\n      MOV R3, #0FEH   ; row 0 gets the 0\nROW:  MOV P1, R3\n      MOV A, P1       ; read the columns\n      ANL A, #0F0H\n      CJNE A, #0F0H, FOUND\n      MOV A, R2       ; nothing here: 4 keys further\n      ADD A, #4\n      MOV R2, A\n      MOV A, R3\n      RL A            ; the 0 moves to the next row\n      MOV R3, A\n      CJNE R2, #16, ROW\n      SJMP SCAN\n\nFOUND: SWAP A         ; columns are now bits 0 to 3\nCOL:  RRC A\n      JNC SHOW        ; the 0 is the pressed column\n      INC R2\n      SJMP COL\nSHOW: MOV A, R2\n      MOVC A, @A+DPTR\n      MOV P2, A\n      SJMP SCAN\n\nSEG:  DB 3FH, 06H, 5BH, 4FH, 66H, 6DH, 7DH, 07H\n      DB 7FH, 6FH, 77H, 7CH, 39H, 5EH, 79H, 71H\n      END\n"
 },
 {
  "id": "x51-stepper",
  "group": "8051 timers, serial port and devices",
  "name": "8051: turn a stepper motor",
  "cpu": "8051",
  "note": "Four patterns after each other turn the motor. Each full step is 1.8 degrees.",
  "try": "Turn it the other way with RL A.",
  "viva": [
   "How many full steps make one turn?",
   "360 / 1.8 = 200 steps."
  ],
  "dev": "motor",
  "ports": "90",
  "code": "; The four coils are on P1.0 to P1.3\n      ORG 0000H\n      MOV A, #33H     ; 0011 0011: two coils on\nAGAIN: MOV P1, A\n      LCALL WAIT\n      RR A            ; the next pattern\n      SJMP AGAIN\n\nWAIT: MOV R6, #40     ; 20 milliseconds\nW1:   MOV R7, #250\nW2:   DJNZ R7, W2\n      DJNZ R6, W1\n      RET\n      END\n"
 },
 {
  "id": "x51-triangle",
  "group": "8051 timers, serial port and devices",
  "name": "8051: a triangular wave with a DAC",
  "cpu": "8051",
  "note": "P1 feeds a digital to analog converter. Counting up and down draws a triangle.",
  "try": "Make a sawtooth by removing the part that counts down.",
  "viva": [
   "What is the output of an 8-bit DAC with 5 V for the input 80H?",
   "128 / 256 x 5 V = 2.5 V."
  ],
  "dev": "dac",
  "ports": "90",
  "code": "; Counts from 0 to 255 and back to 0\n      ORG 0000H\n      CLR A\nUP:   MOV P1, A\n      INC A\n      CJNE A, #0FFH, UP\nDOWN: MOV P1, A\n      DJNZ ACC, DOWN\n      SJMP UP\n      END\n"
 },
 {
  "id": "x51-sine",
  "group": "8051 timers, serial port and devices",
  "name": "8051: a sine wave from a table",
  "cpu": "8051",
  "note": "Sixteen values from a table go to the DAC again and again.",
  "try": "Slow it down with a delay after MOV P1, A. What happens to the frequency?",
  "viva": [
   "How would the wave become smoother?",
   "With more values in the table for each period."
  ],
  "dev": "dac",
  "ports": "90",
  "code": "; value = 128 + 127 x sin(angle), for every 22.5 degrees\n      ORG 0000H\n      MOV DPTR, #TAB\nSTART: MOV R2, #0\nNEXT: MOV A, R2\n      MOVC A, @A+DPTR\n      MOV P1, A\n      INC R2\n      CJNE R2, #16, NEXT\n      SJMP START\n\nTAB:  DB 128, 177, 218, 245, 255, 245, 218, 177\n      DB 128, 79, 38, 11, 1, 11, 38, 79\n      END\n"
 },
 {
  "id": "x51-adc",
  "group": "8051 timers, serial port and devices",
  "name": "8051: a thermometer with the ADC0804",
  "cpu": "8051",
  "note": "Move the temperature slider while it runs. A fan on P3.7 starts above 40 degrees.",
  "try": "Change the limit to 30 degrees.",
  "viva": [
   "How does the program know that the conversion is finished?",
   "INTR of the ADC goes low. The program waits for it on P2.7."
  ],
  "dev": "adc",
  "press": "1",
  "code": "; ADC0804: data on P1, RD = P2.5, WR = P2.6, INTR = P2.7\n; An LM35 gives one step for each degree. P0 shows the number.\nLIMIT EQU 40\n\n      ORG 0000H\n      MOV P1, #0FFH   ; P1 is an input\n      SETB P2.7       ; and INTR too\nAGAIN: SETB P2.5\n      CLR P2.6\n      SETB P2.6       ; a pulse on WR starts the conversion\nWAIT: JB P2.7, WAIT   ; until INTR is low\n      CLR P2.5        ; RD = 0: the number appears on P1\n      MOV A, P1\n      SETB P2.5\n      MOV P0, A       ; show it\n      CJNE A, #LIMIT+1, TEST\nTEST: JC COOL         ; CY = 1: not above the limit\n      SETB P3.7       ; fan on\n      SJMP AGAIN\nCOOL: CLR P3.7        ; fan off\n      SJMP AGAIN\n      END\n"
 },
 {
  "id": "x51-traffic",
  "group": "8051 timers, serial port and devices",
  "name": "8051: traffic lights",
  "cpu": "8051",
  "note": "Red, green and yellow come from a table with a time for each. The lamps are on P1.",
  "try": "Choose 10 times the real speed, or make green longer.",
  "viva": [
   "Why are pattern and time kept in a table?",
   "The program stays the same when the lights or the times change. Only the table is edited."
  ],
  "dev": "traffic",
  "ports": "90",
  "code": "; Road A: red P1.0, yellow P1.1, green P1.2. Road B: P1.4, P1.5, P1.6\n      ORG 0000H\n      MOV SP, #5FH\nSTART: MOV DPTR, #PLAN\nNEXT: CLR A\n      MOVC A, @A+DPTR ; the lamps\n      JZ START        ; 0 marks the end of the plan\n      MOV P1, A\n      INC DPTR\n      CLR A\n      MOVC A, @A+DPTR ; the time in half seconds\n      MOV R4, A\n      INC DPTR\nSTAY: LCALL HALF\n      DJNZ R4, STAY\n      SJMP NEXT\n\nHALF: MOV R5, #5\nH1:   MOV R6, #200\nH2:   MOV R7, #250\nH3:   DJNZ R7, H3\n      DJNZ R6, H2\n      DJNZ R5, H1\n      RET\n\nPLAN: DB 01000001B, 8 ; A red, B green, 4 seconds\n      DB 00100001B, 2 ; A red, B yellow, 1 second\n      DB 00010100B, 8 ; A green, B red\n      DB 00010010B, 2 ; A yellow, B red\n      DB 0\n      END\n"
 }
];
