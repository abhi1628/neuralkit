// Made by build.mjs from content/tasks.mjs. Edit that file, then run: node build.mjs
const R = t => { for (const k in t.says || {}) t.says[k] = new RegExp(t.says[k].re, t.says[k].f); return t; };
export const groups = [
 [
  "Find the loose end",
  "One part of the project says something else than the others."
 ],
 [
  "The customer wants a change",
  "Pull the thread first, then change every place."
 ],
 [
  "Say it so that it can be tested",
  "A requirement is only good if somebody can check it."
 ],
 [
  "Draw it yourself",
  "From the statement, or from the code."
 ],
 [
  "Test every way",
  "White box testing with coverage."
 ],
 [
  "Catch the mistake",
  "Coverage alone finds no mistakes."
 ],
 [
  "Count it",
  "By hand, as in the exam."
 ],
 [
  "Make it simpler",
  "Better code, same results."
 ]
];
export const tasks = [
 {
  "id": "ghost-message",
  "group": "Find the loose end",
  "name": "A message nobody can receive",
  "page": "project",
  "base": "library",
  "task": "Somebody has changed one drawing. Now one object gets a message that its class doesn't know. Find it and repair the drawing, not the code.",
  "open": "seq",
  "start": {
   "seq": [
    [
     "Desk -> Member : canBorrow()",
     "Desk -> Member : mayTake()"
    ]
   ]
  },
  "answer": {
   "seq": [
    [
     "mayTake()",
     "canBorrow()"
    ]
   ]
  },
  "same": [
   "code",
   "cls"
  ],
  "hint": "Open Loose ends. Then compare the sequence with the class Member."
 },
 {
  "id": "wrong-order",
  "group": "Find the loose end",
  "name": "Right messages, wrong order",
  "page": "project",
  "base": "cash",
  "task": "Every message in the drawing of \"Log in\" exists in the code. Still, the program never runs like this. Put the messages into the order in which they really happen.",
  "open": "seq",
  "start": {
   "seq": [
    [
     "Customer -> Machine : insert(account)\nCustomer -> Machine : typePin(pin)\nMachine -> Account : isPin(text)",
     "Customer -> Machine : insert(account)\nMachine -> Account : isPin(text)\nCustomer -> Machine : typePin(pin)"
    ]
   ]
  },
  "answer": {
   "seq": [
    [
     "Machine -> Account : isPin(text)\nCustomer -> Machine : typePin(pin)",
     "Customer -> Machine : typePin(pin)\nMachine -> Account : isPin(text)"
    ]
   ]
  },
  "same": [
   "code"
  ],
  "hint": "Look at the diagram \"As it really ran\" for a test that logs in."
 },
 {
  "id": "forgotten-test",
  "group": "Find the loose end",
  "name": "Promised, written, never tested",
  "page": "project",
  "base": "library",
  "task": "All tests pass. Still, one promise to the customer is not proven by any of them. Find it and write the missing test.",
  "open": "test",
  "start": {
   "test": [
    [
     "test \"Due after 14 days\" : R3 {\n  Loan loan = new Desk().issue(new Book(\"A\"), new Member(\"Asha\"), 5);\n  check loan.getDueDay() == 19;\n}\n\n",
     ""
    ]
   ]
  },
  "answer": {
   "test": [
    [
     "test \"On the due day",
     "test \"Due after 14 days\" : R3 {\n  Loan loan = new Desk().issue(new Book(\"A\"), new Member(\"Asha\"), 5);\n  check loan.getDueDay() == 19;\n}\n\ntest \"On the due day"
    ]
   ]
  },
  "same": [
   "req",
   "code"
  ],
  "kills": {
   "code": [
    [
     "today + 14)",
     "today + 15)"
    ]
   ],
   "say": "Your test must fail if a book is due after 15 days instead of 14."
  },
  "hint": "Which requirement has a thread to a use case, but none to a test?"
 },
 {
  "id": "gold",
  "group": "Find the loose end",
  "name": "Work that nobody ordered",
  "page": "project",
  "base": "canteen",
  "task": "A developer has added something nice that nobody asked for. Remove it from every part of the project.",
  "open": "use",
  "start": {
   "use": [
    [
     "Cancel the order : R5",
     "Rate a dish\n  by Student\n  1. The student gives one to five stars.\n  2. The system adds them to the dish.\n\nCancel the order : R5"
    ]
   ],
   "cls": [
    [
     "  + getLeft() : int",
     "  + getLeft() : int\n  + rate(stars) : void"
    ]
   ],
   "seq": [
    [
     "sequence Prepare the order",
     "sequence Rate a dish\nStudent -> Dish : rate(stars)\n\nsequence Prepare the order"
    ]
   ],
   "code": [
    [
     "  public int getLeft() { return left; }",
     "  public int getLeft() { return left; }\n\n  public void rate(int stars) { }"
    ]
   ],
   "test": [
    [
     "test \"An empty order stays open\"",
     "test \"Stars are taken\" {\n  new Dish(\"Poha\", 30, 1).rate(5);\n}\n\ntest \"An empty order stays open\""
    ]
   ]
  },
  "answer": {
   "use": [
    [
     "Rate a dish\n  by Student\n  1. The student gives one to five stars.\n  2. The system adds them to the dish.\n\n",
     ""
    ]
   ],
   "cls": [
    [
     "\n  + rate(stars) : void",
     ""
    ]
   ],
   "seq": [
    [
     "sequence Rate a dish\nStudent -> Dish : rate(stars)\n\n",
     ""
    ]
   ],
   "code": [
    [
     "\n\n  public void rate(int stars) { }",
     ""
    ]
   ],
   "test": [
    [
     "test \"Stars are taken\" {\n  new Dish(\"Poha\", 30, 1).rate(5);\n}\n\n",
     ""
    ]
   ]
  },
  "without": "rate",
  "hint": "Which use case has no requirement behind it? Pull its thread to see all places."
 },
 {
  "id": "balance",
  "group": "Find the loose end",
  "name": "The levels don't match",
  "page": "project",
  "base": "library",
  "task": "The data flow diagrams of level 0 and level 1 show the same system. At its border they must show the same data. Somebody has forgotten a flow. Put it back.",
  "open": "dfd",
  "start": {
   "dfd": [
    [
     "2 -> Member : receipt\n",
     ""
    ]
   ]
  },
  "answer": {
   "dfd": [
    [
     "2 -> Accounts : open fine",
     "2 -> Member : receipt\n2 -> Accounts : open fine"
    ]
   ]
  },
  "hint": "Compare the arrows at the externals of level 0 with those of level 1."
 },
 {
  "id": "black-hole",
  "group": "Find the loose end",
  "name": "A black hole and a miracle",
  "page": "project",
  "base": "canteen",
  "task": "In level 1 one process swallows data and gives nothing back, and data walks from one place to another by itself. Repair both.",
  "open": "dfd",
  "start": {
   "dfd": []
  },
  "answer": {
   "dfd": []
  },
  "custom": "dfd",
  "hint": "A process needs something in and something out. A flow needs a process at one end."
 },
 {
  "id": "two-worlds",
  "group": "Find the loose end",
  "name": "The drawing and the code have drifted apart",
  "page": "project",
  "base": "parking",
  "task": "After some weeks of work the class diagram is no longer right. The code is correct and all tests pass. Bring the drawing up to date.",
  "open": "cls",
  "start": {
   "cls": [
    [
     "+ price(until) : int",
     "+ price() : double"
    ],
    [
     "- from : int",
     "- start : int"
    ],
    [
     "+ left(kind) : int",
     "+ freePlaces(kind) : int"
    ]
   ]
  },
  "answer": {
   "cls": [
    [
     "+ price() : double",
     "+ price(until) : int"
    ],
    [
     "- start : int",
     "- from : int"
    ],
    [
     "+ freePlaces(kind) : int",
     "+ left(kind) : int"
    ]
   ]
  },
  "same": [
   "code",
   "test"
  ],
  "hint": "The tab Diagram can show the classes as the code has them."
 },
 {
  "id": "no-way",
  "group": "Find the loose end",
  "name": "A state that is never reached",
  "page": "project",
  "base": "library",
  "task": "The state diagram of the book has a mistake: a book can never be reserved. Correct it.",
  "open": "sta",
  "start": {
   "sta": [
    [
     "Issued -> Reserved : markFree [somebody waits]",
     "Reserved -> Issued : markFree [somebody waits]"
    ]
   ]
  },
  "answer": {
   "sta": [
    [
     "Reserved -> Issued : markFree [somebody waits]",
     "Issued -> Reserved : markFree [somebody waits]"
    ]
   ]
  },
  "hint": "Follow the arrows from the start. When does a book become reserved: when it is taken or when it comes back?"
 },
 {
  "id": "broken-promise",
  "group": "Find the loose end",
  "name": "One test is red",
  "page": "project",
  "base": "parking",
  "task": "A test fails. Decide first what is wrong: the requirement, the test or the code. Then repair only that.",
  "open": "code",
  "start": {
   "code": [
    [
     "if (minutes <= 10) return 0;",
     "if (minutes < 10) return 0;"
    ]
   ]
  },
  "answer": {
   "code": [
    [
     "if (minutes < 10) return 0;",
     "if (minutes <= 10) return 0;"
    ]
   ]
  },
  "same": [
   "req",
   "test"
  ],
  "hint": "The requirement says \"at most 10 minutes\". Is 10 at most 10?"
 },
 {
  "id": "dead-method",
  "group": "Find the loose end",
  "name": "Code that no test has ever run",
  "page": "project",
  "base": "canteen",
  "task": "One method was written and drawn, but nobody has ever run it. There is a mistake in it. Write a test that finds it, then repair the code.",
  "open": "test",
  "start": {
   "req": [
    [
     "N1 quality",
     "R7 must: A student can take the last dish out of an open order.\nN1 quality"
    ]
   ],
   "use": [
    [
     "Order food : R1, R2, R3, R6",
     "Order food : R1, R2, R3, R6, R7"
    ]
   ],
   "cls": [
    [
     "  + send() : void",
     "  + removeLast() : void\n  + send() : void"
    ]
   ],
   "code": [
    [
     "  public void send() {",
     "  public void removeLast() {\n    must(State.OPEN);\n    if (dishes.isEmpty()) throw new IllegalStateException(\"empty order\");\n    dishes.remove(dishes.size() - 1);\n  }\n\n  public void send() {"
    ]
   ]
  },
  "answer": {
   "code": [
    [
     "    dishes.remove(dishes.size() - 1);",
     "    dishes.get(dishes.size() - 1).giveBack();\n    dishes.remove(dishes.size() - 1);"
    ]
   ],
   "test": [
    [
     "test \"An empty order stays open\"",
     "test \"The last dish goes back\" : R7 {\n  Dish poha = new Dish(\"Poha\", 30, 5);\n  Order o = new Order();\n  o.add(poha);\n  o.removeLast();\n  check poha.getLeft() == 5;\n  check o.sum() == 0;\n}\n\ntest \"An empty order stays open\""
    ]
   ]
  },
  "hidden": "test \"The dish goes back to the menu\" {\n  Dish d = new Dish(\"Poha\", 30, 5);\n  Order o = new Order();\n  o.add(d);\n  o.add(d);\n  o.removeLast();\n  check d.getLeft() == 4;\n  check o.sum() == 30;\n}",
  "hint": "Cancelling an order gives every dish back to the menu. What does taking one dish out do?"
 },
 {
  "id": "parent",
  "group": "Find the loose end",
  "name": "Who is a kind of whom?",
  "page": "project",
  "base": "parking",
  "task": "The arrows of inheritance in the class diagram are drawn the wrong way round. Correct them.",
  "open": "cls",
  "start": {
   "cls": [
    [
     "Car --|> Vehicle",
     "Vehicle --|> Car"
    ],
    [
     "Motorcycle --|> Vehicle",
     "Vehicle --|> Motorcycle"
    ]
   ]
  },
  "answer": {
   "cls": [
    [
     "Vehicle --|> Car",
     "Car --|> Vehicle"
    ],
    [
     "Vehicle --|> Motorcycle",
     "Motorcycle --|> Vehicle"
    ]
   ]
  },
  "same": [
   "code"
  ],
  "hint": "A car is a vehicle. The triangle touches the general class."
 },
 {
  "id": "five-books",
  "group": "The customer wants a change",
  "name": "Five books instead of three",
  "page": "project",
  "base": "library",
  "task": "The librarian writes: \"From today a member can keep 5 books, not 3.\" Change the requirement and everything that hangs on it.",
  "change": "R2",
  "start": {},
  "answer": {
   "req": [
    [
     "at most 3 books",
     "at most 5 books"
    ]
   ],
   "use": [
    [
     "The member has 3 books",
     "The member has 5 books"
    ]
   ],
   "code": [
    [
     "books < 3",
     "books < 5"
    ]
   ],
   "test": [
    [
     "test \"The third book is allowed\" : R2 {\n  Desk desk = new Desk();\n  Member asha = new Member(\"Asha\");\n  desk.issue(new Book(\"A\"), asha, 1);\n  desk.issue(new Book(\"B\"), asha, 1);\n  desk.issue(new Book(\"C\"), asha, 1);\n}",
     "test \"The fifth book is allowed\" : R2 {\n  Desk desk = new Desk();\n  Member asha = new Member(\"Asha\");\n  for (int i = 0; i < 5; i++) desk.issue(new Book(\"A\"), asha, 1);\n}"
    ],
    [
     "test \"The fourth book is refused\" : R2 {\n  Desk desk = new Desk();\n  Member asha = new Member(\"Asha\");\n  desk.issue(new Book(\"A\"), asha, 1);\n  desk.issue(new Book(\"B\"), asha, 1);\n  desk.issue(new Book(\"C\"), asha, 1);\n",
     "test \"The sixth book is refused\" : R2 {\n  Desk desk = new Desk();\n  Member asha = new Member(\"Asha\");\n  for (int i = 0; i < 5; i++) desk.issue(new Book(\"A\"), asha, 1);\n"
    ]
   ]
  },
  "says": {
   "req": {
    "re": "\\b5\\b|five",
    "f": "i"
   }
  },
  "hidden": "test \"Five books are allowed, six are not\" {\n  Desk desk = new Desk();\n  Member m = new Member(\"Meena\");\n  for (int i = 0; i < 5; i++) desk.issue(new Book(\"B\" + i), m, 1);\n  fails desk.issue(new Book(\"X\"), m, 1);\n}"
 },
 {
  "id": "holiday-fine",
  "group": "The customer wants a change",
  "name": "The fine has an upper limit",
  "page": "project",
  "base": "library",
  "task": "The college says: \"For one book nobody pays more than 50 rupees.\" Add the requirement as R7 and carry it through the project.",
  "change": "R4",
  "start": {},
  "answer": {
   "req": [
    [
     "N1 quality",
     "R7 must: For one book a member pays at most 50 rupees.\nN1 quality"
    ]
   ],
   "use": [
    [
     "Take back a book : R4",
     "Take back a book : R4, R7"
    ]
   ],
   "code": [
    [
     "return late > 0 ? late * 2 : 0;",
     "return late > 0 ? Math.min(late * 2, 50) : 0;"
    ]
   ],
   "test": [
    [
     "test \"No book until",
     "test \"Never more than 50 rupees\" : R7 {\n  Loan loan = new Loan(new Book(\"A\"), new Member(\"Asha\"), 10);\n  check loan.fineOn(35) == 50;\n  check loan.fineOn(36) == 50;\n  check loan.fineOn(34) == 48;\n}\n\ntest \"No book until"
    ]
   ]
  },
  "needs": [
   "R7"
  ],
  "hidden": "test \"The limit\" {\n  Loan loan = new Loan(new Book(\"A\"), new Member(\"Asha\"), 10);\n  check loan.fineOn(10) == 0;\n  check loan.fineOn(11) == 2;\n  check loan.fineOn(35) == 50;\n  check loan.fineOn(400) == 50;\n}"
 },
 {
  "id": "extend-loan",
  "group": "The customer wants a change",
  "name": "Keep the book longer",
  "page": "project",
  "base": "library",
  "task": "The students ask: \"Let us keep a book 7 days longer, once, if nobody waits for it.\" Build it with the method extend(book) in the class Desk. It gives the new due day, and it refuses with an exception.",
  "change": "R3",
  "start": {},
  "answer": {
   "req": [
    [
     "N1 quality",
     "R7 should: A member can keep a book 7 days longer, once, if nobody has reserved it.\nN1 quality"
    ]
   ],
   "use": [
    [
     "Pay the fine : R5",
     "Keep a book longer : R7\n  by Member\n  1. The member names the book.\n  2. The desk moves the due day by 7 days.\n  2a. Somebody has reserved the book: the desk refuses.\n  2b. The loan was made longer before: the desk refuses.\n\nPay the fine : R5"
    ]
   ],
   "cls": [
    [
     "  + reserve(book, member) : void",
     "  + reserve(book, member) : void\n  + extend(book) : int"
    ],
    [
     "  + addWaiting(member) : void",
     "  + addWaiting(member) : void\n  + isWanted() : boolean"
    ],
    [
     "  - dueDay : int",
     "  - dueDay : int\n  - longer : boolean"
    ],
    [
     "  + getDueDay() : int",
     "  + getDueDay() : int\n  + extend() : void"
    ]
   ],
   "seq": [
    [
     "sequence Pay the fine",
     "sequence Keep a book longer\nMember -> Desk : extend(book)\nDesk -> Book : isWanted()\nDesk -> Loan : extend()\nDesk --> Member : new due day\n\nsequence Pay the fine"
    ]
   ],
   "code": [
    [
     "  public void reserve(Book book, Member member) {",
     "  public int extend(Book book) {\n    for (Loan loan : loans)\n      if (loan.isFor(book)) {\n        if (book.isWanted()) throw new IllegalStateException(\"somebody waits\");\n        loan.extend();\n        return loan.getDueDay();\n      }\n    throw new IllegalStateException(\"book was not issued\");\n  }\n\n  public void reserve(Book book, Member member) {"
    ],
    [
     "  public void addWaiting(",
     "  public boolean isWanted() { return !waiting.isEmpty(); }\n\n  public void addWaiting("
    ],
    [
     "  private int dueDay;",
     "  private int dueDay;\n  private boolean longer = false;"
    ],
    [
     "  public int getDueDay()",
     "  public void extend() {\n    if (longer) throw new IllegalStateException(\"only once\");\n    longer = true;\n    dueDay += 7;\n  }\n\n  public int getDueDay()"
    ]
   ],
   "test": [
    [
     "test \"The first in the line",
     "test \"Seven days longer, once\" : R7 {\n  Desk desk = new Desk();\n  Book book = new Book(\"A\");\n  desk.issue(book, new Member(\"Asha\"), 1);\n  check desk.extend(book) == 22;\n  fails desk.extend(book);\n}\n\ntest \"Not longer if somebody waits\" : R7 {\n  Desk desk = new Desk();\n  Book book = new Book(\"A\");\n  fails desk.extend(book);\n  desk.issue(book, new Member(\"Asha\"), 1);\n  desk.reserve(book, new Member(\"Ravi\"));\n  fails desk.extend(book);\n}\n\ntest \"The first in the line"
    ]
   ]
  },
  "needs": [
   "R7"
  ],
  "hidden": "test \"Longer\" {\n  Desk desk = new Desk();\n  Book a = new Book(\"A\"), b = new Book(\"B\");\n  Member asha = new Member(\"Asha\");\n  desk.issue(a, asha, 1);\n  desk.issue(b, asha, 3);\n  check desk.extend(b) == 24;\n  fails desk.extend(b);\n  check desk.takeBack(b, 24) == 0;\n  desk.reserve(a, new Member(\"Ravi\"));\n  fails desk.extend(a);\n  check desk.takeBack(a, 16) == 2;\n}"
 },
 {
  "id": "fifty-notes",
  "group": "The customer wants a change",
  "name": "Notes of 50 rupees",
  "page": "project",
  "base": "cash",
  "task": "The bank writes: \"Our machines now have notes of 50 rupees.\" Amounts in steps of 50 must be possible. Which tests are now wrong although the code is right?",
  "change": "R3",
  "start": {},
  "answer": {
   "req": [
    [
     "steps of 100 rupees",
     "steps of 50 rupees"
    ]
   ],
   "use": [
    [
     "not a multiple of 100",
     "not a multiple of 50"
    ]
   ],
   "code": [
    [
     "amount % 100 != 0",
     "amount % 50 != 0"
    ],
    [
     "\"steps of 100\"",
     "\"steps of 50\""
    ]
   ],
   "test": [
    [
     "\"Only steps of 100\"",
     "\"Only steps of 50\""
    ],
    [
     "  fails m.takeOut(250);",
     "  m.takeOut(250);\n  fails m.takeOut(225);"
    ]
   ]
  },
  "says": {
   "req": {
    "re": "\\b50 rupees",
    "f": ""
   }
  },
  "hidden": "test \"Fifties\" {\n  Machine m = new Machine();\n  m.fill(5000);\n  Account a = new Account(\"1\", 3000);\n  m.insert(a);\n  m.typePin(\"1\");\n  m.takeOut(50);\n  m.takeOut(150);\n  fails m.takeOut(30);\n  fails m.takeOut(0);\n  fails m.takeOut(-50);\n  check a.getBalance() == 2800;\n}"
 },
 {
  "id": "new-pin",
  "group": "The customer wants a change",
  "name": "Change the PIN at the machine",
  "page": "project",
  "base": "cash",
  "task": "New wish: \"A customer who is logged in can choose a new PIN of exactly 4 characters.\" Add changePin(pin) to Machine and carry it through all parts.",
  "change": "R1",
  "start": {},
  "answer": {
   "req": [
    [
     "N1 quality",
     "R8 should: A customer who is logged in can choose a new PIN of exactly 4 characters.\nN1 quality"
    ]
   ],
   "use": [
    [
     "Fill the machine : R7",
     "Change the PIN : R8\n  by Customer\n  includes Log in\n  1. The customer types the new PIN.\n  2. The account keeps it.\n  1a. The PIN has not 4 characters: the machine refuses.\n\nFill the machine : R7"
    ]
   ],
   "cls": [
    [
     "  + eject() : void",
     "  + changePin(pin) : void\n  + eject() : void"
    ],
    [
     "  + newDay() : void",
     "  + setPin(text) : void\n  + newDay() : void"
    ]
   ],
   "seq": [
    [
     "sequence Fill the machine",
     "sequence Change the PIN\nCustomer -> Machine : changePin(pin)\nMachine -> Account : setPin(text)\n\nsequence Fill the machine"
    ]
   ],
   "sta": [
    [
     "Serving -> Waiting : eject",
     "Serving -> Serving : changePin\nServing -> Waiting : eject"
    ]
   ],
   "code": [
    [
     "  public void eject() {",
     "  public void changePin(String pin) {\n    if (!open) throw new IllegalStateException(\"log in first\");\n    account.setPin(pin);\n  }\n\n  public void eject() {"
    ],
    [
     "  public void newDay()",
     "  public void setPin(String text) {\n    if (text.length() != 4) throw new IllegalArgumentException(\"4 characters\");\n    pin = text;\n  }\n\n  public void newDay()"
    ]
   ],
   "test": [
    [
     "test \"The operator fills",
     "test \"A new PIN\" : R8 {\n  Machine m = new Machine();\n  Account a = new Account(\"1234\", 0);\n  m.insert(a);\n  fails m.changePin(\"9999\");\n  m.typePin(\"1234\");\n  fails m.changePin(\"12345\");\n  m.changePin(\"9999\");\n  check a.isPin(\"9999\");\n  check a.isPin(\"1234\") == false;\n}\n\ntest \"The operator fills"
    ]
   ]
  },
  "needs": [
   "R8"
  ],
  "hidden": "test \"PIN\" {\n  Machine m = new Machine();\n  Account a = new Account(\"1234\", 500);\n  m.insert(a);\n  fails m.changePin(\"7777\");\n  m.typePin(\"1234\");\n  fails m.changePin(\"77\");\n  fails m.changePin(\"77777\");\n  m.changePin(\"7777\");\n  m.eject();\n  m.insert(a);\n  check m.typePin(\"1234\") == false;\n  check m.typePin(\"7777\");\n}"
 },
 {
  "id": "buses",
  "group": "The customer wants a change",
  "name": "Buses arrive",
  "page": "project",
  "base": "parking",
  "task": "The owner has bought the ground next door: \"Buses can park too, for 120 rupees an hour. The lot gets a third number for them.\" So: new Lot(cars, motorcycles, buses). How much old code must change if the design is good?",
  "change": "R1",
  "start": {},
  "answer": {
   "req": [
    [
     "R5 must",
     "R7 must: A bus pays 120 rupees for each started hour.\nR5 must"
    ]
   ],
   "use": [
    [
     "Drive out : R3, R4, R5",
     "Drive out : R3, R4, R5, R7"
    ]
   ],
   "cls": [
    [
     "class Motorcycle",
     "class Bus\n  + pricePerHour() : int\n  + kind() : String\n\nclass Motorcycle"
    ],
    [
     "Car --|> Vehicle",
     "Car --|> Vehicle\nBus --|> Vehicle"
    ]
   ],
   "code": [
    [
     "class Motorcycle extends",
     "class Bus extends Vehicle {\n  public Bus(String number) { super(number); }\n\n  public int pricePerHour() { return 120; }\n\n  public String kind() { return \"bus\"; }\n}\n\nclass Motorcycle extends"
    ],
    [
     "public Lot(int cars, int motorcycles) {",
     "public Lot(int cars, int motorcycles, int buses) {\n    places.put(\"bus\", buses);"
    ]
   ],
   "test": [
    [
     "new Lot(1, 1)",
     "new Lot(1, 1, 0)"
    ],
    [
     "new Lot(1, 5)",
     "new Lot(1, 5, 0)"
    ],
    [
     "new Lot(2, 0)",
     "new Lot(2, 0, 0)",
     "all"
    ],
    [
     "new Lot(0, 1)",
     "new Lot(0, 1, 0)"
    ],
    [
     "new Lot(2, 1)",
     "new Lot(2, 1, 0)"
    ],
    [
     "test \"Ten minutes",
     "test \"A bus for one hour\" : R7 {\n  Lot lot = new Lot(0, 0, 1);\n  Ticket t = lot.driveIn(new Bus(\"MP20 9\"), 0);\n  check lot.driveOut(t, 60) == 120;\n}\n\ntest \"Ten minutes"
    ]
   ]
  },
  "needs": [
   "R7"
  ],
  "hidden": "test \"Bus\" {\n  Lot lot = new Lot(0, 0, 1);\n  Ticket t = lot.driveIn(new Bus(\"MP20 9\"), 0);\n  check lot.driveIn(new Bus(\"MP20 8\"), 5) == null;\n  check lot.driveOut(t, 61) == 240;\n  check lot.driveIn(new Bus(\"MP20 8\"), 70) != null;\n  check lot.driveIn(new Car(\"MP20 7\"), 70) == null;\n}"
 },
 {
  "id": "night-price",
  "group": "The customer wants a change",
  "name": "At most five hours are paid",
  "page": "project",
  "base": "parking",
  "task": "The town decides: \"Nobody pays more than 5 hours for one stay.\" Add it as R7. Which single method must change?",
  "change": "R3",
  "start": {},
  "answer": {
   "req": [
    [
     "N1 quality",
     "R7 must: For one stay at most 5 hours are paid.\nN1 quality"
    ]
   ],
   "use": [
    [
     "Drive out : R3, R4, R5",
     "Drive out : R3, R4, R5, R7"
    ]
   ],
   "code": [
    [
     "int hours = (minutes + 59) / 60;",
     "int hours = Math.min((minutes + 59) / 60, 5);"
    ]
   ],
   "test": [
    [
     "test \"Ten minutes",
     "test \"Never more than five hours\" : R7 {\n  Lot lot = new Lot(2, 0);\n  Ticket a = lot.driveIn(new Car(\"MP20 1\"), 0);\n  Ticket b = lot.driveIn(new Car(\"MP20 2\"), 0);\n  check lot.driveOut(a, 240) == 160;\n  check lot.driveOut(b, 301) == 200;\n}\n\ntest \"Ten minutes"
    ]
   ]
  },
  "needs": [
   "R7"
  ],
  "hidden": "test \"Limit\" {\n  Ticket c = new Ticket(new Car(\"1\"), 0), m = new Ticket(new Motorcycle(\"2\"), 0);\n  check c.price(240) == 160;\n  check c.price(300) == 200;\n  check c.price(301) == 200;\n  check c.price(3000) == 200;\n  check m.price(3000) == 50;\n  check c.price(10) == 0;\n}"
 },
 {
  "id": "discount",
  "group": "The customer wants a change",
  "name": "A bigger discount for bigger orders",
  "page": "project",
  "base": "canteen",
  "task": "The canteen wants: \"From 500 rupees on 20 percent less, not only 10.\" The discount from 200 rupees stays as it is.",
  "change": "R3",
  "start": {},
  "answer": {
   "req": [
    [
     "R4 must",
     "R7 must: From 500 rupees on the student pays 20 percent less.\nR4 must"
    ]
   ],
   "use": [
    [
     "Order food : R1, R2, R3, R6",
     "Order food : R1, R2, R3, R6, R7"
    ]
   ],
   "code": [
    [
     "    if (sum >= 200) sum = sum - sum / 10;",
     "    if (sum >= 500) sum = sum - sum / 5;\n    else if (sum >= 200) sum = sum - sum / 10;"
    ]
   ],
   "test": [
    [
     "test \"The cook accepts and",
     "test \"20 percent from 500 rupees on\" : R7 {\n  Order o = new Order();\n  o.add(new Dish(\"Party thali\", 499, 9));\n  check o.sum() == 450;\n  Order p = new Order();\n  p.add(new Dish(\"Party thali\", 500, 9));\n  check p.sum() == 400;\n}\n\ntest \"The cook accepts and"
    ]
   ]
  },
  "needs": [
   "R7"
  ],
  "hidden": "test \"Steps\" {\n  int[] price = {199, 200, 490, 500, 1000};\n  int[] pay = {199, 180, 441, 400, 800};\n  for (int i = 0; i < 5; i++) {\n    Order o = new Order();\n    o.add(new Dish(\"X\", price[i], 1));\n    check o.sum() == pay[i];\n  }\n}"
 },
 {
  "id": "vague-one",
  "group": "Say it so that it can be tested",
  "name": "Fast, easy and many",
  "page": "project",
  "base": null,
  "task": "These four requirements sound fine, but no tester could say whether they are fulfilled. Rewrite them. Keep the numbers R1 to N3.",
  "open": "req",
  "only": [
   "req"
  ],
  "start": {
   "req": "R1 must: The system sends some messages to the student.\nN1 quality: The page loads fast.\nN2 quality: The app is easy to use.\nN3 quality: Many users can work at once.\n"
  },
  "answer": {
   "req": "R1 must: The system sends the student a message 2 days before the due day.\nN1 quality: The page is complete within 2 seconds.\nN2 quality: A new student can order a dish within 3 minutes without help.\nN3 quality: 500 users can work at once.\n"
  },
  "needs": [
   "R1",
   "N1",
   "N2",
   "N3"
  ],
  "hint": "Ask of each word: how would I measure it?"
 },
 {
  "id": "kinds",
  "group": "Say it so that it can be tested",
  "name": "What the system does, and how well",
  "page": "project",
  "base": null,
  "task": "Write the requirements of a hostel gate register from this statement: \"A guard notes when a student leaves and comes back. After 9 pm the warden gets a message for each student who is still outside. The register must answer quickly and may never lose an entry.\" Write at least 3 that say what the system does (R) and 2 that say how well (N). Every word must be testable.",
  "open": "req",
  "only": [
   "req"
  ],
  "start": {
   "req": "# R1 must: ...\n# N1 quality: ...\n"
  },
  "answer": {
   "req": "R1 must: The guard can note the time when a student leaves.\nR2 must: The guard can note the time when a student comes back.\nR3 must: At 9 pm the warden gets a message for each student who is outside.\nN1 quality: An entry is saved within 1 second.\nN2 quality: After a power cut no entry older than 5 seconds is lost.\n"
  },
  "count": {
   "R": 3,
   "N": 2
  },
  "hint": "N stands for quality. \"Quickly\" needs seconds, and \"never lose\" needs a situation: a power cut, a full disk."
 },
 {
  "id": "split",
  "group": "Say it so that it can be tested",
  "name": "Two wishes in one sentence",
  "page": "project",
  "base": null,
  "task": "If one half of a requirement works and the other doesn't, is it finished? Split the sentences, so that each requirement holds one thing. You should end with at least 5.",
  "open": "req",
  "only": [
   "req"
  ],
  "start": {
   "req": "R1 must: The librarian can add a book and can remove a book.\nR2 must: A member must have a card and must show it at the desk.\nR3 must: The system prints a receipt for each fine.\n"
  },
  "answer": {
   "req": "R1 must: The librarian can add a book.\nR2 must: The librarian can remove a book.\nR3 must: A member must have a card.\nR4 must: A member must show the card at the desk.\nR5 must: The system prints a receipt for each fine.\n"
  },
  "count": {
   "R": 5,
   "N": 0
  },
  "noHints": true,
  "hint": "The word \"and\" often joins two requirements."
 },
 {
  "id": "draw-use",
  "group": "Draw it yourself",
  "name": "Use cases from a statement",
  "page": "project",
  "base": "parking",
  "task": "Read the statement of the parking lot and write its use cases with actors. Every requirement R1 to R6 needs at least one use case, and every use case needs an actor and steps.",
  "open": "use",
  "start": {
   "use": "system Parking lot\n",
   "seq": ""
  },
  "answer": {
   "use": "base"
  },
  "ignore": [
   "no-seq"
  ],
  "least": {
   "use": 3,
   "steps": 2
  },
  "hint": "Who stands outside the system and wants something from it? The gate is part of the system, so it is no actor."
 },
 {
  "id": "draw-class",
  "group": "Draw it yourself",
  "name": "The class diagram of finished code",
  "page": "project",
  "base": "canteen",
  "task": "Here the code came first. Draw its class diagram: classes, attributes, methods and the lines between them. Methods that are private may be left out.",
  "open": "cls",
  "start": {
   "cls": "class Dish\n"
  },
  "answer": {
   "cls": "base"
  },
  "same": [
   "code"
  ],
  "hint": "Loose ends lists what is still missing. An order holds many dishes, but a dish can exist without an order: that is an aggregation, o--."
 },
 {
  "id": "draw-seq",
  "group": "Draw it yourself",
  "name": "Who calls whom?",
  "page": "project",
  "base": "library",
  "task": "Draw the sequence of \"Take back a book\" for a book that is late. Begin with the librarian. At least 5 messages.",
  "open": "seq",
  "start": {
   "seq": "keep"
  },
  "custom": "seq",
  "answer": {
   "seq": "base"
  },
  "same": [
   "code",
   "cls"
  ],
  "least": {
   "messages": 5
  },
  "hint": "Read Desk.takeBack() line by line. Every call to another object is one arrow."
 },
 {
  "id": "draw-states",
  "group": "Draw it yourself",
  "name": "The life of an order",
  "page": "project",
  "base": "canteen",
  "task": "Draw the states of the order. Use the methods of the class Order as events. All five states of the code must occur, and the order must have a start and an end.",
  "open": "sta",
  "start": {
   "sta": "states Order\n"
  },
  "answer": {
   "sta": "base"
  },
  "same": [
   "code"
  ],
  "states": [
   "Open",
   "Sent",
   "Accepted",
   "Ready",
   "Cancelled"
  ],
  "hint": "Which method changes the attribute state, and from which states is it allowed?"
 },
 {
  "id": "draw-dfd",
  "group": "Draw it yourself",
  "name": "From level 0 to level 1",
  "page": "project",
  "base": "cash",
  "task": "Level 0 is finished. Open the process and draw level 1 with at least 2 processes and 1 store. At the border the same data must flow.",
  "open": "dfd",
  "custom": "dfd1",
  "start": {
   "dfd": "keep"
  },
  "answer": {
   "dfd": "base"
  },
  "least": {
   "processes": 2,
   "stores": 1
  },
  "hint": "First copy the flows from and to the externals, and give each one a process. Then ask what each process must look up or keep."
 },
 {
  "id": "cover-grade",
  "group": "Test every way",
  "name": "Every branch of a grade",
  "page": "code",
  "code": "char grade(int marks) {\n  if (marks < 0 || marks > 100)\n    throw new IllegalArgumentException(\"marks\");\n  if (marks >= 75) return 'A';\n  if (marks >= 60) return 'B';\n  if (marks >= 40) return 'C';\n  return 'F';\n}\n",
  "task": "Write tests until every branch is taken. The rule: from 75 marks an A, from 60 a B, from 40 a C, below that an F. Other numbers are refused.",
  "goal": "branch",
  "tests": "grade(80) == 'A'\n",
  "answer": "grade(80) == 'A'\ngrade(65) == 'B'\ngrade(45) == 'C'\ngrade(10) == 'F'\ngrade(-1) fails\n",
  "hint": "The tab Coverage shows which branch is still open."
 },
 {
  "id": "cover-conditions",
  "group": "Test every way",
  "name": "Every simple condition",
  "page": "code",
  "code": "boolean leap(int year) {\n  return year % 4 == 0 && year % 100 != 0 || year % 400 == 0;\n}\n",
  "task": "There is no branch here, only one line. One test runs it completely and proves nothing. Write tests in which each of the three conditions is true once and false once.",
  "goal": "condition",
  "tests": "leap(2024) == true\n",
  "answer": "leap(2024) == true\nleap(2023) == false\nleap(1900) == false\nleap(2000) == true\n",
  "hint": "The years 1900 and 2000 are the interesting ones."
 },
 {
  "id": "cover-loop",
  "group": "Test every way",
  "name": "No time, one time, many times",
  "page": "code",
  "code": "int longestRun(int[] a) {\n  int best = 0, run = 0;\n  for (int i = 0; i < a.length; i++) {\n    if (i > 0 && a[i] == a[i - 1]) run++;\n    else run = 1;\n    if (run > best) best = run;\n  }\n  return best;\n}\n",
  "task": "The function finds the longest run of equal numbers. Write tests for all branches and all conditions. One of them should use an empty array.",
  "goal": "condition",
  "tests": "",
  "needs": "{}",
  "answer": "longestRun({}) == 0\nlongestRun({5}) == 1\nlongestRun({1, 2, 2, 2, 3}) == 3\n",
  "hint": "An array is written like {1, 2, 2}."
 },
 {
  "id": "dead-branch",
  "group": "Test every way",
  "name": "The branch that nobody can reach",
  "page": "code",
  "code": "int price(int age) {\n  if (age < 0) return -1;\n  if (age < 6) return 0;\n  if (age < 18) return 50;\n  if (age >= 18 && age < 60) return 100;\n  if (age < 60) return 80;\n  return 60;\n}\n",
  "task": "With this code no set of tests can take every branch. Find the line that can never run, remove it, and then reach every branch.",
  "goal": "branch",
  "edit": true,
  "tests": "price(30) == 100\n",
  "answer": "price(-5) == -1\nprice(3) == 0\nprice(10) == 50\nprice(30) == 100\nprice(70) == 60\n",
  "codeAnswer": [
   [
    "  if (age < 60) return 80;\n",
    ""
   ]
  ],
  "same": true,
  "hint": "Which ages are left when the line with 80 is reached?"
 },
 {
  "id": "kill-discount",
  "group": "Catch the mistake",
  "name": "Tests that notice a small mistake",
  "page": "code",
  "code": "int pay(int sum, boolean member) {\n  int off = 0;\n  if (sum >= 1000) off = 10;\n  if (member) off += 5;\n  return sum - sum * off / 100;\n}\n",
  "task": "The page changes one sign or one number of the code at a time. Each changed copy is called a mutant. Your tests must notice every one of them.",
  "goal": "mutants",
  "tests": "pay(2000, true) == 1700\npay(500, false) == 500\n",
  "answer": "pay(2000, true) == 1700\npay(500, false) == 500\npay(1000, false) == 900\npay(999, false) == 999\npay(500, true) == 475\n",
  "hint": "A mutant that changes >= to > is only noticed exactly at the border."
 },
 {
  "id": "kill-triangle",
  "group": "Catch the mistake",
  "name": "The triangle",
  "page": "code",
  "code": "String triangle(int a, int b, int c) {\n  if (a <= 0 || b <= 0 || c <= 0) return \"none\";\n  if (a + b <= c || a + c <= b || b + c <= a) return \"none\";\n  if (a == b && b == c) return \"equilateral\";\n  if (a == b || b == c || a == c) return \"isosceles\";\n  return \"scalene\";\n}\n",
  "task": "The most famous example in the books on testing. Most people write 5 or 6 tests and think that is enough. Kill at least 85 percent of the mutants.",
  "goal": "mutants",
  "share": 0.85,
  "tests": "triangle(3, 4, 5) == \"scalene\"\n",
  "answer": "triangle(3, 4, 5) == \"scalene\"\ntriangle(4, 4, 4) == \"equilateral\"\ntriangle(4, 4, 6) == \"isosceles\"\ntriangle(6, 4, 4) == \"isosceles\"\ntriangle(4, 6, 4) == \"isosceles\"\ntriangle(1, 2, 3) == \"none\"\ntriangle(1, 3, 2) == \"none\"\ntriangle(3, 1, 2) == \"none\"\ntriangle(1, 2, 9) == \"none\"\ntriangle(1, 9, 2) == \"none\"\ntriangle(9, 1, 2) == \"none\"\ntriangle(0, 4, 4) == \"none\"\ntriangle(4, 0, 4) == \"none\"\ntriangle(4, 4, 0) == \"none\"\ntriangle(1, 1, 1) == \"equilateral\"\ntriangle(2, 3, 4) == \"scalene\"\n",
  "hint": "Every condition appears three times, once for each side. So your tests need three versions as well."
 },
 {
  "id": "find-days",
  "group": "Catch the mistake",
  "name": "Find the mistake: days of a month",
  "page": "code",
  "code": "int days(int month, int year) {\n  if (month < 1 || month > 12)\n    throw new IllegalArgumentException(\"month\");\n  if (month == 2)\n    return year % 4 == 0 ? 29 : 28;\n  if (month == 4 || month == 6 || month == 9 || month == 11) return 30;\n  return 31;\n}\n",
  "task": "The rule: a year is a leap year if it can be divided by 4, but not by 100, unless by 400. Write a right test that this code fails. Then repair the code.",
  "goal": "repair",
  "edit": true,
  "tests": "days(2, 2024) == 29\ndays(1, 2023) == 31\n",
  "answer": "days(2, 2024) == 29\ndays(1, 2023) == 31\ndays(2, 1900) == 28\ndays(2, 2000) == 29\n",
  "codeAnswer": [
   [
    "year % 4 == 0 ? 29 : 28",
    "year % 4 == 0 && year % 100 != 0 || year % 400 == 0 ? 29 : 28"
   ]
  ],
  "right": "int days(int month, int year) {\n  if (month < 1 || month > 12) throw new IllegalArgumentException(\"month\");\n  if (month == 2) return year % 4 == 0 && year % 100 != 0 || year % 400 == 0 ? 29 : 28;\n  return month == 4 || month == 6 || month == 9 || month == 11 ? 30 : 31;\n}\n",
  "hint": "The two tests that are there both pass. Try a year that ends with 00."
 },
 {
  "id": "find-search",
  "group": "Catch the mistake",
  "name": "Find the mistake: binary search",
  "page": "code",
  "code": "int find(int[] a, int x) {\n  int lo = 0, hi = a.length - 1;\n  while (lo < hi) {\n    int mid = (lo + hi) / 2;\n    if (a[mid] == x) return mid;\n    if (a[mid] < x) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}\n",
  "task": "The array is sorted and has no value twice. The function gives the place of x, or -1. Every branch is covered by the tests, and still there is a mistake. Write a test that finds it, then repair the code.",
  "goal": "repair",
  "edit": true,
  "tests": "find({1, 3, 5}, 3) == 1\nfind({1, 3, 5, 7, 9}, 1) == 0\nfind({1, 3, 5, 7, 9}, 7) == 3\nfind({1, 3}, 9) == -1\nfind({}, 1) == -1\n",
  "sorted": true,
  "answer": "find({1, 3, 5}, 3) == 1\nfind({5}, 5) == 0\nfind({1, 3, 5}, 5) == 2\n",
  "codeAnswer": [
   [
    "while (lo < hi)",
    "while (lo <= hi)"
   ]
  ],
  "right": "int find(int[] a, int x) {\n  for (int i = 0; i < a.length; i++) if (a[i] == x) return i;\n  return -1;\n}\n",
  "hint": "What does the loop do when only one place is left?"
 },
 {
  "id": "count-simple",
  "group": "Count it",
  "name": "Complexity, paths and tests",
  "page": "code",
  "code": "int max3(int a, int b, int c) {\n  int m = a;\n  if (b > m) m = b;\n  if (c > m) m = c;\n  return m;\n}\n",
  "task": "Look at the code only, not at the other tabs. Then answer.",
  "goal": "numbers",
  "ask": [
   [
    "Cyclomatic complexity V(G)",
    3,
    "Two decisions + 1."
   ],
   [
    "Decisions in the graph",
    2,
    "Two ifs."
   ],
   [
    "How many tests take every branch, at least? ",
    2,
    "One test can take both \"yes\" ways, such as 1, 2, 3. A second one takes both \"no\" ways, such as 3, 2, 1. So the number of basis paths, 3, is an upper limit and not the minimum."
   ]
  ],
  "tests": ""
 },
 {
  "id": "count-loop",
  "group": "Count it",
  "name": "A loop with a decision",
  "page": "code",
  "code": "int countPrimes(int n) {\n  int k = 0;\n  for (int i = 2; i <= n; i++) {\n    boolean prime = true;\n    for (int j = 2; j * j <= i; j++) {\n      if (i % j == 0) {\n        prime = false;\n        break;\n      }\n    }\n    if (prime) k++;\n  }\n  return k;\n}\n",
  "task": "Count without looking at the graph.",
  "goal": "numbers",
  "ask": [
   [
    "Cyclomatic complexity V(G)",
    5,
    "Two loops and two ifs make 4 decisions, + 1."
   ],
   [
    "Number of independent paths in a basis",
    5,
    "The basis has exactly V(G) paths."
   ],
   [
    "Deepest nesting",
    3,
    "for, for, if."
   ]
  ],
  "tests": ""
 },
 {
  "id": "count-extended",
  "group": "Count it",
  "name": "One if, two answers",
  "page": "code",
  "code": "boolean mayDrive(int age, boolean licence, boolean ill) {\n  if (age >= 18 && licence && !ill)\n    return true;\n  return false;\n}\n",
  "task": "Books count differently. Some count one for each if. Others also count each && and ||, because each of them is a decision of its own. Give both numbers.",
  "goal": "numbers",
  "ask": [
   [
    "V(G) if each if counts once",
    2,
    "One if, + 1."
   ],
   [
    "V(G) if && and || count too",
    4,
    "One if and two &&, + 1. Many tools, SonarQube among them, count like this."
   ],
   [
    "Tests for full condition coverage, where each condition is true and false once (Java stops early!)",
    4,
    "Java doesn't look at licence if age is too small. So each \"false\" needs its own test: 3 tests, and one in which all are true."
   ]
  ],
  "tests": ""
 },
 {
  "id": "flatten",
  "group": "Make it simpler",
  "name": "A staircase of ifs",
  "page": "code",
  "code": "int fare(int age, boolean student, int km) {\n  int f;\n  if (km > 0) {\n    if (age >= 5) {\n      if (age < 60) {\n        if (student) {\n          f = km;\n        } else {\n          f = km * 2;\n        }\n      } else {\n        f = km;\n      }\n    } else {\n      f = 0;\n    }\n  } else {\n    f = 0;\n  }\n  return f;\n}\n",
  "task": "The code is right, but hard to read. Rewrite it so that ifs are nested at most one deep. The results must stay the same for every input.",
  "goal": "simplify",
  "edit": true,
  "deep": 1,
  "tests": "fare(30, false, 10) == 20\nfare(30, true, 10) == 10\nfare(70, false, 10) == 10\nfare(3, false, 10) == 0\nfare(30, false, 0) == 0\n",
  "codeAnswer": "int fare(int age, boolean student, int km) {\n  if (km <= 0 || age < 5) return 0;\n  if (student || age >= 60) return km;\n  return km * 2;\n}\n",
  "hint": "Return early. First the special cases, then the normal one."
 },
 {
  "id": "twice",
  "group": "Make it simpler",
  "name": "The same three lines again and again",
  "page": "code",
  "code": "int total(int a, int b, int c) {\n  int sum = 0;\n  if (a > 100) sum += a - a / 10;\n  else if (a > 0) sum += a;\n  if (b > 100) sum += b - b / 10;\n  else if (b > 0) sum += b;\n  if (c > 100) sum += c - c / 10;\n  else if (c > 0) sum += c;\n  return sum;\n}\n",
  "task": "The complexity is 7. Take out what is written three times, so that no function has more than 3. The results must stay the same.",
  "goal": "simplify",
  "edit": true,
  "max": 3,
  "main": "total",
  "tests": "total(200, 50, -5) == 230\ntotal(100, 101, 0) == 191\n",
  "codeAnswer": "int one(int x) {\n  if (x > 100) return x - x / 10;\n  if (x > 0) return x;\n  return 0;\n}\n\nint total(int a, int b, int c) {\n  return one(a) + one(b) + one(c);\n}\n",
  "hint": "Write a second function for one price. The main function must come last or keep its name."
 }
].map(R);
