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
 }
];
