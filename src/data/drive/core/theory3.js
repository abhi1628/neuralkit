// src/data/drive/core/theory3.js: fixed questions on software engineering. The form is explained in theory1.js.
export const THEORY3 = String.raw`
## software-engineering
# se-verify-validate 1 pullthread
"Are we building the right product?" Which activity asks this?
= Validation
- Verification | It asks: are we building the product right, as it was specified?
- Compilation | It checks only the grammar of the code.
- Refactoring | It changes the inside of the code, not the question what is wanted.
e: Validation compares the product with what the customer needs. Verification compares it with the specification.
s: Validation: the right thing. Verification: the thing right.
n: Give an example of each. | A code review is verification. An acceptance test with the customer is validation.
# se-black-white 1 pullthread
A tester knows only the inputs and the expected outputs, not the code. What is this called?
= Black-box testing
- White-box testing | There the tester looks at the code and its paths.
- Unit testing | That tells how large the tested part is, not what the tester knows.
- Regression testing | That means running old tests again after a change.
e: Boundary values and equivalence classes are black-box methods. Statement and branch coverage are white-box methods.
s: Box closed: black. Box open: white.
n: Can 100% statement coverage miss a bug? | Yes. Each line ran, but perhaps not with the input that breaks it.
# se-regression 1 pullthread
A new feature is finished. All old tests are run once more. Why?
= To see whether old things still work
- To see whether the new feature works | For that new tests are needed.
- To measure the speed | That is a performance test.
- To let the customer accept the product | That is an acceptance test.
e: This is regression testing. It is repeated so often that it should run by itself.
s: Regression = stepping back.
n: Where is it usually started? | In a pipeline (CI), after each push or before each merge.
# se-agile-doc 2 pullthread
Which statement fits the Agile Manifesto?
= Software counts more than documents
- No documents are written | They are valued too, only less than working software.
- The plan must be followed exactly | Responding to change counts more than following a plan.
- The customer sees the product at the end | The customer works with the team all the time.
e: The four values say what counts more, not that the other side is worthless.
s: More of this, not none of that.
n: When is a plan-driven way better? | When the requirements are fixed and errors are dangerous, for example in medical devices.
# se-scrum-roles 1 pullthread
Who decides in Scrum which item of the product backlog comes first?
= The product owner
- The Scrum Master | He or she helps the team to work well and doesn't set the order.
- The developers | They decide how much they take into a sprint and how they do it.
- The project manager | Scrum has no such role.
e: The product owner answers for the value of the product and therefore orders the backlog.
s: What first: owner. How: developers.
n: What is the daily Scrum for? | The developers look at the way to the sprint goal and plan the next day. It takes at most 15 minutes.
# se-velocity 2 pullthread
Team A has a velocity of 40 points and team B of 25. What follows from that?
= Nothing, each team has its own scale
- Team A works harder | Points are not hours, and the scale is the team's own.
- Team B needs more people | More people can even slow a team down at first.
- Team A will finish first | It depends on how much each one has to do, in its own points.
e: Velocity helps one team to plan its own next sprint. It isn't made for comparing teams.
s: Points have no common unit.
n: What happens if velocity becomes a target? | The estimates grow, and the work stays the same.
# se-coupling 1 pullthread
What should a good design have?
= High cohesion and low coupling
- Low cohesion and high coupling | Then each module does a bit of everything, and each change spreads.
- High cohesion and high coupling | Strong ties between modules make changes hard.
- Low cohesion and low coupling | Then the modules are independent, but each one is a mix of unrelated things.
e: Cohesion: the things inside a module belong together. Coupling: how much modules depend on each other.
s: Together inside, free outside.
n: How do you notice high coupling? | One small change forces you to change many files.
# se-waterfall 1 pullthread
When does the waterfall model fit best?
= When the requirements hardly change
- When the customer is still trying out ideas | Then you want early versions and short rounds.
- When the product must be shown every two weeks | In waterfall the product is seen late.
- Never | For small, well-known tasks it can work.
e: Each phase is finished before the next begins. An error in the requirements is found late and is expensive.
s: Fixed target: waterfall. Moving target: iterations.
n: What is the V-model? | A waterfall in which each phase on the left has its test on the right.
# se-boundary 1 pullthread
A field accepts ages from 18 to 60. Which set of values is the best boundary test?
= 17, 18, 60, 61
- 20, 30, 40, 50 | All lie in the middle, where errors are rare.
- 18, 60 | It misses the values just outside.
- 0, 100 | They are far away and don't find an error such as > in place of >=.
e: Many errors are made at the edges, for example < written for <=.
s: Just inside, just outside.
n: And what are the equivalence classes here? | Below 18, from 18 to 60, above 60. One value of each is enough.
# se-stub-driver 2 pullthread
You test a module before the module that it calls is written. What do you write in its place?
= A stub
- A driver | A driver calls the module under test. It stands above it.
- A patch | That is a small correction.
- A build script | It puts the program together and doesn't act as a module.
e: A stub answers with fixed values. Top-down integration needs stubs, bottom-up integration needs drivers.
s: Stub: below. Driver: above.
n: What is a mock? | A stand-in that also checks whether it was called in the right way.
# se-requirement 1 pullthread
"95 of 100 searches must answer within 2 seconds." What kind of requirement is this?
= Non-functional
- Functional | A functional one says what the system does, such as "search by name".
- A design decision | It doesn't say how the speed is reached.
- A test case | A test can be made from it, but it is a requirement.
e: Speed, safety and ease of use are qualities. They are best written with a number, so that they can be tested.
s: What it does: functional. How well: non-functional.
n: What is wrong with "the system must be fast"? | Nobody can test it, because it has no number.
# se-brooks 2 pullthread
A project is late, and ten people are added near the end. What usually happens?
= It gets even later
- It finishes ten times faster | Work can't be divided without cost.
- Nothing changes | The old members lose time for explaining.
- The quality rises at once | New people make more errors at first.
e: This is Brooks's law. The new ones must be taught, and with n people there are n(n − 1)/2 ways to talk.
s: Nine mothers don't bear a child in one month.
n: What would you do instead? | Cut the scope with the customer, or move the date early and openly.
# se-git-merge 1
Two people change the same line on two branches. What does git merge do with it?
= It stops and asks you to decide
- It takes the newer change | Git doesn't look at the time of the change here.
- It keeps both lines without a word | It marks both and calls it a conflict.
- It deletes the line | It never removes a change without asking.
e: Git joins changes in different places by itself. Where both changed the same place, it reports a conflict.
s: Same place, two versions: you decide.
n: How do you have fewer conflicts? | Small changes, merged often.
# se-ci 1
What does continuous integration mean?
= Each change is merged early and tested
- The software is given to the customers every day | That is continuous deployment.
- All developers work on one computer | They share one repository, not one computer.
- Tests are run once before the release | Then errors of many weeks come together.
e: The earlier an error is found, the fewer changes can be its cause.
s: Small steps, tested each time.
n: What do you do when the build is broken? | Repair it first, before anything else is merged.
# se-uml-class 1 pullthread
In a UML class diagram, what does a line with a filled diamond at the class House mean, leading to Room?
= Composition: rooms don't exist without the house
- Aggregation: rooms can also exist without the house | That is an empty diamond.
- Inheritance: a room is a house | That is an empty triangle.
- A call from House to Room | Calls are shown in a sequence diagram.
e: The diamond stands at the whole. Filled means that the parts live and die with it.
s: Filled: belongs for life.
n: Give an example of aggregation. | A team and its players: if the team ends, the players still exist.
# se-tech-debt 1 pullthread
What is technical debt?
= Shortcuts that slow down later work
- Money that is owed to a software company | It is a picture, not real money.
- Code in an old language | Old code can be clean.
- The licence costs of the tools | They are ordinary costs.
e: You save time today and pay interest with each later change, until you clean up.
s: Borrowed time.
n: Is it always bad? | No. It can be right to meet a date, if it is written down and paid back.
`;
