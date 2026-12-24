// Made by build.mjs from content/tasks.mjs. Edit that file, then run: node build.mjs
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
 }
];
