// Made by build.mjs from content/programs. Edit those files, then run: node build.mjs
export const examples = [
 {
  "id": "hello",
  "group": "Basics",
  "name": "Hello, Verilog",
  "note": "This one has no switches. Press \"Run testbench\" to see what it prints.",
  "try": "Change the text, or print the numbers 1 to 5 with a for loop.",
  "viva": [
   "What does $finish do?",
   "It ends the simulation. Without it, a program with a running clock would never stop."
  ],
  "design": "// The smallest useful Verilog program: it only prints text.\n// A module is the basic box in Verilog. Every design lives inside one.\nmodule hello;\n\n  // \"initial\" runs once, at time 0. It is used for testing, not for real hardware.\n  initial begin\n    $display(\"Hello, Verilog!\");          // print a line, like printf\n    $display(\"The time is %0t\", $time);   // $time is the simulation clock\n    #10;                                  // wait 10 time units\n    $display(\"Now it is %0t\", $time);     // time has moved on\n    $finish;                              // end the simulation\n  end\n\nendmodule\n",
  "testbench": ""
 },
 {
  "id": "wire",
  "group": "Basics",
  "name": "A plain wire",
  "note": "Flip a. y follows at once, because a wire has no memory.",
  "try": "Add a second output z that is always the opposite of a.",
  "viva": [
   "Does \"assign\" run once or all the time?",
   "All the time. It is a permanent connection, so y changes whenever a changes."
  ],
  "design": "// The simplest circuit: connect an input straight to an output.\nmodule plain_wire (\n  input  a,     // comes from outside the module\n  output y      // goes out of the module\n);\n\n  // \"assign\" is a permanent connection, not a one-time copy.\n  assign y = a;\n\nendmodule\n",
  "testbench": "module tb;\n  reg  a;       // we drive the input, so it is a reg\n  wire y;       // the module drives the output, so it is a wire\n\n  plain_wire dut (.a(a), .y(y));   // dut = device under test\n\n  initial begin\n    a = 0; #5; $display(\"a=%b  y=%b\", a, y);\n    a = 1; #5; $display(\"a=%b  y=%b\", a, y);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "gates",
  "group": "Basics",
  "name": "All the basic gates",
  "note": "Flip a and b and watch every gate at once. The Table tab shows them all together.",
  "try": "Add a gate that is 1 only when a is 1 and b is 0.",
  "viva": [
   "Which gate gives 1 when its inputs differ?",
   "XOR. XNOR gives 1 when they are the same."
  ],
  "design": "// Seven gates side by side, all fed by the same two inputs.\nmodule gates (\n  input  a, b,\n  output y_not, y_and, y_or, y_xor, y_nand, y_nor, y_xnor\n);\n\n  assign y_not  = ~a;         // opposite of a\n  assign y_and  = a & b;      // 1 only when both are 1\n  assign y_or   = a | b;      // 1 when at least one is 1\n  assign y_xor  = a ^ b;      // 1 when they are different\n  assign y_nand = ~(a & b);   // AND, then inverted\n  assign y_nor  = ~(a | b);   // OR, then inverted\n  assign y_xnor = ~(a ^ b);   // 1 when they are the same\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b;\n  wire y_not, y_and, y_or, y_xor, y_nand, y_nor, y_xnor;\n  integer i;\n\n  gates dut (.a(a), .b(b), .y_not(y_not), .y_and(y_and), .y_or(y_or), .y_xor(y_xor),\n             .y_nand(y_nand), .y_nor(y_nor), .y_xnor(y_xnor));\n\n  initial begin\n    $display(\"a b | not and or xor nand nor xnor\");\n    for (i = 0; i < 4; i = i + 1) begin\n      {a, b} = i;      // i counts 0 to 3, so {a,b} goes 00, 01, 10, 11\n      #5;\n      $display(\"%b %b |  %b   %b   %b   %b   %b    %b    %b\", a, b, y_not, y_and, y_or, y_xor, y_nand, y_nor, y_xnor);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "primitives",
  "group": "Basics",
  "name": "Gates without assign",
  "note": "These are Verilog's built-in gates. Open the Circuit tab: it looks just like the code.",
  "try": "Add a third input c to the AND gate.",
  "viva": [
   "In and g1(y, a, b), which one is the output?",
   "The first one, y. In built-in gates the output always comes first."
  ],
  "design": "// Verilog has gates built in. You place them like parts on a board.\n// This is called gate-level or structural style.\nmodule primitives (\n  input  a, b, c,\n  output y\n);\n\n  wire not_c;   // inner wires join one gate to the next\n  wire t;\n\n  //  type  name (output, inputs...)\n  not   g1  (not_c, c);\n  and   g2  (t, a, b);\n  or    g3  (y, t, not_c);     // y = (a AND b) OR (NOT c)\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b, c;\n  wire y;\n  integer i;\n\n  primitives dut (.a(a), .b(b), .c(c), .y(y));\n\n  initial begin\n    for (i = 0; i < 8; i = i + 1) begin\n      {a, b, c} = i;\n      #5;\n      $display(\"a=%b b=%b c=%b  y=%b\", a, b, c, y);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "nand-only",
  "group": "Basics",
  "name": "Everything from NAND",
  "note": "NOT, AND and OR built only from NAND gates.",
  "try": "Build XOR using four NAND gates.",
  "viva": [
   "Why is NAND called a universal gate?",
   "Because every other gate can be built using only NAND gates."
  ],
  "design": "// NAND is \"universal\": every other gate can be made from it.\nmodule nand_only (\n  input  a, b,\n  output y_not, y_and, y_or\n);\n\n  wire n_ab, n_a, n_b;\n\n  // NOT: give the same signal to both inputs\n  nand u1 (y_not, a, a);\n\n  // AND: a NAND followed by a NOT\n  nand u2 (n_ab, a, b);\n  nand u3 (y_and, n_ab, n_ab);\n\n  // OR: invert both inputs first, then NAND (De Morgan's law)\n  nand u4 (n_a, a, a);\n  nand u5 (n_b, b, b);\n  nand u6 (y_or, n_a, n_b);\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b;\n  wire y_not, y_and, y_or;\n  integer i, wrong;\n\n  nand_only dut (.a(a), .b(b), .y_not(y_not), .y_and(y_and), .y_or(y_or));\n\n  initial begin\n    wrong = 0;\n    for (i = 0; i < 4; i = i + 1) begin\n      {a, b} = i; #5;\n      // compare with the normal operators\n      if (y_not !== ~a || y_and !== (a & b) || y_or !== (a | b)) wrong = wrong + 1;\n      $display(\"a=%b b=%b  not=%b and=%b or=%b\", a, b, y_not, y_and, y_or);\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "three-styles",
  "group": "Basics",
  "name": "One circuit, three styles",
  "note": "All three outputs are always equal. Compare the three boxes in the Circuit tab.",
  "try": "Change the behavioural one so that it uses if and else.",
  "viva": [
   "Which style is used most in real projects?",
   "Dataflow and behavioural. Gate level is mostly written by tools, not by people."
  ],
  "design": "// The same logic, y = (a AND b) OR c, written in three ways.\nmodule three_styles (\n  input      a, b, c,\n  output     y_gate,\n  output     y_flow,\n  output reg y_behave      // reg, because an always block sets it\n);\n\n  // 1. Gate level: place the gates yourself\n  wire t;\n  and g1 (t, a, b);\n  or  g2 (y_gate, t, c);\n\n  // 2. Dataflow: write the equation\n  assign y_flow = (a & b) | c;\n\n  // 3. Behavioural: say what should happen\n  always @(*) begin\n    if (c)\n      y_behave = 1;        // c alone is enough\n    else\n      y_behave = a & b;    // otherwise both a and b are needed\n  end\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b, c;\n  wire y1, y2, y3;\n  integer i;\n\n  three_styles dut (.a(a), .b(b), .c(c), .y_gate(y1), .y_flow(y2), .y_behave(y3));\n\n  initial begin\n    for (i = 0; i < 8; i = i + 1) begin\n      {a, b, c} = i; #5;\n      $display(\"a=%b b=%b c=%b  gate=%b flow=%b behave=%b\", a, b, c, y1, y2, y3);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "vectors",
  "group": "Basics",
  "name": "Vectors, slices and joining",
  "note": "Set data to 0xA5 and see how each output picks or rearranges bits.",
  "try": "Make an output that reverses only the lower 4 bits.",
  "viva": [
   "What does {a, b} do?",
   "It joins a and b into one longer vector, with a on the left."
  ],
  "design": "// A vector is a group of wires with one name.\n// [7:0] means 8 bits: bit 7 is the leftmost (biggest), bit 0 the rightmost.\nmodule vectors (\n  input  [7:0] data,\n  output       top_bit,\n  output [3:0] high, low,\n  output [7:0] swapped,\n  output [7:0] copies\n);\n\n  assign top_bit = data[7];                  // one bit\n  assign high    = data[7:4];                // a slice: the left half\n  assign low     = data[3:0];                // the right half\n  assign swapped = {data[3:0], data[7:4]};   // { } joins pieces together\n  assign copies  = {4{data[1:0]}};           // {4{x}} repeats x four times\n\nendmodule\n",
  "testbench": "module tb;\n  reg  [7:0] data;\n  wire       top_bit;\n  wire [3:0] high, low;\n  wire [7:0] swapped, copies;\n\n  vectors dut (.data(data), .top_bit(top_bit), .high(high), .low(low), .swapped(swapped), .copies(copies));\n\n  initial begin\n    data = 8'hA5; #5;     // 8'hA5 = 8 bits, hexadecimal, 1010_0101\n    $display(\"data=%b top=%b high=%b low=%b\", data, top_bit, high, low);\n    $display(\"swapped=%h copies=%b\", swapped, copies);\n    data = 8'h3E; #5;\n    $display(\"data=%b top=%b high=%b low=%b\", data, top_bit, high, low);\n    $display(\"swapped=%h copies=%b\", swapped, copies);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "operators",
  "group": "Basics",
  "name": "Bitwise or logical?",
  "note": "Set a to 6 and b to 1. The bitwise AND is 0, but the logical AND is 1.",
  "try": "Add an output for a % b (the remainder).",
  "viva": [
   "What is the difference between & and &&?",
   "& works on each pair of bits. && treats each whole value as true or false and gives one bit."
  ],
  "design": "// Operators that look alike but do different things.\nmodule operators (\n  input  [3:0] a, b,\n  output [3:0] bit_and,     // works bit by bit\n  output       logic_and,   // one answer: true or false\n  output       all_ones,    // reduction: squeezes many bits into one\n  output       is_equal,\n  output       is_bigger,\n  output [4:0] sum,         // 5 bits, so the carry is not lost\n  output [3:0] left2\n);\n\n  assign bit_and   = a & b;     // 0110 & 0001 = 0000\n  assign logic_and = a && b;    // is a non-zero AND b non-zero?\n  assign all_ones  = &a;        // 1 only when every bit of a is 1\n  assign is_equal  = (a == b);\n  assign is_bigger = (a > b);\n  assign sum       = a + b;\n  assign left2     = a << 2;    // shift left by 2 = multiply by 4 (top bits fall off)\n\nendmodule\n",
  "testbench": "module tb;\n  reg  [3:0] a, b;\n  wire [3:0] bit_and, left2;\n  wire       logic_and, all_ones, is_equal, is_bigger;\n  wire [4:0] sum;\n\n  operators dut (.a(a), .b(b), .bit_and(bit_and), .logic_and(logic_and), .all_ones(all_ones),\n                 .is_equal(is_equal), .is_bigger(is_bigger), .sum(sum), .left2(left2));\n\n  // a task saves us from writing the same lines again and again\n  task show(input [3:0] x, input [3:0] y);\n    begin\n      a = x; b = y; #5;\n      $display(\"a=%0d b=%0d  a&b=%0d a&&b=%b &a=%b a==b:%b a>b:%b a+b=%0d a<<2=%0d\",\n               a, b, bit_and, logic_and, all_ones, is_equal, is_bigger, sum, left2);\n    end\n  endtask\n\n  initial begin\n    show(6, 1);\n    show(15, 15);\n    show(3, 12);\n    show(0, 7);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "four-values",
  "group": "Basics",
  "name": "0, 1, X and Z",
  "note": "With both enables off, the bus is Z. With both on and different data, it is X. Click it to see why.",
  "try": "Turn both enables on with the same data. Is it still X?",
  "viva": [
   "What do X and Z mean?",
   "X means unknown. Z means not connected, or high impedance."
  ],
  "design": "// Verilog wires can hold four values: 0, 1, X (unknown) and Z (not connected).\n// Two drivers share one wire here. Each lets go of it by giving Z.\nmodule shared_bus (\n  input  data_a, enable_a,\n  input  data_b, enable_b,\n  output bus\n);\n\n  // When enable is 0 the driver gives 1'bz, which means \"I am not driving\".\n  assign bus = enable_a ? data_a : 1'bz;\n  assign bus = enable_b ? data_b : 1'bz;\n\n  // Rule: only one enable should be 1 at a time.\n\nendmodule\n",
  "testbench": "module tb;\n  reg data_a, enable_a, data_b, enable_b;\n  wire bus;\n\n  shared_bus dut (.data_a(data_a), .enable_a(enable_a), .data_b(data_b), .enable_b(enable_b), .bus(bus));\n\n  initial begin\n    data_a = 1; data_b = 0;\n    {enable_a, enable_b} = 2'b00; #5; $display(\"nobody drives:  bus=%b\", bus);\n    {enable_a, enable_b} = 2'b10; #5; $display(\"a drives:       bus=%b\", bus);\n    {enable_a, enable_b} = 2'b01; #5; $display(\"b drives:       bus=%b\", bus);\n    {enable_a, enable_b} = 2'b11; #5; $display(\"both, disagree: bus=%b\", bus);\n    data_b = 1;                   #5; $display(\"both, agree:    bus=%b\", bus);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "parameters",
  "group": "Basics",
  "name": "Parameters: one module, any size",
  "note": "The same module is used twice, once with 4 bits and once with 8.",
  "try": "Add a third copy with WIDTH set to 2.",
  "viva": [
   "What is the difference between parameter and localparam?",
   "A parameter can be changed when the module is used. A localparam can't."
  ],
  "design": "// A parameter is a constant that can be different for each copy of a module.\nmodule invert #(\n  parameter WIDTH = 4            // used when nobody gives another value\n)(\n  input  [WIDTH-1:0] in,\n  output [WIDTH-1:0] out\n);\n  assign out = ~in;              // works for any width\nendmodule\n\nmodule two_sizes (\n  input  [3:0] narrow,\n  input  [7:0] wide,\n  output [3:0] narrow_inv,\n  output [7:0] wide_inv\n);\n\n  invert              u1 (.in(narrow), .out(narrow_inv));   // WIDTH stays 4\n  invert #(.WIDTH(8)) u2 (.in(wide),   .out(wide_inv));     // WIDTH becomes 8\n\nendmodule\n",
  "testbench": "module tb;\n  reg  [3:0] narrow;\n  reg  [7:0] wide;\n  wire [3:0] narrow_inv;\n  wire [7:0] wide_inv;\n\n  two_sizes dut (.narrow(narrow), .wide(wide), .narrow_inv(narrow_inv), .wide_inv(wide_inv));\n\n  initial begin\n    narrow = 4'b0011; wide = 8'b0000_1111; #5;\n    $display(\"%b -> %b    %b -> %b\", narrow, narrow_inv, wide, wide_inv);\n    narrow = 4'b1010; wide = 8'b1111_0101; #5;\n    $display(\"%b -> %b    %b -> %b\", narrow, narrow_inv, wide, wide_inv);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "half-adder",
  "group": "Combinational",
  "name": "Half adder",
  "note": "Set both inputs to 1. The answer is 10 in binary, so sum is 0 and carry is 1.",
  "try": "Write it again using only built-in gates.",
  "viva": [
   "Why is it called a half adder?",
   "It can't take a carry from an earlier column, so it does only half the job."
  ],
  "design": "// Adds two single bits. 1 + 1 = 10 in binary, so we need two outputs.\nmodule half_adder (\n  input  a, b,\n  output sum,      // the right digit\n  output carry     // the left digit\n);\n\n  assign sum   = a ^ b;   // 1 when exactly one input is 1\n  assign carry = a & b;   // 1 only when both are 1\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b;\n  wire sum, carry;\n  integer i;\n\n  half_adder dut (.a(a), .b(b), .sum(sum), .carry(carry));\n\n  initial begin\n    for (i = 0; i < 4; i = i + 1) begin\n      {a, b} = i; #5;\n      $display(\"%b + %b = %b%b\", a, b, carry, sum);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "full-adder",
  "group": "Combinational",
  "name": "Full adder from two half adders",
  "note": "Set all three inputs to 1. The answer is 3, which is 11 in binary.",
  "try": "Rewrite it with one line: assign {cout, sum} = a + b + cin;",
  "viva": [
   "Can both half adders give a carry at the same time?",
   "No. If the first gives a carry, its sum is 0, so the second can't. That is why a simple OR is enough."
  ],
  "design": "// First, the smaller building block.\nmodule half_adder (\n  input  a, b,\n  output sum, carry\n);\n  assign sum   = a ^ b;\n  assign carry = a & b;\nendmodule\n\n// A full adder also takes a carry from the previous column.\nmodule full_adder (\n  input  a, b, cin,\n  output sum, cout\n);\n\n  wire s1, c1, c2;   // wires that join the two half adders\n\n  half_adder h1 (.a(a),  .b(b),   .sum(s1),  .carry(c1));   // a + b\n  half_adder h2 (.a(s1), .b(cin), .sum(sum), .carry(c2));   // ... + cin\n\n  assign cout = c1 | c2;   // a carry from either step\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b, cin;\n  wire sum, cout;\n  integer i;\n\n  full_adder dut (.a(a), .b(b), .cin(cin), .sum(sum), .cout(cout));\n\n  initial begin\n    for (i = 0; i < 8; i = i + 1) begin\n      {a, b, cin} = i; #5;\n      $display(\"%b + %b + %b = %b%b\", a, b, cin, cout, sum);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "ripple-adder",
  "group": "Combinational",
  "name": "4-bit ripple carry adder",
  "note": "Four copies of one module. In the Circuit tab, click a box to go inside it.",
  "try": "Use a generate loop to make it 8 bits wide.",
  "viva": [
   "What is the weakness of a ripple adder?",
   "The carry must pass through every stage, so it gets slower as you add more bits."
  ],
  "design": "module full_adder (\n  input  a, b, cin,\n  output sum, cout\n);\n  assign sum  = a ^ b ^ cin;\n  assign cout = (a & b) | (cin & (a ^ b));\nendmodule\n\n// Four full adders in a row, like adding on paper from right to left.\nmodule ripple_adder (\n  input  [3:0] a, b,\n  input        cin,\n  output [3:0] sum,\n  output       cout\n);\n\n  wire c1, c2, c3;   // each carry goes to the next column\n\n  full_adder fa0 (.a(a[0]), .b(b[0]), .cin(cin), .sum(sum[0]), .cout(c1));\n  full_adder fa1 (.a(a[1]), .b(b[1]), .cin(c1),  .sum(sum[1]), .cout(c2));\n  full_adder fa2 (.a(a[2]), .b(b[2]), .cin(c2),  .sum(sum[2]), .cout(c3));\n  full_adder fa3 (.a(a[3]), .b(b[3]), .cin(c3),  .sum(sum[3]), .cout(cout));\n\nendmodule\n",
  "testbench": "module tb;\n  reg  [3:0] a, b;\n  reg        cin;\n  wire [3:0] sum;\n  wire       cout;\n  integer i, wrong;\n\n  ripple_adder dut (.a(a), .b(b), .cin(cin), .sum(sum), .cout(cout));\n\n  initial begin\n    wrong = 0;\n    for (i = 0; i < 512; i = i + 1) begin     // 9 input bits = 512 cases\n      {a, b, cin} = i; #5;\n      if ({cout, sum} !== a + b + cin) begin  // !== also catches X and Z\n        wrong = wrong + 1;\n        $display(\"Wrong: %0d + %0d + %0d gave %0d\", a, b, cin, {cout, sum});\n      end\n    end\n    $display(\"Tried 512 sums, %0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "add-sub",
  "group": "Combinational",
  "name": "4-bit adder and subtractor",
  "note": "Set sub to 1 to subtract. Try 9 - 4, then 4 - 9 and look at borrow.",
  "try": "Add an output that is 1 when the result is 0.",
  "viva": [
   "How does the same adder subtract?",
   "It inverts b and adds 1, which gives the 2's complement of b. Adding that is the same as subtracting b."
  ],
  "design": "// One adder does both jobs, using 2's complement: a - b = a + (~b) + 1.\nmodule add_sub (\n  input  [3:0] a, b,\n  input        sub,        // 0 = add, 1 = subtract\n  output [3:0] result,\n  output       carry,      // useful when adding\n  output       borrow      // 1 when subtracting and b is bigger than a\n);\n\n  wire [3:0] b_in;\n\n  // XOR with sub: gives b when sub is 0, and ~b when sub is 1\n  assign b_in = b ^ {4{sub}};\n\n  // sub is also the \"+ 1\" of 2's complement\n  assign {carry, result} = a + b_in + sub;\n\n  assign borrow = sub & ~carry;   // no carry out means the answer went below 0\n\nendmodule\n",
  "testbench": "module tb;\n  reg  [3:0] a, b;\n  reg        sub;\n  wire [3:0] result;\n  wire       carry, borrow;\n\n  add_sub dut (.a(a), .b(b), .sub(sub), .result(result), .carry(carry), .borrow(borrow));\n\n  initial begin\n    a = 9; b = 4; sub = 0; #5; $display(\"9 + 4 = %0d  carry=%b\", result, carry);\n    a = 9; b = 9; sub = 0; #5; $display(\"9 + 9 = %0d  carry=%b (16 more)\", result, carry);\n    a = 9; b = 4; sub = 1; #5; $display(\"9 - 4 = %0d  borrow=%b\", result, borrow);\n    a = 4; b = 9; sub = 1; #5; $display(\"4 - 9 = %0d  borrow=%b (as signed: %0d)\", result, borrow, $signed(result));\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "carry-lookahead",
  "group": "Combinational",
  "name": "Carry look-ahead adder",
  "note": "Same answers as the ripple adder, but every carry is worked out directly.",
  "try": "Compare its Circuit tab with the ripple adder's.",
  "viva": [
   "What are generate and propagate?",
   "Generate: this column makes a carry by itself (a and b are both 1). Propagate: it passes on a carry that comes in."
  ],
  "design": "// Works out every carry at the same time instead of waiting for the one before.\nmodule cla4 (\n  input  [3:0] a, b,\n  input        cin,\n  output [3:0] sum,\n  output       cout\n);\n\n  wire [3:0] g, p;\n  wire [4:0] c;\n\n  assign g = a & b;     // generate: this column makes a carry on its own\n  assign p = a ^ b;     // propagate: this column passes a carry along\n\n  assign c[0] = cin;\n  // Each line uses only g, p and cin, so no carry waits for another.\n  assign c[1] = g[0] | (p[0] & cin);\n  assign c[2] = g[1] | (p[1] & g[0]) | (p[1] & p[0] & cin);\n  assign c[3] = g[2] | (p[2] & g[1]) | (p[2] & p[1] & g[0]) | (p[2] & p[1] & p[0] & cin);\n  assign c[4] = g[3] | (p[3] & g[2]) | (p[3] & p[2] & g[1]) | (p[3] & p[2] & p[1] & g[0])\n              | (p[3] & p[2] & p[1] & p[0] & cin);\n\n  assign sum  = p ^ c[3:0];\n  assign cout = c[4];\n\nendmodule\n",
  "testbench": "module tb;\n  reg  [3:0] a, b;\n  reg        cin;\n  wire [3:0] sum;\n  wire       cout;\n  integer i, wrong;\n\n  cla4 dut (.a(a), .b(b), .cin(cin), .sum(sum), .cout(cout));\n\n  initial begin\n    wrong = 0;\n    for (i = 0; i < 512; i = i + 1) begin\n      {a, b, cin} = i; #5;\n      if ({cout, sum} !== a + b + cin) wrong = wrong + 1;\n    end\n    $display(\"Tried 512 sums, %0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "comparator",
  "group": "Combinational",
  "name": "4-bit comparator",
  "note": "Exactly one of the three lamps is on, whatever you set.",
  "try": "Make the inputs signed and compare -1 with 1.",
  "viva": [
   "How many outputs can be 1 at the same time?",
   "Only one. Two numbers are either bigger, smaller or equal."
  ],
  "design": "// Tells which of two numbers is bigger.\nmodule comparator (\n  input  [3:0] a, b,\n  output       a_bigger, equal, b_bigger\n);\n\n  assign a_bigger = (a > b);\n  assign equal    = (a == b);\n  // If a is not bigger and they are not equal, b must be bigger.\n  assign b_bigger = ~(a_bigger | equal);\n\nendmodule\n",
  "testbench": "module tb;\n  reg [3:0] a, b;\n  wire a_bigger, equal, b_bigger;\n  integer i;\n\n  comparator dut (.a(a), .b(b), .a_bigger(a_bigger), .equal(equal), .b_bigger(b_bigger));\n\n  initial begin\n    for (i = 0; i < 6; i = i + 1) begin\n      a = $random; b = (i == 3) ? a : $random;   // make sure one pair is equal\n      #5;\n      $display(\"%2d vs %2d:  >%b  =%b  <%b\", a, b, a_bigger, equal, b_bigger);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "mux2",
  "group": "Combinational",
  "name": "2-to-1 multiplexer",
  "note": "sel chooses which input reaches y. Flip the input that is not chosen: nothing happens.",
  "try": "Make the inputs and output 8 bits wide.",
  "viva": [
   "What does a multiplexer do?",
   "It passes one of many inputs to one output, chosen by the select line."
  ],
  "design": "// A switch: sel decides which input goes through.\nmodule mux2 (\n  input  d0, d1,\n  input  sel,\n  output y\n);\n\n  // Read it as: if sel is 1 give d1, otherwise give d0\n  assign y = sel ? d1 : d0;\n\nendmodule\n",
  "testbench": "module tb;\n  reg d0, d1, sel;\n  wire y;\n  integer i;\n\n  mux2 dut (.d0(d0), .d1(d1), .sel(sel), .y(y));\n\n  initial begin\n    for (i = 0; i < 8; i = i + 1) begin\n      {sel, d1, d0} = i; #5;\n      $display(\"sel=%b d1=%b d0=%b  y=%b\", sel, d1, d0, y);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "mux4",
  "group": "Combinational",
  "name": "4-to-1 multiplexer with case",
  "note": "Set d to 0100 and try each value of sel. Only sel = 2 gives 1.",
  "try": "Delete one line of the case and see what the checks say.",
  "viva": [
   "Why does this case need no default?",
   "sel has 2 bits, so there are only 4 values, and all 4 are listed."
  ],
  "design": "module mux4 (\n  input  [3:0] d,          // four inputs packed in one vector\n  input  [1:0] sel,        // 2 bits can choose 1 of 4\n  output reg   y           // reg, because always sets it\n);\n\n  // @(*) means: run again whenever anything used inside changes\n  always @(*)\n    case (sel)\n      2'b00: y = d[0];\n      2'b01: y = d[1];\n      2'b10: y = d[2];\n      2'b11: y = d[3];     // all 4 cases are covered, so there is no latch\n    endcase\n\nendmodule\n",
  "testbench": "module tb;\n  reg [3:0] d;\n  reg [1:0] sel;\n  wire y;\n  integer i;\n\n  mux4 dut (.d(d), .sel(sel), .y(y));\n\n  initial begin\n    d = 4'b0110;\n    for (i = 0; i < 4; i = i + 1) begin\n      sel = i; #5;\n      $display(\"d=%b sel=%0d  y=%b\", d, sel, y);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "demux",
  "group": "Combinational",
  "name": "1-to-4 demultiplexer",
  "note": "The opposite of a multiplexer. din comes out at the place sel chooses.",
  "try": "Do the same job with one line: assign y = din << sel;",
  "viva": [
   "Why is y = 0 written first?",
   "It gives every output a value, so the ones that are not chosen are 0 and no latch is made."
  ],
  "design": "// Sends one input to one of four outputs.\nmodule demux (\n  input            din,\n  input      [1:0] sel,\n  output reg [3:0] y\n);\n\n  always @(*) begin\n    y = 4'b0000;       // start with everything off, so nothing is forgotten\n    y[sel] = din;      // then set only the chosen bit\n  end\n\nendmodule\n",
  "testbench": "module tb;\n  reg din;\n  reg [1:0] sel;\n  wire [3:0] y;\n  integer i;\n\n  demux dut (.din(din), .sel(sel), .y(y));\n\n  initial begin\n    din = 1;\n    for (i = 0; i < 4; i = i + 1) begin\n      sel = i; #5;\n      $display(\"din=%b sel=%0d  y=%b\", din, sel, y);\n    end\n    din = 0; #5;\n    $display(\"din=%b sel=%0d  y=%b\", din, sel, y);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "decoder",
  "group": "Combinational",
  "name": "3-to-8 decoder",
  "note": "Exactly one output is on, and only when enable is 1.",
  "try": "Make the outputs active-low, as in the 74138 chip.",
  "viva": [
   "How many outputs does an n-bit decoder have?",
   "2 to the power n. For 3 bits, that is 8."
  ],
  "design": "// Turns a 3-bit number into one line out of eight.\nmodule decoder (\n  input            enable,\n  input      [2:0] in,\n  output reg [7:0] out\n);\n\n  always @(*) begin\n    out = 8'b0000_0000;            // _ only makes long numbers easier to read\n    if (enable)\n      case (in)\n        3'd0: out = 8'b0000_0001;\n        3'd1: out = 8'b0000_0010;\n        3'd2: out = 8'b0000_0100;\n        3'd3: out = 8'b0000_1000;\n        3'd4: out = 8'b0001_0000;\n        3'd5: out = 8'b0010_0000;\n        3'd6: out = 8'b0100_0000;\n        3'd7: out = 8'b1000_0000;\n      endcase\n  end\n\nendmodule\n",
  "testbench": "module tb;\n  reg enable;\n  reg [2:0] in;\n  wire [7:0] out;\n  integer i;\n\n  decoder dut (.enable(enable), .in(in), .out(out));\n\n  initial begin\n    enable = 0; in = 5; #5;\n    $display(\"enable=0  in=%0d  out=%b\", in, out);\n    enable = 1;\n    for (i = 0; i < 8; i = i + 1) begin\n      in = i; #5;\n      $display(\"enable=1  in=%0d  out=%b\", in, out);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "priority-encoder",
  "group": "Combinational",
  "name": "Priority encoder",
  "note": "Turn on several requests. The highest one wins.",
  "try": "Change it so that the lowest request wins.",
  "viva": [
   "What does the \"valid\" output tell you?",
   "Whether any request is on. Without it, \"request 0\" and \"no request\" would look the same."
  ],
  "design": "// Gives the number of the highest input that is 1.\n// casez treats ? as \"don't care\", so one line covers many patterns.\nmodule priority_encoder (\n  input      [3:0] request,\n  output reg [1:0] number,\n  output reg       valid        // 0 when nobody is asking\n);\n\n  always @(*) begin\n    valid = 1;\n    casez (request)             // checked from top to bottom\n      4'b1???: number = 2'd3;   // bit 3 is on: ignore the rest\n      4'b01??: number = 2'd2;\n      4'b001?: number = 2'd1;\n      4'b0001: number = 2'd0;\n      default: begin\n        number = 2'd0;\n        valid  = 0;             // no request at all\n      end\n    endcase\n  end\n\nendmodule\n",
  "testbench": "module tb;\n  reg [3:0] request;\n  wire [1:0] number;\n  wire valid;\n  integer i;\n\n  priority_encoder dut (.request(request), .number(number), .valid(valid));\n\n  initial begin\n    for (i = 0; i < 16; i = i + 1) begin\n      request = i; #5;\n      $display(\"request=%b  number=%0d valid=%b\", request, number, valid);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "seven-segment",
  "group": "Combinational",
  "name": "7-segment display decoder",
  "note": "Set digit from 0 to 9. Any 7-bit output with \"seg\" in its name is drawn as a display.",
  "try": "Add the letters A to F.",
  "viva": [
   "What is the difference between common cathode and common anode?",
   "In common cathode a 1 lights the segment. In common anode a 0 does."
  ],
  "design": "// Lights the right segments for a digit. Order of bits: a b c d e f g\n//    aaa\n//   f   b\n//    ggg\n//   e   c\n//    ddd\nmodule seven_segment (\n  input      [3:0] digit,\n  output reg [6:0] seg        // 1 = lit (common cathode)\n);\n\n  always @(*)\n    case (digit)          // abcdefg\n      4'd0:    seg = 7'b1111110;\n      4'd1:    seg = 7'b0110000;\n      4'd2:    seg = 7'b1101101;\n      4'd3:    seg = 7'b1111001;\n      4'd4:    seg = 7'b0110011;\n      4'd5:    seg = 7'b1011011;\n      4'd6:    seg = 7'b1011111;\n      4'd7:    seg = 7'b1110000;\n      4'd8:    seg = 7'b1111111;\n      4'd9:    seg = 7'b1111011;\n      default: seg = 7'b0000001;   // a dash for 10 to 15\n    endcase\n\nendmodule\n",
  "testbench": "module tb;\n  reg [3:0] digit;\n  wire [6:0] seg;\n  integer i;\n\n  seven_segment dut (.digit(digit), .seg(seg));\n\n  initial begin\n    for (i = 0; i < 11; i = i + 1) begin\n      digit = i; #5;\n      $display(\"digit=%2d  seg=%b\", digit, seg);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "bcd-adder",
  "group": "Combinational",
  "name": "BCD adder",
  "note": "Add 7 and 5. The answer is 1 and 2 as separate digits, not 12 in binary.",
  "try": "Join two of these to add two-digit numbers.",
  "viva": [
   "Why add 6 when the sum is above 9?",
   "A 4-bit digit counts to 15, but BCD stops at 9. Adding 6 skips the 6 unused codes."
  ],
  "design": "// Adds two decimal digits (0 to 9) and gives a decimal answer.\nmodule bcd_adder (\n  input  [3:0] a, b,        // each must be 0 to 9\n  input        cin,\n  output [3:0] digit,       // the ones digit\n  output       carry        // the tens digit (0 or 1)\n);\n\n  wire [4:0] raw;           // plain binary sum, up to 19\n  wire [4:0] fixed;\n\n  assign raw   = a + b + cin;\n  assign carry = (raw > 9);              // does it need a tens digit?\n  assign fixed = carry ? raw + 5'd6      // skip the 6 codes BCD doesn't use\n                       : raw;\n  assign digit = fixed[3:0];\n\nendmodule\n",
  "testbench": "module tb;\n  reg [3:0] a, b;\n  reg cin;\n  wire [3:0] digit;\n  wire carry;\n  integer i, j, wrong;\n\n  bcd_adder dut (.a(a), .b(b), .cin(cin), .digit(digit), .carry(carry));\n\n  initial begin\n    wrong = 0; cin = 0;\n    for (i = 0; i < 10; i = i + 1)\n      for (j = 0; j < 10; j = j + 1) begin\n        a = i; b = j; #5;\n        if (carry * 10 + digit !== i + j) wrong = wrong + 1;\n      end\n    $display(\"100 sums tried, %0d wrong\", wrong);\n    a = 7; b = 5; #5; $display(\"7 + 5 = %0d%0d\", carry, digit);\n    a = 9; b = 9; cin = 1; #5; $display(\"9 + 9 + 1 = %0d%0d\", carry, digit);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "gray-code",
  "group": "Combinational",
  "name": "Binary to Gray code and back",
  "note": "Count bin up by one. Only one bit of gray changes each time.",
  "try": "Use the Table tab to check that no two neighbours differ by more than one bit.",
  "viva": [
   "Where is Gray code used?",
   "Where a value is read while it changes, such as position sensors and FIFOs with two clocks. Only one bit moves, so a wrong reading is off by at most one step."
  ],
  "design": "// In Gray code, neighbours differ in exactly one bit.\nmodule gray_code (\n  input  [3:0] bin,\n  output [3:0] gray,\n  output [3:0] back        // converted back, should equal bin\n);\n\n  // Each Gray bit = this binary bit XOR the one to its left\n  assign gray = bin ^ (bin >> 1);\n\n  // Going back: each bit needs all the Gray bits from the left up to it\n  assign back[3] = gray[3];\n  assign back[2] = gray[3] ^ gray[2];\n  assign back[1] = gray[3] ^ gray[2] ^ gray[1];\n  assign back[0] = gray[3] ^ gray[2] ^ gray[1] ^ gray[0];\n\nendmodule\n",
  "testbench": "module tb;\n  reg [3:0] bin;\n  wire [3:0] gray, back;\n  integer i;\n\n  gray_code dut (.bin(bin), .gray(gray), .back(back));\n\n  initial begin\n    for (i = 0; i < 16; i = i + 1) begin\n      bin = i; #5;\n      $display(\"%2d  bin=%b  gray=%b  back=%b %s\", bin, bin, gray, back, (back === bin) ? \"ok\" : \"WRONG\");\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "parity",
  "group": "Combinational",
  "name": "Parity generator and checker",
  "note": "Flip any one bit with flip. error turns on. Flip two bits and it is fooled.",
  "try": "Change it to odd parity.",
  "viva": [
   "What kind of error can parity miss?",
   "Any even number of flipped bits, such as two, because the count of 1s is even again."
  ],
  "design": "// Parity adds one extra bit so that a single wrong bit can be noticed.\nmodule parity (\n  input  [3:0] data,\n  input  [4:0] flip,       // which bits get damaged on the way\n  output       parity_bit,\n  output [4:0] received,\n  output       error\n);\n\n  // Even parity: the extra bit makes the total number of 1s even.\n  assign parity_bit = ^data;                  // ^ on one vector XORs all its bits\n\n  // The message travels with its parity bit; flip damages chosen bits.\n  assign received = {parity_bit, data} ^ flip;\n\n  // If the number of 1s is now odd, something changed.\n  assign error = ^received;\n\nendmodule\n",
  "testbench": "module tb;\n  reg [3:0] data;\n  reg [4:0] flip;\n  wire parity_bit, error;\n  wire [4:0] received;\n\n  parity dut (.data(data), .flip(flip), .parity_bit(parity_bit), .received(received), .error(error));\n\n  initial begin\n    data = 4'b1011;\n    flip = 5'b00000; #5; $display(\"no damage:    received=%b error=%b\", received, error);\n    flip = 5'b00100; #5; $display(\"one bit bad:  received=%b error=%b\", received, error);\n    flip = 5'b00110; #5; $display(\"two bits bad: received=%b error=%b (missed!)\", received, error);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "alu",
  "group": "Combinational",
  "name": "8-bit ALU",
  "note": "Set a and b, then step op from 0 to 7.",
  "try": "Add a \"set if less than\" operation.",
  "viva": [
   "What does ALU stand for?",
   "Arithmetic Logic Unit. It is the part of a processor that calculates."
  ],
  "design": "// The calculator inside a processor. op chooses what to do.\nmodule alu (\n  input      [7:0] a, b,\n  input      [2:0] op,\n  output reg [7:0] y,\n  output           zero      // processors use this flag for \"if equal\"\n);\n\n  // Names are easier to read than numbers.\n  localparam ADD = 3'd0, SUB = 3'd1, AND_ = 3'd2, OR_ = 3'd3,\n             XOR_ = 3'd4, NOT_ = 3'd5, SHL = 3'd6, SHR = 3'd7;\n\n  always @(*)\n    case (op)\n      ADD:  y = a + b;\n      SUB:  y = a - b;\n      AND_: y = a & b;\n      OR_:  y = a | b;\n      XOR_: y = a ^ b;\n      NOT_: y = ~a;\n      SHL:  y = a << 1;      // same as multiplying by 2\n      SHR:  y = a >> 1;      // same as dividing by 2\n    endcase\n\n  assign zero = (y == 0);\n\nendmodule\n",
  "testbench": "module tb;\n  reg [7:0] a, b;\n  reg [2:0] op;\n  wire [7:0] y;\n  wire zero;\n  integer i;\n\n  alu dut (.a(a), .b(b), .op(op), .y(y), .zero(zero));\n\n  initial begin\n    a = 8'd12; b = 8'd10;\n    for (i = 0; i < 8; i = i + 1) begin\n      op = i; #5;\n      $display(\"op=%0d  a=%0d b=%0d  y=%0d (%b) zero=%b\", op, a, b, y, y, zero);\n    end\n    b = 8'd12; op = 1; #5;\n    $display(\"12 - 12 = %0d  zero=%b\", y, zero);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "d-latch",
  "group": "Clocked",
  "name": "D latch",
  "expect": "latch",
  "note": "While enable is 1, q follows d. When enable goes to 0, q holds. The check warns you, but here the latch is what we want.",
  "try": "Turn it into a flip-flop by using always @(posedge enable).",
  "viva": [
   "What is the difference between a latch and a flip-flop?",
   "A latch is open the whole time enable is 1. A flip-flop looks at its input only at the clock edge."
  ],
  "design": "// A latch: a door that is open while enable is 1.\nmodule d_latch (\n  input      enable,\n  input      d,\n  output reg q\n);\n\n  // There is no \"else\" on purpose. When enable is 0 nothing sets q,\n  // so it must remember its old value. That memory is the latch.\n  always @(*)\n    if (enable)\n      q = d;\n\nendmodule\n",
  "testbench": "module tb;\n  reg enable, d;\n  wire q;\n\n  d_latch dut (.enable(enable), .d(d), .q(q));\n\n  initial begin\n    $monitor(\"t=%0t  enable=%b d=%b  q=%b\", $time, enable, d, q);\n    enable = 0; d = 0;      // q is X: nothing has been stored yet\n    #5 enable = 1;          // the door opens, q becomes 0\n    #5 d = 1;               // q follows\n    #5 enable = 0;          // the door closes\n    #5 d = 0;               // q does not care any more\n    #5 $finish;\n  end\nendmodule\n"
 },
 {
  "id": "dff",
  "group": "Clocked",
  "name": "D flip-flop",
  "note": "Change d. Nothing happens until you press the clock. q is X until then.",
  "try": "Change posedge to negedge and watch when q moves in the waveform.",
  "viva": [
   "What does posedge mean?",
   "The moment a signal goes from 0 to 1."
  ],
  "design": "// The basic memory cell of digital circuits. It copies d at the clock edge.\nmodule dff (\n  input      clk,\n  input      d,\n  output reg q\n);\n\n  // Runs only at the moment clk goes from 0 to 1.\n  // At all other times q keeps its value.\n  always @(posedge clk)\n    q <= d;               // <= is used for flip-flops\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, d = 0;\n  wire q;\n\n  dff dut (.clk(clk), .d(d), .q(q));\n\n  always #5 clk = ~clk;   // a clock: flips every 5 units, so one cycle is 10\n\n  initial begin\n    $monitor(\"t=%0t  d=%b  q=%b\", $time, d, q);\n    #12 d = 1;            // changed between edges, so q waits\n    #10 d = 0;\n    #4  d = 1;            // a short pulse that ends before the next edge...\n    #2  d = 0;            // ...so the flip-flop never sees it\n    #14 $finish;\n  end\nendmodule\n"
 },
 {
  "id": "dff-reset",
  "group": "Clocked",
  "name": "Flip-flop with asynchronous reset",
  "note": "Set q to 1, then drop rst_n to 0 without touching the clock. q clears at once.",
  "try": "Remove \"or negedge rst_n\". The reset now waits for the clock.",
  "viva": [
   "What is the difference between synchronous and asynchronous reset?",
   "An asynchronous reset works at once. A synchronous one waits for the next clock edge."
  ],
  "design": "// rst_n: the _n means \"active low\", so 0 means reset.\nmodule dff_reset (\n  input      clk,\n  input      rst_n,\n  input      d,\n  output reg q\n);\n\n  // The block wakes up for the clock OR for the reset.\n  // That is what makes the reset asynchronous.\n  always @(posedge clk or negedge rst_n)\n    if (!rst_n)           // reset is checked first, so it always wins\n      q <= 1'b0;\n    else\n      q <= d;\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst_n = 0, d = 1;\n  wire q;\n\n  dff_reset dut (.clk(clk), .rst_n(rst_n), .d(d), .q(q));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    $monitor(\"t=%0t  rst_n=%b d=%b  q=%b\", $time, rst_n, d, q);\n    #12 rst_n = 1;        // leave reset\n    #10 ;                 // the edge at 15 copies d\n    #5  rst_n = 0;        // reset between edges: q clears right away\n    #5  $finish;\n  end\nendmodule\n"
 },
 {
  "id": "dff-enable",
  "group": "Clocked",
  "name": "Flip-flop with enable",
  "note": "With en at 0 the clock has no effect. This is how a register waits for its turn.",
  "try": "Give it an 8-bit d and q.",
  "viva": [
   "Why is there no latch here, though \"else\" is missing?",
   "Because the block has a clock. Holding a value is normal for a flip-flop."
  ],
  "design": "// Loads d only when en is 1. Otherwise it keeps its value.\nmodule dff_enable (\n  input      clk, rst,\n  input      en,\n  input      d,\n  output reg q\n);\n\n  always @(posedge clk)\n    if (rst)\n      q <= 1'b0;          // synchronous reset: waits for the clock\n    else if (en)\n      q <= d;\n    // no else: in a clocked block that simply means \"keep the old value\"\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, en = 0, d = 1;\n  wire q;\n\n  dff_enable dut (.clk(clk), .rst(rst), .en(en), .d(d), .q(q));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) $display(\"after reset:   q=%b\", q);\n    rst = 0;\n    @(negedge clk) $display(\"en=0, d=1:     q=%b (ignored)\", q);\n    en = 1;\n    @(negedge clk) $display(\"en=1, d=1:     q=%b (loaded)\", q);\n    en = 0; d = 0;\n    @(negedge clk) $display(\"en=0, d=0:     q=%b (held)\", q);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "jk-ff",
  "group": "Clocked",
  "name": "JK flip-flop",
  "note": "Set j and k to 1 and press the clock a few times. q toggles.",
  "try": "Build a T flip-flop from this by joining j and k.",
  "viva": [
   "What happens when j and k are both 1?",
   "q toggles: it becomes the opposite of its old value."
  ],
  "design": "// j sets, k clears, both together toggle.\nmodule jk_ff (\n  input      clk, rst,\n  input      j, k,\n  output reg q,\n  output     q_bar\n);\n\n  always @(posedge clk)\n    if (rst)\n      q <= 1'b0;\n    else\n      case ({j, k})          // join j and k so one case handles both\n        2'b00: q <= q;       // hold\n        2'b01: q <= 1'b0;    // clear\n        2'b10: q <= 1'b1;    // set\n        2'b11: q <= ~q;      // toggle\n      endcase\n\n  assign q_bar = ~q;\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, j = 0, k = 0;\n  wire q, q_bar;\n\n  jk_ff dut (.clk(clk), .rst(rst), .j(j), .k(k), .q(q), .q_bar(q_bar));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    {j, k} = 2'b10; @(negedge clk) $display(\"set:    q=%b\", q);\n    {j, k} = 2'b00; @(negedge clk) $display(\"hold:   q=%b\", q);\n    {j, k} = 2'b11; @(negedge clk) $display(\"toggle: q=%b\", q);\n    {j, k} = 2'b11; @(negedge clk) $display(\"toggle: q=%b\", q);\n    {j, k} = 2'b01; @(negedge clk) $display(\"clear:  q=%b\", q);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-ff",
  "group": "Clocked",
  "name": "T flip-flop",
  "note": "With t at 1, q changes on every clock, so it runs at half the clock's speed.",
  "try": "Feed q into the clock of a second T flip-flop. You get a quarter of the speed.",
  "viva": [
   "How does a T flip-flop divide a clock by 2?",
   "It needs two clock edges to go up and come down again, so its output is half as fast."
  ],
  "design": "// Toggles when t is 1, holds when t is 0.\nmodule t_ff (\n  input      clk, rst,\n  input      t,\n  output reg q\n);\n\n  always @(posedge clk)\n    if (rst)\n      q <= 1'b0;       // without this q would stay X, as it depends on itself\n    else\n      q <= q ^ t;      // XOR with 1 flips, XOR with 0 keeps\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, t = 0;\n  wire q;\n  integer i;\n\n  t_ff dut (.clk(clk), .rst(rst), .t(t), .q(q));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    t = 1;\n    for (i = 0; i < 4; i = i + 1)\n      @(negedge clk) $display(\"t=1  q=%b\", q);\n    t = 0;\n    @(negedge clk) $display(\"t=0  q=%b (held)\", q);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "register8",
  "group": "Clocked",
  "name": "8-bit register",
  "note": "Type a number into d, turn load on, and press the clock.",
  "try": "Add a second output that shows the previous value.",
  "viva": [
   "What is a register?",
   "A group of flip-flops that share a clock and store one value."
  ],
  "design": "// Eight flip-flops working together to store one byte.\nmodule register8 (\n  input            clk, rst,\n  input            load,\n  input      [7:0] d,\n  output reg [7:0] q\n);\n\n  always @(posedge clk)\n    if (rst)\n      q <= 8'd0;\n    else if (load)\n      q <= d;            // all 8 bits are copied at the same edge\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, load = 0;\n  reg [7:0] d = 0;\n  wire [7:0] q;\n\n  register8 dut (.clk(clk), .rst(rst), .load(load), .d(d), .q(q));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    d = 8'd200; load = 1;\n    @(negedge clk) $display(\"loaded:   q=%0d\", q);\n    d = 8'd55; load = 0;\n    @(negedge clk) $display(\"load off: q=%0d\", q);\n    load = 1;\n    @(negedge clk) $display(\"loaded:   q=%0d\", q);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "shift-register",
  "group": "Clocked",
  "name": "Shift register",
  "note": "Set din, press the clock, and watch the bit walk to the left.",
  "try": "Change one line so that the bits move to the right.",
  "viva": [
   "Why must the shift use <= and not =?",
   "With <=, every bit reads its neighbour's old value. With =, one bit could race through several places in one clock."
  ],
  "design": "// Bits move one place at every clock, like people in a queue.\nmodule shift_register (\n  input            clk, rst,\n  input            din,        // serial in: one bit at a time\n  output reg [3:0] q,          // parallel out: see all four\n  output           dout        // serial out: the oldest bit\n);\n\n  always @(posedge clk)\n    if (rst)\n      q <= 4'b0000;\n    else\n      q <= {q[2:0], din};      // drop the left bit, add din on the right\n\n  assign dout = q[3];\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, din = 0;\n  wire [3:0] q;\n  wire dout;\n  reg [6:0] bits = 7'b1011000;\n  integer i;\n\n  shift_register dut (.clk(clk), .rst(rst), .din(din), .q(q), .dout(dout));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    for (i = 6; i >= 0; i = i - 1) begin\n      din = bits[i];           // send the left bit first\n      @(negedge clk) $display(\"sent %b  q=%b  dout=%b\", din, q, dout);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "piso",
  "group": "Clocked",
  "name": "Parallel in, serial out",
  "note": "Load a value, then turn load off and clock it out one bit at a time.",
  "try": "Add a counter that tells you when all bits have been sent.",
  "viva": [
   "Where is a PISO register used?",
   "In serial links such as UART and SPI, where a whole byte is sent over one wire."
  ],
  "design": "// Loads 4 bits together, then sends them out one by one.\nmodule piso (\n  input        clk, rst,\n  input        load,\n  input  [3:0] data,\n  output       dout\n);\n\n  reg [3:0] store;\n\n  always @(posedge clk)\n    if (rst)\n      store <= 4'b0000;\n    else if (load)\n      store <= data;                 // take all four at once\n    else\n      store <= {store[2:0], 1'b0};   // move up, fill the gap with 0\n\n  assign dout = store[3];            // the left bit goes out first\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, load = 0;\n  reg [3:0] data = 4'b1101;\n  wire dout;\n  integer i;\n\n  piso dut (.clk(clk), .rst(rst), .load(load), .data(data), .dout(dout));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0; load = 1;\n    @(negedge clk) load = 0;\n    $write(\"Loaded %b, came out as \", data);\n    for (i = 0; i < 4; i = i + 1) begin\n      $write(\"%b\", dout);            // $write stays on the same line\n      @(negedge clk);\n    end\n    $display(\"\");\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "universal-shift",
  "group": "Clocked",
  "name": "Universal shift register",
  "note": "mode 0 holds, 1 shifts right, 2 shifts left, 3 loads.",
  "try": "Change mode 1 so that it rotates instead of shifting.",
  "viva": [
   "Why is it called universal?",
   "One circuit can hold, shift both ways and load, so it can replace every other kind of shift register."
  ],
  "design": "// Four jobs in one register, chosen by mode.\nmodule universal_shift (\n  input            clk, rst,\n  input      [1:0] mode,\n  input            in_left,     // enters from the left when shifting right\n  input            in_right,    // enters from the right when shifting left\n  input      [3:0] data,\n  output reg [3:0] q\n);\n\n  always @(posedge clk)\n    if (rst)\n      q <= 4'b0000;\n    else\n      case (mode)\n        2'd0: q <= q;                      // hold\n        2'd1: q <= {in_left, q[3:1]};      // shift right\n        2'd2: q <= {q[2:0], in_right};     // shift left\n        2'd3: q <= data;                   // load\n      endcase\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, in_left = 0, in_right = 1;\n  reg [1:0] mode = 0;\n  reg [3:0] data = 4'b0110;\n  wire [3:0] q;\n\n  universal_shift dut (.clk(clk), .rst(rst), .mode(mode), .in_left(in_left), .in_right(in_right), .data(data), .q(q));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    mode = 3; @(negedge clk) $display(\"load:        %b\", q);\n    mode = 1; @(negedge clk) $display(\"shift right: %b\", q);\n    mode = 2; @(negedge clk) $display(\"shift left:  %b\", q);\n    mode = 0; @(negedge clk) $display(\"hold:        %b\", q);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "ring-counter",
  "group": "Clocked",
  "name": "Ring counter",
  "note": "One lit lamp goes round and round. Reset first, then let the clock run.",
  "try": "Start with two 1s in place of one.",
  "viva": [
   "How many states does a 4-bit ring counter have?",
   "Four, one for each place the 1 can be. A normal 4-bit counter has 16."
  ],
  "design": "// A single 1 travels in a circle.\nmodule ring_counter (\n  input            clk, rst,\n  output reg [3:0] q\n);\n\n  always @(posedge clk)\n    if (rst)\n      q <= 4'b0001;            // must start with one 1, or nothing would move\n    else\n      q <= {q[2:0], q[3]};     // the bit that falls off comes back in\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1;\n  wire [3:0] q;\n  integer i;\n\n  ring_counter dut (.clk(clk), .rst(rst), .q(q));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    for (i = 0; i < 6; i = i + 1) begin\n      $display(\"%b\", q);\n      @(negedge clk);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "johnson-counter",
  "group": "Clocked",
  "name": "Johnson counter",
  "note": "The lamps fill up from one side, then empty. Look at the States tab.",
  "try": "Compare its States tab with the ring counter's.",
  "viva": [
   "How many states does an n-bit Johnson counter have?",
   "2n. That is twice a ring counter, because the inverted bit is fed back."
  ],
  "design": "// A ring counter with a twist: the last bit is inverted before it returns.\nmodule johnson_counter (\n  input            clk, rst,\n  output reg [3:0] q\n);\n\n  always @(posedge clk)\n    if (rst)\n      q <= 4'b0000;\n    else\n      q <= {q[2:0], ~q[3]};    // the ~ is the only difference from a ring counter\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1;\n  wire [3:0] q;\n  integer i;\n\n  johnson_counter dut (.clk(clk), .rst(rst), .q(q));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    for (i = 0; i < 9; i = i + 1) begin     // 8 states, then it repeats\n      $display(\"%0d: %b\", i, q);\n      @(negedge clk);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "counter",
  "group": "Clocked",
  "name": "4-bit up/down counter",
  "note": "q shows X at first. Click the X to find out why, then fix it with the switches.",
  "try": "Stop the counter at 15 when counting up, so that it doesn't wrap to 0.",
  "viva": [
   "What comes after 15 in a 4-bit counter?",
   "0. The fifth bit has nowhere to go, so the count wraps round."
  ],
  "design": "// Counts up or down while en is 1.\nmodule counter (\n  input            clk,\n  input            rst,\n  input            en,\n  input            down,       // 0 = up, 1 = down\n  output reg [3:0] q\n);\n\n  always @(posedge clk or posedge rst)\n    if (rst)\n      q <= 4'd0;               // gives q its first known value\n    else if (en) begin\n      if (down)\n        q <= q - 1;            // from 0 this wraps to 15\n      else\n        q <= q + 1;            // from 15 this wraps to 0\n    end\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, en = 0, down = 0;\n  wire [3:0] q;\n\n  counter dut (.clk(clk), .rst(rst), .en(en), .down(down), .q(q));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    $monitor(\"t=%0t  en=%b down=%b  q=%0d\", $time, en, down, q);\n    #12 rst = 0; en = 1;\n    #60 down = 1;\n    #80 en = 0;\n    #20 $finish;\n  end\nendmodule\n"
 },
 {
  "id": "decade-counter",
  "group": "Clocked",
  "name": "Decade counter (0 to 9)",
  "note": "Counts 0 to 9 and starts again. carry is on during 9.",
  "try": "Change LAST to 5 to get the tens digit of a minute counter.",
  "viva": [
   "What is a mod-10 counter?",
   "One with 10 states, 0 to 9. It goes back to 0 after the tenth."
  ],
  "design": "// Counts 0 to 9, like one digit of a clock.\nmodule decade_counter (\n  input            clk, rst,\n  output reg [3:0] q,\n  output           carry        // tells the next digit to move\n);\n\n  localparam LAST = 4'd9;       // change this one line for another limit\n\n  assign carry = (q == LAST);\n\n  always @(posedge clk)\n    if (rst || carry)           // reset, or we have reached the last number\n      q <= 4'd0;\n    else\n      q <= q + 1;\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1;\n  wire [3:0] q;\n  wire carry;\n  integer i;\n\n  decade_counter dut (.clk(clk), .rst(rst), .q(q), .carry(carry));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    for (i = 0; i < 12; i = i + 1) begin\n      $write(\"%0d%s \", q, carry ? \"*\" : \"\");   // * marks the carry\n      @(negedge clk);\n    end\n    $display(\"\");\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "fsm-parity",
  "group": "State machines",
  "name": "Odd or even: the smallest state machine",
  "note": "Two states. Each 1 on x flips the state. Open the States tab to see it drawn.",
  "try": "Make a machine that turns on after exactly three 1s.",
  "viva": [
   "What are the parts of a state machine?",
   "A state register that remembers, next-state logic that decides, and output logic that shows."
  ],
  "design": "// Remembers whether it has seen an odd or even number of 1s.\nmodule odd_even (\n  input  clk, rst,\n  input  x,\n  output odd\n);\n\n  localparam EVEN = 1'b0, ODD = 1'b1;   // give each state a name\n  reg state, next;\n\n  // 1. State register: the only part with memory\n  always @(posedge clk)\n    if (rst) state <= EVEN;\n    else     state <= next;\n\n  // 2. Next-state logic: where to go from here?\n  always @(*)\n    case (state)\n      EVEN:    next = x ? ODD  : EVEN;\n      ODD:     next = x ? EVEN : ODD;\n      default: next = EVEN;             // a safe place if the state is unknown\n    endcase\n\n  // 3. Output logic\n  assign odd = (state == ODD);\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, x = 0;\n  wire odd;\n  reg [7:0] bits = 8'b1101_0110;\n  integer i;\n\n  odd_even dut (.clk(clk), .rst(rst), .x(x), .odd(odd));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    for (i = 7; i >= 0; i = i - 1) begin\n      x = bits[i];\n      @(negedge clk) $display(\"x=%b  odd=%b\", x, odd);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "moore-101",
  "group": "State machines",
  "name": "Sequence detector 101 (Moore)",
  "note": "Send 1, 0, 1 on x with a clock press after each. found lights up on the clock after the last 1.",
  "try": "Send 10101. How many times is it found, and why?",
  "viva": [
   "What makes a machine a Moore machine?",
   "Its outputs depend only on the state, not on the inputs."
  ],
  "design": "// Lights up after seeing 1, 0, 1 in a row. Overlaps count too.\nmodule moore_101 (\n  input  clk, rst,\n  input  x,\n  output found\n);\n\n  // Each state says how much of 101 we have seen so far.\n  localparam NONE = 2'd0, GOT_1 = 2'd1, GOT_10 = 2'd2, GOT_101 = 2'd3;\n  reg [1:0] state, next;\n\n  always @(posedge clk)\n    if (rst) state <= NONE;\n    else     state <= next;\n\n  always @(*)\n    case (state)\n      NONE:    next = x ? GOT_1   : NONE;\n      GOT_1:   next = x ? GOT_1   : GOT_10;   // another 1 is still a good start\n      GOT_10:  next = x ? GOT_101 : NONE;     // 100 is useless, so start again\n      GOT_101: next = x ? GOT_1   : GOT_10;   // the last 1 can start a new 101\n    endcase\n\n  // Moore: the output looks at the state only.\n  assign found = (state == GOT_101);\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, x = 0;\n  wire found;\n  reg [8:0] bits = 9'b1_0101_1010;\n  integer i, count;\n\n  moore_101 dut (.clk(clk), .rst(rst), .x(x), .found(found));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    count = 0;\n    @(negedge clk) rst = 0;\n    for (i = 8; i >= 0; i = i - 1) begin\n      x = bits[i];\n      @(negedge clk);\n      if (found) count = count + 1;\n      $display(\"x=%b  state=%0d  found=%b\", x, dut.state, found);\n    end\n    $display(\"101 was found %0d times in %b\", count, bits);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "mealy-1011",
  "group": "State machines",
  "name": "Sequence detector 1011 (Mealy)",
  "note": "Send 1, 0, 1, then set x to 1. found lights up before you press the clock.",
  "try": "Rewrite it as a Moore machine. How many states do you need?",
  "viva": [
   "Mealy or Moore: which reacts sooner?",
   "Mealy. Its output also looks at the input, so it can react in the same clock cycle."
  ],
  "design": "// Finds 1011. A Mealy machine reacts in the same cycle as the last bit.\nmodule mealy_1011 (\n  input  clk, rst,\n  input  x,\n  output found\n);\n\n  localparam S0 = 2'd0, S1 = 2'd1, S10 = 2'd2, S101 = 2'd3;\n  reg [1:0] state, next;\n\n  always @(posedge clk)\n    if (rst) state <= S0;\n    else     state <= next;\n\n  always @(*)\n    case (state)\n      S0:   next = x ? S1   : S0;\n      S1:   next = x ? S1   : S10;\n      S10:  next = x ? S101 : S0;\n      S101: next = x ? S1   : S10;    // 1011 ends in 1, which can start again\n    endcase\n\n  // Mealy: the output uses the state AND the input,\n  // so one state fewer is needed than in a Moore machine.\n  assign found = (state == S101) && x;\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, x = 0;\n  wire found;\n  reg [9:0] bits = 10'b10_1101_1011;\n  integer i;\n\n  mealy_1011 dut (.clk(clk), .rst(rst), .x(x), .found(found));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    for (i = 9; i >= 0; i = i - 1) begin\n      x = bits[i];\n      #1 $display(\"x=%b  state=%0d  found=%b\", x, dut.state, found);  // read before the clock edge\n      @(negedge clk);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "edge-detector",
  "group": "State machines",
  "name": "Edge detector",
  "note": "Turn button on and press the clock twice. pulse is on for one cycle only.",
  "try": "Add an output that pulses when the button is released.",
  "viva": [
   "Why turn a level into a pulse?",
   "A person holds a button for millions of clock cycles. The circuit usually needs to act once per press."
  ],
  "design": "// Gives a one-clock pulse when a signal goes from 0 to 1.\nmodule edge_detector (\n  input      clk, rst,\n  input      button,\n  output reg pulse\n);\n\n  reg last;                         // what button was at the last clock\n\n  always @(posedge clk)\n    if (rst) begin\n      last   <= 1'b0;\n      pulse  <= 1'b0;\n    end else begin\n      last   <= button;             // remember for next time\n      pulse  <= button & ~last;     // on now, but off last time = a new press\n    end\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, button = 0;\n  wire pulse;\n  integer i;\n\n  edge_detector dut (.clk(clk), .rst(rst), .button(button), .pulse(pulse));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    for (i = 0; i < 8; i = i + 1) begin\n      button = (i >= 2 && i < 6);      // held for 4 clocks\n      @(negedge clk) $display(\"button=%b  pulse=%b\", button, pulse);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "debouncer",
  "group": "State machines",
  "name": "Button debouncer",
  "note": "Flip button on and press the clock 4 times. clean changes only after the input has been steady.",
  "try": "Change LIMIT and see how long it waits.",
  "viva": [
   "What is contact bounce?",
   "Metal contacts bounce for a few milliseconds when pressed, so one press looks like many."
  ],
  "design": "// A real button bounces. We accept a change only after it stays steady.\nmodule debouncer (\n  input      clk, rst,\n  input      button,          // noisy\n  output reg clean            // steady\n);\n\n  localparam LIMIT = 2'd3;    // how long it must be steady (tiny, for testing)\n  reg [1:0] count;\n\n  always @(posedge clk)\n    if (rst) begin\n      clean <= 1'b0;\n      count <= 2'd0;\n    end else if (button == clean)\n      count <= 2'd0;          // nothing new, or it bounced back: start again\n    else if (count == LIMIT) begin\n      clean <= button;        // steady for long enough: believe it\n      count <= 2'd0;\n    end else\n      count <= count + 1;     // different, keep waiting\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, button = 0;\n  wire clean;\n  reg [15:0] noisy = 16'b0101_1011_1111_1111;   // bounces, then settles at 1\n  integer i;\n\n  debouncer dut (.clk(clk), .rst(rst), .button(button), .clean(clean));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    for (i = 15; i >= 0; i = i - 1) begin\n      button = noisy[i];\n      @(negedge clk) $display(\"button=%b  clean=%b\", button, clean);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "traffic-light",
  "group": "State machines",
  "name": "Traffic light",
  "note": "Reset, then let the clock run. The States tab draws the full cycle.",
  "try": "Add a pedestrian button that shortens the green time.",
  "viva": [
   "Why does this machine need a timer as well as a state?",
   "The state says which light is on. The timer says how long it should stay on."
  ],
  "design": "// Green for 5 clocks, yellow for 2, red for 4, and round again.\nmodule traffic_light (\n  input      clk, rst,\n  output reg red, yellow, green\n);\n\n  localparam RED = 2'd0, GREEN = 2'd1, YELLOW = 2'd2;\n  reg [1:0] state;\n  reg [2:0] timer;                    // clocks left in this state\n\n  always @(posedge clk)\n    if (rst) begin\n      state <= RED;\n      timer <= 0;\n    end else if (timer == 0)          // time is up: move to the next light\n      case (state)\n        RED:     begin state <= GREEN;  timer <= 4; end   // 4,3,2,1,0 = 5 clocks\n        GREEN:   begin state <= YELLOW; timer <= 1; end\n        default: begin state <= RED;    timer <= 3; end\n      endcase\n    else\n      timer <= timer - 1;             // keep waiting\n\n  // Exactly one lamp for each state\n  always @(*) begin\n    red    = (state == RED);\n    yellow = (state == YELLOW);\n    green  = (state == GREEN);\n  end\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1;\n  wire red, yellow, green;\n  integer i;\n\n  traffic_light dut (.clk(clk), .rst(rst), .red(red), .yellow(yellow), .green(green));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    for (i = 0; i < 14; i = i + 1) begin\n      $display(\"clock %2d: %s\", i, green ? \"GREEN\" : yellow ? \"YELLOW\" : \"RED\");\n      @(negedge clk);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "code-lock",
  "group": "State machines",
  "name": "Code lock",
  "note": "The code is 2, 3, 1. Set key and press the clock for each digit. One wrong key starts it again.",
  "try": "Change the code, or add a fourth digit.",
  "viva": [
   "What happens after a wrong key?",
   "The machine goes back to the start, so all three keys must be right and in order."
  ],
  "design": "// Opens only for the keys 2, 3, 1 in that order.\nmodule code_lock (\n  input        clk, rst,\n  input        press,          // 1 when a key is being pressed\n  input  [1:0] key,\n  output       open\n);\n\n  localparam START = 2'd0, ONE_OK = 2'd1, TWO_OK = 2'd2, OPEN = 2'd3;\n  reg [1:0] state, next;\n\n  always @(posedge clk)\n    if (rst) state <= START;\n    else     state <= next;\n\n  always @(*) begin\n    next = state;              // no key pressed: stay where we are\n    if (press)\n      case (state)\n        START:   next = (key == 2'd2) ? ONE_OK : START;\n        // a wrong key that happens to be the first digit still counts as a start\n        ONE_OK:  next = (key == 2'd3) ? TWO_OK : (key == 2'd2) ? ONE_OK : START;\n        TWO_OK:  next = (key == 2'd1) ? OPEN   : (key == 2'd2) ? ONE_OK : START;\n        OPEN:    next = START;   // any key locks it again\n      endcase\n  end\n\n  assign open = (state == OPEN);\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, press = 0;\n  reg [1:0] key = 0;\n  wire open;\n\n  code_lock dut (.clk(clk), .rst(rst), .press(press), .key(key), .open(open));\n\n  always #5 clk = ~clk;\n\n  task push(input [1:0] k);\n    begin\n      key = k; press = 1;\n      @(negedge clk) press = 0;\n      $display(\"key %0d  open=%b\", k, open);\n    end\n  endtask\n\n  initial begin\n    @(negedge clk) rst = 0;\n    push(2); push(3); push(0);    // last digit wrong\n    push(2); push(3); push(1);    // correct\n    push(0);                      // locks again\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "vending",
  "group": "State machines",
  "name": "Vending machine",
  "note": "A drink costs 15. Set coin to 1 for a 5 and 2 for a 10. Too much money gives change.",
  "try": "Raise the price to 20.",
  "viva": [
   "Why is the output a register here?",
   "So that dispense and change stay on for one full, clean clock cycle."
  ],
  "design": "// Takes coins of 5 and 10. A drink costs 15.\nmodule vending (\n  input            clk, rst,\n  input      [1:0] coin,        // 0 = none, 1 = five, 2 = ten\n  output reg       dispense,\n  output reg       change       // 1 = give back 5\n);\n\n  localparam HAVE_0 = 2'd0, HAVE_5 = 2'd1, HAVE_10 = 2'd2;\n  localparam FIVE = 2'd1, TEN = 2'd2;\n  reg [1:0] state;\n\n  always @(posedge clk)\n    if (rst) begin\n      state    <= HAVE_0;\n      dispense <= 0;\n      change   <= 0;\n    end else begin\n      dispense <= 0;            // off, unless a line below turns it on\n      change   <= 0;\n      case (state)\n        HAVE_0:\n          if (coin == FIVE)     state <= HAVE_5;\n          else if (coin == TEN) state <= HAVE_10;\n        HAVE_5:\n          if (coin == FIVE)     state <= HAVE_10;\n          else if (coin == TEN) begin          // 5 + 10 = 15\n            state <= HAVE_0; dispense <= 1;\n          end\n        default:                                // we have 10\n          if (coin == FIVE) begin              // 10 + 5 = 15\n            state <= HAVE_0; dispense <= 1;\n          end else if (coin == TEN) begin      // 10 + 10 = 20, give 5 back\n            state <= HAVE_0; dispense <= 1; change <= 1;\n          end\n      endcase\n    end\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1;\n  reg [1:0] coin = 0;\n  wire dispense, change;\n\n  vending dut (.clk(clk), .rst(rst), .coin(coin), .dispense(dispense), .change(change));\n\n  always #5 clk = ~clk;\n\n  task insert(input [1:0] c);\n    begin\n      coin = c;\n      @(negedge clk) coin = 0;\n      $display(\"coin %2d  dispense=%b change=%b\", c * 5, dispense, change);\n    end\n  endtask\n\n  initial begin\n    @(negedge clk) rst = 0;\n    insert(1); insert(1); insert(1);   // 5 + 5 + 5\n    insert(2); insert(2);              // 10 + 10\n    insert(1); insert(2);              // 5 + 10\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "ram",
  "group": "Memory and projects",
  "name": "Small memory (RAM)",
  "note": "Read an address before writing it. Click the X to see that nothing was stored there yet.",
  "try": "Fill the memory with 0 using an initial block and a for loop.",
  "viva": [
   "How many address bits does a 16-word memory need?",
   "4, because 2 to the power 4 is 16."
  ],
  "design": "// 16 places, each holding 8 bits.\nmodule ram16 (\n  input            clk,\n  input            we,          // write enable\n  input      [3:0] addr,        // 4 bits choose 1 of 16\n  input      [7:0] din,\n  output reg [7:0] dout\n);\n\n  //  size of one word    how many words\n  reg [7:0] mem [0:15];\n\n  always @(posedge clk) begin\n    if (we)\n      mem[addr] <= din;         // store\n    dout <= mem[addr];          // read gives the OLD value while writing\n  end\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, we = 0;\n  reg [3:0] addr = 0;\n  reg [7:0] din = 0;\n  wire [7:0] dout;\n  integer i, wrong;\n\n  ram16 dut (.clk(clk), .we(we), .addr(addr), .din(din), .dout(dout));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    wrong = 0;\n    @(negedge clk) $display(\"before writing: dout=%h\", dout);\n    we = 1;\n    for (i = 0; i < 16; i = i + 1) begin\n      addr = i; din = i * 10;\n      @(negedge clk);\n    end\n    we = 0;\n    for (i = 0; i < 16; i = i + 1) begin\n      addr = i;\n      @(negedge clk) if (dout !== i * 10) wrong = wrong + 1;\n    end\n    $display(\"wrote and read 16 words, %0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "register-file",
  "group": "Memory and projects",
  "name": "Register file",
  "note": "Write to a register, then read it on either port. Register 0 is always 0.",
  "try": "Make it 8 registers.",
  "viva": [
   "Why two read ports?",
   "An instruction such as add r3, r1, r2 needs two values at the same time."
  ],
  "design": "// The set of registers inside a processor: two reads and one write per clock.\nmodule register_file (\n  input        clk,\n  input        we,\n  input  [1:0] waddr,\n  input  [7:0] wdata,\n  input  [1:0] raddr1, raddr2,\n  output [7:0] rdata1, rdata2\n);\n\n  reg [7:0] regs [0:3];\n\n  always @(posedge clk)\n    if (we)\n      regs[waddr] <= wdata;\n\n  // Reading needs no clock. Register 0 always reads as 0, as in RISC-V.\n  assign rdata1 = (raddr1 == 0) ? 8'd0 : regs[raddr1];\n  assign rdata2 = (raddr2 == 0) ? 8'd0 : regs[raddr2];\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, we = 0;\n  reg [1:0] waddr = 0, raddr1 = 0, raddr2 = 0;\n  reg [7:0] wdata = 0;\n  wire [7:0] rdata1, rdata2;\n\n  register_file dut (.clk(clk), .we(we), .waddr(waddr), .wdata(wdata),\n                     .raddr1(raddr1), .raddr2(raddr2), .rdata1(rdata1), .rdata2(rdata2));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    we = 1;\n    waddr = 1; wdata = 11; @(negedge clk);\n    waddr = 2; wdata = 22; @(negedge clk);\n    waddr = 0; wdata = 99; @(negedge clk);     // allowed, but has no visible effect\n    we = 0;\n    raddr1 = 1; raddr2 = 2; #1 $display(\"r1=%0d r2=%0d\", rdata1, rdata2);\n    raddr1 = 0;             #1 $display(\"r0=%0d (always 0)\", rdata1);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "fifo",
  "group": "Memory and projects",
  "name": "FIFO queue",
  "note": "Push a few numbers, then pop them. They come out in the same order.",
  "try": "Add an output that shows how many items are inside.",
  "viva": [
   "How can you tell full from empty when both pointers are equal?",
   "Use one extra bit in each pointer. If the extra bits differ it is full, if they match it is empty."
  ],
  "design": "// First in, first out. Used between parts that work at different speeds.\nmodule fifo (\n  input            clk, rst,\n  input            push, pop,\n  input      [7:0] din,\n  output     [7:0] dout,         // the oldest item\n  output           empty, full\n);\n\n  reg [7:0] mem [0:3];           // room for 4 items\n  reg [2:0] wr, rd;              // 2 bits of address + 1 extra bit\n\n  // Same place, same extra bit: nothing inside.\n  assign empty = (wr == rd);\n  // Same place, different extra bit: the writer is one full lap ahead.\n  assign full  = (wr[1:0] == rd[1:0]) && (wr[2] != rd[2]);\n\n  assign dout = mem[rd[1:0]];\n\n  always @(posedge clk)\n    if (rst) begin\n      wr <= 0;\n      rd <= 0;\n    end else begin\n      if (push && !full) begin   // never write into a full queue\n        mem[wr[1:0]] <= din;\n        wr <= wr + 1;\n      end\n      if (pop && !empty)         // never read from an empty one\n        rd <= rd + 1;\n    end\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, push = 0, pop = 0;\n  reg [7:0] din = 0;\n  wire [7:0] dout;\n  wire empty, full;\n  integer i;\n\n  fifo dut (.clk(clk), .rst(rst), .push(push), .pop(pop), .din(din), .dout(dout), .empty(empty), .full(full));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    push = 1;\n    for (i = 1; i <= 5; i = i + 1) begin       // the 5th will not fit\n      din = i * 11;\n      @(negedge clk) $display(\"pushed %0d  full=%b\", din, full);\n    end\n    push = 0; pop = 1;\n    while (!empty) begin\n      $display(\"popped %0d\", dout);\n      @(negedge clk);\n    end\n    $display(\"empty=%b\", empty);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "stack",
  "group": "Memory and projects",
  "name": "Stack (LIFO)",
  "note": "Push 1, 2, 3 and pop. They come out as 3, 2, 1.",
  "try": "What should happen if push and pop are on together?",
  "viva": [
   "Where does a processor use a stack?",
   "For function calls: it stores the return address and gives back the latest one first."
  ],
  "design": "// Last in, first out, like a pile of plates.\nmodule stack (\n  input        clk, rst,\n  input        push, pop,\n  input  [7:0] din,\n  output [7:0] top,\n  output       empty, full\n);\n\n  reg [7:0] mem [0:3];\n  reg [2:0] count;               // how many items: 0 to 4\n\n  assign empty = (count == 0);\n  assign full  = (count == 4);\n  // The top item is one below count. When empty, show 0 instead of junk.\n  assign top   = empty ? 8'd0 : mem[count[1:0] - 2'd1];\n\n  always @(posedge clk)\n    if (rst)\n      count <= 0;\n    else if (push && !full) begin\n      mem[count[1:0]] <= din;\n      count <= count + 1;\n    end else if (pop && !empty)\n      count <= count - 1;        // no need to erase: it will be overwritten\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, push = 0, pop = 0;\n  reg [7:0] din = 0;\n  wire [7:0] top;\n  wire empty, full;\n  integer i;\n\n  stack dut (.clk(clk), .rst(rst), .push(push), .pop(pop), .din(din), .top(top), .empty(empty), .full(full));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    push = 1;\n    for (i = 1; i <= 4; i = i + 1) begin\n      din = i;\n      @(negedge clk) $display(\"push %0d  top=%0d full=%b\", din, top, full);\n    end\n    push = 0; pop = 1;\n    while (!empty) begin\n      $display(\"pop %0d\", top);\n      @(negedge clk);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "lfsr",
  "group": "Memory and projects",
  "name": "Random-looking numbers (LFSR)",
  "note": "Reset, then let the clock run. It visits 15 numbers in a mixed order before repeating.",
  "try": "Change the seed. Then try a seed of 0 and see it get stuck.",
  "viva": [
   "Why must an LFSR never start at 0?",
   "XOR of zeros is 0, so it would stay at 0 forever."
  ],
  "design": "// Linear feedback shift register: simple hardware that makes numbers look random.\nmodule lfsr (\n  input            clk, rst,\n  output reg [3:0] q\n);\n\n  // These two places make the longest possible cycle for 4 bits.\n  wire feedback = q[3] ^ q[2];\n\n  always @(posedge clk)\n    if (rst)\n      q <= 4'b0001;               // the seed: anything except 0\n    else\n      q <= {q[2:0], feedback};\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1;\n  wire [3:0] q;\n  integer i;\n\n  lfsr dut (.clk(clk), .rst(rst), .q(q));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    for (i = 0; i < 16; i = i + 1) begin       // number 16 equals number 1\n      $write(\"%0d \", q);\n      @(negedge clk);\n    end\n    $display(\"\");\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "clock-divider",
  "group": "Memory and projects",
  "name": "Clock divider",
  "note": "Let the clock run and compare clk with slow in the waveform.",
  "try": "Set DIVIDE to 10.",
  "viva": [
   "Why divide a clock?",
   "An FPGA board's clock runs at millions of cycles a second, far too fast for a blinking LED."
  ],
  "design": "// Makes a slower square wave from a fast clock.\nmodule clock_divider #(\n  parameter DIVIDE = 6           // must be even\n)(\n  input      clk, rst,\n  output reg slow\n);\n\n  reg [7:0] count;\n\n  always @(posedge clk)\n    if (rst) begin\n      count <= 0;\n      slow  <= 0;\n    end else if (count == DIVIDE / 2 - 1) begin\n      count <= 0;\n      slow  <= ~slow;            // flip after half the period\n    end else\n      count <= count + 1;\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1;\n  wire slow;\n  integer last;\n\n  clock_divider #(.DIVIDE(6)) dut (.clk(clk), .rst(rst), .slow(slow));\n\n  always #5 clk = ~clk;          // period 10\n\n  initial begin\n    last = 0;\n    @(negedge clk) rst = 0;\n    repeat (4) begin\n      @(posedge slow) $display(\"slow rises at t=%0t  (gap %0d)\", $time, $time - last);\n      last = $time;\n    end\n    $finish;                     // the gap is 60 = 6 clocks\n  end\nendmodule\n"
 },
 {
  "id": "pwm",
  "group": "Memory and projects",
  "name": "PWM: dimming an LED",
  "note": "Set level, reset, and let the clock run. led is on for level out of every 16 clocks.",
  "try": "Make level rise by itself, so that the LED fades in.",
  "viva": [
   "How does PWM dim an LED?",
   "It switches the LED on and off too fast to see. The longer it is on, the brighter it looks."
  ],
  "design": "// Pulse width modulation: control brightness with an on/off signal.\nmodule pwm (\n  input        clk, rst,\n  input  [3:0] level,            // 0 = off, 15 = almost always on\n  output       led\n);\n\n  reg [3:0] count;               // runs 0 to 15 again and again\n\n  always @(posedge clk)\n    if (rst) count <= 0;\n    else     count <= count + 1;\n\n  assign led = (count < level);  // on for the first \"level\" clocks\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1;\n  reg [3:0] level = 0;\n  wire led;\n  integer i, on;\n\n  pwm dut (.clk(clk), .rst(rst), .level(level), .led(led));\n\n  always #5 clk = ~clk;\n\n  task measure(input [3:0] l);\n    begin\n      level = l; on = 0;\n      for (i = 0; i < 16; i = i + 1) begin\n        @(negedge clk) if (led) on = on + 1;\n      end\n      $display(\"level=%2d  on for %2d of 16 clocks\", l, on);\n    end\n  endtask\n\n  initial begin\n    @(negedge clk) rst = 0;\n    measure(0); measure(4); measure(8); measure(15);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "barrel-shifter",
  "group": "Memory and projects",
  "name": "Barrel shifter",
  "note": "Rotates by any amount in one step, with no clock.",
  "try": "Make it shift in zeros instead of rotating.",
  "viva": [
   "Why is it faster than a shift register?",
   "It moves by any amount at once. A shift register needs one clock for each place."
  ],
  "design": "// Rotates left by 0 to 7 places at once, using three layers of multiplexers.\nmodule barrel_shifter (\n  input  [7:0] data,\n  input  [2:0] amount,\n  output [7:0] out\n);\n\n  wire [7:0] by4, by2;\n\n  // Each layer uses one bit of amount: move by 4, by 2, by 1.\n  // Example: 5 = 4 + 1, so layers one and three are active.\n  assign by4 = amount[2] ? {data[3:0], data[7:4]} : data;\n  assign by2 = amount[1] ? {by4[5:0],  by4[7:6]}  : by4;\n  assign out = amount[0] ? {by2[6:0],  by2[7]}    : by2;\n\nendmodule\n",
  "testbench": "module tb;\n  reg [7:0] data;\n  reg [2:0] amount;\n  wire [7:0] out;\n  integer i;\n\n  barrel_shifter dut (.data(data), .amount(amount), .out(out));\n\n  initial begin\n    data = 8'b0001_0011;\n    for (i = 0; i < 8; i = i + 1) begin\n      amount = i; #5;\n      $display(\"rotate %b by %0d = %b\", data, amount, out);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "multiplier",
  "group": "Memory and projects",
  "name": "Shift-and-add multiplier",
  "note": "Set a and b, turn start on for one clock, then keep clocking until done.",
  "try": "Make it work for 8-bit numbers.",
  "viva": [
   "How many clocks does it need, and why?",
   "Four, one for each bit of b. It adds a shifted copy of a for every 1 in b."
  ],
  "design": "// Multiplies the way you do on paper, one digit per clock.\nmodule multiplier (\n  input            clk, rst,\n  input            start,\n  input      [3:0] a, b,\n  output reg [7:0] product,\n  output reg       done\n);\n\n  reg [7:0] a_shifted;\n  reg [3:0] b_left;             // bits of b not used yet\n  reg [2:0] steps;              // steps still to do\n\n  always @(posedge clk)\n    if (rst) begin\n      product <= 0; done <= 0; a_shifted <= 0; b_left <= 0; steps <= 0;\n    end else if (start) begin\n      product   <= 0;\n      done      <= 0;\n      a_shifted <= {4'b0000, a};      // room to move left\n      b_left    <= b;\n      steps     <= 4;\n    end else if (steps != 0) begin\n      if (b_left[0])                  // this digit is 1: add a\n        product <= product + a_shifted;\n      a_shifted <= a_shifted << 1;    // next column\n      b_left    <= b_left >> 1;       // next digit\n      steps     <= steps - 1;\n      done      <= (steps == 1);      // that was the last one\n    end\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, start = 0;\n  reg [3:0] a = 0, b = 0;\n  wire [7:0] product;\n  wire done;\n  integer i, wrong;\n\n  multiplier dut (.clk(clk), .rst(rst), .start(start), .a(a), .b(b), .product(product), .done(done));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    wrong = 0;\n    @(negedge clk) rst = 0;\n    for (i = 0; i < 256; i = i + 1) begin\n      {a, b} = i; start = 1;\n      @(negedge clk) start = 0;\n      while (!done) @(negedge clk);\n      if (product !== a * b) wrong = wrong + 1;\n      if (i == 8'hD7) $display(\"13 x 7 = %0d\", product);\n    end\n    $display(\"256 products, %0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "stopwatch",
  "group": "Memory and projects",
  "name": "Stopwatch with two digits",
  "note": "Turn run on and let the clock run. Two displays count 00 to 59.",
  "try": "Add a minutes digit.",
  "viva": [
   "Why does the tens digit move only sometimes?",
   "It moves only when the ones digit goes from 9 back to 0."
  ],
  "design": "// Shows one digit on a 7-segment display.\nmodule digit_to_seg (\n  input      [3:0] digit,\n  output reg [6:0] seg          // a b c d e f g\n);\n  always @(*)\n    case (digit)\n      0: seg = 7'b1111110;  1: seg = 7'b0110000;  2: seg = 7'b1101101;\n      3: seg = 7'b1111001;  4: seg = 7'b0110011;  5: seg = 7'b1011011;\n      6: seg = 7'b1011111;  7: seg = 7'b1110000;  8: seg = 7'b1111111;\n      9: seg = 7'b1111011;\n      default: seg = 7'b0000001;\n    endcase\nendmodule\n\n// Counts seconds, 00 to 59. One clock press is one second here.\nmodule stopwatch (\n  input        clk, rst,\n  input        run,\n  output [6:0] seg_tens, seg_ones\n);\n\n  reg [3:0] ones, tens;\n\n  always @(posedge clk)\n    if (rst) begin\n      ones <= 0;\n      tens <= 0;\n    end else if (run) begin\n      if (ones == 9) begin\n        ones <= 0;                               // 9 goes back to 0...\n        tens <= (tens == 5) ? 4'd0 : tens + 4'd1;  // ...and the tens digit moves\n      end else\n        ones <= ones + 1;\n    end\n\n  // The same module is used for both digits.\n  digit_to_seg d1 (.digit(tens), .seg(seg_tens));\n  digit_to_seg d0 (.digit(ones), .seg(seg_ones));\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, run = 0;\n  wire [6:0] seg_tens, seg_ones;\n  integer i;\n\n  stopwatch dut (.clk(clk), .rst(rst), .run(run), .seg_tens(seg_tens), .seg_ones(seg_ones));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0; run = 1;\n    for (i = 0; i <= 61; i = i + 1) begin\n      if (i < 2 || i == 10 || i > 57)\n        $display(\"second %2d shows %0d%0d\", i, dut.tens, dut.ones);\n      @(negedge clk);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "uart-tx",
  "group": "Memory and projects",
  "name": "UART transmitter",
  "note": "Set data to 65 (the letter A), turn send on for one clock, and watch tx in the waveform.",
  "try": "Add a parity bit before the stop bit.",
  "viva": [
   "What are the start and stop bits for?",
   "The line rests at 1. The start bit (0) says \"a byte is coming\". The stop bit (1) ends it."
  ],
  "design": "// Sends a byte over one wire: start bit, 8 data bits, stop bit.\nmodule uart_tx #(\n  parameter CLOCKS_PER_BIT = 2     // tiny for testing; real boards use hundreds\n)(\n  input        clk, rst,\n  input        send,\n  input  [7:0] data,\n  output       tx,\n  output       busy\n);\n\n  reg [9:0] frame;                 // everything still to be sent\n  reg [3:0] bits_left;\n  reg [7:0] wait_count;\n\n  assign busy = (bits_left != 0);\n  assign tx   = busy ? frame[0] : 1'b1;   // the line rests at 1\n\n  always @(posedge clk)\n    if (rst) begin\n      frame      <= 10'h3FF;\n      bits_left  <= 0;\n      wait_count <= 0;\n    end else if (!busy) begin\n      if (send) begin\n        frame      <= {1'b1, data, 1'b0};  // stop, data, start (sent from the right)\n        bits_left  <= 10;\n        wait_count <= 0;\n      end\n    end else if (wait_count == CLOCKS_PER_BIT - 1) begin\n      wait_count <= 0;\n      frame      <= {1'b1, frame[9:1]};    // move the next bit into place\n      bits_left  <= bits_left - 1;\n    end else\n      wait_count <= wait_count + 1;        // hold each bit long enough\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1, send = 0;\n  reg [7:0] data = \"A\", got;\n  wire tx, busy;\n  integer i;\n\n  uart_tx dut (.clk(clk), .rst(rst), .send(send), .data(data), .tx(tx), .busy(busy));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0; send = 1;\n    @(negedge clk) send = 0;\n    // Act as the receiver: 2 clocks per bit, lowest data bit first\n    $display(\"start bit = %b\", tx);\n    repeat (2) @(negedge clk);\n    for (i = 0; i < 8; i = i + 1) begin\n      got[i] = tx;\n      repeat (2) @(negedge clk);\n    end\n    $display(\"stop bit  = %b\", tx);\n    $display(\"received %b = %c\", got, got);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "tiny-cpu",
  "group": "Memory and projects",
  "name": "A tiny processor",
  "note": "Reset, then press the clock. It runs a 5-line program that adds 5 and 3, then doubles it.",
  "try": "Change the program in the ROM to work out 7 + 7 + 7.",
  "viva": [
   "What are fetch, decode and execute?",
   "Fetch reads the next instruction, decode works out what it means, and execute does it. Here all three happen in one clock."
  ],
  "design": "// A complete processor in one page. Each instruction is 8 bits:\n//   top 4 bits = what to do, low 4 bits = a number to use\nmodule tiny_cpu (\n  input            clk, rst,\n  output reg [3:0] pc,           // program counter: which line we are on\n  output reg [7:0] acc,          // accumulator: the one working register\n  output           halted\n);\n\n  localparam LOAD = 4'd1, ADD = 4'd2, SUB = 4'd3, DOUBLE = 4'd4, JUMP = 4'd5, HALT = 4'd15;\n\n  // The program, stored in read-only memory\n  reg [7:0] instr;\n  always @(*)\n    case (pc)\n      4'd0:    instr = {LOAD,   4'd5};    // acc = 5\n      4'd1:    instr = {ADD,    4'd3};    // acc = acc + 3\n      4'd2:    instr = {DOUBLE, 4'd0};    // acc = acc * 2\n      4'd3:    instr = {SUB,    4'd1};    // acc = acc - 1\n      default: instr = {HALT,   4'd0};    // stop\n    endcase\n\n  // Decode: split the instruction into its two parts\n  wire [3:0] op  = instr[7:4];\n  wire [3:0] num = instr[3:0];\n\n  assign halted = (op == HALT);\n\n  // Execute\n  always @(posedge clk)\n    if (rst) begin\n      pc  <= 0;\n      acc <= 0;\n    end else if (!halted) begin\n      pc <= pc + 1;                       // normally go to the next line\n      case (op)\n        LOAD:    acc <= num;\n        ADD:     acc <= acc + num;\n        SUB:     acc <= acc - num;\n        DOUBLE:  acc <= acc << 1;\n        JUMP:    pc  <= num;              // the last write to pc wins\n        default: ;                        // unknown: do nothing\n      endcase\n    end\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk = 0, rst = 1;\n  wire [3:0] pc;\n  wire [7:0] acc;\n  wire halted;\n\n  tiny_cpu dut (.clk(clk), .rst(rst), .pc(pc), .acc(acc), .halted(halted));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    @(negedge clk) rst = 0;\n    while (!halted) begin\n      $display(\"line %0d  instr=%h  acc=%0d\", pc, dut.instr, acc);\n      @(negedge clk);\n    end\n    $display(\"halted at line %0d, acc=%0d\", pc, acc);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "bug-reset",
  "group": "Find the bug",
  "name": "The counter that never counts",
  "find": "rst",
  "note": "Turn on en and press the clock. q stays X. Why?",
  "design": "module counter (\n  input            clk,\n  input            en,\n  output reg [3:0] q\n);\n  always @(posedge clk)\n    if (en)\n      q <= q + 1;\nendmodule\n",
  "testbench": ""
 },
 {
  "id": "bug-latch",
  "group": "Find the bug",
  "name": "The output that remembers",
  "find": "latch",
  "note": "Set sel to 3. y should be 0, but it keeps the last value. Why?",
  "design": "module pick (\n  input  [1:0] sel,\n  input        a, b, c,\n  output reg   y\n);\n  always @(*)\n    case (sel)\n      2'd0: y = a;\n      2'd1: y = b;\n      2'd2: y = c;\n    endcase\nendmodule\n",
  "testbench": ""
 },
 {
  "id": "bug-shift",
  "group": "Find the bug",
  "name": "The shift register that skips",
  "find": "blk",
  "note": "din should take three clocks to reach q3. It takes one. Why?",
  "design": "module shift3 (\n  input      clk,\n  input      din,\n  output reg q1, q2, q3\n);\n  always @(posedge clk) begin\n    q1 = din;\n    q2 = q1;\n    q3 = q2;\n  end\nendmodule\n",
  "testbench": ""
 },
 {
  "id": "bug-reset2",
  "group": "Find the bug",
  "name": "The reset that works backwards",
  "find": "pol",
  "note": "Leave rst at 0 and press the clock. q never changes. Why?",
  "design": "module dff (\n  input      clk, rst, d,\n  output reg q\n);\n  always @(posedge clk or posedge rst)\n    if (!rst)\n      q <= 0;\n    else\n      q <= d;\nendmodule\n",
  "testbench": ""
 },
 {
  "id": "bug-sens",
  "group": "Find the bug",
  "name": "The gate that is half asleep",
  "find": "sens",
  "note": "Set b to 1, then a to 1, then b to 0. y stays 1. Why?",
  "design": "module and2 (\n  input      a, b,\n  output reg y\n);\n  always @(a)\n    y = a & b;\nendmodule\n",
  "testbench": ""
 },
 {
  "id": "bug-typo",
  "group": "Find the bug",
  "name": "The wire that is not there",
  "find": "impl",
  "note": "cout is X unless a and b are both 1. Why?",
  "design": "module half_adder (\n  input  a, b,\n  output s, c\n);\n  assign s = a ^ b;\n  assign c = a & b;\nendmodule\n\nmodule full_adder (\n  input  a, b, cin,\n  output sum, cout\n);\n  wire s1, c1, c2;\n\n  half_adder h1 (.a(a),  .b(b),   .s(s1),  .c(c1));\n  half_adder h2 (.a(s1), .b(cin), .s(sum), .c(c_2));\n\n  assign cout = c1 | c2;\nendmodule\n",
  "testbench": ""
 },
 {
  "id": "bug-width",
  "group": "Find the bug",
  "name": "The sum that loses its top bit",
  "find": "portw",
  "note": "Set a and b to 9. The total should be 18. Why is it 2?",
  "design": "module add4 (\n  input  [3:0] a, b,\n  output [4:0] sum\n);\n  assign sum = a + b;\nendmodule\n\nmodule top (\n  input  [3:0] a, b,\n  output [4:0] total\n);\n  wire [3:0] result;\n\n  add4 u1 (.a(a), .b(b), .sum(result));\n\n  assign total = result;\nendmodule\n",
  "testbench": ""
 },
 {
  "id": "bug-two",
  "group": "Find the bug",
  "name": "The light with two masters",
  "find": "dbl",
  "note": "Set a to 1 and leave b at 0. lamp becomes X. Why?",
  "design": "module lamp (\n  input  a, b,\n  output lamp_on\n);\n  assign lamp_on = a;\n  assign lamp_on = b;\nendmodule\n",
  "testbench": ""
 },
 {
  "id": "v-hello",
  "group": "VHDL: gates and logic",
  "name": "Hello, VHDL",
  "same": "hello",
  "note": "This one has no switches. Press \"Run testbench\" to see what it prints.",
  "try": "Report the numbers 1 to 5 with a for loop. A number becomes text with integer'image(i).",
  "viva": [
   "Why does the process end with \"wait;\"?",
   "Without it the process would start again from the top, for ever. \"wait;\" stops it for good."
  ],
  "lang": "vhdl",
  "design": "-- The smallest useful VHDL program: it only prints text.\n-- \"entity\" is the outside of a box, \"architecture\" is what is inside.\nentity hello is\nend entity hello;\n\narchitecture sim of hello is\nbegin\n\n  process\n  begin\n    report \"Hello, VHDL!\";                          -- print a line\n    report \"The time is \" & time'image(now);        -- & joins text\n    wait for 10 ns;                                 -- time moves on\n    report \"Now it is \" & time'image(now);\n    wait;                                           -- stop here for ever\n  end process;\n\nend architecture sim;\n",
  "testbench": ""
 },
 {
  "id": "v-gates",
  "group": "VHDL: gates and logic",
  "name": "All the basic gates in VHDL",
  "same": "gates",
  "note": "The same seven gates as in Verilog. VHDL writes them as words.",
  "try": "Take the brackets out of a line with two different gates and read the message.",
  "viva": [
   "Why does VHDL refuse \"a and b or c\"?",
   "\"and\" and \"or\" have the same rank in VHDL. You must say with brackets which comes first."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity gates is\n  port (\n    a, b : in  std_logic;\n    y_not, y_and, y_or, y_xor, y_nand, y_nor, y_xnor : out std_logic\n  );                                  -- no ; after the last port\nend entity gates;\n\narchitecture dataflow of gates is\nbegin\n  -- Seven permanent connections. Their order doesn't matter.\n  y_not  <= not a;\n  y_and  <= a and b;\n  y_or   <= a or b;\n  y_xor  <= a xor b;\n  y_nand <= a nand b;\n  y_nor  <= a nor b;\n  y_xnor <= a xnor b;\nend architecture dataflow;\n",
  "testbench": "-- Made from the ports of gates. It tries all 4 input combinations.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal a      : std_logic := '0';\n  signal b      : std_logic := '0';\n  signal y_not  : std_logic;\n  signal y_and  : std_logic;\n  signal y_or   : std_logic;\n  signal y_xor  : std_logic;\n  signal y_nand : std_logic;\n  signal y_nor  : std_logic;\n  signal y_xnor : std_logic;\nbegin\n\n  dut : entity work.gates\n    port map (a => a, b => b, y_not => y_not, y_and => y_and, y_or => y_or, y_xor => y_xor, y_nand => y_nand, y_nor => y_nor, y_xnor => y_xnor);\n\n  process\n    variable v : unsigned(1 downto 0);\n    procedure show is\n    begin\n      report \"a=\" & to_string(a) & \"  b=\" & to_string(b) & \"  y_not=\" & to_string(y_not) & \"  y_and=\" & to_string(y_and) & \"  y_or=\" & to_string(y_or) & \"  y_xor=\" & to_string(y_xor) & \"  y_nand=\" & to_string(y_nand) & \"  y_nor=\" & to_string(y_nor) & \"  y_xnor=\" & to_string(y_xnor);\n    end procedure;\n  begin\n    for i in 0 to 3 loop\n      v := to_unsigned(i, 2);             -- the inputs are the bits of i\n      a <= v(1);\n      b <= v(0);\n      wait for 10 ns;\n      show;\n    end loop;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-shared-bus",
  "group": "VHDL: gates and logic",
  "name": "Four values on a shared wire",
  "note": "Turn on enable_a and enable_b together with different data. The wire becomes X.",
  "try": "Give y a third sender.",
  "viva": [
   "Why does std_logic allow two drivers when most types don't?",
   "It is a \"resolved\" type: a table says what comes out when drivers meet. 'Z' gives way, and '0' against '1' is 'X'."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity shared_bus is\n  port (\n    data_a, enable_a : in  std_logic;\n    data_b, enable_b : in  std_logic;\n    y                : out std_logic\n  );\nend entity shared_bus;\n\narchitecture rtl of shared_bus is\nbegin\n  -- 'Z' means \"I let go of the wire\". Capital Z: '0', '1', 'Z' are characters.\n  y <= data_a when enable_a = '1' else 'Z';\n  y <= data_b when enable_b = '1' else 'Z';\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of shared_bus. It tries all 16 input combinations.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal data_a   : std_logic := '0';\n  signal enable_a : std_logic := '0';\n  signal data_b   : std_logic := '0';\n  signal enable_b : std_logic := '0';\n  signal y        : std_logic;\nbegin\n\n  dut : entity work.shared_bus\n    port map (data_a => data_a, enable_a => enable_a, data_b => data_b, enable_b => enable_b, y => y);\n\n  process\n    variable v : unsigned(3 downto 0);\n    procedure show is\n    begin\n      report \"data_a=\" & to_string(data_a) & \"  enable_a=\" & to_string(enable_a) & \"  data_b=\" & to_string(data_b) & \"  enable_b=\" & to_string(enable_b) & \"  y=\" & to_string(y);\n    end procedure;\n  begin\n    for i in 0 to 15 loop\n      v := to_unsigned(i, 4);             -- the inputs are the bits of i\n      data_a <= v(3);\n      enable_a <= v(2);\n      data_b <= v(1);\n      enable_b <= v(0);\n      wait for 10 ns;\n      show;\n    end loop;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-types",
  "group": "VHDL: gates and logic",
  "name": "std_logic_vector, unsigned and signed",
  "note": "Set a and b to 1111. The same bits are 15 as unsigned and −1 as signed.",
  "try": "Write a_bigger <= '1' when a > b without unsigned(...) around and compare 1000 with 0111 as signed numbers.",
  "viva": [
   "Why can't you add two std_logic_vectors?",
   "They are only rows of bits. VHDL wants to know whether they are unsigned or signed numbers, and numeric_std gives + a meaning for those."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity types is\n  port (\n    a, b         : in  std_logic_vector(3 downto 0);\n    sum          : out std_logic_vector(3 downto 0);\n    sum5         : out std_logic_vector(4 downto 0);   -- with the carry\n    u_bigger     : out std_logic;                      -- a > b as unsigned\n    s_bigger     : out std_logic                       -- a > b as signed\n  );\nend entity types;\n\narchitecture rtl of types is\nbegin\n  -- bits -> number -> add -> bits. The result is as wide as the wider input.\n  sum  <= std_logic_vector(unsigned(a) + unsigned(b));\n\n  -- To keep the carry, make the inputs one bit wider first.\n  sum5 <= std_logic_vector(resize(unsigned(a), 5) + resize(unsigned(b), 5));\n\n  u_bigger <= '1' when unsigned(a) > unsigned(b) else '0';\n  s_bigger <= '1' when signed(a)   > signed(b)   else '0';\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of types. It tries 20 mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal a        : std_logic_vector(3 downto 0) := (others => '0');\n  signal b        : std_logic_vector(3 downto 0) := (others => '0');\n  signal sum      : std_logic_vector(3 downto 0);\n  signal sum5     : std_logic_vector(4 downto 0);\n  signal u_bigger : std_logic;\n  signal s_bigger : std_logic;\nbegin\n\n  dut : entity work.types\n    port map (a => a, b => b, sum => sum, sum5 => sum5, u_bigger => u_bigger, s_bigger => s_bigger);\n\n  process\n    procedure show is\n    begin\n      report \"a=\" & to_string(a) & \"  b=\" & to_string(b) & \"  sum=\" & to_string(sum) & \"  sum5=\" & to_string(sum5) & \"  u_bigger=\" & to_string(u_bigger) & \"  s_bigger=\" & to_string(s_bigger);\n    end procedure;\n  begin\n    a <= \"0111\"; b <= \"0111\"; wait for 10 ns; show;\n    a <= \"1011\"; b <= \"1001\"; wait for 10 ns; show;\n    a <= \"1000\"; b <= \"0110\"; wait for 10 ns; show;\n    a <= \"0101\"; b <= \"1111\"; wait for 10 ns; show;\n    a <= \"1010\"; b <= (others => '0'); wait for 10 ns; show;\n    a <= \"1101\"; b <= \"1000\"; wait for 10 ns; show;\n    a <= \"0111\"; b <= (others => '0'); wait for 10 ns; show;\n    a <= \"0110\"; b <= \"1011\"; wait for 10 ns; show;\n    a <= \"0101\"; b <= \"1100\"; wait for 10 ns; show;\n    a <= \"1100\"; b <= (others => '0'); wait for 10 ns; show;\n    a <= \"1001\"; b <= \"0100\"; wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0011\"; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"0101\"; wait for 10 ns; show;\n    a <= \"0001\"; b <= \"1101\"; wait for 10 ns; show;\n    a <= \"0101\"; b <= \"1011\"; wait for 10 ns; show;\n    a <= \"1001\"; b <= \"1000\"; wait for 10 ns; show;\n    a <= \"1010\"; b <= \"1001\"; wait for 10 ns; show;\n    a <= \"0011\"; b <= (others => '0'); wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0111\"; wait for 10 ns; show;\n    a <= (others => '0'); b <= \"0111\"; wait for 10 ns; show;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-half-adder",
  "group": "VHDL: gates and logic",
  "name": "Half adder in VHDL",
  "same": "half-adder",
  "note": "Two lines, two gates.",
  "try": "Write it again with a process and an if.",
  "viva": [
   "What is the difference between entity and architecture?",
   "The entity lists the pins. The architecture says what happens inside. One entity can have several architectures."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity half_adder is\n  port (\n    a, b       : in  std_logic;\n    sum, carry : out std_logic\n  );\nend entity half_adder;\n\narchitecture dataflow of half_adder is\nbegin\n  sum   <= a xor b;\n  carry <= a and b;\nend architecture dataflow;\n",
  "testbench": "-- Made from the ports of half_adder. It tries all 4 input combinations.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal a     : std_logic := '0';\n  signal b     : std_logic := '0';\n  signal sum   : std_logic;\n  signal carry : std_logic;\nbegin\n\n  dut : entity work.half_adder\n    port map (a => a, b => b, sum => sum, carry => carry);\n\n  process\n    variable v : unsigned(1 downto 0);\n    procedure show is\n    begin\n      report \"a=\" & to_string(a) & \"  b=\" & to_string(b) & \"  sum=\" & to_string(sum) & \"  carry=\" & to_string(carry);\n    end procedure;\n  begin\n    for i in 0 to 3 loop\n      v := to_unsigned(i, 2);             -- the inputs are the bits of i\n      a <= v(1);\n      b <= v(0);\n      wait for 10 ns;\n      show;\n    end loop;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-ripple-adder",
  "group": "VHDL: gates and logic",
  "name": "4-bit ripple adder with generate",
  "same": "ripple-adder",
  "note": "Open the Circuit tab. \"generate\" placed four full adders, and each carry goes to the next one.",
  "try": "Make it 8 bits wide: change only the generic.",
  "viva": [
   "Does \"for ... generate\" run while the circuit works?",
   "No. It runs once, when the circuit is built, and places copies of the hardware."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity full_adder is\n  port (a, b, cin : in std_logic; sum, cout : out std_logic);\nend entity full_adder;\n\narchitecture dataflow of full_adder is\nbegin\n  sum  <= a xor b xor cin;\n  cout <= (a and b) or (cin and (a xor b));\nend architecture dataflow;\n\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nentity ripple_adder is\n  generic (N : positive := 4);                      -- the size can be changed\n  port (\n    a, b : in  std_logic_vector(N-1 downto 0);\n    cin  : in  std_logic;\n    sum  : out std_logic_vector(N-1 downto 0);\n    cout : out std_logic\n  );\nend entity ripple_adder;\n\narchitecture structure of ripple_adder is\n  signal c : std_logic_vector(N downto 0);          -- the carries between stages\nbegin\n  c(0) <= cin;\n\n  stages : for i in 0 to N-1 generate               -- a label is needed here\n    fa : entity work.full_adder\n      port map (a => a(i), b => b(i), cin => c(i), sum => sum(i), cout => c(i+1));\n  end generate;\n\n  cout <= c(N);\nend architecture structure;\n",
  "testbench": "-- Made from the ports of ripple_adder. It tries 20 mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal a    : std_logic_vector(3 downto 0) := (others => '0');\n  signal b    : std_logic_vector(3 downto 0) := (others => '0');\n  signal cin  : std_logic := '0';\n  signal sum  : std_logic_vector(3 downto 0);\n  signal cout : std_logic;\nbegin\n\n  dut : entity work.ripple_adder\n    port map (a => a, b => b, cin => cin, sum => sum, cout => cout);\n\n  process\n    procedure show is\n    begin\n      report \"a=\" & to_string(a) & \"  b=\" & to_string(b) & \"  cin=\" & to_string(cin) & \"  sum=\" & to_string(sum) & \"  cout=\" & to_string(cout);\n    end procedure;\n  begin\n    a <= \"0111\"; b <= \"0111\"; cin <= '1'; wait for 10 ns; show;\n    a <= \"1001\"; b <= \"1000\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"0101\"; b <= \"1111\"; cin <= '0'; wait for 10 ns; show;\n    a <= (others => '0'); b <= \"1101\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"0111\"; b <= (others => '0'); cin <= '0'; wait for 10 ns; show;\n    a <= \"1011\"; b <= \"0101\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"1100\"; b <= (others => '0'); cin <= '1'; wait for 10 ns; show;\n    a <= \"0100\"; b <= \"0111\"; cin <= '1'; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"0101\"; cin <= '1'; wait for 10 ns; show;\n    a <= \"1101\"; b <= \"0101\"; cin <= '1'; wait for 10 ns; show;\n    a <= \"1001\"; b <= \"1000\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"1001\"; b <= \"0011\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0111\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0011\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0001\"; cin <= '1'; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"1110\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"1101\"; cin <= '1'; wait for 10 ns; show;\n    a <= \"0001\"; b <= \"0100\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"0100\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"1100\"; b <= \"0101\"; cin <= '0'; wait for 10 ns; show;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-add-sub",
  "group": "VHDL: gates and logic",
  "name": "Adder and subtractor in VHDL",
  "same": "add-sub",
  "note": "sub = 1 flips every bit of b and adds 1. That is a minus b.",
  "try": "Watch borrow for a = 3 and b = 5.",
  "viva": [
   "Why is '0' & a used?",
   "It puts a 0 in front, so the sum has a fifth bit that holds the carry."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity add_sub is\n  port (\n    a, b          : in  std_logic_vector(3 downto 0);\n    sub           : in  std_logic;\n    result        : out std_logic_vector(3 downto 0);\n    carry, borrow : out std_logic\n  );\nend entity add_sub;\n\narchitecture rtl of add_sub is\n  signal b_in : std_logic_vector(3 downto 0);\n  signal s    : unsigned(4 downto 0);\nbegin\n  b_in <= not b when sub = '1' else b;                  -- flip b to subtract\n\n  s <= unsigned('0' & a) + unsigned('0' & b_in)         -- 5 bits: room for a carry\n       + unsigned'(\"\" & sub);                           -- one bit made into a number\n\n  result <= std_logic_vector(s(3 downto 0));\n  carry  <= s(4);\n  borrow <= sub and not s(4);\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of add_sub. It tries 20 mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal a      : std_logic_vector(3 downto 0) := (others => '0');\n  signal b      : std_logic_vector(3 downto 0) := (others => '0');\n  signal sub    : std_logic := '0';\n  signal result : std_logic_vector(3 downto 0);\n  signal carry  : std_logic;\n  signal borrow : std_logic;\nbegin\n\n  dut : entity work.add_sub\n    port map (a => a, b => b, sub => sub, result => result, carry => carry, borrow => borrow);\n\n  process\n    procedure show is\n    begin\n      report \"a=\" & to_string(a) & \"  b=\" & to_string(b) & \"  sub=\" & to_string(sub) & \"  result=\" & to_string(result) & \"  carry=\" & to_string(carry) & \"  borrow=\" & to_string(borrow);\n    end procedure;\n  begin\n    a <= \"0111\"; b <= \"0111\"; sub <= '1'; wait for 10 ns; show;\n    a <= \"1001\"; b <= \"1000\"; sub <= '0'; wait for 10 ns; show;\n    a <= \"0101\"; b <= \"1111\"; sub <= '0'; wait for 10 ns; show;\n    a <= (others => '0'); b <= \"1101\"; sub <= '0'; wait for 10 ns; show;\n    a <= \"0111\"; b <= (others => '0'); sub <= '0'; wait for 10 ns; show;\n    a <= \"1011\"; b <= \"0101\"; sub <= '0'; wait for 10 ns; show;\n    a <= \"1100\"; b <= (others => '0'); sub <= '1'; wait for 10 ns; show;\n    a <= \"0100\"; b <= \"0111\"; sub <= '1'; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"0101\"; sub <= '1'; wait for 10 ns; show;\n    a <= \"1101\"; b <= \"0101\"; sub <= '1'; wait for 10 ns; show;\n    a <= \"1001\"; b <= \"1000\"; sub <= '0'; wait for 10 ns; show;\n    a <= \"1001\"; b <= \"0011\"; sub <= '0'; wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0111\"; sub <= '0'; wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0011\"; sub <= '0'; wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0001\"; sub <= '1'; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"1110\"; sub <= '0'; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"1101\"; sub <= '1'; wait for 10 ns; show;\n    a <= \"0001\"; b <= \"0100\"; sub <= '0'; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"0100\"; sub <= '0'; wait for 10 ns; show;\n    a <= \"1100\"; b <= \"0101\"; sub <= '0'; wait for 10 ns; show;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-comparator",
  "group": "VHDL: gates and logic",
  "name": "Comparator in VHDL",
  "same": "comparator",
  "note": "Exactly one of the three outputs is 1.",
  "try": "Compare signed numbers instead.",
  "viva": [
   "What type does a > b give?",
   "A boolean: true or false. \"when ... else\" turns it into '1' or '0'."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity comparator is\n  port (\n    a, b     : in  std_logic_vector(3 downto 0);\n    a_bigger : out std_logic;\n    equal    : out std_logic;\n    b_bigger : out std_logic\n  );\nend entity comparator;\n\narchitecture rtl of comparator is\nbegin\n  a_bigger <= '1' when unsigned(a) > unsigned(b) else '0';\n  equal    <= '1' when a = b else '0';\n  b_bigger <= '1' when unsigned(a) < unsigned(b) else '0';\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of comparator. It tries 20 mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal a        : std_logic_vector(3 downto 0) := (others => '0');\n  signal b        : std_logic_vector(3 downto 0) := (others => '0');\n  signal a_bigger : std_logic;\n  signal equal    : std_logic;\n  signal b_bigger : std_logic;\nbegin\n\n  dut : entity work.comparator\n    port map (a => a, b => b, a_bigger => a_bigger, equal => equal, b_bigger => b_bigger);\n\n  process\n    procedure show is\n    begin\n      report \"a=\" & to_string(a) & \"  b=\" & to_string(b) & \"  a_bigger=\" & to_string(a_bigger) & \"  equal=\" & to_string(equal) & \"  b_bigger=\" & to_string(b_bigger);\n    end procedure;\n  begin\n    a <= \"0111\"; b <= \"0111\"; wait for 10 ns; show;\n    a <= \"1011\"; b <= \"1001\"; wait for 10 ns; show;\n    a <= \"1000\"; b <= \"0110\"; wait for 10 ns; show;\n    a <= \"0101\"; b <= \"1111\"; wait for 10 ns; show;\n    a <= \"1010\"; b <= (others => '0'); wait for 10 ns; show;\n    a <= \"1101\"; b <= \"1000\"; wait for 10 ns; show;\n    a <= \"0111\"; b <= (others => '0'); wait for 10 ns; show;\n    a <= \"0110\"; b <= \"1011\"; wait for 10 ns; show;\n    a <= \"0101\"; b <= \"1100\"; wait for 10 ns; show;\n    a <= \"1100\"; b <= (others => '0'); wait for 10 ns; show;\n    a <= \"1001\"; b <= \"0100\"; wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0011\"; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"0101\"; wait for 10 ns; show;\n    a <= \"0001\"; b <= \"1101\"; wait for 10 ns; show;\n    a <= \"0101\"; b <= \"1011\"; wait for 10 ns; show;\n    a <= \"1001\"; b <= \"1000\"; wait for 10 ns; show;\n    a <= \"1010\"; b <= \"1001\"; wait for 10 ns; show;\n    a <= \"0011\"; b <= (others => '0'); wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0111\"; wait for 10 ns; show;\n    a <= (others => '0'); b <= \"0111\"; wait for 10 ns; show;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-mux4",
  "group": "VHDL: gates and logic",
  "name": "4-to-1 multiplexer, three ways",
  "same": "mux4",
  "note": "Three architectures for one job. This one uses \"with ... select\". The others are in the comments.",
  "try": "Use one of the other forms and check that the Table doesn't change.",
  "viva": [
   "Why is \"when others\" needed although sel has only four values?",
   "A std_logic bit has nine values, such as 'X' and 'Z'. So sel has 81 values, not four."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity mux4 is\n  port (\n    d   : in  std_logic_vector(3 downto 0);\n    sel : in  std_logic_vector(1 downto 0);\n    y   : out std_logic\n  );\nend entity mux4;\n\narchitecture rtl of mux4 is\nbegin\n  with sel select\n    y <= d(0) when \"00\",\n         d(1) when \"01\",\n         d(2) when \"10\",\n         d(3) when others;          -- \"11\", and everything with X in it\n\n  -- The same with \"when ... else\":\n  --   y <= d(0) when sel = \"00\" else d(1) when sel = \"01\" else\n  --        d(2) when sel = \"10\" else d(3);\n\n  -- The same with an index:\n  --   y <= d(to_integer(unsigned(sel)));\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of mux4. It tries all 64 input combinations.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal d   : std_logic_vector(3 downto 0) := (others => '0');\n  signal sel : std_logic_vector(1 downto 0) := (others => '0');\n  signal y   : std_logic;\nbegin\n\n  dut : entity work.mux4\n    port map (d => d, sel => sel, y => y);\n\n  process\n    variable v : unsigned(5 downto 0);\n    procedure show is\n    begin\n      report \"d=\" & to_string(d) & \"  sel=\" & to_string(sel) & \"  y=\" & to_string(y);\n    end procedure;\n  begin\n    for i in 0 to 63 loop\n      v := to_unsigned(i, 6);             -- the inputs are the bits of i\n      d <= std_logic_vector(v(5 downto 2));\n      sel <= std_logic_vector(v(1 downto 0));\n      wait for 10 ns;\n      show;\n    end loop;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-demux",
  "group": "VHDL: gates and logic",
  "name": "Demultiplexer with a process",
  "same": "demux",
  "note": "The process runs again whenever an input changes. y is first set to 0000, then one bit is changed.",
  "try": "Remove the first line of the process and read the check.",
  "viva": [
   "Two lines give y a value. Do they fight?",
   "No. Inside one process the last value wins. The signal changes only once, when the process waits."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity demux is\n  port (\n    din : in  std_logic;\n    sel : in  std_logic_vector(1 downto 0);\n    y   : out std_logic_vector(3 downto 0)\n  );\nend entity demux;\n\narchitecture rtl of demux is\nbegin\n  process (din, sel)                          -- runs when one of these changes\n  begin\n    y <= (others => '0');                     -- all bits 0, whatever the size\n    y(to_integer(unsigned(sel))) <= din;      -- then one of them gets din\n  end process;\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of demux. It tries all 8 input combinations.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal din : std_logic := '0';\n  signal sel : std_logic_vector(1 downto 0) := (others => '0');\n  signal y   : std_logic_vector(3 downto 0);\nbegin\n\n  dut : entity work.demux\n    port map (din => din, sel => sel, y => y);\n\n  process\n    variable v : unsigned(2 downto 0);\n    procedure show is\n    begin\n      report \"din=\" & to_string(din) & \"  sel=\" & to_string(sel) & \"  y=\" & to_string(y);\n    end procedure;\n  begin\n    for i in 0 to 7 loop\n      v := to_unsigned(i, 3);             -- the inputs are the bits of i\n      din <= v(2);\n      sel <= std_logic_vector(v(1 downto 0));\n      wait for 10 ns;\n      show;\n    end loop;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-decoder",
  "group": "VHDL: gates and logic",
  "name": "3-to-8 decoder in VHDL",
  "note": "The same circuit as the Verilog decoder. \"in\" and \"out\" are reserved words in VHDL, so the ports are called code and lines.",
  "try": "Make the outputs active-low.",
  "viva": [
   "What does (others => '0') mean?",
   "Every element that is not mentioned gets '0'. It fits a vector of any size."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity decoder is\n  port (\n    enable : in  std_logic;\n    code   : in  std_logic_vector(2 downto 0);\n    lines  : out std_logic_vector(7 downto 0)\n  );\nend entity decoder;\n\narchitecture rtl of decoder is\nbegin\n  process (all)                     -- VHDL-2008: every signal that is read\n  begin\n    lines <= (others => '0');\n    if enable = '1' then\n      case code is\n        when \"000\"  => lines <= \"00000001\";\n        when \"001\"  => lines <= \"00000010\";\n        when \"010\"  => lines <= \"00000100\";\n        when \"011\"  => lines <= \"00001000\";\n        when \"100\"  => lines <= \"00010000\";\n        when \"101\"  => lines <= \"00100000\";\n        when \"110\"  => lines <= \"01000000\";\n        when others => lines <= \"10000000\";\n      end case;\n    end if;\n  end process;\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of decoder. It tries all 16 input combinations.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal enable : std_logic := '0';\n  signal code   : std_logic_vector(2 downto 0) := (others => '0');\n  signal lines  : std_logic_vector(7 downto 0);\nbegin\n\n  dut : entity work.decoder\n    port map (enable => enable, code => code, lines => lines);\n\n  process\n    variable v : unsigned(3 downto 0);\n    procedure show is\n    begin\n      report \"enable=\" & to_string(enable) & \"  code=\" & to_string(code) & \"  lines=\" & to_string(lines);\n    end procedure;\n  begin\n    for i in 0 to 15 loop\n      v := to_unsigned(i, 4);             -- the inputs are the bits of i\n      enable <= v(3);\n      code <= std_logic_vector(v(2 downto 0));\n      wait for 10 ns;\n      show;\n    end loop;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-priority-encoder",
  "group": "VHDL: gates and logic",
  "name": "Priority encoder with when-else",
  "same": "priority-encoder",
  "note": "The first condition that is true wins. That is exactly what a priority encoder does.",
  "try": "Let request(0) win instead of request(3).",
  "viva": [
   "What is the difference between \"when ... else\" and \"with ... select\"?",
   "\"when ... else\" has an order, so it makes a chain of multiplexers. \"with ... select\" treats all choices alike."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity priority_encoder is\n  port (\n    request : in  std_logic_vector(3 downto 0);\n    number  : out std_logic_vector(1 downto 0);\n    valid   : out std_logic\n  );\nend entity priority_encoder;\n\narchitecture rtl of priority_encoder is\nbegin\n  number <= \"11\" when request(3) = '1' else     -- 3 is the most important\n            \"10\" when request(2) = '1' else\n            \"01\" when request(1) = '1' else\n            \"00\";\n\n  valid <= or request;                          -- VHDL-2008: OR of all bits\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of priority_encoder. It tries all 16 input combinations.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal request : std_logic_vector(3 downto 0) := (others => '0');\n  signal number  : std_logic_vector(1 downto 0);\n  signal valid   : std_logic;\nbegin\n\n  dut : entity work.priority_encoder\n    port map (request => request, number => number, valid => valid);\n\n  process\n    variable v : unsigned(3 downto 0);\n    procedure show is\n    begin\n      report \"request=\" & to_string(request) & \"  number=\" & to_string(number) & \"  valid=\" & to_string(valid);\n    end procedure;\n  begin\n    for i in 0 to 15 loop\n      v := to_unsigned(i, 4);             -- the inputs are the bits of i\n      request <= std_logic_vector(v(3 downto 0));\n      wait for 10 ns;\n      show;\n    end loop;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-seven-segment",
  "group": "VHDL: gates and logic",
  "name": "Seven-segment decoder in VHDL",
  "same": "seven-segment",
  "note": "The table is a constant array, so the circuit is one look-up.",
  "try": "Add the letters A to F.",
  "viva": [
   "What is a constant array of bits in hardware?",
   "A small ROM, or the gates that do the same."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity seven_segment is\n  port (\n    digit : in  std_logic_vector(3 downto 0);\n    seg   : out std_logic_vector(6 downto 0)        -- a b c d e f g\n  );\nend entity seven_segment;\n\narchitecture rtl of seven_segment is\n  type table_t is array (0 to 15) of std_logic_vector(6 downto 0);\n  constant SHAPE : table_t := (\n    \"1111110\", \"0110000\", \"1101101\", \"1111001\",     -- 0 1 2 3\n    \"0110011\", \"1011011\", \"1011111\", \"1110000\",     -- 4 5 6 7\n    \"1111111\", \"1111011\",                           -- 8 9\n    others => \"0000001\"                             -- a dash for the rest\n  );\nbegin\n  seg <= SHAPE(to_integer(unsigned(digit)));        -- the number picks a row\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of seven_segment. It tries all 16 input combinations.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal digit : std_logic_vector(3 downto 0) := (others => '0');\n  signal seg   : std_logic_vector(6 downto 0);\nbegin\n\n  dut : entity work.seven_segment\n    port map (digit => digit, seg => seg);\n\n  process\n    variable v : unsigned(3 downto 0);\n    procedure show is\n    begin\n      report \"digit=\" & to_string(digit) & \"  seg=\" & to_string(seg);\n    end procedure;\n  begin\n    for i in 0 to 15 loop\n      v := to_unsigned(i, 4);             -- the inputs are the bits of i\n      digit <= std_logic_vector(v(3 downto 0));\n      wait for 10 ns;\n      show;\n    end loop;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-bcd-adder",
  "group": "VHDL: gates and logic",
  "name": "BCD adder in VHDL",
  "same": "bcd-adder",
  "note": "7 + 5 gives 12, so digit is 2 and carry is 1.",
  "try": "Join two of them to add numbers up to 99.",
  "viva": [
   "Why is 6 added?",
   "Four bits count to 15, a digit only to 9. Adding 6 jumps over the six codes that aren't used."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity bcd_adder is\n  port (\n    a, b  : in  std_logic_vector(3 downto 0);\n    cin   : in  std_logic;\n    digit : out std_logic_vector(3 downto 0);\n    carry : out std_logic\n  );\nend entity bcd_adder;\n\narchitecture rtl of bcd_adder is\nbegin\n  process (a, b, cin)\n    variable raw : unsigned(4 downto 0);        -- a variable changes at once\n  begin\n    raw := resize(unsigned(a), 5) + unsigned(b);\n    if cin = '1' then\n      raw := raw + 1;\n    end if;\n\n    if raw > 9 then\n      raw := raw + 6;                           -- jump over 1010 ... 1111\n      carry <= '1';\n    else\n      carry <= '0';\n    end if;\n    digit <= std_logic_vector(raw(3 downto 0));\n  end process;\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of bcd_adder. It tries 20 mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal a     : std_logic_vector(3 downto 0) := (others => '0');\n  signal b     : std_logic_vector(3 downto 0) := (others => '0');\n  signal cin   : std_logic := '0';\n  signal digit : std_logic_vector(3 downto 0);\n  signal carry : std_logic;\nbegin\n\n  dut : entity work.bcd_adder\n    port map (a => a, b => b, cin => cin, digit => digit, carry => carry);\n\n  process\n    procedure show is\n    begin\n      report \"a=\" & to_string(a) & \"  b=\" & to_string(b) & \"  cin=\" & to_string(cin) & \"  digit=\" & to_string(digit) & \"  carry=\" & to_string(carry);\n    end procedure;\n  begin\n    a <= \"0111\"; b <= \"0111\"; cin <= '1'; wait for 10 ns; show;\n    a <= \"1001\"; b <= \"1000\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"0101\"; b <= \"1111\"; cin <= '0'; wait for 10 ns; show;\n    a <= (others => '0'); b <= \"1101\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"0111\"; b <= (others => '0'); cin <= '0'; wait for 10 ns; show;\n    a <= \"1011\"; b <= \"0101\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"1100\"; b <= (others => '0'); cin <= '1'; wait for 10 ns; show;\n    a <= \"0100\"; b <= \"0111\"; cin <= '1'; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"0101\"; cin <= '1'; wait for 10 ns; show;\n    a <= \"1101\"; b <= \"0101\"; cin <= '1'; wait for 10 ns; show;\n    a <= \"1001\"; b <= \"1000\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"1001\"; b <= \"0011\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0111\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0011\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0001\"; cin <= '1'; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"1110\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"1101\"; cin <= '1'; wait for 10 ns; show;\n    a <= \"0001\"; b <= \"0100\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"0100\"; cin <= '0'; wait for 10 ns; show;\n    a <= \"1100\"; b <= \"0101\"; cin <= '0'; wait for 10 ns; show;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-gray-code",
  "group": "VHDL: gates and logic",
  "name": "Gray code in VHDL",
  "same": "gray-code",
  "note": "From one number to the next, only one bit of gray changes.",
  "try": "Make it 8 bits wide.",
  "viva": [
   "Why does the loop use a variable?",
   "Each step needs the result of the step before. A signal would still have its old value."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity gray_code is\n  port (\n    bin  : in  std_logic_vector(3 downto 0);\n    gray : out std_logic_vector(3 downto 0);\n    back : out std_logic_vector(3 downto 0)\n  );\nend entity gray_code;\n\narchitecture rtl of gray_code is\n  signal g : std_logic_vector(3 downto 0);\nbegin\n  g    <= bin xor ('0' & bin(3 downto 1));      -- each bit with its left neighbour\n  gray <= g;\n\n  process (g)\n    variable t : std_logic;\n  begin\n    t := '0';\n    for i in g'range loop                       -- 3, 2, 1, 0\n      t := t xor g(i);\n      back(i) <= t;\n    end loop;\n  end process;\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of gray_code. It tries all 16 input combinations.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal bin  : std_logic_vector(3 downto 0) := (others => '0');\n  signal gray : std_logic_vector(3 downto 0);\n  signal back : std_logic_vector(3 downto 0);\nbegin\n\n  dut : entity work.gray_code\n    port map (bin => bin, gray => gray, back => back);\n\n  process\n    variable v : unsigned(3 downto 0);\n    procedure show is\n    begin\n      report \"bin=\" & to_string(bin) & \"  gray=\" & to_string(gray) & \"  back=\" & to_string(back);\n    end procedure;\n  begin\n    for i in 0 to 15 loop\n      v := to_unsigned(i, 4);             -- the inputs are the bits of i\n      bin <= std_logic_vector(v(3 downto 0));\n      wait for 10 ns;\n      show;\n    end loop;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-alu",
  "group": "VHDL: gates and logic",
  "name": "8-bit ALU in VHDL",
  "same": "alu",
  "note": "The same eight operations as the Verilog ALU.",
  "try": "Add an output that shows an overflow of signed numbers.",
  "viva": [
   "Why does the inside use the signal r and not y itself?",
   "zero needs to read the result. Before VHDL-2008 an output could not be read inside, and many tools still expect a copy."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity alu is\n  port (\n    a, b : in  std_logic_vector(7 downto 0);\n    op   : in  std_logic_vector(2 downto 0);\n    y    : out std_logic_vector(7 downto 0);\n    zero : out std_logic\n  );\nend entity alu;\n\narchitecture rtl of alu is\n  signal ua, ub, r : unsigned(7 downto 0);\nbegin\n  ua <= unsigned(a);\n  ub <= unsigned(b);\n\n  process (all)\n  begin\n    case op is\n      when \"000\"  => r <= ua + ub;\n      when \"001\"  => r <= ua - ub;\n      when \"010\"  => r <= ua and ub;\n      when \"011\"  => r <= ua or ub;\n      when \"100\"  => r <= ua xor ub;\n      when \"101\"  => r <= not ua;\n      when \"110\"  => r <= shift_left(ua, 1);\n      when others => r <= shift_right(ua, 1);\n    end case;\n  end process;\n\n  y    <= std_logic_vector(r);\n  zero <= '1' when r = 0 else '0';\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of alu. It tries 20 mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal a    : std_logic_vector(7 downto 0) := (others => '0');\n  signal b    : std_logic_vector(7 downto 0) := (others => '0');\n  signal op   : std_logic_vector(2 downto 0) := (others => '0');\n  signal y    : std_logic_vector(7 downto 0);\n  signal zero : std_logic;\nbegin\n\n  dut : entity work.alu\n    port map (a => a, b => b, op => op, y => y, zero => zero);\n\n  process\n    procedure show is\n    begin\n      report \"a=\" & to_string(a) & \"  b=\" & to_string(b) & \"  op=\" & to_string(op) & \"  y=\" & to_string(y) & \"  zero=\" & to_string(zero);\n    end procedure;\n  begin\n    a <= x\"27\"; b <= x\"F7\"; op <= \"011\"; wait for 10 ns; show;\n    a <= x\"B9\"; b <= x\"A8\"; op <= \"110\"; wait for 10 ns; show;\n    a <= x\"35\"; b <= x\"5F\"; op <= \"010\"; wait for 10 ns; show;\n    a <= x\"10\"; b <= x\"FD\"; op <= (others => '0'); wait for 10 ns; show;\n    a <= x\"47\"; b <= x\"F0\"; op <= \"110\"; wait for 10 ns; show;\n    a <= x\"FB\"; b <= x\"05\"; op <= \"100\"; wait for 10 ns; show;\n    a <= x\"DC\"; b <= x\"C0\"; op <= \"001\"; wait for 10 ns; show;\n    a <= x\"84\"; b <= x\"07\"; op <= \"011\"; wait for 10 ns; show;\n    a <= x\"22\"; b <= x\"A5\"; op <= \"001\"; wait for 10 ns; show;\n    a <= x\"3D\"; b <= x\"75\"; op <= \"011\"; wait for 10 ns; show;\n    a <= x\"19\"; b <= x\"88\"; op <= \"010\"; wait for 10 ns; show;\n    a <= x\"F9\"; b <= x\"63\"; op <= (others => '0'); wait for 10 ns; show;\n    a <= x\"57\"; b <= x\"E7\"; op <= (others => '0'); wait for 10 ns; show;\n    a <= x\"27\"; b <= x\"63\"; op <= \"010\"; wait for 10 ns; show;\n    a <= x\"87\"; b <= x\"21\"; op <= \"101\"; wait for 10 ns; show;\n    a <= x\"C2\"; b <= x\"0E\"; op <= \"110\"; wait for 10 ns; show;\n    a <= x\"B2\"; b <= x\"2D\"; op <= \"101\"; wait for 10 ns; show;\n    a <= x\"61\"; b <= x\"D4\"; op <= \"010\"; wait for 10 ns; show;\n    a <= x\"72\"; b <= x\"D4\"; op <= \"100\"; wait for 10 ns; show;\n    a <= x\"EC\"; b <= x\"85\"; op <= \"110\"; wait for 10 ns; show;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-dff",
  "group": "VHDL: clocks, states and testbenches",
  "name": "D flip-flop in VHDL",
  "same": "dff",
  "note": "Change d, then press clk. q follows only at the press.",
  "try": "Use falling_edge instead.",
  "viva": [
   "Why is d not in the list after \"process\"?",
   "The process only does something at a clock edge. When d changes, there is nothing to do."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity dff is\n  port (\n    clk, d : in  std_logic;\n    q      : out std_logic\n  );\nend entity dff;\n\narchitecture rtl of dff is\nbegin\n  process (clk)\n  begin\n    if rising_edge(clk) then        -- from '0' to '1'\n      q <= d;\n    end if;                         -- no else: q remembers\n  end process;\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of dff. It gives a clock, a reset if there is one, and mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal clk : std_logic := '0';\n  signal d   : std_logic := '0';\n  signal q   : std_logic;\n  signal done : boolean := false;\nbegin\n\n  dut : entity work.dff\n    port map (clk => clk, d => d, q => q);\n\n  clk <= not clk after 5 ns when not done;     -- one clock period is 10 ns\n\n  process\n    procedure show is\n    begin\n      report \"d=\" & to_string(d) & \"  q=\" & to_string(q);\n    end procedure;\n  begin\n    wait until falling_edge(clk);       -- change inputs away from the rising edge\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    done <= true;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-dff-reset",
  "group": "VHDL: clocks, states and testbenches",
  "name": "D flip-flop with asynchronous reset",
  "same": "dff-reset",
  "note": "rst_n works at once, without a clock. It is active-low.",
  "try": "Make the reset wait for the clock: move the test inside rising_edge.",
  "viva": [
   "How do you see that this reset is asynchronous?",
   "It is in the list of the process, and it is tested before the clock edge."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity dff_reset is\n  port (\n    clk, rst_n, d : in  std_logic;\n    q             : out std_logic\n  );\nend entity dff_reset;\n\narchitecture rtl of dff_reset is\nbegin\n  process (clk, rst_n)              -- both can change q\n  begin\n    if rst_n = '0' then             -- the reset comes first\n      q <= '0';\n    elsif rising_edge(clk) then\n      q <= d;\n    end if;\n  end process;\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of dff_reset. It gives a clock, a reset if there is one, and mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal clk   : std_logic := '0';\n  signal rst_n : std_logic := '0';\n  signal d     : std_logic := '0';\n  signal q     : std_logic;\n  signal done : boolean := false;\nbegin\n\n  dut : entity work.dff_reset\n    port map (clk => clk, rst_n => rst_n, d => d, q => q);\n\n  clk <= not clk after 5 ns when not done;     -- one clock period is 10 ns\n\n  process\n    procedure show is\n    begin\n      report \"rst_n=\" & to_string(rst_n) & \"  d=\" & to_string(d) & \"  q=\" & to_string(q);\n    end procedure;\n  begin\n    rst_n <= '0';                      -- reset on\n    wait until falling_edge(clk);       -- change inputs away from the rising edge\n    rst_n <= '1';                      -- reset off\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    done <= true;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-jk-ff",
  "group": "VHDL: clocks, states and testbenches",
  "name": "JK flip-flop in VHDL",
  "same": "jk-ff",
  "note": "j = k = 1 turns q over at each clock.",
  "try": "Build a T flip-flop from it.",
  "viva": [
   "Why is \"null\" allowed in a case?",
   "It says \"do nothing\" on purpose. The flip-flop then keeps its value."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity jk_ff is\n  port (\n    clk, rst, j, k : in  std_logic;\n    q, q_bar       : out std_logic\n  );\nend entity jk_ff;\n\narchitecture rtl of jk_ff is\n  signal state : std_logic;\n  signal jk    : std_logic_vector(1 downto 0);\nbegin\n  jk <= j & k;                          -- join two bits for the case\n\n  process (clk)\n  begin\n    if rising_edge(clk) then\n      if rst = '1' then\n        state <= '0';\n      else\n        case jk is\n          when \"00\"   => null;          -- keep\n          when \"01\"   => state <= '0';\n          when \"10\"   => state <= '1';\n          when others => state <= not state;\n        end case;\n      end if;\n    end if;\n  end process;\n\n  q     <= state;\n  q_bar <= not state;\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of jk_ff. It gives a clock, a reset if there is one, and mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal clk   : std_logic := '0';\n  signal rst   : std_logic := '0';\n  signal j     : std_logic := '0';\n  signal k     : std_logic := '0';\n  signal q     : std_logic;\n  signal q_bar : std_logic;\n  signal done : boolean := false;\nbegin\n\n  dut : entity work.jk_ff\n    port map (clk => clk, rst => rst, j => j, k => k, q => q, q_bar => q_bar);\n\n  clk <= not clk after 5 ns when not done;     -- one clock period is 10 ns\n\n  process\n    procedure show is\n    begin\n      report \"rst=\" & to_string(rst) & \"  j=\" & to_string(j) & \"  k=\" & to_string(k) & \"  q=\" & to_string(q) & \"  q_bar=\" & to_string(q_bar);\n    end procedure;\n  begin\n    rst <= '1';                      -- reset on\n    wait until falling_edge(clk);       -- change inputs away from the rising edge\n    rst <= '0';                      -- reset off\n    j <= '1'; k <= '1'; wait until falling_edge(clk); show;\n    j <= '1'; k <= '1'; wait until falling_edge(clk); show;\n    j <= '0'; k <= '0'; wait until falling_edge(clk); show;\n    j <= '1'; k <= '1'; wait until falling_edge(clk); show;\n    j <= '0'; k <= '0'; wait until falling_edge(clk); show;\n    j <= '1'; k <= '0'; wait until falling_edge(clk); show;\n    j <= '1'; k <= '0'; wait until falling_edge(clk); show;\n    j <= '0'; k <= '1'; wait until falling_edge(clk); show;\n    j <= '1'; k <= '0'; wait until falling_edge(clk); show;\n    j <= '0'; k <= '0'; wait until falling_edge(clk); show;\n    j <= '1'; k <= '0'; wait until falling_edge(clk); show;\n    j <= '1'; k <= '1'; wait until falling_edge(clk); show;\n    j <= '0'; k <= '1'; wait until falling_edge(clk); show;\n    j <= '1'; k <= '1'; wait until falling_edge(clk); show;\n    j <= '1'; k <= '1'; wait until falling_edge(clk); show;\n    j <= '1'; k <= '0'; wait until falling_edge(clk); show;\n    done <= true;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-shift-register",
  "group": "VHDL: clocks, states and testbenches",
  "name": "Shift register in VHDL",
  "same": "shift-register",
  "note": "Set din, press clk, and watch the bit walk to the left.",
  "try": "Shift to the right.",
  "viva": [
   "What does q(2 downto 0) & din do?",
   "It drops the top bit, moves the others one place up and puts din at the bottom."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity shift_register is\n  port (\n    clk, rst, din : in  std_logic;\n    q             : out std_logic_vector(3 downto 0);\n    dout          : out std_logic\n  );\nend entity shift_register;\n\narchitecture rtl of shift_register is\n  signal r : std_logic_vector(3 downto 0);\nbegin\n  process (clk)\n  begin\n    if rising_edge(clk) then\n      if rst = '1' then\n        r <= (others => '0');\n      else\n        r <= r(2 downto 0) & din;\n      end if;\n    end if;\n  end process;\n\n  q    <= r;\n  dout <= r(3);\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of shift_register. It gives a clock, a reset if there is one, and mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal clk  : std_logic := '0';\n  signal rst  : std_logic := '0';\n  signal din  : std_logic := '0';\n  signal q    : std_logic_vector(3 downto 0);\n  signal dout : std_logic;\n  signal done : boolean := false;\nbegin\n\n  dut : entity work.shift_register\n    port map (clk => clk, rst => rst, din => din, q => q, dout => dout);\n\n  clk <= not clk after 5 ns when not done;     -- one clock period is 10 ns\n\n  process\n    procedure show is\n    begin\n      report \"rst=\" & to_string(rst) & \"  din=\" & to_string(din) & \"  q=\" & to_string(q) & \"  dout=\" & to_string(dout);\n    end procedure;\n  begin\n    rst <= '1';                      -- reset on\n    wait until falling_edge(clk);       -- change inputs away from the rising edge\n    rst <= '0';                      -- reset off\n    din <= '1'; wait until falling_edge(clk); show;\n    din <= '1'; wait until falling_edge(clk); show;\n    din <= '1'; wait until falling_edge(clk); show;\n    din <= '1'; wait until falling_edge(clk); show;\n    din <= '0'; wait until falling_edge(clk); show;\n    din <= '0'; wait until falling_edge(clk); show;\n    din <= '1'; wait until falling_edge(clk); show;\n    din <= '1'; wait until falling_edge(clk); show;\n    din <= '0'; wait until falling_edge(clk); show;\n    din <= '0'; wait until falling_edge(clk); show;\n    din <= '1'; wait until falling_edge(clk); show;\n    din <= '0'; wait until falling_edge(clk); show;\n    din <= '1'; wait until falling_edge(clk); show;\n    din <= '0'; wait until falling_edge(clk); show;\n    din <= '0'; wait until falling_edge(clk); show;\n    din <= '1'; wait until falling_edge(clk); show;\n    done <= true;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-universal-shift",
  "group": "VHDL: clocks, states and testbenches",
  "name": "Universal shift register in VHDL",
  "same": "universal-shift",
  "note": "mode chooses: keep, right, left, load.",
  "try": "Load 1000, then shift right three times.",
  "viva": [
   "How many flip-flops does this need?",
   "Four, one for each bit of r. The case only chooses what goes into them."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity universal_shift is\n  port (\n    clk, rst          : in  std_logic;\n    mode              : in  std_logic_vector(1 downto 0);\n    in_left, in_right : in  std_logic;\n    data              : in  std_logic_vector(3 downto 0);\n    q                 : out std_logic_vector(3 downto 0)\n  );\nend entity universal_shift;\n\narchitecture rtl of universal_shift is\n  signal r : std_logic_vector(3 downto 0);\nbegin\n  process (clk)\n  begin\n    if rising_edge(clk) then\n      if rst = '1' then\n        r <= \"0000\";\n      else\n        case mode is\n          when \"00\"   => r <= r;                          -- keep\n          when \"01\"   => r <= in_left & r(3 downto 1);    -- to the right\n          when \"10\"   => r <= r(2 downto 0) & in_right;   -- to the left\n          when others => r <= data;                       -- load\n        end case;\n      end if;\n    end if;\n  end process;\n\n  q <= r;\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of universal_shift. It gives a clock, a reset if there is one, and mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal clk      : std_logic := '0';\n  signal rst      : std_logic := '0';\n  signal mode     : std_logic_vector(1 downto 0) := (others => '0');\n  signal in_left  : std_logic := '0';\n  signal in_right : std_logic := '0';\n  signal data     : std_logic_vector(3 downto 0) := (others => '0');\n  signal q        : std_logic_vector(3 downto 0);\n  signal done : boolean := false;\nbegin\n\n  dut : entity work.universal_shift\n    port map (clk => clk, rst => rst, mode => mode, in_left => in_left, in_right => in_right, data => data, q => q);\n\n  clk <= not clk after 5 ns when not done;     -- one clock period is 10 ns\n\n  process\n    procedure show is\n    begin\n      report \"rst=\" & to_string(rst) & \"  mode=\" & to_string(mode) & \"  in_left=\" & to_string(in_left) & \"  in_right=\" & to_string(in_right) & \"  data=\" & to_string(data) & \"  q=\" & to_string(q);\n    end procedure;\n  begin\n    rst <= '1';                      -- reset on\n    wait until falling_edge(clk);       -- change inputs away from the rising edge\n    rst <= '0';                      -- reset off\n    mode <= \"11\"; in_left <= '1'; in_right <= '1'; data <= \"1001\"; wait until falling_edge(clk); show;\n    mode <= (others => '0'); in_left <= '0'; in_right <= '1'; data <= \"1111\"; wait until falling_edge(clk); show;\n    mode <= \"10\"; in_left <= '0'; in_right <= '1'; data <= \"1000\"; wait until falling_edge(clk); show;\n    mode <= \"11\"; in_left <= '0'; in_right <= '0'; data <= \"1011\"; wait until falling_edge(clk); show;\n    mode <= \"01\"; in_left <= '0'; in_right <= '0'; data <= (others => '0'); wait until falling_edge(clk); show;\n    mode <= \"01\"; in_left <= '0'; in_right <= '1'; data <= \"0011\"; wait until falling_edge(clk); show;\n    mode <= \"10\"; in_left <= '1'; in_right <= '1'; data <= \"1101\"; wait until falling_edge(clk); show;\n    mode <= \"01\"; in_left <= '1'; in_right <= '1'; data <= \"1000\"; wait until falling_edge(clk); show;\n    mode <= \"10\"; in_left <= '1'; in_right <= '1'; data <= (others => '0'); wait until falling_edge(clk); show;\n    mode <= \"11\"; in_left <= '1'; in_right <= '0'; data <= \"0111\"; wait until falling_edge(clk); show;\n    mode <= \"11\"; in_left <= '0'; in_right <= '1'; data <= \"0001\"; wait until falling_edge(clk); show;\n    mode <= \"01\"; in_left <= '0'; in_right <= '0'; data <= \"0110\"; wait until falling_edge(clk); show;\n    mode <= \"10\"; in_left <= '1'; in_right <= '1'; data <= \"0001\"; wait until falling_edge(clk); show;\n    mode <= (others => '0'); in_left <= '0'; in_right <= '0'; data <= \"0100\"; wait until falling_edge(clk); show;\n    mode <= (others => '0'); in_left <= '0'; in_right <= '1'; data <= \"1110\"; wait until falling_edge(clk); show;\n    mode <= (others => '0'); in_left <= '0'; in_right <= '1'; data <= \"1110\"; wait until falling_edge(clk); show;\n    done <= true;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-counter",
  "group": "VHDL: clocks, states and testbenches",
  "name": "Up and down counter in VHDL",
  "same": "counter",
  "note": "The counter is an unsigned signal, so + 1 works. The output is turned back into bits.",
  "try": "Use an integer range 0 to 15 for the counter. What happens after 15?",
  "viva": [
   "Why does an unsigned counter start again at 0 after 15?",
   "It has only four bits, and the carry is dropped. An integer with a range would stop the simulation with an error."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity counter is\n  port (\n    clk, rst, en, down : in  std_logic;\n    q                  : out std_logic_vector(3 downto 0)\n  );\nend entity counter;\n\narchitecture rtl of counter is\n  signal count : unsigned(3 downto 0);\nbegin\n  process (clk, rst)\n  begin\n    if rst = '1' then\n      count <= (others => '0');\n    elsif rising_edge(clk) then\n      if en = '1' then\n        if down = '1' then\n          count <= count - 1;\n        else\n          count <= count + 1;\n        end if;\n      end if;\n    end if;\n  end process;\n\n  q <= std_logic_vector(count);\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of counter. It gives a clock, a reset if there is one, and mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal clk  : std_logic := '0';\n  signal rst  : std_logic := '0';\n  signal en   : std_logic := '0';\n  signal down : std_logic := '0';\n  signal q    : std_logic_vector(3 downto 0);\n  signal done : boolean := false;\nbegin\n\n  dut : entity work.counter\n    port map (clk => clk, rst => rst, en => en, down => down, q => q);\n\n  clk <= not clk after 5 ns when not done;     -- one clock period is 10 ns\n\n  process\n    procedure show is\n    begin\n      report \"rst=\" & to_string(rst) & \"  en=\" & to_string(en) & \"  down=\" & to_string(down) & \"  q=\" & to_string(q);\n    end procedure;\n  begin\n    rst <= '1';                      -- reset on\n    wait until falling_edge(clk);       -- change inputs away from the rising edge\n    rst <= '0';                      -- reset off\n    en <= '1'; down <= '1'; wait until falling_edge(clk); show;\n    en <= '1'; down <= '1'; wait until falling_edge(clk); show;\n    en <= '0'; down <= '0'; wait until falling_edge(clk); show;\n    en <= '1'; down <= '1'; wait until falling_edge(clk); show;\n    en <= '0'; down <= '0'; wait until falling_edge(clk); show;\n    en <= '1'; down <= '0'; wait until falling_edge(clk); show;\n    en <= '1'; down <= '0'; wait until falling_edge(clk); show;\n    en <= '0'; down <= '1'; wait until falling_edge(clk); show;\n    en <= '1'; down <= '0'; wait until falling_edge(clk); show;\n    en <= '0'; down <= '0'; wait until falling_edge(clk); show;\n    en <= '1'; down <= '0'; wait until falling_edge(clk); show;\n    en <= '1'; down <= '1'; wait until falling_edge(clk); show;\n    en <= '0'; down <= '1'; wait until falling_edge(clk); show;\n    en <= '1'; down <= '1'; wait until falling_edge(clk); show;\n    en <= '1'; down <= '1'; wait until falling_edge(clk); show;\n    en <= '1'; down <= '0'; wait until falling_edge(clk); show;\n    done <= true;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-decade-counter",
  "group": "VHDL: clocks, states and testbenches",
  "name": "Decade counter with an integer",
  "same": "decade-counter",
  "note": "Here the counter is an integer with a range. The tool works out that it needs four bits.",
  "try": "Remove the test for 9 and run the clock. The simulator stops at the forbidden value 10.",
  "viva": [
   "What is good about \"range 0 to 9\"?",
   "It says what you mean. The simulator watches the limits, and the synthesis tool picks the right number of bits."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity decade_counter is\n  port (\n    clk, rst : in  std_logic;\n    q        : out std_logic_vector(3 downto 0);\n    carry    : out std_logic\n  );\nend entity decade_counter;\n\narchitecture rtl of decade_counter is\n  signal count : integer range 0 to 9;\nbegin\n  process (clk)\n  begin\n    if rising_edge(clk) then\n      if rst = '1' or count = 9 then\n        count <= 0;\n      else\n        count <= count + 1;\n      end if;\n    end if;\n  end process;\n\n  q     <= std_logic_vector(to_unsigned(count, 4));\n  carry <= '1' when count = 9 else '0';\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of decade_counter. It gives a clock, a reset if there is one, and mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal clk   : std_logic := '0';\n  signal rst   : std_logic := '0';\n  signal q     : std_logic_vector(3 downto 0);\n  signal carry : std_logic;\n  signal done : boolean := false;\nbegin\n\n  dut : entity work.decade_counter\n    port map (clk => clk, rst => rst, q => q, carry => carry);\n\n  clk <= not clk after 5 ns when not done;     -- one clock period is 10 ns\n\n  process\n    procedure show is\n    begin\n      report \"rst=\" & to_string(rst) & \"  q=\" & to_string(q) & \"  carry=\" & to_string(carry);\n    end procedure;\n  begin\n    rst <= '1';                      -- reset on\n    wait until falling_edge(clk);       -- change inputs away from the rising edge\n    rst <= '0';                      -- reset off\n    for i in 1 to 16 loop\n      wait until falling_edge(clk);\n      show;\n    end loop;\n    done <= true;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-signal-variable",
  "group": "VHDL: clocks, states and testbenches",
  "name": "Signals and variables: see the difference",
  "note": "Press clk three times with d = 1. The signals pass d on one step at a time, the variables all at once.",
  "try": "Turn the order of the three variable lines round. Now they need three clocks too.",
  "viva": [
   "When does a signal get its new value?",
   "Not at the line itself but when the process waits. A variable changes at once."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity signal_variable is\n  port (\n    clk, d  : in  std_logic;\n    by_sig  : out std_logic;       -- d through three signals\n    by_var  : out std_logic        -- d through three variables\n  );\nend entity signal_variable;\n\narchitecture rtl of signal_variable is\n  signal s1, s2, s3 : std_logic := '0';\nbegin\n  process (clk)\n    variable v1, v2, v3 : std_logic := '0';\n  begin\n    if rising_edge(clk) then\n      s1 <= d;                     -- all three lines read OLD values,\n      s2 <= s1;                    -- so this is a shift register\n      s3 <= s2;\n\n      v1 := d;                     -- each line reads the NEW value above,\n      v2 := v1;                    -- so d runs through at once\n      v3 := v2;\n      by_var <= v3;                -- one flip-flop only\n    end if;\n  end process;\n\n  by_sig <= s3;\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of signal_variable. It gives a clock, a reset if there is one, and mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal clk    : std_logic := '0';\n  signal d      : std_logic := '0';\n  signal by_sig : std_logic;\n  signal by_var : std_logic;\n  signal done : boolean := false;\nbegin\n\n  dut : entity work.signal_variable\n    port map (clk => clk, d => d, by_sig => by_sig, by_var => by_var);\n\n  clk <= not clk after 5 ns when not done;     -- one clock period is 10 ns\n\n  process\n    procedure show is\n    begin\n      report \"d=\" & to_string(d) & \"  by_sig=\" & to_string(by_sig) & \"  by_var=\" & to_string(by_var);\n    end procedure;\n  begin\n    wait until falling_edge(clk);       -- change inputs away from the rising edge\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '0'; wait until falling_edge(clk); show;\n    d <= '1'; wait until falling_edge(clk); show;\n    done <= true;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-moore-101",
  "group": "VHDL: clocks, states and testbenches",
  "name": "Moore machine for 101 in VHDL",
  "same": "moore-101",
  "note": "The states have names. Open the States tab to see them as a diagram.",
  "try": "Leave out one state in the case and read the message.",
  "viva": [
   "Who decides which bits stand for got_10?",
   "The synthesis tool. In VHDL you only name the states."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity moore_101 is\n  port (\n    clk, rst, x : in  std_logic;\n    found       : out std_logic\n  );\nend entity moore_101;\n\narchitecture rtl of moore_101 is\n  type state_t is (none, got_1, got_10, got_101);\n  signal state, nxt : state_t;                  -- \"next\" is a reserved word\nbegin\n  process (clk)                                 -- 1. the memory\n  begin\n    if rising_edge(clk) then\n      if rst = '1' then\n        state <= none;\n      else\n        state <= nxt;\n      end if;\n    end if;\n  end process;\n\n  process (state, x)                            -- 2. where to go\n  begin\n    case state is\n      when none    => if x = '1' then nxt <= got_1;   else nxt <= none;   end if;\n      when got_1   => if x = '1' then nxt <= got_1;   else nxt <= got_10; end if;\n      when got_10  => if x = '1' then nxt <= got_101; else nxt <= none;   end if;\n      when got_101 => if x = '1' then nxt <= got_1;   else nxt <= got_10; end if;\n    end case;\n  end process;\n\n  found <= '1' when state = got_101 else '0';   -- 3. the output: state only\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of moore_101. It gives a clock, a reset if there is one, and mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal clk   : std_logic := '0';\n  signal rst   : std_logic := '0';\n  signal x     : std_logic := '0';\n  signal found : std_logic;\n  signal done : boolean := false;\nbegin\n\n  dut : entity work.moore_101\n    port map (clk => clk, rst => rst, x => x, found => found);\n\n  clk <= not clk after 5 ns when not done;     -- one clock period is 10 ns\n\n  process\n    procedure show is\n    begin\n      report \"rst=\" & to_string(rst) & \"  x=\" & to_string(x) & \"  found=\" & to_string(found);\n    end procedure;\n  begin\n    rst <= '1';                      -- reset on\n    wait until falling_edge(clk);       -- change inputs away from the rising edge\n    rst <= '0';                      -- reset off\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '0'; wait until falling_edge(clk); show;\n    x <= '0'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '0'; wait until falling_edge(clk); show;\n    x <= '0'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '0'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '0'; wait until falling_edge(clk); show;\n    x <= '0'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    done <= true;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-mealy-1011",
  "group": "VHDL: clocks, states and testbenches",
  "name": "Mealy machine for 1011 in VHDL",
  "same": "mealy-1011",
  "note": "found looks at x too, so it can change without a clock.",
  "try": "Make found wait for the clock.",
  "viva": [
   "What is the difference to a Moore machine?",
   "The output of a Mealy machine depends on the input too. It comes one clock earlier and needs fewer states."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity mealy_1011 is\n  port (\n    clk, rst, x : in  std_logic;\n    found       : out std_logic\n  );\nend entity mealy_1011;\n\narchitecture rtl of mealy_1011 is\n  type state_t is (s0, s1, s10, s101);\n  signal state : state_t;\nbegin\n  process (clk)                       -- one process for memory and next state\n  begin\n    if rising_edge(clk) then\n      if rst = '1' then\n        state <= s0;\n      else\n        case state is\n          when s0   => if x = '1' then state <= s1;   end if;\n          when s1   => if x = '0' then state <= s10;  end if;\n          when s10  => if x = '1' then state <= s101; else state <= s0;  end if;\n          when s101 => if x = '1' then state <= s1;   else state <= s10; end if;\n        end case;\n      end if;\n    end if;\n  end process;\n\n  found <= '1' when state = s101 and x = '1' else '0';\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of mealy_1011. It gives a clock, a reset if there is one, and mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal clk   : std_logic := '0';\n  signal rst   : std_logic := '0';\n  signal x     : std_logic := '0';\n  signal found : std_logic;\n  signal done : boolean := false;\nbegin\n\n  dut : entity work.mealy_1011\n    port map (clk => clk, rst => rst, x => x, found => found);\n\n  clk <= not clk after 5 ns when not done;     -- one clock period is 10 ns\n\n  process\n    procedure show is\n    begin\n      report \"rst=\" & to_string(rst) & \"  x=\" & to_string(x) & \"  found=\" & to_string(found);\n    end procedure;\n  begin\n    rst <= '1';                      -- reset on\n    wait until falling_edge(clk);       -- change inputs away from the rising edge\n    rst <= '0';                      -- reset off\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '0'; wait until falling_edge(clk); show;\n    x <= '0'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '0'; wait until falling_edge(clk); show;\n    x <= '0'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '0'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    x <= '0'; wait until falling_edge(clk); show;\n    x <= '0'; wait until falling_edge(clk); show;\n    x <= '1'; wait until falling_edge(clk); show;\n    done <= true;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-traffic-light",
  "group": "VHDL: clocks, states and testbenches",
  "name": "Traffic light in VHDL",
  "same": "traffic-light",
  "note": "Each colour stays for a number of clocks. Let the clock run and watch the lamps.",
  "try": "Make green stay for eight clocks.",
  "viva": [
   "Why is the timer an integer range 0 to 4?",
   "It only needs those values. The tool then makes it three bits wide."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity traffic_light is\n  port (\n    clk, rst           : in  std_logic;\n    red, yellow, green : out std_logic\n  );\nend entity traffic_light;\n\narchitecture rtl of traffic_light is\n  type colour_t is (is_red, is_green, is_yellow);\n  signal state : colour_t;\n  signal timer : integer range 0 to 4;\nbegin\n  process (clk)\n  begin\n    if rising_edge(clk) then\n      if rst = '1' then\n        state <= is_red;\n        timer <= 0;\n      elsif timer = 0 then                      -- time is up: next colour\n        case state is\n          when is_red    => state <= is_green;  timer <= 4;\n          when is_green  => state <= is_yellow; timer <= 1;\n          when is_yellow => state <= is_red;    timer <= 3;\n        end case;\n      else\n        timer <= timer - 1;\n      end if;\n    end if;\n  end process;\n\n  red    <= '1' when state = is_red    else '0';\n  yellow <= '1' when state = is_yellow else '0';\n  green  <= '1' when state = is_green  else '0';\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of traffic_light. It gives a clock, a reset if there is one, and mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal clk    : std_logic := '0';\n  signal rst    : std_logic := '0';\n  signal red    : std_logic;\n  signal yellow : std_logic;\n  signal green  : std_logic;\n  signal done : boolean := false;\nbegin\n\n  dut : entity work.traffic_light\n    port map (clk => clk, rst => rst, red => red, yellow => yellow, green => green);\n\n  clk <= not clk after 5 ns when not done;     -- one clock period is 10 ns\n\n  process\n    procedure show is\n    begin\n      report \"rst=\" & to_string(rst) & \"  red=\" & to_string(red) & \"  yellow=\" & to_string(yellow) & \"  green=\" & to_string(green);\n    end procedure;\n  begin\n    rst <= '1';                      -- reset on\n    wait until falling_edge(clk);       -- change inputs away from the rising edge\n    rst <= '0';                      -- reset off\n    for i in 1 to 16 loop\n      wait until falling_edge(clk);\n      show;\n    end loop;\n    done <= true;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-ram",
  "group": "VHDL: clocks, states and testbenches",
  "name": "RAM in VHDL",
  "same": "ram",
  "note": "Write a value, change the address, come back and read it.",
  "try": "Give the memory a starting value of all zeros.",
  "viva": [
   "How do you declare a memory in VHDL?",
   "First an array type, then a signal of that type."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity ram16 is\n  port (\n    clk, we : in  std_logic;\n    addr    : in  std_logic_vector(3 downto 0);\n    din     : in  std_logic_vector(7 downto 0);\n    dout    : out std_logic_vector(7 downto 0)\n  );\nend entity ram16;\n\narchitecture rtl of ram16 is\n  type mem_t is array (0 to 15) of std_logic_vector(7 downto 0);\n  signal mem : mem_t;\nbegin\n  process (clk)\n  begin\n    if rising_edge(clk) then\n      if we = '1' then\n        mem(to_integer(unsigned(addr))) <= din;\n      end if;\n      dout <= mem(to_integer(unsigned(addr)));     -- reads the OLD value\n    end if;\n  end process;\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of ram16. It gives a clock, a reset if there is one, and mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal clk  : std_logic := '0';\n  signal we   : std_logic := '0';\n  signal addr : std_logic_vector(3 downto 0) := (others => '0');\n  signal din  : std_logic_vector(7 downto 0) := (others => '0');\n  signal dout : std_logic_vector(7 downto 0);\n  signal done : boolean := false;\nbegin\n\n  dut : entity work.ram16\n    port map (clk => clk, we => we, addr => addr, din => din, dout => dout);\n\n  clk <= not clk after 5 ns when not done;     -- one clock period is 10 ns\n\n  process\n    procedure show is\n    begin\n      report \"we=\" & to_string(we) & \"  addr=\" & to_string(addr) & \"  din=\" & to_string(din) & \"  dout=\" & to_string(dout);\n    end procedure;\n  begin\n    wait until falling_edge(clk);       -- change inputs away from the rising edge\n    we <= '1'; addr <= \"0111\"; din <= x\"CB\"; wait until falling_edge(clk); show;\n    we <= '1'; addr <= \"1000\"; din <= x\"56\"; wait until falling_edge(clk); show;\n    we <= '1'; addr <= \"1111\"; din <= x\"0A\"; wait until falling_edge(clk); show;\n    we <= '0'; addr <= \"1101\"; din <= x\"78\"; wait until falling_edge(clk); show;\n    we <= '1'; addr <= (others => '0'); din <= x\"66\"; wait until falling_edge(clk); show;\n    we <= '1'; addr <= \"0101\"; din <= x\"FC\"; wait until falling_edge(clk); show;\n    we <= '0'; addr <= (others => '0'); din <= x\"79\"; wait until falling_edge(clk); show;\n    we <= '0'; addr <= \"0111\"; din <= x\"E3\"; wait until falling_edge(clk); show;\n    we <= '0'; addr <= \"0101\"; din <= x\"91\"; wait until falling_edge(clk); show;\n    we <= '1'; addr <= \"0101\"; din <= x\"2B\"; wait until falling_edge(clk); show;\n    we <= '1'; addr <= \"1000\"; din <= x\"4A\"; wait until falling_edge(clk); show;\n    we <= '1'; addr <= \"0011\"; din <= x\"D0\"; wait until falling_edge(clk); show;\n    we <= '1'; addr <= \"0111\"; din <= x\"C0\"; wait until falling_edge(clk); show;\n    we <= '1'; addr <= \"0011\"; din <= x\"32\"; wait until falling_edge(clk); show;\n    we <= '1'; addr <= \"0001\"; din <= x\"E5\"; wait until falling_edge(clk); show;\n    we <= '0'; addr <= \"1110\"; din <= x\"66\"; wait until falling_edge(clk); show;\n    done <= true;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-fifo",
  "group": "VHDL: clocks, states and testbenches",
  "name": "FIFO in VHDL",
  "same": "fifo",
  "note": "Push three values and pop them. They come out in the same order.",
  "try": "Make it eight places deep. Only DEPTH_BITS must change.",
  "viva": [
   "How does it know full from empty?",
   "Both pointers have one bit more than the address. If only that bit differs, the writer is one full round ahead."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity fifo is\n  generic (DEPTH_BITS : positive := 2);\n  port (\n    clk, rst, push, pop : in  std_logic;\n    din                 : in  std_logic_vector(7 downto 0);\n    dout                : out std_logic_vector(7 downto 0);\n    empty, full         : out std_logic\n  );\nend entity fifo;\n\narchitecture rtl of fifo is\n  type mem_t is array (0 to 2**DEPTH_BITS - 1) of std_logic_vector(7 downto 0);\n  signal mem    : mem_t;\n  signal wr, rd : unsigned(DEPTH_BITS downto 0);          -- one bit extra\n  signal is_empty, is_full : boolean;\nbegin\n  is_empty <= wr = rd;\n  is_full  <= wr(DEPTH_BITS-1 downto 0) = rd(DEPTH_BITS-1 downto 0)\n              and wr(DEPTH_BITS) /= rd(DEPTH_BITS);\n\n  empty <= '1' when is_empty else '0';\n  full  <= '1' when is_full  else '0';\n  dout  <= mem(to_integer(rd(DEPTH_BITS-1 downto 0)));\n\n  process (clk)\n  begin\n    if rising_edge(clk) then\n      if rst = '1' then\n        wr <= (others => '0');\n        rd <= (others => '0');\n      else\n        if push = '1' and not is_full then\n          mem(to_integer(wr(DEPTH_BITS-1 downto 0))) <= din;\n          wr <= wr + 1;\n        end if;\n        if pop = '1' and not is_empty then\n          rd <= rd + 1;\n        end if;\n      end if;\n    end if;\n  end process;\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of fifo. It gives a clock, a reset if there is one, and mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal clk   : std_logic := '0';\n  signal rst   : std_logic := '0';\n  signal push  : std_logic := '0';\n  signal pop   : std_logic := '0';\n  signal din   : std_logic_vector(7 downto 0) := (others => '0');\n  signal dout  : std_logic_vector(7 downto 0);\n  signal empty : std_logic;\n  signal full  : std_logic;\n  signal done : boolean := false;\nbegin\n\n  dut : entity work.fifo\n    port map (clk => clk, rst => rst, push => push, pop => pop, din => din, dout => dout, empty => empty, full => full);\n\n  clk <= not clk after 5 ns when not done;     -- one clock period is 10 ns\n\n  process\n    procedure show is\n    begin\n      report \"rst=\" & to_string(rst) & \"  push=\" & to_string(push) & \"  pop=\" & to_string(pop) & \"  din=\" & to_string(din) & \"  dout=\" & to_string(dout) & \"  empty=\" & to_string(empty) & \"  full=\" & to_string(full);\n    end procedure;\n  begin\n    rst <= '1';                      -- reset on\n    wait until falling_edge(clk);       -- change inputs away from the rising edge\n    rst <= '0';                      -- reset off\n    push <= '1'; pop <= '1'; din <= x\"CB\"; wait until falling_edge(clk); show;\n    push <= '1'; pop <= '0'; din <= x\"56\"; wait until falling_edge(clk); show;\n    push <= '1'; pop <= '1'; din <= x\"0A\"; wait until falling_edge(clk); show;\n    push <= '0'; pop <= '1'; din <= x\"78\"; wait until falling_edge(clk); show;\n    push <= '1'; pop <= '0'; din <= x\"66\"; wait until falling_edge(clk); show;\n    push <= '1'; pop <= '1'; din <= x\"FC\"; wait until falling_edge(clk); show;\n    push <= '0'; pop <= '0'; din <= x\"79\"; wait until falling_edge(clk); show;\n    push <= '0'; pop <= '1'; din <= x\"E3\"; wait until falling_edge(clk); show;\n    push <= '0'; pop <= '1'; din <= x\"91\"; wait until falling_edge(clk); show;\n    push <= '1'; pop <= '1'; din <= x\"2B\"; wait until falling_edge(clk); show;\n    push <= '1'; pop <= '0'; din <= x\"4A\"; wait until falling_edge(clk); show;\n    push <= '1'; pop <= '1'; din <= x\"D0\"; wait until falling_edge(clk); show;\n    push <= '1'; pop <= '1'; din <= x\"C0\"; wait until falling_edge(clk); show;\n    push <= '1'; pop <= '1'; din <= x\"32\"; wait until falling_edge(clk); show;\n    push <= '1'; pop <= '1'; din <= x\"E5\"; wait until falling_edge(clk); show;\n    push <= '0'; pop <= '0'; din <= x\"66\"; wait until falling_edge(clk); show;\n    done <= true;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-pwm",
  "group": "VHDL: clocks, states and testbenches",
  "name": "PWM in VHDL",
  "same": "pwm",
  "note": "led is on for level out of 16 clocks.",
  "try": "Use 8 bits for finer steps.",
  "viva": [
   "Why does an LED look dimmer with PWM?",
   "It blinks faster than the eye can follow, so you only see the average."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity pwm is\n  port (\n    clk, rst : in  std_logic;\n    level    : in  std_logic_vector(3 downto 0);\n    led      : out std_logic\n  );\nend entity pwm;\n\narchitecture rtl of pwm is\n  signal count : unsigned(3 downto 0);\nbegin\n  process (clk)\n  begin\n    if rising_edge(clk) then\n      if rst = '1' then\n        count <= (others => '0');\n      else\n        count <= count + 1;\n      end if;\n    end if;\n  end process;\n\n  led <= '1' when count < unsigned(level) else '0';\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of pwm. It gives a clock, a reset if there is one, and mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal clk   : std_logic := '0';\n  signal rst   : std_logic := '0';\n  signal level : std_logic_vector(3 downto 0) := (others => '0');\n  signal led   : std_logic;\n  signal done : boolean := false;\nbegin\n\n  dut : entity work.pwm\n    port map (clk => clk, rst => rst, level => level, led => led);\n\n  clk <= not clk after 5 ns when not done;     -- one clock period is 10 ns\n\n  process\n    procedure show is\n    begin\n      report \"rst=\" & to_string(rst) & \"  level=\" & to_string(level) & \"  led=\" & to_string(led);\n    end procedure;\n  begin\n    rst <= '1';                      -- reset on\n    wait until falling_edge(clk);       -- change inputs away from the rising edge\n    rst <= '0';                      -- reset off\n    level <= \"0111\"; wait until falling_edge(clk); show;\n    level <= \"0111\"; wait until falling_edge(clk); show;\n    level <= \"1011\"; wait until falling_edge(clk); show;\n    level <= \"1001\"; wait until falling_edge(clk); show;\n    level <= \"1000\"; wait until falling_edge(clk); show;\n    level <= \"0110\"; wait until falling_edge(clk); show;\n    level <= \"0101\"; wait until falling_edge(clk); show;\n    level <= \"1111\"; wait until falling_edge(clk); show;\n    level <= \"1010\"; wait until falling_edge(clk); show;\n    level <= (others => '0'); wait until falling_edge(clk); show;\n    level <= \"1101\"; wait until falling_edge(clk); show;\n    level <= \"1000\"; wait until falling_edge(clk); show;\n    level <= \"0111\"; wait until falling_edge(clk); show;\n    level <= (others => '0'); wait until falling_edge(clk); show;\n    level <= \"0110\"; wait until falling_edge(clk); show;\n    level <= \"1011\"; wait until falling_edge(clk); show;\n    done <= true;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-uart-tx",
  "group": "VHDL: clocks, states and testbenches",
  "name": "UART transmitter in VHDL",
  "same": "uart-tx",
  "note": "Set data, turn send on, press clk once and turn it off. Then let the clock run and watch tx.",
  "try": "Send the letter A, which is 01000001. The lowest bit goes first.",
  "viva": [
   "Why is there a start bit?",
   "The line rests at 1. The first 0 tells the receiver that a byte begins."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity uart_tx is\n  generic (CLOCKS_PER_BIT : positive := 2);\n  port (\n    clk, rst, send : in  std_logic;\n    data           : in  std_logic_vector(7 downto 0);\n    tx, busy       : out std_logic\n  );\nend entity uart_tx;\n\narchitecture rtl of uart_tx is\n  signal frame      : std_logic_vector(9 downto 0);\n  signal bits_left  : integer range 0 to 10;\n  signal wait_count : integer range 0 to CLOCKS_PER_BIT - 1;\nbegin\n  busy <= '1' when bits_left /= 0 else '0';\n  tx   <= frame(0) when bits_left /= 0 else '1';       -- the line rests at 1\n\n  process (clk)\n  begin\n    if rising_edge(clk) then\n      if rst = '1' then\n        frame      <= (others => '1');\n        bits_left  <= 0;\n        wait_count <= 0;\n      elsif bits_left = 0 then\n        if send = '1' then\n          frame      <= '1' & data & '0';              -- stop, data, start\n          bits_left  <= 10;\n          wait_count <= 0;\n        end if;\n      elsif wait_count = CLOCKS_PER_BIT - 1 then\n        wait_count <= 0;\n        frame      <= '1' & frame(9 downto 1);         -- next bit to the end\n        bits_left  <= bits_left - 1;\n      else\n        wait_count <= wait_count + 1;\n      end if;\n    end if;\n  end process;\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of uart_tx. It gives a clock, a reset if there is one, and mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal clk  : std_logic := '0';\n  signal rst  : std_logic := '0';\n  signal send : std_logic := '0';\n  signal data : std_logic_vector(7 downto 0) := (others => '0');\n  signal tx   : std_logic;\n  signal busy : std_logic;\n  signal done : boolean := false;\nbegin\n\n  dut : entity work.uart_tx\n    port map (clk => clk, rst => rst, send => send, data => data, tx => tx, busy => busy);\n\n  clk <= not clk after 5 ns when not done;     -- one clock period is 10 ns\n\n  process\n    procedure show is\n    begin\n      report \"rst=\" & to_string(rst) & \"  send=\" & to_string(send) & \"  data=\" & to_string(data) & \"  tx=\" & to_string(tx) & \"  busy=\" & to_string(busy);\n    end procedure;\n  begin\n    rst <= '1';                      -- reset on\n    wait until falling_edge(clk);       -- change inputs away from the rising edge\n    rst <= '0';                      -- reset off\n    send <= '1'; data <= x\"F7\"; wait until falling_edge(clk); show;\n    send <= '1'; data <= x\"B9\"; wait until falling_edge(clk); show;\n    send <= '0'; data <= x\"56\"; wait until falling_edge(clk); show;\n    send <= '1'; data <= x\"5F\"; wait until falling_edge(clk); show;\n    send <= '0'; data <= x\"10\"; wait until falling_edge(clk); show;\n    send <= '1'; data <= x\"78\"; wait until falling_edge(clk); show;\n    send <= '1'; data <= x\"F0\"; wait until falling_edge(clk); show;\n    send <= '0'; data <= x\"FB\"; wait until falling_edge(clk); show;\n    send <= '1'; data <= x\"FC\"; wait until falling_edge(clk); show;\n    send <= '0'; data <= x\"C0\"; wait until falling_edge(clk); show;\n    send <= '1'; data <= x\"84\"; wait until falling_edge(clk); show;\n    send <= '1'; data <= x\"E3\"; wait until falling_edge(clk); show;\n    send <= '0'; data <= x\"A5\"; wait until falling_edge(clk); show;\n    send <= '1'; data <= x\"3D\"; wait until falling_edge(clk); show;\n    send <= '1'; data <= x\"2B\"; wait until falling_edge(clk); show;\n    send <= '1'; data <= x\"88\"; wait until falling_edge(clk); show;\n    done <= true;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-package",
  "group": "VHDL: clocks, states and testbenches",
  "name": "A package with your own types and functions",
  "note": "The package holds a type and two functions. The entity uses them like built-in ones.",
  "try": "Add a function that counts the ones.",
  "viva": [
   "What is the package body for?",
   "The package says what exists. The body holds the code of the functions."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\npackage tools is\n  type op_t is (op_add, op_sub, op_max);\n  function parity (v : std_logic_vector) return std_logic;     -- any size\n  function max (a, b : unsigned) return unsigned;\nend package tools;\n\npackage body tools is\n  function parity (v : std_logic_vector) return std_logic is\n    variable p : std_logic := '0';\n  begin\n    for i in v'range loop\n      p := p xor v(i);\n    end loop;\n    return p;\n  end function;\n\n  function max (a, b : unsigned) return unsigned is\n  begin\n    if a > b then\n      return a;\n    else\n      return b;\n    end if;\n  end function;\nend package body tools;\n\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nuse work.tools.all;                     -- now its names can be used\n\nentity mini_alu is\n  port (\n    a, b : in  unsigned(3 downto 0);\n    op   : in  op_t;                    -- a port of your own type\n    y    : out unsigned(3 downto 0);\n    odd  : out std_logic\n  );\nend entity mini_alu;\n\narchitecture rtl of mini_alu is\n  signal r : unsigned(3 downto 0);\nbegin\n  with op select\n    r <= a + b     when op_add,\n         a - b     when op_sub,\n         max(a, b) when op_max;\n\n  y   <= r;\n  odd <= parity(std_logic_vector(r));\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of mini_alu. It tries 20 mixed inputs.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nuse work.tools.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal a   : unsigned(3 downto 0) := (others => '0');\n  signal b   : unsigned(3 downto 0) := (others => '0');\n  signal op  : op_t := op_add;\n  signal y   : unsigned(3 downto 0);\n  signal odd : std_logic;\nbegin\n\n  dut : entity work.mini_alu\n    port map (a => a, b => b, op => op, y => y, odd => odd);\n\n  process\n    procedure show is\n    begin\n      report \"a=\" & to_string(a) & \"  b=\" & to_string(b) & \"  op=\" & op_t'image(op) & \"  y=\" & to_string(y) & \"  odd=\" & to_string(odd);\n    end procedure;\n  begin\n    a <= \"0111\"; b <= \"0111\"; op <= op_max; wait for 10 ns; show;\n    a <= \"1001\"; b <= \"1000\"; op <= op_add; wait for 10 ns; show;\n    a <= \"0101\"; b <= \"1111\"; op <= op_add; wait for 10 ns; show;\n    a <= (others => '0'); b <= \"1101\"; op <= op_max; wait for 10 ns; show;\n    a <= \"0111\"; b <= (others => '0'); op <= op_max; wait for 10 ns; show;\n    a <= \"1011\"; b <= \"0101\"; op <= op_max; wait for 10 ns; show;\n    a <= \"1100\"; b <= (others => '0'); op <= op_sub; wait for 10 ns; show;\n    a <= \"0100\"; b <= \"0111\"; op <= op_sub; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"0101\"; op <= op_add; wait for 10 ns; show;\n    a <= \"1101\"; b <= \"0101\"; op <= op_add; wait for 10 ns; show;\n    a <= \"1001\"; b <= \"1000\"; op <= op_sub; wait for 10 ns; show;\n    a <= \"1001\"; b <= \"0011\"; op <= op_sub; wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0111\"; op <= op_sub; wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0011\"; op <= op_max; wait for 10 ns; show;\n    a <= \"0111\"; b <= \"0001\"; op <= op_sub; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"1110\"; op <= op_max; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"1101\"; op <= op_sub; wait for 10 ns; show;\n    a <= \"0001\"; b <= \"0100\"; op <= op_add; wait for 10 ns; show;\n    a <= \"0010\"; b <= \"0100\"; op <= op_max; wait for 10 ns; show;\n    a <= \"1100\"; b <= \"0101\"; op <= op_add; wait for 10 ns; show;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-testbench",
  "group": "VHDL: clocks, states and testbenches",
  "name": "A testbench that checks itself",
  "note": "Press \"Run testbench\". It tries all 256 pairs and compares each answer with a plain calculation.",
  "try": "Put a mistake into the adder, for example \"or\" for \"xor\", and run it again.",
  "viva": [
   "What does severity failure do?",
   "It stops the simulation. An error is only reported and the run goes on."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity adder4 is\n  port (\n    a, b : in  std_logic_vector(3 downto 0);\n    s    : out std_logic_vector(4 downto 0)\n  );\nend entity adder4;\n\narchitecture gates of adder4 is\n  signal c : std_logic_vector(4 downto 0);\nbegin\n  c(0) <= '0';\n  bits : for i in 0 to 3 generate\n    s(i)   <= a(i) xor b(i) xor c(i);\n    c(i+1) <= (a(i) and b(i)) or (c(i) and (a(i) xor b(i)));\n  end generate;\n  s(4) <= c(4);\nend architecture gates;\n",
  "testbench": "library ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal a, b : std_logic_vector(3 downto 0) := \"0000\";\n  signal s    : std_logic_vector(4 downto 0);\nbegin\n\n  dut : entity work.adder4 port map (a => a, b => b, s => s);\n\n  process\n    variable errors : natural := 0;\n  begin\n    for i in 0 to 15 loop\n      for j in 0 to 15 loop\n        a <= std_logic_vector(to_unsigned(i, 4));\n        b <= std_logic_vector(to_unsigned(j, 4));\n        wait for 10 ns;                                 -- let it settle\n\n        if to_integer(unsigned(s)) /= i + j then        -- what should it be?\n          errors := errors + 1;\n          report integer'image(i) & \" + \" & integer'image(j) & \" gave \"\n                 & integer'image(to_integer(unsigned(s))) severity error;\n        end if;\n      end loop;\n    end loop;\n\n    report \"256 tests, \" & integer'image(errors) & \" wrong\";\n    wait;\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-bug-latch",
  "group": "VHDL: clocks, states and testbenches",
  "name": "Bug: the output that remembers",
  "find": "1",
  "note": "y should be 0 when enable is 0. Try enable 1, then 0. Find out why y stays.",
  "try": "There are two ways to fix it: an else, or a value at the top.",
  "viva": [
   "When does a process without a clock make a latch?",
   "When there is a way through it that gives the signal no value. The signal must then remember."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity gate_out is\n  port (\n    enable, d : in  std_logic;\n    y         : out std_logic\n  );\nend entity gate_out;\n\narchitecture rtl of gate_out is\nbegin\n  process (enable, d)\n  begin\n    if enable = '1' then\n      y <= d;\n    end if;\n  end process;\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of gate_out. It tries all 4 input combinations.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal enable : std_logic := '0';\n  signal d      : std_logic := '0';\n  signal y      : std_logic;\nbegin\n\n  dut : entity work.gate_out\n    port map (enable => enable, d => d, y => y);\n\n  process\n    variable v : unsigned(1 downto 0);\n    procedure show is\n    begin\n      report \"enable=\" & to_string(enable) & \"  d=\" & to_string(d) & \"  y=\" & to_string(y);\n    end procedure;\n  begin\n    for i in 0 to 3 loop\n      v := to_unsigned(i, 2);             -- the inputs are the bits of i\n      enable <= v(1);\n      d <= v(0);\n      wait for 10 ns;\n      show;\n    end loop;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "v-bug-list",
  "group": "VHDL: clocks, states and testbenches",
  "name": "Bug: the forgotten signal",
  "find": "1",
  "note": "y should always be a and b. Set a to 1 first, then b. Then set b to 0. What happens?",
  "try": "Fix it with process (all).",
  "viva": [
   "Does the real chip have this bug?",
   "No. Synthesis builds an AND gate anyway. So simulation and chip differ, and that is what makes it dangerous."
  ],
  "lang": "vhdl",
  "design": "library ieee;\nuse ieee.std_logic_1164.all;\nentity and2 is\n  port (\n    a, b : in  std_logic;\n    y    : out std_logic\n  );\nend entity and2;\n\narchitecture rtl of and2 is\nbegin\n  process (a)\n  begin\n    y <= a and b;\n  end process;\nend architecture rtl;\n",
  "testbench": "-- Made from the ports of and2. It tries all 4 input combinations.\n-- It shows what the design does. It can't know what is right, so check the answers yourself.\nlibrary ieee;\nuse ieee.std_logic_1164.all;\nuse ieee.numeric_std.all;\n\nentity tb is\nend entity tb;\n\narchitecture sim of tb is\n  signal a : std_logic := '0';\n  signal b : std_logic := '0';\n  signal y : std_logic;\nbegin\n\n  dut : entity work.and2\n    port map (a => a, b => b, y => y);\n\n  process\n    variable v : unsigned(1 downto 0);\n    procedure show is\n    begin\n      report \"a=\" & to_string(a) & \"  b=\" & to_string(b) & \"  y=\" & to_string(y);\n    end procedure;\n  begin\n    for i in 0 to 3 loop\n      v := to_unsigned(i, 2);             -- the inputs are the bits of i\n      a <= v(1);\n      b <= v(0);\n      wait for 10 ns;\n      show;\n    end loop;\n    wait;                                  -- stop here for ever\n  end process;\n\nend architecture sim;\n"
 },
 {
  "id": "s-hello",
  "group": "SystemVerilog",
  "name": "Hello, SystemVerilog",
  "note": "Text, a loop and a first check. Press \"Run testbench\".",
  "try": "Change the 10 in the assert to 11 and run it again.",
  "viva": [
   "Is SystemVerilog a different language from Verilog?",
   "No, it is Verilog with many additions. Every Verilog design is also SystemVerilog."
  ],
  "lang": "sv",
  "design": "// SystemVerilog is Verilog plus better types and checks.\nmodule hello;\n\n  int total;                                  // a plain integer, starts at 0\n\n  initial begin\n    $display(\"Hello, SystemVerilog!\");\n\n    for (int i = 1; i <= 4; i++)              // i++ works, and i lives in the loop\n      total += i;                             // short for total = total + i\n\n    $display(\"1 + 2 + 3 + 4 = %0d\", total);\n    assert (total == 10)                      // a check in one line\n      else $error(\"That is not right\");\n    $finish;\n  end\n\nendmodule\n",
  "testbench": ""
 },
 {
  "id": "s-logic",
  "group": "SystemVerilog",
  "name": "One type for everything: logic",
  "same": "three-styles",
  "note": "The three styles again. In SystemVerilog all three outputs are simply \"logic\".",
  "try": "Drive y_gate from two places and see what happens.",
  "viva": [
   "Do you still need wire?",
   "Only when several sources drive one line, as on a bus. \"logic\" allows one source."
  ],
  "lang": "sv",
  "design": "module three_styles (\n  input  logic a, b, c,\n  output logic y_gate,           // no \"wire\" or \"reg\" to choose\n  output logic y_flow,\n  output logic y_behave\n);\n\n  // 1. gates\n  logic ab;\n  and g1 (ab, a, b);\n  or  g2 (y_gate, ab, c);\n\n  // 2. a formula\n  assign y_flow = (a & b) | c;\n\n  // 3. a process\n  always_comb                    // no list to forget\n    if (c)\n      y_behave = 1;\n    else\n      y_behave = a & b;\n\nendmodule\n",
  "testbench": "// Made from the ports of three_styles. It tries all 8 input combinations.\n// It shows what the design does. It can't know what is right, so check the answers yourself.\nmodule tb;\n  reg  a;\n  reg  b;\n  reg  c;\n  wire y_gate;\n  wire y_flow;\n  wire y_behave;\n  integer i;\n\n  three_styles dut (\n    .a       (a),\n    .b       (b),\n    .c       (c),\n    .y_gate  (y_gate),\n    .y_flow  (y_flow),\n    .y_behave(y_behave)\n  );\n\n  initial begin\n    $dumpfile(\"wave.vcd\");\n    $dumpvars(0, tb);\n    $monitor(\"t=%0t  a=%b b=%b c=%b y_gate=%b y_flow=%b y_behave=%b\", $time, a, b, c, y_gate, y_flow, y_behave);\n    for (i = 0; i < 8; i = i + 1) begin\n      {a, b, c} = i;\n      #10;\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "s-mux4",
  "group": "SystemVerilog",
  "name": "Multiplexer with always_comb and unique case",
  "same": "mux4",
  "note": "always_comb finds its inputs by itself, and it warns when a latch would appear.",
  "try": "Remove one line of the case and read the check.",
  "viva": [
   "What does \"unique\" promise?",
   "That exactly one choice fits. Tools can then build a simpler circuit, and warn when the promise is broken."
  ],
  "lang": "sv",
  "design": "module mux4 (\n  input  logic [3:0] d,\n  input  logic [1:0] sel,\n  output logic       y\n);\n\n  always_comb\n    unique case (sel)            // exactly one of these is true\n      2'd0: y = d[0];\n      2'd1: y = d[1];\n      2'd2: y = d[2];\n      2'd3: y = d[3];\n    endcase\n\nendmodule\n",
  "testbench": "// Made from the ports of mux4. It tries all 64 input combinations.\n// It shows what the design does. It can't know what is right, so check the answers yourself.\nmodule tb;\n  reg  [3:0] d;\n  reg  [1:0] sel;\n  wire y;\n  integer i;\n\n  mux4 dut (\n    .d  (d),\n    .sel(sel),\n    .y  (y)\n  );\n\n  initial begin\n    $dumpfile(\"wave.vcd\");\n    $dumpvars(0, tb);\n    $monitor(\"t=%0t  d=%0d sel=%0d y=%b\", $time, d, sel, y);\n    for (i = 0; i < 64; i = i + 1) begin\n      {d, sel} = i;\n      #10;\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "s-priority-encoder",
  "group": "SystemVerilog",
  "name": "Priority encoder with inside",
  "same": "priority-encoder",
  "note": "\"inside\" asks if a value is in a list or a range.",
  "try": "Write it with a for loop that runs from 0 to 3.",
  "viva": [
   "What does x inside {[8:15]} mean?",
   "It is true when x is 8 to 15."
  ],
  "lang": "sv",
  "design": "module priority_encoder (\n  input  logic [3:0] request,\n  output logic [1:0] number,\n  output logic       valid\n);\n\n  always_comb begin\n    valid = (request != 0);\n\n    if      (request inside {[8:15]}) number = 3;     // bit 3 is set\n    else if (request inside {[4:7]})  number = 2;\n    else if (request inside {2, 3})   number = 1;\n    else                              number = 0;\n  end\n\nendmodule\n",
  "testbench": "// Made from the ports of priority_encoder. It tries all 16 input combinations.\n// It shows what the design does. It can't know what is right, so check the answers yourself.\nmodule tb;\n  reg  [3:0] request;\n  wire [1:0] number;\n  wire valid;\n  integer i;\n\n  priority_encoder dut (\n    .request(request),\n    .number (number),\n    .valid  (valid)\n  );\n\n  initial begin\n    $dumpfile(\"wave.vcd\");\n    $dumpvars(0, tb);\n    $monitor(\"t=%0t  request=%0d number=%0d valid=%b\", $time, request, number, valid);\n    for (i = 0; i < 16; i = i + 1) begin\n      {request} = i;\n      #10;\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "s-dff-enable",
  "group": "SystemVerilog",
  "name": "Flip-flop with always_ff",
  "same": "dff-enable",
  "note": "always_ff says: this must become flip-flops.",
  "try": "Use = instead of <= and read the check.",
  "viva": [
   "What is the use of always_ff if always works too?",
   "It tells the tool what you want. If the code can't be a flip-flop, you get a message and not a surprise."
  ],
  "lang": "sv",
  "design": "module dff_enable (\n  input  logic clk, rst,\n  input  logic en,\n  input  logic d,\n  output logic q\n);\n\n  always_ff @(posedge clk)\n    if (rst)\n      q <= '0;                   // '0 = all bits 0, whatever the size\n    else if (en)\n      q <= d;\n\nendmodule\n",
  "testbench": "// Made from the ports of dff_enable. It gives a clock, a reset if there is one, and random inputs.\n// It shows what the design does. It can't know what is right, so check the answers yourself.\nmodule tb;\n  reg  clk;\n  reg  rst;\n  reg  en;\n  reg  d;\n  wire q;\n  integer i;\n\n  dff_enable dut (\n    .clk(clk),\n    .rst(rst),\n    .en (en),\n    .d  (d),\n    .q  (q)\n  );\n\n  initial clk = 0;\n  always #5 clk = ~clk;          // one clock period is 10\n\n  initial begin\n    $dumpfile(\"wave.vcd\");\n    $dumpvars(0, tb);\n    $monitor(\"t=%0t  rst=%b en=%b d=%b q=%b\", $time, rst, en, d, q);\n    en = 0;\n    d = 0;\n    rst = 1;            // reset on\n    repeat (2) @(negedge clk);   // change inputs away from the rising edge\n    rst = 0;            // reset off\n    for (i = 0; i < 24; i = i + 1) begin\n      en = $random;\n      d = $random;\n      @(negedge clk);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "s-moore-101",
  "group": "SystemVerilog",
  "name": "State machine with enum",
  "same": "moore-101",
  "note": "The states are names, not numbers. The wave shows the names too. Open the States tab.",
  "try": "Print the state in the testbench with state.name().",
  "viva": [
   "What is better about enum than localparam?",
   "Only the listed names can be used, and tools show the names instead of numbers."
  ],
  "lang": "sv",
  "design": "module moore_101 (\n  input  logic clk, rst,\n  input  logic x,\n  output logic found\n);\n\n  typedef enum logic [1:0] {NONE, GOT_1, GOT_10, GOT_101} state_t;\n  state_t state, next;\n\n  always_ff @(posedge clk)\n    if (rst) state <= NONE;\n    else     state <= next;\n\n  always_comb\n    unique case (state)\n      NONE:    next = x ? GOT_1   : NONE;\n      GOT_1:   next = x ? GOT_1   : GOT_10;\n      GOT_10:  next = x ? GOT_101 : NONE;\n      GOT_101: next = x ? GOT_1   : GOT_10;\n    endcase\n\n  assign found = (state == GOT_101);\n\nendmodule\n",
  "testbench": "// Made from the ports of moore_101. It gives a clock, a reset if there is one, and random inputs.\n// It shows what the design does. It can't know what is right, so check the answers yourself.\nmodule tb;\n  reg  clk;\n  reg  rst;\n  reg  x;\n  wire found;\n  integer i;\n\n  moore_101 dut (\n    .clk  (clk),\n    .rst  (rst),\n    .x    (x),\n    .found(found)\n  );\n\n  initial clk = 0;\n  always #5 clk = ~clk;          // one clock period is 10\n\n  initial begin\n    $dumpfile(\"wave.vcd\");\n    $dumpvars(0, tb);\n    $monitor(\"t=%0t  rst=%b x=%b found=%b\", $time, rst, x, found);\n    x = 0;\n    rst = 1;            // reset on\n    repeat (2) @(negedge clk);   // change inputs away from the rising edge\n    rst = 0;            // reset off\n    for (i = 0; i < 24; i = i + 1) begin\n      x = $random;\n      @(negedge clk);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "s-traffic-light",
  "group": "SystemVerilog",
  "name": "Traffic light with enum",
  "same": "traffic-light",
  "note": "The time for each colour is given by a function, so it stands in one place.",
  "try": "Add a state for red and yellow together, as in many countries.",
  "viva": [
   "Why \"automatic\"?",
   "Each call gets its own variables, as in C. Without it they would be shared by all calls."
  ],
  "lang": "sv",
  "design": "module traffic_light (\n  input  logic clk, rst,\n  output logic red, yellow, green\n);\n\n  typedef enum logic [1:0] {RED, GREEN, YELLOW} colour_t;\n  colour_t    state;\n  logic [2:0] timer;\n\n  // how long a colour lasts, minus one clock\n  function automatic logic [2:0] stay (input colour_t c);\n    case (c)\n      GREEN:   return 4;\n      YELLOW:  return 1;\n      default: return 3;\n    endcase\n  endfunction\n\n  function automatic colour_t after (input colour_t c);\n    case (c)\n      RED:     return GREEN;\n      GREEN:   return YELLOW;\n      default: return RED;\n    endcase\n  endfunction\n\n  always_ff @(posedge clk)\n    if (rst) begin\n      state <= RED;\n      timer <= 0;\n    end else if (timer == 0) begin\n      state <= after(state);\n      timer <= stay(after(state));\n    end else\n      timer <= timer - 1;\n\n  assign red    = (state == RED);\n  assign yellow = (state == YELLOW);\n  assign green  = (state == GREEN);\n\nendmodule\n",
  "testbench": "// Made from the ports of traffic_light. It gives a clock, a reset if there is one, and random inputs.\n// It shows what the design does. It can't know what is right, so check the answers yourself.\nmodule tb;\n  reg  clk;\n  reg  rst;\n  wire red;\n  wire yellow;\n  wire green;\n\n  traffic_light dut (\n    .clk   (clk),\n    .rst   (rst),\n    .red   (red),\n    .yellow(yellow),\n    .green (green)\n  );\n\n  initial clk = 0;\n  always #5 clk = ~clk;          // one clock period is 10\n\n  initial begin\n    $dumpfile(\"wave.vcd\");\n    $dumpvars(0, tb);\n    $monitor(\"t=%0t  rst=%b red=%b yellow=%b green=%b\", $time, rst, red, yellow, green);\n    rst = 1;            // reset on\n    repeat (2) @(negedge clk);   // change inputs away from the rising edge\n    rst = 0;            // reset off\n    repeat (24) @(negedge clk);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "s-struct",
  "group": "SystemVerilog",
  "name": "Struct: signals that belong together",
  "note": "The packet is one signal with three named parts. Watch how all bits lie in one row.",
  "try": "Add a parity bit to the struct.",
  "viva": [
   "What does \"packed\" mean?",
   "The fields lie next to each other as one vector, so the struct can go through ports and be cut like bits."
  ],
  "lang": "sv",
  "design": "module unpacker (\n  input  logic [11:0] raw,           // 12 bits as they come in\n  output logic        valid,\n  output logic [2:0]  address,\n  output logic [7:0]  data,\n  output logic [11:0] answer\n);\n\n  typedef struct packed {\n    logic       valid;               // bit 11\n    logic [2:0] address;             // bits 10 to 8\n    logic [7:0] data;                // bits 7 to 0\n  } packet_t;\n\n  packet_t p, q;\n\n  assign p = raw;                    // the same bits, now with names\n  assign valid   = p.valid;\n  assign address = p.address;\n  assign data    = p.data;\n\n  always_comb begin\n    q      = p;                      // copy the whole packet\n    q.data = p.data + 1;             // and change one part\n  end\n  assign answer = q;\n\nendmodule\n",
  "testbench": "// Made from the ports of unpacker. It tries 40 random inputs.\n// It shows what the design does. It can't know what is right, so check the answers yourself.\nmodule tb;\n  reg  [11:0] raw;\n  wire valid;\n  wire [2:0] address;\n  wire [7:0] data;\n  wire [11:0] answer;\n  integer i;\n\n  unpacker dut (\n    .raw    (raw),\n    .valid  (valid),\n    .address(address),\n    .data   (data),\n    .answer (answer)\n  );\n\n  initial begin\n    $dumpfile(\"wave.vcd\");\n    $dumpvars(0, tb);\n    $monitor(\"t=%0t  raw=%0d valid=%b address=%0d data=%0d answer=%0d\", $time, raw, valid, address, data, answer);\n    raw = 0;\n    for (i = 0; i < 40; i = i + 1) begin\n      raw = $random;\n      #10;\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "s-package",
  "group": "SystemVerilog",
  "name": "Package: share types between modules",
  "note": "The names in the package are used by the design and by the testbench.",
  "try": "Add an operation MIN.",
  "viva": [
   "What does \"import alu_pkg::*;\" do?",
   "It makes all names of the package usable here. alu_pkg::ADD would use just one."
  ],
  "lang": "sv",
  "design": "package alu_pkg;\n  typedef enum logic [1:0] {ADD, SUB, MAX, XOR2} op_t;\n\n  function automatic logic [7:0] max (input logic [7:0] a, b);\n    return a > b ? a : b;\n  endfunction\nendpackage\n\nimport alu_pkg::*;\n\nmodule alu8 (\n  input  op_t        op,             // a port of an enum type\n  input  logic [7:0] a, b,\n  output logic [7:0] y\n);\n\n  always_comb\n    unique case (op)\n      ADD:  y = a + b;\n      SUB:  y = a - b;\n      MAX:  y = max(a, b);\n      XOR2: y = a ^ b;\n    endcase\n\nendmodule\n",
  "testbench": "module tb;\n  import alu_pkg::*;\n\n  op_t        op;\n  logic [7:0] a = 200, b = 60, y;\n\n  alu8 dut (.*);                     // connect all ports with the same names\n\n  initial begin\n    for (int i = 0; i < 4; i++) begin\n      op = op_t'(i);                 // turn a number into the enum\n      #10 $display(\"%s: %0d and %0d give %0d\", op.name(), a, b, y);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "s-interface",
  "group": "SystemVerilog",
  "name": "Interface: a bundle of wires",
  "note": "The bus is one connection between the two modules. The modports say who may drive what.",
  "try": "Let the receiver change data and read the message.",
  "viva": [
   "What problem does an interface solve?",
   "Without it, every wire of a bus must be written in every module it passes. With it, there is one name."
  ],
  "lang": "sv",
  "design": "interface stream_if (input logic clk);\n  logic [7:0] data;\n  logic       valid, ready;\n\n  modport source (input clk, ready, output data, valid);   // the sender's view\n  modport sink   (input clk, data, valid, output ready);   // the receiver's view\nendinterface\n\nmodule sender (stream_if.source s, input logic rst);\n  always_ff @(posedge s.clk)\n    if (rst) begin\n      s.data  <= 0;\n      s.valid <= 0;\n    end else begin\n      s.valid <= 1;\n      if (s.valid && s.ready)            // taken: send the next one\n        s.data <= s.data + 1;\n    end\nendmodule\n\nmodule receiver (stream_if.sink s, input logic rst, stall, output logic [7:0] sum);\n  assign s.ready = !stall;\n  always_ff @(posedge s.clk)\n    if (rst)                       sum <= 0;\n    else if (s.valid && s.ready)   sum <= sum + s.data;\nendmodule\n\nmodule link (input logic clk, rst, stall, output logic [7:0] sum);\n  stream_if bus (clk);                   // the bundle\n  sender   tx (.s(bus), .rst);\n  receiver rx (.s(bus), .rst, .stall, .sum);\nendmodule\n",
  "testbench": "// Made from the ports of link. It gives a clock, a reset if there is one, and random inputs.\n// It shows what the design does. It can't know what is right, so check the answers yourself.\nmodule tb;\n  reg  clk;\n  reg  rst;\n  reg  stall;\n  wire [7:0] sum;\n  integer i;\n\n  link dut (\n    .clk  (clk),\n    .rst  (rst),\n    .stall(stall),\n    .sum  (sum)\n  );\n\n  initial clk = 0;\n  always #5 clk = ~clk;          // one clock period is 10\n\n  initial begin\n    $dumpfile(\"wave.vcd\");\n    $dumpvars(0, tb);\n    $monitor(\"t=%0t  rst=%b stall=%b sum=%0d\", $time, rst, stall, sum);\n    stall = 0;\n    rst = 1;            // reset on\n    repeat (2) @(negedge clk);   // change inputs away from the rising edge\n    rst = 0;            // reset off\n    for (i = 0; i < 24; i = i + 1) begin\n      stall = $random;\n      @(negedge clk);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "s-ram",
  "group": "SystemVerilog",
  "name": "RAM with a parameter and $clog2",
  "note": "The address gets as wide as the depth needs.",
  "try": "Set DEPTH to 6 and look at the size of addr.",
  "viva": [
   "What does $clog2(DEPTH) give?",
   "How many bits are needed to count DEPTH places. For 8 it is 3."
  ],
  "lang": "sv",
  "design": "module ram #(\n  parameter int DEPTH = 8,\n  parameter int WIDTH = 8,\n  localparam int AW = $clog2(DEPTH)\n)(\n  input  logic             clk, we,\n  input  logic [AW-1:0]    addr,\n  input  logic [WIDTH-1:0] din,\n  output logic [WIDTH-1:0] dout\n);\n\n  logic [WIDTH-1:0] mem [DEPTH];         // the same as [0:DEPTH-1]\n\n  initial foreach (mem[i]) mem[i] = i * 3;   // starting values\n\n  always_ff @(posedge clk) begin\n    if (we)\n      mem[addr] <= din;\n    dout <= mem[addr];\n  end\n\nendmodule\n",
  "testbench": "// Made from the ports of ram. It gives a clock, a reset if there is one, and random inputs.\n// It shows what the design does. It can't know what is right, so check the answers yourself.\nmodule tb;\n  reg  clk;\n  reg  we;\n  reg  [2:0] addr;\n  reg  [7:0] din;\n  wire [7:0] dout;\n  integer i;\n\n  ram dut (\n    .clk (clk),\n    .we  (we),\n    .addr(addr),\n    .din (din),\n    .dout(dout)\n  );\n\n  initial clk = 0;\n  always #5 clk = ~clk;          // one clock period is 10\n\n  initial begin\n    $dumpfile(\"wave.vcd\");\n    $dumpvars(0, tb);\n    $monitor(\"t=%0t  we=%b addr=%0d din=%0d dout=%0d\", $time, we, addr, din, dout);\n    we = 0;\n    addr = 0;\n    din = 0;\n    repeat (2) @(negedge clk);   // change inputs away from the rising edge\n    for (i = 0; i < 24; i = i + 1) begin\n      we = $random;\n      addr = $random;\n      din = $random;\n      @(negedge clk);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "s-arrays",
  "group": "SystemVerilog",
  "name": "Packed and unpacked arrays",
  "note": "Press \"Run testbench\" and compare the printout with the code.",
  "try": "Print the array backwards.",
  "viva": [
   "What is the difference between logic [3:0][7:0] a and logic [7:0] b [4]?",
   "a is one 32-bit row that can be cut into bytes. b is four separate bytes, like a memory."
  ],
  "lang": "sv",
  "design": "module arrays;\n\n  logic [3:0][7:0] word;                       // packed: 4 bytes in one row\n  logic [7:0]      list [4];                   // unpacked: 4 bytes\n  int              grid [2][3];                // two rows, three columns\n  int              sum;\n\n  initial begin\n    word    = 32'h11_22_33_44;\n    word[1] = 8'hFF;                           // change one byte\n    $display(\"word = %h, top byte = %h\", word, word[3]);\n\n    list = '{10, 20, 30, 40};                  // fill all places at once\n    foreach (list[i]) sum += list[i];\n    $display(\"sum of list = %0d\", sum);\n\n    list = '{default: 7};                      // the same value everywhere\n    $display(\"list[2] = %0d\", list[2]);\n\n    foreach (grid[r, c]) grid[r][c] = 10 * r + c;\n    $display(\"grid[1][2] = %0d\", grid[1][2]);\n    $finish;\n  end\n\nendmodule\n",
  "testbench": ""
 },
 {
  "id": "s-fifo",
  "group": "SystemVerilog",
  "name": "FIFO with assertions",
  "same": "fifo",
  "note": "Three rules are watched all the time. Run the testbench: no rule is broken.",
  "try": "Remove \"&& !full\" from the first if. Then run it and see which rule complains.",
  "viva": [
   "What is the difference between an assert in a block and assert property?",
   "The first checks once, when the line runs. The second watches a rule at every clock, also over several clocks."
  ],
  "lang": "sv",
  "design": "module fifo (\n  input  logic       clk, rst,\n  input  logic       push, pop,\n  input  logic [7:0] din,\n  output logic [7:0] dout,\n  output logic       empty, full\n);\n\n  logic [7:0] mem [4];\n  logic [2:0] wr, rd;                    // one bit more than the address\n\n  assign empty = (wr == rd);\n  assign full  = (wr[1:0] == rd[1:0]) && (wr[2] != rd[2]);\n  assign dout  = mem[rd[1:0]];\n\n  always_ff @(posedge clk)\n    if (rst) begin\n      wr <= '0;\n      rd <= '0;\n    end else begin\n      if (push && !full) begin\n        mem[wr[1:0]] <= din;\n        wr <= wr + 1;\n      end\n      if (pop && !empty)\n        rd <= rd + 1;\n    end\n\n  // Rules. a |=> b means: if a is true now, b must be true at the next clock.\n  never_both: assert property (@(posedge clk) disable iff (rst) !(empty && full));\n  push_full:  assert property (@(posedge clk) disable iff (rst) full && push |=> $stable(wr));\n  pop_empty:  assert property (@(posedge clk) disable iff (rst) empty && pop |=> $stable(rd));\n\nendmodule\n",
  "testbench": "module tb;\n  logic clk = 0, rst = 1, push = 0, pop = 0, empty, full;\n  logic [7:0] din = 0, dout;\n\n  fifo dut (.*);\n  always #5 clk = ~clk;\n\n  task automatic step (input logic p, q, input logic [7:0] v);\n    push = p; pop = q; din = v;\n    @(negedge clk);\n    $display(\"push=%b pop=%b din=%0d  empty=%b full=%b\", p, q, v, empty, full);\n  endtask\n\n  initial begin\n    @(negedge clk) rst = 0;\n    for (int i = 1; i <= 5; i++) step(1, 0, i * 10);    // one more than fits\n    repeat (5) step(0, 1, 0);                           // one more than is there\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "s-handshake",
  "group": "SystemVerilog",
  "name": "Assertions over time",
  "note": "The rule: after req, ack must come within 1 to 3 clocks. Run it: the second request breaks the rule.",
  "try": "Change ##[1:3] to ##[1:5]. Now the rule holds.",
  "viva": [
   "How do you read req |-> ##[1:3] ack?",
   "If req is true now, then ack must be true one, two or three clocks later."
  ],
  "lang": "sv",
  "design": "module handshake (\n  input  logic       clk, rst,\n  input  logic       req,\n  input  logic [2:0] delay,              // how long the answer takes\n  output logic       ack\n);\n\n  logic [2:0] left;\n\n  always_ff @(posedge clk)\n    if (rst) begin\n      left <= 0;\n      ack  <= 0;\n    end else begin\n      ack <= (left == 1);\n      if (req && left == 0) left <= delay;\n      else if (left != 0)   left <= left - 1;\n    end\n\n  in_time: assert property (\n    @(posedge clk) disable iff (rst) $rose(req) |-> ##[1:3] ack\n  );\n\n  short_ack: assert property (@(posedge clk) disable iff (rst) ack |=> !ack);\n\nendmodule\n",
  "testbench": "module tb;\n  logic clk = 0, rst = 1, req = 0, ack;\n  logic [2:0] delay = 2;\n\n  handshake dut (.*);\n  always #5 clk = ~clk;\n\n  task automatic ask (input logic [2:0] d);\n    delay = d; req = 1;\n    @(negedge clk) req = 0;\n    repeat (6) @(negedge clk);\n    $display(\"asked with delay %0d\", d);\n  endtask\n\n  initial begin\n    @(negedge clk) rst = 0;\n    ask(2);                              // answers in time\n    ask(4);                              // too late\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "s-random-test",
  "group": "SystemVerilog",
  "name": "Random test with a reference model",
  "note": "200 random additions are compared with the + of the language.",
  "try": "Put a mistake into the adder and see how soon it is found.",
  "viva": [
   "Why use random values?",
   "A person tests what comes to mind. Random values also find the cases nobody thought of."
  ],
  "lang": "sv",
  "design": "module adder8 (\n  input  logic [7:0] a, b,\n  output logic [8:0] sum\n);\n\n  logic [8:0] c;                         // the carries\n\n  assign c[0] = 1'b0;\n  for (genvar i = 0; i < 8; i++) begin : bits\n    assign sum[i] = a[i] ^ b[i] ^ c[i];\n    assign c[i+1] = (a[i] & b[i]) | (c[i] & (a[i] ^ b[i]));\n  end\n  assign sum[8] = c[8];\n\nendmodule\n",
  "testbench": "module tb;\n  logic [7:0] a, b;\n  logic [8:0] sum;\n  int         good, bad;\n\n  adder8 dut (.*);\n\n  initial begin\n    repeat (200) begin\n      a = $urandom_range(255);\n      b = $urandom_range(255);\n      #10;\n      assert (sum == a + b) good++;\n      else begin\n        bad++;\n        $display(\"%0d + %0d gave %0d\", a, b, sum);\n      end\n    end\n  end\n\n  final                                  // runs once, at the very end\n    $display(\"%0d right, %0d wrong\", good, bad);\nendmodule\n"
 },
 {
  "id": "s-bug-latch",
  "group": "SystemVerilog",
  "name": "Bug: always_comb with a hole",
  "find": "1",
  "note": "The check knows what is wrong, because always_comb must not remember. Find the missing case.",
  "try": "Fix it in two ways: with a default, or with a value at the top.",
  "viva": [
   "Why does always_comb help here?",
   "It promises that there is no memory. A tool can then report the latch instead of building it."
  ],
  "lang": "sv",
  "design": "module pick (\n  input  logic [1:0] sel,\n  input  logic       a, b, c,\n  output logic       y\n);\n\n  always_comb\n    case (sel)\n      2'd0: y = a;\n      2'd1: y = b;\n      2'd2: y = c;\n    endcase\n\nendmodule\n",
  "testbench": "// Made from the ports of pick. It tries all 32 input combinations.\n// It shows what the design does. It can't know what is right, so check the answers yourself.\nmodule tb;\n  reg  [1:0] sel;\n  reg  a;\n  reg  b;\n  reg  c;\n  wire y;\n  integer i;\n\n  pick dut (\n    .sel(sel),\n    .a  (a),\n    .b  (b),\n    .c  (c),\n    .y  (y)\n  );\n\n  initial begin\n    $dumpfile(\"wave.vcd\");\n    $dumpvars(0, tb);\n    $monitor(\"t=%0t  sel=%0d a=%b b=%b c=%b y=%b\", $time, sel, a, b, c, y);\n    for (i = 0; i < 32; i = i + 1) begin\n      {sel, a, b, c} = i;\n      #10;\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-switches",
  "group": "Transistors (CMOS)",
  "name": "NMOS and PMOS as switches",
  "note": "Set in to 1 and move the switch g. The NMOS connects at 1, the PMOS at 0. An open switch gives Z, not 0.",
  "try": "Write rnmos instead of nmos. The value stays, but %v in the testbench shows a weaker strength.",
  "viva": [
   "Why are there two kinds of transistors?",
   "An NMOS closes when its gate is 1, a PMOS when it is 0. Used together, one of them is always open, so no current flows from the supply to ground."
  ],
  "design": "// A transistor in Verilog: type name (output, input, gate);\nmodule switches (\n  input  g,        // the gate opens and closes both\n  input  in,\n  output n, p\n);\n\n  nmos t1 (n, in, g);   // closed when g is 1\n  pmos t2 (p, in, g);   // closed when g is 0\n\nendmodule\n",
  "testbench": "module tb;\n  reg g, in;\n  wire n, p;\n  integer i;\n\n  switches dut (.g(g), .in(in), .n(n), .p(p));\n\n  initial begin\n    $display(\"g in | nmos pmos   strengths\");\n    for (i = 0; i < 4; i = i + 1) begin\n      {g, in} = i; #5;\n      $display(\"%b  %b |  %b    %b     %v %v\", g, in, n, p, n, p);   // %v shows strength and value\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-inverter",
  "group": "Transistors (CMOS)",
  "name": "CMOS inverter",
  "note": "Two transistors and nothing else. Switch a and see which one connects y to its rail. In the Circuit tab both are drawn.",
  "try": "Swap vdd and gnd. The circuit no longer inverts. What does it do in a real chip? Its output only reaches VDD minus a threshold.",
  "viva": [
   "Why does a CMOS inverter need almost no power at rest?",
   "One of the two transistors is always open, so there is no path from VDD to ground."
  ],
  "design": "module inverter (\n  input  a,\n  output y\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n\n  pmos p1 (y, vdd, a);   // a = 0: y is joined to vdd\n  nmos n1 (y, gnd, a);   // a = 1: y is joined to ground\n\nendmodule\n",
  "testbench": "module tb;\n  reg a;\n  wire y;\n  integer i, wrong;\n\n  inverter dut (.a(a), .y(y));\n\n  initial begin\n    wrong = 0;\n    $display(\"a | y\");\n    for (i = 0; i < 2; i = i + 1) begin\n      a = i; #5;\n      $display(\"%b | %b\", a, y);\n      if (y !== ~a) wrong = wrong + 1;\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-inverter-loads",
  "group": "Transistors (CMOS)",
  "name": "Inverter with three kinds of load",
  "note": "All three invert. But set a to 1: in the first two the load still pulls up while the transistor pulls down, so current flows all the time. The transistor wins because it is stronger.",
  "try": "Write nmos instead of rnmos for the load. Both are now equally strong, and y_nmos becomes X at a = 1.",
  "viva": [
   "What is a ratioed circuit?",
   "One whose output depends on which side is stronger, as in the NMOS inverter. CMOS is ratioless, because only one side pulls."
  ],
  "design": "module inverter_loads (\n  input  a,\n  output y_res,    // load: a resistor\n  output y_nmos,   // load: a weak NMOS that is always on\n  output y_cmos    // load: a PMOS that is switched off when it isn't needed\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n\n  pullup      (y_res);               // a resistor to vdd, strength \"pull\"\n  nmos  n1    (y_res, gnd, a);\n\n  rnmos load  (y_nmos, vdd, vdd);    // r stands for resistive, so it is weaker\n  nmos  n2    (y_nmos, gnd, a);\n\n  pmos  p3    (y_cmos, vdd, a);\n  nmos  n3    (y_cmos, gnd, a);\n\nendmodule\n",
  "testbench": "module tb;\n  reg a;\n  wire y_res, y_nmos, y_cmos;\n\n  inverter_loads dut (.a(a), .y_res(y_res), .y_nmos(y_nmos), .y_cmos(y_cmos));\n\n  initial begin\n    $display(\"a | resistor nmos cmos\");\n    a = 0; #5 $display(\"%b |   %v    %v  %v\", a, dut.y_res, dut.y_nmos, dut.y_cmos);\n    a = 1; #5 $display(\"%b |   %v    %v  %v\", a, dut.y_res, dut.y_nmos, dut.y_cmos);\n    $display(\"Pu: pull, St: strong. Only CMOS is strong on both sides.\");\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-nand2",
  "group": "Transistors (CMOS)",
  "name": "NAND gate with 4 transistors",
  "note": "Two PMOS side by side, two NMOS in a row. y reaches ground only when both a and b are 1.",
  "try": "Take p2 away. For which inputs is y now Z?",
  "viva": [
   "Why are the PMOS in parallel and the NMOS in series?",
   "The output must go low only when all inputs are 1, so the NMOS stand in a row. The PMOS network is always the opposite, so that exactly one side conducts."
  ],
  "design": "module nand2 (\n  input  a, b,\n  output y\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire m;        // the point between the two NMOS\n\n  // pull-up: joins y to vdd\n  pmos p1 (y, vdd, a);\n  pmos p2 (y, vdd, b);\n\n  // pull-down: joins y to ground\n  nmos n1 (y, m, a);\n  nmos n2 (m, gnd, b);\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b;\n  wire y;\n  integer i, wrong;\n\n  nand2 dut (.a(a), .b(b), .y(y));\n\n  initial begin\n    wrong = 0;\n    $display(\"a b | y\");\n    for (i = 0; i < 4; i = i + 1) begin\n      {a, b} = i; #5;\n      $display(\"%b %b | %b\", a, b, y);\n      if (y !== ~(a & b)) wrong = wrong + 1;\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-nand3",
  "group": "Transistors (CMOS)",
  "name": "NAND gate with 3 inputs",
  "note": "Every extra input costs one PMOS in parallel and one NMOS in series.",
  "try": "Make it a NAND with 4 inputs. In a real chip long rows of NMOS are slow, so more than 4 are rare.",
  "viva": [
   "Why are the NMOS of a 3-input NAND made three times as wide?",
   "Three in a row have three times the resistance. Making them wider brings it back to that of an inverter."
  ],
  "design": "module nand3 (\n  input  a, b, c,\n  output y\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire m1, m2;\n\n  // pull-up: joins y to vdd\n  pmos p1 (y, vdd, a);\n  pmos p2 (y, vdd, b);\n  pmos p3 (y, vdd, c);\n\n  // pull-down: joins y to ground\n  nmos n1 (y,  m1,  a);\n  nmos n2 (m1, m2,  b);\n  nmos n3 (m2, gnd, c);\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b, c;\n  wire y;\n  integer i, wrong;\n\n  nand3 dut (.a(a), .b(b), .c(c), .y(y));\n\n  initial begin\n    wrong = 0;\n    $display(\"a b c | y\");\n    for (i = 0; i < 8; i = i + 1) begin\n      {a, b, c} = i; #5;\n      $display(\"%b %b %b | %b\", a, b, c, y);\n      if (y !== ~(a & b & c)) wrong = wrong + 1;\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-nor2",
  "group": "Transistors (CMOS)",
  "name": "NOR gate with 4 transistors",
  "note": "The NAND turned upside down: the PMOS stand in a row, the NMOS side by side.",
  "try": "Compare it with the NAND in the Circuit tab. Which transistors changed their places?",
  "viva": [
   "Why do chip designers prefer NAND to NOR?",
   "In a NOR the PMOS are in series, and PMOS conduct worse than NMOS. So a NOR of the same speed needs more area."
  ],
  "design": "module nor2 (\n  input  a, b,\n  output y\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire m;\n\n  // pull-up: joins y to vdd\n  pmos p1 (m, vdd, a);\n  pmos p2 (y, m,   b);\n\n  // pull-down: joins y to ground\n  nmos n1 (y, gnd, a);\n  nmos n2 (y, gnd, b);\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b;\n  wire y;\n  integer i, wrong;\n\n  nor2 dut (.a(a), .b(b), .y(y));\n\n  initial begin\n    wrong = 0;\n    $display(\"a b | y\");\n    for (i = 0; i < 4; i = i + 1) begin\n      {a, b} = i; #5;\n      $display(\"%b %b | %b\", a, b, y);\n      if (y !== ~(a | b)) wrong = wrong + 1;\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-nor3",
  "group": "Transistors (CMOS)",
  "name": "NOR gate with 3 inputs",
  "note": "Three PMOS in a row and three NMOS side by side. A single 1 at any input pulls y low.",
  "try": "Give c the value X on the board and set a to 1. Why is y still known?",
  "viva": [
   "How many transistors does a CMOS gate with n inputs have?",
   "2n: one PMOS and one NMOS for each input."
  ],
  "design": "module nor3 (\n  input  a, b, c,\n  output y\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire m1, m2;\n\n  // pull-up: joins y to vdd\n  pmos p1 (m1, vdd, a);\n  pmos p2 (m2, m1,  b);\n  pmos p3 (y,  m2,  c);\n\n  // pull-down: joins y to ground\n  nmos n1 (y, gnd, a);\n  nmos n2 (y, gnd, b);\n  nmos n3 (y, gnd, c);\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b, c;\n  wire y;\n  integer i, wrong;\n\n  nor3 dut (.a(a), .b(b), .c(c), .y(y));\n\n  initial begin\n    wrong = 0;\n    $display(\"a b c | y\");\n    for (i = 0; i < 8; i = i + 1) begin\n      {a, b, c} = i; #5;\n      $display(\"%b %b %b | %b\", a, b, c, y);\n      if (y !== ~(a | b | c)) wrong = wrong + 1;\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-and-or",
  "group": "Transistors (CMOS)",
  "name": "AND and OR need an inverter",
  "note": "A single CMOS stage always inverts. So AND is a NAND with an inverter behind it, and OR is a NOR with an inverter: 6 transistors each.",
  "try": "Look at n_and and n_or in the waveform. The gate is finished there. The inverter only turns it round.",
  "viva": [
   "Why can't one CMOS stage make an AND?",
   "A 1 at an input switches an NMOS on, and that pulls the output down. So one stage can only go from 1 at the input to 0 at the output."
  ],
  "design": "module inv (input a, output y);\n  supply1 vdd; supply0 gnd;\n  pmos (y, vdd, a);\n  nmos (y, gnd, a);\nendmodule\n\nmodule and_or (\n  input  a, b,\n  output y_and, y_or\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire n_and, n_or, m1, m2;\n\n  // NAND\n  pmos (n_and, vdd, a);\n  pmos (n_and, vdd, b);\n  nmos (n_and, m1,  a);\n  nmos (m1,    gnd, b);\n\n  // NOR\n  pmos (m2,   vdd, a);\n  pmos (n_or, m2,  b);\n  nmos (n_or, gnd, a);\n  nmos (n_or, gnd, b);\n\n  inv i1 (.a(n_and), .y(y_and));\n  inv i2 (.a(n_or),  .y(y_or));\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b;\n  wire y_and, y_or;\n  integer i, wrong;\n\n  and_or dut (.a(a), .b(b), .y_and(y_and), .y_or(y_or));\n\n  initial begin\n    wrong = 0;\n    $display(\"a b | y_and y_or\");\n    for (i = 0; i < 4; i = i + 1) begin\n      {a, b} = i; #5;\n      $display(\"%b %b | %b %b\", a, b, y_and, y_or);\n      if ({y_and, y_or} !== {a & b, a | b}) wrong = wrong + 1;\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-xor",
  "group": "Transistors (CMOS)",
  "name": "XOR gate with 12 transistors",
  "note": "The gate needs each input and its opposite. Two rows of NMOS pull down when a and b are equal, two rows of PMOS pull up when they differ.",
  "try": "Set a and b to 1 and follow the way from y to ground.",
  "viva": [
   "Why is XOR larger than NAND?",
   "Its result can't be found with one row of transistors. It needs both inputs also inverted: 8 transistors and 2 inverters, 12 in all."
  ],
  "design": "module xor_cmos (\n  input  a, b,\n  output y\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire na, nb, m1, m2, m3, m4;\n\n  pmos (na, vdd, a);   nmos (na, gnd, a);    // na = not a\n  pmos (nb, vdd, b);   nmos (nb, gnd, b);    // nb = not b\n\n  // y = 1 when the inputs differ\n  pmos (m1, vdd, a);   pmos (y, m1, nb);     // a = 0 and b = 1\n  pmos (m2, vdd, na);  pmos (y, m2, b);      // a = 1 and b = 0\n\n  // y = 0 when they are equal\n  nmos (y, m3, a);     nmos (m3, gnd, b);    // both 1\n  nmos (y, m4, na);    nmos (m4, gnd, nb);   // both 0\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b;\n  wire y;\n  integer i, wrong;\n\n  xor_cmos dut (.a(a), .b(b), .y(y));\n\n  initial begin\n    wrong = 0;\n    $display(\"a b | y\");\n    for (i = 0; i < 4; i = i + 1) begin\n      {a, b} = i; #5;\n      $display(\"%b %b | %b\", a, b, y);\n      if (y !== (a ^ b)) wrong = wrong + 1;\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-xnor",
  "group": "Transistors (CMOS)",
  "name": "XNOR gate with 12 transistors",
  "note": "The same 12 transistors as the XOR. Only b and nb have changed their places.",
  "try": "Swap b and nb everywhere. You get the XOR back.",
  "viva": [
   "What is an XNOR used for?",
   "It is 1 when two bits are equal. A row of them with an AND behind it compares two numbers."
  ],
  "design": "module xnor_cmos (\n  input  a, b,\n  output y\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire na, nb, m1, m2, m3, m4;\n\n  pmos (na, vdd, a);   nmos (na, gnd, a);    // na = not a\n  pmos (nb, vdd, b);   nmos (nb, gnd, b);    // nb = not b\n\n  // y = 1 when the inputs are equal\n  pmos (m1, vdd, a);   pmos (y, m1, b);      // both 0\n  pmos (m2, vdd, na);  pmos (y, m2, nb);     // both 1\n\n  // y = 0 when they differ\n  nmos (y, m3, a);     nmos (m3, gnd, nb);   // a = 1 and b = 0\n  nmos (y, m4, na);    nmos (m4, gnd, b);    // a = 0 and b = 1\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b;\n  wire y;\n  integer i, wrong;\n\n  xnor_cmos dut (.a(a), .b(b), .y(y));\n\n  initial begin\n    wrong = 0;\n    $display(\"a b | y\");\n    for (i = 0; i < 4; i = i + 1) begin\n      {a, b} = i; #5;\n      $display(\"%b %b | %b\", a, b, y);\n      if (y !== ~(a ^ b)) wrong = wrong + 1;\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-aoi21",
  "group": "Transistors (CMOS)",
  "name": "AOI21: AND, OR and NOT in one stage",
  "note": "y = ~((a & b) | c) with only 6 transistors. Made from separate gates it would need 10.",
  "try": "Draw the pull-up from the pull-down: each row becomes a pair side by side, and the other way round.",
  "viva": [
   "What does AOI21 mean?",
   "AND-OR-INVERT. The digits say: one AND with 2 inputs, and one single input that goes straight to the OR."
  ],
  "design": "module aoi21 (\n  input  a, b, c,\n  output y\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire m1, m2;\n\n  // pull-up: joins y to vdd\n  pmos p1 (m1, vdd, a);\n  pmos p2 (m1, vdd, b);     // a and b side by side\n  pmos p3 (y,  m1,  c);     // in a row with c\n\n  // pull-down: joins y to ground\n  nmos n1 (y,  m2,  a);\n  nmos n2 (m2, gnd, b);     // a and b in a row\n  nmos n3 (y,  gnd, c);     // beside them c\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b, c;\n  wire y;\n  integer i, wrong;\n\n  aoi21 dut (.a(a), .b(b), .c(c), .y(y));\n\n  initial begin\n    wrong = 0;\n    $display(\"a b c | y\");\n    for (i = 0; i < 8; i = i + 1) begin\n      {a, b, c} = i; #5;\n      $display(\"%b %b %b | %b\", a, b, c, y);\n      if (y !== ~((a & b) | c)) wrong = wrong + 1;\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-oai21",
  "group": "Transistors (CMOS)",
  "name": "OAI21: OR, AND and NOT in one stage",
  "note": "y = ~((a | b) & c). It is the AOI21 with series and parallel exchanged.",
  "try": "Which input should be next to the output if c arrives last? In a real chip the late signal is placed there.",
  "viva": [
   "What is the rule for the pull-up network?",
   "It is the dual of the pull-down network: series becomes parallel and parallel becomes series."
  ],
  "design": "module oai21 (\n  input  a, b, c,\n  output y\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire m1, m2;\n\n  // pull-up: joins y to vdd\n  pmos p1 (m1, vdd, a);\n  pmos p2 (y,  m1,  b);     // a and b in a row\n  pmos p3 (y,  vdd, c);     // beside them c\n\n  // pull-down: joins y to ground\n  nmos n1 (m2, gnd, a);\n  nmos n2 (m2, gnd, b);     // a and b side by side\n  nmos n3 (y,  m2,  c);     // in a row with c\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b, c;\n  wire y;\n  integer i, wrong;\n\n  oai21 dut (.a(a), .b(b), .c(c), .y(y));\n\n  initial begin\n    wrong = 0;\n    $display(\"a b c | y\");\n    for (i = 0; i < 8; i = i + 1) begin\n      {a, b, c} = i; #5;\n      $display(\"%b %b %b | %b\", a, b, c, y);\n      if (y !== ~((a | b) & c)) wrong = wrong + 1;\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-pass",
  "group": "Transistors (CMOS)",
  "name": "Pass transistor and transmission gate",
  "note": "Close the switch with en and send in through both. In Verilog they look the same. In silicon a single NMOS passes only a weak 1. ProbeTip shows this loss in volts.",
  "try": "Set en to 0. Both outputs are Z: the wire is cut, and nobody drives it.",
  "viva": [
   "Why does a single NMOS pass a poor 1?",
   "It turns itself off when its output comes within one threshold voltage of the gate. So the output stops at VDD minus VT. The PMOS beside it carries the last part."
  ],
  "design": "module pass_gates (\n  input  in, en,\n  output y_nmos,    // one transistor\n  output y_tg       // transmission gate: NMOS and PMOS side by side\n);\n\n  wire en_n;\n  not (en_n, en);\n\n  nmos t1 (y_nmos, in, en);\n  cmos t2 (y_tg, in, en, en_n);   // output, input, gate of the NMOS, gate of the PMOS\n\nendmodule\n",
  "testbench": "module tb;\n  reg in, en;\n  wire y_nmos, y_tg;\n  integer i, wrong;\n\n  pass_gates dut (.in(in), .en(en), .y_nmos(y_nmos), .y_tg(y_tg));\n\n  initial begin\n    wrong = 0;\n    $display(\"in en | y_nmos y_tg\");\n    for (i = 0; i < 4; i = i + 1) begin\n      {in, en} = i; #5;\n      $display(\"%b %b | %b %b\", in, en, y_nmos, y_tg);\n      if ({y_nmos, y_tg} !== (en ? {in, in} : 2'bzz)) wrong = wrong + 1;\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-mux2",
  "group": "Transistors (CMOS)",
  "name": "2-to-1 multiplexer from transmission gates",
  "note": "Two transmission gates share one output. The select signal closes one and opens the other. That takes 6 transistors, with the inverter.",
  "try": "Connect sel to both gates in the same way. With a and b different, y becomes X: two sources fight.",
  "viva": [
   "What is the advantage over a multiplexer from NAND gates?",
   "It needs 6 transistors instead of 14 and is fast. But it doesn't amplify, so a long chain of them gets slow."
  ],
  "design": "module mux2_tg (\n  input  a, b, sel,\n  output y\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire sel_n;\n\n  pmos (sel_n, vdd, sel);\n  nmos (sel_n, gnd, sel);\n\n  cmos t0 (y, a, sel_n, sel);   // closed when sel is 0\n  cmos t1 (y, b, sel, sel_n);   // closed when sel is 1\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b, sel;\n  wire y;\n  integer i, wrong;\n\n  mux2_tg dut (.a(a), .b(b), .sel(sel), .y(y));\n\n  initial begin\n    wrong = 0;\n    $display(\"a b sel | y\");\n    for (i = 0; i < 8; i = i + 1) begin\n      {a, b, sel} = i; #5;\n      $display(\"%b %b %b | %b\", a, b, sel, y);\n      if (y !== (sel ? b : a)) wrong = wrong + 1;\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-mux4",
  "group": "Transistors (CMOS)",
  "name": "4-to-1 multiplexer from transmission gates",
  "note": "A tree: s[0] chooses inside each pair, s[1] chooses the pair. Each signal passes through two gates.",
  "try": "Count the transistors: 6 gates with 2 each and 2 inverters give 16.",
  "viva": [
   "Why is an inverter or buffer often placed behind such a tree?",
   "Every transmission gate adds resistance. A buffer makes the edges steep again."
  ],
  "design": "module mux4_tg (\n  input  [3:0] d,\n  input  [1:0] s,\n  output       y\n);\n\n  wire [1:0] sn;      // the opposite of s\n  wire low, high;\n\n  not (sn[0], s[0]);\n  not (sn[1], s[1]);\n\n  cmos (low,  d[0], sn[0], s[0]);\n  cmos (low,  d[1], s[0],  sn[0]);\n  cmos (high, d[2], sn[0], s[0]);\n  cmos (high, d[3], s[0],  sn[0]);\n\n  cmos (y, low,  sn[1], s[1]);\n  cmos (y, high, s[1],  sn[1]);\n\nendmodule\n",
  "testbench": "module tb;\n  reg  [3:0] d;\n  reg  [1:0] s;\n  wire       y;\n  integer i, wrong;\n\n  mux4_tg dut (.d(d), .s(s), .y(y));\n\n  initial begin\n    wrong = 0;\n    for (i = 0; i < 64; i = i + 1) begin\n      {d, s} = i; #5;\n      if (y !== d[s]) wrong = wrong + 1;\n      if (i % 9 == 0) $display(\"d=%b s=%d y=%b\", d, s, y);\n    end\n    $display(\"64 cases, %0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-tristate",
  "group": "Transistors (CMOS)",
  "name": "Tri-state inverter and a shared bus",
  "note": "Two tri-state inverters share the wire bus. Each has two transistors for the data and two that cut it off. Turn on only one at a time.",
  "try": "Turn on both with different inputs. The bus becomes X. Press it and ask why.",
  "viva": [
   "What is the high-impedance state?",
   "Both ways, to VDD and to ground, are open. The output is not connected, so another circuit may use the wire."
  ],
  "design": "module tri_inv (\n  input  a, en,\n  output y\n);\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire en_n, m1, m2;\n\n  pmos (en_n, vdd, en);\n  nmos (en_n, gnd, en);\n\n  pmos (m1, vdd, a);\n  pmos (y,  m1,  en_n);    // cuts the way to vdd when en is 0\n  nmos (y,  m2,  en);      // cuts the way to ground when en is 0\n  nmos (m2, gnd, a);\nendmodule\n\nmodule shared_bus (\n  input  a, en_a, b, en_b,\n  output bus\n);\n\n  tri_inv t1 (.a(a), .en(en_a), .y(bus));\n  tri_inv t2 (.a(b), .en(en_b), .y(bus));\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, en_a, b, en_b;\n  wire bus;\n\n  shared_bus dut (.a(a), .en_a(en_a), .b(b), .en_b(en_b), .bus(bus));\n\n  initial begin\n    $monitor(\"%2d  a=%b en_a=%b  b=%b en_b=%b  bus=%b\", $time, a, en_a, b, en_b, bus);\n    a = 0; b = 1; en_a = 0; en_b = 0;\n    #10 en_a = 1;\n    #10 en_a = 0; en_b = 1;\n    #10 en_a = 1;             // both talk at once\n    #10 $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-half-adder",
  "group": "Transistors (CMOS)",
  "name": "Half adder from transistors",
  "note": "The carry is a NAND with an inverter. The sum uses the NAND again: a OR b, but not both. That saves transistors.",
  "try": "Find the NAND that serves both outputs. Remove its second use and count what a separate XOR would cost.",
  "viva": [
   "How many transistors are in this half adder?",
   "14: 4 for the NAND, 2 for the inverter of the carry, 6 for the OAI gate and 2 for the inverter behind it."
  ],
  "design": "module half_adder_cmos (\n  input  a, b,\n  output sum, carry\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire n, m, u, v, sum_n;\n\n  // n = ~(a & b)\n  pmos (n, vdd, a);\n  pmos (n, vdd, b);\n  nmos (n, m,   a);\n  nmos (m, gnd, b);\n\n  // carry = ~n\n  pmos (carry, vdd, n);\n  nmos (carry, gnd, n);\n\n  // sum_n = ~((a | b) & n)\n  pmos (u,     vdd, a);\n  pmos (sum_n, u,   b);\n  pmos (sum_n, vdd, n);\n  nmos (sum_n, v,   n);\n  nmos (v,     gnd, a);\n  nmos (v,     gnd, b);\n\n  // sum = ~sum_n\n  pmos (sum, vdd, sum_n);\n  nmos (sum, gnd, sum_n);\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b;\n  wire sum, carry;\n  integer i, wrong;\n\n  half_adder_cmos dut (.a(a), .b(b), .sum(sum), .carry(carry));\n\n  initial begin\n    wrong = 0;\n    $display(\"a b | sum carry\");\n    for (i = 0; i < 4; i = i + 1) begin\n      {a, b} = i; #5;\n      $display(\"%b %b | %b %b\", a, b, sum, carry);\n      if ({sum, carry} !== {a ^ b, a & b}) wrong = wrong + 1;\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-full-adder",
  "group": "Transistors (CMOS)",
  "name": "Full adder with 28 transistors",
  "note": "The classic CMOS full adder. The carry is made first. The sum then uses the inverted carry, which saves an XOR.",
  "try": "Set a, b and c to 1. Which three transistors pull sum_n down?",
  "viva": [
   "How does the sum use the carry?",
   "sum = a·b·c + (a + b + c)·cout_n. If there is a carry, all three must be 1. If there is none, a single 1 is enough."
  ],
  "design": "module full_adder_28t (\n  input  a, b, c,\n  output sum, cout\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire cout_n, sum_n;\n  wire n1, n2, n3, n4, n5, p1, p2, p3, p4, p5;\n\n  // cout_n = ~(a & b | c & (a | b))\n  nmos (cout_n, n1, c);\n  nmos (n1, gnd, a);\n  nmos (n1, gnd, b);\n  nmos (cout_n, n2, b);\n  nmos (n2, gnd, a);\n  pmos (p1, vdd, a);\n  pmos (p1, vdd, b);\n  pmos (cout_n, p1, c);\n  pmos (p2, p1, b);\n  pmos (cout_n, p2, a);\n\n  // sum_n = ~(a & b & c | cout_n & (a | b | c))\n  nmos (sum_n, n3, cout_n);\n  nmos (n3, gnd, a);\n  nmos (n3, gnd, b);\n  nmos (n3, gnd, c);\n  nmos (sum_n, n4, c);\n  nmos (n4, n5, b);\n  nmos (n5, gnd, a);\n  pmos (p3, vdd, a);\n  pmos (p3, vdd, b);\n  pmos (p3, vdd, c);\n  pmos (sum_n, p3, cout_n);\n  pmos (p4, p3, a);\n  pmos (p5, p4, b);\n  pmos (sum_n, p5, c);\n\n  // the two inverters\n  pmos (cout, vdd, cout_n);   nmos (cout, gnd, cout_n);\n  pmos (sum,  vdd, sum_n);    nmos (sum,  gnd, sum_n);\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b, c;\n  wire cout, sum;\n  integer i, wrong;\n\n  full_adder_28t dut (.a(a), .b(b), .c(c), .cout(cout), .sum(sum));\n\n  initial begin\n    wrong = 0;\n    $display(\"a b c | cout sum\");\n    for (i = 0; i < 8; i = i + 1) begin\n      {a, b, c} = i; #5;\n      $display(\"%b %b %b | %b %b\", a, b, c, cout, sum);\n      if ({cout, sum} !== {1'b0, a} + b + c) wrong = wrong + 1;\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-mirror-adder",
  "group": "Transistors (CMOS)",
  "name": "Mirror adder",
  "note": "Also 28 transistors, but the pull-up is an exact mirror of the pull-down. That works because a full adder with all inputs inverted gives inverted outputs. So no row has more than two PMOS in the carry.",
  "try": "Compare the pull-up lines with the pull-down lines one by one: only vdd and gnd are exchanged.",
  "viva": [
   "Why is the mirror adder faster than the usual full adder?",
   "Its carry stage has at most two transistors in a row, both up and down. The carry decides the speed of a long adder."
  ],
  "design": "module mirror_adder (\n  input  a, b, c,\n  output sum, cout\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire cout_n, sum_n;\n  wire n1, n2, n3, n4, n5, p1, p2, p3, p4, p5;\n\n  // cout_n = ~(a & b | c & (a | b))\n  nmos (cout_n, n1, c);\n  nmos (n1, gnd, a);\n  nmos (n1, gnd, b);\n  nmos (cout_n, n2, b);\n  nmos (n2, gnd, a);\n  // the mirror image\n  pmos (cout_n, p1, c);\n  pmos (p1, vdd, a);\n  pmos (p1, vdd, b);\n  pmos (cout_n, p2, b);\n  pmos (p2, vdd, a);\n\n  // sum_n = ~(a & b & c | cout_n & (a | b | c))\n  nmos (sum_n, n3, cout_n);\n  nmos (n3, gnd, a);\n  nmos (n3, gnd, b);\n  nmos (n3, gnd, c);\n  nmos (sum_n, n4, c);\n  nmos (n4, n5, b);\n  nmos (n5, gnd, a);\n  // the mirror image\n  pmos (sum_n, p3, cout_n);\n  pmos (p3, vdd, a);\n  pmos (p3, vdd, b);\n  pmos (p3, vdd, c);\n  pmos (sum_n, p4, c);\n  pmos (p4, p5, b);\n  pmos (p5, vdd, a);\n\n  // the two inverters\n  pmos (cout, vdd, cout_n);   nmos (cout, gnd, cout_n);\n  pmos (sum,  vdd, sum_n);    nmos (sum,  gnd, sum_n);\n\nendmodule\n",
  "testbench": "module tb;\n  reg a, b, c;\n  wire cout, sum;\n  integer i, wrong;\n\n  mirror_adder dut (.a(a), .b(b), .c(c), .cout(cout), .sum(sum));\n\n  initial begin\n    wrong = 0;\n    $display(\"a b c | cout sum\");\n    for (i = 0; i < 8; i = i + 1) begin\n      {a, b, c} = i; #5;\n      $display(\"%b %b %b | %b %b\", a, b, c, cout, sum);\n      if ({cout, sum} !== {1'b0, a} + b + c) wrong = wrong + 1;\n    end\n    $display(\"%0d wrong\", wrong);\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-sr-latch",
  "group": "Transistors (CMOS)",
  "name": "SR latch from 8 transistors",
  "note": "Two NOR gates, each fed by the other. Set s to 1 for a moment, then back to 0. q stays 1.",
  "try": "Set s and r to 1 together. Both outputs go to 0, which is why this input is forbidden.",
  "viva": [
   "How does a latch remember?",
   "Each gate holds the input of the other. After s goes back to 0, the feedback keeps the state."
  ],
  "design": "module nor2 (input a, b, output y);\n  supply1 vdd; supply0 gnd; wire m;\n  pmos (m, vdd, a);\n  pmos (y, m, b);\n  nmos (y, gnd, a);\n  nmos (y, gnd, b);\nendmodule\n\nmodule sr_latch (\n  input  s, r,\n  output q, q_n\n);\n\n  nor2 g1 (.a(r), .b(q_n), .y(q));     // the output of one ...\n  nor2 g2 (.a(s), .b(q),   .y(q_n));   // ... is an input of the other\n\nendmodule\n",
  "testbench": "module tb;\n  reg s, r;\n  wire q, q_n;\n\n  sr_latch dut (.s(s), .r(r), .q(q), .q_n(q_n));\n\n  initial begin\n    $monitor(\"%2d  s=%b r=%b  q=%b q_n=%b\", $time, s, r, q, q_n);\n    s = 0; r = 1;\n    #10 r = 0;    // it remembers 0\n    #10 s = 1;\n    #10 s = 0;    // it remembers 1\n    #10 r = 1;\n    #10 $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-d-latch",
  "group": "Transistors (CMOS)",
  "name": "D latch with a transmission gate",
  "note": "While en is 1, q follows d: the input is stronger than the weak inverter in the loop. When en goes to 0, the loop alone holds the value.",
  "try": "Remove the line with rpmos and rnmos. The value is then held by nothing, and q becomes X.",
  "viva": [
   "What is a transparent latch?",
   "One whose output follows the input as long as the enable is active."
  ],
  "design": "module d_latch (\n  input  d, en,\n  output q\n);\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire en_n, x, q_n;\n\n  pmos (en_n, vdd, en);   nmos (en_n, gnd, en);\n\n  cmos (x, d, en, en_n);              // en = 1: the input comes in\n\n  pmos (q_n, vdd, x);     nmos (q_n, gnd, x);\n  rpmos (x, vdd, q_n);    rnmos (x, gnd, q_n);    // a weak inverter goes back: it holds x\n  pmos (q, vdd, q_n);     nmos (q, gnd, q_n);\nendmodule\n",
  "testbench": "module tb;\n  reg d, en;\n  wire q;\n\n  d_latch dut (.d(d), .en(en), .q(q));\n\n  initial begin\n    $monitor(\"%2d  en=%b d=%b  q=%b\", $time, en, d, q);\n    en = 1; d = 0;\n    #10 d = 1;\n    #10 en = 0;\n    #10 d = 0;     // q doesn't care\n    #10 en = 1;    // now it does\n    #10 $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-dff",
  "group": "Transistors (CMOS)",
  "name": "D flip-flop from two latches",
  "note": "Master and slave: the first latch listens while clk is 0, the second one passes its value on when clk goes to 1. So q changes only at the rising edge. 22 transistors in all.",
  "try": "Look at m in the waveform. It follows d while clk is 0 and freezes at the edge.",
  "viva": [
   "What is the difference between a latch and a flip-flop?",
   "A latch is open for a whole level of the enable. A flip-flop takes its value only at an edge of the clock."
  ],
  "design": "module d_latch (\n  input  d, en,\n  output q\n);\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire en_n, x, q_n;\n\n  pmos (en_n, vdd, en);   nmos (en_n, gnd, en);\n\n  cmos (x, d, en, en_n);              // en = 1: the input comes in\n\n  pmos (q_n, vdd, x);     nmos (q_n, gnd, x);\n  rpmos (x, vdd, q_n);    rnmos (x, gnd, q_n);    // a weak inverter goes back: it holds x\n  pmos (q, vdd, q_n);     nmos (q, gnd, q_n);\nendmodule\n\nmodule dff_cmos (\n  input  clk, d,\n  output q\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire clk_n, m;\n\n  pmos (clk_n, vdd, clk);\n  nmos (clk_n, gnd, clk);\n\n  d_latch master (.d(d), .en(clk_n), .q(m));   // open while clk is 0\n  d_latch slave  (.d(m), .en(clk),   .q(q));   // open while clk is 1\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk, d;\n  wire q;\n\n  dff_cmos dut (.clk(clk), .d(d), .q(q));\n\n  always #5 clk = ~clk;\n\n  initial begin\n    $monitor(\"%2d  clk=%b d=%b  q=%b\", $time, clk, d, q);\n    clk = 0; d = 1;\n    #12 d = 0;       // after the edge: q keeps 1\n    #10 d = 1;\n    #2  d = 0;       // a short pulse between two edges is not seen\n    #12 $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-sram",
  "group": "Transistors (CMOS)",
  "name": "SRAM cell with 6 transistors",
  "note": "Two weak inverters hold one bit. The word line wl opens two switches to the bit lines. To write, the bit lines push harder than the cell. To read, let them go with drive = 0.",
  "try": "Write rnmos and rpmos as nmos and pmos. The cell is then as strong as the bit lines, and writing gives X.",
  "viva": [
   "Why must the transistors of an SRAM cell have different sizes?",
   "For writing, the bit lines must overpower the cell. For reading, the cell must not be flipped by the bit lines."
  ],
  "design": "module sram_cell (\n  inout bl, bl_n,     // bit lines, used in both directions\n  input wl            // word line\n);\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire q, q_n;\n\n  rpmos (q,   vdd, q_n);     // two weak inverters in a ring\n  rnmos (q,   gnd, q_n);\n  rpmos (q_n, vdd, q);\n  rnmos (q_n, gnd, q);\n\n  tranif1 a1 (bl,   q,   wl);   // tran conducts in both directions\n  tranif1 a2 (bl_n, q_n, wl);\nendmodule\n\nmodule sram_bit (\n  input  wl, drive, din,\n  output dout\n);\n\n  wire bl, bl_n;\n\n  bufif1 (bl,   din,  drive);   // writes when drive is 1, else lets go\n  notif1 (bl_n, din,  drive);\n\n  sram_cell c0 (.bl(bl), .bl_n(bl_n), .wl(wl));\n  assign dout = bl;\n\nendmodule\n",
  "testbench": "module tb;\n  reg wl, drive, din;\n  wire dout;\n\n  sram_bit dut (.wl(wl), .drive(drive), .din(din), .dout(dout));\n\n  initial begin\n    $monitor(\"%2d  wl=%b drive=%b din=%b  dout=%b\", $time, wl, drive, din, dout);\n    wl = 0; drive = 1; din = 1;\n    #10 wl = 1;                // write 1\n    #10 wl = 0; drive = 0;     // the cell keeps it\n    #10 wl = 1;                // read\n    #10 wl = 0; drive = 1; din = 0;\n    #10 wl = 1;                // write 0\n    #10 wl = 0; drive = 0;\n    #10 wl = 1;                // read\n    #10 $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-dram",
  "group": "Transistors (CMOS)",
  "name": "DRAM cell: one transistor and a capacitor",
  "note": "The bit is only a charge. In Verilog a wire that keeps its charge is called trireg. Write with wl = 1, close the word line, and read later.",
  "try": "Set the size of the charge to (large). In a real DRAM the bit line is the larger capacitor, so reading destroys the bit, and it must be written back.",
  "viva": [
   "Why must a DRAM be refreshed?",
   "The charge leaks away within some milliseconds. So every row is read and written back in time."
  ],
  "design": "module dram_bit (\n  input  wl, drive, din,\n  output bl\n);\n\n  trireg (small) cell_q;        // the storage capacitor\n\n  bufif1  (bl, din, drive);     // writes when drive is 1, else lets go\n  tranif1 (bl, cell_q, wl);     // the only transistor of the cell\n\nendmodule\n",
  "testbench": "module tb;\n  reg wl, drive, din;\n  wire bl;\n\n  dram_bit dut (.wl(wl), .drive(drive), .din(din), .bl(bl));\n\n  initial begin\n    $monitor(\"%2d  wl=%b drive=%b din=%b  bl=%b\", $time, wl, drive, din, bl);\n    wl = 1; drive = 1; din = 1;     // write 1\n    #10 wl = 0;\n    #10 drive = 0;                  // the bit line floats\n    #10 wl = 1;                     // the charge comes back\n    #10 $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-dynamic",
  "group": "Transistors (CMOS)",
  "name": "Dynamic NAND: precharge and evaluate",
  "note": "While clk is 0, the PMOS charges y to 1. While clk is 1, the NMOS row may pull it down. If it doesn't, only the charge holds y at 1.",
  "try": "Let a go from 1 to 0 while clk is 1. y doesn't come back: once the charge is gone, it is gone until the next precharge.",
  "viva": [
   "What are the advantages and dangers of dynamic logic?",
   "It needs only one PMOS and is fast. But the output is held by a charge that can leak, and the inputs may only rise during evaluation."
  ],
  "design": "module dynamic_nand (\n  input  clk, a, b,\n  output out\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  trireg y;              // keeps its charge when nothing drives it\n  wire m1, m2;\n\n  pmos (y,  vdd, clk);   // precharge\n  nmos (y,  m1,  a);\n  nmos (m1, m2,  b);\n  nmos (m2, gnd, clk);   // foot: opens the way only during evaluation\n\n  assign out = y;\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk, a, b;\n  wire out;\n\n  dynamic_nand dut (.clk(clk), .a(a), .b(b), .out(out));\n\n  initial begin\n    $monitor(\"%2d  clk=%b a=%b b=%b  out=%b\", $time, clk, a, b, out);\n    clk = 0; a = 0; b = 1;    // precharge\n    #10 clk = 1;              // out stays 1, held by its charge\n    #10 a = 1;                // now the row conducts\n    #10 a = 0;                // too late: the charge is gone\n    #10 clk = 0;              // precharge again\n    #10 $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-domino",
  "group": "Transistors (CMOS)",
  "name": "Domino logic",
  "note": "A static inverter behind each dynamic gate. All outputs start at 0 and can only rise, so one stage sets off the next, like dominoes.",
  "try": "Look at x and y in the waveform while clk is 1. y falls after x has risen.",
  "viva": [
   "Why does domino logic need an inverter between the stages?",
   "A dynamic gate may only see rising inputs during evaluation. Its own output falls, so the inverter turns the fall into a rise."
  ],
  "design": "module domino_and (\n  input  clk, a, b,\n  output y\n);\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  trireg d;              // the dynamic node\n  wire m1, m2;\n\n  pmos (d,  vdd, clk);\n  nmos (d,  m1,  a);\n  nmos (m1, m2,  b);\n  nmos (m2, gnd, clk);\n\n  pmos (y, vdd, d);      // the static inverter\n  nmos (y, gnd, d);\nendmodule\n\nmodule domino (\n  input  clk, a, b, c,\n  output x, y\n);\n\n  domino_and s1 (.clk(clk), .a(a), .b(b), .y(x));\n  domino_and s2 (.clk(clk), .a(x), .b(c), .y(y));   // y = a & b & c\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk, a, b, c;\n  wire x, y;\n  integer i;\n\n  domino dut (.clk(clk), .a(a), .b(b), .c(c), .x(x), .y(y));\n\n  initial begin\n    for (i = 0; i < 8; i = i + 1) begin\n      clk = 0; {a, b, c} = 0; #5;      // precharge\n      {a, b, c} = i; #5;\n      clk = 1; #5;                     // evaluate\n      $display(\"a=%b b=%b c=%b  x=%b y=%b\", a, b, c, x, y);\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-charge-sharing",
  "group": "Transistors (CMOS)",
  "name": "Charge sharing",
  "note": "First both capacitors are filled with opposite values. Then share joins them, with nobody driving. The larger one wins, and its value goes into the smaller one.",
  "try": "Make both (medium). Two equal charges that disagree give X: the voltage ends up in the middle.",
  "viva": [
   "What is charge sharing in dynamic logic?",
   "The charge of the output spreads to a point inside the transistor row. The voltage drops, and a 1 can turn into a 0. A weak keeper transistor prevents it."
  ],
  "design": "module charge_sharing (\n  input  load, share, d,\n  output small_q, large_q\n);\n\n  trireg (small) s;\n  trireg (large) l;\n  wire dn;\n\n  not  (dn, d);\n  nmos (s, d,  load);      // the small one gets d\n  nmos (l, dn, load);      // the large one gets the opposite\n  tranif1 (s, l, share);   // joins them\n\n  assign small_q = s;\n  assign large_q = l;\n\nendmodule\n",
  "testbench": "module tb;\n  reg load, share, d;\n  wire small_q, large_q;\n\n  charge_sharing dut (.load(load), .share(share), .d(d), .small_q(small_q), .large_q(large_q));\n\n  initial begin\n    $monitor(\"%2d  load=%b share=%b d=%b  small=%b large=%b\", $time, load, share, d, small_q, large_q);\n    load = 1; share = 0; d = 1;\n    #10 load = 0;               // both keep their charge\n    #10 share = 1;              // the large one wins\n    #10 share = 0;\n    #10 $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-ring-oscillator",
  "group": "Transistors (CMOS)",
  "name": "Ring oscillator",
  "note": "Five stages in a ring, each 2 ns late. An odd number of inversions never comes to rest. Run the testbench to see it swing.",
  "try": "Use seven stages. The period grows from 20 ns to 28 ns.",
  "viva": [
   "What is the frequency of a ring oscillator?",
   "f = 1 / (2 · n · t), with n stages and the delay t of one stage. Chip makers use it to measure how fast their process is."
  ],
  "design": "`timescale 1ns/1ns\nmodule inv (input a, output y);\n  supply1 vdd; supply0 gnd;\n  pmos #2 (y, vdd, a);      // #2: this transistor needs 2 ns\n  nmos #2 (y, gnd, a);\nendmodule\n\nmodule ring_osc (\n  input  run,               // 0 holds the ring still\n  output out\n);\n\n  supply1 vdd;   // the supply, always 1\n  supply0 gnd;   // ground, always 0\n  wire w1, w2, w3, w4, m;\n\n  // the first stage is a NAND, so that the ring can be stopped\n  pmos #2 (w1, vdd, run);\n  pmos #2 (w1, vdd, out);\n  nmos    (m,  gnd, run);\n  nmos #2 (w1, m,   out);\n\n  inv i2 (.a(w1), .y(w2));\n  inv i3 (.a(w2), .y(w3));\n  inv i4 (.a(w3), .y(w4));\n  inv i5 (.a(w4), .y(out));\n\nendmodule\n",
  "testbench": "`timescale 1ns/1ns\nmodule tb;\n  reg run;\n  wire out;\n  integer last;\n\n  ring_osc dut (.run(run), .out(out));\n\n  always @(posedge out) begin\n    if (last > 0) $display(\"%0t ns: rises, period %0d ns\", $time, $time - last);\n    last = $time;\n  end\n\n  initial begin\n    last = 0; run = 0;\n    #20 run = 1;\n    #100 $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-buffer-chain",
  "group": "Transistors (CMOS)",
  "name": "Buffer chain for a heavy load",
  "note": "A small gate can't drive a long wire quickly. In the chain each inverter is about three times as large as the one before, so every stage has the same small delay.",
  "try": "Change the delays to 3, 3, 3. When does the chain stop being worth it?",
  "viva": [
   "By how much should each inverter of a chain grow?",
   "In theory by e = 2.7, in practice by 3 to 4. The number of stages is about the logarithm of load over input capacitance."
  ],
  "design": "`timescale 1ns/1ns\nmodule inv #(parameter T = 1) (input a, output y);\n  supply1 vdd; supply0 gnd;\n  pmos #T (y, vdd, a);\n  nmos #T (y, gnd, a);\nendmodule\n\nmodule buffer_chain (\n  input  a,\n  output y_direct,      // one small inverter drives the load alone\n  output y_chain        // three inverters: size 1, 3 and 9\n);\n\n  wire s1, s2;\n\n  inv #(.T(9)) d1 (.a(a),  .y(y_direct));\n\n  inv #(.T(1)) c1 (.a(a),  .y(s1));\n  inv #(.T(1)) c2 (.a(s1), .y(s2));\n  inv #(.T(1)) c3 (.a(s2), .y(y_chain));\n\nendmodule\n",
  "testbench": "`timescale 1ns/1ns\nmodule tb;\n  reg a;\n  wire y_direct, y_chain;\n  integer i;\n\n  buffer_chain dut (.a(a), .y_direct(y_direct), .y_chain(y_chain));\n\n  initial begin\n    a = 0;\n    #20 a = 1;\n    for (i = 0; i < 12; i = i + 1) begin\n      $strobe(\"%2d ns after the edge: direct=%b chain=%b\", i, y_direct, y_chain);\n      #1;\n    end\n    $finish;\n  end\nendmodule\n"
 },
 {
  "id": "t-schmitt",
  "group": "Transistors (CMOS)",
  "name": "Schmitt trigger with two thresholds",
  "note": "Verilog has no voltages, so v is a number in tenths of a volt. The output changes above 3.0 V and below 2.0 V. In between it keeps its value.",
  "try": "Set both limits to 25. The noise in the testbench now switches the output several times.",
  "viva": [
   "What is hysteresis good for?",
   "A noisy or slow input crosses a single threshold many times. With two thresholds the output switches only once."
  ],
  "design": "// ProbeTip has the same circuit with 6 transistors and real voltages.\nmodule schmitt (\n  input            clk,\n  input      [5:0] v,      // 0 to 50, in tenths of a volt\n  output reg       y\n);\n\n  parameter HIGH = 30, LOW = 20;\n\n  initial y = 1;\n\n  always @(posedge clk)\n    if      (v > HIGH) y <= 0;     // it inverts, like the CMOS circuit\n    else if (v < LOW)  y <= 1;     // between the two, y keeps its value\n\nendmodule\n",
  "testbench": "module tb;\n  reg clk;\n  reg [5:0] v;\n  wire y;\n  integer i, changes;\n\n  schmitt dut (.clk(clk), .v(v), .y(y));\n\n  always #5 clk = ~clk;\n  always @(y) changes = changes + 1;\n\n  initial begin\n    clk = 0; v = 10; changes = 0;\n    for (i = 0; i < 12; i = i + 1) begin\n      @(negedge clk) v = 16 + 2 * i + (i % 2 ? 4 : 0);   // rises, with noise\n      @(posedge clk) #1 $display(\"v = %0d.%0d V  y = %b\", v / 10, v % 10, y);\n    end\n    $display(\"changes: %0d\", changes);\n    $finish;\n  end\nendmodule\n"
 }
];
