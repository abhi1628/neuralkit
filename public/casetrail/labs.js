// Made by build.mjs from content/tasks.mjs. Edit that file, then run: node build.mjs
export const labs = [
 {
  "id": "read-map",
  "group": "First steps",
  "log": "hostel",
  "name": "Read your first process map",
  "note": "Ten repair complaints in a hostel. Find out what a case, an event and an activity are.",
  "asks": [
   {
    "q": "How many cases are in this log?",
    "kind": "n",
    "a": 10,
    "show": {
     "tab": "cases"
    },
    "why": "One complaint is one case. The strip above the map gives the number."
   },
   {
    "q": "An event is one row of the file. How many events are there?",
    "kind": "n",
    "a": 41,
    "show": {
     "tab": "cases"
    },
    "why": "Every step of every complaint is one row."
   },
   {
    "q": "How many complaints went straight from Report to Inspect?",
    "kind": "n",
    "a": 9,
    "show": {
     "edge": "0>1"
    },
    "why": "The number on a line says how often one step came directly after the other."
   },
   {
    "q": "Which step comes after Inspect most often?",
    "kind": "pick",
    "a": "Repair",
    "opts": [
     "Repair",
     "Order part",
     "Reject",
     "Close"
    ],
    "show": {
     "node": 1
    },
    "why": "Press a station to see where the cases go next."
   }
  ],
  "try": "Press the line from Inspect to Order part and read the two cases behind it.",
  "viva": [
   "What three things must every event log have?",
   "A case ID, an activity and a time. Everything else, such as the person or the amount, is extra."
  ]
 },
 {
  "id": "routes",
  "group": "First steps",
  "log": "hostel",
  "name": "Count the routes",
  "note": "Cases that do the same steps in the same order share a route. Another word for it is variant.",
  "asks": [
   {
    "q": "How many different routes are there?",
    "kind": "n",
    "a": 5,
    "show": {
     "tab": "routes"
    },
    "why": "The Routes list has one line for each."
   },
   {
    "q": "How many complaints took the most common route?",
    "kind": "n",
    "a": 4,
    "show": {
     "tab": "routes"
    },
    "why": "The list starts with the most common one."
   },
   {
    "q": "Which complaint was inspected twice?",
    "kind": "pick",
    "a": "C6",
    "opts": [
     "C3",
     "C5",
     "C6",
     "C8"
    ],
    "show": {
     "ask": [
      {
       "k": "has",
       "a": 1,
       "op": "twice"
      }
     ]
    },
    "why": "Ask for \"Inspect happens more than once\"."
   },
   {
    "q": "Which complaint was repaired without an inspection?",
    "kind": "pick",
    "a": "C8",
    "opts": [
     "C2",
     "C5",
     "C8",
     "C10"
    ],
    "show": {
     "ask": [
      {
       "k": "has",
       "a": 1,
       "op": "never"
      }
     ]
    },
    "why": "Ask for \"Inspect never happens\"."
   }
  ],
  "try": "Tick a rare route and look at its colour on the map.",
  "viva": [
   "What is a variant?",
   "A route through the process: the exact order of steps. Two cases with the same steps in the same order belong to the same variant."
  ]
 },
 {
  "id": "thin-lines",
  "group": "First steps",
  "log": "admission",
  "name": "Common and rare lines",
  "note": "The map of 420 college admissions. Thick lines are common, thin ones are rare.",
  "asks": [
   {
    "q": "How many times was a correction asked for directly after checking?",
    "kind": "n",
    "a": 149,
    "show": {
     "edge": "3>4"
    },
    "why": "Read the number on the line."
   },
   {
    "q": "How many applicants withdrew?",
    "kind": "n",
    "a": 38,
    "show": {
     "node": 9
    },
    "why": "Every application can withdraw only once, so the number at the station is the number of cases."
   },
   {
    "q": "How many admissions were confirmed directly after Allot seat, without a seat fee?",
    "kind": "n",
    "a": 7,
    "show": {
     "edge": "5>8"
    },
    "why": "This thin line is easy to miss. Rare lines are often the interesting ones."
   }
  ],
  "try": "Move the slider to \"main lines only\" and see which lines go away.",
  "viva": [
   "Why do process mining tools hide rare lines at first?",
   "With every line shown, a real log looks like spaghetti. Hiding rare lines shows the main process, but the rare ones must be looked at too, because mistakes hide there."
  ]
 },
 {
  "id": "cover",
  "group": "First steps",
  "log": "orders",
  "name": "How few routes cover most orders?",
  "note": "2,600 online orders. A few routes cover nearly all of them.",
  "asks": [
   {
    "q": "How many routes are there?",
    "kind": "n",
    "a": 24,
    "show": {
     "tab": "routes"
    },
    "why": "The number is at the top of the Routes list."
   },
   {
    "q": "How many percent of the orders take the most common route?",
    "kind": "n",
    "a": 46.46,
    "tol": 1,
    "unit": "%",
    "show": {
     "tab": "routes"
    },
    "why": "The bar beside each route shows its share."
   },
   {
    "q": "How many routes do you need, from the top, to cover at least 80% of the orders?",
    "kind": "n",
    "a": 4,
    "show": {
     "tab": "routes"
    },
    "why": "Each route also shows the running total."
   }
  ],
  "try": "Colour the first five routes and find the point where they part.",
  "viva": [
   "What is the Pareto principle in process mining?",
   "Often about 20% of the routes cover about 80% of the cases. The rest are rare routes, and most of the special work sits there."
  ]
 },
 {
  "id": "watch",
  "group": "First steps",
  "log": "hospital",
  "name": "Watch the patients move",
  "note": "Press Play. Every dot is a visit, and the clock above the map runs through twelve days.",
  "asks": [
   {
    "q": "Before which step do the dots queue up most in the morning?",
    "kind": "pick",
    "a": "See doctor",
    "opts": [
     "See doctor",
     "Pay bill",
     "Collect medicine",
     "X-ray"
    ],
    "show": {
     "play": 1
    },
    "why": "Many patients come early, so the line from Register to See doctor fills up."
   },
   {
    "q": "How many visits include an X-ray?",
    "kind": "n",
    "a": 83,
    "show": {
     "node": 5
    },
    "why": "Press the station."
   },
   {
    "q": "Where do cases go after Collect report?",
    "kind": "pick",
    "a": "Mostly back to See doctor",
    "opts": [
     "Mostly back to See doctor",
     "Mostly to Pay bill",
     "Mostly to Collect medicine",
     "Nowhere, the visit ends"
    ],
    "show": {
     "node": 6
    },
    "why": "The doctor reads the report. That makes a loop on the map."
   }
  ],
  "try": "Make the replay slower and follow one single dot.",
  "viva": [
   "What does the replay show that a map with numbers does not?",
   "When the queues build up and when they go away. An average hides that."
  ]
 },
 {
  "id": "longest-wait",
  "group": "Time and waiting",
  "log": "admission",
  "name": "Where is the time lost?",
  "note": "Switch the map from Count to Time. Dark red lines are slow.",
  "asks": [
   {
    "q": "Which line eats the most time in total?",
    "kind": "pick",
    "a": "Upload documents to Check documents",
    "opts": [
     "Upload documents to Check documents",
     "Check documents to Allot seat",
     "Allot seat to Pay seat fee",
     "Pay form fee to Upload documents"
    ],
    "show": {
     "mode": "t",
     "edge": "2>3"
    },
    "why": "Total time is the wait multiplied by how often it happens. The first finding names it."
   },
   {
    "q": "What is the median wait on that line, in hours?",
    "kind": "n",
    "a": 33.63,
    "tol": 2,
    "unit": "hours",
    "show": {
     "edge": "2>3"
    },
    "why": "Press the line. Half of the cases wait longer than the median."
   },
   {
    "q": "What is the median time of a whole admission, in days?",
    "kind": "n",
    "a": 6.95,
    "tol": 0.3,
    "unit": "days",
    "show": {
     "tab": "what"
    },
    "why": "What if shows the time today, and you will find it with every group in Ask."
   }
  ],
  "try": "Compare the slowest single wait with the one that loses the most in total.",
  "viva": [
   "What is a bottleneck?",
   "The step or waiting line that holds up the most work. A rare slow step is not a bottleneck if hardly any case uses it."
  ]
 },
 {
  "id": "friday",
  "group": "Time and waiting",
  "log": "admission",
  "name": "Uploaded on a Friday",
  "note": "Some applications wait far longer for the document check than others.",
  "asks": [
   {
    "q": "On which day should applicants not upload their documents?",
    "kind": "pick",
    "a": "Friday",
    "opts": [
     "Monday",
     "Wednesday",
     "Thursday",
     "Friday"
    ],
    "show": {
     "tab": "find"
    },
    "why": "One of the findings compares the weekdays."
   },
   {
    "q": "What is the median wait after an upload on that day, in days?",
    "kind": "n",
    "a": 3.27,
    "tol": 0.3,
    "unit": "days",
    "show": {
     "tab": "find"
    },
    "why": "The finding gives both numbers."
   }
  ],
  "try": "Which other lines depend on the weekday?",
  "viva": [
   "Why do waiting times often depend on the weekday?",
   "Offices close on Sundays, and work that arrives late in the week lies over the weekend. A mining tool that counts calendar time shows this as waiting."
  ]
 },
 {
  "id": "wait-work",
  "group": "Time and waiting",
  "log": "hospital",
  "name": "Waiting or working?",
  "note": "This log has a start and an end time for every step, so waiting and working can be told apart.",
  "asks": [
   {
    "q": "How long does See doctor itself take, as a median, in minutes?",
    "kind": "n",
    "a": 10,
    "tol": 1,
    "unit": "min",
    "show": {
     "node": 1
    },
    "why": "Press the station. The time of the work stands there."
   },
   {
    "q": "How long do patients wait between Register and See doctor, as a median, in minutes?",
    "kind": "n",
    "a": 10,
    "tol": 1.5,
    "unit": "min",
    "show": {
     "mode": "t",
     "edge": "0>1"
    },
    "why": "The line shows the waiting, the station shows the work."
   },
   {
    "q": "And the slowest tenth of the patients: at least how many minutes?",
    "kind": "n",
    "a": 45,
    "tol": 3,
    "unit": "min",
    "show": {
     "edge": "0>1"
    },
    "why": "\"One in ten waits longer than\" stands beside the median."
   }
  ],
  "try": "Which department has the longest wait? Use Ask with \"Department is\".",
  "viva": [
   "What is the difference between waiting time, service time and lead time?",
   "Service time is the work itself. Waiting time is the time between two steps. Lead time is both together, from the first step to the last."
  ]
 },
 {
  "id": "median-mean",
  "group": "Time and waiting",
  "log": "loan",
  "name": "Median, average, one in ten",
  "note": "Loans take very different times. One number is not enough to describe them.",
  "asks": [
   {
    "q": "How many days does the middle loan take (median)?",
    "kind": "n",
    "a": 11.02,
    "tol": 0.5,
    "unit": "days",
    "show": {
     "tab": "what"
    },
    "why": "Sort all loans by time. The one in the middle is the median."
   },
   {
    "q": "One loan in ten takes longer than how many days?",
    "kind": "n",
    "a": 19.78,
    "tol": 1,
    "unit": "days",
    "show": {
     "tab": "what"
    },
    "why": "This is the 90th percentile. Customers remember these cases."
   },
   {
    "q": "How many loans take more than 25 days?",
    "kind": "n",
    "a": 24,
    "show": {
     "ask": [
      {
       "k": "dur",
       "op": "more",
       "v": 25,
       "u": "days"
      }
     ]
    },
    "why": "Type \"more than 25 days\" into Ask."
   }
  ],
  "try": "Look at the slowest loan under Cases. What happened to it?",
  "viva": [
   "Why is the median used instead of the average?",
   "A few very long cases pull the average up. The median stays where most cases are."
  ]
 },
 {
  "id": "rework",
  "group": "Time and waiting",
  "log": "admission",
  "name": "What does a correction cost?",
  "note": "When documents are wrong, the applicant must upload them again.",
  "asks": [
   {
    "q": "In how many cases were the documents checked more than once?",
    "kind": "n",
    "a": 116,
    "show": {
     "ask": [
      {
       "k": "has",
       "a": 3,
       "op": "twice"
      }
     ]
    },
    "why": "Ask for \"check documents twice\"."
   },
   {
    "q": "How many days does such a case take, as a median?",
    "kind": "n",
    "a": 10.22,
    "tol": 0.4,
    "unit": "days",
    "show": {
     "ask": [
      {
       "k": "has",
       "a": 3,
       "op": "twice"
      }
     ]
    },
    "why": "The answer in Ask gives the median of the group and of the rest."
   },
   {
    "q": "And a case that was checked once?",
    "kind": "n",
    "a": 6.05,
    "tol": 0.4,
    "unit": "days",
    "show": {
     "ask": [
      {
       "k": "has",
       "a": 3,
       "op": "once"
      }
     ]
    },
    "why": "Change the sentence to \"happens exactly once\"."
   },
   {
    "q": "Which town has the largest share of corrections?",
    "kind": "pick",
    "a": "Mandla",
    "opts": [
     "Jabalpur",
     "Rewa",
     "Sagar",
     "Mandla"
    ],
    "show": {
     "compare": [
      {
       "k": "has",
       "a": 3,
       "op": "twice"
      }
     ]
    },
    "why": "Compare the group with the rest, or ask for one town after the other."
   }
  ],
  "try": "What would you change on the form so that fewer corrections are needed?",
  "viva": [
   "What is rework?",
   "Doing a step again because it was not right the first time. On the map it is a line that goes back."
  ]
 },
 {
  "id": "ask",
  "group": "Asking questions",
  "log": "orders",
  "name": "Ask in plain words",
  "note": "Type a question, choose the sentence that fits, and read the answer.",
  "asks": [
   {
    "q": "How many orders were cancelled?",
    "kind": "n",
    "a": 138,
    "show": {
     "ask": [
      {
       "k": "has",
       "a": 4,
       "op": "some"
      }
     ]
    },
    "why": "Type \"cancel\"."
   },
   {
    "q": "In how many orders did the delivery fail at least once?",
    "kind": "n",
    "a": 272,
    "show": {
     "ask": [
      {
       "k": "has",
       "a": 8,
       "op": "some"
      }
     ]
    },
    "why": "Type \"delivery fails\"."
   },
   {
    "q": "How many orders were paid with UPI?",
    "kind": "n",
    "a": 1198,
    "show": {
     "ask": [
      {
       "k": "attr",
       "n": 0,
       "op": "is",
       "x": "UPI"
      }
     ]
    },
    "why": "Details of a case, such as the payment, can be asked for too."
   }
  ],
  "try": "Ask for orders that took more than 7 days.",
  "viva": [
   "What does a filter do in process mining?",
   "It keeps the cases that fit a condition and draws the map again for them only."
  ]
 },
 {
  "id": "and",
  "group": "Asking questions",
  "log": "orders",
  "name": "Two conditions together",
  "note": "One condition finds little. Two together find the reason.",
  "asks": [
   {
    "q": "How many days does an order of the courier City Runner take, as a median?",
    "kind": "n",
    "a": 4.52,
    "tol": 0.3,
    "unit": "days",
    "show": {
     "ask": [
      {
       "k": "attr",
       "n": 1,
       "op": "is",
       "x": "City Runner"
      }
     ]
    },
    "why": "Ask for the courier first."
   },
   {
    "q": "How many orders does City Runner carry to the East?",
    "kind": "n",
    "a": 97,
    "show": {
     "ask": [
      {
       "k": "attr",
       "n": 1,
       "op": "is",
       "x": "City Runner"
      },
      {
       "k": "attr",
       "n": 2,
       "op": "is",
       "x": "East"
      }
     ]
    },
    "why": "Press \"And\" to add a second condition."
   },
   {
    "q": "And how many days do these take, as a median?",
    "kind": "n",
    "a": 7.99,
    "tol": 0.3,
    "unit": "days",
    "show": {
     "ask": [
      {
       "k": "attr",
       "n": 1,
       "op": "is",
       "x": "City Runner"
      },
      {
       "k": "attr",
       "n": 2,
       "op": "is",
       "x": "East"
      }
     ]
    },
    "why": "Neither the courier nor the zone alone is the problem. The two together are."
   }
  ],
  "try": "Is another courier also slow in the East?",
  "viva": [
   "Why is it risky to blame one detail for a delay?",
   "The real reason can be a combination, or something that is not in the log at all. The log shows what goes together, not what causes what."
  ]
 },
 {
  "id": "returns",
  "group": "Asking questions",
  "log": "orders",
  "name": "Who sends things back?",
  "note": "Find the kind of item that comes back most often.",
  "asks": [
   {
    "q": "How many orders were returned?",
    "kind": "n",
    "a": 256,
    "show": {
     "ask": [
      {
       "k": "has",
       "a": 9,
       "op": "some"
      }
     ]
    },
    "why": "Type \"return\"."
   },
   {
    "q": "Which item is returned most often, in percent of its orders?",
    "kind": "pick",
    "a": "Shoes",
    "opts": [
     "Clothes",
     "Phone",
     "Books",
     "Shoes"
    ],
    "show": {
     "compare": [
      {
       "k": "has",
       "a": 9,
       "op": "some"
      }
     ]
    },
    "why": "Ask for each item together with the return, or compare the two groups."
   },
   {
    "q": "How many percent of the shoe orders come back?",
    "kind": "n",
    "a": 19.57,
    "tol": 1.5,
    "unit": "%",
    "show": {
     "ask": [
      {
       "k": "attr",
       "n": 3,
       "op": "is",
       "x": "Shoes"
      },
      {
       "k": "has",
       "a": 9,
       "op": "some"
      }
     ]
    },
    "why": "Divide the number of returned shoe orders by all shoe orders."
   }
  ],
  "try": "How long does a customer wait for the refund?",
  "viva": [
   "Why should you compare percentages and not counts?",
   "A group with many cases has more of everything. Only the share says whether something happens more often there."
  ]
 },
 {
  "id": "gap",
  "group": "Asking questions",
  "log": "purchase",
  "name": "Time between two steps",
  "note": "How long do suppliers take?",
  "asks": [
   {
    "q": "In how many orders did the goods take more than 10 days to arrive after the order was sent?",
    "kind": "n",
    "a": 259,
    "show": {
     "ask": [
      {
       "k": "gap",
       "a": 1,
       "b": 3,
       "op": "more",
       "v": 10,
       "u": "days"
      }
     ]
    },
    "why": "Type \"send order to receive goods more than 10 days\"."
   },
   {
    "q": "Which supplier causes most of them?",
    "kind": "pick",
    "a": "Kanha Stores",
    "opts": [
     "Narmada Traders",
     "Vindhya Supplies",
     "Kanha Stores",
     "Satpura Agencies"
    ],
    "show": {
     "compare": [
      {
       "k": "gap",
       "a": 1,
       "b": 3,
       "op": "more",
       "v": 10,
       "u": "days"
      }
     ]
    },
    "why": "Compare the slow orders with the rest."
   }
  ],
  "try": "Make a rule out of it: goods arrive within 10 days.",
  "viva": [
   "What is an SLA?",
   "A service level agreement: a promise such as \"goods arrive within 10 days\". Process mining can count how often the promise is broken."
  ]
 },
 {
  "id": "open-loans",
  "group": "Asking questions",
  "log": "loan",
  "name": "Which open loans will be late?",
  "note": "Some loans are not finished yet. The finished ones tell how much longer they may take.",
  "asks": [
   {
    "q": "How many loans are still open?",
    "kind": "n",
    "a": 37,
    "show": {
     "tab": "late"
    },
    "why": "Late cases, under More, lists them."
   },
   {
    "q": "The bank promises 15 days. How many open loans have already passed them?",
    "kind": "n",
    "a": 4,
    "show": {
     "tab": "late"
    },
    "why": "They are marked as late, with a risk of 100%."
   }
  ],
  "try": "Change the promise to 10 days and see how the list changes.",
  "viva": [
   "How can a log predict the end of an open case?",
   "Look at finished cases that stood at the same step and see how long they still needed. It is an estimate, and it is only as good as the past is like the future."
  ]
 },
 {
  "id": "no-approval",
  "group": "Rules and checks",
  "log": "loan",
  "name": "Paid out without approval",
  "note": "A loan must be approved before the money is paid. Was it always so?",
  "asks": [
   {
    "q": "How many loans were paid out without any approval?",
    "kind": "n",
    "a": 12,
    "show": {
     "ask": [
      {
       "k": "has",
       "a": 8,
       "op": "never"
      },
      {
       "k": "has",
       "a": 11,
       "op": "some"
      }
     ]
    },
    "why": "Two conditions: Approve loan never happens, and Pay out happens."
   },
   {
    "q": "In how many loans was the agreement signed without an approval before it?",
    "kind": "n",
    "a": 25,
    "show": {
     "ask": [
      {
       "k": "before",
       "a": 8,
       "b": 10,
       "op": "no"
      }
     ]
    },
    "why": "This also counts loans that were approved too late."
   }
  ],
  "try": "Turn the sentence into a rule and open the cases that break it.",
  "viva": [
   "What is conformance checking?",
   "Comparing what really happened with what should happen, such as a rule or a model."
  ]
 },
 {
  "id": "four-eyes",
  "group": "Rules and checks",
  "log": "loan",
  "name": "The second pair of eyes",
  "note": "The person who verifies the papers must not approve the loan. This is called the four-eyes principle.",
  "asks": [
   {
    "q": "In how many loans did one person do both?",
    "kind": "n",
    "a": 22,
    "show": {
     "ask": [
      {
       "k": "same",
       "a": 7,
       "b": 8,
       "op": "yes"
      }
     ]
    },
    "why": "Ask for \"same person verify approve\"."
   },
   {
    "q": "In which branch does it happen most?",
    "kind": "pick",
    "a": "Satna",
    "opts": [
     "Jabalpur",
     "Bhopal",
     "Indore",
     "Satna"
    ],
    "show": {
     "compare": [
      {
       "k": "same",
       "a": 7,
       "b": 8,
       "op": "yes"
      }
     ]
    },
    "why": "Compare these loans with the rest. The details of the case are part of the comparison."
   }
  ],
  "try": "How many officers work in that branch? Look under People.",
  "viva": [
   "What is separation of duties?",
   "Two people must share a task that is easy to abuse, for example entering a payment and approving it."
  ]
 },
 {
  "id": "maverick",
  "group": "Rules and checks",
  "log": "purchase",
  "name": "Orders nobody asked for",
  "note": "Buying without a request is called maverick buying. Every purchase department looks for it.",
  "asks": [
   {
    "q": "How many orders were sent without a request?",
    "kind": "n",
    "a": 57,
    "show": {
     "ask": [
      {
       "k": "has",
       "a": 0,
       "op": "never"
      }
     ]
    },
    "why": "Ask for \"create request never happens\"."
   },
   {
    "q": "How many percent of all orders is that?",
    "kind": "n",
    "a": 5.18,
    "tol": 0.6,
    "unit": "%",
    "show": {
     "ask": [
      {
       "k": "has",
       "a": 0,
       "op": "never"
      }
     ]
    },
    "why": "The answer gives the share too."
   },
   {
    "q": "How many had a request, but no approval?",
    "kind": "n",
    "a": 64,
    "show": {
     "ask": [
      {
       "k": "has",
       "a": 0,
       "op": "some"
      },
      {
       "k": "has",
       "a": 2,
       "op": "never"
      }
     ]
    },
    "why": "Two conditions together."
   }
  ],
  "try": "Are these orders cheaper than the others? Ask for the amount.",
  "viva": [
   "What is the purchase-to-pay process?",
   "Everything from a request for goods to the payment of the invoice. It is one of the most common processes in process mining."
  ]
 },
 {
  "id": "double-pay",
  "group": "Rules and checks",
  "log": "purchase",
  "name": "Paid twice",
  "note": "A small number of invoices was paid two times. That is real money.",
  "asks": [
   {
    "q": "How many orders were paid more than once?",
    "kind": "n",
    "a": 33,
    "show": {
     "ask": [
      {
       "k": "has",
       "a": 6,
       "op": "twice"
      }
     ]
    },
    "why": "Ask for \"pay twice\"."
   },
   {
    "q": "In how many orders did the invoice arrive before the goods?",
    "kind": "n",
    "a": 107,
    "show": {
     "ask": [
      {
       "k": "before",
       "a": 3,
       "b": 4,
       "op": "no"
      }
     ]
    },
    "why": "Ask for \"receive invoice happens without receive goods before it\"."
   }
  ],
  "try": "Add both as rules and print the report.",
  "viva": [
   "What is a three-way match?",
   "Before paying, the order, the goods receipt and the invoice are compared. All three must agree."
  ]
 },
 {
  "id": "rules",
  "group": "Rules and checks",
  "log": "admission",
  "name": "Write three rules",
  "note": "Rules are sentences that every case should keep. The tool counts who breaks them.",
  "asks": [
   {
    "q": "Rule: Pay seat fee comes before Confirm admission. How many cases break it?",
    "kind": "n",
    "a": 7,
    "show": {
     "rule": {
      "k": "before",
      "a": 7,
      "b": 8,
      "op": "yes"
     }
    },
    "why": "Build the sentence under Rules and choose \"Every case\"."
   },
   {
    "q": "Rule: no case where one person does both Check documents and Allot seat. How many break it?",
    "kind": "n",
    "a": 12,
    "show": {
     "rule": {
      "k": "same",
      "a": 3,
      "b": 5,
      "op": "yes",
      "no": true
     }
    },
    "why": "Choose \"No case\" in front of the sentence."
   },
   {
    "q": "Rule: the whole case takes at most 14 days. How many break it?",
    "kind": "n",
    "a": 24,
    "show": {
     "rule": {
      "k": "dur",
      "op": "less",
      "v": 14,
      "u": "days"
     }
    },
    "why": "Every case takes at most 14 days."
   }
  ],
  "try": "Which of the three would you report to the principal first?",
  "viva": [
   "Is every broken rule a mistake?",
   "No. Some cases have a good reason, or the step was done but not recorded. The log shows where to ask."
  ]
 },
 {
  "id": "compare",
  "group": "Compare and improve",
  "log": "admission",
  "name": "Online or at the counter?",
  "note": "Two groups side by side: the same process in two forms.",
  "asks": [
   {
    "q": "How many days does an application at the counter take, as a median?",
    "kind": "n",
    "a": 8.6,
    "tol": 0.3,
    "unit": "days",
    "show": {
     "compare": [
      {
       "k": "attr",
       "n": 1,
       "op": "is",
       "x": "Counter"
      }
     ]
    },
    "why": "Ask for \"counter\", then press \"Compare with the rest\"."
   },
   {
    "q": "And an online application?",
    "kind": "n",
    "a": 6.23,
    "tol": 0.3,
    "unit": "days",
    "show": {
     "compare": [
      {
       "k": "attr",
       "n": 1,
       "op": "is",
       "x": "Counter"
      }
     ]
    },
    "why": "It is the other column."
   },
   {
    "q": "Where do the counter cases lose most of it?",
    "kind": "pick",
    "a": "Before Pay seat fee",
    "opts": [
     "Before Pay seat fee",
     "Before Allot seat",
     "Before Reject application",
     "Before Fill form"
    ],
    "show": {
     "compare": [
      {
       "k": "attr",
       "n": 1,
       "op": "is",
       "x": "Counter"
      }
     ]
    },
    "why": "The list below the numbers shows where the two groups differ."
   }
  ],
  "try": "Is the counter really the cause, or do other applicants use it?",
  "viva": [
   "What is benchmarking in process mining?",
   "Comparing the same process between groups, such as branches or months, to learn from the better one."
  ]
 },
 {
  "id": "root-cause",
  "group": "Compare and improve",
  "log": "orders",
  "name": "Find the reason yourself",
  "note": "Half of the time is lost before the parcel goes out. For some orders it is far worse.",
  "asks": [
   {
    "q": "How many orders take more than 7 days?",
    "kind": "n",
    "a": 352,
    "show": {
     "ask": [
      {
       "k": "dur",
       "op": "more",
       "v": 7,
       "u": "days"
      }
     ]
    },
    "why": "Ask for the time of the whole case."
   },
   {
    "q": "Which courier is most over-represented among them?",
    "kind": "pick",
    "a": "City Runner",
    "opts": [
     "Blue Van",
     "Fast Bird",
     "City Runner"
    ],
    "show": {
     "compare": [
      {
       "k": "dur",
       "op": "more",
       "v": 7,
       "u": "days"
      }
     ]
    },
    "why": "Compare the slow orders with the rest and read the details."
   },
   {
    "q": "And which zone?",
    "kind": "pick",
    "a": "East",
    "opts": [
     "North",
     "South",
     "West",
     "East"
    ],
    "show": {
     "compare": [
      {
       "k": "dur",
       "op": "more",
       "v": 7,
       "u": "days"
      }
     ]
    },
    "why": "It stands in the same list."
   }
  ],
  "try": "Check your answer with Ask: both conditions together.",
  "viva": [
   "What is root cause analysis?",
   "Looking for what the bad cases have in common and the good ones do not. The result is a lead. Someone must still check it in real life."
  ]
 },
 {
  "id": "what-if",
  "group": "Compare and improve",
  "log": "admission",
  "name": "What if the check were faster?",
  "note": "Change the process on paper before you change it in the office.",
  "asks": [
   {
    "q": "The wait before Check documents is cut to half. What is the new median, in days?",
    "kind": "n",
    "a": 5.94,
    "tol": 0.06,
    "unit": "days",
    "show": {
     "what": [
      {
       "k": "wait",
       "a": 2,
       "b": 3,
       "to": 0.5
      }
     ]
    },
    "why": "Move the slider of this line to 50%."
   },
   {
    "q": "Instead, nobody needs a second check. What is the new median, in days?",
    "kind": "n",
    "a": 6.02,
    "tol": 0.06,
    "unit": "days",
    "show": {
     "what": [
      {
       "k": "once",
       "a": 3
      }
     ]
    },
    "why": "Put the slider back and tick \"Check documents is never repeated\"."
   },
   {
    "q": "Both medians are nearly the same. Which change brings more cases under 7 days?",
    "kind": "pick",
    "a": "No second check",
    "opts": [
     "The shorter wait",
     "No second check"
    ],
    "show": {
     "tab": "what"
    },
    "why": "Set the promise to 7 days and compare how many cases keep it."
   }
  ],
  "try": "Do both together. How many cases now finish within 7 days?",
  "viva": [
   "What does a what-if calculation leave out?",
   "People. If one queue gets shorter, the same people may be missing somewhere else. The calculation assumes that everything else stays as it was."
  ]
 },
 {
  "id": "what-if-2",
  "group": "Compare and improve",
  "log": "purchase",
  "name": "Save time in purchasing",
  "note": "Find the change that saves the most time.",
  "asks": [
   {
    "q": "All orders together: how many percent of the time is spent between Send order and Receive goods?",
    "kind": "n",
    "a": 31.85,
    "tol": 1.5,
    "unit": "%",
    "show": {
     "mode": "t",
     "edge": "1>3"
    },
    "why": "It is the first finding."
   },
   {
    "q": "Suppliers deliver in half the time. What is the new median, in days?",
    "kind": "n",
    "a": 14.89,
    "tol": 0.5,
    "unit": "days",
    "show": {
     "what": [
      {
       "k": "wait",
       "a": 1,
       "b": 3,
       "to": 0.5
      }
     ]
    },
    "why": "Move this slider to 50%."
   }
  ],
  "try": "What could the college do without the help of the suppliers?",
  "viva": [
   "Which steps are good candidates for automation?",
   "Steps that happen often, always follow the same rule and mostly wait for a person."
  ]
 },
 {
  "id": "handover",
  "group": "Compare and improve",
  "log": "admission",
  "name": "Who hands work to whom?",
  "note": "The same log, seen from the side of the people.",
  "asks": [
   {
    "q": "How many events did Meena Patel do?",
    "kind": "n",
    "a": 386,
    "show": {
     "tab": "people"
    },
    "why": "People, under More, lists everybody."
   },
   {
    "q": "Who allots nearly every seat?",
    "kind": "pick",
    "a": "Dr. Anita Rao",
    "opts": [
     "Meena Patel",
     "Ravi Tiwari",
     "Sunil Jain",
     "Dr. Anita Rao"
    ],
    "show": {
     "tab": "people"
    },
    "why": "If this person is away, no seats are allotted."
   }
  ],
  "try": "What happens to the others if Meena Patel is on leave?",
  "viva": [
   "What is a handover-of-work network?",
   "A map of people instead of steps. A line from A to B means that B did the next step after A."
  ]
 },
 {
  "id": "clean-ids",
  "group": "Messy files",
  "log": "dirty",
  "name": "Repair a broken log",
  "note": "Real files have mistakes. This one has five kinds.",
  "asks": [
   {
    "q": "How many rows have no case ID?",
    "kind": "n",
    "a": 23,
    "show": {
     "tab": "clean"
    },
    "why": "Clean up, under More, lists all problems."
   },
   {
    "q": "How many rows have no readable time?",
    "kind": "n",
    "a": 12,
    "show": {
     "tab": "clean"
    },
    "why": "Words such as \"not known\" are not a time."
   },
   {
    "q": "How many rows are exact copies?",
    "kind": "n",
    "a": 42,
    "show": {
     "tab": "clean"
    },
    "why": "Copies make a step look repeated."
   }
  ],
  "try": "Switch off the repair of copies and look at the map. What appears?",
  "viva": [
   "Why is data cleaning so important in process mining?",
   "The map shows everything in the file as if it were real. A row that was exported twice looks like work that was done twice."
  ]
 },
 {
  "id": "clean-names",
  "group": "Messy files",
  "log": "dirty",
  "name": "One step, five names",
  "note": "Somebody wrote \"Pay fee\", somebody else \"PAY FEE\".",
  "asks": [
   {
    "q": "How many stations does the map have before the names are repaired?",
    "kind": "n",
    "a": 10,
    "show": {
     "fix": [
      "dup",
      "odd"
     ]
    },
    "why": "Switch off the repair of names under Clean up and count."
   },
   {
    "q": "And after?",
    "kind": "n",
    "a": 6,
    "show": {
     "fix": [
      "dup",
      "odd",
      "spell"
     ]
    },
    "why": "Switch it on again."
   }
  ],
  "try": "Which other columns can have several spellings?",
  "viva": [
   "How can two spellings of an activity harm the analysis?",
   "They become two stations. The numbers are split between them, and routes that are the same look different."
  ]
 },
 {
  "id": "dates",
  "group": "Messy files",
  "log": "dirty",
  "name": "Which day is 03/11/2026?",
  "note": "In India it is the 3rd of November. In the USA it is the 11th of March.",
  "asks": [
   {
    "q": "How does the tool know that the day comes first in this file?",
    "kind": "pick",
    "a": "Some rows have a first number above 12",
    "opts": [
     "Some rows have a first number above 12",
     "The browser is set to India",
     "It always takes the day first",
     "The column is called Date"
    ],
    "show": {
     "tab": "clean"
    },
    "why": "There is no month 13. One such row decides for the whole column."
   },
   {
    "q": "How many rows have a time that is years away from all the others?",
    "kind": "n",
    "a": 5,
    "show": {
     "tab": "clean"
    },
    "why": "Somebody typed 2062 instead of 2026."
   }
  ],
  "try": "Open your own file and press \"The month comes first\" to see what goes wrong.",
  "viva": [
   "Which way of writing a date is safest in a log?",
   "Year, month, day, such as 2026-11-03 14:30. It cannot be misread, and it sorts correctly even as text."
  ]
 },
 {
  "id": "real-first",
  "group": "Real data",
  "log": "bpi2019",
  "name": "Your first real log",
  "note": "3,000 purchase items of a real paint company. Names are replaced by codes.",
  "asks": [
   {
    "q": "How many different routes do these 3,000 cases take?",
    "kind": "n",
    "a": 441,
    "show": {
     "tab": "routes"
    },
    "why": "Compare this with the invented logs. Real work has far more routes."
   },
   {
    "q": "How many purchase items were deleted?",
    "kind": "n",
    "a": 135,
    "show": {
     "ask": [
      {
       "k": "has",
       "a": 9,
       "op": "some"
      }
     ]
    },
    "why": "Ask for \"delete\"."
   },
   {
    "q": "What is the median time of a case, in days?",
    "kind": "n",
    "a": 77.86,
    "tol": 1,
    "unit": "days",
    "show": {
     "tab": "what"
    },
    "why": "Weeks can lie between the order, the goods, the invoice and the payment."
   },
   {
    "q": "Which line eats the most time?",
    "kind": "pick",
    "a": "Record Invoice Receipt to Clear Invoice",
    "opts": [
     "Record Invoice Receipt to Clear Invoice",
     "Record Goods Receipt to Record Invoice Receipt",
     "Remove Payment Block to Clear Invoice",
     "Create Purchase Order Item to Vendor creates invoice"
    ],
    "show": {
     "mode": "t",
     "edge": "6>22"
    },
    "why": "Clearing an invoice means paying it. Many companies use all the time that the supplier allows."
   }
  ],
  "try": "Look under People. What does a name that begins with \"batch\" stand for?",
  "viva": [
   "Name two differences between a real log and a teaching log.",
   "A real log has far more routes, and its activity names come from the system, not from a teacher. Some steps are done by programs, and many cases have no clear end."
  ]
 },
 {
  "id": "real-match",
  "group": "Real data",
  "log": "bpi2019",
  "name": "Invoice before goods",
  "note": "For some items the invoice may come first. The log says which rule belongs to which item.",
  "asks": [
   {
    "q": "In how many cases was an invoice recorded before any goods arrived?",
    "kind": "n",
    "a": 262,
    "show": {
     "ask": [
      {
       "k": "before",
       "a": 5,
       "b": 6,
       "op": "no"
      }
     ]
    },
    "why": "Ask for \"invoice receipt before goods receipt\" and choose the sentence with \"without ... before it\"."
   },
   {
    "q": "Which item category has most of them?",
    "kind": "pick",
    "a": "3-way match, invoice before GR",
    "opts": [
     "3-way match, invoice before GR",
     "3-way match, invoice after GR",
     "2-way match",
     "Consignment"
    ],
    "show": {
     "compare": [
      {
       "k": "before",
       "a": 5,
       "b": 6,
       "op": "no"
      }
     ]
    },
    "why": "In this category it is allowed. So most of these cases break no rule at all."
   }
  ],
  "try": "Are there cases in the category \"invoice after GR\" that did it anyway? Add the category as a second condition.",
  "viva": [
   "Why must you know the business rules before you call something a violation?",
   "The same order of steps can be forbidden for one kind of case and allowed for another. Without the rule, the log shows only that it happened."
  ]
 },
 {
  "id": "office-hours",
  "group": "Time and waiting",
  "log": "admission",
  "name": "Only office hours",
  "note": "The office is open from Monday to Saturday, 10:00 to 17:30. Leave out the rest.",
  "asks": [
   {
    "q": "With these working hours, what is the median time of an admission, in working days?",
    "kind": "n",
    "a": 6,
    "tol": 0.3,
    "unit": "working days",
    "show": {
     "tab": "hours"
    },
    "why": "Press \"Count these hours only\". The median stands at the bottom of the page."
   },
   {
    "q": "Who feels the calendar time and not the working time?",
    "kind": "pick",
    "a": "The applicant",
    "opts": [
     "The applicant",
     "The clerk",
     "Nobody"
    ],
    "show": {
     "tab": "hours"
    },
    "why": "For somebody who waits, Sunday is also a day."
   }
  ],
  "try": "Add 2026-06-15 as a holiday and see what changes.",
  "viva": [
   "When should a report use working time?",
   "When it is about the work of the office. When it is about the customer, calendar time is fairer. Always say which one was used."
  ]
 },
 {
  "id": "alpha-plus",
  "group": "Models",
  "log": "hostel",
  "name": "Alpha+ repairs the loop",
  "note": "The alpha miner took a loop for parallel work. Alpha+ looks for a b a in the log first.",
  "asks": [
   {
    "q": "Which routes tell alpha+ that Inspect and Repair form a loop?",
    "kind": "pick",
    "a": "Routes with Inspect, Repair, Inspect and with Repair, Inspect, Repair",
    "opts": [
     "Routes with Inspect, Repair, Inspect and with Repair, Inspect, Repair",
     "Routes in which Inspect is missing",
     "The commonest route"
    ],
    "show": {
     "model": "plus"
    },
    "why": "Truly parallel steps would hardly ever come back in this pattern."
   },
   {
    "q": "What does alpha+ do with a step that follows itself, such as a a?",
    "kind": "pick",
    "a": "It takes the step out, mines the rest and puts it back",
    "opts": [
     "It takes the step out, mines the rest and puts it back",
     "It deletes the step",
     "It makes two different steps"
    ],
    "show": {
     "model": "plus"
    },
    "why": "Afterwards the step is tied to the place between its neighbours, where it can happen any number of times."
   }
  ],
  "try": "Compare the fitness of Alpha and Alpha+ on this log.",
  "viva": [
   "What does alpha+ still not solve?",
   "Noise. Like the alpha miner, it looks only at whether something happened, not how often."
  ]
 },
 {
  "id": "bpmn-check",
  "group": "Models",
  "log": "loan",
  "name": "Check the log against a BPMN diagram",
  "note": "Draw the diagram from the log, change it and see which cases no longer fit.",
  "asks": [
   {
    "q": "The sign × in a diamond means",
    "kind": "pick",
    "a": "exactly one of the ways",
    "opts": [
     "exactly one of the ways",
     "all ways, in any order",
     "one or more ways"
    ],
    "show": {
     "bpmn": 0.8
    },
    "why": "It is the exclusive gateway, also called XOR."
   },
   {
    "q": "And the sign +?",
    "kind": "pick",
    "a": "all ways, in any order",
    "opts": [
     "exactly one of the ways",
     "all ways, in any order",
     "one or more ways"
    ],
    "show": {
     "bpmn": 0.8
    },
    "why": "It is the parallel gateway. The second + waits until every way is done."
   },
   {
    "q": "You delete the task Verify papers from the drawing and check again. What does the tool report?",
    "kind": "pick",
    "a": "Verify papers is extra in many cases",
    "opts": [
     "Verify papers is extra in many cases",
     "Verify papers is missing in many cases",
     "Nothing changes"
    ],
    "show": {
     "bpmn": 0.8
    },
    "why": "The cases still have the step, but the drawing no longer does."
   }
  ],
  "try": "Add a task that the log doesn't know and check again.",
  "viva": [
   "What is BPMN?",
   "Business Process Model and Notation, the standard drawing language for processes. It is maintained by the OMG."
  ]
 },
 {
  "id": "objects",
  "group": "Models",
  "log": "orders",
  "name": "One event, many objects",
  "note": "An online shop: orders, items, parcels and invoices in one log.",
  "asks": [
   {
    "q": "How many parcels were sent?",
    "kind": "n",
    "a": 250,
    "show": {
     "shop": 1
    },
    "why": "The number stands beside each kind of object."
   },
   {
    "q": "How many items does one parcel hold on average when it is packed?",
    "kind": "n",
    "a": 3.04,
    "tol": 0.11,
    "show": {
     "shop": 1
    },
    "why": "Press the station Pack parcel. The table shows how many objects of each kind take part."
   },
   {
    "q": "You make a log with one case for each item. What happens to the event Pack parcel?",
    "kind": "pick",
    "a": "It is counted once for each item",
    "opts": [
     "It is counted once for each item",
     "It disappears",
     "It is counted once for each parcel"
    ],
    "show": {
     "shop": 1
    },
    "why": "This is called convergence. The numbers in an ordinary log are then too high."
   }
  ],
  "try": "Analyse each Order and then each Parcel. Which one shows the slow delivery in the East?",
  "viva": [
   "What is the main idea of object-centric process mining?",
   "Real events belong to several things at once. An object-centric log keeps all these links, so nobody has to choose one single case ID."
  ]
 },
 {
  "id": "alpha-first",
  "group": "Models",
  "log": "hostel",
  "name": "Your first model",
  "note": "The alpha miner turns a log into a Petri net. Try it on ten complaints.",
  "asks": [
   {
    "q": "Report is followed by Inspect, but never the other way round. What do we write?",
    "kind": "pick",
    "a": "Report → Inspect",
    "opts": [
     "Report → Inspect",
     "Report ‖ Inspect",
     "Report # Inspect"
    ],
    "show": {
     "model": "alpha"
    },
    "why": "The arrow means: one direction only. ‖ means both directions and # means neither."
   },
   {
    "q": "Inspect → Repair and Repair → Inspect both happen. What does the alpha miner believe?",
    "kind": "pick",
    "a": "That they run in parallel",
    "opts": [
     "That they run in parallel",
     "That they are a loop",
     "That one of them is a mistake"
    ],
    "show": {
     "model": "alpha"
    },
    "why": "The alpha miner cannot see loops of two steps. It takes them for parallel work."
   }
  ],
  "try": "Mine the same log with the inductive miner and compare the drawings.",
  "viva": [
   "Name two weaknesses of the alpha miner.",
   "It cannot handle short loops, and one single wrong case can change the whole model, because it doesn't look at how often something happens."
  ]
 },
 {
  "id": "fit-simple",
  "group": "Models",
  "log": "orders",
  "name": "Fitness against simplicity",
  "note": "A model that allows everything is as useless as a model that allows nothing.",
  "asks": [
   {
    "q": "You mine only the most common routes (80%) and then replay all orders. What happens to the fitness?",
    "kind": "pick",
    "a": "It falls below 100%",
    "opts": [
     "It falls below 100%",
     "It stays at 100%",
     "It becomes 0%"
    ],
    "show": {
     "model": "inductive",
     "cover": 0.8
    },
    "why": "Rare orders don't fit a model that never saw them."
   },
   {
    "q": "And the drawing?",
    "kind": "pick",
    "a": "It becomes simpler",
    "opts": [
     "It becomes simpler",
     "It becomes more complicated",
     "It stays the same"
    ],
    "show": {
     "model": "inductive",
     "cover": 0.8
    },
    "why": "Move the slider between 80% and 100% and watch."
   },
   {
    "q": "With all routes, the inductive miner always reaches which fitness?",
    "kind": "pick",
    "a": "100%",
    "opts": [
     "80%",
     "95%",
     "100%"
    ],
    "show": {
     "model": "inductive",
     "cover": 1
    },
    "why": "This miner guarantees that its model can replay every case it has seen."
   }
  ],
  "try": "Find the smallest share of routes that gives a fitness above 95%.",
  "viva": [
   "What are the four quality measures of a process model?",
   "Fitness (it can replay the log), precision (it doesn't allow too much), generalisation (it also fits future cases) and simplicity."
  ]
 },
 {
  "id": "replay",
  "group": "Models",
  "log": "admission",
  "name": "Replay a case on the model",
  "note": "A token walks through the model. Where the case leaves the model, it stops.",
  "asks": [
   {
    "q": "A step is in the case, but the model has no place for it at that point. What is this called?",
    "kind": "pick",
    "a": "A move in the log only",
    "opts": [
     "A move in the log only",
     "A move in the model only",
     "A move in both"
    ],
    "show": {
     "model": "inductive",
     "cover": 0.6
    },
    "why": "The replay says it in words: \"extra in the case\"."
   },
   {
    "q": "A step is required by the model, but missing in the case?",
    "kind": "pick",
    "a": "A move in the model only",
    "opts": [
     "A move in the log only",
     "A move in the model only",
     "A move in both"
    ],
    "show": {
     "model": "inductive",
     "cover": 0.6
    },
    "why": "The replay says \"missing in the case\"."
   }
  ],
  "try": "Choose the rarest route and step through it.",
  "viva": [
   "What is an alignment?",
   "The best match between a case and a model. It says which steps fit, which are extra and which are missing, with as few differences as possible."
  ]
 },
 {
  "id": "hunt-1",
  "group": "Find the problem",
  "log": "passport",
  "name": "Hunt 1: a missing step",
  "note": "In a passport office, some files lost one of their steps.",
  "asks": [],
  "try": "Press \"Hide another one\". Every hunt is different.",
  "viva": [
   "Why do you look for the cases and not only for the problem?",
   "With the list of cases, somebody can call the applicants, repair the files and find out why it happened."
  ],
  "hunt": "skip"
 },
 {
  "id": "hunt-2",
  "group": "Find the problem",
  "log": "passport",
  "name": "Hunt 2: a slow office",
  "note": "One of four offices has become slow at one step.",
  "asks": [],
  "try": "Press \"Hide another one\". Every hunt is different.",
  "viva": [
   "Why do you look for the cases and not only for the problem?",
   "With the list of cases, somebody can call the applicants, repair the files and find out why it happened."
  ],
  "hunt": "slow"
 },
 {
  "id": "hunt-3",
  "group": "Find the problem",
  "log": "passport",
  "name": "Hunt 3: the wrong order",
  "note": "In some files two steps changed places.",
  "asks": [],
  "try": "Press \"Hide another one\". Every hunt is different.",
  "viva": [
   "Why do you look for the cases and not only for the problem?",
   "With the list of cases, somebody can call the applicants, repair the files and find out why it happened."
  ],
  "hunt": "swap"
 },
 {
  "id": "hunt-4",
  "group": "Find the problem",
  "log": "passport",
  "name": "Hunt 4: done twice",
  "note": "Some files had to go through one step again.",
  "asks": [],
  "try": "Press \"Hide another one\". Every hunt is different.",
  "viva": [
   "Why do you look for the cases and not only for the problem?",
   "With the list of cases, somebody can call the applicants, repair the files and find out why it happened."
  ],
  "hunt": "repeat"
 },
 {
  "id": "hunt-5",
  "group": "Find the problem",
  "log": "passport",
  "name": "Hunt 5: one pair of eyes",
  "note": "Somebody approved papers that they had checked themselves.",
  "asks": [],
  "try": "Press \"Hide another one\". Every hunt is different.",
  "viva": [
   "Why do you look for the cases and not only for the problem?",
   "With the list of cases, somebody can call the applicants, repair the files and find out why it happened."
  ],
  "hunt": "eyes"
 },
 {
  "id": "hunt-6",
  "group": "Find the problem",
  "log": "passport",
  "name": "Hunt 6: no hint at all",
  "note": "It can be any of the five. The findings are switched off.",
  "asks": [],
  "try": "Press \"Hide another one\". Every hunt is different.",
  "viva": [
   "Why do you look for the cases and not only for the problem?",
   "With the list of cases, somebody can call the applicants, repair the files and find out why it happened."
  ],
  "hunt": ""
 }
];
