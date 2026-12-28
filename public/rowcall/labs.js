// Made by build.mjs from content/tasks.mjs and content/pgtasks.mjs. Edit that file, then run: node build.mjs
export const labs = [
 {
  "id": "all",
  "group": "First queries",
  "db": "college",
  "name": "Look at a whole table",
  "note": "Show every student with all details.",
  "try": "Now show only the columns name and city.",
  "viva": [
   "What does * mean in SELECT?",
   "All columns of the tables in FROM, in the order in which they were created."
  ],
  "out": {
   "cols": [
    "roll",
    "name",
    "dept_id",
    "city",
    "born"
   ],
   "rows": [
    [
     1,
     "Asha Verma",
     1,
     "Jabalpur",
     "2005-03-14"
    ],
    [
     2,
     "Ravi Kumar",
     1,
     "Bhopal",
     "2004-11-02"
    ],
    [
     3,
     "Meena Shah",
     2,
     "Indore",
     "2005-07-21"
    ],
    [
     4,
     "Imran Ali",
     1,
     "Jabalpur",
     "2005-01-09"
    ],
    [
     5,
     "Kiran Bose",
     3,
     "Kolkata",
     "2004-08-30"
    ],
    [
     6,
     "Pooja Singh",
     null,
     "Bhopal",
     "2006-02-17"
    ],
    [
     7,
     "Rahul Jain",
     2,
     "Jabalpur",
     "2005-05-05"
    ],
    [
     8,
     "Sana Mirza",
     1,
     "Lucknow",
     "2005-09-12"
    ]
   ],
   "n": 14
  },
  "answer": "SELECT *\nFROM student;"
 },
 {
  "id": "columns",
  "group": "First queries",
  "db": "college",
  "name": "Choose columns",
  "note": "Show the name and the city of every student.",
  "try": "Give the second column the heading \"home town\" with AS.",
  "viva": [
   "Is the order of the columns fixed?",
   "No. The result has the columns in the order in which you write them."
  ],
  "out": {
   "cols": [
    "name",
    "city"
   ],
   "rows": [
    [
     "Asha Verma",
     "Jabalpur"
    ],
    [
     "Ravi Kumar",
     "Bhopal"
    ],
    [
     "Meena Shah",
     "Indore"
    ],
    [
     "Imran Ali",
     "Jabalpur"
    ],
    [
     "Kiran Bose",
     "Kolkata"
    ],
    [
     "Pooja Singh",
     "Bhopal"
    ],
    [
     "Rahul Jain",
     "Jabalpur"
    ],
    [
     "Sana Mirza",
     "Lucknow"
    ]
   ],
   "n": 14
  },
  "answer": "SELECT name, city\nFROM student;"
 },
 {
  "id": "where",
  "group": "First queries",
  "db": "college",
  "name": "Choose rows",
  "note": "Show the roll number and name of the students from Jabalpur.",
  "try": "Write 'jabalpur' in small letters and look at the note under the result.",
  "viva": [
   "What is the difference between projection and selection?",
   "Projection chooses columns, selection chooses rows. In SQL these are the SELECT list and WHERE."
  ],
  "out": {
   "cols": [
    "roll",
    "name"
   ],
   "rows": [
    [
     1,
     "Asha Verma"
    ],
    [
     4,
     "Imran Ali"
    ],
    [
     7,
     "Rahul Jain"
    ],
    [
     14,
     "Zoya Khan"
    ]
   ],
   "n": 4
  },
  "answer": "SELECT roll, name\nFROM student\nWHERE city = 'Jabalpur';"
 },
 {
  "id": "orderby",
  "group": "First queries",
  "db": "college",
  "name": "Put rows in order",
  "note": "Show all teachers with name and salary. The highest salary comes first. With equal salaries, sort by name.",
  "try": "Leave out the second sort column. Which two teachers could change places?",
  "viva": [
   "Does a table have an order?",
   "No. A relation is a set. Only ORDER BY promises an order in the result."
  ],
  "ordered": true,
  "out": {
   "cols": [
    "name",
    "salary"
   ],
   "rows": [
    [
     "Dr. Meera Iyer",
     92000
    ],
    [
     "Dr. Neha Joshi",
     88000
    ],
    [
     "Dr. Farah Khan",
     85000
    ],
    [
     "Prof. Arjun Rao",
     78000
    ],
    [
     "Prof. Vikram Das",
     78000
    ],
    [
     "Dr. Kavya Nair",
     70000
    ],
    [
     "Prof. Sunil Patel",
     64000
    ]
   ],
   "n": 7
  },
  "answer": "SELECT name, salary\nFROM teacher\nORDER BY salary DESC, name;"
 },
 {
  "id": "distinct",
  "group": "First queries",
  "db": "college",
  "name": "Each value once",
  "note": "From which cities do the students come? Show each city once, and no empty value.",
  "try": "Remove DISTINCT and open Roll call to see what was merged.",
  "viva": [
   "Does DISTINCT apply to one column or to the row?",
   "To the whole row of the result. Two rows are merged only if all their columns are equal."
  ],
  "out": {
   "cols": [
    "city"
   ],
   "rows": [
    [
     "Jabalpur"
    ],
    [
     "Bhopal"
    ],
    [
     "Indore"
    ],
    [
     "Kolkata"
    ],
    [
     "Lucknow"
    ],
    [
     "Surat"
    ],
    [
     "Pune"
    ],
    [
     "Kochi"
    ]
   ],
   "n": 8
  },
  "answer": "SELECT DISTINCT city\nFROM student\nWHERE city IS NOT NULL;"
 },
 {
  "id": "expr",
  "group": "First queries",
  "db": "college",
  "name": "Calculate a column",
  "note": "Show the name of each teacher and the yearly salary (12 times the monthly salary) as yearly.",
  "try": "Add a rise of 10 percent.",
  "viva": [
   "What is an alias?",
   "A name for a column or table that exists only inside this query."
  ],
  "out": {
   "cols": [
    "name",
    "yearly"
   ],
   "rows": [
    [
     "Dr. Meera Iyer",
     1104000
    ],
    [
     "Prof. Arjun Rao",
     936000
    ],
    [
     "Dr. Farah Khan",
     1020000
    ],
    [
     "Prof. Vikram Das",
     936000
    ],
    [
     "Dr. Neha Joshi",
     1056000
    ],
    [
     "Prof. Sunil Patel",
     768000
    ],
    [
     "Dr. Kavya Nair",
     840000
    ]
   ],
   "n": 7
  },
  "answer": "SELECT name, salary * 12 AS yearly\nFROM teacher;"
 },
 {
  "id": "likejm",
  "group": "First queries",
  "db": "company",
  "name": "Names that start with J, K, L or M",
  "note": "Show the employees whose name starts with J, K, L or M.",
  "try": "Write it again with four LIKE conditions, or with BETWEEN 'J' AND 'N'. Is the second one exact?",
  "viva": [
   "What do % and _ mean in LIKE?",
   "% stands for any number of characters, also none. _ stands for exactly one."
  ],
  "out": {
   "cols": [
    "ename"
   ],
   "rows": [
    [
     "Lata"
    ],
    [
     "Joseph"
    ],
    [
     "Kabir"
    ],
    [
     "Meenal"
    ],
    [
     "Lalit"
    ],
    [
     "Jaya"
    ],
    [
     "Kamal"
    ],
    [
     "Mohini"
    ]
   ],
   "n": 8
  },
  "answer": "SELECT ename\nFROM emp\nWHERE substr(ename, 1, 1) IN ('J', 'K', 'L', 'M');"
 },
 {
  "id": "firsthalf",
  "group": "First queries",
  "db": "company",
  "name": "Hired in the first half of a month",
  "note": "Show name and hire date of the employees who were hired between the 1st and the 15th of any month.",
  "try": "Show those hired in the first half of the year.",
  "viva": [
   "How is a date stored here?",
   "SQLite stores dates as text in the form 2025-01-31. In this form the order of the text is also the order of time."
  ],
  "out": {
   "cols": [
    "ename",
    "hiredate"
   ],
   "rows": [
    [
     "Lata",
     "2010-04-12"
    ],
    [
     "Joseph",
     "2012-02-06"
    ],
    [
     "Meenal",
     "2014-09-01"
    ],
    [
     "Anil",
     "2015-12-03"
    ],
    [
     "Lalit",
     "2016-12-09"
    ],
    [
     "Suresh",
     "2018-06-08"
    ],
    [
     "Rekha",
     "2021-01-05"
    ],
    [
     "Omkar",
     "2024-07-15"
    ]
   ],
   "n": 8
  },
  "answer": "SELECT ename, hiredate\nFROM emp\nWHERE CAST(strftime('%d', hiredate) AS INTEGER) <= 15;"
 },
 {
  "id": "dates",
  "group": "First queries",
  "db": "college",
  "name": "Dates and age",
  "note": "Show name and birth date of the students born in the year 2005, the oldest first. Use the roll number for equal dates.",
  "try": "Use strftime('%Y', born) = '2005' instead.",
  "viva": [
   "Why is a birth date stored and not the age?",
   "The age changes every year by itself. A value that can be calculated should not be stored."
  ],
  "ordered": true,
  "out": {
   "cols": [
    "name",
    "born"
   ],
   "rows": [
    [
     "Imran Ali",
     "2005-01-09"
    ],
    [
     "Asha Verma",
     "2005-03-14"
    ],
    [
     "Yash Gupta",
     "2005-03-14"
    ],
    [
     "Rahul Jain",
     "2005-05-05"
    ],
    [
     "Meena Shah",
     "2005-07-21"
    ],
    [
     "Sana Mirza",
     "2005-09-12"
    ],
    [
     "Tara Menon",
     "2005-10-08"
    ],
    [
     "Nisha Rao",
     "2005-12-25"
    ]
   ],
   "n": 8
  },
  "answer": "SELECT name, born\nFROM student\nWHERE born BETWEEN '2005-01-01' AND '2005-12-31'\nORDER BY born, roll;"
 },
 {
  "id": "strings",
  "group": "First queries",
  "db": "college",
  "name": "Work with text",
  "note": "Show for every course the code and the title in capital letters, together in one column: CS101: PROGRAMMING IN C",
  "try": "Show only the first ten letters of the title with substr.",
  "viva": [
   "How are texts joined in SQL?",
   "With || in the standard, in Oracle, PostgreSQL and SQLite. MySQL uses CONCAT()."
  ],
  "out": {
   "cols": [
    "code || ': ' || upper(title)"
   ],
   "rows": [
    [
     "CS101: PROGRAMMING IN C"
    ],
    [
     "CS201: DATA STRUCTURES"
    ],
    [
     "CS301: DATABASE SYSTEMS"
    ],
    [
     "EC101: DIGITAL ELECTRONICS"
    ],
    [
     "EC201: SIGNALS AND SYSTEMS"
    ],
    [
     "ME101: ENGINEERING DRAWING"
    ],
    [
     "DS201: STATISTICS"
    ],
    [
     "DS301: MACHINE LEARNING"
    ]
   ],
   "n": 9
  },
  "answer": "SELECT code || ': ' || upper(title)\nFROM course;"
 },
 {
  "id": "isnull",
  "group": "NULL and conditions",
  "db": "college",
  "name": "Find what is missing",
  "note": "Which students have no department yet? Show their names.",
  "try": "Write = NULL instead and read the note.",
  "viva": [
   "What does NULL mean?",
   "The value is unknown or does not exist. It is not zero and not an empty text."
  ],
  "out": {
   "cols": [
    "name"
   ],
   "rows": [
    [
     "Pooja Singh"
    ],
    [
     "Zoya Khan"
    ]
   ],
   "n": 2
  },
  "answer": "SELECT name\nFROM student\nWHERE dept_id IS NULL;"
 },
 {
  "id": "notequal",
  "group": "NULL and conditions",
  "db": "college",
  "name": "Not equal, and NULL",
  "note": "Show all students who are not in department 1. Students without a department belong to the list too.",
  "try": "Leave out the second condition. Which two students disappear, and why?",
  "viva": [
   "How many truth values has SQL?",
   "Three: true, false and unknown. A comparison with NULL is unknown, and WHERE keeps only true."
  ],
  "out": {
   "cols": [
    "name"
   ],
   "rows": [
    [
     "Meena Shah"
    ],
    [
     "Kiran Bose"
    ],
    [
     "Pooja Singh"
    ],
    [
     "Rahul Jain"
    ],
    [
     "Dev Patel"
    ],
    [
     "Nisha Rao"
    ],
    [
     "Arun Das"
    ],
    [
     "Tara Menon"
    ]
   ],
   "n": 9
  },
  "answer": "SELECT name\nFROM student\nWHERE dept_id <> 1 OR dept_id IS NULL;"
 },
 {
  "id": "between",
  "group": "NULL and conditions",
  "db": "college",
  "name": "A range",
  "note": "Show roll and marks of all entries in course CS101 with 40 to 60 marks, both included.",
  "try": "Write BETWEEN 60 AND 40. Why is the result empty?",
  "viva": [
   "Does BETWEEN include the limits?",
   "Yes. x BETWEEN a AND b means x >= a AND x <= b."
  ],
  "out": {
   "cols": [
    "roll",
    "marks"
   ],
   "rows": [
    [
     2,
     45
    ],
    [
     4,
     58
    ],
    [
     13,
     40
    ]
   ],
   "n": 3
  },
  "answer": "SELECT roll, marks\nFROM enrol\nWHERE code = 'CS101' AND marks BETWEEN 40 AND 60;"
 },
 {
  "id": "andor",
  "group": "NULL and conditions",
  "db": "company",
  "name": "AND before OR",
  "note": "Show the names of all clerks and salesmen who earn more than 25000.",
  "try": "Write it with OR and without brackets. Who is too many?",
  "viva": [
   "Which is evaluated first, AND or OR?",
   "AND. So a OR b AND c means a OR (b AND c). Use brackets."
  ],
  "out": {
   "cols": [
    "ename"
   ],
   "rows": [
    [
     "Kamal"
    ],
    [
     "Mohini"
    ],
    [
     "Bina"
    ]
   ],
   "n": 3
  },
  "answer": "SELECT ename\nFROM emp\nWHERE job IN ('Clerk', 'Salesman') AND sal > 25000;"
 },
 {
  "id": "coalesce",
  "group": "NULL and conditions",
  "db": "company",
  "name": "A value in place of NULL",
  "note": "Show the name and the total pay of every employee: salary plus commission. A missing commission counts as 0. Call it pay.",
  "try": "Leave out coalesce and see who has no pay at all.",
  "viva": [
   "What is NULL + 100?",
   "NULL. Every calculation with an unknown value is unknown."
  ],
  "out": {
   "cols": [
    "ename",
    "pay"
   ],
   "rows": [
    [
     "Lata",
     95000
    ],
    [
     "Joseph",
     62000
    ],
    [
     "Kabir",
     58000
    ],
    [
     "Meenal",
     55000
    ],
    [
     "Anil",
     48000
    ],
    [
     "Lalit",
     48000
    ],
    [
     "Jaya",
     22000
    ],
    [
     "Suresh",
     21000
    ]
   ],
   "n": 14
  },
  "answer": "SELECT ename, sal + coalesce(comm, 0) AS pay\nFROM emp;"
 },
 {
  "id": "caseg",
  "group": "NULL and conditions",
  "db": "college",
  "name": "Marks into grades",
  "note": "Show roll, code and a grade for every entry with marks: 'A' from 75, 'B' from 60, 'C' from 40, otherwise 'F'.",
  "try": "Remove the WHERE. Which grade do missing marks get, and is that fair?",
  "viva": [
   "In which order are the WHEN lines tested?",
   "From top to bottom. The first true one wins."
  ],
  "out": {
   "cols": [
    "roll",
    "code",
    "grade"
   ],
   "rows": [
    [
     1,
     "CS101",
     "A"
    ],
    [
     1,
     "CS201",
     "A"
    ],
    [
     1,
     "CS301",
     "A"
    ],
    [
     2,
     "CS101",
     "C"
    ],
    [
     2,
     "CS201",
     "F"
    ],
    [
     3,
     "EC101",
     "B"
    ],
    [
     3,
     "EC201",
     "B"
    ],
    [
     3,
     "CS101",
     "B"
    ]
   ],
   "n": 29
  },
  "answer": "SELECT roll, code, CASE WHEN marks >= 75 THEN 'A' WHEN marks >= 60 THEN 'B' WHEN marks >= 40 THEN 'C' ELSE 'F' END AS grade\nFROM enrol\nWHERE marks IS NOT NULL;"
 },
 {
  "id": "join",
  "group": "Joins",
  "db": "college",
  "name": "Two tables",
  "note": "Show the name of each student with the name of the department. Leave out students without a department.",
  "try": "Open Roll call and find out who is absent.",
  "viva": [
   "What does a join do?",
   "It puts rows of two tables together where the condition is true."
  ],
  "out": {
   "cols": [
    "name",
    "name"
   ],
   "rows": [
    [
     "Asha Verma",
     "Computer Science"
    ],
    [
     "Ravi Kumar",
     "Computer Science"
    ],
    [
     "Meena Shah",
     "Electronics"
    ],
    [
     "Imran Ali",
     "Computer Science"
    ],
    [
     "Kiran Bose",
     "Mechanical"
    ],
    [
     "Rahul Jain",
     "Electronics"
    ],
    [
     "Sana Mirza",
     "Computer Science"
    ],
    [
     "Dev Patel",
     "Data Science"
    ]
   ],
   "n": 12
  },
  "answer": "SELECT s.name, d.name\nFROM student s\nJOIN department d ON s.dept_id = d.dept_id;"
 },
 {
  "id": "leftjoin",
  "group": "Joins",
  "db": "college",
  "name": "Keep everybody",
  "note": "Show every student with the name of the department. Students without a department stay in the list with NULL.",
  "try": "Swap the two tables. Which rows are kept now?",
  "viva": [
   "When do you need a LEFT JOIN?",
   "When rows of the first table must stay even if they have no partner."
  ],
  "out": {
   "cols": [
    "name",
    "name"
   ],
   "rows": [
    [
     "Asha Verma",
     "Computer Science"
    ],
    [
     "Ravi Kumar",
     "Computer Science"
    ],
    [
     "Meena Shah",
     "Electronics"
    ],
    [
     "Imran Ali",
     "Computer Science"
    ],
    [
     "Kiran Bose",
     "Mechanical"
    ],
    [
     "Pooja Singh",
     null
    ],
    [
     "Rahul Jain",
     "Electronics"
    ],
    [
     "Sana Mirza",
     "Computer Science"
    ]
   ],
   "n": 14
  },
  "answer": "SELECT s.name, d.name\nFROM student s\nLEFT JOIN department d ON s.dept_id = d.dept_id;"
 },
 {
  "id": "threejoin",
  "group": "Joins",
  "db": "college",
  "name": "Three tables",
  "note": "Show student name, course title and marks of all entries.",
  "try": "Show only the entries without marks.",
  "viva": [
   "How many join conditions do n tables need at least?",
   "n minus 1. With fewer, some tables are combined without any connection."
  ],
  "out": {
   "cols": [
    "name",
    "title",
    "marks"
   ],
   "rows": [
    [
     "Asha Verma",
     "Programming in C",
     82
    ],
    [
     "Asha Verma",
     "Data Structures",
     91
    ],
    [
     "Asha Verma",
     "Database Systems",
     88
    ],
    [
     "Ravi Kumar",
     "Programming in C",
     45
    ],
    [
     "Ravi Kumar",
     "Data Structures",
     39
    ],
    [
     "Ravi Kumar",
     "Database Systems",
     null
    ],
    [
     "Meena Shah",
     "Digital Electronics",
     74
    ],
    [
     "Meena Shah",
     "Signals and Systems",
     66
    ]
   ],
   "n": 31
  },
  "answer": "SELECT s.name, c.title, e.marks\nFROM enrol e\nJOIN student s ON s.roll = e.roll\nJOIN course c ON c.code = e.code;"
 },
 {
  "id": "nopartner",
  "group": "Joins",
  "db": "college",
  "name": "Rows without a partner",
  "note": "Which courses has nobody chosen? Show code and title.",
  "try": "Write the same with NOT EXISTS.",
  "viva": [
   "What is an anti join?",
   "It keeps the rows that have no partner. SQL writes it with LEFT JOIN and IS NULL, or with NOT EXISTS."
  ],
  "out": {
   "cols": [
    "code",
    "title"
   ],
   "rows": [
    [
     "CE101",
     "Surveying"
    ]
   ],
   "n": 1
  },
  "answer": "SELECT c.code, c.title\nFROM course c\nLEFT JOIN enrol e ON e.code = c.code\nWHERE e.roll IS NULL;"
 },
 {
  "id": "selfjoin",
  "group": "Joins",
  "db": "company",
  "name": "A table with itself",
  "note": "Show each employee with the name of the manager. Employees without a manager stay out.",
  "try": "Keep the employees without a manager.",
  "viva": [
   "Why does a self join need aliases?",
   "The same table plays two parts. Without two names nobody could tell the columns apart."
  ],
  "out": {
   "cols": [
    "ename",
    "ename"
   ],
   "rows": [
    [
     "Joseph",
     "Lata"
    ],
    [
     "Kabir",
     "Lata"
    ],
    [
     "Meenal",
     "Lata"
    ],
    [
     "Anil",
     "Joseph"
    ],
    [
     "Lalit",
     "Joseph"
    ],
    [
     "Jaya",
     "Anil"
    ],
    [
     "Suresh",
     "Lalit"
    ],
    [
     "Kamal",
     "Kabir"
    ]
   ],
   "n": 12
  },
  "answer": "SELECT e.ename, m.ename\nFROM emp e\nJOIN emp m ON e.mgr = m.empno;"
 },
 {
  "id": "hiredbefore",
  "group": "Joins",
  "db": "company",
  "name": "Hired before the manager",
  "note": "Which employees were hired before their own manager? Show both names.",
  "try": "Compare the salaries instead of the dates.",
  "viva": [
   "What is a theta join?",
   "A join whose condition uses any comparison, not only =. A join with = is an equijoin."
  ],
  "out": {
   "cols": [
    "ename",
    "ename"
   ],
   "rows": [
    [
     "Kamal",
     "Kabir"
    ]
   ],
   "n": 1
  },
  "answer": "SELECT e.ename, m.ename\nFROM emp e\nJOIN emp m ON e.mgr = m.empno\nWHERE e.hiredate < m.hiredate;"
 },
 {
  "id": "fivejoin",
  "group": "Joins",
  "db": "shop",
  "name": "From customer to product",
  "note": "Which customers have ordered a calculator? Show each name once.",
  "try": "Also show how many calculators each of them ordered.",
  "viva": [
   "Why is DISTINCT needed here?",
   "A customer can order the same product several times and would then appear several times."
  ],
  "out": {
   "cols": [
    "name"
   ],
   "rows": [
    [
     "Bharat"
    ],
    [
     "Esha"
    ],
    [
     "Anita"
    ]
   ],
   "n": 3
  },
  "answer": "SELECT DISTINCT c.name\nFROM customer c\nJOIN orders o ON o.cust_id = c.cust_id\nJOIN item i ON i.order_id = o.order_id\nJOIN product p ON p.prod_id = i.prod_id\nWHERE p.name = 'Calculator';"
 },
 {
  "id": "fulljoin",
  "group": "Joins",
  "db": "college",
  "name": "Keep both sides",
  "note": "Show all students and all departments side by side, also students without a department and departments without a student.",
  "try": "Show only the rows where one side is missing.",
  "viva": [
   "Which systems have no FULL JOIN?",
   "MySQL has none. There you put a LEFT JOIN and a RIGHT JOIN together with UNION."
  ],
  "out": {
   "cols": [
    "name",
    "name"
   ],
   "rows": [
    [
     "Asha Verma",
     "Computer Science"
    ],
    [
     "Ravi Kumar",
     "Computer Science"
    ],
    [
     "Meena Shah",
     "Electronics"
    ],
    [
     "Imran Ali",
     "Computer Science"
    ],
    [
     "Kiran Bose",
     "Mechanical"
    ],
    [
     "Pooja Singh",
     null
    ],
    [
     "Rahul Jain",
     "Electronics"
    ],
    [
     "Sana Mirza",
     "Computer Science"
    ]
   ],
   "n": 15
  },
  "answer": "SELECT s.name, d.name\nFROM student s\nFULL JOIN department d ON s.dept_id = d.dept_id;"
 },
 {
  "id": "crossjoin",
  "group": "Joins",
  "db": "college",
  "name": "Every pair",
  "note": "Show every possible pair of department name and course title (all combinations).",
  "try": "Add a condition so that only matching pairs stay.",
  "viva": [
   "How many rows has the Cartesian product of 5 and 9 rows?",
   "45. Each row of the first table meets each row of the second."
  ],
  "out": {
   "cols": [
    "name",
    "title"
   ],
   "rows": [
    [
     "Civil",
     "Programming in C"
    ],
    [
     "Civil",
     "Data Structures"
    ],
    [
     "Civil",
     "Database Systems"
    ],
    [
     "Civil",
     "Digital Electronics"
    ],
    [
     "Civil",
     "Signals and Systems"
    ],
    [
     "Civil",
     "Engineering Drawing"
    ],
    [
     "Civil",
     "Statistics"
    ],
    [
     "Civil",
     "Machine Learning"
    ]
   ],
   "n": 45
  },
  "answer": "SELECT d.name, c.title\nFROM department d\nCROSS JOIN course c;"
 },
 {
  "id": "count",
  "group": "Groups and totals",
  "db": "college",
  "name": "Count rows",
  "note": "How many students are there, and how many of them have a city?",
  "try": "Count the different cities with count(DISTINCT city).",
  "viva": [
   "What is the difference between COUNT(*) and COUNT(column)?",
   "COUNT(*) counts rows. COUNT(column) counts only the rows in which the column is not NULL."
  ],
  "out": {
   "cols": [
    "count(*)",
    "count(city)"
   ],
   "rows": [
    [
     14,
     13
    ]
   ],
   "n": 1
  },
  "answer": "SELECT count(*), count(city)\nFROM student;"
 },
 {
  "id": "groupby",
  "group": "Groups and totals",
  "db": "college",
  "name": "One line for each group",
  "note": "How many students has each department? Show the department number and the count. Leave out students without a department.",
  "try": "Show the name of the department instead of the number.",
  "viva": [
   "Which columns may stand in SELECT with GROUP BY?",
   "The columns of GROUP BY, and aggregate functions. Anything else would have several values in one group."
  ],
  "out": {
   "cols": [
    "dept_id",
    "count(*)"
   ],
   "rows": [
    [
     1,
     5
    ],
    [
     2,
     2
    ],
    [
     3,
     2
    ],
    [
     5,
     3
    ]
   ],
   "n": 4
  },
  "answer": "SELECT dept_id, count(*)\nFROM student\nWHERE dept_id IS NOT NULL\nGROUP BY dept_id;"
 },
 {
  "id": "having",
  "group": "Groups and totals",
  "db": "college",
  "name": "Choose groups",
  "note": "Which courses have an average above 65? Show the code and the average as average.",
  "try": "Put the condition into WHERE and read the message.",
  "viva": [
   "What is the difference between WHERE and HAVING?",
   "WHERE chooses rows before the groups are made. HAVING chooses groups afterwards."
  ],
  "out": {
   "cols": [
    "code",
    "average"
   ],
   "rows": [
    [
     "CS201",
     66.75
    ],
    [
     "CS301",
     78.2
    ],
    [
     "DS201",
     72.75
    ],
    [
     "DS301",
     70
    ],
    [
     "EC101",
     74
    ],
    [
     "EC201",
     66
    ]
   ],
   "n": 6
  },
  "answer": "SELECT code, avg(marks) AS average\nFROM enrol\nGROUP BY code\nHAVING avg(marks) > 65;"
 },
 {
  "id": "countzero",
  "group": "Groups and totals",
  "db": "college",
  "name": "Count, and also show zero",
  "note": "Show the name of every department and the number of its students. Departments without students must appear with 0.",
  "try": "Use count(*) and see what happens to Civil.",
  "viva": [
   "Why does COUNT(*) give 1 for an empty department?",
   "The LEFT JOIN makes one row with NULLs for it, and COUNT(*) counts that row."
  ],
  "iv": {
   "n": 32,
   "part": "Totals and tables turned round",
   "level": 1,
   "trap": "SELECT d.name, count(*)\nFROM department d\nLEFT JOIN student s ON s.dept_id = d.dept_id\nGROUP BY d.dept_id;",
   "why": "For an empty department LEFT JOIN makes one row with NULL, and count(*) counts this row.",
   "ways": [],
   "follow": [
    [
     "What do count(*), count(x) and count(DISTINCT x) count?",
     "Rows, rows where x is not NULL, and different values of x."
    ]
   ],
   "now": true,
   "hints": [
    "Which join keeps a department even if no student belongs to it? And what is counted then?",
    "LEFT JOIN from department to student. count(column) doesn't count NULL, count(*) does."
   ],
   "shape": "SELECT …, count(…)\nFROM …\nLEFT JOIN … ON … = …\nGROUP BY …;",
   "ex": "LEFT JOIN keeps each department. An empty one gets a single row with NULL as roll. count(s.roll) leaves out NULL and gives 0."
  },
  "out": {
   "cols": [
    "name",
    "count(s.roll)"
   ],
   "rows": [
    [
     "Civil",
     0
    ],
    [
     "Computer Science",
     5
    ],
    [
     "Data Science",
     3
    ],
    [
     "Electronics",
     2
    ],
    [
     "Mechanical",
     2
    ]
   ],
   "n": 5
  },
  "answer": "SELECT d.name, count(s.roll)\nFROM department d\nLEFT JOIN student s ON s.dept_id = d.dept_id\nGROUP BY d.dept_id, d.name;"
 },
 {
  "id": "jobsal",
  "group": "Groups and totals",
  "db": "company",
  "name": "Salary for each job",
  "note": "Show for every job the number of employees, the lowest and the highest salary.",
  "try": "Keep only the jobs with at least two employees.",
  "viva": [
   "Name five aggregate functions.",
   "COUNT, SUM, AVG, MIN and MAX."
  ],
  "out": {
   "cols": [
    "job",
    "count(*)",
    "min(sal)",
    "max(sal)"
   ],
   "rows": [
    [
     "Analyst",
     2,
     48000,
     48000
    ],
    [
     "Clerk",
     3,
     21000,
     23000
    ],
    [
     "Director",
     1,
     95000,
     95000
    ],
    [
     "Manager",
     3,
     55000,
     62000
    ],
    [
     "Salesman",
     4,
     24000,
     30000
    ],
    [
     "Trainee",
     1,
     15000,
     15000
    ]
   ],
   "n": 6
  },
  "answer": "SELECT job, count(*), min(sal), max(sal)\nFROM emp\nGROUP BY job;"
 },
 {
  "id": "ordertotal",
  "group": "Groups and totals",
  "db": "shop",
  "name": "The value of each order",
  "note": "Show each order number with its total value (qty times price of all items) as total. The largest comes first.",
  "try": "Show only orders above 500.",
  "viva": [
   "Can ORDER BY use an alias?",
   "Yes, because ORDER BY runs after SELECT. In WHERE an alias is not allowed by the standard."
  ],
  "ordered": true,
  "out": {
   "cols": [
    "order_id",
    "total"
   ],
   "rows": [
    [
     505,
     1920
    ],
    [
     507,
     850
    ],
    [
     502,
     800
    ],
    [
     504,
     650
    ],
    [
     506,
     520
    ],
    [
     503,
     500
    ],
    [
     501,
     400
    ],
    [
     508,
     180
    ]
   ],
   "n": 8
  },
  "answer": "SELECT order_id, sum(qty * price) AS total\nFROM item\nGROUP BY order_id\nORDER BY total DESC;"
 },
 {
  "id": "fanout",
  "group": "Groups and totals",
  "db": "shop",
  "name": "Two sums without counting twice",
  "note": "Show for each order with items and payments: order number, value of the items, and sum of the payments. Orders without a payment stay out.",
  "try": "Join item and payment directly and add up. Look at order 501 and at the warning.",
  "viva": [
   "Why do sums become too large after a join?",
   "An order with 2 items and 2 payments gives 4 rows, so every amount is counted twice."
  ],
  "iv": {
   "n": 33,
   "part": "Totals and tables turned round",
   "level": 2,
   "why": "",
   "ways": [],
   "follow": [
    [
     "How do you notice such a mistake?",
     "Compare the total with a simple sum over one table. If it is larger, rows were doubled by a join."
    ]
   ],
   "hints": [
    "An order with 3 items and 2 payments makes 6 rows when joined. What do the sums do then?",
    "Add up items and payments separately, one row for each order. Join the two finished sums."
   ],
   "shape": "SELECT …\nFROM (SELECT …, sum(… * …) FROM … GROUP BY …) …\nJOIN (SELECT …, sum(…) FROM … GROUP BY …) … ON … = …;",
   "ex": "Both inner queries give exactly one row for each order. When they are joined, nothing is repeated, so no amount counts twice."
  },
  "out": {
   "cols": [
    "order_id",
    "value",
    "paid"
   ],
   "rows": [
    [
     501,
     400,
     400
    ],
    [
     502,
     800,
     800
    ],
    [
     503,
     500,
     500
    ],
    [
     505,
     1920,
     1920
    ],
    [
     506,
     520,
     300
    ]
   ],
   "n": 5
  },
  "answer": "SELECT i.order_id, i.value, p.paid\nFROM (SELECT order_id, sum(qty * price) AS value FROM item GROUP BY order_id) i\nJOIN (SELECT order_id, sum(amount) AS paid FROM payment GROUP BY order_id) p ON p.order_id = i.order_id;"
 },
 {
  "id": "avgofavg",
  "group": "Groups and totals",
  "db": "college",
  "name": "Groups with a join",
  "note": "Show the name of every teacher who teaches, and the average marks in all courses of this teacher.",
  "try": "Also show teachers who teach nothing.",
  "viva": [
   "Does AVG count NULL as zero?",
   "No. AVG leaves NULL out, in the sum and in the count."
  ],
  "out": {
   "cols": [
    "name",
    "avg(e.marks)"
   ],
   "rows": [
    [
     "Dr. Meera Iyer",
     78.2
    ],
    [
     "Prof. Arjun Rao",
     62.916666666666664
    ],
    [
     "Dr. Farah Khan",
     71.33333333333333
    ],
    [
     "Prof. Vikram Das",
     45.5
    ],
    [
     "Dr. Neha Joshi",
     71.57142857142857
    ]
   ],
   "n": 5
  },
  "answer": "SELECT t.name, avg(e.marks)\nFROM teacher t\nJOIN course c ON c.teacher_id = t.teacher_id\nJOIN enrol e ON e.code = c.code\nGROUP BY t.teacher_id, t.name;"
 },
 {
  "id": "aboveavg",
  "group": "Subqueries",
  "db": "company",
  "name": "Above the average",
  "note": "Which employees earn more than the average? Show name and salary.",
  "try": "Compare with the average of the own department.",
  "viva": [
   "What is a scalar subquery?",
   "A subquery that gives one row with one column, so it can stand in place of a value."
  ],
  "out": {
   "cols": [
    "ename",
    "sal"
   ],
   "rows": [
    [
     "Lata",
     95000
    ],
    [
     "Joseph",
     62000
    ],
    [
     "Kabir",
     58000
    ],
    [
     "Meenal",
     55000
    ],
    [
     "Anil",
     48000
    ],
    [
     "Lalit",
     48000
    ]
   ],
   "n": 6
  },
  "answer": "SELECT ename, sal\nFROM emp\nWHERE sal > (SELECT avg(sal) FROM emp);"
 },
 {
  "id": "corr",
  "group": "Subqueries",
  "db": "company",
  "name": "Highest salary in each department",
  "note": "Show the employees who have the highest salary in their department: name, department number, salary.",
  "try": "Why is Omkar not in the list?",
  "viva": [
   "What is a correlated subquery?",
   "It uses a value from the outer row, so in principle it runs again for every row."
  ],
  "iv": {
   "n": 4,
   "part": "Salaries and ranks",
   "level": 2,
   "trap": "SELECT ename, deptno, max(sal) AS sal\nFROM emp\nWHERE deptno IS NOT NULL\nGROUP BY deptno;",
   "why": "ename is not in GROUP BY. Most databases refuse this. SQLite shows one name, even if two people earn the maximum.",
   "ways": [],
   "follow": [
    [
     "How does it look with a window function?",
     "max(sal) OVER (PARTITION BY deptno) next to each row, then compare outside."
    ]
   ],
   "now": false,
   "hints": [
    "For one employee you would ask: is this the highest salary among the people of the same department?",
    "Write that question as an inner query with max(sal). It has to use the department of the outer row, so give the table two names."
   ],
   "shape": "SELECT …\nFROM …\nWHERE … = (SELECT max(…) FROM … WHERE … = …);",
   "ex": "For each employee e, the inner query finds the maximum among the rows x with the same deptno. Whoever earns exactly that stays. Two people with the same maximum both stay."
  },
  "out": {
   "cols": [
    "ename",
    "deptno",
    "sal"
   ],
   "rows": [
    [
     "Lata",
     10,
     95000
    ],
    [
     "Joseph",
     20,
     62000
    ],
    [
     "Kabir",
     30,
     58000
    ]
   ],
   "n": 3
  },
  "answer": "SELECT ename, deptno, sal\nFROM emp e\nWHERE sal = (SELECT max(sal) FROM emp x WHERE x.deptno = e.deptno);"
 },
 {
  "id": "inq",
  "group": "Subqueries",
  "db": "college",
  "name": "Members of a list",
  "note": "Show the names of the students who take a course of Dr. Meera Iyer. Use IN or a join, each name once.",
  "try": "Write it with joins. Do you need DISTINCT?",
  "viva": [
   "When does IN give the same as a join?",
   "When the list has no repeated values. With repeated values a join gives a row several times."
  ],
  "out": {
   "cols": [
    "name"
   ],
   "rows": [
    [
     "Asha Verma"
    ],
    [
     "Ravi Kumar"
    ],
    [
     "Imran Ali"
    ],
    [
     "Sana Mirza"
    ],
    [
     "Nisha Rao"
    ],
    [
     "Yash Gupta"
    ]
   ],
   "n": 6
  },
  "answer": "SELECT name\nFROM student\nWHERE roll IN (SELECT roll FROM enrol WHERE code IN (SELECT code FROM course WHERE teacher_id IN (SELECT teacher_id FROM teacher WHERE name = 'Dr. Meera Iyer')));"
 },
 {
  "id": "notin",
  "group": "Subqueries",
  "db": "company",
  "name": "NOT IN and its trap",
  "note": "Which employees are not the manager of anybody? Show their names.",
  "try": "Remove the WHERE inside the brackets. Why is the result empty?",
  "viva": [
   "Why is NOT EXISTS safer than NOT IN?",
   "One NULL in the list makes NOT IN unknown for every row. NOT EXISTS only asks whether a row was found."
  ],
  "iv": {
   "n": 22,
   "part": "Joins and missing partners",
   "level": 2,
   "trap": "SELECT ename\nFROM emp\nWHERE empno NOT IN (SELECT mgr\n  FROM emp);",
   "why": "One NULL in the list is enough: the comparison is never true, and the result is empty.",
   "ways": [
    "SELECT ename\nFROM emp e\nWHERE NOT EXISTS (SELECT 1\n  FROM emp x\n  WHERE x.mgr = e.empno);"
   ],
   "follow": [
    [
     "Does IN have the same trap?",
     "No. One true comparison is enough for IN. An unknown one next to it does no harm."
    ]
   ],
   "now": true,
   "hints": [
    "Collect the numbers of all managers. Who is not on this list? Then ask what a NULL on the list does.",
    "The boss at the top has mgr NULL. NOT IN never says yes if the list holds a NULL, so take it out first."
   ],
   "shape": "SELECT …\nFROM …\nWHERE … NOT IN (SELECT … FROM … WHERE … IS NOT NULL);",
   "ex": "The inner query lists everybody who is a manager, without NULL. NOT IN then keeps the employees who are not on the list."
  },
  "out": {
   "cols": [
    "ename"
   ],
   "rows": [
    [
     "Jaya"
    ],
    [
     "Suresh"
    ],
    [
     "Kamal"
    ],
    [
     "Mohini"
    ],
    [
     "Bina"
    ],
    [
     "Gopal"
    ],
    [
     "Rekha"
    ],
    [
     "Omkar"
    ]
   ],
   "n": 8
  },
  "answer": "SELECT ename\nFROM emp\nWHERE empno NOT IN (SELECT mgr FROM emp WHERE mgr IS NOT NULL);"
 },
 {
  "id": "exists",
  "group": "Subqueries",
  "db": "college",
  "name": "Does one exist?",
  "note": "Which departments offer at least one course? Show the names. Use EXISTS.",
  "try": "Turn it round: which offer none?",
  "viva": [
   "What does the subquery of EXISTS have to select?",
   "Anything. Only the question whether there is a row counts."
  ],
  "out": {
   "cols": [
    "name"
   ],
   "rows": [
    [
     "Civil"
    ],
    [
     "Computer Science"
    ],
    [
     "Data Science"
    ],
    [
     "Electronics"
    ],
    [
     "Mechanical"
    ]
   ],
   "n": 5
  },
  "answer": "SELECT d.name\nFROM department d\nWHERE EXISTS (SELECT 1 FROM course c WHERE c.dept_id = d.dept_id);"
 },
 {
  "id": "division",
  "group": "Subqueries",
  "db": "college",
  "name": "All of them (division)",
  "note": "Which students have taken all courses of department 1? Show their names.",
  "try": "Solve it with GROUP BY and HAVING count(*).",
  "viva": [
   "Which operator of relational algebra answers \"for all\"?",
   "Division. SQL has no word for it, so it is written with a double NOT EXISTS or by counting."
  ],
  "iv": {
   "n": 27,
   "part": "Joins and missing partners",
   "level": 3,
   "trap": "SELECT s.name\nFROM student s\nJOIN enrol e ON e.roll = s.roll\nJOIN course c ON c.code = e.code\nWHERE c.dept_id = 1\nGROUP BY s.roll\nHAVING count(*) = 3;",
   "why": "The number 3 is right today. If the department gets a fourth course, the query is wrong, and nobody notices.",
   "ways": [
    "SELECT s.name\nFROM student s\nWHERE (SELECT count(*)\n  FROM enrol e\n  JOIN course c ON c.code = e.code\n  WHERE e.roll = s.roll AND c.dept_id = 1) = (SELECT count(*)\n  FROM course\n  WHERE dept_id = 1);"
   ],
   "follow": [
    [
     "What is the operation called in relational algebra?",
     "Division."
    ]
   ],
   "now": false,
   "hints": [
    "Turn the sentence round: there is no course of department 1 that this student has not taken.",
    "Two times NOT EXISTS, one inside the other: no course for which there is no enrolment."
   ],
   "shape": "SELECT …\nFROM …\nWHERE NOT EXISTS (SELECT … FROM … WHERE … = … AND NOT EXISTS (SELECT … FROM … WHERE … = … AND … = …));",
   "ex": "For each student, the middle query looks for a course of department 1 without an enrolment of this student. If there is no such course, the student has taken all. No number is written into the query, so it stays right when a course is added."
  },
  "out": {
   "cols": [
    "name"
   ],
   "rows": [
    [
     "Asha Verma"
    ],
    [
     "Ravi Kumar"
    ],
    [
     "Sana Mirza"
    ],
    [
     "Yash Gupta"
    ]
   ],
   "n": 4
  },
  "answer": "SELECT s.name\nFROM student s\nWHERE NOT EXISTS (SELECT 1 FROM course c WHERE c.dept_id = 1 AND NOT EXISTS (SELECT 1 FROM enrol e WHERE e.roll = s.roll AND e.code = c.code));"
 },
 {
  "id": "third",
  "group": "Subqueries",
  "db": "company",
  "name": "The third highest salary",
  "note": "Find the third highest salary. Equal salaries count once.",
  "try": "Find the third lowest. Then show who earns it.",
  "viva": [
   "How do you find the n-th highest value without LIMIT?",
   "Count how many different values are higher: it is the value with exactly n - 1 above it."
  ],
  "iv": {
   "n": 2,
   "part": "Salaries and ranks",
   "level": 1,
   "trap": "SELECT sal\nFROM emp\nORDER BY sal DESC\nLIMIT 1 OFFSET 2;",
   "why": "Without DISTINCT, equal salaries take several places.",
   "ways": [
    "SELECT DISTINCT sal\nFROM (SELECT sal, dense_rank() OVER (ORDER BY sal DESC) AS r\n  FROM emp\n  WHERE sal IS NOT NULL)\nWHERE r = 3;"
   ],
   "follow": [
    [
     "What is the difference between rank and dense_rank here?",
     "After two equal values rank leaves out a number, so there may be no row with rank 3."
    ]
   ],
   "now": false,
   "hints": [
    "First make a list in which each salary stands only once, with the highest on top.",
    "DISTINCT removes the repeats. After sorting, OFFSET jumps over lines and LIMIT says how many you want."
   ],
   "shape": "SELECT DISTINCT …\nFROM …\nORDER BY … DESC\nLIMIT … OFFSET …;",
   "ex": "DISTINCT leaves each salary once, ORDER BY sal DESC puts the highest first, OFFSET 2 jumps over two and LIMIT 1 takes the next: the third."
  },
  "out": {
   "cols": [
    "sal"
   ],
   "rows": [
    [
     58000
    ]
   ],
   "n": 1
  },
  "answer": "SELECT DISTINCT sal\nFROM emp\nORDER BY sal DESC\nLIMIT 1 OFFSET 2;"
 },
 {
  "id": "cte",
  "group": "Subqueries",
  "db": "company",
  "name": "Name a step with WITH",
  "note": "Show each department number with its average salary, but only the departments whose average is above the average of the whole company. Employees without a department count for the company only.",
  "try": "Join the department name.",
  "viva": [
   "What is a common table expression?",
   "A named subquery in front of the main query. It makes long queries readable."
  ],
  "out": {
   "cols": [
    "deptno",
    "m"
   ],
   "rows": [
    [
     10,
     57666.666666666664
    ],
    [
     20,
     40200
    ]
   ],
   "n": 2
  },
  "answer": "WITH a AS (SELECT deptno, avg(sal) AS m FROM emp WHERE deptno IS NOT NULL GROUP BY deptno) SELECT deptno, m\nFROM a\nWHERE m > (SELECT avg(sal) FROM emp);"
 },
 {
  "id": "recursive",
  "group": "Subqueries",
  "db": "company",
  "name": "Everybody below a manager",
  "note": "Show the names of all employees who work under Joseph, directly or through others.",
  "try": "Add the level: 1 for direct, 2 for the next.",
  "viva": [
   "What stops a recursive query?",
   "It ends when a round finds no new rows."
  ],
  "iv": {
   "n": 41,
   "part": "Trees",
   "level": 3,
   "why": "",
   "ways": [],
   "follow": [
    [
     "What stops the recursion?",
     "A round that finds no new row. If the data has a circle, it never stops, so count the levels or remember the way."
    ]
   ],
   "hints": [
    "First the people directly under Joseph, then the people under them, and so on until nobody is left.",
    "WITH RECURSIVE: the first part finds the people whose mgr is Joseph, the second joins emp to those already found."
   ],
   "shape": "WITH RECURSIVE …(…) AS (SELECT … FROM … WHERE … = (SELECT … FROM … WHERE … = …) UNION SELECT … FROM … JOIN … ON … = …) SELECT …\nFROM …;",
   "ex": "The first SELECT finds the direct reports. The second one adds, round by round, everybody whose manager is already in t. It stops when a round finds nobody new."
  },
  "out": {
   "cols": [
    "ename"
   ],
   "rows": [
    [
     "Anil"
    ],
    [
     "Lalit"
    ],
    [
     "Jaya"
    ],
    [
     "Suresh"
    ]
   ],
   "n": 4
  },
  "answer": "WITH RECURSIVE t(empno, ename) AS (SELECT empno, ename FROM emp WHERE mgr = (SELECT empno FROM emp WHERE ename = 'Joseph') UNION SELECT e.empno, e.ename FROM emp e JOIN t ON e.mgr = t.empno) SELECT ename\nFROM t;"
 },
 {
  "id": "union",
  "group": "Sets and windows",
  "db": "college",
  "name": "Two lists together",
  "note": "Show the names of all people in the college, students and teachers, each name once.",
  "try": "Add a column that says who is a teacher.",
  "viva": [
   "What is the difference between UNION and UNION ALL?",
   "UNION removes equal rows, UNION ALL keeps them and is faster."
  ],
  "out": {
   "cols": [
    "name"
   ],
   "rows": [
    [
     "Arun Das"
    ],
    [
     "Asha Verma"
    ],
    [
     "Dev Patel"
    ],
    [
     "Dr. Farah Khan"
    ],
    [
     "Dr. Kavya Nair"
    ],
    [
     "Dr. Meera Iyer"
    ],
    [
     "Dr. Neha Joshi"
    ],
    [
     "Imran Ali"
    ]
   ],
   "n": 21
  },
  "answer": "SELECT name\nFROM student\nUNION SELECT name\nFROM teacher;"
 },
 {
  "id": "intersect",
  "group": "Sets and windows",
  "db": "college",
  "name": "In both lists",
  "note": "Which students (roll numbers) take both CS101 and CS301?",
  "try": "Write it with a self join.",
  "viva": [
   "Why does WHERE code = 'CS101' AND code = 'CS301' find nobody?",
   "The condition is tested on one row, and one row has only one code."
  ],
  "out": {
   "cols": [
    "roll"
   ],
   "rows": [
    [
     1
    ],
    [
     2
    ],
    [
     4
    ],
    [
     8
    ],
    [
     13
    ]
   ],
   "n": 5
  },
  "answer": "SELECT roll\nFROM enrol\nWHERE code = 'CS101'\nINTERSECT SELECT roll\nFROM enrol\nWHERE code = 'CS301';"
 },
 {
  "id": "except",
  "group": "Sets and windows",
  "db": "college",
  "name": "In one but not in the other",
  "note": "Which students (roll numbers) take CS101 but not CS201?",
  "try": "Turn the two SELECTs round.",
  "viva": [
   "How is EXCEPT called in Oracle?",
   "MINUS."
  ],
  "out": {
   "cols": [
    "roll"
   ],
   "rows": [
    [
     3
    ],
    [
     4
    ],
    [
     5
    ],
    [
     9
    ]
   ],
   "n": 4
  },
  "answer": "SELECT roll\nFROM enrol\nWHERE code = 'CS101'\nEXCEPT SELECT roll\nFROM enrol\nWHERE code = 'CS201';"
 },
 {
  "id": "rank",
  "group": "Sets and windows",
  "db": "company",
  "name": "A place for everybody",
  "note": "Show name, salary and the place by salary (highest first). Equal salaries share a place, and the next place is left out.",
  "try": "Compare with dense_rank() and row_number().",
  "viva": [
   "What is the difference between RANK and DENSE_RANK?",
   "After two first places RANK goes on with 3, DENSE_RANK with 2."
  ],
  "iv": {
   "n": 9,
   "part": "Salaries and ranks",
   "level": 1,
   "trap": "SELECT ename, sal, row_number() OVER (ORDER BY sal DESC)\nFROM emp;",
   "why": "Two people with the same salary get different places.",
   "ways": [],
   "follow": [
    [
     "Name the three functions and the result for 9, 7, 7, 5.",
     "row_number: 1, 2, 3, 4. rank: 1, 2, 2, 4. dense_rank: 1, 2, 2, 3."
    ]
   ],
   "now": true,
   "hints": [
    "Each row must stay, and gets a number that depends on the order of the salaries.",
    "Three functions give numbers: row_number, dense_rank and rank. Only one of them gives 1, 2, 2, 4."
   ],
   "shape": "SELECT …, rank() OVER (ORDER BY … DESC)\nFROM …;",
   "ex": "rank gives equal salaries the same place and then jumps. row_number would give 1, 2, 3, 4, and dense_rank 1, 2, 2, 3."
  },
  "out": {
   "cols": [
    "ename",
    "sal",
    "rank() OVER (ORDER BY sal DESC)"
   ],
   "rows": [
    [
     "Lata",
     95000,
     1
    ],
    [
     "Joseph",
     62000,
     2
    ],
    [
     "Kabir",
     58000,
     3
    ],
    [
     "Meenal",
     55000,
     4
    ],
    [
     "Anil",
     48000,
     5
    ],
    [
     "Lalit",
     48000,
     5
    ],
    [
     "Kamal",
     30000,
     7
    ],
    [
     "Mohini",
     27000,
     8
    ]
   ],
   "n": 14
  },
  "answer": "SELECT ename, sal, rank() OVER (ORDER BY sal DESC)\nFROM emp;"
 },
 {
  "id": "topeach",
  "group": "Sets and windows",
  "db": "college",
  "name": "The best of each course",
  "note": "Show for each course the student or students with the highest marks: code, roll, marks.",
  "try": "Show the best two of each course.",
  "viva": [
   "What does PARTITION BY do?",
   "It starts the window function again for each group, but keeps every row."
  ],
  "out": {
   "cols": [
    "code",
    "roll",
    "marks"
   ],
   "rows": [
    [
     "CS101",
     8,
     91
    ],
    [
     "CS201",
     1,
     91
    ],
    [
     "CS301",
     8,
     91
    ],
    [
     "DS201",
     10,
     94
    ],
    [
     "DS301",
     10,
     89
    ],
    [
     "EC101",
     3,
     74
    ],
    [
     "EC101",
     7,
     74
    ],
    [
     "EC201",
     3,
     66
    ]
   ],
   "n": 9
  },
  "answer": "SELECT code, roll, marks\nFROM (SELECT code, roll, marks, rank() OVER (PARTITION BY code ORDER BY marks DESC) AS r FROM enrol WHERE marks IS NOT NULL)\nWHERE r = 1;"
 },
 {
  "id": "running",
  "group": "Sets and windows",
  "db": "bank",
  "name": "A running total",
  "note": "Show for account 13: date, amount and the sum of all amounts up to this entry.",
  "try": "Do it for all accounts with PARTITION BY.",
  "viva": [
   "Which rows does a window with ORDER BY contain?",
   "All rows from the first up to the present one, together with rows that are equal in the order."
  ],
  "iv": {
   "n": 34,
   "part": "Totals and tables turned round",
   "level": 2,
   "trap": "SELECT made_on, amount, sum(amount) OVER ()\nFROM entry\nWHERE acc_no = 13;",
   "why": "Without ORDER BY in the window each row shows the total of all rows.",
   "ways": [],
   "follow": [
    [
     "What happens with two entries on one day if you sort only by the day?",
     "Both get the same total, because the default window includes all rows of the same day. Add entry_id."
    ]
   ],
   "now": true,
   "hints": [
    "Every row stays, and gets the sum of all rows up to itself.",
    "sum(amount) OVER (ORDER BY …) adds up as it goes. If two entries have the same date, entry_id decides."
   ],
   "shape": "SELECT …, sum(…) OVER (ORDER BY …)\nFROM …\nWHERE … = …;",
   "ex": "With ORDER BY in the window, sum takes all rows from the first to the present one. entry_id makes the order clear when two entries have the same date."
  },
  "out": {
   "cols": [
    "made_on",
    "amount",
    "sum(amount) OVER (ORDER BY made_on, entry_id)"
   ],
   "rows": [
    [
     "2025-01-04",
     50000,
     50000
    ],
    [
     "2025-02-01",
     -5000,
     45000
    ]
   ],
   "n": 2
  },
  "answer": "SELECT made_on, amount, sum(amount) OVER (ORDER BY made_on, entry_id)\nFROM entry\nWHERE acc_no = 13;"
 },
 {
  "id": "alternate",
  "group": "Classic lab questions",
  "db": "company",
  "name": "Every second row",
  "note": "Show the 1st, 3rd, 5th … employee in the order of the employee number. Show number and name.",
  "try": "Show the even rows.",
  "viva": [
   "Why not use empno % 2?",
   "Employee numbers can have gaps. The position has to be counted."
  ],
  "out": {
   "cols": [
    "empno",
    "ename"
   ],
   "rows": [
    [
     1001,
     "Lata"
    ],
    [
     1003,
     "Kabir"
    ],
    [
     1005,
     "Anil"
    ],
    [
     1007,
     "Jaya"
    ],
    [
     1009,
     "Kamal"
    ],
    [
     1011,
     "Bina"
    ],
    [
     1013,
     "Rekha"
    ]
   ],
   "n": 7
  },
  "answer": "SELECT empno, ename\nFROM (SELECT empno, ename, row_number() OVER (ORDER BY empno) AS n FROM emp)\nWHERE n % 2 = 1;"
 },
 {
  "id": "nthrows",
  "group": "Classic lab questions",
  "db": "company",
  "name": "Only some positions",
  "note": "Show the 3rd, 4th and 9th employee in the order of the employee number. Show number and name.",
  "try": "Show the last three rows.",
  "viva": [
   "What is ROWNUM in Oracle?",
   "A number that is given while rows are fetched. ROWNUM = 3 finds nothing, because the first row never becomes the third."
  ],
  "out": {
   "cols": [
    "empno",
    "ename"
   ],
   "rows": [
    [
     1003,
     "Kabir"
    ],
    [
     1004,
     "Meenal"
    ],
    [
     1009,
     "Kamal"
    ]
   ],
   "n": 3
  },
  "answer": "SELECT empno, ename\nFROM (SELECT empno, ename, row_number() OVER (ORDER BY empno) AS n FROM emp)\nWHERE n IN (3, 4, 9);"
 },
 {
  "id": "topfive",
  "group": "Classic lab questions",
  "db": "company",
  "name": "The five best paid",
  "note": "Show name and salary of the five best paid employees. With equal salaries, the smaller employee number comes first.",
  "try": "Leave out empno and read the note about ties.",
  "viva": [
   "How do other systems limit the rows?",
   "SQL Server uses TOP, Oracle and the standard use FETCH FIRST 5 ROWS ONLY."
  ],
  "ordered": true,
  "out": {
   "cols": [
    "ename",
    "sal"
   ],
   "rows": [
    [
     "Lata",
     95000
    ],
    [
     "Joseph",
     62000
    ],
    [
     "Kabir",
     58000
    ],
    [
     "Meenal",
     55000
    ],
    [
     "Anil",
     48000
    ]
   ],
   "n": 5
  },
  "answer": "SELECT ename, sal\nFROM emp\nORDER BY sal DESC, empno\nLIMIT 5;"
 },
 {
  "id": "triangle",
  "group": "Classic lab questions",
  "db": "company",
  "name": "Three, two, one",
  "note": "Show the first six employees by number in three rows: three names in the first, two in the second, one in the third. Use a comma and a space between names, and call the column line.",
  "try": "Make four rows out of ten names.",
  "viva": [
   "What does GROUP_CONCAT do?",
   "It joins the texts of a group into one. The standard calls it LISTAGG, PostgreSQL STRING_AGG."
  ],
  "ordered": true,
  "out": {
   "cols": [
    "line"
   ],
   "rows": [
    [
     "Lata, Joseph, Kabir"
    ],
    [
     "Meenal, Anil"
    ],
    [
     "Lalit"
    ]
   ],
   "n": 3
  },
  "answer": "WITH n AS (SELECT ename, row_number() OVER (ORDER BY empno) AS k FROM emp) SELECT group_concat(ename, ', ' ORDER BY k) AS line\nFROM n\nWHERE k <= 6\nGROUP BY CASE WHEN k <= 3 THEN 1 WHEN k <= 5 THEN 2 ELSE 3 END\nORDER BY min(k);"
 },
 {
  "id": "dupes",
  "group": "Classic lab questions",
  "db": "company",
  "name": "Find repeated values",
  "note": "Which salaries does more than one employee have? Show the salary and how many have it.",
  "try": "Show the names too, with group_concat.",
  "viva": [
   "How do you find duplicate rows?",
   "Group by all columns that should be unique and keep the groups with more than one row."
  ],
  "out": {
   "cols": [
    "sal",
    "count(*)"
   ],
   "rows": [
    [
     27000,
     2
    ],
    [
     48000,
     2
    ]
   ],
   "n": 2
  },
  "answer": "SELECT sal, count(*)\nFROM emp\nGROUP BY sal\nHAVING count(*) > 1;"
 },
 {
  "id": "insert",
  "group": "Change the data",
  "db": "college",
  "name": "Add rows",
  "note": "A new student arrives: roll 15, Om Tiwari, department 4, from Rewa, born on 2006-05-20. Add the row.",
  "try": "Try department 9 and read the message.",
  "viva": [
   "What does referential integrity mean?",
   "A foreign key must point to a row that exists, or be NULL."
  ],
  "check": [
   [
    "SELECT * FROM student",
    "the table student"
   ]
  ],
  "answer": "INSERT INTO student VALUES (15, 'Om Tiwari', 4, 'Rewa', '2006-05-20');"
 },
 {
  "id": "update",
  "group": "Change the data",
  "db": "company",
  "name": "Change several rows at once",
  "note": "Give a rise with one statement: 10 percent for clerks, 5 percent for salesmen. All others stay as they are.",
  "try": "What happens without the WHERE?",
  "viva": [
   "What does UPDATE without WHERE do?",
   "It changes every row of the table."
  ],
  "check": [
   [
    "SELECT empno, round(sal, 2) FROM emp",
    "the salaries"
   ]
  ],
  "answer": "UPDATE emp SET sal = sal * CASE job WHEN 'Clerk' THEN 1.10 WHEN 'Salesman' THEN 1.05 END\nWHERE job IN ('Clerk', 'Salesman');"
 },
 {
  "id": "delete",
  "group": "Change the data",
  "db": "library",
  "name": "Remove rows",
  "note": "Delete the issue records of books that were returned without a fine.",
  "try": "Try to delete book 1. Why is it refused?",
  "viva": [
   "What is the difference between DELETE, TRUNCATE and DROP?",
   "DELETE removes chosen rows, TRUNCATE all rows, DROP the table itself."
  ],
  "check": [
   [
    "SELECT * FROM issue",
    "the table issue"
   ]
  ],
  "answer": "DELETE\nFROM issue\nWHERE returned IS NOT NULL AND fine = 0;"
 },
 {
  "id": "deldup",
  "group": "Change the data",
  "db": "company",
  "name": "Delete repeated rows",
  "note": "The table list(name, city) has repeated rows. Delete them so that each pair of name and city is left once.",
  "try": "Add UNIQUE (name, city), so that it can not happen again.",
  "viva": [
   "How can equal rows be told apart?",
   "By a hidden address: rowid in SQLite and Oracle, ctid in PostgreSQL."
  ],
  "setup": "CREATE TABLE list (name VARCHAR(20), city VARCHAR(20)); INSERT INTO list VALUES ('Asha','Jabalpur'),('Ravi','Bhopal'),('Asha','Jabalpur'),('Meena','Indore'),('Ravi','Bhopal'),('Ravi','Indore'),('Asha','Jabalpur');",
  "check": [
   [
    "SELECT * FROM list",
    "the table list"
   ]
  ],
  "iv": {
   "n": 11,
   "part": "Repeats and cleaning",
   "level": 2,
   "why": "",
   "ways": [],
   "follow": [
    [
     "How do you find out first what would be deleted?",
     "Write a SELECT with the same WHERE and look at the rows."
    ],
    [
     "And if the table has no key at all?",
     "Oracle and SQLite have rowid, PostgreSQL has ctid. Or copy the different rows into a new table."
    ]
   ],
   "hints": [
    "Decide which row of each pair may stay. All the others go.",
    "SQLite gives each row a hidden number, rowid. The smallest rowid of each (name, city) stays."
   ],
   "shape": "DELETE\nFROM …\nWHERE … NOT IN (SELECT min(…) FROM … GROUP BY …);",
   "ex": "The inner query finds one rowid for each different pair, the smallest. DELETE removes every row whose rowid is not in that list."
  },
  "answer": "DELETE\nFROM list\nWHERE rowid NOT IN (SELECT min(rowid) FROM list GROUP BY name, city);"
 },
 {
  "id": "delalt",
  "group": "Change the data",
  "db": "company",
  "name": "Delete every second row",
  "note": "Delete the 2nd, 4th, 6th … employee record of the table copy, in the order of empno.",
  "try": "Do it in the real table emp. Which rule stops you?",
  "viva": [
   "Why does this work on a copy but not on emp?",
   "emp.mgr points to emp.empno. A manager with people below can not be deleted."
  ],
  "setup": "CREATE TABLE copy AS SELECT empno, ename, sal FROM emp;",
  "check": [
   [
    "SELECT * FROM copy",
    "the table copy"
   ]
  ],
  "answer": "DELETE\nFROM copy\nWHERE empno IN (SELECT empno FROM (SELECT empno, row_number() OVER (ORDER BY empno) AS n FROM copy) WHERE n % 2 = 0);"
 },
 {
  "id": "create",
  "group": "Change the data",
  "db": "college",
  "name": "Create a table with rules",
  "note": "Create the table hostel with room (integer, primary key), roll (integer, points to student, each student only once) and fee (integer, never negative). All three rules must be checked by the database.",
  "try": "Insert a fee of -5.",
  "viva": [
   "Name the constraints of SQL.",
   "PRIMARY KEY, UNIQUE, NOT NULL, CHECK, FOREIGN KEY, and DEFAULT for a value that is left out."
  ],
  "check": [
   [
    "INSERT INTO hostel (room, roll, fee) VALUES (1, 1, 5000)",
    "a correct row"
   ],
   [
    "INSERT INTO hostel (room, roll, fee) VALUES (1, 2, 5000)",
    "the same room twice"
   ],
   [
    "INSERT INTO hostel (room, roll, fee) VALUES (2, 1, 5000)",
    "the same student twice"
   ],
   [
    "INSERT INTO hostel (room, roll, fee) VALUES (3, 99, 5000)",
    "a student who does not exist"
   ],
   [
    "INSERT INTO hostel (room, roll, fee) VALUES (4, 3, -5)",
    "a negative fee"
   ],
   [
    "SELECT room, roll, fee FROM hostel",
    "the rows of hostel"
   ]
  ],
  "answer": "CREATE TABLE hostel (room INTEGER PRIMARY KEY, roll INTEGER UNIQUE REFERENCES student(roll), fee INTEGER CHECK (fee >= 0));"
 },
 {
  "id": "alter",
  "group": "Change the data",
  "db": "college",
  "name": "Change a table",
  "note": "Add the column email to student, and set it to the text 'none' for all students from Jabalpur.",
  "try": "Remove the column again with DROP COLUMN.",
  "viva": [
   "Is ALTER TABLE part of DDL or DML?",
   "DDL, because it changes the structure. UPDATE changes data and is DML."
  ],
  "check": [
   [
    "SELECT roll, email FROM student",
    "the column email"
   ]
  ],
  "answer": "ALTER TABLE student ADD COLUMN email VARCHAR(40);\nUPDATE student SET email = 'none'\nWHERE city = 'Jabalpur';"
 },
 {
  "id": "view",
  "group": "Change the data",
  "db": "college",
  "name": "A view",
  "note": "Create the view result with student name, course title and marks of all entries that have marks.",
  "try": "Change a mark in enrol and look at the view again.",
  "viva": [
   "Does a view store data?",
   "No. It stores the query, which runs again each time. A materialized view stores the rows."
  ],
  "check": [
   [
    "SELECT * FROM result",
    "the view result"
   ]
  ],
  "answer": "CREATE VIEW result(name, title, marks) AS SELECT s.name, c.title, e.marks\nFROM enrol e\nJOIN student s ON s.roll = e.roll\nJOIN course c ON c.code = e.code\nWHERE e.marks IS NOT NULL;"
 },
 {
  "id": "transfer",
  "group": "Transactions and triggers",
  "db": "bank",
  "name": "Transfer money",
  "note": "Move 500 from account 11 to account 12. Both changes must happen together: use a transaction and save it.",
  "try": "Take 500 from account 14 instead. Which rule protects the bank?",
  "viva": [
   "What does ACID stand for?",
   "Atomicity, consistency, isolation and durability."
  ],
  "check": [
   [
    "SELECT acc_no, balance FROM account",
    "the balances"
   ]
  ],
  "answer": "BEGIN;\nUPDATE account SET balance = balance - 500 WHERE acc_no = 11;\nUPDATE account SET balance = balance + 500 WHERE acc_no = 12;\nCOMMIT;"
 },
 {
  "id": "savepoint",
  "group": "Transactions and triggers",
  "db": "bank",
  "name": "Go back a part of the way",
  "note": "In one transaction: add 100 to account 14, set a savepoint, add 9999 to account 15, go back to the savepoint, and save the rest.",
  "try": "Use ROLLBACK without TO. What is left?",
  "viva": [
   "What is a savepoint?",
   "A mark inside a transaction. ROLLBACK TO goes back to it without giving up the whole transaction."
  ],
  "check": [
   [
    "SELECT acc_no, balance FROM account",
    "the balances"
   ]
  ],
  "answer": "BEGIN;\nUPDATE account SET balance = balance + 100 WHERE acc_no = 14;\nSAVEPOINT a;\nUPDATE account SET balance = balance + 9999 WHERE acc_no = 15;\nROLLBACK TO a;\nCOMMIT;"
 },
 {
  "id": "trigaudit",
  "group": "Transactions and triggers",
  "db": "bank",
  "name": "A trigger that writes a log",
  "note": "Create a trigger that writes a row into audit (acc_no, old_bal, new_bal) whenever a balance is changed.",
  "try": "Write no row if the balance stays the same, with WHEN.",
  "viva": [
   "What are old and new in a trigger?",
   "The row before and after the change. INSERT has only new, DELETE only old."
  ],
  "check": [
   [
    "UPDATE account SET balance = balance + 10 WHERE acc_no IN (11, 13)",
    "a change of two balances"
   ],
   [
    "SELECT acc_no, old_bal, new_bal FROM audit",
    "the table audit"
   ]
  ],
  "answer": "CREATE TRIGGER log_balance AFTER UPDATE OF balance ON account\nBEGIN\n  INSERT INTO audit (acc_no, old_bal, new_bal) VALUES (old.acc_no, old.balance, new.balance);\nEND;"
 },
 {
  "id": "trigdup",
  "group": "Transactions and triggers",
  "db": "college",
  "name": "A trigger that acts like a primary key",
  "note": "The table visitor(id, name) has no key. Create a trigger that refuses a second row with the same id.",
  "try": "Also stop an UPDATE that makes two ids equal.",
  "viva": [
   "Why is a primary key better than this trigger?",
   "It is shorter, it is checked with an index, and it also works when two people insert at the same moment."
  ],
  "setup": "CREATE TABLE visitor (id INTEGER, name VARCHAR(20)); INSERT INTO visitor VALUES (1,'Asha');",
  "check": [
   [
    "INSERT INTO visitor VALUES (2,'Ravi')",
    "a new id"
   ],
   [
    "INSERT INTO visitor VALUES (1,'Meena')",
    "an id that is already there"
   ],
   [
    "SELECT * FROM visitor",
    "the table visitor"
   ]
  ],
  "answer": "CREATE TRIGGER no_twice BEFORE INSERT ON visitor WHEN EXISTS (SELECT 1 FROM visitor WHERE id = new.id)\nBEGIN\n  SELECT RAISE(ABORT, 'this id is already there');\nEND;"
 },
 {
  "id": "trigcascade",
  "group": "Transactions and triggers",
  "db": "college",
  "name": "A trigger in place of ON DELETE CASCADE",
  "note": "A student can not be deleted while there are entries in enrol. Create a trigger that first deletes these entries.",
  "try": "Which definition of the foreign key does the same?",
  "viva": [
   "What do CASCADE, SET NULL and RESTRICT do?",
   "CASCADE deletes the dependent rows, SET NULL empties their foreign key, RESTRICT refuses the deletion."
  ],
  "check": [
   [
    "DELETE FROM student WHERE roll = 1",
    "deleting student 1"
   ],
   [
    "SELECT roll, code FROM enrol",
    "the table enrol"
   ],
   [
    "SELECT roll FROM student",
    "the table student"
   ]
  ],
  "answer": "CREATE TRIGGER del_enrol BEFORE DELETE ON student\nBEGIN\n  DELETE FROM enrol WHERE roll = old.roll;\nEND;"
 },
 {
  "id": "trigtime",
  "group": "Transactions and triggers",
  "db": "company",
  "name": "Closed after 7 o'clock",
  "note": "Create a trigger on emp that refuses every INSERT, UPDATE and DELETE from 7 o'clock in the evening on, with the error -20001. SYSDATE gives the time. For the test RowCall sets the clock with ALTER SYSTEM SET FIXED_DATE.",
  "try": "Also close on Saturdays and Sundays.",
  "viva": [
   "What is a statement trigger?",
   "A trigger without FOR EACH ROW. It fires once for the whole statement, even if no row changes."
  ],
  "check": [
   [
    "ALTER SYSTEM SET FIXED_DATE = '2025-03-03-19:05:00'",
    "the clock"
   ],
   [
    "DELETE FROM emp WHERE empno = 1012",
    "a deletion at 19:05"
   ],
   [
    "UPDATE emp SET sal = sal + 1",
    "an update at 19:05"
   ],
   [
    "INSERT INTO emp SELECT 1999, 'Test', job, mgr, hiredate, sal, comm, deptno FROM emp WHERE empno = 1012",
    "a new row at 19:05"
   ],
   [
    "ALTER SYSTEM SET FIXED_DATE = '2025-03-03-18:59:00'",
    "the clock"
   ],
   [
    "DELETE FROM emp WHERE empno = 1012",
    "a deletion at 18:59"
   ],
   [
    "SELECT empno, sal FROM emp",
    "the table emp"
   ]
  ],
  "answer": "CREATE OR REPLACE TRIGGER office_hours\nBEFORE INSERT OR UPDATE OR DELETE ON emp\nBEGIN\n  IF TO_NUMBER(TO_CHAR(SYSDATE, 'HH24')) >= 19 THEN\n    RAISE_APPLICATION_ERROR(-20001, 'Closed after 7 o''clock');\n  END IF;\nEND;\n/"
 },
 {
  "id": "trigday",
  "group": "Transactions and triggers",
  "db": "company",
  "name": "No deletion on Sundays",
  "note": "Create a trigger on emp that refuses every DELETE on a Sunday. SYSDATE gives the day. For the test RowCall sets the clock with ALTER SYSTEM SET FIXED_DATE.",
  "try": "TO_CHAR(SYSDATE, 'DAY') fills up with blanks. Why does a comparison with 'SUNDAY' fail?",
  "viva": [
   "What is a BEFORE trigger good for?",
   "It can check or stop a change before anything is written."
  ],
  "check": [
   [
    "ALTER SYSTEM SET FIXED_DATE = '2025-03-02-10:00:00'",
    "the clock"
   ],
   [
    "DELETE FROM emp WHERE empno = 1012",
    "a deletion on Sunday, 2 March 2025"
   ],
   [
    "ALTER SYSTEM SET FIXED_DATE = '2025-03-03-10:00:00'",
    "the clock"
   ],
   [
    "DELETE FROM emp WHERE empno = 1012",
    "a deletion on Monday"
   ],
   [
    "SELECT empno FROM emp",
    "the table emp"
   ]
  ],
  "answer": "CREATE OR REPLACE TRIGGER no_sunday\nBEFORE DELETE ON emp\nBEGIN\n  IF TO_CHAR(SYSDATE, 'DY') = 'SUN' THEN\n    RAISE_APPLICATION_ERROR(-20002, 'No deletion on Sundays');\n  END IF;\nEND;\n/"
 },
 {
  "id": "trigview",
  "group": "Transactions and triggers",
  "db": "company",
  "name": "Insert into a view",
  "note": "The view staff joins emp and dept, so it can not be changed directly. Create an INSTEAD OF trigger: an INSERT into staff (empno, ename, dname) adds the employee to emp, with the number of the department that has this name.",
  "try": "What happens with a department that does not exist?",
  "viva": [
   "When is a view not updatable by itself?",
   "When a row of the view does not belong to exactly one row of one table: with joins, groups or DISTINCT."
  ],
  "setup": "CREATE VIEW staff AS SELECT empno, ename, dname FROM emp JOIN dept ON emp.deptno = dept.deptno;",
  "check": [
   [
    "INSERT INTO staff VALUES (2001, 'Kiran', (SELECT min(dname) FROM dept))",
    "a new row in staff"
   ],
   [
    "SELECT empno, ename, deptno FROM emp",
    "the table emp"
   ]
  ],
  "answer": "CREATE OR REPLACE TRIGGER staff_insert\nINSTEAD OF INSERT ON staff\nFOR EACH ROW\nDECLARE\n  v_dept dept.deptno%TYPE;\nBEGIN\n  SELECT deptno INTO v_dept FROM dept WHERE dname = :NEW.dname;\n  INSERT INTO emp (empno, ename, deptno) VALUES (:NEW.empno, :NEW.ename, v_dept);\nEND;\n/"
 },
 {
  "id": "trigmutate",
  "group": "Transactions and triggers",
  "db": "company",
  "name": "The mutating table",
  "note": "Nobody may earn more than 3 times the average salary. This trigger stops with ORA-04091, because a row trigger can not read its own table. Repair it: a trigger without FOR EACH ROW may read the table after the statement.",
  "try": "Print the name of the person before the error.",
  "viva": [
   "What is the mutating table error?",
   "A row trigger reads or changes the table whose rows are just being changed. The content is not settled at that moment, so Oracle refuses."
  ],
  "start": "CREATE OR REPLACE TRIGGER fair_pay\nAFTER INSERT OR UPDATE ON emp\nFOR EACH ROW\nDECLARE\n  v_avg NUMBER;\nBEGIN\n  SELECT avg(sal) INTO v_avg FROM emp;\n  IF :NEW.sal > 3 * v_avg THEN\n    RAISE_APPLICATION_ERROR(-20003, 'Too far above the average');\n  END IF;\nEND;\n/",
  "check": [
   [
    "UPDATE emp SET sal = sal + 100 WHERE empno = 1012",
    "a small rise"
   ],
   [
    "UPDATE emp SET sal = sal * 50 WHERE empno = 1012",
    "a salary far too high"
   ],
   [
    "SELECT empno, sal FROM emp",
    "the salaries"
   ]
  ],
  "answer": "CREATE OR REPLACE TRIGGER fair_pay\nAFTER INSERT OR UPDATE ON emp\nDECLARE\n  v_n NUMBER;\nBEGIN\n  SELECT count(*) INTO v_n FROM emp\n  WHERE sal > 3 * (SELECT avg(sal) FROM emp);\n  IF v_n > 0 THEN\n    RAISE_APPLICATION_ERROR(-20003, 'Too far above the average');\n  END IF;\nEND;\n/"
 },
 {
  "id": "plblock",
  "group": "PL/SQL",
  "db": "company",
  "name": "The first block",
  "note": "Write a PL/SQL block with two variables. Read the lowest and the highest salary of emp into them and print both in one line, with ' to ' between them.",
  "try": "Print the difference too.",
  "viva": [
   "Name the parts of a PL/SQL block.",
   "DECLARE, BEGIN, EXCEPTION and END. Only BEGIN and END are needed. A block without a name is an anonymous block."
  ],
  "check": [
   [
    "#output",
    "the printed line"
   ]
  ],
  "answer": "DECLARE\n  v_low  emp.sal%TYPE;\n  v_high emp.sal%TYPE;\nBEGIN\n  SELECT min(sal), max(sal) INTO v_low, v_high FROM emp;\n  DBMS_OUTPUT.PUT_LINE(v_low || ' to ' || v_high);\nEND;\n/"
 },
 {
  "id": "plif",
  "group": "PL/SQL",
  "db": "company",
  "name": "IF and the salary classes",
  "note": "For employee 1003 print the name, a blank and the class: 'high' from 60000 on, 'middle' from 35000 on, else 'low'.",
  "try": "Write it with CASE.",
  "viva": [
   "What does %TYPE do?",
   "The variable gets the type of the column. If the column changes, the program still fits."
  ],
  "check": [
   [
    "#output",
    "the printed line"
   ]
  ],
  "answer": "DECLARE\n  v_name emp.ename%TYPE;\n  v_sal  emp.sal%TYPE;\nBEGIN\n  SELECT ename, sal INTO v_name, v_sal FROM emp WHERE empno = 1003;\n  IF v_sal >= 60000 THEN\n    DBMS_OUTPUT.PUT_LINE(v_name || ' high');\n  ELSIF v_sal >= 35000 THEN\n    DBMS_OUTPUT.PUT_LINE(v_name || ' middle');\n  ELSE\n    DBMS_OUTPUT.PUT_LINE(v_name || ' low');\n  END IF;\nEND;\n/"
 },
 {
  "id": "plloop",
  "group": "PL/SQL",
  "db": "company",
  "name": "A loop",
  "note": "Print the table of 7 from 7 x 1 = 7 to 7 x 10 = 70, one line each.",
  "try": "Write it with WHILE, and with LOOP and EXIT WHEN.",
  "viva": [
   "Which loops does PL/SQL have?",
   "LOOP with EXIT WHEN, WHILE, FOR with a range, and FOR with a cursor."
  ],
  "check": [
   [
    "#output",
    "the printed lines"
   ]
  ],
  "answer": "BEGIN\n  FOR i IN 1..10 LOOP\n    DBMS_OUTPUT.PUT_LINE('7 x ' || i || ' = ' || 7 * i);\n  END LOOP;\nEND;\n/"
 },
 {
  "id": "pldml",
  "group": "PL/SQL",
  "db": "company",
  "name": "SELECT, INSERT, UPDATE, DELETE in a block",
  "note": "In one block: insert the department 60, 'Training', 'Rewa' into dept. Raise all salaries of department 20 by 1000. Delete employee 1012. Then count the rows of emp and print the number.",
  "try": "Print SQL%ROWCOUNT after the UPDATE.",
  "viva": [
   "What is an implicit cursor?",
   "The cursor that Oracle opens by itself for each SQL statement. SQL%ROWCOUNT, SQL%FOUND and SQL%NOTFOUND ask about the last one."
  ],
  "check": [
   [
    "#output",
    "the printed number"
   ],
   [
    "SELECT * FROM dept",
    "the table dept"
   ],
   [
    "SELECT empno, sal FROM emp",
    "the table emp"
   ]
  ],
  "answer": "DECLARE\n  v_n NUMBER;\nBEGIN\n  INSERT INTO dept VALUES (60, 'Training', 'Rewa');\n  UPDATE emp SET sal = sal + 1000 WHERE deptno = 20;\n  DELETE FROM emp WHERE empno = 1012;\n  SELECT count(*) INTO v_n FROM emp;\n  DBMS_OUTPUT.PUT_LINE(v_n);\nEND;\n/"
 },
 {
  "id": "pldelete",
  "group": "PL/SQL",
  "db": "company",
  "name": "Delete a record: 1 or 0",
  "note": "Create the function del_emp(p_no NUMBER) RETURN NUMBER. It deletes the employee with this number and returns 1. If there is no such employee, it returns 0.",
  "try": "Return -1 if other employees still have this one as manager.",
  "viva": [
   "Why does DELETE not raise NO_DATA_FOUND?",
   "Only SELECT INTO does. A DELETE that finds nothing is no error, so ask SQL%ROWCOUNT."
  ],
  "check": [
   [
    "DECLARE a NUMBER; BEGIN a := del_emp(1012); DBMS_OUTPUT.PUT_LINE(a); END;",
    "del_emp(1012)"
   ],
   [
    "DECLARE a NUMBER; BEGIN a := del_emp(5); DBMS_OUTPUT.PUT_LINE(a); END;",
    "del_emp(5), a number that does not exist"
   ],
   [
    "SELECT empno FROM emp",
    "the table emp"
   ]
  ],
  "answer": "CREATE OR REPLACE FUNCTION del_emp(p_no NUMBER) RETURN NUMBER IS\nBEGIN\n  DELETE FROM emp WHERE empno = p_no;\n  IF SQL%ROWCOUNT > 0 THEN\n    RETURN 1;\n  ELSE\n    RETURN 0;\n  END IF;\nEND;\n/"
 },
 {
  "id": "plcursor",
  "group": "PL/SQL",
  "db": "company",
  "name": "Name and hire date with a cursor",
  "note": "Print the name, a blank and the hire date of every employee, in the order of empno. Use a cursor.",
  "try": "Write it in four lines with a cursor FOR loop.",
  "viva": [
   "Name the four steps of an explicit cursor.",
   "Declare, open, fetch and close."
  ],
  "check": [
   [
    "#output",
    "the printed lines"
   ]
  ],
  "answer": "DECLARE\n  CURSOR c IS SELECT ename, hiredate FROM emp ORDER BY empno;\n  v_name emp.ename%TYPE;\n  v_date emp.hiredate%TYPE;\nBEGIN\n  OPEN c;\n  LOOP\n    FETCH c INTO v_name, v_date;\n    EXIT WHEN c%NOTFOUND;\n    DBMS_OUTPUT.PUT_LINE(v_name || ' ' || v_date);\n  END LOOP;\n  CLOSE c;\nEND;\n/"
 },
 {
  "id": "plfive",
  "group": "PL/SQL",
  "db": "company",
  "name": "The five best paid with a cursor",
  "note": "Print the name, a blank and the salary of the five best paid employees, highest first. With equal salaries the smaller empno comes first.",
  "try": "What changes if the fifth and the sixth earn the same?",
  "viva": [
   "What does %ROWCOUNT of a cursor give?",
   "The number of rows fetched so far."
  ],
  "check": [
   [
    "#output",
    "the printed lines"
   ]
  ],
  "answer": "DECLARE\n  CURSOR c IS SELECT ename, sal FROM emp ORDER BY sal DESC, empno;\nBEGIN\n  FOR r IN c LOOP\n    DBMS_OUTPUT.PUT_LINE(r.ename || ' ' || r.sal);\n    EXIT WHEN c%ROWCOUNT = 5;\n  END LOOP;\nEND;\n/"
 },
 {
  "id": "plparam",
  "group": "PL/SQL",
  "db": "company",
  "name": "A cursor with a parameter",
  "note": "For each department in the order of deptno print its name. Below it print the names of its employees in the order of empno, each with '- ' in front. Use a cursor with the department as parameter.",
  "try": "Print 'nobody' for an empty department.",
  "viva": [
   "What is a nested cursor?",
   "A cursor that runs inside the loop of another one, usually with a value of the outer row as parameter."
  ],
  "check": [
   [
    "#output",
    "the printed lines"
   ]
  ],
  "answer": "DECLARE\n  CURSOR d IS SELECT deptno, dname FROM dept ORDER BY deptno;\n  CURSOR e(p_dept NUMBER) IS SELECT ename FROM emp WHERE deptno = p_dept ORDER BY empno;\nBEGIN\n  FOR x IN d LOOP\n    DBMS_OUTPUT.PUT_LINE(x.dname);\n    FOR y IN e(x.deptno) LOOP\n      DBMS_OUTPUT.PUT_LINE('- ' || y.ename);\n    END LOOP;\n  END LOOP;\nEND;\n/"
 },
 {
  "id": "plexc",
  "group": "PL/SQL",
  "db": "company",
  "name": "An exception",
  "note": "Create the procedure show_sal(p_no NUMBER). It prints the name, a blank and the salary. For a number that does not exist it prints 'No such employee' and does not stop with an error.",
  "try": "Search by name and handle TOO_MANY_ROWS.",
  "viva": [
   "Name three predefined exceptions.",
   "NO_DATA_FOUND, TOO_MANY_ROWS and ZERO_DIVIDE. Others are DUP_VAL_ON_INDEX and VALUE_ERROR."
  ],
  "check": [
   [
    "BEGIN show_sal(1005); END;",
    "show_sal(1005)"
   ],
   [
    "BEGIN show_sal(5); END;",
    "show_sal(5)"
   ]
  ],
  "answer": "CREATE OR REPLACE PROCEDURE show_sal(p_no NUMBER) IS\n  v_name emp.ename%TYPE;\n  v_sal  emp.sal%TYPE;\nBEGIN\n  SELECT ename, sal INTO v_name, v_sal FROM emp WHERE empno = p_no;\n  DBMS_OUTPUT.PUT_LINE(v_name || ' ' || v_sal);\nEXCEPTION\n  WHEN NO_DATA_FOUND THEN\n    DBMS_OUTPUT.PUT_LINE('No such employee');\nEND;\n/"
 },
 {
  "id": "plown",
  "group": "PL/SQL",
  "db": "company",
  "name": "An exception of your own",
  "note": "Create the procedure pay(p_no NUMBER, p_amount NUMBER). It adds the amount to the salary. A negative amount is refused with RAISE_APPLICATION_ERROR and the number -20010, and nothing is changed.",
  "try": "Also refuse an employee who does not exist.",
  "viva": [
   "Which numbers may RAISE_APPLICATION_ERROR use?",
   "-20000 to -20999."
  ],
  "check": [
   [
    "BEGIN pay(1012, 500); END;",
    "pay(1012, 500)"
   ],
   [
    "BEGIN pay(1012, -500); END;",
    "pay(1012, -500)"
   ],
   [
    "SELECT empno, sal FROM emp",
    "the salaries"
   ]
  ],
  "answer": "CREATE OR REPLACE PROCEDURE pay(p_no NUMBER, p_amount NUMBER) IS\n  negative EXCEPTION;\nBEGIN\n  IF p_amount < 0 THEN\n    RAISE negative;\n  END IF;\n  UPDATE emp SET sal = sal + p_amount WHERE empno = p_no;\nEXCEPTION\n  WHEN negative THEN\n    RAISE_APPLICATION_ERROR(-20010, 'The amount is negative');\nEND;\n/"
 },
 {
  "id": "plout",
  "group": "PL/SQL",
  "db": "company",
  "name": "IN and OUT parameters",
  "note": "Create the procedure dept_sum(p_dept IN NUMBER, p_n OUT NUMBER, p_total OUT NUMBER). It gives back the number of employees of the department and the sum of their salaries.",
  "try": "Give 0 and not NULL for an empty department.",
  "viva": [
   "What is the difference between IN, OUT and IN OUT?",
   "IN brings a value in and can not be changed. OUT starts as NULL and carries a value back. IN OUT does both."
  ],
  "check": [
   [
    "DECLARE a NUMBER; b NUMBER; BEGIN dept_sum(20, a, b); DBMS_OUTPUT.PUT_LINE(a || ' ' || b); END;",
    "dept_sum(20, …)"
   ],
   [
    "DECLARE a NUMBER; b NUMBER; BEGIN dept_sum(30, a, b); DBMS_OUTPUT.PUT_LINE(a || ' ' || b); END;",
    "dept_sum(30, …)"
   ]
  ],
  "answer": "CREATE OR REPLACE PROCEDURE dept_sum(p_dept IN NUMBER, p_n OUT NUMBER, p_total OUT NUMBER) IS\nBEGIN\n  SELECT count(*), sum(sal) INTO p_n, p_total FROM emp WHERE deptno = p_dept;\nEND;\n/"
 },
 {
  "id": "plfunc",
  "group": "PL/SQL",
  "db": "company",
  "name": "A function inside a query",
  "note": "Create the function yearly(p_sal NUMBER, p_comm NUMBER) RETURN NUMBER. It gives 12 times the salary and the commission together. A missing commission counts as 0. Then it can be used in any SELECT.",
  "try": "Use it in ORDER BY.",
  "viva": [
   "What must a function do that a procedure need not?",
   "It must return a value with RETURN on every way through."
  ],
  "check": [
   [
    "SELECT ename, yearly(sal, comm) FROM emp",
    "SELECT ename, yearly(sal, comm)"
   ]
  ],
  "answer": "CREATE OR REPLACE FUNCTION yearly(p_sal NUMBER, p_comm NUMBER) RETURN NUMBER IS\nBEGIN\n  RETURN 12 * (p_sal + NVL(p_comm, 0));\nEND;\n/"
 },
 {
  "id": "thirdlow",
  "group": "Subqueries",
  "db": "company",
  "name": "The third lowest salary",
  "note": "Show the third lowest of the different salaries, as sal.",
  "try": "Write it with dense_rank().",
  "viva": [
   "What does OFFSET 2 do?",
   "It leaves out the first two rows of the sorted result."
  ],
  "out": {
   "cols": [
    "sal"
   ],
   "rows": [
    [
     22000
    ]
   ],
   "n": 1
  },
  "answer": "SELECT DISTINCT sal\nFROM emp\nORDER BY sal\nLIMIT 1 OFFSET 2;"
 },
 {
  "id": "anyall",
  "group": "Oracle queries",
  "db": "company",
  "name": "ANY and ALL",
  "note": "Which employees earn more than every clerk (job Clerk)? Show ename and sal. Use ALL.",
  "try": "Replace ALL by ANY. Who is new in the result?",
  "viva": [
   "Which function can replace > ALL and > ANY?",
   "> ALL means more than the maximum, > ANY more than the minimum. An empty list is the exception: > ALL is then true for everybody."
  ],
  "out": {
   "cols": [
    "ename",
    "sal"
   ],
   "rows": [
    [
     "Lata",
     95000
    ],
    [
     "Joseph",
     62000
    ],
    [
     "Kabir",
     58000
    ],
    [
     "Meenal",
     55000
    ],
    [
     "Anil",
     48000
    ],
    [
     "Lalit",
     48000
    ],
    [
     "Kamal",
     30000
    ],
    [
     "Mohini",
     27000
    ]
   ],
   "n": 10
  },
  "answer": "SELECT ename, sal\nFROM emp\nWHERE sal > ALL (SELECT sal FROM emp WHERE job = 'Clerk');"
 },
 {
  "id": "hier",
  "group": "Oracle queries",
  "db": "company",
  "name": "A hierarchical query",
  "note": "Create the view tree(lv, ename) with the levels of the company: the person without a manager has level 1, the people below have level 2, and so on. Use START WITH and CONNECT BY PRIOR, or WITH RECURSIVE.",
  "try": "Show the names as a tree: LPAD(' ', 2 * (LEVEL - 1)) || ename.",
  "viva": [
   "What does PRIOR mean?",
   "The value from the row one level above."
  ],
  "check": [
   [
    "SELECT lv, ename FROM tree",
    "the view tree"
   ]
  ],
  "iv": {
   "n": 42,
   "part": "Trees",
   "level": 2,
   "why": "",
   "ways": [],
   "follow": [
    [
     "How does it look without CONNECT BY?",
     "WITH RECURSIVE: first the row without a manager with level 1, then everybody whose manager is already found, with level + 1."
    ]
   ],
   "hints": [
    "Where does the tree begin, and how do you get from one person to the people below?",
    "START WITH mgr IS NULL is the top. CONNECT BY PRIOR empno = mgr goes one step down. LEVEL is the depth."
   ],
   "shape": "CREATE VIEW … AS SELECT LEVEL, …\nFROM … START WITH … IS NULL CONNECT BY PRIOR … = …;",
   "ex": "START WITH takes the person without a manager as level 1. CONNECT BY PRIOR empno = mgr finds the people whose mgr is the empno of the row above. LEVEL counts the steps."
  },
  "answer": "CREATE VIEW tree AS SELECT LEVEL AS lv, ename\nFROM emp START WITH mgr IS NULL CONNECT BY PRIOR empno = mgr;"
 },
 {
  "id": "rownum",
  "group": "Oracle queries",
  "db": "company",
  "name": "ROWNUM",
  "note": "Show ename and sal of the three employees who were hired first. Sort in an inner query and use ROWNUM outside. With equal dates the smaller empno comes first.",
  "try": "Write it without an inner query and read what RowCall says.",
  "viva": [
   "Why does WHERE ROWNUM = 2 never find a row?",
   "The first row gets number 1 and is refused. The next row then gets number 1 again."
  ],
  "out": {
   "cols": [
    "ename",
    "sal"
   ],
   "rows": [
    [
     "Lata",
     95000
    ],
    [
     "Joseph",
     62000
    ],
    [
     "Kamal",
     30000
    ]
   ],
   "n": 3
  },
  "answer": "SELECT ename, sal\nFROM (SELECT ename, sal FROM emp ORDER BY hiredate, empno)\nWHERE ROWNUM <= 3;"
 },
 {
  "id": "inline",
  "group": "Oracle queries",
  "db": "company",
  "name": "An inline view",
  "note": "Show dname and the highest salary of each department that has employees. Calculate the highest salaries in a subquery in FROM (an inline view) and join it to dept.",
  "try": "Add the name of the person who earns it.",
  "viva": [
   "What is an inline view?",
   "A subquery in FROM. It has a name in this one query and is not stored."
  ],
  "out": {
   "cols": [
    "dname",
    "top"
   ],
   "rows": [
    [
     "Accounts",
     95000
    ],
    [
     "Research",
     62000
    ],
    [
     "Sales",
     58000
    ]
   ],
   "n": 3
  },
  "answer": "SELECT d.dname, m.top\nFROM dept d\nJOIN (SELECT deptno, max(sal) AS top FROM emp GROUP BY deptno) m ON m.deptno = d.deptno;"
 },
 {
  "id": "nonequi",
  "group": "Oracle queries",
  "db": "company",
  "name": "A non-equijoin",
  "note": "The table grade(g, low, high) holds salary classes. Show ename and g for every employee. The join condition is a range.",
  "try": "What happens to somebody who fits into no class?",
  "viva": [
   "What is a non-equijoin?",
   "A join whose condition uses something else than =, such as BETWEEN."
  ],
  "setup": "CREATE TABLE grade (g INTEGER, low INTEGER, high INTEGER); INSERT INTO grade VALUES (1, 0, 34999), (2, 35000, 59999), (3, 60000, 1000000);",
  "out": {
   "cols": [
    "ename",
    "g"
   ],
   "rows": [
    [
     "Lata",
     3
    ],
    [
     "Joseph",
     3
    ],
    [
     "Kabir",
     2
    ],
    [
     "Meenal",
     2
    ],
    [
     "Anil",
     2
    ],
    [
     "Lalit",
     2
    ],
    [
     "Jaya",
     1
    ],
    [
     "Suresh",
     1
    ]
   ],
   "n": 14
  },
  "answer": "SELECT e.ename, g.g\nFROM emp e\nJOIN grade g ON e.sal BETWEEN g.low AND g.high;"
 },
 {
  "id": "mydate",
  "group": "Oracle queries",
  "db": "company",
  "name": "Dates of Oracle",
  "note": "Show ename and the hire date in the form 05-MAR-2021, as hired. Use TO_CHAR.",
  "try": "Try 'Day, DD Month YYYY'.",
  "viva": [
   "What do TO_CHAR and TO_DATE do?",
   "TO_CHAR makes a text from a date or number, TO_DATE makes a date from a text. The second value is the format."
  ],
  "out": {
   "cols": [
    "ename",
    "hired"
   ],
   "rows": [
    [
     "Lata",
     "12-APR-2010"
    ],
    [
     "Joseph",
     "06-FEB-2012"
    ],
    [
     "Kabir",
     "19-MAY-2013"
    ],
    [
     "Meenal",
     "01-SEP-2014"
    ],
    [
     "Anil",
     "03-DEC-2015"
    ],
    [
     "Lalit",
     "09-DEC-2016"
    ],
    [
     "Jaya",
     "23-JAN-2019"
    ],
    [
     "Suresh",
     "08-JUN-2018"
    ]
   ],
   "n": 14
  },
  "answer": "SELECT ename, TO_CHAR(hiredate, 'DD-MON-YYYY') AS hired\nFROM emp;"
 },
 {
  "id": "m-null",
  "group": "Find the mistake",
  "db": "college",
  "name": "The empty list",
  "note": "This should show the students without a city. It shows nobody. Repair it.",
  "try": "Ask in Roll call why Arun Das is absent.",
  "viva": [
   "What is NULL = NULL?",
   "Unknown, not true."
  ],
  "start": "SELECT name FROM student WHERE city = NULL;",
  "out": {
   "cols": [
    "name"
   ],
   "rows": [
    [
     "Arun Das"
    ]
   ],
   "n": 1
  },
  "answer": "SELECT name\nFROM student\nWHERE city IS NULL;"
 },
 {
  "id": "m-left",
  "group": "Find the mistake",
  "db": "college",
  "name": "The LEFT JOIN that keeps nobody",
  "note": "Every student should appear, with the marks in CS301 if there are any. Some students are missing. Repair it.",
  "try": "Which step in Roll call loses them?",
  "viva": [
   "Where does a condition on the right table of a LEFT JOIN belong?",
   "Into ON. In WHERE it also removes the rows that the LEFT JOIN has just kept."
  ],
  "start": "SELECT s.name, e.marks\nFROM student s LEFT JOIN enrol e ON e.roll = s.roll\nWHERE e.code = 'CS301';",
  "iv": {
   "n": 23,
   "part": "Joins and missing partners",
   "level": 1,
   "trap": "SELECT s.name, e.marks\nFROM student s LEFT JOIN enrol e ON e.roll = s.roll\nWHERE e.code = 'CS301';",
   "why": "",
   "ways": [],
   "follow": [
    [
     "How do ON and WHERE differ in a LEFT JOIN?",
     "ON decides who is a partner. WHERE runs afterwards and can drop the rows that LEFT JOIN has kept."
    ]
   ],
   "now": true,
   "hints": [
    "Look at what WHERE does with the rows that LEFT JOIN has filled with NULL.",
    "A condition on the right table belongs into ON. There it only decides who is a partner."
   ],
   "shape": "SELECT …\nFROM …\nLEFT JOIN … ON … = … AND … = …;",
   "ex": "In ON the condition says: only the marks of CS301 are partners. Students without them stay, with NULL. In WHERE it would remove those rows again."
  },
  "out": {
   "cols": [
    "name",
    "marks"
   ],
   "rows": [
    [
     "Asha Verma",
     88
    ],
    [
     "Ravi Kumar",
     null
    ],
    [
     "Meena Shah",
     null
    ],
    [
     "Imran Ali",
     72
    ],
    [
     "Kiran Bose",
     null
    ],
    [
     "Pooja Singh",
     null
    ],
    [
     "Rahul Jain",
     null
    ],
    [
     "Sana Mirza",
     91
    ]
   ],
   "n": 14
  },
  "answer": "SELECT s.name, e.marks\nFROM student s\nLEFT JOIN enrol e ON e.roll = s.roll AND e.code = 'CS301';"
 },
 {
  "id": "m-sum",
  "group": "Find the mistake",
  "db": "shop",
  "name": "Too much money",
  "note": "This should show the total of all payments of each customer by name. The numbers for some customers are too high. Repair it.",
  "try": "See how often payment 1 stands in Roll call.",
  "viva": [
   "How do you notice such a mistake?",
   "Compare the sum with the sum of the table without joins. Here SELECT sum(amount) FROM payment."
  ],
  "start": "SELECT c.name, sum(p.amount) AS paid\nFROM customer c\nJOIN orders o ON o.cust_id = c.cust_id\nJOIN item i ON i.order_id = o.order_id\nJOIN payment p ON p.order_id = o.order_id\nGROUP BY c.name;",
  "out": {
   "cols": [
    "name",
    "paid"
   ],
   "rows": [
    [
     "Anita",
     900
    ],
    [
     "Bharat",
     1100
    ],
    [
     "Esha",
     1920
    ]
   ],
   "n": 3
  },
  "answer": "SELECT c.name, sum(p.amount) AS paid\nFROM customer c\nJOIN orders o ON o.cust_id = c.cust_id\nJOIN payment p ON p.order_id = o.order_id\nGROUP BY c.name;"
 },
 {
  "id": "m-notin",
  "group": "Find the mistake",
  "db": "company",
  "name": "Nobody is free",
  "note": "Which departments have no employees? The answer should be Support, but the list is empty. Repair it.",
  "try": "Find the row of emp that causes it.",
  "viva": [
   "Which value makes NOT IN fail?",
   "A NULL in the list."
  ],
  "start": "SELECT dname FROM dept\nWHERE deptno NOT IN (SELECT deptno FROM emp);",
  "out": {
   "cols": [
    "dname"
   ],
   "rows": [
    [
     "Support"
    ]
   ],
   "n": 1
  },
  "answer": "SELECT dname\nFROM dept\nWHERE deptno NOT IN (SELECT deptno FROM emp WHERE deptno IS NOT NULL);"
 },
 {
  "id": "m-cross",
  "group": "Find the mistake",
  "db": "college",
  "name": "Far too many rows",
  "note": "This should show each course with its teacher. It shows every course with every teacher. Repair it.",
  "try": "How many rows does the wrong query give, and why?",
  "viva": [
   "What is a join without a condition called?",
   "Cartesian product, or cross join."
  ],
  "start": "SELECT c.title, t.name\nFROM course c, teacher t;",
  "out": {
   "cols": [
    "title",
    "name"
   ],
   "rows": [
    [
     "Programming in C",
     "Prof. Arjun Rao"
    ],
    [
     "Data Structures",
     "Prof. Arjun Rao"
    ],
    [
     "Database Systems",
     "Dr. Meera Iyer"
    ],
    [
     "Digital Electronics",
     "Dr. Farah Khan"
    ],
    [
     "Signals and Systems",
     "Dr. Farah Khan"
    ],
    [
     "Engineering Drawing",
     "Prof. Vikram Das"
    ],
    [
     "Statistics",
     "Dr. Neha Joshi"
    ],
    [
     "Machine Learning",
     "Dr. Neha Joshi"
    ]
   ],
   "n": 8
  },
  "answer": "SELECT c.title, t.name\nFROM course c\nJOIN teacher t ON t.teacher_id = c.teacher_id;"
 },
 {
  "id": "m-count",
  "group": "Find the mistake",
  "db": "college",
  "name": "One student too many",
  "note": "The number of entries for each course is wrong for a course that nobody has chosen. Repair it.",
  "try": "Which course is it?",
  "viva": [
   "What does COUNT(column) skip?",
   "Rows in which this column is NULL."
  ],
  "start": "SELECT c.code, count(*) AS n\nFROM course c LEFT JOIN enrol e ON e.code = c.code\nGROUP BY c.code;",
  "out": {
   "cols": [
    "code",
    "n"
   ],
   "rows": [
    [
     "CE101",
     0
    ],
    [
     "CS101",
     8
    ],
    [
     "CS201",
     4
    ],
    [
     "CS301",
     6
    ],
    [
     "DS201",
     4
    ],
    [
     "DS301",
     3
    ],
    [
     "EC101",
     2
    ],
    [
     "EC201",
     2
    ]
   ],
   "n": 9
  },
  "answer": "SELECT c.code, count(e.roll) AS n\nFROM course c\nLEFT JOIN enrol e ON e.code = c.code\nGROUP BY c.code;"
 },
 {
  "id": "m-orand",
  "group": "Find the mistake",
  "db": "college",
  "name": "Brackets forgotten",
  "note": "This should show entries in CS101 or CS201 with less than 50 marks. It shows some with more. Repair it.",
  "try": "Write it with IN.",
  "viva": [
   "Which operator binds more strongly, AND or OR?",
   "AND."
  ],
  "start": "SELECT roll, code, marks FROM enrol\nWHERE code = 'CS101' OR code = 'CS201' AND marks < 50;",
  "out": {
   "cols": [
    "roll",
    "code",
    "marks"
   ],
   "rows": [
    [
     2,
     "CS101",
     45
    ],
    [
     2,
     "CS201",
     39
    ],
    [
     5,
     "CS101",
     35
    ],
    [
     13,
     "CS101",
     40
    ]
   ],
   "n": 4
  },
  "answer": "SELECT roll, code, marks\nFROM enrol\nWHERE (code = 'CS101' OR code = 'CS201') AND marks < 50;"
 },
 {
  "id": "m-intdiv",
  "group": "Find the mistake",
  "db": "college",
  "name": "No decimal places",
  "note": "This should show for each course which share of the entries has at least 60 marks, as a number between 0 and 1. It shows only 0 and 1. Repair it.",
  "try": "Show it in percent, rounded to one place.",
  "viva": [
   "What is 7 / 2 in SQL?",
   "3 in SQLite, PostgreSQL and SQL Server, 3.5 in MySQL and Oracle."
  ],
  "start": "SELECT code, sum(marks >= 60) / count(marks) AS share\nFROM enrol GROUP BY code;",
  "out": {
   "cols": [
    "code",
    "share"
   ],
   "rows": [
    [
     "CS101",
     0.5
    ],
    [
     "CS201",
     0.5
    ],
    [
     "CS301",
     1
    ],
    [
     "DS201",
     0.75
    ],
    [
     "DS301",
     0.6666666666666666
    ],
    [
     "EC101",
     1
    ],
    [
     "EC201",
     1
    ],
    [
     "ME101",
     0.5
    ]
   ],
   "n": 8
  },
  "answer": "SELECT code, sum(marks >= 60) * 1.0 / count(marks) AS share\nFROM enrol\nGROUP BY code;"
 },
 {
  "id": "m-mgr",
  "group": "Find the mistake",
  "db": "company",
  "name": "The director is missing",
  "note": "All 14 employees should be in the list with the name of their manager, or NULL. Two are missing. Repair it.",
  "try": "Show \"none\" in place of NULL.",
  "viva": [
   "What happens to a NULL in a join column?",
   "It never finds a partner, because NULL equals nothing."
  ],
  "start": "SELECT e.ename, m.ename AS manager\nFROM emp e JOIN emp m ON m.empno = e.mgr;",
  "out": {
   "cols": [
    "ename",
    "manager"
   ],
   "rows": [
    [
     "Lata",
     null
    ],
    [
     "Joseph",
     "Lata"
    ],
    [
     "Kabir",
     "Lata"
    ],
    [
     "Meenal",
     "Lata"
    ],
    [
     "Anil",
     "Joseph"
    ],
    [
     "Lalit",
     "Joseph"
    ],
    [
     "Jaya",
     "Anil"
    ],
    [
     "Suresh",
     "Lalit"
    ]
   ],
   "n": 14
  },
  "answer": "SELECT e.ename, m.ename AS manager\nFROM emp e\nLEFT JOIN emp m ON m.empno = e.mgr;"
 },
 {
  "id": "m-late",
  "group": "Find the mistake",
  "db": "library",
  "name": "Late books",
  "note": "This should show all issues that came back late, and also those that are still out and were due before 1 March 2025. The second kind is missing. Repair it.",
  "try": "Show the title of the book too.",
  "viva": [
   "Why does returned > due not find books that are still out?",
   "returned is NULL, so the comparison is unknown."
  ],
  "start": "SELECT issue_id FROM issue\nWHERE returned > due;",
  "out": {
   "cols": [
    "issue_id"
   ],
   "rows": [
    [
     2
    ],
    [
     4
    ],
    [
     5
    ],
    [
     6
    ]
   ],
   "n": 4
  },
  "answer": "SELECT issue_id\nFROM issue\nWHERE returned > due OR (returned IS NULL AND due < '2025-03-01');"
 },
 {
  "id": "iv-second",
  "group": "Interview: Salaries and ranks",
  "db": "company",
  "name": "The second highest salary",
  "note": "Show the second highest of the different salaries as sal. If there is none, show NULL and not an empty result.",
  "try": "How do you change it to the n-th highest?",
  "viva": [
   "How do you change it to the n-th highest?",
   "With dense_rank() = n, or with OFFSET n - 1 on the different salaries."
  ],
  "iv": {
   "n": 1,
   "part": "Salaries and ranks",
   "level": 1,
   "trap": "SELECT sal\nFROM emp\nORDER BY sal DESC\nLIMIT 1 OFFSET 1;",
   "why": "If two people share the highest salary, the second row is the highest salary again. And with a single salary the result is empty, not NULL.",
   "ways": [
    "SELECT (SELECT DISTINCT sal\n  FROM emp\n  ORDER BY sal DESC\n  LIMIT 1 OFFSET 1) AS sal;",
    "SELECT max(sal) AS sal\nFROM (SELECT sal, dense_rank() OVER (ORDER BY sal DESC) AS r\n  FROM emp\n  WHERE sal IS NOT NULL)\nWHERE r = 2;"
   ],
   "follow": [
    [
     "How do you change it to the n-th highest?",
     "With dense_rank() = n, or with OFFSET n - 1 on the different salaries."
    ],
    [
     "Why does max() give NULL and not an empty result?",
     "An aggregate without GROUP BY always gives exactly one row."
    ]
   ],
   "now": false,
   "hints": [
    "The second highest salary is the highest one among those that are below the very highest.",
    "You need max(sal) twice: once inside brackets to find the top, and once outside for what lies below it."
   ],
   "shape": "SELECT max(…)\nFROM …\nWHERE … < (SELECT max(…)\n  FROM …);",
   "ex": "The inner query finds the highest salary. The outer one takes the maximum of everything smaller. max of no rows is NULL, so the case \"there is no second one\" is right too."
  },
  "out": {
   "cols": [
    "sal"
   ],
   "rows": [
    [
     62000
    ]
   ],
   "n": 1
  },
  "answer": "SELECT max(sal) AS sal\nFROM emp\nWHERE sal < (SELECT max(sal)\n  FROM emp);"
 },
 {
  "id": "iv-top3",
  "group": "Interview: Salaries and ranks",
  "db": "company",
  "name": "Top three salaries of each department",
  "note": "Show deptno, ename and sal of everybody whose salary is one of the three highest different salaries of the department. Leave out employees without a department.",
  "try": "When would you use row_number after all?",
  "viva": [
   "When would you use row_number after all?",
   "When exactly three rows are wanted, for example three winners. Then a second sort column must decide."
  ],
  "iv": {
   "n": 3,
   "part": "Salaries and ranks",
   "level": 2,
   "trap": "SELECT deptno, ename, sal\nFROM (SELECT deptno, ename, sal, row_number() OVER (PARTITION BY deptno ORDER BY sal DESC) AS r\n  FROM emp\n  WHERE deptno IS NOT NULL)\nWHERE r <= 3;",
   "why": "row_number gives equal salaries different numbers. Somebody with the same salary as the third is dropped, and which one is a matter of chance.",
   "ways": [
    "SELECT e.deptno, e.ename, e.sal\nFROM emp e\nWHERE e.deptno IS NOT NULL AND (SELECT count(DISTINCT x.sal)\n  FROM emp x\n  WHERE x.deptno = e.deptno AND x.sal > e.sal) < 3;"
   ],
   "follow": [
    [
     "When would you use row_number after all?",
     "When exactly three rows are wanted, for example three winners. Then a second sort column must decide."
    ]
   ],
   "now": true,
   "hints": [
    "You need a place number that starts again in each department. Equal salaries must get the same number.",
    "dense_rank() with PARTITION BY deptno gives that number. It can't be tested in the same WHERE, so put the query into brackets first."
   ],
   "shape": "SELECT …\nFROM (SELECT …, dense_rank() OVER (PARTITION BY … ORDER BY … DESC)\n  FROM …\n  WHERE … IS NOT NULL)\nWHERE … <= …;",
   "ex": "dense_rank numbers the different salaries of each department: 1, 2, 3, without gaps. The outer query keeps the numbers up to 3. Everybody with the same salary has the same number, so nobody is lost."
  },
  "out": {
   "cols": [
    "deptno",
    "ename",
    "sal"
   ],
   "rows": [
    [
     10,
     "Lata",
     95000
    ],
    [
     10,
     "Meenal",
     55000
    ],
    [
     10,
     "Rekha",
     23000
    ],
    [
     20,
     "Joseph",
     62000
    ],
    [
     20,
     "Anil",
     48000
    ],
    [
     20,
     "Lalit",
     48000
    ],
    [
     20,
     "Jaya",
     22000
    ],
    [
     30,
     "Kabir",
     58000
    ]
   ],
   "n": 11
  },
  "answer": "SELECT deptno, ename, sal\nFROM (SELECT deptno, ename, sal, dense_rank() OVER (PARTITION BY deptno ORDER BY sal DESC) AS r\n  FROM emp\n  WHERE deptno IS NOT NULL)\nWHERE r <= 3;"
 },
 {
  "id": "iv-boss",
  "group": "Interview: Salaries and ranks",
  "db": "interview",
  "name": "Earns more than the manager",
  "note": "The table staff holds id, name, salary and boss. Show the name of everybody who earns more than the own manager.",
  "try": "What happens to somebody without a boss?",
  "viva": [
   "What happens to somebody without a boss?",
   "boss is NULL, so there is no partner and the row is dropped. That is right here."
  ],
  "iv": {
   "n": 5,
   "part": "Salaries and ranks",
   "level": 1,
   "trap": "SELECT e.name\nFROM staff e\nJOIN staff m ON e.id = m.boss\nWHERE e.salary > m.salary;",
   "why": "The join goes the wrong way round: here e is the manager. Read the condition aloud: the id of m is the boss of e.",
   "ways": [
    "SELECT name\nFROM staff e\nWHERE salary > (SELECT salary\n  FROM staff m\n  WHERE m.id = e.boss);"
   ],
   "follow": [
    [
     "What happens to somebody without a boss?",
     "boss is NULL, so there is no partner and the row is dropped. That is right here."
    ]
   ],
   "now": true,
   "hints": [
    "Employee and manager stand in the same table. Imagine that you have two copies of it.",
    "Join staff e with staff m so that m is the boss of e. Then compare the two salaries."
   ],
   "shape": "SELECT …\nFROM …\nJOIN … ON … = …\nWHERE … > …;",
   "ex": "e is the employee, m the manager. The condition m.id = e.boss finds the manager of each employee, and WHERE keeps the rows in which the employee earns more."
  },
  "out": {
   "cols": [
    "name"
   ],
   "rows": [
    [
     "Tanu"
    ],
    [
     "Zoya"
    ]
   ],
   "n": 2
  },
  "answer": "SELECT e.name\nFROM staff e\nJOIN staff m ON m.id = e.boss\nWHERE e.salary > m.salary;"
 },
 {
  "id": "iv-own",
  "group": "Interview: Salaries and ranks",
  "db": "company",
  "name": "Above the average of the own department",
  "note": "Show ename, deptno and sal of everybody who earns more than the average of the own department.",
  "try": "Which version is quicker on a large table?",
  "viva": [
   "Which version is quicker on a large table?",
   "Usually the window function. It goes through the table once. The correlated subquery may run for every row, unless the optimizer turns it into a join."
  ],
  "iv": {
   "n": 6,
   "part": "Salaries and ranks",
   "level": 2,
   "trap": "SELECT ename, deptno, sal\nFROM emp\nWHERE deptno IS NOT NULL AND sal > (SELECT avg(sal)\n  FROM emp);",
   "why": "This compares with the average of the whole company. The inner query must know the department of the outer row.",
   "ways": [
    "SELECT ename, deptno, sal\nFROM emp e\nWHERE sal > (SELECT avg(sal)\n  FROM emp x\n  WHERE x.deptno = e.deptno);"
   ],
   "follow": [
    [
     "Which version is quicker on a large table?",
     "Usually the window function. It goes through the table once. The correlated subquery may run for every row, unless the optimizer turns it into a join."
    ]
   ],
   "now": true,
   "hints": [
    "Each person must be compared with a different number: the average of the own department.",
    "avg(sal) OVER (PARTITION BY deptno) writes this average beside each person. Compare it one level further out."
   ],
   "shape": "SELECT …\nFROM (SELECT …, avg(…) OVER (PARTITION BY …)\n  FROM …\n  WHERE … IS NOT NULL)\nWHERE … > …;",
   "ex": "The window function puts the average of the department into each row and removes no row. Outside the brackets, WHERE compares the salary with it."
  },
  "out": {
   "cols": [
    "ename",
    "deptno",
    "sal"
   ],
   "rows": [
    [
     "Lata",
     10,
     95000
    ],
    [
     "Joseph",
     20,
     62000
    ],
    [
     "Anil",
     20,
     48000
    ],
    [
     "Lalit",
     20,
     48000
    ],
    [
     "Kabir",
     30,
     58000
    ]
   ],
   "n": 5
  },
  "answer": "SELECT ename, deptno, sal\nFROM (SELECT ename, deptno, sal, avg(sal) OVER (PARTITION BY deptno) AS m\n  FROM emp\n  WHERE deptno IS NOT NULL)\nWHERE sal > m;"
 },
 {
  "id": "iv-median",
  "group": "Interview: Salaries and ranks",
  "db": "company",
  "name": "The median salary",
  "note": "Show the median of all salaries as median. With an even number of people it is the average of the two in the middle.",
  "try": "Does your database have a function for it?",
  "viva": [
   "Does your database have a function for it?",
   "PostgreSQL and Oracle have percentile_cont(0.5) WITHIN GROUP (ORDER BY sal)."
  ],
  "iv": {
   "n": 7,
   "part": "Salaries and ranks",
   "level": 3,
   "trap": "SELECT avg(sal) AS median\nFROM (SELECT DISTINCT sal, dense_rank() OVER (ORDER BY sal) AS r, (SELECT count(DISTINCT sal)\n    FROM emp) AS n\n  FROM emp\n  WHERE sal IS NOT NULL)\nWHERE r IN ((n + 1) / 2, (n + 2) / 2);",
   "why": "With DISTINCT, a salary that ten people have counts only once. The median is about people, not about different values.",
   "ways": [],
   "follow": [
    [
     "Does your database have a function for it?",
     "PostgreSQL and Oracle have percentile_cont(0.5) WITHIN GROUP (ORDER BY sal)."
    ],
    [
     "Why do people ask for the median of salaries?",
     "One very high salary moves the average, but not the median."
    ]
   ],
   "now": false,
   "hints": [
    "Sort all salaries and give each a number. Which numbers are in the middle if there are n people?",
    "With whole number division, (n + 1) / 2 and (n + 2) / 2 are the two middle places. If n is odd, both are the same."
   ],
   "shape": "SELECT avg(…)\nFROM (SELECT …, row_number() OVER (ORDER BY …), count(*) OVER ()\n  FROM …\n  WHERE … IS NOT NULL)\nWHERE … IN ((… + …) / …, (… + …) / …);",
   "ex": "row_number gives the places and count(*) OVER () writes the number of people beside each. For 13 people both formulas give 7, for 14 people they give 7 and 8. avg of these rows is the median."
  },
  "out": {
   "cols": [
    "median"
   ],
   "rows": [
    [
     28500
    ]
   ],
   "n": 1
  },
  "answer": "SELECT avg(sal) AS median\nFROM (SELECT sal, row_number() OVER (ORDER BY sal) AS r, count(*) OVER () AS n\n  FROM emp\n  WHERE sal IS NOT NULL)\nWHERE r IN ((n + 1) / 2, (n + 2) / 2);"
 },
 {
  "id": "iv-share",
  "group": "Interview: Salaries and ranks",
  "db": "company",
  "name": "Share of the total",
  "note": "Show deptno and the share of the department in all salaries in percent, rounded to one place, as share. Leave out employees without a department everywhere.",
  "try": "What does sum(sum(sal)) OVER () mean?",
  "viva": [
   "What does sum(sum(sal)) OVER () mean?",
   "The inner sum belongs to GROUP BY. The outer one is a window function that runs over the finished groups."
  ],
  "iv": {
   "n": 8,
   "part": "Salaries and ranks",
   "level": 2,
   "trap": "SELECT deptno, round(sum(sal) / sum(sum(sal)) OVER () * 100, 1) AS share\nFROM emp\nWHERE deptno IS NOT NULL\nGROUP BY deptno;",
   "why": "Whole number divided by whole number is a whole number: 0. Multiply by 100.0 first.",
   "ways": [
    "SELECT deptno, round(100.0 * sum(sal) / (SELECT sum(sal) FROM emp WHERE deptno IS NOT NULL), 1) AS share\nFROM emp\nWHERE deptno IS NOT NULL\nGROUP BY deptno;"
   ],
   "follow": [
    [
     "What does sum(sum(sal)) OVER () mean?",
     "The inner sum belongs to GROUP BY. The outer one is a window function that runs over the finished groups."
    ]
   ],
   "now": true,
   "hints": [
    "For each department you need two sums: its own, and the sum over all departments.",
    "sum(sal) is the sum of the group. sum(sum(sal)) OVER () adds these up again. Multiply by 100.0 before you divide."
   ],
   "shape": "SELECT …, round(… * sum(…) / sum(sum(…)) OVER (), …)\nFROM …\nWHERE … IS NOT NULL\nGROUP BY …;",
   "ex": "GROUP BY makes one row for each department with its sum. The window without a PARTITION adds all these sums, which gives the total. 100.0 with a point makes the division exact."
  },
  "out": {
   "cols": [
    "deptno",
    "share"
   ],
   "rows": [
    [
     10,
     32
    ],
    [
     20,
     37.2
    ],
    [
     30,
     30.7
    ]
   ],
   "n": 3
  },
  "answer": "SELECT deptno, round(100.0 * sum(sal) / sum(sum(sal)) OVER (), 1) AS share\nFROM emp\nWHERE deptno IS NOT NULL\nGROUP BY deptno;"
 },
 {
  "id": "iv-dupmail",
  "group": "Interview: Repeats and cleaning",
  "db": "interview",
  "name": "The same e-mail twice",
  "note": "Which e-mail addresses occur more than once? Capital and small letters count as equal. Show the address in small letters as email.",
  "try": "How do you stop it from happening again?",
  "viva": [
   "How do you stop it from happening again?",
   "A unique index on lower(email). SQLite, PostgreSQL and Oracle can index an expression."
  ],
  "iv": {
   "n": 10,
   "part": "Repeats and cleaning",
   "level": 1,
   "trap": "SELECT lower(email) AS email\nFROM person\nGROUP BY email\nHAVING count(*) > 1;",
   "why": "The groups are made with the original spelling, so Asha@x.in and asha@x.in land in two groups. Group by the same expression that you show.",
   "ways": [
    "SELECT DISTINCT lower(a.email) AS email\nFROM person a\nJOIN person b ON lower(a.email) = lower(b.email) AND a.id <> b.id;"
   ],
   "follow": [
    [
     "How do you stop it from happening again?",
     "A unique index on lower(email). SQLite, PostgreSQL and Oracle can index an expression."
    ]
   ],
   "now": true,
   "hints": [
    "Put equal addresses into one group and look at how big the group is.",
    "Group by the address in small letters. A condition on a group stands in HAVING, not in WHERE."
   ],
   "shape": "SELECT lower(…)\nFROM …\nGROUP BY lower(…)\nHAVING count(*) > …;",
   "ex": "lower makes Asha@x.in and asha@x.in equal, so they land in one group. HAVING count(*) > 1 keeps the groups with more than one row."
  },
  "out": {
   "cols": [
    "email"
   ],
   "rows": [
    [
     "asha@mail.in"
    ],
    [
     "ravi@mail.in"
    ]
   ],
   "n": 2
  },
  "answer": "SELECT lower(email) AS email\nFROM person\nGROUP BY lower(email)\nHAVING count(*) > 1;"
 },
 {
  "id": "iv-latest",
  "group": "Interview: Repeats and cleaning",
  "db": "interview",
  "name": "The latest row of each user",
  "note": "Show user_id, day and amount of the last purchase of each user. If there are two on the last day, take the one with the larger buy_id.",
  "try": "How does PostgreSQL say it in one line?",
  "viva": [
   "How does PostgreSQL say it in one line?",
   "SELECT DISTINCT ON (user_id) … ORDER BY user_id, day DESC, buy_id DESC."
  ],
  "iv": {
   "n": 12,
   "part": "Repeats and cleaning",
   "level": 2,
   "trap": "SELECT b.user_id, b.day, b.amount\nFROM buy b\nJOIN (SELECT user_id, max(day) AS d\n  FROM buy\n  GROUP BY user_id) m ON m.user_id = b.user_id AND m.d = b.day;",
   "why": "Two purchases on the last day give two rows for this user.",
   "ways": [
    "SELECT user_id, day, amount\nFROM buy b\nWHERE NOT EXISTS (SELECT 1\n  FROM buy x\n  WHERE x.user_id = b.user_id AND (x.day > b.day OR x.day = b.day AND x.buy_id > b.buy_id));"
   ],
   "follow": [
    [
     "How does PostgreSQL say it in one line?",
     "SELECT DISTINCT ON (user_id) … ORDER BY user_id, day DESC, buy_id DESC."
    ]
   ],
   "now": true,
   "hints": [
    "Sort the purchases of each user with the newest on top, and take only the first one.",
    "row_number() with PARTITION BY user_id. In its ORDER BY, the day comes first, and buy_id decides if two days are equal."
   ],
   "shape": "SELECT …\nFROM (SELECT …, row_number() OVER (PARTITION BY … ORDER BY … DESC, … DESC)\n  FROM …)\nWHERE … = …;",
   "ex": "Each user gets an own numbering, from the newest purchase to the oldest. Number 1 is the last purchase. Because buy_id decides ties, there is always exactly one number 1."
  },
  "out": {
   "cols": [
    "user_id",
    "day",
    "amount"
   ],
   "rows": [
    [
     1,
     "2025-02-14",
     450
    ],
    [
     2,
     "2025-03-05",
     250
    ],
    [
     4,
     "2025-03-09",
     900
    ],
    [
     5,
     "2025-03-20",
     400
    ]
   ],
   "n": 4
  },
  "answer": "SELECT user_id, day, amount\nFROM (SELECT user_id, day, amount, row_number() OVER (PARTITION BY user_id ORDER BY day DESC, buy_id DESC) AS r\n  FROM buy)\nWHERE r = 1;"
 },
 {
  "id": "iv-swap",
  "group": "Interview: Repeats and cleaning",
  "db": "interview",
  "name": "Swap two values in one statement",
  "note": "In app_user every 'free' plan must become 'paid', and every 'paid' plan 'free'. Use one UPDATE.",
  "try": "Why does the single UPDATE not mix things up?",
  "viva": [
   "Why does the single UPDATE not mix things up?",
   "All new values are calculated from the old rows. The order of the rows plays no role."
  ],
  "iv": {
   "n": 13,
   "part": "Repeats and cleaning",
   "level": 1,
   "trap": "UPDATE app_user SET plan = 'paid'\nWHERE plan = 'free';\nUPDATE app_user SET plan = 'free'\nWHERE plan = 'paid';",
   "why": "After the first statement everybody is paid, and the second one makes everybody free.",
   "ways": [],
   "follow": [
    [
     "Why does the single UPDATE not mix things up?",
     "All new values are calculated from the old rows. The order of the rows plays no role."
    ]
   ],
   "now": false,
   "hints": [
    "With two statements the second one can't see what the first one has changed. Both decisions must be made at once.",
    "SET plan = CASE … END decides for each row by its old value."
   ],
   "shape": "UPDATE … SET … = CASE … WHEN … THEN … WHEN … THEN … ELSE … END;",
   "ex": "CASE looks at the old value of each row: free becomes paid, paid becomes free, everything else stays. All rows are changed in one go, so nothing is changed twice."
  },
  "check": [
   [
    "SELECT user_id, plan FROM app_user",
    "the plans"
   ]
  ],
  "answer": "UPDATE app_user SET plan = CASE plan WHEN 'free' THEN 'paid' WHEN 'paid' THEN 'free' ELSE plan END;"
 },
 {
  "id": "iv-missing",
  "group": "Interview: Repeats and cleaning",
  "db": "interview",
  "name": "Which numbers are missing?",
  "note": "The numbers in ticket_no should have no gaps. Show every missing number between the smallest and the largest as n.",
  "try": "How would you show the gaps as ranges?",
  "viva": [
   "How would you show the gaps as ranges?",
   "With lead(no): a gap goes from no + 1 to the next number - 1, wherever the next one is larger than no + 1."
  ],
  "iv": {
   "n": 14,
   "part": "Repeats and cleaning",
   "level": 3,
   "trap": "SELECT no + 1 AS n\nFROM ticket_no\nWHERE no + 1 NOT IN (SELECT no\n  FROM ticket_no) AND no < (SELECT max(no)\n  FROM ticket_no);",
   "why": "This finds only the first number of each gap. If 7 and 8 are missing, it shows 7.",
   "ways": [],
   "follow": [
    [
     "How would you show the gaps as ranges?",
     "With lead(no): a gap goes from no + 1 to the next number - 1, wherever the next one is larger than no + 1."
    ]
   ],
   "now": true,
   "hints": [
    "Make a list of all numbers that should be there, and take away those that are there.",
    "WITH RECURSIVE can count from min(no) to max(no). After that, NOT IN keeps the numbers without a partner."
   ],
   "shape": "WITH RECURSIVE …(…) AS (SELECT min(…)\n  FROM …\n  UNION ALL SELECT … + …\n  FROM …\n  WHERE … < (SELECT max(…) FROM …)) SELECT …\nFROM …\nWHERE … NOT IN (SELECT …\n  FROM …);",
   "ex": "The recursive part begins with the smallest number and adds 1 until the largest is reached. The last query keeps each number that is not in ticket_no."
  },
  "out": {
   "cols": [
    "n"
   ],
   "rows": [
    [
     6
    ],
    [
     8
    ],
    [
     9
    ]
   ],
   "n": 3
  },
  "answer": "WITH RECURSIVE a(n) AS (SELECT min(no)\n  FROM ticket_no\n  UNION ALL SELECT n + 1\n  FROM a\n  WHERE n < (SELECT max(no) FROM ticket_no)) SELECT n\nFROM a\nWHERE n NOT IN (SELECT no\n  FROM ticket_no);"
 },
 {
  "id": "iv-three",
  "group": "Interview: Days in a row",
  "db": "interview",
  "name": "Three equal numbers in a row",
  "note": "The table reading has id and num. Which numbers stand at least three times directly one after the other, ordered by id? Show each once as num. The ids have no gaps.",
  "try": "What changes if the question is \"at least 10 in a row\"?",
  "viva": [
   "What changes if the question is \"at least 10 in a row\"?",
   "Nobody writes ten lags. Then use the island trick: id minus row_number inside each num is constant within a run."
  ],
  "iv": {
   "n": 15,
   "part": "Days in a row",
   "level": 2,
   "trap": "SELECT num\nFROM reading\nGROUP BY num\nHAVING count(*) >= 3;",
   "why": "It counts how often a number occurs anywhere, not in a row.",
   "ways": [],
   "follow": [
    [
     "What changes if the question is \"at least 10 in a row\"?",
     "Nobody writes ten lags. Then use the island trick: id minus row_number inside each num is constant within a run."
    ]
   ],
   "now": true,
   "hints": [
    "Look at one row together with the two rows before it.",
    "lag(num, 1) and lag(num, 2) fetch the earlier values into the same row. All three must be equal."
   ],
   "shape": "SELECT DISTINCT …\nFROM (SELECT …, lag(…) OVER (ORDER BY …), lag(…) OVER (ORDER BY …)\n  FROM …)\nWHERE … = … AND … = …;",
   "ex": "lag puts the value of the row before and of the row two before beside each num. If all three are equal, the number stands three times in a row. DISTINCT shows it once, even in a longer row."
  },
  "out": {
   "cols": [
    "num"
   ],
   "rows": [
    [
     8
    ]
   ],
   "n": 1
  },
  "answer": "SELECT DISTINCT num\nFROM (SELECT num, lag(num, 1) OVER (ORDER BY id) AS a, lag(num, 2) OVER (ORDER BY id) AS b\n  FROM reading)\nWHERE num = a AND num = b;"
 },
 {
  "id": "iv-seats",
  "group": "Interview: Days in a row",
  "db": "interview",
  "name": "Two free seats side by side",
  "note": "Show seat_no of every free seat that has another free seat directly next to it (free = 'Y').",
  "try": "And if there is a gangway between seat 5 and 6?",
  "viva": [
   "And if there is a gangway between seat 5 and 6?",
   "Then the numbers are not enough. Store the row of the seat, and compare only inside a row."
  ],
  "iv": {
   "n": 16,
   "part": "Days in a row",
   "level": 2,
   "trap": "SELECT a.seat_no\nFROM seat a\nJOIN seat b ON abs(a.seat_no - b.seat_no) = 1\nWHERE a.free = 'Y' AND b.free = 'Y';",
   "why": "A seat with free seats on both sides finds two partners and appears twice.",
   "ways": [
    "SELECT DISTINCT a.seat_no\nFROM seat a\nJOIN seat b ON b.seat_no IN (a.seat_no - 1, a.seat_no + 1)\nWHERE a.free = 'Y' AND b.free = 'Y';"
   ],
   "follow": [
    [
     "And if there is a gangway between seat 5 and 6?",
     "Then the numbers are not enough. Store the row of the seat, and compare only inside a row."
    ]
   ],
   "now": true,
   "hints": [
    "A free seat counts if at least one neighbour is free as well. You only have to know whether there is one.",
    "EXISTS asks \"is there one?\". Neighbours have seat numbers that differ by 1: abs(…) = 1."
   ],
   "shape": "SELECT …\nFROM …\nWHERE … = … AND EXISTS (SELECT …\n  FROM …\n  WHERE … = … AND abs(… - …) = …);",
   "ex": "For each free seat s, EXISTS looks for a free seat x beside it. It only answers yes or no, so a seat with two free neighbours still appears once."
  },
  "out": {
   "cols": [
    "seat_no"
   ],
   "rows": [
    [
     3
    ],
    [
     4
    ],
    [
     5
    ],
    [
     9
    ],
    [
     10
    ]
   ],
   "n": 5
  },
  "answer": "SELECT seat_no\nFROM seat s\nWHERE free = 'Y' AND EXISTS (SELECT 1\n  FROM seat x\n  WHERE x.free = 'Y' AND abs(x.seat_no - s.seat_no) = 1);"
 },
 {
  "id": "iv-streak",
  "group": "Interview: Days in a row",
  "db": "interview",
  "name": "The longest streak",
  "note": "login holds one row for each user and day. Show user_id and the largest number of days in a row as days.",
  "try": "Why does day minus row number work?",
  "viva": [
   "Why does day minus row number work?",
   "Inside a streak both grow by one each day, so the difference stays the same. After a gap the day jumps, and the difference is a new one."
  ],
  "iv": {
   "n": 17,
   "part": "Days in a row",
   "level": 3,
   "trap": "SELECT user_id, count(*) AS days\nFROM login\nGROUP BY user_id;",
   "why": "That is the number of all days, with and without gaps.",
   "ways": [],
   "follow": [
    [
     "Why does day minus row number work?",
     "Inside a streak both grow by one each day, so the difference stays the same. After a gap the day jumps, and the difference is a new one."
    ],
    [
     "What if a user can log in twice on one day?",
     "Take the different days first, with SELECT DISTINCT user_id, day."
    ]
   ],
   "now": true,
   "hints": [
    "On days in a row, the date and a running number grow together. What happens to their difference?",
    "Date minus row_number() stays the same as long as no day is missing. Group by it, count, and take the maximum for each user."
   ],
   "shape": "SELECT …, max(…)\nFROM (SELECT …, count(*)\n  FROM (SELECT …, julianday(…) - row_number() OVER (PARTITION BY … ORDER BY …)\n    FROM …)\n  GROUP BY …)\nGROUP BY …;",
   "ex": "julianday(day) minus the running number is one fixed value for each streak, and changes after a gap. The middle query counts the days of each streak, and the outer one takes the longest for each user."
  },
  "out": {
   "cols": [
    "user_id",
    "days"
   ],
   "rows": [
    [
     1,
     3
    ],
    [
     2,
     2
    ],
    [
     4,
     1
    ],
    [
     5,
     2
    ]
   ],
   "n": 4
  },
  "answer": "SELECT user_id, max(n) AS days\nFROM (SELECT user_id, count(*) AS n\n  FROM (SELECT user_id, julianday(day) - row_number() OVER (PARTITION BY user_id ORDER BY day) AS g\n    FROM login)\n  GROUP BY user_id, g)\nGROUP BY user_id;"
 },
 {
  "id": "iv-islands",
  "group": "Interview: Days in a row",
  "db": "interview",
  "name": "Every streak with start and end",
  "note": "Show for each unbroken series of login days user_id, its first day as starts, and its last day as ends.",
  "try": "What is this family of questions called?",
  "viva": [
   "What is this family of questions called?",
   "Gaps and islands. The series are the islands."
  ],
  "iv": {
   "n": 18,
   "part": "Days in a row",
   "level": 3,
   "trap": "SELECT user_id, min(day) AS starts, max(day) AS ends\nFROM login\nGROUP BY user_id;",
   "why": "All streaks of a user are melted into one, across the gaps.",
   "ways": [
    "SELECT user_id, min(day) AS starts, max(day) AS ends\nFROM (SELECT user_id, day, sum(new) OVER (PARTITION BY user_id ORDER BY day) AS g\n  FROM (SELECT user_id, day, CASE WHEN julianday(day) - julianday(lag(day) OVER (PARTITION BY user_id ORDER BY day)) = 1 THEN 0 ELSE 1 END AS new\n    FROM login))\nGROUP BY user_id, g;"
   ],
   "follow": [
    [
     "What is this family of questions called?",
     "Gaps and islands. The series are the islands."
    ]
   ],
   "now": true,
   "hints": [
    "Find a value that is the same for all days of one streak and different for the next.",
    "julianday(day) - row_number() is such a value. Then min(day) and max(day) of each group are the ends."
   ],
   "shape": "SELECT …, min(…), max(…)\nFROM (SELECT …, julianday(…) - row_number() OVER (PARTITION BY … ORDER BY …)\n  FROM …)\nGROUP BY …;",
   "ex": "The inner query gives each day the mark g. All days of one streak share it, because date and number both grow by 1. For each user and g, the smallest and the largest day are start and end."
  },
  "out": {
   "cols": [
    "user_id",
    "starts",
    "ends"
   ],
   "rows": [
    [
     1,
     "2025-03-01",
     "2025-03-03"
    ],
    [
     1,
     "2025-03-06",
     "2025-03-07"
    ],
    [
     2,
     "2025-03-01",
     "2025-03-01"
    ],
    [
     2,
     "2025-03-04",
     "2025-03-05"
    ],
    [
     4,
     "2025-03-02",
     "2025-03-02"
    ],
    [
     5,
     "2025-03-03",
     "2025-03-04"
    ]
   ],
   "n": 6
  },
  "answer": "SELECT user_id, min(day) AS starts, max(day) AS ends\nFROM (SELECT user_id, day, julianday(day) - row_number() OVER (PARTITION BY user_id ORDER BY day) AS g\n  FROM login)\nGROUP BY user_id, g;"
 },
 {
  "id": "iv-warmer",
  "group": "Interview: Days in a row",
  "db": "interview",
  "name": "Warmer than the day before",
  "note": "temp holds day and degree. On which days was it warmer than on the day before? Some days are missing in the table. Show day.",
  "try": "How do you save the version with lag?",
  "viva": [
   "How do you save the version with lag?",
   "Fetch the previous day too, and check that it is date(day, '-1 day')."
  ],
  "iv": {
   "n": 19,
   "part": "Days in a row",
   "level": 1,
   "trap": "SELECT day\nFROM (SELECT day, degree, lag(degree) OVER (ORDER BY day) AS before\n  FROM temp)\nWHERE degree > before;",
   "why": "lag takes the previous row, not the previous day. After a missing day it compares with an older one.",
   "ways": [],
   "follow": [
    [
     "How do you save the version with lag?",
     "Fetch the previous day too, and check that it is date(day, '-1 day')."
    ]
   ],
   "now": true,
   "hints": [
    "Put each day beside the day that really lies one day before, not beside the row before.",
    "Join temp with itself. The condition uses date(a.day, '-1 day')."
   ],
   "shape": "SELECT …\nFROM …\nJOIN … ON … = date(…)\nWHERE … > …;",
   "ex": "a is the day in question, b the calendar day before it. If that day is missing, there is no partner and the row falls out. WHERE keeps the warmer days."
  },
  "out": {
   "cols": [
    "day"
   ],
   "rows": [
    [
     "2025-05-02"
    ],
    [
     "2025-05-06"
    ]
   ],
   "n": 2
  },
  "answer": "SELECT a.day\nFROM temp a\nJOIN temp b ON b.day = date(a.day, '-1 day')\nWHERE a.degree > b.degree;"
 },
 {
  "id": "iv-sessions",
  "group": "Interview: Days in a row",
  "db": "interview",
  "name": "How many visits?",
  "note": "click holds user_id and at. A new visit begins if the last click of the user is more than 30 minutes ago, or if there is none. Show user_id and the number of visits as visits.",
  "try": "How do you get a number for each visit?",
  "viva": [
   "How do you get a number for each visit?",
   "A running sum of the new marks: sum(new) OVER (PARTITION BY user_id ORDER BY at)."
  ],
  "iv": {
   "n": 20,
   "part": "Days in a row",
   "level": 3,
   "trap": "SELECT user_id, sum(CASE WHEN strftime('%s', at) - strftime('%s', before) > 1800 THEN 1 ELSE 0 END) AS visits\nFROM (SELECT user_id, at, lag(at) OVER (PARTITION BY user_id ORDER BY at) AS before\n  FROM click)\nGROUP BY user_id;",
   "why": "The first click has no click before it, so the comparison is unknown and the first visit is not counted.",
   "ways": [],
   "follow": [
    [
     "How do you get a number for each visit?",
     "A running sum of the new marks: sum(new) OVER (PARTITION BY user_id ORDER BY at)."
    ]
   ],
   "now": true,
   "hints": [
    "Mark each click with 1 if it begins a visit and with 0 if not. Then add the marks up.",
    "lag(at) fetches the click before. strftime('%s', …) turns a time into seconds, and 30 minutes are 1800."
   ],
   "shape": "SELECT …, sum(…)\nFROM (SELECT …, CASE WHEN strftime(…) - strftime(…, lag(…) OVER (PARTITION BY … ORDER BY …)) <= … THEN … ELSE … END\n  FROM …)\nGROUP BY …;",
   "ex": "CASE gives 0 only if the click before was at most 1800 seconds ago. In all other cases, also for the first click where lag is NULL, ELSE gives 1. The sum of the ones is the number of visits."
  },
  "out": {
   "cols": [
    "user_id",
    "visits"
   ],
   "rows": [
    [
     1,
     2
    ],
    [
     2,
     2
    ],
    [
     4,
     1
    ]
   ],
   "n": 3
  },
  "answer": "SELECT user_id, sum(new) AS visits\nFROM (SELECT user_id, CASE WHEN strftime('%s', at) - strftime('%s', lag(at) OVER (PARTITION BY user_id ORDER BY at)) <= 1800 THEN 0 ELSE 1 END AS new\n  FROM click)\nGROUP BY user_id;"
 },
 {
  "id": "iv-never",
  "group": "Interview: Joins and missing partners",
  "db": "shop",
  "name": "Customers who never ordered",
  "note": "Show the name of every customer without any order.",
  "try": "Which of the three ways do you prefer?",
  "viva": [
   "Which of the three ways do you prefer?",
   "NOT EXISTS. It says what is meant, and NULL does no harm."
  ],
  "iv": {
   "n": 21,
   "part": "Joins and missing partners",
   "level": 1,
   "trap": "SELECT c.name\nFROM customer c\nLEFT JOIN orders o ON o.cust_id = c.cust_id\nWHERE o.status <> 'delivered';",
   "why": "For customers without an order the status is NULL, and the comparison is not true. Exactly those people disappear.",
   "ways": [
    "SELECT name\nFROM customer c\nWHERE NOT EXISTS (SELECT 1\n  FROM orders o\n  WHERE o.cust_id = c.cust_id);",
    "SELECT name\nFROM customer\nWHERE cust_id NOT IN (SELECT cust_id\n  FROM orders\n  WHERE cust_id IS NOT NULL);"
   ],
   "follow": [
    [
     "Which of the three ways do you prefer?",
     "NOT EXISTS. It says what is meant, and NULL does no harm."
    ]
   ],
   "now": true,
   "hints": [
    "Lay the orders beside the customers and keep the customers without an order too. How can you recognise them?",
    "LEFT JOIN fills missing orders with NULL. Test a column of orders that is otherwise never NULL."
   ],
   "shape": "SELECT …\nFROM …\nLEFT JOIN … ON … = …\nWHERE … IS NULL;",
   "ex": "LEFT JOIN keeps every customer. Whoever has no order gets NULL in all columns of orders. WHERE o.order_id IS NULL keeps exactly those."
  },
  "out": {
   "cols": [
    "name"
   ],
   "rows": [
    [
     "Farhan"
    ]
   ],
   "n": 1
  },
  "answer": "SELECT c.name\nFROM customer c\nLEFT JOIN orders o ON o.cust_id = c.cust_id\nWHERE o.order_id IS NULL;"
 },
 {
  "id": "iv-reports",
  "group": "Interview: Joins and missing partners",
  "db": "company",
  "name": "Managers with three or more people",
  "note": "Show ename of every manager with at least three direct reports.",
  "try": "Why group by empno and not only by ename?",
  "viva": [
   "Why group by empno and not only by ename?",
   "Two managers can have the same name. Their people would be counted together."
  ],
  "iv": {
   "n": 24,
   "part": "Joins and missing partners",
   "level": 2,
   "trap": "SELECT ename\nFROM emp\nWHERE empno IN (SELECT mgr\n  FROM emp\n  GROUP BY mgr\n  HAVING count(*) > 3);",
   "why": "At least three includes three. Read such borders twice.",
   "ways": [
    "SELECT ename\nFROM emp\nWHERE empno IN (SELECT mgr\n  FROM emp\n  GROUP BY mgr\n  HAVING count(*) >= 3);"
   ],
   "follow": [
    [
     "Why group by empno and not only by ename?",
     "Two managers can have the same name. Their people would be counted together."
    ]
   ],
   "now": true,
   "hints": [
    "Bring each employee together with the manager, then count for each manager.",
    "Join emp with itself, group by the manager, and test the number with HAVING. \"At least three\" is >= 3."
   ],
   "shape": "SELECT …\nFROM …\nJOIN … ON … = …\nGROUP BY …\nHAVING count(*) >= …;",
   "ex": "m is the manager, e a person who reports to m. Each group holds the direct reports of one manager, and HAVING keeps the groups with three or more. empno is in GROUP BY because two managers can have the same name."
  },
  "out": {
   "cols": [
    "ename"
   ],
   "rows": [
    [
     "Lata"
    ],
    [
     "Kabir"
    ]
   ],
   "n": 2
  },
  "answer": "SELECT m.ename\nFROM emp m\nJOIN emp e ON e.mgr = m.empno\nGROUP BY m.empno, m.ename\nHAVING count(*) >= 3;"
 },
 {
  "id": "iv-both",
  "group": "Interview: Joins and missing partners",
  "db": "shop",
  "name": "Bought this and that",
  "note": "Show the name of every customer who has bought both 'Notebook' and 'Calculator', in the same order or in different ones.",
  "try": "What does count(DISTINCT …) protect against?",
  "viva": [
   "What does count(DISTINCT …) protect against?",
   "Somebody who bought two notebooks in two orders has count 2 without DISTINCT."
  ],
  "iv": {
   "n": 25,
   "part": "Joins and missing partners",
   "level": 2,
   "trap": "SELECT DISTINCT c.name\nFROM customer c\nJOIN orders o ON o.cust_id = c.cust_id\nJOIN item i ON i.order_id = o.order_id\nJOIN product p ON p.prod_id = i.prod_id\nWHERE p.name = 'Notebook' AND p.name = 'Calculator';",
   "why": "WHERE looks at one row at a time, and one row has one product. So nobody is found.",
   "ways": [],
   "follow": [
    [
     "What does count(DISTINCT …) protect against?",
     "Somebody who bought two notebooks in two orders has count 2 without DISTINCT."
    ],
    [
     "How do you add \"but never a Lab coat\"?",
     "With NOT EXISTS for this product, or with HAVING sum(p.name = …) = 0 without the WHERE."
    ]
   ],
   "now": true,
   "hints": [
    "No single row holds both products. Look at all rows of one customer together.",
    "Keep only the two products, group by customer, and count the different product names."
   ],
   "shape": "SELECT …\nFROM …\nJOIN … ON … = …\nJOIN … ON … = …\nJOIN … ON … = …\nWHERE … IN (…)\nGROUP BY …\nHAVING count(DISTINCT …) = …;",
   "ex": "WHERE leaves the rows with one of the two products. For each customer, count(DISTINCT p.name) says how many different ones were bought. 2 means both. DISTINCT matters if somebody bought two notebooks."
  },
  "out": {
   "cols": [
    "name"
   ],
   "rows": [
    [
     "Anita"
    ],
    [
     "Bharat"
    ]
   ],
   "n": 2
  },
  "answer": "SELECT c.name\nFROM customer c\nJOIN orders o ON o.cust_id = c.cust_id\nJOIN item i ON i.order_id = o.order_id\nJOIN product p ON p.prod_id = i.prod_id\nWHERE p.name IN ('Notebook', 'Calculator')\nGROUP BY c.cust_id, c.name\nHAVING count(DISTINCT p.name) = 2;"
 },
 {
  "id": "iv-mutual",
  "group": "Interview: Joins and missing partners",
  "db": "interview",
  "name": "Friends on both sides",
  "note": "follows holds a and b: a follows b. Show each pair who follow each other once, the smaller number first, as p and q.",
  "try": "Can somebody follow himself?",
  "viva": [
   "Can somebody follow himself?",
   "Only if no CHECK (a <> b) forbids it. The condition a < b leaves such rows out."
  ],
  "iv": {
   "n": 26,
   "part": "Joins and missing partners",
   "level": 2,
   "trap": "SELECT x.a AS p, x.b AS q\nFROM follows x\nJOIN follows y ON y.a = x.b AND y.b = x.a;",
   "why": "Every pair appears twice, as (1, 2) and as (2, 1).",
   "ways": [
    "SELECT min(a, b) AS p, max(a, b) AS q\nFROM follows\nWHERE a <> b\nGROUP BY 1, 2\nHAVING count(*) = 2;"
   ],
   "follow": [
    [
     "Can somebody follow himself?",
     "Only if no CHECK (a <> b) forbids it. The condition a < b leaves such rows out."
    ]
   ],
   "now": true,
   "hints": [
    "For the row \"1 follows 2\" you look for the row \"2 follows 1\".",
    "Join follows with itself with the columns crossed. x.a < x.b keeps one of the two orders."
   ],
   "shape": "SELECT …\nFROM …\nJOIN … ON … = … AND … = …\nWHERE … < …;",
   "ex": "The join finds for each row (a, b) the row (b, a). Both rows find each other, so every pair would appear twice. x.a < x.b keeps the one with the smaller number first."
  },
  "out": {
   "cols": [
    "p",
    "q"
   ],
   "rows": [
    [
     1,
     2
    ],
    [
     3,
     4
    ]
   ],
   "n": 2
  },
  "answer": "SELECT x.a AS p, x.b AS q\nFROM follows x\nJOIN follows y ON y.a = x.b AND y.b = x.a\nWHERE x.a < x.b;"
 },
 {
  "id": "iv-pivot",
  "group": "Interview: Totals and tables turned round",
  "db": "interview",
  "name": "From rows to columns",
  "note": "sale holds product, quarter (1 to 4) and amount, with at most one row for each product and quarter. Show product and the columns q1, q2, q3 and q4. A quarter without a sale is 0.",
  "try": "What if the quarters are not known in advance?",
  "viva": [
   "What if the quarters are not known in advance?",
   "SQL needs fixed columns. Then the program builds the query, or the table is turned in the report."
  ],
  "iv": {
   "n": 28,
   "part": "Totals and tables turned round",
   "level": 1,
   "trap": "SELECT product, CASE WHEN quarter = 1 THEN amount ELSE 0 END AS q1, CASE WHEN quarter = 2 THEN amount ELSE 0 END AS q2, CASE WHEN quarter = 3 THEN amount ELSE 0 END AS q3, CASE WHEN quarter = 4 THEN amount ELSE 0 END AS q4\nFROM sale;",
   "why": "Each row is still a row of its own. Only the sum over the group brings the four numbers into one line.",
   "ways": [],
   "follow": [
    [
     "What if the quarters are not known in advance?",
     "SQL needs fixed columns. Then the program builds the query, or the table is turned in the report."
    ]
   ],
   "now": true,
   "hints": [
    "You want one row for each product. The quarter decides into which column an amount goes.",
    "sum(CASE WHEN quarter = 1 THEN amount ELSE 0 END) is the first column. The others are made the same way."
   ],
   "shape": "SELECT …, sum(CASE WHEN … = … THEN … ELSE … END), sum(CASE WHEN … = … THEN … ELSE … END), sum(CASE WHEN … = … THEN … ELSE … END), sum(CASE WHEN … = … THEN … ELSE … END)\nFROM …\nGROUP BY …;",
   "ex": "Each CASE lets only the amounts of one quarter through and turns the others into 0. GROUP BY product brings the rows together, and sum gives the four numbers in one line."
  },
  "out": {
   "cols": [
    "product",
    "q1",
    "q2",
    "q3",
    "q4"
   ],
   "rows": [
    [
     "Bag",
     20,
     0,
     35,
     0
    ],
    [
     "Lamp",
     0,
     15,
     0,
     0
    ],
    [
     "Pen",
     40,
     55,
     0,
     60
    ]
   ],
   "n": 3
  },
  "answer": "SELECT product, sum(CASE WHEN quarter = 1 THEN amount ELSE 0 END) AS q1, sum(CASE WHEN quarter = 2 THEN amount ELSE 0 END) AS q2, sum(CASE WHEN quarter = 3 THEN amount ELSE 0 END) AS q3, sum(CASE WHEN quarter = 4 THEN amount ELSE 0 END) AS q4\nFROM sale\nGROUP BY product;"
 },
 {
  "id": "iv-cancel",
  "group": "Interview: Totals and tables turned round",
  "db": "interview",
  "name": "The cancellation rate",
  "note": "ride holds day, user_id and status ('done' or 'cancelled'). Show for each day the share of cancelled rides, rounded to 2 places, as rate. Rides of users with banned = 'Y' in app_user don't count.",
  "try": "What does a day show on which only banned users ordered?",
  "viva": [
   "What does a day show on which only banned users ordered?",
   "It is missing. If it should stay, start from a list of days."
  ],
  "iv": {
   "n": 29,
   "part": "Totals and tables turned round",
   "level": 2,
   "trap": "SELECT r.day, round(count(CASE WHEN r.status = 'cancelled' THEN 1 ELSE 0 END) * 1.0 / count(*), 2) AS rate\nFROM ride r\nJOIN app_user u ON u.user_id = r.user_id\nWHERE u.banned = 'N'\nGROUP BY r.day;",
   "why": "count counts everything that is not NULL, also 0. So the rate is always 1. Use sum, or leave out the ELSE.",
   "ways": [
    "SELECT r.day, round(1.0 * sum(r.status = 'cancelled') / count(*), 2) AS rate\nFROM ride r\nJOIN app_user u ON u.user_id = r.user_id AND u.banned = 'N'\nGROUP BY r.day;"
   ],
   "follow": [
    [
     "What does a day show on which only banned users ordered?",
     "It is missing. If it should stay, start from a list of days."
    ]
   ],
   "now": true,
   "hints": [
    "The average of ones and zeros is a share. Make cancelled rides 1 and the others 0.",
    "Join the users to leave out the banned ones, group by day, and use avg(CASE …) with 1.0 so that the result has decimals."
   ],
   "shape": "SELECT …, round(avg(CASE WHEN … = … THEN … ELSE … END), …)\nFROM …\nJOIN … ON … = …\nWHERE … = …\nGROUP BY …;",
   "ex": "The join brings the mark banned to each ride, and WHERE leaves out the banned users. CASE makes 1.0 of a cancelled ride and 0 of the others. Their average for each day is the rate."
  },
  "out": {
   "cols": [
    "day",
    "rate"
   ],
   "rows": [
    [
     "2025-03-01",
     0.33
    ],
    [
     "2025-03-02",
     0.67
    ],
    [
     "2025-03-03",
     0
    ]
   ],
   "n": 3
  },
  "answer": "SELECT r.day, round(avg(CASE WHEN r.status = 'cancelled' THEN 1.0 ELSE 0 END), 2) AS rate\nFROM ride r\nJOIN app_user u ON u.user_id = r.user_id\nWHERE u.banned = 'N'\nGROUP BY r.day;"
 },
 {
  "id": "iv-points",
  "group": "Interview: Totals and tables turned round",
  "db": "interview",
  "name": "The points table",
  "note": "game holds team_a, team_b, goals_a and goals_b. A win gives 3 points, a draw 1. Show team and points for every team that has played.",
  "try": "How do you add teams without a game?",
  "viva": [
   "How do you add teams without a game?",
   "LEFT JOIN from a table of all teams, and coalesce(sum(p), 0)."
  ],
  "iv": {
   "n": 30,
   "part": "Totals and tables turned round",
   "level": 2,
   "trap": "SELECT team, sum(p) AS points\nFROM (SELECT team_a AS team, CASE WHEN goals_a > goals_b THEN 3 WHEN goals_a = goals_b THEN 1 ELSE 0 END AS p\n  FROM game\n  UNION SELECT team_b, CASE WHEN goals_b > goals_a THEN 3 WHEN goals_a = goals_b THEN 1 ELSE 0 END\n  FROM game)\nGROUP BY team;",
   "why": "UNION removes equal rows. Two wins of a team are the same row (team, 3), and one of them is lost. Use UNION ALL.",
   "ways": [],
   "follow": [
    [
     "How do you add teams without a game?",
     "LEFT JOIN from a table of all teams, and coalesce(sum(p), 0)."
    ]
   ],
   "now": true,
   "hints": [
    "Each game gives points to two teams. Make two rows out of one game.",
    "One query for team_a, one for team_b, joined with UNION ALL. After that, add up for each team."
   ],
   "shape": "SELECT …, sum(…)\nFROM (SELECT …, CASE WHEN … > … THEN … WHEN … = … THEN … ELSE … END\n  FROM …\n  UNION ALL SELECT …, CASE WHEN … > … THEN … WHEN … = … THEN … ELSE … END\n  FROM …)\nGROUP BY …;",
   "ex": "The first part looks at each game from the side of team_a, the second from the side of team_b. UNION ALL keeps equal rows, so two wins count twice. Outside, sum adds the points of each team."
  },
  "out": {
   "cols": [
    "team",
    "points"
   ],
   "rows": [
    [
     "Blues",
     4
    ],
    [
     "Golds",
     0
    ],
    [
     "Greens",
     2
    ],
    [
     "Reds",
     7
    ]
   ],
   "n": 4
  },
  "answer": "SELECT team, sum(p) AS points\nFROM (SELECT team_a AS team, CASE WHEN goals_a > goals_b THEN 3 WHEN goals_a = goals_b THEN 1 ELSE 0 END AS p\n  FROM game\n  UNION ALL SELECT team_b, CASE WHEN goals_b > goals_a THEN 3 WHEN goals_a = goals_b THEN 1 ELSE 0 END\n  FROM game)\nGROUP BY team;"
 },
 {
  "id": "iv-winner",
  "group": "Interview: Totals and tables turned round",
  "db": "interview",
  "name": "Who has won?",
  "note": "vote has one row for each vote, with candidate. Show the candidate with the most votes. If several have the same number, show all of them.",
  "try": "Why can rank() look at count(*)?",
  "viva": [
   "Why can rank() look at count(*)?",
   "Window functions run after GROUP BY and HAVING, so the groups are finished."
  ],
  "iv": {
   "n": 31,
   "part": "Totals and tables turned round",
   "level": 2,
   "trap": "SELECT candidate\nFROM vote\nGROUP BY candidate\nORDER BY count(*) DESC\nLIMIT 1;",
   "why": "With a tie it names only one of the winners, and which one is a matter of chance.",
   "ways": [
    "SELECT candidate\nFROM (SELECT candidate, rank() OVER (ORDER BY count(*) DESC) AS r\n  FROM vote\n  GROUP BY candidate)\nWHERE r = 1;"
   ],
   "follow": [
    [
     "Why can rank() look at count(*)?",
     "Window functions run after GROUP BY and HAVING, so the groups are finished."
    ]
   ],
   "now": false,
   "hints": [
    "Count the votes of each candidate. Then you need the largest of these numbers.",
    "Compare count(*) in HAVING with the maximum that an inner query finds over the same counts."
   ],
   "shape": "SELECT …\nFROM …\nGROUP BY …\nHAVING count(*) = (SELECT max(…)\n  FROM (SELECT count(*) FROM … GROUP BY …));",
   "ex": "The innermost query counts the votes of each candidate, and max finds the highest number. HAVING keeps every candidate with exactly that number, so a tie shows all winners."
  },
  "out": {
   "cols": [
    "candidate"
   ],
   "rows": [
    [
     "Mira"
    ]
   ],
   "n": 1
  },
  "answer": "SELECT candidate\nFROM vote\nGROUP BY candidate\nHAVING count(*) = (SELECT max(n)\n  FROM (SELECT count(*) AS n FROM vote GROUP BY candidate));"
 },
 {
  "id": "iv-growth",
  "group": "Interview: Time and growth",
  "db": "interview",
  "name": "Growth from month to month",
  "note": "Show each month of the table buy as month ('2025-01') with its sum of amount as total, and the growth against the month before in the table in percent, rounded to 1 place, as growth. The first month has NULL.",
  "try": "What if the month before had a total of 0?",
  "viva": [
   "What if the month before had a total of 0?",
   "Division by zero. Write nullif(…, 0), and the growth is NULL."
  ],
  "iv": {
   "n": 35,
   "part": "Time and growth",
   "level": 2,
   "trap": "SELECT month, total, round(100.0 * (total - lag(total) OVER (ORDER BY month)) / total, 1) AS growth\nFROM (SELECT strftime('%Y-%m', day) AS month, sum(amount) AS total\n  FROM buy\n  GROUP BY 1);",
   "why": "Growth is measured against the old value, not against the new one. From 100 to 200 is 100 percent, not 50.",
   "ways": [],
   "follow": [
    [
     "What if the month before had a total of 0?",
     "Division by zero. Write nullif(…, 0), and the growth is NULL."
    ],
    [
     "What if a month has no sales at all?",
     "It is missing, and lag jumps to an older month. Start from a calendar."
    ]
   ],
   "now": true,
   "hints": [
    "First you need one row for each month with its sum. Only then can you compare a month with the one before.",
    "Inside: strftime('%Y-%m', day) and sum. Outside: lag(total). Growth is new minus old, divided by old."
   ],
   "shape": "SELECT …, round(… * (… - lag(…) OVER (ORDER BY …)) / lag(…) OVER (ORDER BY …), …)\nFROM (SELECT strftime(…), sum(…)\n  FROM …\n  GROUP BY …);",
   "ex": "The inner query makes one row for each month. Outside, lag fetches the total of the month before. The first month has none, so the result is NULL there, as asked."
  },
  "out": {
   "cols": [
    "month",
    "total",
    "growth"
   ],
   "rows": [
    [
     "2025-01",
     800,
     null
    ],
    [
     "2025-02",
     1300,
     62.5
    ],
    [
     "2025-03",
     1650,
     26.9
    ]
   ],
   "n": 3
  },
  "answer": "SELECT month, total, round(100.0 * (total - lag(total) OVER (ORDER BY month)) / lag(total) OVER (ORDER BY month), 1) AS growth\nFROM (SELECT strftime('%Y-%m', day) AS month, sum(amount) AS total\n  FROM buy\n  GROUP BY 1);"
 },
 {
  "id": "iv-avg3",
  "group": "Interview: Time and growth",
  "db": "interview",
  "name": "Average of three days",
  "note": "Show day and the average degree of this row and the two rows before it as m, ordered by day. The first two rows use what is there.",
  "try": "What is the difference between ROWS and RANGE?",
  "viva": [
   "What is the difference between ROWS and RANGE?",
   "ROWS counts rows. RANGE looks at values, and takes all rows with an equal value together."
  ],
  "iv": {
   "n": 36,
   "part": "Time and growth",
   "level": 2,
   "trap": "SELECT day, avg(degree) OVER (ORDER BY day) AS m\nFROM temp;",
   "why": "With ORDER BY alone the window goes from the very first row to this one. That is a running average over everything.",
   "ways": [],
   "follow": [
    [
     "What is the difference between ROWS and RANGE?",
     "ROWS counts rows. RANGE looks at values, and takes all rows with an equal value together."
    ]
   ],
   "now": true,
   "hints": [
    "The average is taken over a small window that moves with each row.",
    "A window can have exact borders: ROWS BETWEEN 2 PRECEDING AND CURRENT ROW."
   ],
   "shape": "SELECT …, avg(…) OVER (ORDER BY … ROWS BETWEEN … PRECEDING AND CURRENT ROW)\nFROM …;",
   "ex": "ROWS BETWEEN 2 PRECEDING AND CURRENT ROW takes the present row and the two before it. At the beginning there are fewer, and avg uses those that exist."
  },
  "out": {
   "cols": [
    "day",
    "m"
   ],
   "rows": [
    [
     "2025-05-01",
     36
    ],
    [
     "2025-05-02",
     37
    ],
    [
     "2025-05-03",
     37
    ],
    [
     "2025-05-05",
     38.333333333333336
    ],
    [
     "2025-05-06",
     39.333333333333336
    ],
    [
     "2025-05-07",
     40
    ]
   ],
   "n": 6
  },
  "answer": "SELECT day, avg(degree) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS m\nFROM temp;"
 },
 {
  "id": "iv-return",
  "group": "Interview: Time and growth",
  "db": "interview",
  "name": "Came back the next day",
  "note": "Which share of the users logged in again on the day directly after their first login? Show it as one number between 0 and 1, as share.",
  "try": "What is this number called in a product team?",
  "viva": [
   "What is this number called in a product team?",
   "Day 1 retention."
  ],
  "iv": {
   "n": 37,
   "part": "Time and growth",
   "level": 3,
   "trap": "SELECT 1.0 * count(DISTINCT a.user_id) / (SELECT count(DISTINCT user_id)\n  FROM login) AS share\nFROM login a\nJOIN login b ON b.user_id = a.user_id AND b.day = date(a.day, '+1 day');",
   "why": "It counts everybody who ever came on two days in a row. The question is only about the day after the first login.",
   "ways": [],
   "follow": [
    [
     "What is this number called in a product team?",
     "Day 1 retention."
    ]
   ],
   "now": true,
   "hints": [
    "First find the first login day of each user. Then ask for each user: is there a login on the day after?",
    "min(day) for each user in an inner query. EXISTS gives 1 or 0 in SQLite, and the average of these is the share."
   ],
   "shape": "SELECT avg(EXISTS (SELECT … FROM … WHERE … = … AND … = date(…)))\nFROM (SELECT …, min(…)\n  FROM …\n  GROUP BY …) …;",
   "ex": "f holds one row for each user with the first day. EXISTS looks for a login exactly one day later and gives 1 or 0. avg over all users is the share of those who came back."
  },
  "out": {
   "cols": [
    "share"
   ],
   "rows": [
    [
     0.5
    ]
   ],
   "n": 1
  },
  "answer": "SELECT avg(EXISTS (SELECT 1 FROM login l WHERE l.user_id = f.user_id AND l.day = date(f.d, '+1 day'))) AS share\nFROM (SELECT user_id, min(day) AS d\n  FROM login\n  GROUP BY user_id) f;"
 },
 {
  "id": "iv-overlap",
  "group": "Interview: Time and growth",
  "db": "interview",
  "name": "Two bookings at the same time",
  "note": "booking holds id, room, starts and ends. Show each pair of bookings of the same room that overlap, the smaller id first, as a and b. If one ends exactly when the other starts, that is no overlap.",
  "try": "How do you remember the condition?",
  "viva": [
   "How do you remember the condition?",
   "Two periods overlap if each one starts before the other one ends."
  ],
  "iv": {
   "n": 38,
   "part": "Time and growth",
   "level": 3,
   "trap": "SELECT x.id AS a, y.id AS b\nFROM booking x\nJOIN booking y ON y.room = x.room AND x.id < y.id\nWHERE y.starts > x.starts AND y.starts < x.ends;",
   "why": "The booking with the larger id can begin earlier, or at the same time. Then it is not found.",
   "ways": [],
   "follow": [
    [
     "How do you remember the condition?",
     "Two periods overlap if each one starts before the other one ends."
    ],
    [
     "How can the database forbid it?",
     "PostgreSQL has EXCLUDE constraints, and newer versions have WITHOUT OVERLAPS in a key."
    ]
   ],
   "now": true,
   "hints": [
    "When do two bookings not overlap? If one is over before the other begins. Turn this round.",
    "Join booking with itself: same room, x.id < y.id. Each one must begin before the other ends."
   ],
   "shape": "SELECT …\nFROM …\nJOIN … ON … = … AND … < …\nWHERE … < … AND … < …;",
   "ex": "Two bookings overlap if x begins before y ends and y begins before x ends. The sign < and not <= allows one to begin when the other ends. x.id < y.id shows each pair once."
  },
  "out": {
   "cols": [
    "a",
    "b"
   ],
   "rows": [
    [
     2,
     3
    ],
    [
     4,
     6
    ]
   ],
   "n": 2
  },
  "answer": "SELECT x.id AS a, y.id AS b\nFROM booking x\nJOIN booking y ON y.room = x.room AND x.id < y.id\nWHERE x.starts < y.ends AND y.starts < x.ends;"
 },
 {
  "id": "iv-peak",
  "group": "Interview: Time and growth",
  "db": "interview",
  "name": "Most rooms in use",
  "note": "How many bookings run at the same time at most, over all rooms? A booking that ends at 10:00 and one that starts at 10:00 do not count together. Show the number as peak.",
  "try": "Why is it enough to look at the moments when something starts?",
  "viva": [
   "Why is it enough to look at the moments when something starts?",
   "The number grows only at a start. So the largest value is reached at one of them."
  ],
  "iv": {
   "n": 39,
   "part": "Time and growth",
   "level": 3,
   "trap": "SELECT coalesce(max(n), 0) AS peak\nFROM (SELECT sum(d) OVER (ORDER BY at, d DESC ROWS UNBOUNDED PRECEDING) AS n\n  FROM (SELECT starts AS at, 1 AS d\n    FROM booking\n    UNION ALL SELECT ends, -1\n    FROM booking));",
   "why": "At 10:00 the start is counted before the end, so for a moment both count. The end must come first.",
   "ways": [
    "SELECT coalesce(max((SELECT count(*) FROM booking y WHERE y.starts <= x.starts AND y.ends > x.starts)), 0) AS peak\nFROM booking x;"
   ],
   "follow": [
    [
     "Why is it enough to look at the moments when something starts?",
     "The number grows only at a start. So the largest value is reached at one of them."
    ]
   ],
   "now": false,
   "hints": [
    "Think of a counter at the door: +1 when a booking begins, −1 when it ends. When is it highest?",
    "Make one list of all starts with 1 and all ends with −1 (UNION ALL). Add up in order of time, ends before starts."
   ],
   "shape": "SELECT coalesce(max(…), …)\nFROM (SELECT sum(…) OVER (ORDER BY … ROWS UNBOUNDED PRECEDING)\n  FROM (SELECT … FROM … UNION ALL SELECT …, -… FROM …));",
   "ex": "The innermost query makes two events of each booking: +1 and −1. The running sum in order of time says how many run at that moment. ORDER BY at, d puts −1 before 1 at the same time. The largest value is the peak."
  },
  "out": {
   "cols": [
    "peak"
   ],
   "rows": [
    [
     3
    ]
   ],
   "n": 1
  },
  "answer": "SELECT coalesce(max(n), 0) AS peak\nFROM (SELECT sum(d) OVER (ORDER BY at, d ROWS UNBOUNDED PRECEDING) AS n\n  FROM (SELECT starts AS at, 1 AS d FROM booking UNION ALL SELECT ends, -1 FROM booking));"
 },
 {
  "id": "iv-week",
  "group": "Interview: Time and growth",
  "db": "interview",
  "name": "Bought again within 7 days",
  "note": "Which users made a second purchase at most 7 days after an earlier one? Two purchases on the same day count too. Show each user_id once.",
  "try": "Why is it enough to look at neighbours with lag?",
  "viva": [
   "Why is it enough to look at neighbours with lag?",
   "If any two purchases are close, the ones between them are even closer."
  ],
  "iv": {
   "n": 40,
   "part": "Time and growth",
   "level": 2,
   "trap": "SELECT user_id\nFROM buy\nGROUP BY user_id\nHAVING julianday(max(day)) - julianday(min(day)) <= 7 AND count(*) > 1;",
   "why": "Between the first and the last purchase there may be months, although two in the middle are close together.",
   "ways": [
    "SELECT DISTINCT user_id\nFROM (SELECT user_id, julianday(day) - julianday(lag(day) OVER (PARTITION BY user_id ORDER BY day)) AS gap\n  FROM buy)\nWHERE gap <= 7;"
   ],
   "follow": [
    [
     "Why is it enough to look at neighbours with lag?",
     "If any two purchases are close, the ones between them are even closer."
    ]
   ],
   "now": true,
   "hints": [
    "For each purchase, look for another purchase of the same user that is at most 7 days later.",
    "Join buy with itself on user_id, with a different buy_id. julianday gives days that you can subtract."
   ],
   "shape": "SELECT DISTINCT …\nFROM …\nJOIN … ON … = … AND … <> … AND julianday(…) - julianday(…) BETWEEN … AND …;",
   "ex": "a is the earlier purchase and b the other one. The condition asks for the same user, another purchase, and 0 to 7 days between them. DISTINCT shows each user once."
  },
  "out": {
   "cols": [
    "user_id"
   ],
   "rows": [
    [
     1
    ],
    [
     4
    ]
   ],
   "n": 2
  },
  "answer": "SELECT DISTINCT a.user_id\nFROM buy a\nJOIN buy b ON b.user_id = a.user_id AND b.buy_id <> a.buy_id AND julianday(b.day) - julianday(a.day) BETWEEN 0 AND 7;"
 },
 {
  "id": "pgcast",
  "group": "PostgreSQL",
  "db": "college",
  "pg": true,
  "name": "Types and casts",
  "note": "Show name and born of each student, and the year of birth as a whole number, as y. Use EXTRACT and the cast ::integer.",
  "answer": "SELECT name, born, EXTRACT(year FROM born)::integer AS y\nFROM student;",
  "try": "Try SELECT '12' + 1 and SELECT 'a'::integer. Which one fails, and why?",
  "viva": [
   "What does ::integer do?",
   "It is the short form of CAST(x AS integer). PostgreSQL checks types strictly, so a text is not silently turned into a number."
  ],
  "out": {
   "cols": [
    "name",
    "born",
    "y"
   ],
   "rows": [
    [
     "Asha Verma",
     "2005-03-14",
     2005
    ],
    [
     "Ravi Kumar",
     "2004-11-02",
     2004
    ],
    [
     "Meena Shah",
     "2005-07-21",
     2005
    ],
    [
     "Imran Ali",
     "2005-01-09",
     2005
    ],
    [
     "Kiran Bose",
     "2004-08-30",
     2004
    ],
    [
     "Pooja Singh",
     "2006-02-17",
     2006
    ],
    [
     "Rahul Jain",
     "2005-05-05",
     2005
    ],
    [
     "Sana Mirza",
     "2005-09-12",
     2005
    ]
   ],
   "n": 14
  }
 },
 {
  "id": "ilike",
  "group": "PostgreSQL",
  "db": "college",
  "pg": true,
  "name": "ILIKE and patterns",
  "note": "Show the names of all students that contain 'sh', in capital or small letters.",
  "answer": "SELECT name\nFROM student\nWHERE name ILIKE '%sh%';",
  "try": "Write it with the operator ~* and a regular expression.",
  "viva": [
   "What is the difference between LIKE and ILIKE?",
   "LIKE looks at capital and small letters, ILIKE does not. ILIKE belongs to PostgreSQL only."
  ],
  "alt": [
   "INSERT INTO student (roll, name) VALUES (901, 'SHYAM'), (902, 'Ishan'), (903, 'S. Hari')"
  ],
  "out": {
   "cols": [
    "name"
   ],
   "rows": [
    [
     "Asha Verma"
    ],
    [
     "Meena Shah"
    ],
    [
     "Nisha Rao"
    ],
    [
     "Yash Gupta"
    ]
   ],
   "n": 4
  }
 },
 {
  "id": "filter",
  "group": "PostgreSQL",
  "db": "company",
  "pg": true,
  "name": "Several totals with FILTER",
  "note": "Show for each deptno the number of all employees as n and of those who earn 40000 or more as well_paid. Use FILTER.",
  "answer": "SELECT deptno, count(*) AS n,\n       count(*) FILTER (WHERE sal >= 40000) AS well_paid\nFROM emp\nGROUP BY deptno;",
  "try": "Write it with sum(CASE …) so that it also runs in Oracle.",
  "viva": [
   "What does FILTER do?",
   "It gives one aggregate its own condition. The other columns still count all rows of the group."
  ],
  "alt": [
   "UPDATE emp SET sal = 40000 WHERE empno = 1012",
   "UPDATE emp SET deptno = NULL WHERE empno IN (1003, 1004)"
  ],
  "out": {
   "cols": [
    "deptno",
    "n",
    "well_paid"
   ],
   "rows": [
    [
     20,
     5,
     3
    ],
    [
     30,
     5,
     1
    ],
    [
     null,
     1,
     0
    ],
    [
     10,
     3,
     2
    ]
   ],
   "n": 4
  }
 },
 {
  "id": "distincton",
  "group": "PostgreSQL",
  "db": "company",
  "pg": true,
  "name": "The first row of each group",
  "note": "Show for each department its best paid employee: deptno, ename, sal. With equal salaries take the smaller empno. Use DISTINCT ON.",
  "answer": "SELECT DISTINCT ON (deptno) deptno, ename, sal\nFROM emp\nORDER BY deptno, sal DESC, empno;",
  "try": "Write it with row_number() and compare the length.",
  "viva": [
   "What does DISTINCT ON (x) keep?",
   "The first row for each value of x. ORDER BY decides which one is the first."
  ],
  "alt": [
   "UPDATE emp SET sal = 90000 WHERE empno IN (1011, 1012, 1005)"
  ],
  "out": {
   "cols": [
    "deptno",
    "ename",
    "sal"
   ],
   "rows": [
    [
     10,
     "Lata",
     95000
    ],
    [
     20,
     "Joseph",
     62000
    ],
    [
     30,
     "Kabir",
     58000
    ],
    [
     null,
     "Omkar",
     15000
    ]
   ],
   "n": 4
  }
 },
 {
  "id": "stringagg",
  "group": "PostgreSQL",
  "db": "company",
  "pg": true,
  "name": "Names in one line",
  "note": "Show dname and all names of its employees in one text, sorted by name and separated by a comma and a blank, as people. Leave out departments without employees.",
  "answer": "SELECT d.dname, string_agg(e.ename, ', ' ORDER BY e.ename) AS people\nFROM dept d\nJOIN emp e ON e.deptno = d.deptno\nGROUP BY d.dname;",
  "try": "Use array_agg and look at the difference.",
  "viva": [
   "What is the name of this function elsewhere?",
   "LISTAGG in Oracle and GROUP_CONCAT in MySQL."
  ],
  "alt": [
   "UPDATE emp SET deptno = 10 WHERE deptno = 20"
  ],
  "out": {
   "cols": [
    "dname",
    "people"
   ],
   "rows": [
    [
     "Accounts",
     "Lata, Meenal, Rekha"
    ],
    [
     "Research",
     "Anil, Jaya, Joseph, Lalit, Suresh"
    ],
    [
     "Sales",
     "Bina, Gopal, Kabir, Kamal, Mohini"
    ]
   ],
   "n": 3
  }
 },
 {
  "id": "lateral",
  "group": "PostgreSQL",
  "db": "company",
  "pg": true,
  "name": "Two best of each department with LATERAL",
  "note": "Show dname, ename and sal of the two best paid employees of each department. With equal salaries take the smaller empno. Use a LATERAL subquery with LIMIT 2.",
  "answer": "SELECT d.dname, x.ename, x.sal\nFROM dept d\nCROSS JOIN LATERAL (SELECT ename, sal FROM emp e WHERE e.deptno = d.deptno ORDER BY sal DESC, empno LIMIT 2) x;",
  "try": "Keep departments without employees with LEFT JOIN LATERAL … ON true.",
  "viva": [
   "What does LATERAL allow?",
   "A subquery in FROM may use columns of the tables before it. It runs once for each of their rows."
  ],
  "alt": [
   "UPDATE emp SET sal = 50000"
  ],
  "out": {
   "cols": [
    "dname",
    "ename",
    "sal"
   ],
   "rows": [
    [
     "Accounts",
     "Lata",
     95000
    ],
    [
     "Accounts",
     "Meenal",
     55000
    ],
    [
     "Research",
     "Joseph",
     62000
    ],
    [
     "Research",
     "Anil",
     48000
    ],
    [
     "Sales",
     "Kabir",
     58000
    ],
    [
     "Sales",
     "Kamal",
     30000
    ]
   ],
   "n": 6
  }
 },
 {
  "id": "genseries",
  "group": "PostgreSQL",
  "db": "ml",
  "pg": true,
  "name": "A calendar without gaps",
  "note": "Show every day from 1 to 5 March 2025 as day, and the number of events on it as n, also 0. The day counts in the time zone Asia/Kolkata. Use generate_series.",
  "answer": "SELECT d::date AS day, count(e.id) AS n\nFROM generate_series(date '2025-03-01', date '2025-03-05', interval '1 day') d\nLEFT JOIN event e ON (e.at AT TIME ZONE 'Asia/Kolkata')::date = d::date\nGROUP BY d\nORDER BY d;",
  "try": "Show the hours of one day in the same way.",
  "viva": [
   "Why is a series needed here?",
   "GROUP BY makes groups only for days that occur. A day without events would be missing."
  ],
  "ordered": true,
  "alt": [
   "DELETE FROM event WHERE id IN (5, 6, 7)",
   "INSERT INTO event VALUES (50, 1, '2025-03-01 23:30+00', '{}')"
  ],
  "out": {
   "cols": [
    "day",
    "n"
   ],
   "rows": [
    [
     "2025-03-01",
     3
    ],
    [
     "2025-03-02",
     2
    ],
    [
     "2025-03-03",
     2
    ],
    [
     "2025-03-04",
     1
    ],
    [
     "2025-03-05",
     2
    ]
   ],
   "n": 5
  }
 },
 {
  "id": "upsert",
  "group": "PostgreSQL",
  "db": "college",
  "pg": true,
  "name": "Insert or update",
  "note": "Course CS101 gets the mark 77 for roll 1, whether the row exists or not. Write one statement that works in both cases: INSERT … ON CONFLICT … DO UPDATE.",
  "answer": "INSERT INTO enrol (roll, code, marks)\nVALUES (1, 'CS101', 77)\nON CONFLICT (roll, code) DO UPDATE SET marks = EXCLUDED.marks;",
  "try": "Use DO NOTHING instead. When is that useful?",
  "viva": [
   "What is EXCLUDED?",
   "The row that could not be inserted because its key was already there."
  ],
  "check": [
   [
    "SELECT * FROM enrol",
    "the table enrol"
   ]
  ]
 },
 {
  "id": "returning",
  "group": "PostgreSQL",
  "db": "company",
  "pg": true,
  "name": "See what was changed",
  "note": "Raise the salaries of department 20 by 10 percent and show empno and the new sal of the changed rows with the same statement.",
  "answer": "UPDATE emp SET sal = sal * 1.1\nWHERE deptno = 20\nRETURNING empno, sal;",
  "try": "Delete two rows and return them.",
  "viva": [
   "What is RETURNING good for?",
   "It gives back the changed rows without a second query, for example a new number from a sequence."
  ],
  "check": [
   [
    "SELECT empno, sal FROM emp",
    "the salaries"
   ]
  ]
 },
 {
  "id": "matview",
  "group": "PostgreSQL",
  "db": "college",
  "pg": true,
  "name": "A materialized view",
  "note": "Create the materialized view best(code, top) with the highest mark of each course that has marks. It stores the result.",
  "answer": "CREATE MATERIALIZED VIEW best AS SELECT code, max(marks) AS top\nFROM enrol\nWHERE marks IS NOT NULL\nGROUP BY code;",
  "try": "Change a mark. When does the view know about it?",
  "viva": [
   "What is the difference between a view and a materialized view?",
   "A view stores only the query, a materialized view also the result. It is quick, but old until REFRESH MATERIALIZED VIEW."
  ],
  "check": [
   [
    "SELECT code, top FROM best",
    "the view best"
   ],
   [
    "UPDATE enrol SET marks = 100",
    "a change of all marks"
   ],
   [
    "SELECT code, top FROM best",
    "best before REFRESH, it must still hold the old values"
   ],
   [
    "REFRESH MATERIALIZED VIEW best",
    "REFRESH"
   ],
   [
    "SELECT code, top FROM best",
    "best after REFRESH"
   ]
  ]
 },
 {
  "id": "grant",
  "group": "PostgreSQL",
  "db": "college",
  "pg": true,
  "name": "Users and rights",
  "note": "Create the role clerk. It may read the table student and change only the column city. It may do nothing else.",
  "answer": "CREATE ROLE clerk;\nGRANT SELECT, UPDATE (city) ON student TO clerk;",
  "try": "Try it: SET ROLE clerk; then change a name. RESET ROLE brings you back.",
  "viva": [
   "What is the difference between GRANT and REVOKE?",
   "GRANT gives a right, REVOKE takes it away. At the start a new role has no rights on your tables."
  ],
  "check": [
   [
    "SET ROLE clerk; SELECT count(*) FROM student",
    "reading as clerk"
   ],
   [
    "SET ROLE clerk; UPDATE student SET city = 'Pune' WHERE roll = 1",
    "changing a city as clerk"
   ],
   [
    "SET ROLE clerk; UPDATE student SET name = 'X' WHERE roll = 1",
    "changing a name as clerk"
   ],
   [
    "SET ROLE clerk; DELETE FROM student",
    "deleting as clerk"
   ],
   [
    "SET ROLE clerk; SELECT * FROM teacher",
    "reading teachers as clerk"
   ]
  ]
 },
 {
  "id": "rls",
  "group": "PostgreSQL",
  "db": "company",
  "pg": true,
  "name": "Rights on single rows",
  "note": "The role boss10 may read emp, but only the rows of department 10. Create the role, give it SELECT, enable row level security on emp and create a policy.",
  "answer": "CREATE ROLE boss10;\nGRANT SELECT ON emp TO boss10;\nALTER TABLE emp ENABLE ROW LEVEL SECURITY;\nCREATE POLICY only10 ON emp FOR SELECT TO boss10 USING (deptno = 10);",
  "try": "What does boss10 see if you forget the policy?",
  "viva": [
   "What is row level security?",
   "The table itself decides for each role which rows are visible. The condition is added to every query."
  ],
  "check": [
   [
    "SET ROLE boss10; SELECT empno FROM emp",
    "what boss10 sees"
   ],
   [
    "SET ROLE boss10; DELETE FROM emp",
    "deleting as boss10"
   ],
   [
    "SELECT count(*) FROM emp",
    "what the owner sees"
   ]
  ]
 },
 {
  "id": "plpgsql",
  "group": "PostgreSQL",
  "db": "company",
  "pg": true,
  "name": "A function in PL/pgSQL",
  "note": "Create the function raise_sal(p_no integer, p_pct numeric) returning numeric. It raises the salary by the percentage and returns the new one. For an unknown number it raises an exception.",
  "answer": "CREATE FUNCTION raise_sal(p_no integer, p_pct numeric) RETURNS numeric\nLANGUAGE plpgsql AS $$\nDECLARE\n  v_sal numeric;\nBEGIN\n  UPDATE emp SET sal = sal * (1 + p_pct / 100)\n  WHERE empno = p_no\n  RETURNING sal INTO v_sal;\n  IF NOT FOUND THEN\n    RAISE EXCEPTION 'No employee %', p_no;\n  END IF;\n  RETURN v_sal;\nEND;\n$$;",
  "try": "Add RAISE NOTICE with the old and the new salary.",
  "viva": [
   "What do the signs $$ mean?",
   "They are quotes for a long text. So single quotes inside the function need no doubling."
  ],
  "check": [
   [
    "SELECT raise_sal(1012, 10)",
    "raise_sal(1012, 10)"
   ],
   [
    "SELECT raise_sal(5, 10)",
    "raise_sal(5, 10), a number that does not exist"
   ],
   [
    "SELECT empno, sal FROM emp",
    "the salaries"
   ]
  ]
 },
 {
  "id": "pgtrigger",
  "group": "PostgreSQL",
  "db": "company",
  "pg": true,
  "name": "A trigger with a function",
  "note": "In PostgreSQL a trigger calls a function. Make the name of every new or changed employee begin and stay in capital letters: ename = upper(ename).",
  "answer": "CREATE FUNCTION big_name() RETURNS trigger\nLANGUAGE plpgsql AS $$\nBEGIN\n  NEW.ename := upper(NEW.ename);\n  RETURN NEW;\nEND;\n$$;\nCREATE TRIGGER emp_name\nBEFORE INSERT OR UPDATE ON emp\nFOR EACH ROW EXECUTE FUNCTION big_name();",
  "try": "What happens if the function returns NULL?",
  "viva": [
   "What does a BEFORE trigger function return?",
   "The row that is written, usually NEW. If it returns NULL, the row is skipped."
  ],
  "check": [
   [
    "INSERT INTO emp (empno, ename) VALUES (2001, 'kiran')",
    "a new row"
   ],
   [
    "UPDATE emp SET ename = ename WHERE empno = 1001",
    "a change"
   ],
   [
    "SELECT empno, ename FROM emp",
    "the names"
   ]
  ]
 },
 {
  "id": "fulltext",
  "group": "PostgreSQL",
  "db": "college",
  "pg": true,
  "name": "Search in text",
  "note": "Find the courses whose title contains the word program in any form, such as programming. Show code and title. Use to_tsvector and to_tsquery with 'english'.",
  "answer": "SELECT code, title\nFROM course\nWHERE to_tsvector('english', title) @@ to_tsquery('english', 'program');",
  "try": "Search for 'data & structure'.",
  "viva": [
   "What does to_tsvector do?",
   "It cuts a text into words and reduces them to their stem, so programming and programs both become program."
  ],
  "alt": [
   "INSERT INTO course (code, title) VALUES ('X1', 'Programs for children'), ('X2', 'A program'), ('X3', 'Progress in science')"
  ],
  "out": {
   "cols": [
    "code",
    "title"
   ],
   "rows": [
    [
     "CS101",
     "Programming in C"
    ]
   ],
   "n": 1
  }
 },
 {
  "id": "jsonget",
  "group": "JSON and arrays",
  "db": "ml",
  "pg": true,
  "name": "Read from JSON",
  "note": "Show id, the type and the amount as a number, for all events of type buy. The column data holds JSON.",
  "answer": "SELECT id, data ->> 'type' AS type, (data ->> 'amount')::numeric AS amount\nFROM event\nWHERE data ->> 'type' = 'buy';",
  "try": "What is the difference between -> and ->> ?",
  "viva": [
   "What is jsonb?",
   "JSON in a prepared binary form. It is quick to search and can have an index."
  ],
  "alt": [
   "INSERT INTO event VALUES (60, 1, now(), '{\"type\": \"buy\"}'), (61, 2, now(), '{\"amount\": 5}')"
  ],
  "out": {
   "cols": [
    "id",
    "type",
    "amount"
   ],
   "rows": [
    [
     2,
     "buy",
     450
    ],
    [
     4,
     "buy",
     1200
    ],
    [
     7,
     "buy",
     80
    ],
    [
     8,
     "buy",
     300
    ]
   ],
   "n": 4
  }
 },
 {
  "id": "jsonhas",
  "group": "JSON and arrays",
  "db": "ml",
  "pg": true,
  "name": "JSON that contains something",
  "note": "Which customers have bought on a phone? Show each cust_id once. Use the operator @>.",
  "answer": "SELECT DISTINCT cust_id\nFROM event\nWHERE data @> '{\"type\": \"buy\", \"device\": \"phone\"}';",
  "try": "Create a GIN index on data. For which operator is it made?",
  "viva": [
   "What does a @> b mean?",
   "a contains b: every key and value of b is also in a."
  ],
  "alt": [
   "INSERT INTO event VALUES (60, 9, now(), '{\"device\": \"phone\", \"type\": \"buy\"}'), (61, 8, now(), '{\"type\": \"buy\", \"device\": \"tablet\"}')"
  ],
  "out": {
   "cols": [
    "cust_id"
   ],
   "rows": [
    [
     3
    ],
    [
     12
    ]
   ],
   "n": 2
  }
 },
 {
  "id": "unnest",
  "group": "JSON and arrays",
  "db": "ml",
  "pg": true,
  "name": "From a list to rows",
  "note": "How often was each item bought? The key items holds a list. Show item and n.",
  "answer": "SELECT item, count(*) AS n\nFROM event\nCROSS JOIN LATERAL jsonb_array_elements_text(data -> 'items') AS item\nGROUP BY item;",
  "try": "Show the item together with the name of the customer.",
  "viva": [
   "What does jsonb_array_elements_text do?",
   "It makes one row from each element of a list."
  ],
  "alt": [
   "INSERT INTO event VALUES (60, 9, now(), '{\"items\": [\"pen\", \"pen\"]}')"
  ],
  "out": {
   "cols": [
    "item",
    "n"
   ],
   "rows": [
    [
     "pen",
     2
    ],
    [
     "bag",
     1
    ],
    [
     "paper",
     1
    ],
    [
     "ink",
     2
    ]
   ],
   "n": 4
  }
 },
 {
  "id": "jsonmake",
  "group": "JSON and arrays",
  "db": "ml",
  "pg": true,
  "name": "Make JSON",
  "note": "Make one JSON object for each plan with the keys plan and people. people is the number of customers. Call the column j.",
  "answer": "SELECT jsonb_build_object('plan', plan, 'people', count(*)) AS j\nFROM customer\nGROUP BY plan;",
  "try": "Collect everything into one list with jsonb_agg.",
  "viva": [
   "When should you use columns and not JSON?",
   "When every row has the same facts. Columns have types, rules and foreign keys."
  ],
  "alt": [
   "DELETE FROM customer WHERE cust_id = 0; UPDATE customer SET plan = 'max' WHERE cust_id < 8"
  ],
  "out": {
   "cols": [
    "j"
   ],
   "rows": [
    [
     "{\"plan\": \"basic\", \"people\": 7}"
    ],
    [
     "{\"plan\": \"max\", \"people\": 6}"
    ],
    [
     "{\"plan\": \"plus\", \"people\": 7}"
    ]
   ],
   "n": 3
  }
 },
 {
  "id": "median",
  "group": "SQL for machine learning",
  "db": "ml",
  "pg": true,
  "name": "Fill gaps with the median",
  "note": "Some customers have no bill. Show cust_id and bill, and in place of NULL the median of all known bills. Round nothing.",
  "answer": "SELECT cust_id, coalesce(bill::float8, (SELECT percentile_cont(0.5) WITHIN GROUP (ORDER BY bill) FROM customer)) AS bill\nFROM customer;",
  "try": "Use the median of the same plan instead.",
  "viva": [
   "Why the median and not the average?",
   "One very large value pulls the average up, but hardly moves the median."
  ],
  "alt": [
   "UPDATE customer SET bill = 9000 WHERE cust_id IN (1, 2)",
   "UPDATE customer SET bill = NULL WHERE cust_id > 5"
  ],
  "out": {
   "cols": [
    "cust_id",
    "bill"
   ],
   "rows": [
    [
     1,
     199
    ],
    [
     2,
     479
    ],
    [
     3,
     429
    ],
    [
     4,
     299
    ],
    [
     5,
     459
    ],
    [
     6,
     859
    ],
    [
     7,
     299
    ],
    [
     8,
     409
    ]
   ],
   "n": 20
  }
 },
 {
  "id": "zscore",
  "group": "SQL for machine learning",
  "db": "ml",
  "pg": true,
  "name": "Standardize a feature",
  "note": "Show cust_id and z, the standardized months: (months - average) / standard deviation. Use window functions and stddev_samp.",
  "answer": "SELECT cust_id, (months - avg(months) OVER ()) / stddev_samp(months) OVER () AS z\nFROM customer;",
  "try": "Scale to 0 up to 1 with min and max.",
  "viva": [
   "Why are features standardized?",
   "Otherwise a feature with large numbers, such as the bill, counts more than one with small numbers, such as calls."
  ],
  "alt": [
   "UPDATE customer SET months = months * 3 WHERE cust_id < 6"
  ],
  "out": {
   "cols": [
    "cust_id",
    "z"
   ],
   "rows": [
    [
     1,
     "-0.73393446152530062993"
    ],
    [
     2,
     1.8014754964711925
    ],
    [
     3,
     -1.0675410349458918
    ],
    [
     4,
     "-0.20016394405235471725"
    ],
    [
     5,
     1.7347541817870742
    ],
    [
     6,
     "-1.0008197202617736"
    ],
    [
     7,
     "-0.60049183215706415176"
    ],
    [
     8,
     "0.13344262936823647817"
    ]
   ],
   "n": 20
  }
 },
 {
  "id": "onehot",
  "group": "SQL for machine learning",
  "db": "ml",
  "pg": true,
  "name": "One-hot encoding",
  "note": "A model needs numbers. Show cust_id and three columns is_basic, is_plus and is_max with 1 or 0.",
  "answer": "SELECT cust_id, (plan = 'basic')::int AS is_basic, (plan = 'plus')::int AS is_plus, (plan = 'max')::int AS is_max\nFROM customer;",
  "try": "Which of the three columns could be left out without losing anything?",
  "viva": [
   "What is one-hot encoding?",
   "One column for each category, with 1 in exactly one of them."
  ],
  "alt": [
   "UPDATE customer SET plan = 'max' WHERE cust_id < 9"
  ],
  "out": {
   "cols": [
    "cust_id",
    "is_basic",
    "is_plus",
    "is_max"
   ],
   "rows": [
    [
     1,
     1,
     0,
     0
    ],
    [
     2,
     0,
     1,
     0
    ],
    [
     3,
     0,
     0,
     1
    ],
    [
     4,
     1,
     0,
     0
    ],
    [
     5,
     0,
     1,
     0
    ],
    [
     6,
     0,
     0,
     1
    ],
    [
     7,
     1,
     0,
     0
    ],
    [
     8,
     0,
     1,
     0
    ]
   ],
   "n": 20
  }
 },
 {
  "id": "split",
  "group": "SQL for machine learning",
  "db": "ml",
  "pg": true,
  "name": "Train and test, stratified",
  "note": "Split the customers: inside each value of has_left, number the rows by cust_id. Every fifth row (5, 10, …) is 'test', the others are 'train'. Show cust_id and part.",
  "answer": "SELECT cust_id, CASE WHEN row_number() OVER (PARTITION BY has_left ORDER BY cust_id) % 5 = 0 THEN 'test' ELSE 'train' END AS part\nFROM customer;",
  "try": "Order by md5(cust_id::text) for a mixed but repeatable split.",
  "viva": [
   "What does stratified mean?",
   "Both parts have about the same share of each class."
  ],
  "alt": [
   "UPDATE customer SET has_left = NOT has_left WHERE cust_id < 9"
  ],
  "out": {
   "cols": [
    "cust_id",
    "part"
   ],
   "rows": [
    [
     2,
     "train"
    ],
    [
     4,
     "train"
    ],
    [
     5,
     "train"
    ],
    [
     8,
     "train"
    ],
    [
     10,
     "test"
    ],
    [
     11,
     "train"
    ],
    [
     12,
     "train"
    ],
    [
     14,
     "train"
    ]
   ],
   "n": 20
  }
 },
 {
  "id": "confusion",
  "group": "SQL for machine learning",
  "db": "ml",
  "pg": true,
  "name": "The confusion matrix",
  "note": "The model says \"leaves\" if score >= 0.5. Count tp, fp, fn and tn in one row.",
  "answer": "SELECT count(*) FILTER (WHERE actual AND score >= 0.5) AS tp,\n       count(*) FILTER (WHERE NOT actual AND score >= 0.5) AS fp,\n       count(*) FILTER (WHERE actual AND score < 0.5) AS fn,\n       count(*) FILTER (WHERE NOT actual AND score < 0.5) AS tn\nFROM prediction;",
  "try": "Try the limit 0.3. Which numbers grow?",
  "viva": [
   "What is a false positive?",
   "The model says yes, and the truth is no."
  ],
  "alt": [
   "UPDATE prediction SET score = 0.5 WHERE cust_id < 6",
   "UPDATE prediction SET actual = NOT actual WHERE cust_id > 10"
  ],
  "out": {
   "cols": [
    "tp",
    "fp",
    "fn",
    "tn"
   ],
   "rows": [
    [
     4,
     1,
     4,
     11
    ]
   ],
   "n": 1
  }
 },
 {
  "id": "precision",
  "group": "SQL for machine learning",
  "db": "ml",
  "pg": true,
  "name": "Precision and recall",
  "note": "With the limit 0.5, show precision = tp / (tp + fp) and recall = tp / (tp + fn), both as numbers between 0 and 1. If nobody is predicted, precision is NULL.",
  "answer": "WITH c AS (SELECT count(*) FILTER (WHERE actual AND score >= 0.5)::float8 AS tp,\n       count(*) FILTER (WHERE score >= 0.5) AS yes,\n       count(*) FILTER (WHERE actual) AS pos FROM prediction) SELECT tp / nullif(yes, 0) AS precision, tp / nullif(pos, 0) AS recall\nFROM c;",
  "try": "Add the F1 value.",
  "viva": [
   "When is recall more important than precision?",
   "When missing a case is expensive, for example an illness or a fraud."
  ],
  "alt": [
   "UPDATE prediction SET score = 0.1",
   "UPDATE prediction SET score = 0.9 WHERE cust_id < 12"
  ],
  "out": {
   "cols": [
    "precision",
    "recall"
   ],
   "rows": [
    [
     0.8,
     0.5
    ]
   ],
   "n": 1
  }
 },
 {
  "id": "auc",
  "group": "SQL for machine learning",
  "db": "ml",
  "pg": true,
  "name": "AUC by counting pairs",
  "note": "Take every pair of one customer who left and one who stayed. The AUC is the share of pairs in which the one who left has the higher score. Equal scores count half. Show it as auc.",
  "answer": "SELECT avg(CASE WHEN p.score > n.score THEN 1.0 WHEN p.score = n.score THEN 0.5 ELSE 0 END) AS auc\nFROM prediction p\nJOIN prediction n ON p.actual AND NOT n.actual;",
  "try": "What is the AUC of a model that guesses?",
  "viva": [
   "What does an AUC of 0.5 mean?",
   "The model orders the cases no better than a coin."
  ],
  "alt": [
   "UPDATE prediction SET score = 0.4 WHERE cust_id < 12",
   "UPDATE prediction SET score = 1 - score"
  ],
  "out": {
   "cols": [
    "auc"
   ],
   "rows": [
    [
     "0.94791666666666666667"
    ]
   ],
   "n": 1
  }
 },
 {
  "id": "regression",
  "group": "SQL for machine learning",
  "db": "ml",
  "pg": true,
  "name": "A straight line",
  "note": "Fit bill = slope * months + intercept over all customers with a bill. Show slope, intercept and r2.",
  "answer": "SELECT regr_slope(bill, months) AS slope, regr_intercept(bill, months) AS intercept, regr_r2(bill, months) AS r2\nFROM customer;",
  "try": "Calculate the prediction for 24 months.",
  "viva": [
   "What does r2 tell?",
   "Which share of the variation is explained by the line. 1 is perfect, 0 is nothing."
  ],
  "alt": [
   "UPDATE customer SET bill = 100 + 7 * months"
  ],
  "out": {
   "cols": [
    "slope",
    "intercept",
    "r2"
   ],
   "rows": [
    [
     1.7076014301259137,
     467.02891341520285,
     0.009186092903982942
    ]
   ],
   "n": 1
  }
 },
 {
  "id": "lagfeature",
  "group": "SQL for machine learning",
  "db": "ml",
  "pg": true,
  "name": "Yesterday as a feature",
  "note": "For a forecast, show day, sold, the sales of the day before as yesterday, and the average of the three days before (without today) as avg3.",
  "answer": "SELECT day, sold, lag(sold) OVER (ORDER BY day) AS yesterday, avg(sold) OVER (ORDER BY day ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING) AS avg3\nFROM daily;",
  "try": "Why would it be a mistake to include today in the average?",
  "viva": [
   "What is data leakage?",
   "The model gets information in training that it won't have when it is used, such as the value to be predicted."
  ],
  "alt": [
   "UPDATE daily SET sold = sold * 2 WHERE sold > 20"
  ],
  "out": {
   "cols": [
    "day",
    "sold",
    "yesterday",
    "avg3"
   ],
   "rows": [
    [
     "2025-03-01",
     12,
     null,
     null
    ],
    [
     "2025-03-02",
     15,
     12,
     "12.0000000000000000"
    ],
    [
     "2025-03-03",
     11,
     15,
     "13.5000000000000000"
    ],
    [
     "2025-03-04",
     18,
     11,
     "12.6666666666666667"
    ],
    [
     "2025-03-05",
     22,
     18,
     "14.6666666666666667"
    ],
    [
     "2025-03-06",
     30,
     22,
     "17.0000000000000000"
    ],
    [
     "2025-03-07",
     28,
     30,
     "23.3333333333333333"
    ],
    [
     "2025-03-08",
     14,
     28,
     "26.6666666666666667"
    ]
   ],
   "n": 14
  }
 },
 {
  "id": "nearest",
  "group": "Vectors and AI search",
  "db": "ml",
  "pg": true,
  "name": "The nearest neighbours",
  "note": "Each article has an embedding of four numbers. Somebody searches for something with the vector [0.9, 0.4, 0, 0]. Show id and title of the 3 nearest articles by cosine distance, the nearest first.",
  "answer": "SELECT id, title\nFROM article\nORDER BY emb <=> '[0.9,0.4,0,0]'\nLIMIT 3;",
  "try": "Use <-> (straight distance). Does the order change?",
  "viva": [
   "What is an embedding?",
   "A list of numbers that a model makes from a text or picture. Things with a similar meaning get similar numbers."
  ],
  "ordered": true,
  "alt": [
   "UPDATE article SET emb = '[0.9,0.4,0,0]' WHERE id = 7",
   "DELETE FROM article WHERE id IN (1, 3)"
  ],
  "out": {
   "cols": [
    "id",
    "title"
   ],
   "rows": [
    [
     1,
     "Training for your first 10 km run"
    ],
    [
     3,
     "What runners eat before a race"
    ],
    [
     2,
     "How a leg spinner grips the ball"
    ]
   ],
   "n": 3
  }
 },
 {
  "id": "similar",
  "group": "Vectors and AI search",
  "db": "ml",
  "pg": true,
  "name": "Articles like this one",
  "note": "Show title and the cosine similarity (1 minus the distance) as similar, for the 3 articles most similar to article 3. Leave out article 3 itself.",
  "answer": "SELECT a.title, 1 - (a.emb <=> q.emb) AS similar\nFROM article a, article q\nWHERE q.id = 3 AND a.id <> 3\nORDER BY a.emb <=> q.emb\nLIMIT 3;",
  "try": "Do it for every article with LATERAL.",
  "viva": [
   "What does a cosine similarity of 1 mean?",
   "Both vectors point in the same direction. Their length does not matter."
  ],
  "ordered": true,
  "alt": [
   "DELETE FROM article WHERE id = 1"
  ],
  "out": {
   "cols": [
    "title",
    "similar"
   ],
   "rows": [
    [
     "Training for your first 10 km run",
     0.8502779518344059
    ],
    [
     "How a leg spinner grips the ball",
     0.7466803778047926
    ],
    [
     "A quick poha for busy mornings",
     0.7194648495132212
    ]
   ],
   "n": 3
  }
 },
 {
  "id": "hybrid",
  "group": "Vectors and AI search",
  "db": "ml",
  "pg": true,
  "name": "Search with a condition",
  "note": "Find the 2 articles nearest to [0.1, 0.8, 0, 0.5] that have at most 600 words. Show title and words, the nearest first.",
  "answer": "SELECT title, words\nFROM article\nWHERE words <= 600\nORDER BY emb <=> '[0.1,0.8,0,0.5]'\nLIMIT 2;",
  "try": "Why is this harder for a separate vector database?",
  "viva": [
   "Why keep vectors in PostgreSQL?",
   "Vectors, ordinary columns, joins, rights and transactions are in one place."
  ],
  "ordered": true,
  "alt": [
   "UPDATE article SET words = 900 WHERE id = 12"
  ],
  "out": {
   "cols": [
    "title",
    "words"
   ],
   "rows": [
    [
     "Street food walks in Indore",
     520
    ],
    [
     "A quick poha for busy mornings",
     300
    ]
   ],
   "n": 2
  }
 },
 {
  "id": "centroid",
  "group": "Vectors and AI search",
  "db": "ml",
  "pg": true,
  "name": "The middle of a topic",
  "note": "Show for each topic the average of its embeddings as middle.",
  "answer": "SELECT topic, avg(emb) AS middle\nFROM article\nGROUP BY topic;",
  "try": "Which article lies farthest from the middle of its topic?",
  "viva": [
   "What is a centroid?",
   "The average of all points of a group. K-means moves such centres until nothing changes."
  ],
  "alt": [
   "UPDATE article SET topic = 'food' WHERE id = 12"
  ],
  "out": {
   "cols": [
    "topic",
    "middle"
   ],
   "rows": [
    [
     "computers",
     "[0.20333333,0.023333333,0.91,0.056666665]"
    ],
    [
     "travel",
     "[0.086666666,0.33666667,0.05,0.8566667]"
    ],
    [
     "food",
     "[0.03333333,0.9266667,0.06333333,0.16666666]"
    ],
    [
     "sport",
     "[0.8666667,0.2866667,0.053333335,0.08333333]"
    ]
   ],
   "n": 4
  }
 },
 {
  "id": "knn",
  "group": "Vectors and AI search",
  "db": "ml",
  "pg": true,
  "name": "Classify with 3 neighbours",
  "note": "Which topic fits a new text with the vector [0.5, 0.1, 0.8, 0]? Take its 3 nearest neighbours by cosine distance and show the topic that occurs most often among them.",
  "answer": "SELECT topic\nFROM (SELECT topic FROM article ORDER BY emb <=> '[0.5,0.1,0.8,0]' LIMIT 3) x\nGROUP BY topic\nORDER BY count(*) DESC, topic\nLIMIT 1;",
  "try": "What could go wrong with k = 2?",
  "viva": [
   "How does k-NN learn?",
   "It doesn't. It keeps all examples and looks at the nearest ones when it is asked."
  ],
  "alt": [
   "UPDATE article SET emb = '[0.5,0.1,0.8,0]', topic = 'sport' WHERE id IN (10, 11)",
   "UPDATE article SET topic = 'sport' WHERE id = 9"
  ],
  "out": {
   "cols": [
    "topic"
   ],
   "rows": [
    [
     "computers"
    ]
   ],
   "n": 1
  }
 },
 {
  "id": "hnsw",
  "group": "Vectors and AI search",
  "db": "ml",
  "pg": true,
  "name": "An index for vectors",
  "note": "Create the index article_emb on article for the cosine distance, with the method hnsw.",
  "answer": "CREATE INDEX article_emb ON article USING hnsw (emb vector_cosine_ops);",
  "try": "With 12 rows PostgreSQL ignores it. Why is that right?",
  "viva": [
   "What is the price of an HNSW index?",
   "It finds nearly always, but not always, the exact neighbours. In return it looks at a small part of the rows."
  ],
  "check": [
   [
    "SELECT a.amname, pg_get_indexdef(i.oid) LIKE '%vector_cosine_ops%' AS cosine FROM pg_class i JOIN pg_am a ON a.oid = i.relam WHERE i.relname = 'article_emb'",
    "the index article_emb"
   ]
  ]
 }
];
export const spoken = [
 [
  "What is the difference between DELETE, TRUNCATE and DROP?",
  "DELETE removes chosen rows and can be rolled back. TRUNCATE empties the whole table at once. DROP removes the table itself.",
  "#learn-changing-data"
 ],
 [
  "WHERE or HAVING?",
  "WHERE chooses rows before the groups are made, HAVING chooses groups afterwards.",
  "#run-having"
 ],
 [
  "In which order does a SELECT run?",
  "FROM and joins, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT.",
  "#learn-select"
 ],
 [
  "Primary key or UNIQUE?",
  "A table has one primary key, and it is never NULL. It can have many UNIQUE rules, and those usually allow NULL.",
  "#learn-relational-model"
 ],
 [
  "UNION or UNION ALL?",
  "UNION removes equal rows and needs time for it. UNION ALL keeps everything.",
  "#run-iv-points"
 ],
 [
  "What is NULL = NULL?",
  "Unknown. Write IS NULL.",
  "#learn-null"
 ],
 [
  "When does an index not help?",
  "If a large part of the table fits, if the column stands inside a function, or with LIKE and a % at the front.",
  "#learn-indexes"
 ],
 [
  "Clustered or non-clustered index?",
  "A clustered index decides how the rows themselves lie, so there is only one. A non-clustered index holds pointers to the rows, and there can be many.",
  "#learn-indexes"
 ],
 [
  "Explain ACID with an example.",
  "A bank transfer: both updates or none (atomicity), no negative balance (consistency), nobody sees the half (isolation), and it survives a power cut (durability).",
  "#run-transfer"
 ],
 [
  "What is a deadlock, and what does the database do?",
  "Two transactions wait for each other. The database notices the circle and rolls one of them back.",
  "#machine-locks"
 ],
 [
  "Name the isolation levels.",
  "READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ and SERIALIZABLE. Each one forbids more: dirty read, non-repeatable read, phantom.",
  "#learn-transactions"
 ],
 [
  "3NF or BCNF, in one sentence?",
  "In BCNF every rule starts from a key. 3NF allows an exception if the right side is part of a key.",
  "#ladder"
 ],
 [
  "What are 4NF, 5NF and 6NF?",
  "4NF separates lists that have nothing to do with each other. 5NF splits what fits together only in three or more parts. 6NF leaves one fact in each table.",
  "#ladder"
 ],
 [
  "Why would you denormalize?",
  "To save joins in reports that are read often. The price is that the copies must be kept equal.",
  "#learn-decomposition"
 ],
 [
  "View or materialized view?",
  "A view stores the query. A materialized view stores the result too, which gets old until it is refreshed.",
  "#run-matview"
 ],
 [
  "Procedure or function?",
  "A function returns a value and can stand in a SELECT. A procedure is called as a statement.",
  "#learn-procedures"
 ],
 [
  "What is SQL injection, and how do you stop it?",
  "Input is glued into the text of a query and changes its meaning. Use bind variables.",
  "#learn-oracle-security"
 ],
 [
  "SQL or NoSQL?",
  "It depends on the data. Fixed structure, joins and transactions speak for SQL. Documents of many shapes, spread over many machines, speak for NoSQL.",
  "#learn-json-arrays"
 ],
 [
  "A query has become slow. What do you do?",
  "Look at the plan first. Is a large table read completely? Are the estimates far off? Then think about an index, the statistics or another way to write it.",
  "#learn-query-processing"
 ],
 [
  "CHAR or VARCHAR?",
  "CHAR(n) always has the same length and is filled up with blanks. VARCHAR(n) stores only what is there.",
  "#learn-changing-data"
 ]
];
