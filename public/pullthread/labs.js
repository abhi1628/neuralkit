// Made by build.mjs: the list of the exercises for the website
export const labs = [
 {
  "id": "ghost-message",
  "group": "Find the loose end",
  "name": "A message nobody can receive",
  "note": "Somebody has changed one drawing. Now one object gets a message that its class doesn't know."
 },
 {
  "id": "wrong-order",
  "group": "Find the loose end",
  "name": "Right messages, wrong order",
  "note": "Every message in the drawing of \"Log in\" exists in the code. Still, the program never runs like this."
 },
 {
  "id": "forgotten-test",
  "group": "Find the loose end",
  "name": "Promised, written, never tested",
  "note": "All tests pass. Still, one promise to the customer is not proven by any of them."
 },
 {
  "id": "gold",
  "group": "Find the loose end",
  "name": "Work that nobody ordered",
  "note": "A developer has added something nice that nobody asked for. Remove it from every part of the project."
 },
 {
  "id": "balance",
  "group": "Find the loose end",
  "name": "The levels don't match",
  "note": "The data flow diagrams of level 0 and level 1 show the same system. At its border they must show the same data."
 },
 {
  "id": "black-hole",
  "group": "Find the loose end",
  "name": "A black hole and a miracle",
  "note": "In level 1 one process swallows data and gives nothing back, and data walks from one place to another by itself."
 },
 {
  "id": "two-worlds",
  "group": "Find the loose end",
  "name": "The drawing and the code have drifted apart",
  "note": "After some weeks of work the class diagram is no longer right. The code is correct and all tests pass."
 },
 {
  "id": "no-way",
  "group": "Find the loose end",
  "name": "A state that is never reached",
  "note": "The state diagram of the book has a mistake: a book can never be reserved. Correct it."
 },
 {
  "id": "broken-promise",
  "group": "Find the loose end",
  "name": "One test is red",
  "note": "A test fails. Decide first what is wrong: the requirement, the test or the code."
 },
 {
  "id": "dead-method",
  "group": "Find the loose end",
  "name": "Code that no test has ever run",
  "note": "One method was written and drawn, but nobody has ever run it. There is a mistake in it."
 },
 {
  "id": "parent",
  "group": "Find the loose end",
  "name": "Who is a kind of whom?",
  "note": "The arrows of inheritance in the class diagram are drawn the wrong way round."
 },
 {
  "id": "five-books",
  "group": "The customer wants a change",
  "name": "Five books instead of three",
  "note": "The librarian writes: \"From today a member can keep 5 books, not 3.\" Change the requirement and everything that hangs on it."
 },
 {
  "id": "holiday-fine",
  "group": "The customer wants a change",
  "name": "The fine has an upper limit",
  "note": "The college says: \"For one book nobody pays more than 50 rupees.\" Add the requirement as R7 and carry it through the project."
 },
 {
  "id": "extend-loan",
  "group": "The customer wants a change",
  "name": "Keep the book longer",
  "note": "The students ask: \"Let us keep a book 7 days longer, once, if nobody waits for it.\""
 },
 {
  "id": "fifty-notes",
  "group": "The customer wants a change",
  "name": "Notes of 50 rupees",
  "note": "The bank writes: \"Our machines now have notes of 50 rupees.\" Amounts in steps of 50 must be possible."
 },
 {
  "id": "new-pin",
  "group": "The customer wants a change",
  "name": "Change the PIN at the machine",
  "note": "New wish: \"A customer who is logged in can choose a new PIN of exactly 4 characters.\""
 },
 {
  "id": "buses",
  "group": "The customer wants a change",
  "name": "Buses arrive",
  "note": "The owner has bought the ground next door: \"Buses can park too, for 120 rupees an hour. The lot gets a third number for them.\""
 },
 {
  "id": "night-price",
  "group": "The customer wants a change",
  "name": "At most five hours are paid",
  "note": "The town decides: \"Nobody pays more than 5 hours for one stay.\" Add it as R7."
 },
 {
  "id": "discount",
  "group": "The customer wants a change",
  "name": "A bigger discount for bigger orders",
  "note": "The canteen wants: \"From 500 rupees on 20 percent less, not only 10.\" The discount from 200 rupees stays as it is."
 },
 {
  "id": "vague-one",
  "group": "Say it so that it can be tested",
  "name": "Fast, easy and many",
  "note": "These four requirements sound fine, but no tester could say whether they are fulfilled."
 },
 {
  "id": "kinds",
  "group": "Say it so that it can be tested",
  "name": "What the system does, and how well",
  "note": "Write the requirements of a hostel gate register from this statement: \"A guard notes when a student leaves and comes back. After 9 pm the warden gets a message for each student who is still outside. The register must answer quickly and may never lose an entry.\""
 },
 {
  "id": "split",
  "group": "Say it so that it can be tested",
  "name": "Two wishes in one sentence",
  "note": "If one half of a requirement works and the other doesn't, is it finished? Split the sentences, so that each requirement holds one thing."
 },
 {
  "id": "draw-use",
  "group": "Draw it yourself",
  "name": "Use cases from a statement",
  "note": "Read the statement of the parking lot and write its use cases with actors. Every requirement R1 to R6 needs at least one use case, and every use case needs an actor and steps."
 },
 {
  "id": "draw-class",
  "group": "Draw it yourself",
  "name": "The class diagram of finished code",
  "note": "Here the code came first. Draw its class diagram: classes, attributes, methods and the lines between them."
 },
 {
  "id": "draw-seq",
  "group": "Draw it yourself",
  "name": "Who calls whom?",
  "note": "Draw the sequence of \"Take back a book\" for a book that is late. Begin with the librarian."
 },
 {
  "id": "draw-states",
  "group": "Draw it yourself",
  "name": "The life of an order",
  "note": "Draw the states of the order. Use the methods of the class Order as events. All five states of the code must occur, and the order must have a start and an end."
 },
 {
  "id": "draw-dfd",
  "group": "Draw it yourself",
  "name": "From level 0 to level 1",
  "note": "Level 0 is finished. Open the process and draw level 1 with at least 2 processes and 1 store."
 },
 {
  "id": "cover-grade",
  "group": "Test every way",
  "name": "Every branch of a grade",
  "note": "Write tests until every branch is taken. The rule: from 75 marks an A, from 60 a B, from 40 a C, below that an F."
 },
 {
  "id": "cover-conditions",
  "group": "Test every way",
  "name": "Every simple condition",
  "note": "There is no branch here, only one line. One test runs it completely and proves nothing."
 },
 {
  "id": "cover-loop",
  "group": "Test every way",
  "name": "No time, one time, many times",
  "note": "The function finds the longest run of equal numbers. Write tests for all branches and all conditions."
 },
 {
  "id": "dead-branch",
  "group": "Test every way",
  "name": "The branch that nobody can reach",
  "note": "With this code no set of tests can take every branch. Find the line that can never run, remove it, and then reach every branch."
 },
 {
  "id": "kill-discount",
  "group": "Catch the mistake",
  "name": "Tests that notice a small mistake",
  "note": "The page changes one sign or one number of the code at a time. Each changed copy is called a mutant."
 },
 {
  "id": "kill-triangle",
  "group": "Catch the mistake",
  "name": "The triangle",
  "note": "The most famous example in the books on testing. Most people write 5 or 6 tests and think that is enough."
 },
 {
  "id": "find-days",
  "group": "Catch the mistake",
  "name": "Find the mistake: days of a month",
  "note": "The rule: a year is a leap year if it can be divided by 4, but not by 100, unless by 400."
 },
 {
  "id": "find-search",
  "group": "Catch the mistake",
  "name": "Find the mistake: binary search",
  "note": "The array is sorted and has no value twice. The function gives the place of x, or -1."
 },
 {
  "id": "count-simple",
  "group": "Count it",
  "name": "Complexity, paths and tests",
  "note": "Look at the code only, not at the other tabs. Then answer."
 },
 {
  "id": "count-loop",
  "group": "Count it",
  "name": "A loop with a decision",
  "note": "Count without looking at the graph."
 },
 {
  "id": "count-extended",
  "group": "Count it",
  "name": "One if, two answers",
  "note": "Books count differently. Some count one for each if. Others also count each && and ||, because each of them is a decision of its own."
 },
 {
  "id": "flatten",
  "group": "Make it simpler",
  "name": "A staircase of ifs",
  "note": "The code is right, but hard to read. Rewrite it so that ifs are nested at most one deep."
 },
 {
  "id": "twice",
  "group": "Make it simpler",
  "name": "The same three lines again and again",
  "note": "The complexity is 7. Take out what is written three times, so that no function has more than 3."
 },
 {
  "id": "pat-strategy",
  "group": "Build a design pattern",
  "name": "Strategy: a new discount every month",
  "note": "Every new discount needs another if in Checkout. Make an interface Discount with int apply(int sum)."
 },
 {
  "id": "pat-observer",
  "group": "Build a design pattern",
  "name": "Observer: who wants to know?",
  "note": "Station knows the display and the alarm by name. A third listener would mean changing Station."
 },
 {
  "id": "pat-factory",
  "group": "Build a design pattern",
  "name": "Factory method: who says new?",
  "note": "Report decides itself which page it makes, so each new kind of report changes Report."
 },
 {
  "id": "pat-singleton",
  "group": "Build a design pattern",
  "name": "Singleton: only one counter",
  "note": "Two parts of the program each make their own Numbers, so two receipts get the same number."
 },
 {
  "id": "pat-adapter",
  "group": "Build a design pattern",
  "name": "Adapter: the plug doesn't fit",
  "note": "The shop works with the interface Payment: boolean pay(int rupees). The bank gives you the class OldBank, which counts in paise and answers with text."
 },
 {
  "id": "pat-decorator",
  "group": "Build a design pattern",
  "name": "Decorator: tea with everything",
  "note": "Every mix needs its own class: TeaWithMilk, TeaWithMilkAndSugar. With five extras there would be 32 classes."
 },
 {
  "id": "pat-state",
  "group": "Build a design pattern",
  "name": "State: the turnstile",
  "note": "A string says in which state the gate is, and every method asks for it again."
 },
 {
  "id": "pat-command",
  "group": "Build a design pattern",
  "name": "Command: undo",
  "note": "The calculator can't take a step back. Make an interface Command with int run(int value) and int undo(int value)."
 },
 {
  "id": "pat-composite",
  "group": "Build a design pattern",
  "name": "Composite: folders in folders",
  "note": "Folder has one list for files and one for folders, and size() treats them apart."
 },
 {
  "id": "pat-facade",
  "group": "Build a design pattern",
  "name": "Facade: one door",
  "note": "To book a trip, trip() must know four classes and the right order. Write a class TravelDesk with String book(int budget) that does all this."
 },
 {
  "id": "pat-template",
  "group": "Build a design pattern",
  "name": "Template method: the same steps, other details",
  "note": "TeaMaker and CoffeeMaker have the same four steps, and only two of them differ."
 }
];
