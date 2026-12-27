// Made by build.mjs from content/
export const PROGRAMS = [
 {
  "id": "c-first",
  "kind": "chain",
  "name": "Three blocks",
  "group": "Blocks",
  "note": "Each block carries the hash of the one before. Press a block and look at its six fields.",
  "code": "difficulty 12\nreward 50\n\nblock by Asha\n\nblock by Bela\nAsha -> Bela 20 fee 1\nAsha -> Chirag 5\n\nblock by Asha\nBela -> Chirag 30\nnote \"Degree certificate 4711\"\n",
  "input": ""
 },
 {
  "id": "c-change",
  "kind": "chain",
  "name": "One payment is changed",
  "group": "Blocks",
  "note": "Mallory changes an old payment. Which checks notice it, and in which block?",
  "code": "difficulty 12\nblock by Asha\nblock by Bela\nAsha -> Bela 20\nblock by Chirag\nBela -> Shop 10\nblock by Asha\n\nchange 2.1 to Asha -> Mallory 20\n",
  "input": ""
 },
 {
  "id": "c-remine",
  "kind": "chain",
  "name": "Changed and mined again",
  "group": "Blocks",
  "note": "Now the work and all links are right again. Only the signature still gives Mallory away.",
  "code": "difficulty 12\nblock by Asha\nblock by Bela\nAsha -> Bela 20\nblock by Chirag\nblock by Asha\n\nchange 2.1 to Asha -> Mallory 20\nmine again 2-4\n",
  "input": ""
 },
 {
  "id": "c-note",
  "kind": "chain",
  "name": "A note can be changed, if you do all the work again",
  "group": "Blocks",
  "note": "A note has no owner who could complain. Only the work protects it. Compare the tries with the difficulty.",
  "code": "difficulty 13\nblock by Asha\nnote \"Bela Rao, 8.4\"\nblock by Bela\nblock by Chirag\nblock by Asha\n\nchange 1.1 to note \"Bela Rao, 9.4\"\nmine again 1-4\n",
  "input": ""
 },
 {
  "id": "c-difficulty",
  "kind": "chain",
  "name": "One bit more, twice the work",
  "group": "Work",
  "note": "Compare the number of tries in each block. The average is 2 to the power of the difficulty.",
  "code": "difficulty 8\nblock by Asha\ndifficulty 10\nblock by Asha\ndifficulty 12\nblock by Asha\ndifficulty 14\nblock by Asha\ndifficulty 16\nblock by Asha\n",
  "input": ""
 },
 {
  "id": "c-merkle",
  "kind": "chain",
  "name": "Eight entries and one root",
  "group": "Work",
  "note": "The tab Merkle tree shows how three hashes prove that a payment is in the block.",
  "code": "difficulty 12\nblock by Asha\nblock by Asha\nblock by Bela\nAsha -> Bela 5\nAsha -> Chirag 5\nAsha -> Divya 5\nAsha -> Esha 5\nAsha -> Farid 5\nAsha -> Shop 5\nnote \"seven entries and the reward\"\n",
  "input": ""
 },
 {
  "id": "c-utxo",
  "kind": "chain",
  "name": "Coins are outputs",
  "group": "Payments",
  "note": "Asha owns 50 and pays 20. The rest comes back to her as a new output, like change in a shop.",
  "code": "difficulty 12\nblock by Asha\nblock by Bela\nAsha -> Shop 20\nblock by Bela\nAsha -> Shop 25 fee 2\nblock by Chirag\nBela -> Shop 60\n",
  "input": ""
 },
 {
  "id": "c-steal",
  "kind": "chain",
  "name": "A payment with the wrong key",
  "group": "Payments",
  "note": "Mallory writes \"Bela pays me\", but can only sign with her own key.",
  "code": "difficulty 12\nblock by Bela\nblock by Mallory\nsteal Bela -> Mallory 50\n",
  "input": ""
 },
 {
  "id": "c-twice",
  "kind": "chain",
  "name": "The same coin twice",
  "group": "Payments",
  "note": "Asha pays the shop, and later once more with the same output.",
  "code": "difficulty 12\nblock by Asha\nblock by Bela\nAsha -> Shop 50\nblock by Bela\nagain Asha -> Chirag 50\n",
  "input": ""
 },
 {
  "id": "c-more",
  "kind": "chain",
  "name": "More than there is",
  "group": "Payments",
  "note": "Only 50 goes in and 500 comes out.",
  "code": "difficulty 12\nblock by Asha\nblock by Bela\nmore Asha -> Shop 500\n",
  "input": ""
 },
 {
  "id": "c-greedy",
  "kind": "chain",
  "name": "A miner takes too much",
  "group": "Payments",
  "note": "The other nodes check the reward too.",
  "code": "difficulty 12\nreward 50\nblock by Asha\nblock by Mallory takes 90\nAsha -> Bela 10 fee 2\n",
  "input": ""
 },
 {
  "id": "c-delete",
  "kind": "chain",
  "name": "A payment disappears",
  "group": "Payments",
  "note": "Without it the Merkle root is different.",
  "code": "difficulty 12\nblock by Asha\nblock by Bela\nAsha -> Shop 20\nAsha -> Chirag 3\nblock by Chirag\ndelete 2.1\n",
  "input": ""
 },
 {
  "id": "c-day",
  "kind": "chain",
  "name": "A day in the life of a small currency",
  "group": "Payments",
  "note": "Follow the money of each person in the tab Money.",
  "code": "difficulty 11\nreward 25\nblock by Asha\nblock by Bela\nAsha -> Divya 10\nblock by Asha\nBela -> Shop 12 fee 1\nDivya -> Shop 4\nblock by Chirag\nShop -> Farmer 9 fee 1\nAsha -> Bela 3\nblock by Chirag\nChirag -> Shop 20\nFarmer -> Asha 5\n",
  "input": ""
 },
 {
  "id": "n-start",
  "kind": "net",
  "name": "Four miners, one chain",
  "group": "Proof of work",
  "note": "Each node hears of a new block a little later. Move the slider and see who knows what.",
  "code": "kind pow\nAsha 25\nBela 25\nChirag 25\nDivya 25\ndelay 1\nblock every 60\nrun 1500\nseed 4\n",
  "input": ""
 },
 {
  "id": "n-fork",
  "kind": "net",
  "name": "Forks by accident",
  "group": "Proof of work",
  "note": "The news needs 20 seconds and a block comes every 60. Two miners often find a block at the same time.",
  "code": "kind pow\nAsha 25\nBela 25\nChirag 25\nDivya 25\ndelay 20\nblock every 60\nrun 2400\nseed 3\n",
  "input": ""
 },
 {
  "id": "n-fast",
  "kind": "net",
  "name": "Why not a block every second?",
  "group": "Proof of work",
  "note": "More than a third of the work is thrown away. That is why Bitcoin takes ten minutes.",
  "code": "kind pow\nAsha 25\nBela 25\nChirag 25\nDivya 25\ndelay 5\nblock every 4\nrun 240\nseed 2\n",
  "input": ""
 },
 {
  "id": "n-cut",
  "kind": "net",
  "name": "The cable is cut",
  "group": "Proof of work",
  "note": "For ten minutes there are two chains. Then one of them is thrown away, with all its payments.",
  "code": "kind pow\nAsha 30\nBela 30\nChirag 20\nDivya 20\ndelay 3\nblock every 60\nrun 2400\ncut 600-1500: Asha Bela\nseed 1\n",
  "input": ""
 },
 {
  "id": "n-double",
  "kind": "net",
  "name": "A double spend",
  "group": "Attacks on proof of work",
  "note": "Mallory first mines in secret, then pays. The shop waits for 2 confirmations.",
  "code": "kind pow\nAsha 35\nBela 30\nMallory 35\ndelay 1\nblock every 60\nrun 6000\ndouble spend by Mallory after 2\nseed 1\n",
  "input": ""
 },
 {
  "id": "n-wait",
  "kind": "net",
  "name": "Six confirmations",
  "group": "Attacks on proof of work",
  "note": "The same attacker, but the shop is patient. Compare 1000 runs with the formula.",
  "code": "kind pow\nAsha 50\nBela 25\nMallory 25\ndelay 1\nblock every 60\nrun 12000\ndouble spend by Mallory after 6\nseed 1\n",
  "input": ""
 },
 {
  "id": "n-51",
  "kind": "net",
  "name": "More than half",
  "group": "Attacks on proof of work",
  "note": "With 55 % Mallory wins sooner or later, however long the shop waits.",
  "code": "kind pow\nAsha 25\nBela 20\nMallory 55\ndelay 1\nblock every 60\nrun 20000\ndouble spend by Mallory after 6\nseed 3\n",
  "input": ""
 },
 {
  "id": "n-selfish",
  "kind": "net",
  "name": "Selfish mining",
  "group": "Attacks on proof of work",
  "note": "Mallory keeps blocks secret and lets the others work for nothing. With 40 % of the power she gets more than 40 % of the blocks.",
  "code": "kind pow\nAsha 15\nBela 15\nChirag 15\nDivya 15\nMallory 40 selfish\ndelay 1\nblock every 60\nrun 12000\nseed 3\n",
  "input": ""
 },
 {
  "id": "n-selfish-small",
  "kind": "net",
  "name": "Too small for selfish mining",
  "group": "Attacks on proof of work",
  "note": "With 20 % it doesn't pay. Run it many times and look at her share.",
  "code": "kind pow\nAsha 20\nBela 20\nChirag 20\nDivya 20\nMallory 20 selfish\ndelay 1\nblock every 60\nrun 12000\nseed 2\n",
  "input": ""
 },
 {
  "id": "n-pos",
  "kind": "net",
  "name": "Proof of stake with finality",
  "group": "Proof of stake",
  "note": "A lottery by stake chooses the leader of each slot. After two rounds of votes a checkpoint is final.",
  "code": "kind pos\nAsha 25\nBela 25\nChirag 25\nDivya 25\nslot 12\ndelay 1\nrun 480\nseed 3\n",
  "input": ""
 },
 {
  "id": "n-pos-off",
  "kind": "net",
  "name": "One of four is asleep",
  "group": "Proof of stake",
  "note": "75 % still vote. That is more than two thirds, so everything goes on.",
  "code": "kind pos\nAsha 25\nBela 25\nChirag 25\nDivya 25 offline\nslot 12\nrun 600\nseed 3\n",
  "input": ""
 },
 {
  "id": "n-pos-half",
  "kind": "net",
  "name": "Too many are asleep",
  "group": "Proof of stake",
  "note": "The chain grows, but nothing becomes final any more. Growing is liveness, final is safety.",
  "code": "kind pos\nAsha 30\nBela 30\nChirag 20 offline\nDivya 20 offline\nslot 12\nrun 600\nseed 3\n",
  "input": ""
 },
 {
  "id": "n-pos-twice",
  "kind": "net",
  "name": "Voting for both sides",
  "group": "Proof of stake",
  "note": "Mallory builds and votes twice. Her stake is taken away.",
  "code": "kind pos\nAsha 30\nBela 25\nChirag 25\nMallory 20 votes-twice\nslot 12\nrun 600\nseed 6\n",
  "input": ""
 },
 {
  "id": "n-pos-nothing",
  "kind": "net",
  "name": "Nothing at stake",
  "group": "Proof of stake",
  "note": "The same without punishment. Voting for every branch costs nothing.",
  "code": "kind pos\nAsha 30\nBela 25\nChirag 25\nMallory 20 votes-twice\nno slashing\nslot 12\nrun 600\nseed 6\n",
  "input": ""
 },
 {
  "id": "n-pos-cut",
  "kind": "net",
  "name": "The network is cut in two halves",
  "group": "Proof of stake",
  "note": "Neither side has two thirds. Blocks go on, final checkpoints wait until the cable is repaired.",
  "code": "kind pos\nAsha 25\nBela 25\nChirag 25\nDivya 25\nslot 12\ncut 120-420: Asha Bela\nrun 720\nseed 3\n",
  "input": ""
 },
 {
  "id": "n-hybrid",
  "kind": "net",
  "name": "Proof of work with votes of the owners",
  "group": "Proof of stake",
  "note": "Miners build the blocks. Every fourth block is made final by votes, and then nobody can go back behind it.",
  "code": "kind hybrid\nAsha 25\nBela 25\nChirag 25\nDivya 25\ndelay 10\nblock every 40\nrun 1600\nseed 7\n",
  "input": ""
 },
 {
  "id": "n-pbft",
  "kind": "net",
  "name": "PBFT: four nodes, three steps",
  "group": "Byzantine agreement",
  "note": "Pre-prepare, prepare, commit. Each node waits for 3 equal messages.",
  "code": "kind pbft\nAsha\nBela\nChirag\nDivya\nrequests 1\ndelay 2\nrun 200\n",
  "input": ""
 },
 {
  "id": "n-pbft-silent",
  "kind": "net",
  "name": "The leader is silent",
  "group": "Byzantine agreement",
  "note": "After a timeout the others choose a new leader. This is a view change.",
  "code": "kind pbft\nMallory silent\nBela\nChirag\nDivya\nrequests 1\ndelay 2\nrun 300\n",
  "input": ""
 },
 {
  "id": "n-pbft-liar",
  "kind": "net",
  "name": "The leader lies",
  "group": "Byzantine agreement",
  "note": "Mallory tells two halves two different things. With 4 nodes nobody falls for it.",
  "code": "kind pbft\nMallory lying\nBela\nChirag\nDivya\nrequests 1\ndelay 2\nrun 300\n",
  "input": ""
 },
 {
  "id": "n-pbft-two",
  "kind": "net",
  "name": "Two liars among four",
  "group": "Byzantine agreement",
  "note": "Now honest nodes decide for different things. More than a third is too much.",
  "code": "kind pbft\nMallory lying\nBela\nChirag\nEve lying\nrequests 1\ndelay 2\nrun 300\n",
  "input": ""
 },
 {
  "id": "n-pbft-three",
  "kind": "net",
  "name": "Why three nodes are not enough",
  "group": "Byzantine agreement",
  "note": "One liar among three. Either they must be satisfied with 2 messages and can be cheated, or they need 3 and one silent node stops them.",
  "code": "kind pbft\nMallory lying\nBela\nChirag\nrequests 1\ndelay 2\nrun 300\n",
  "input": ""
 },
 {
  "id": "n-pbft-seven",
  "kind": "net",
  "name": "Seven nodes stand two liars",
  "group": "Byzantine agreement",
  "note": "7 = 3 · 2 + 1. Count the messages: they grow with the square of the number of nodes.",
  "code": "kind pbft\nMallory lying\nBela\nChirag\nDivya\nEve lying\nFarid\nGita\nrequests 1\ndelay 2\nrun 400\n",
  "input": ""
 },
 {
  "id": "s-store",
  "kind": "sol",
  "name": "A number that stays",
  "group": "First contracts",
  "note": "A state variable lives in the storage of the contract. Everybody can read it, and writing costs gas.",
  "code": "contract Store {\n    uint public number;\n\n    function set(uint n) public {\n        number = n;\n    }\n}\n",
  "input": "Asha: deploy Store\nAsha: Store.set(42)\nBela: Store.set(7)\nBela: Store.number()\n"
 },
 {
  "id": "s-counter",
  "kind": "sol",
  "name": "A counter that can't go below zero",
  "group": "First contracts",
  "note": "Since version 0.8 a result that is too small or too large stops the call. Press the last line.",
  "code": "contract Counter {\n    uint8 public count;\n\n    function up() public { count += 1; }\n    function down() public { count -= 1; }\n}\n",
  "input": "Asha: deploy Counter\nAsha: Counter.up()\nAsha: Counter.down()\nAsha: Counter.down()\n"
 },
 {
  "id": "s-owner",
  "kind": "sol",
  "name": "Only the owner may do this",
  "group": "First contracts",
  "note": "msg.sender is whoever calls. The constructor runs only once.",
  "code": "contract Notice {\n    address public owner;\n    string public text = \"No class today\";\n\n    constructor() { owner = msg.sender; }\n\n    modifier onlyOwner() {\n        require(msg.sender == owner, \"You are not the owner\");\n        _;\n    }\n\n    function change(string memory t) public onlyOwner { text = t; }\n}\n",
  "input": "Asha: deploy Notice\nAsha: Notice.change(\"Exam on Monday\")\nMallory: Notice.change(\"Exam cancelled\")\nBela: Notice.text()\n"
 },
 {
  "id": "s-marks",
  "kind": "sol",
  "name": "Marks with a mapping and a struct",
  "group": "First contracts",
  "note": "A mapping has no length and no list of its keys. Look at the storage: the place is a hash.",
  "code": "contract Marks {\n    struct Student { string name; uint8 marks; bool known; }\n    mapping(uint => Student) public students;\n    address teacher = msg.sender;\n\n    function enter(uint roll, string memory name, uint8 marks) public {\n        require(msg.sender == teacher, \"Only the teacher\");\n        require(marks <= 100, \"Not more than 100\");\n        students[roll] = Student(name, marks, true);\n    }\n\n    function passed(uint roll) public view returns (bool) {\n        require(students[roll].known, \"No such roll number\");\n        return students[roll].marks >= 40;\n    }\n}\n",
  "input": "Asha: deploy Marks\nAsha: Marks.enter(101, \"Bela\", 72)\nAsha: Marks.enter(102, \"Chirag\", 31)\nBela: Marks.passed(101)\nChirag: Marks.passed(102)\nChirag: Marks.enter(102, \"Chirag\", 90)\nChirag: Marks.passed(103)\n"
 },
 {
  "id": "s-events",
  "kind": "sol",
  "name": "Events for the outside world",
  "group": "First contracts",
  "note": "An event is cheap and stays in the block, but no contract can read it.",
  "code": "contract Attendance {\n    event Present(address indexed student, uint day);\n    mapping(address => uint) public days_;\n\n    function here(uint day) public {\n        days_[msg.sender]++;\n        emit Present(msg.sender, day);\n    }\n}\n",
  "input": "Asha: deploy Attendance\nBela: Attendance.here(1)\nChirag: Attendance.here(1)\nBela: Attendance.here(2)\nBela: Attendance.days_(Bela)\n"
 },
 {
  "id": "s-piggy",
  "kind": "sol",
  "name": "A piggy bank",
  "group": "Money",
  "note": "payable lets a function take money. receive() is called when money comes without any text.",
  "code": "contract PiggyBank {\n    address payable public owner = payable(msg.sender);\n    uint public goal;\n\n    constructor(uint g) { goal = g; }\n\n    receive() external payable { }\n\n    function smash() public {\n        require(msg.sender == owner, \"Not yours\");\n        require(address(this).balance >= goal, \"Not full yet\");\n        (bool ok, ) = owner.call{value: address(this).balance}(\"\");\n        require(ok, \"Sending failed\");\n    }\n}\n",
  "input": "Asha: deploy PiggyBank(5 ether)\nAsha: send PiggyBank value 3\nAsha: PiggyBank.smash()\nBela: send PiggyBank value 2\nAsha: PiggyBank.smash()\n"
 },
 {
  "id": "s-loop",
  "kind": "sol",
  "name": "What does a loop cost?",
  "group": "Money",
  "note": "Compare the gas of the three calls. A loop over a list that grows will one day be too expensive.",
  "code": "contract Adder {\n    uint public total;\n\n    function slow(uint n) public {\n        for (uint i = 1; i <= n; i++) total += i;\n    }\n\n    function better(uint n) public {\n        uint t = total;\n        for (uint i = 1; i <= n; i++) t += i;\n        total = t;\n    }\n\n    function best(uint n) public { total += n * (n + 1) / 2; }\n}\n",
  "input": "Asha: deploy Adder\nAsha: Adder.slow(20)\nAsha: Adder.better(20)\nAsha: Adder.best(20)\n"
 },
 {
  "id": "s-inherit",
  "kind": "sol",
  "name": "Inheritance and an interface",
  "group": "Money",
  "note": "Shape is only a promise. Total works with every contract that keeps it.",
  "code": "interface Shape { function area() external view returns (uint); }\n\nabstract contract Named { string public name; constructor(string memory n) { name = n; } }\n\ncontract Square is Shape, Named {\n    uint a;\n    constructor(uint x) Named(\"square\") { a = x; }\n    function area() public view override returns (uint) { return a * a; }\n}\n\ncontract Rectangle is Shape, Named {\n    uint a; uint b;\n    constructor(uint x, uint y) Named(\"rectangle\") { a = x; b = y; }\n    function area() public view override returns (uint) { return a * b; }\n}\n\ncontract Total {\n    function sum(Shape x, Shape y) public view returns (uint) { return x.area() + y.area(); }\n}\n",
  "input": "Asha: deploy Square(4)\nAsha: deploy Rectangle(3, 5)\nAsha: deploy Total\nAsha: Total.sum(Square, Rectangle)\n"
 },
 {
  "id": "s-token",
  "kind": "sol",
  "name": "A token as in ERC-20",
  "group": "Applications",
  "note": "A token is only a table: who has how much. approve lets somebody else take a part.",
  "code": "contract Token {\n    string public name = \"Campus Coin\";\n    string public symbol = \"CAMP\";\n    uint8 public decimals = 0;\n    uint public totalSupply;\n    mapping(address => uint) public balanceOf;\n    mapping(address => mapping(address => uint)) public allowance;\n\n    event Transfer(address indexed from, address indexed to, uint value);\n    event Approval(address indexed owner, address indexed spender, uint value);\n\n    constructor(uint supply) {\n        totalSupply = supply;\n        balanceOf[msg.sender] = supply;\n        emit Transfer(address(0), msg.sender, supply);\n    }\n\n    function transfer(address to, uint value) public returns (bool) {\n        move(msg.sender, to, value);\n        return true;\n    }\n\n    function approve(address spender, uint value) public returns (bool) {\n        allowance[msg.sender][spender] = value;\n        emit Approval(msg.sender, spender, value);\n        return true;\n    }\n\n    function transferFrom(address from, address to, uint value) public returns (bool) {\n        require(allowance[from][msg.sender] >= value, \"Not allowed\");\n        allowance[from][msg.sender] -= value;\n        move(from, to, value);\n        return true;\n    }\n\n    function move(address from, address to, uint value) internal {\n        require(balanceOf[from] >= value, \"Not enough\");\n        balanceOf[from] -= value;\n        balanceOf[to] += value;\n        emit Transfer(from, to, value);\n    }\n}\n",
  "input": "Asha: deploy Token(1000)\nAsha: Token.transfer(Bela, 200)\nBela: Token.approve(Shop, 50)\nShop: Token.transferFrom(Bela, Shop, 30)\nShop: Token.transferFrom(Bela, Shop, 30)\nAsha: Token.balanceOf(Bela)\n"
 },
 {
  "id": "s-vote",
  "kind": "sol",
  "name": "An election for the class",
  "group": "Applications",
  "note": "One vote for each registered student. Everybody can count again.",
  "code": "contract Election {\n    address public chair = msg.sender;\n    string[] public names;\n    uint[] public votes;\n    mapping(address => bool) public may;\n    mapping(address => bool) public voted;\n    bool public open = true;\n\n    constructor(string[] memory n) { names = n; votes = new uint[](n.length); }\n\n    function register(address student) public {\n        require(msg.sender == chair, \"Only the chair\");\n        may[student] = true;\n    }\n\n    function vote(uint i) public {\n        require(open, \"The election is over\");\n        require(may[msg.sender], \"You are not registered\");\n        require(!voted[msg.sender], \"You have already voted\");\n        voted[msg.sender] = true;\n        votes[i]++;\n    }\n\n    function close() public { require(msg.sender == chair, \"Only the chair\"); open = false; }\n\n    function winner() public view returns (string memory) {\n        require(!open, \"Still open\");\n        uint best = 0;\n        for (uint i = 1; i < votes.length; i++) if (votes[i] > votes[best]) best = i;\n        return names[best];\n    }\n}\n",
  "input": "Asha: deploy Election([\"Divya\", \"Farid\"])\nAsha: Election.register(Bela)\nAsha: Election.register(Chirag)\nBela: Election.vote(1)\nBela: Election.vote(1)\nMallory: Election.vote(0)\nChirag: Election.vote(1)\nAsha: Election.close()\nBela: Election.winner()\n"
 },
 {
  "id": "s-certificate",
  "kind": "sol",
  "name": "Degree certificates that can't be forged",
  "group": "Applications",
  "note": "Only the hash of the certificate is stored, never the names or marks. One changed letter gives another hash.",
  "code": "contract Certificates {\n    address public college = msg.sender;\n    struct Entry { uint64 time; bool revoked; }\n    mapping(bytes32 => Entry) entries;\n    event Issued(bytes32 indexed hash);\n\n    function issue(bytes32 hash) public {\n        require(msg.sender == college, \"Only the college\");\n        require(entries[hash].time == 0, \"Already there\");\n        entries[hash].time = uint64(block.timestamp);\n        emit Issued(hash);\n    }\n\n    function revoke(bytes32 hash) public {\n        require(msg.sender == college, \"Only the college\");\n        entries[hash].revoked = true;\n    }\n\n    function check(bytes32 hash) public view returns (string memory) {\n        Entry memory e = entries[hash];\n        if (e.time == 0) return \"unknown\";\n        return e.revoked ? \"revoked\" : \"genuine\";\n    }\n}\n",
  "input": "Asha: deploy Certificates\nAsha: Certificates.issue(hash(\"Bela Rao, B.Tech CSE, 8.4, 2026\"))\nShop: Certificates.check(hash(\"Bela Rao, B.Tech CSE, 8.4, 2026\"))\nShop: Certificates.check(hash(\"Bela Rao, B.Tech CSE, 9.4, 2026\"))\nMallory: Certificates.issue(hash(\"Mallory, B.Tech CSE, 9.9, 2026\"))\n"
 },
 {
  "id": "s-medical",
  "kind": "sol",
  "name": "Medical records with permission",
  "group": "Applications",
  "note": "The record itself stays outside. The chain keeps its hash and the list of who may read it.",
  "code": "contract Records {\n    struct Record { bytes32 hash; address doctor; uint time; }\n    mapping(address => Record[]) list;\n    mapping(address => mapping(address => bool)) public allowed;\n    event Read(address indexed patient, address indexed reader);\n\n    modifier may(address patient) {\n        require(msg.sender == patient || allowed[patient][msg.sender], \"The patient has not allowed it\");\n        _;\n    }\n\n    function allow(address who, bool yes) public { allowed[msg.sender][who] = yes; }\n\n    function add(address patient, bytes32 hash) public may(patient) {\n        list[patient].push(Record(hash, msg.sender, block.timestamp));\n    }\n\n    function count(address patient) public view may(patient) returns (uint) { return list[patient].length; }\n\n    function read(address patient, uint i) public may(patient) returns (bytes32) {\n        emit Read(patient, msg.sender);\n        return list[patient][i].hash;\n    }\n}\n",
  "input": "Asha: deploy Records\nBela: Records.allow(Doctor, true)\nDoctor: Records.add(Bela, hash(\"blood test 27 Dec\"))\nMallory: Records.count(Bela)\nDoctor: Records.count(Bela)\nBela: Records.allow(Doctor, false)\nDoctor: Records.read(Bela, 0)\n"
 },
 {
  "id": "s-dns",
  "kind": "sol",
  "name": "Names instead of numbers",
  "group": "Applications",
  "note": "A small register of domain names. Whoever comes first owns the name for a year.",
  "code": "contract Names {\n    struct Name { address owner; uint until; string ip; }\n    mapping(string => Name) names;\n    uint public constant FEE = 1 ether;\n\n    function register(string memory name) public payable {\n        require(msg.value == FEE, \"The fee is 1 ether\");\n        require(names[name].until < block.timestamp, \"Taken\");\n        names[name] = Name(msg.sender, block.timestamp + 365 days, \"\");\n    }\n\n    function point(string memory name, string memory ip) public {\n        require(names[name].owner == msg.sender, \"Not your name\");\n        names[name].ip = ip;\n    }\n\n    function lookUp(string memory name) public view returns (string memory) {\n        require(names[name].until >= block.timestamp, \"Unknown or expired\");\n        return names[name].ip;\n    }\n}\n",
  "input": "Asha: deploy Names\nBela: Names.register(\"bela.lab\") value 1\nMallory: Names.register(\"bela.lab\") value 1\nBela: Names.point(\"bela.lab\", \"10.0.0.7\")\nChirag: Names.lookUp(\"bela.lab\")\ntime +400 days\nChirag: Names.lookUp(\"bela.lab\")\n"
 },
 {
  "id": "s-crowd",
  "kind": "sol",
  "name": "Crowdfunding with a promise",
  "group": "Applications",
  "note": "If the goal is missed, everybody gets the money back. Nobody has to trust the starter.",
  "code": "contract Crowd {\n    address public starter = msg.sender;\n    uint public goal; uint public end; uint public sum;\n    mapping(address => uint) public given;\n\n    constructor(uint g, uint days_) { goal = g; end = block.timestamp + days_ * 1 days; }\n\n    function give() public payable {\n        require(block.timestamp < end, \"Too late\");\n        given[msg.sender] += msg.value;\n        sum += msg.value;\n    }\n\n    function take() public {\n        require(msg.sender == starter && block.timestamp >= end && sum >= goal, \"Not possible\");\n        (bool ok, ) = starter.call{value: address(this).balance}(\"\");\n        require(ok);\n    }\n\n    function back() public {\n        require(block.timestamp >= end && sum < goal, \"Not possible\");\n        uint x = given[msg.sender];\n        given[msg.sender] = 0;\n        (bool ok, ) = msg.sender.call{value: x}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Crowd(10 ether, 7)\nBela: Crowd.give() value 4\nChirag: Crowd.give() value 3\nBela: Crowd.back()\ntime +8 days\nAsha: Crowd.take()\nBela: Crowd.back()\nChirag: Crowd.back()\n"
 },
 {
  "id": "s-auction",
  "kind": "sol",
  "name": "An auction with withdrawal",
  "group": "Applications",
  "note": "Who is outbid fetches the money. The contract never sends by itself: that would be dangerous.",
  "code": "contract Auction {\n    address payable public seller = payable(msg.sender);\n    uint public end = block.timestamp + 1 hours;\n    address public best; uint public bid_;\n    mapping(address => uint) public owed;\n\n    function bid() public payable {\n        require(block.timestamp < end, \"Over\");\n        require(msg.value > bid_, \"Too low\");\n        if (best != address(0)) owed[best] += bid_;\n        best = msg.sender;\n        bid_ = msg.value;\n    }\n\n    function withdraw() public {\n        uint x = owed[msg.sender];\n        owed[msg.sender] = 0;\n        (bool ok, ) = msg.sender.call{value: x}(\"\");\n        require(ok);\n    }\n\n    function finish() public {\n        require(block.timestamp >= end, \"Still running\");\n        uint x = bid_;\n        bid_ = 0;\n        (bool ok, ) = seller.call{value: x}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Auction\nBela: Auction.bid() value 2\nChirag: Auction.bid() value 5\nBela: Auction.bid() value 4\nBela: Auction.withdraw()\ntime +1 hours\nAsha: Auction.finish()\n"
 },
 {
  "id": "s-escrow",
  "kind": "sol",
  "name": "Buying with an arbiter",
  "group": "Applications",
  "note": "The money waits in the contract. Two of the three must agree.",
  "code": "contract Escrow {\n    address public buyer = msg.sender; address payable public seller; address public judge;\n    mapping(address => uint) said; bool public done;\n\n    constructor(address payable s, address j) payable { seller = s; judge = j; }\n\n    function toSeller() public { decide(1); }\n    function toBuyer() public { decide(2); }\n\n    function decide(uint v) internal {\n        require(!done, \"Finished\");\n        require(msg.sender == buyer || msg.sender == seller || msg.sender == judge, \"Not involved\");\n        said[msg.sender] = v;\n        uint n;\n        if (said[buyer] == v) n++;\n        if (said[seller] == v) n++;\n        if (said[judge] == v) n++;\n        if (n >= 2) {\n            done = true;\n            (bool ok, ) = (v == 1 ? address(seller) : buyer).call{value: address(this).balance}(\"\");\n            require(ok);\n        }\n    }\n}\n",
  "input": "Bela: deploy Escrow(Shop, Asha) value 6\nShop: Escrow.toSeller()\nBela: Escrow.toBuyer()\nAsha: Escrow.toSeller()\nBela: Escrow.toBuyer()\n"
 },
 {
  "id": "s-multisig",
  "kind": "sol",
  "name": "Two keys for one safe",
  "group": "Applications",
  "note": "One stolen key is not enough.",
  "code": "contract Safe {\n    address[3] public owners;\n    struct Plan { address payable to; uint value; uint yes; bool done; }\n    Plan[] public plans;\n    mapping(uint => mapping(address => bool)) public agreed;\n\n    constructor(address a, address b, address c) payable { owners = [a, b, c]; }\n\n    modifier onlyOwners() {\n        require(msg.sender == owners[0] || msg.sender == owners[1] || msg.sender == owners[2], \"No owner\");\n        _;\n    }\n\n    function propose(address payable to, uint value) public onlyOwners returns (uint) {\n        plans.push(Plan(to, value, 0, false));\n        agree(plans.length - 1);\n        return plans.length - 1;\n    }\n\n    function agree(uint i) public onlyOwners {\n        require(!agreed[i][msg.sender], \"Already agreed\");\n        agreed[i][msg.sender] = true;\n        Plan storage p = plans[i];\n        p.yes++;\n        if (p.yes >= 2 && !p.done) {\n            p.done = true;\n            (bool ok, ) = p.to.call{value: p.value}(\"\");\n            require(ok, \"Sending failed\");\n        }\n    }\n}\n",
  "input": "Asha: deploy Safe(Asha, Bela, Chirag) value 10\nAsha: Safe.propose(Shop, 4 ether)\nAsha: Safe.agree(0)\nMallory: Safe.agree(0)\nBela: Safe.agree(0)\n"
 },
 {
  "id": "s-supply",
  "kind": "sol",
  "name": "The way of a parcel",
  "group": "Applications",
  "note": "Each hand-over is signed by the one who gives and confirmed by the one who takes.",
  "code": "contract Parcel {\n    address public holder = msg.sender; address public next;\n    string[] public places;\n\n    function pass(address to) public { require(msg.sender == holder, \"You don't have it\"); next = to; }\n\n    function take(string memory place) public {\n        require(msg.sender == next, \"Not for you\");\n        holder = msg.sender;\n        next = address(0);\n        places.push(place);\n    }\n\n    function stops() public view returns (uint) { return places.length; }\n}\n",
  "input": "Farmer: deploy Parcel\nFarmer: Parcel.pass(Driver)\nDriver: Parcel.take(\"Jabalpur, market\")\nMallory: Parcel.take(\"my garage\")\nDriver: Parcel.pass(Shop)\nShop: Parcel.take(\"Bhopal, shop\")\nShop: Parcel.places(1)\n"
 },
 {
  "id": "s-hyper",
  "kind": "sol",
  "name": "A permissioned register",
  "group": "Applications",
  "note": "As in Hyperledger: known members with roles. Here the roles are kept by a contract.",
  "code": "contract Register {\n    enum Role { None, Reader, Clerk, Admin }\n    mapping(address => Role) public role;\n    mapping(string => string) data;\n    event Changed(string key, address by);\n\n    constructor() { role[msg.sender] = Role.Admin; }\n\n    modifier atLeast(Role r) { require(uint(role[msg.sender]) >= uint(r), \"Your role is too low\"); _; }\n\n    function give(address who, Role r) public atLeast(Role.Admin) { role[who] = r; }\n    function put(string memory key, string memory value) public atLeast(Role.Clerk) { data[key] = value; emit Changed(key, msg.sender); }\n    function get(string memory key) public view atLeast(Role.Reader) returns (string memory) { return data[key]; }\n}\n",
  "input": "Asha: deploy Register\nAsha: Register.give(Bela, 2)\nAsha: Register.give(Chirag, 1)\nBela: Register.put(\"room 12\", \"computer lab\")\nChirag: Register.get(\"room 12\")\nChirag: Register.put(\"room 12\", \"cafe\")\nMallory: Register.get(\"room 12\")\n"
 },
 {
  "id": "x-reenter",
  "kind": "sol",
  "name": "Reentrancy: the bank pays again and again",
  "group": "Attacks",
  "note": "The money goes out before the balance is set to 0. The thief's contract calls back in the middle.",
  "code": "contract Bank {\n    mapping(address => uint) public balance;\n\n    function deposit() public payable { balance[msg.sender] += msg.value; }\n\n    function withdraw() public {\n        uint x = balance[msg.sender];\n        require(x > 0, \"Nothing there\");\n        (bool ok, ) = msg.sender.call{value: x}(\"\");\n        require(ok);\n        balance[msg.sender] = 0;\n    }\n}\n\ncontract Thief {\n    Bank bank; address me = msg.sender;\n    constructor(Bank b) { bank = b; }\n\n    function attack() public payable {\n        bank.deposit{value: msg.value}();\n        bank.withdraw();\n        (bool ok, ) = me.call{value: address(this).balance}(\"\");\n        require(ok);\n    }\n\n    receive() external payable {\n        if (address(bank).balance >= 1 ether) bank.withdraw();\n    }\n}\n",
  "input": "Asha: deploy Bank\nBela: Bank.deposit() value 5\nChirag: Bank.deposit() value 3\nMallory: deploy Thief(Bank)\nMallory: Thief.attack() value 1\n"
 },
 {
  "id": "x-reenter-safe",
  "kind": "sol",
  "name": "The same bank, repaired",
  "group": "Attacks",
  "note": "First change the balance, then send. This order is called checks, effects, interactions.",
  "code": "contract Bank {\n    mapping(address => uint) public balance;\n\n    function deposit() public payable { balance[msg.sender] += msg.value; }\n\n    function withdraw() public {\n        uint x = balance[msg.sender];\n        require(x > 0, \"Nothing there\");\n        balance[msg.sender] = 0;\n        (bool ok, ) = msg.sender.call{value: x}(\"\");\n        require(ok);\n    }\n}\n\ncontract Thief {\n    Bank bank; address me = msg.sender;\n    constructor(Bank b) { bank = b; }\n\n    function attack() public payable {\n        bank.deposit{value: msg.value}();\n        bank.withdraw();\n        (bool ok, ) = me.call{value: address(this).balance}(\"\");\n        require(ok);\n    }\n\n    receive() external payable {\n        if (address(bank).balance >= 1 ether) bank.withdraw();\n    }\n}\n",
  "input": "Asha: deploy Bank\nBela: Bank.deposit() value 5\nMallory: deploy Thief(Bank)\nMallory: Thief.attack() value 1\nBela: Bank.withdraw()\n"
 },
 {
  "id": "x-origin",
  "kind": "sol",
  "name": "tx.origin asks the wrong person",
  "group": "Attacks",
  "note": "Asha only presses a button of a game. The game empties her wallet.",
  "code": "contract Wallet {\n    address owner = msg.sender;\n    constructor() payable { }\n\n    function pay(address payable to, uint value) public {\n        require(tx.origin == owner, \"Not the owner\");\n        (bool ok, ) = to.call{value: value}(\"\");\n        require(ok);\n    }\n}\n\ncontract Game {\n    Wallet wallet; address payable boss = payable(msg.sender);\n    constructor(Wallet w) { wallet = w; }\n    function play() public { wallet.pay(boss, address(wallet).balance); }\n}\n",
  "input": "Asha: deploy Wallet value 20\nMallory: deploy Game(Wallet)\nMallory: Wallet.pay(Mallory, 1 ether)\nAsha: Game.play()\n"
 },
 {
  "id": "x-overflow",
  "kind": "sol",
  "name": "0 minus 1 is a very large number",
  "group": "Attacks",
  "note": "unchecked switches the check off, as it was in versions before 0.8.",
  "code": "contract OldToken {\n    mapping(address => uint) public balanceOf;\n    constructor() { balanceOf[msg.sender] = 1000; }\n\n    function transfer(address to, uint value) public {\n        unchecked {\n            require(balanceOf[msg.sender] - value >= 0, \"Not enough\");\n            balanceOf[msg.sender] -= value;\n            balanceOf[to] += value;\n        }\n    }\n}\n",
  "input": "Asha: deploy OldToken\nMallory: OldToken.transfer(Bela, 1)\nMallory: OldToken.balanceOf(Mallory)\n"
 },
 {
  "id": "x-random",
  "kind": "sol",
  "name": "A random number that everybody can calculate",
  "group": "Attacks",
  "note": "Time and block number are known to every contract in the same block.",
  "code": "contract Lottery {\n    constructor() payable { }\n\n    function play(uint guess) public payable {\n        require(msg.value == 1 ether, \"1 ether\");\n        if (guess == uint(keccak256(abi.encodePacked(block.timestamp, block.number))) % 100) {\n            (bool ok, ) = msg.sender.call{value: address(this).balance}(\"\");\n            require(ok);\n        }\n    }\n}\n\ncontract Cheat {\n    address me = msg.sender;\n    function win(Lottery l) public payable {\n        uint n = uint(keccak256(abi.encodePacked(block.timestamp, block.number))) % 100;\n        l.play{value: 1 ether}(n);\n        (bool ok, ) = me.call{value: address(this).balance}(\"\");\n        require(ok);\n    }\n    receive() external payable { }\n}\n",
  "input": "Asha: deploy Lottery value 30\nBela: Lottery.play(7) value 1\nMallory: deploy Cheat\nMallory: Cheat.win(Lottery) value 1\n"
 },
 {
  "id": "x-delegate",
  "kind": "sol",
  "name": "delegatecall writes into your storage",
  "group": "Attacks",
  "note": "The code of the library runs with the storage of the wallet. Its first variable is the owner.",
  "code": "contract Library {\n    uint public counter;\n    function count(uint n) public { counter = n; }\n}\n\ncontract Wallet {\n    address public owner = msg.sender;\n    address lib;\n    constructor(address l) payable { lib = l; }\n\n    function count(uint n) public {\n        (bool ok, ) = lib.delegatecall(abi.encodeWithSignature(\"count(uint256)\", n));\n        require(ok);\n    }\n\n    function empty() public {\n        require(msg.sender == owner, \"Not the owner\");\n        (bool ok, ) = msg.sender.call{value: address(this).balance}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Library\nAsha: deploy Wallet(Library) value 12\nMallory: Wallet.empty()\nMallory: Wallet.count(number(Mallory))\nMallory: Wallet.empty()\n"
 },
 {
  "id": "x-king",
  "kind": "sol",
  "name": "A receiver that says no",
  "group": "Attacks",
  "note": "The next king has to pay the old one. The old one refuses, and the game stands still for ever.",
  "code": "contract King {\n    address public king; uint public price;\n\n    function claim() public payable {\n        require(msg.value > price, \"Too low\");\n        if (king != address(0)) {\n            (bool ok, ) = king.call{value: price}(\"\");\n            require(ok, \"The old king could not be paid\");\n        }\n        king = msg.sender;\n        price = msg.value;\n    }\n}\n\ncontract Stubborn {\n    function claim(King k) public payable { k.claim{value: msg.value}(); }\n}\n",
  "input": "Asha: deploy King\nBela: King.claim() value 1\nMallory: deploy Stubborn\nMallory: Stubborn.claim(King) value 2\nChirag: King.claim() value 50\n"
 },
 {
  "id": "x-replay",
  "kind": "sol",
  "name": "One signature, used twice",
  "group": "Attacks",
  "note": "Asha signed one cheque. Without a running number it can be cashed again.",
  "code": "contract Cheque {\n    address owner = msg.sender;\n    constructor() payable { }\n\n    function cash(address payable to, uint value, uint8 v, bytes32 r, bytes32 s) public {\n        bytes32 h = keccak256(abi.encodePacked(to, value));\n        require(ecrecover(h, v, r, s) == owner, \"Wrong signature\");\n        (bool ok, ) = to.call{value: value}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Cheque value 10\nMallory: Cheque.cash(Mallory, 2 ether, sign(Asha, Mallory, 2 ether))\nMallory: Cheque.cash(Mallory, 2 ether, sign(Asha, Mallory, 2 ether))\nMallory: Cheque.cash(Mallory, 9 ether, sign(Mallory, Mallory, 9 ether))\n"
 },
 {
  "id": "x-force",
  "kind": "sol",
  "name": "Money that nobody asked for",
  "group": "Attacks",
  "note": "The game counts on its exact balance. selfdestruct pushes one more ether in, and nobody can win.",
  "code": "contract Seven {\n    address public winner;\n\n    function put() public payable {\n        require(msg.value == 1 ether, \"1 ether\");\n        require(address(this).balance <= 7 ether, \"Full\");\n        if (address(this).balance == 7 ether) winner = msg.sender;\n    }\n}\n\ncontract Bomb {\n    constructor(address payable target) payable { selfdestruct(target); }\n}\n",
  "input": "Asha: deploy Seven\nBela: Seven.put() value 1\nMallory: deploy Bomb(Seven) value 6\nBela: Seven.put() value 1\nAsha: Seven.winner()\n"
 },
 {
  "id": "x-open",
  "kind": "sol",
  "name": "A door that was forgotten",
  "group": "Attacks",
  "note": "init was meant for the constructor. Everybody can call it.",
  "code": "contract Vault {\n    address public owner;\n    function init() public payable { owner = msg.sender; }\n\n    function empty() public {\n        require(msg.sender == owner, \"Not the owner\");\n        (bool ok, ) = msg.sender.call{value: address(this).balance}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Vault\nAsha: Vault.init() value 25\nMallory: Vault.empty()\nMallory: Vault.init()\nMallory: Vault.empty()\n"
 },
 {
  "id": "x-front",
  "kind": "sol",
  "name": "Front-running, and how a commitment helps",
  "group": "Attacks",
  "note": "Before a transaction is in a block, everybody can see it. First publish only the hash.",
  "code": "contract Riddle {\n    bytes32 answer; uint public prize;\n    mapping(address => bytes32) public committed;\n    mapping(address => uint) public when;\n\n    constructor(bytes32 a) payable { answer = a; prize = msg.value; }\n\n    function commit(bytes32 h) public { committed[msg.sender] = h; when[msg.sender] = block.number; }\n\n    function open(string memory text, uint secret) public {\n        require(block.number > when[msg.sender] && when[msg.sender] > 0, \"Commit first\");\n        require(committed[msg.sender] == keccak256(abi.encodePacked(text, secret, msg.sender)), \"This was not your commitment\");\n        require(keccak256(abi.encodePacked(text)) == answer, \"Wrong answer\");\n        uint x = prize;\n        prize = 0;\n        (bool ok, ) = msg.sender.call{value: x}(\"\");\n        require(ok);\n    }\n}\n",
  "input": "Asha: deploy Riddle(hash(\"echo\")) value 8\nBela: Riddle.commit(hash(\"echo\", 4711, Bela))\nMallory: Riddle.open(\"echo\", 4711)\nMallory: Riddle.commit(hash(\"echo\", 4711, Bela))\nMallory: Riddle.open(\"echo\", 4711)\nBela: Riddle.open(\"echo\", 4711)\n"
 },
 {
  "id": "a-add",
  "kind": "asm",
  "name": "5 + 7",
  "group": "Machine code",
  "note": "All values come from the stack, and the result goes back there.",
  "code": "PUSH 5\nPUSH 7\nADD\nPUSH 0\nMSTORE        // store the word at address 0\nPUSH 32\nPUSH 0\nRETURN        // give back 32 bytes from address 0\n",
  "input": ""
 },
 {
  "id": "a-loop",
  "kind": "asm",
  "name": "Sum from 1 to 10",
  "group": "Machine code",
  "note": "A loop with a label. The stack holds the sum and i.",
  "code": "      PUSH 0        // sum\n      PUSH 10       // i\nloop: DUP1          // sum i i\n      SWAP2         // i i sum\n      ADD           // i sum\n      SWAP1         // sum i\n      PUSH 1\n      SWAP1\n      SUB           // sum i-1\n      DUP1\n      JUMPI loop    // again if i is not 0\n      POP\n      PUSH 0\n      MSTORE\n      PUSH 32\n      PUSH 0\n      RETURN\n",
  "input": ""
 },
 {
  "id": "a-store",
  "kind": "asm",
  "name": "Keep a number for ever",
  "group": "Machine code",
  "note": "SSTORE is the most expensive ordinary instruction. The second one to the same place costs only 100.",
  "code": "PUSH 42\nPUSH 0\nSSTORE        // storage[0] = 42\nPUSH 43\nPUSH 0\nSSTORE        // the same place again\nPUSH 0\nSLOAD\nPUSH 0\nMSTORE\nPUSH 32\nPUSH 0\nRETURN\n",
  "input": ""
 },
 {
  "id": "a-overflow",
  "kind": "asm",
  "name": "The largest number plus one",
  "group": "Machine code",
  "note": "256 bits are full. The EVM doesn't complain, the compiler has to test it.",
  "code": "PUSH 0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff\nPUSH 1\nADD\nPUSH 0\nMSTORE\nPUSH 32\nPUSH 0\nRETURN\n",
  "input": ""
 },
 {
  "id": "a-gas",
  "kind": "asm",
  "name": "A loop without an end",
  "group": "Machine code",
  "note": "Turing completeness means that nobody can predict whether a program ends. Gas stops it anyway.",
  "code": "loop: JUMP loop\n",
  "input": ""
 },
 {
  "id": "a-hash",
  "kind": "asm",
  "name": "A hash",
  "group": "Machine code",
  "note": "KECCAK256 reads from the memory. Its price depends on the length.",
  "code": "PUSH 0x414243\nPUSH 0\nMSTORE\nPUSH 3\nPUSH 29\nKECCAK256     // hash of the 3 bytes \"ABC\"\nPUSH 0\nMSTORE\nPUSH 32\nPUSH 0\nRETURN\n",
  "input": ""
 },
 {
  "id": "a-owner",
  "kind": "asm",
  "name": "Only one address may go on",
  "group": "Machine code",
  "note": "CALLER is msg.sender. REVERT takes everything back.",
  "code": "CALLER\nPUSH 0        // storage 0 is empty, so nobody is the owner\nSLOAD\nEQ\nJUMPI good\nPUSH 0\nPUSH 0\nREVERT\ngood: STOP\n",
  "input": ""
 }
];
