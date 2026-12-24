// Made by build.mjs from content/dbs.mjs
export const DBS = [
 {
  "id": "college",
  "name": "College",
  "note": "Students, departments, courses and marks. Some students have no department yet, and some marks are missing.",
  "sql": "CREATE TABLE department (\n  dept_id INTEGER PRIMARY KEY,\n  name    VARCHAR(30) NOT NULL UNIQUE,\n  block   CHAR(1),\n  budget  INTEGER\n);\nCREATE TABLE teacher (\n  teacher_id INTEGER PRIMARY KEY,\n  name       VARCHAR(30) NOT NULL,\n  dept_id    INTEGER REFERENCES department(dept_id),\n  salary     INTEGER CHECK (salary > 0),\n  joined     DATE\n);\nCREATE TABLE student (\n  roll    INTEGER PRIMARY KEY,\n  name    VARCHAR(30) NOT NULL,\n  dept_id INTEGER REFERENCES department(dept_id),\n  city    VARCHAR(20),\n  born    DATE\n);\nCREATE TABLE course (\n  code       CHAR(5) PRIMARY KEY,\n  title      VARCHAR(40) NOT NULL,\n  dept_id    INTEGER REFERENCES department(dept_id),\n  teacher_id INTEGER REFERENCES teacher(teacher_id),\n  credits    INTEGER\n);\nCREATE TABLE enrol (\n  roll  INTEGER REFERENCES student(roll),\n  code  CHAR(5) REFERENCES course(code),\n  marks INTEGER CHECK (marks BETWEEN 0 AND 100),\n  PRIMARY KEY (roll, code)\n);\nINSERT INTO department VALUES (1,'Computer Science','A',900000),(2,'Electronics','B',600000),(3,'Mechanical','C',750000),(4,'Civil','C',400000),(5,'Data Science',NULL,500000);\nINSERT INTO teacher VALUES (101,'Dr. Meera Iyer',1,92000,'2012-07-02'),(102,'Prof. Arjun Rao',1,78000,'2016-01-11'),(103,'Dr. Farah Khan',2,85000,'2014-08-18'),(104,'Prof. Vikram Das',3,78000,'2018-03-05'),(105,'Dr. Neha Joshi',5,88000,'2021-06-21'),(106,'Prof. Sunil Patel',2,64000,'2022-09-01'),(107,'Dr. Kavya Nair',NULL,70000,'2024-11-15');\nINSERT INTO student VALUES (1,'Asha Verma',1,'Jabalpur','2005-03-14'),(2,'Ravi Kumar',1,'Bhopal','2004-11-02'),(3,'Meena Shah',2,'Indore','2005-07-21'),(4,'Imran Ali',1,'Jabalpur','2005-01-09'),(5,'Kiran Bose',3,'Kolkata','2004-08-30'),(6,'Pooja Singh',NULL,'Bhopal','2006-02-17'),(7,'Rahul Jain',2,'Jabalpur','2005-05-05'),(8,'Sana Mirza',1,'Lucknow','2005-09-12'),(9,'Dev Patel',5,'Surat','2006-04-01'),(10,'Nisha Rao',5,'Pune','2005-12-25'),(11,'Arun Das',3,NULL,'2004-06-18'),(12,'Tara Menon',5,'Kochi','2005-10-08'),(13,'Yash Gupta',1,'Indore','2005-03-14'),(14,'Zoya Khan',NULL,'Jabalpur','2006-01-30');\nINSERT INTO course VALUES ('CS101','Programming in C',1,102,4),('CS201','Data Structures',1,102,4),('CS301','Database Systems',1,101,4),('EC101','Digital Electronics',2,103,3),('EC201','Signals and Systems',2,103,4),('ME101','Engineering Drawing',3,104,2),('DS201','Statistics',5,105,3),('DS301','Machine Learning',5,105,4),('CE101','Surveying',4,NULL,3);\nINSERT INTO enrol VALUES (1,'CS101',82),(1,'CS201',91),(1,'CS301',88),(2,'CS101',45),(2,'CS201',39),(2,'CS301',NULL),(3,'EC101',74),(3,'EC201',66),(3,'CS101',71),(4,'CS101',58),(4,'CS301',72),(5,'ME101',63),(5,'CS101',35),(7,'EC101',74),(7,'EC201',NULL),(8,'CS101',91),(8,'CS201',85),(8,'CS301',91),(8,'DS201',77),(9,'DS201',52),(9,'DS301',48),(9,'CS101',66),(10,'DS201',94),(10,'DS301',89),(10,'CS301',79),(11,'ME101',28),(12,'DS201',68),(12,'DS301',73),(13,'CS101',40),(13,'CS201',52),(13,'CS301',61);"
 },
 {
  "id": "company",
  "name": "Company",
  "note": "Employees with their managers and departments. Good for self joins, salaries and the usual interview questions.",
  "sql": "CREATE TABLE dept (\n  deptno INTEGER PRIMARY KEY,\n  dname  VARCHAR(20) NOT NULL,\n  loc    VARCHAR(20)\n);\nCREATE TABLE emp (\n  empno    INTEGER PRIMARY KEY,\n  ename    VARCHAR(20) NOT NULL,\n  job      VARCHAR(15),\n  mgr      INTEGER REFERENCES emp(empno),\n  hiredate DATE,\n  sal      INTEGER,\n  comm     INTEGER,\n  deptno   INTEGER REFERENCES dept(deptno)\n);\nINSERT INTO dept VALUES (10,'Accounts','Mumbai'),(20,'Research','Pune'),(30,'Sales','Delhi'),(40,'Support','Jaipur');\nINSERT INTO emp VALUES (1001,'Lata','Director',NULL,'2010-04-12',95000,NULL,10),(1002,'Joseph','Manager',1001,'2012-02-06',62000,NULL,20),(1003,'Kabir','Manager',1001,'2013-05-19',58000,NULL,30),(1004,'Meenal','Manager',1001,'2014-09-01',55000,NULL,10),(1005,'Anil','Analyst',1002,'2015-12-03',48000,NULL,20),(1006,'Lalit','Analyst',1002,'2016-12-09',48000,NULL,20),(1007,'Jaya','Clerk',1005,'2019-01-23',22000,NULL,20),(1008,'Suresh','Clerk',1006,'2018-06-08',21000,NULL,20),(1009,'Kamal','Salesman',1003,'2012-11-20',30000,5000,30),(1010,'Mohini','Salesman',1003,'2015-02-22',27000,8000,30),(1011,'Bina','Salesman',1003,'2017-09-28',27000,0,30),(1012,'Gopal','Salesman',1003,'2020-10-17',24000,NULL,30),(1013,'Rekha','Clerk',1004,'2021-01-05',23000,NULL,10),(1014,'Omkar','Trainee',NULL,'2024-07-15',15000,NULL,NULL);"
 },
 {
  "id": "library",
  "name": "Library",
  "note": "Books, members and what they borrowed. A book that is not back yet has no return date.",
  "sql": "CREATE TABLE book (\n  book_id  INTEGER PRIMARY KEY,\n  title    VARCHAR(60) NOT NULL,\n  author   VARCHAR(40),\n  subject  VARCHAR(20),\n  copies   INTEGER DEFAULT 1,\n  price    INTEGER\n);\nCREATE TABLE member (\n  member_id INTEGER PRIMARY KEY,\n  name      VARCHAR(30) NOT NULL,\n  kind      VARCHAR(10) CHECK (kind IN ('student','teacher')),\n  joined    DATE\n);\nCREATE TABLE issue (\n  issue_id  INTEGER PRIMARY KEY,\n  book_id   INTEGER NOT NULL REFERENCES book(book_id),\n  member_id INTEGER NOT NULL REFERENCES member(member_id),\n  issued    DATE NOT NULL,\n  due       DATE NOT NULL,\n  returned  DATE,\n  fine      INTEGER DEFAULT 0\n);\nINSERT INTO book VALUES (1,'Tables and Keys','R. Mathur','Databases',3,450),(2,'The Patient Query','S. Kulkarni','Databases',2,520),(3,'C for the First Year','R. Mathur','Programming',6,300),(4,'Circuits Without Fear','P. Lobo','Electronics',4,410),(5,'Data in Plain Words','A. Sen','Statistics',2,380),(6,'Old Maps of India','T. Rahman','History',1,900),(7,'Thinking in Graphs','S. Kulkarni','Algorithms',2,520),(8,'Networks at Home',NULL,'Networks',1,350);\nINSERT INTO member VALUES (1,'Asha','student','2023-07-10'),(2,'Ravi','student','2023-07-12'),(3,'Dr. Iyer','teacher','2020-01-15'),(4,'Meena','student','2024-07-01'),(5,'Imran','student','2024-07-01'),(6,'Prof. Das','teacher','2021-08-20'),(7,'Pooja','student','2025-01-10');\nINSERT INTO issue VALUES (1,1,1,'2025-01-06','2025-01-20','2025-01-18',0),(2,3,2,'2025-01-07','2025-01-21','2025-01-29',16),(3,1,3,'2025-01-10','2025-02-10','2025-02-08',0),(4,2,1,'2025-01-20','2025-02-03','2025-02-10',14),(5,5,4,'2025-01-22','2025-02-05',NULL,0),(6,1,2,'2025-02-01','2025-02-15',NULL,0),(7,3,5,'2025-02-03','2025-02-17','2025-02-17',0),(8,7,3,'2025-02-04','2025-03-04',NULL,0),(9,4,1,'2025-02-10','2025-02-24','2025-02-20',0),(10,2,6,'2025-02-12','2025-03-12','2025-03-01',0),(11,3,1,'2025-02-21','2025-03-07',NULL,0),(12,1,5,'2025-02-25','2025-03-11','2025-03-09',0);"
 },
 {
  "id": "shop",
  "name": "Shop",
  "note": "Customers, orders, items and payments. One order has several items and can have several payments, so sums go wrong easily.",
  "sql": "CREATE TABLE customer (\n  cust_id INTEGER PRIMARY KEY,\n  name    VARCHAR(30) NOT NULL,\n  city    VARCHAR(20),\n  phone   VARCHAR(12)\n);\nCREATE TABLE product (\n  prod_id  INTEGER PRIMARY KEY,\n  name     VARCHAR(30) NOT NULL,\n  category VARCHAR(20),\n  price    INTEGER CHECK (price >= 0),\n  stock    INTEGER\n);\nCREATE TABLE orders (\n  order_id INTEGER PRIMARY KEY,\n  cust_id  INTEGER REFERENCES customer(cust_id),\n  ordered  DATE,\n  status   VARCHAR(12)\n);\nCREATE TABLE item (\n  order_id INTEGER REFERENCES orders(order_id),\n  prod_id  INTEGER REFERENCES product(prod_id),\n  qty      INTEGER CHECK (qty > 0),\n  price    INTEGER,\n  PRIMARY KEY (order_id, prod_id)\n);\nCREATE TABLE payment (\n  pay_id   INTEGER PRIMARY KEY,\n  order_id INTEGER REFERENCES orders(order_id),\n  amount   INTEGER,\n  paid_on  DATE\n);\nINSERT INTO customer VALUES (1,'Anita','Jabalpur','9000000001'),(2,'Bharat','Bhopal','9000000002'),(3,'Chitra','Indore',NULL),(4,'Dinesh','Jabalpur','9000000004'),(5,'Esha','Nagpur','9000000005'),(6,'Farhan','Bhopal',NULL);\nINSERT INTO product VALUES (1,'Notebook','Stationery',60,200),(2,'Gel pen','Stationery',10,900),(3,'Lab coat','Clothing',450,25),(4,'Calculator','Electronics',850,12),(5,'Desk lamp','Electronics',650,0),(6,'Water bottle','Home',220,40),(7,'Graph paper','Stationery',35,NULL);\nINSERT INTO orders VALUES (501,1,'2025-01-05','delivered'),(502,2,'2025-01-09','delivered'),(503,1,'2025-01-20','delivered'),(504,4,'2025-02-02','cancelled'),(505,5,'2025-02-11','delivered'),(506,2,'2025-02-15','shipped'),(507,1,'2025-03-01','new'),(508,3,'2025-03-03','new');\nINSERT INTO item VALUES (501,1,5,60),(501,2,10,10),(502,4,1,800),(503,3,1,450),(503,2,5,10),(504,5,1,650),(505,4,2,850),(505,6,1,220),(506,1,2,60),(506,6,2,200),(507,4,1,850),(508,2,20,9);\nINSERT INTO payment VALUES (1,501,200,'2025-01-05'),(2,501,200,'2025-01-07'),(3,502,800,'2025-01-09'),(4,503,500,'2025-01-21'),(5,505,1000,'2025-02-11'),(6,505,920,'2025-02-18'),(7,506,300,'2025-02-15');"
 },
 {
  "id": "bank",
  "name": "Bank",
  "note": "Accounts and transfers, for transactions, constraints and triggers.",
  "sql": "CREATE TABLE account (\n  acc_no  INTEGER PRIMARY KEY,\n  holder  VARCHAR(30) NOT NULL,\n  branch  VARCHAR(20),\n  kind    VARCHAR(10) DEFAULT 'savings',\n  balance INTEGER NOT NULL CHECK (balance >= 0)\n);\nCREATE TABLE entry (\n  entry_id INTEGER PRIMARY KEY,\n  acc_no   INTEGER REFERENCES account(acc_no) ON DELETE CASCADE,\n  made_on  DATE,\n  amount   INTEGER NOT NULL,\n  note     VARCHAR(40)\n);\nCREATE TABLE audit (\n  audit_id INTEGER PRIMARY KEY,\n  acc_no   INTEGER,\n  old_bal  INTEGER,\n  new_bal  INTEGER\n);\nINSERT INTO account VALUES (11,'Asha','Napier Town','savings',12000),(12,'Ravi','Napier Town','savings',800),(13,'Meena','Wright Town','current',45000),(14,'Imran','Wright Town','savings',0),(15,'Kiran','Gorakhpur','savings',7300),(16,'Asha','Gorakhpur','current',2500);\nINSERT INTO entry VALUES (1,11,'2025-01-02',12000,'opening'),(2,12,'2025-01-03',1500,'opening'),(3,12,'2025-01-15',-700,'cash'),(4,13,'2025-01-04',50000,'opening'),(5,13,'2025-02-01',-5000,'rent'),(6,15,'2025-01-20',7300,'opening'),(7,16,'2025-02-10',2500,'opening');"
 },
 {
  "id": "railway",
  "name": "Railway reservation",
  "note": "Trains, stations, stops, passengers and tickets. Some tickets are on the waiting list.",
  "sql": "CREATE TABLE station (\n  st_code CHAR(4) PRIMARY KEY,\n  name    VARCHAR(30) NOT NULL\n);\nCREATE TABLE train (\n  train_no INTEGER PRIMARY KEY,\n  name     VARCHAR(30) NOT NULL,\n  seats    INTEGER CHECK (seats > 0)\n);\nCREATE TABLE stop (\n  train_no INTEGER REFERENCES train(train_no),\n  seq      INTEGER,\n  st_code  CHAR(4) NOT NULL REFERENCES station(st_code),\n  arrives  VARCHAR(5),\n  leaves   VARCHAR(5),\n  km       INTEGER,\n  PRIMARY KEY (train_no, seq)\n);\nCREATE TABLE passenger (\n  p_id INTEGER PRIMARY KEY,\n  name VARCHAR(30) NOT NULL,\n  age  INTEGER,\n  city VARCHAR(20)\n);\nCREATE TABLE ticket (\n  pnr      INTEGER PRIMARY KEY,\n  train_no INTEGER REFERENCES train(train_no),\n  p_id     INTEGER REFERENCES passenger(p_id),\n  journey  DATE,\n  seat     INTEGER,\n  fare     INTEGER,\n  status   VARCHAR(10) CHECK (status IN ('Booked', 'Waiting', 'Cancelled')),\n  UNIQUE (train_no, journey, seat)\n);\nINSERT INTO station VALUES ('JBP','Jabalpur'), ('KTE','Katni'), ('ET','Itarsi'), ('BPL','Bhopal'), ('NGP','Nagpur'), ('REWA','Rewa');\nINSERT INTO train VALUES (101,'Narmada Mail',4), (102,'Vindhya Express',3), (103,'Night Passenger',2);\nINSERT INTO stop VALUES (101,1,'JBP',NULL,'06:10',0), (101,2,'ET','09:40','09:50',245), (101,3,'BPL','11:20',NULL,337), (102,1,'REWA',NULL,'20:00',0), (102,2,'KTE','22:55','23:00',146), (102,3,'JBP','00:35',NULL,237), (103,1,'BPL',NULL,'21:30',0), (103,2,'ET','23:10','23:20',92), (103,3,'NGP','04:15',NULL,390);\nINSERT INTO passenger VALUES (1,'Asha Verma',21,'Jabalpur'), (2,'Mohan Lal',67,'Rewa'), (3,'Sana Sheikh',34,'Bhopal'), (4,'Kiran Rao',9,'Nagpur'), (5,'Dev Mishra',45,'Jabalpur'), (6,'Tara Bai',NULL,'Itarsi');\nINSERT INTO ticket VALUES (5001,101,1,'2025-04-01',1,320,'Booked'), (5002,101,2,'2025-04-01',2,160,'Booked'), (5003,101,3,'2025-04-01',NULL,320,'Waiting'), (5004,102,5,'2025-04-01',1,210,'Booked'), (5005,102,1,'2025-04-02',1,210,'Cancelled'), (5006,103,3,'2025-04-02',1,280,'Booked'), (5007,103,4,'2025-04-02',2,140,'Booked'), (5008,103,2,'2025-04-02',NULL,140,'Waiting');"
 },
 {
  "id": "hospital",
  "name": "Hospital",
  "note": "Doctors, patients, visits, medicines and beds. Some patients are still in the ward.",
  "sql": "CREATE TABLE doctor (\n  doc_id INTEGER PRIMARY KEY,\n  name   VARCHAR(30) NOT NULL,\n  field  VARCHAR(20),\n  fee    INTEGER CHECK (fee >= 0)\n);\nCREATE TABLE patient (\n  pat_id INTEGER PRIMARY KEY,\n  name   VARCHAR(30) NOT NULL,\n  born   DATE,\n  town   VARCHAR(20)\n);\nCREATE TABLE visit (\n  visit_id INTEGER PRIMARY KEY,\n  pat_id   INTEGER NOT NULL REFERENCES patient(pat_id),\n  doc_id   INTEGER REFERENCES doctor(doc_id),\n  day      DATE,\n  finding  VARCHAR(30)\n);\nCREATE TABLE medicine (\n  med_id INTEGER PRIMARY KEY,\n  name   VARCHAR(20) UNIQUE,\n  price  INTEGER\n);\nCREATE TABLE given (\n  visit_id INTEGER REFERENCES visit(visit_id) ON DELETE CASCADE,\n  med_id   INTEGER REFERENCES medicine(med_id),\n  packs    INTEGER CHECK (packs > 0),\n  PRIMARY KEY (visit_id, med_id)\n);\nCREATE TABLE stay (\n  bed     INTEGER,\n  pat_id  INTEGER REFERENCES patient(pat_id),\n  came    DATE,\n  went    DATE,\n  PRIMARY KEY (bed, came)\n);\nINSERT INTO doctor VALUES (1,'Dr. Anita Sahu','General',300), (2,'Dr. Imran Ali','Bones',600), (3,'Dr. Renu Jain','Eyes',500), (4,'Dr. Paul Das','Children',400);\nINSERT INTO patient VALUES (1,'Ramesh','1968-03-12','Jabalpur'), (2,'Gita','1990-11-02','Katni'), (3,'Salma','2019-06-25','Jabalpur'), (4,'Peter',NULL,'Mandla'), (5,'Usha','1955-01-30','Jabalpur');\nINSERT INTO visit VALUES (1,1,1,'2025-02-03','Fever'), (2,1,2,'2025-02-10','Knee pain'), (3,2,3,'2025-02-10','Weak eyes'), (4,3,4,'2025-02-11','Cough'), (5,4,1,'2025-02-12',NULL), (6,5,2,'2025-02-12','Broken arm'), (7,1,1,'2025-03-01','Check');\nINSERT INTO medicine VALUES (1,'Tablet A',40), (2,'Syrup B',85), (3,'Drops C',120), (4,'Bandage',25);\nINSERT INTO given VALUES (1,1,2), (2,1,1), (2,4,2), (3,3,1), (4,2,1), (6,4,4), (6,1,2);\nINSERT INTO stay VALUES (11,5,'2025-02-12','2025-02-18'), (12,1,'2025-02-10','2025-02-11'), (11,4,'2025-02-20',NULL);"
 },
 {
  "id": "timetable",
  "name": "Institute timetable",
  "note": "Teachers, rooms, classes and periods. The keys make sure that nobody is in two places at the same time.",
  "sql": "CREATE TABLE room (\n  room_no VARCHAR(5) PRIMARY KEY,\n  seats   INTEGER,\n  is_lab  CHAR(1) DEFAULT 'N' CHECK (is_lab IN ('Y', 'N'))\n);\nCREATE TABLE staff (\n  staff_id INTEGER PRIMARY KEY,\n  name     VARCHAR(30) NOT NULL\n);\nCREATE TABLE class (\n  class_id VARCHAR(6) PRIMARY KEY,\n  students INTEGER\n);\nCREATE TABLE subject (\n  sub_code VARCHAR(8) PRIMARY KEY,\n  title    VARCHAR(30) NOT NULL,\n  hours    INTEGER\n);\nCREATE TABLE period (\n  day      VARCHAR(3),\n  hour     INTEGER CHECK (hour BETWEEN 1 AND 7),\n  class_id VARCHAR(6) REFERENCES class(class_id),\n  sub_code VARCHAR(8) NOT NULL REFERENCES subject(sub_code),\n  staff_id INTEGER NOT NULL REFERENCES staff(staff_id),\n  room_no  VARCHAR(5) NOT NULL REFERENCES room(room_no),\n  PRIMARY KEY (day, hour, class_id),\n  UNIQUE (day, hour, staff_id),\n  UNIQUE (day, hour, room_no)\n);\nINSERT INTO room VALUES ('A1',60,'N'), ('A2',40,'N'), ('L1',30,'Y'), ('B7',90,'N');\nINSERT INTO staff VALUES (1,'Meera Iyer'), (2,'Arjun Rao'), (3,'Farah Khan'), (4,'Sunil Patel');\nINSERT INTO class VALUES ('CS3',55), ('CS5',38), ('DS5',30);\nINSERT INTO subject VALUES ('DB','Database Systems',4), ('OS','Operating Systems',4), ('DBL','Database Lab',2), ('MA','Mathematics',3);\nINSERT INTO period VALUES ('Mon',1,'CS3','MA',4,'A1'), ('Mon',1,'CS5','DB',1,'A2'), ('Mon',2,'CS5','OS',2,'A2'), ('Mon',2,'DS5','DB',1,'A1'), ('Mon',3,'CS5','DBL',3,'L1'), ('Tue',1,'CS3','OS',2,'A2'), ('Tue',1,'DS5','DBL',3,'L1'), ('Tue',2,'CS5','DB',1,'B7'), ('Tue',3,'DS5','MA',4,'A1');"
 },
 {
  "id": "interview",
  "name": "Interview",
  "note": "Small tables for the famous interview questions: logins, purchases, bookings, games, seats.",
  "sql": "CREATE TABLE person (\n  id    INTEGER PRIMARY KEY,\n  email VARCHAR(40) NOT NULL\n);\nCREATE TABLE app_user (\n  user_id INTEGER PRIMARY KEY,\n  plan    VARCHAR(5) CHECK (plan IN ('free', 'paid', 'team')),\n  banned  CHAR(1) DEFAULT 'N' CHECK (banned IN ('Y', 'N'))\n);\nCREATE TABLE staff (\n  id     INTEGER PRIMARY KEY,\n  name   VARCHAR(12) NOT NULL,\n  salary INTEGER NOT NULL,\n  boss   INTEGER REFERENCES staff(id)\n);\nCREATE TABLE login (\n  user_id INTEGER REFERENCES app_user(user_id),\n  day     DATE,\n  PRIMARY KEY (user_id, day)\n);\nCREATE TABLE buy (\n  buy_id  INTEGER PRIMARY KEY,\n  user_id INTEGER NOT NULL REFERENCES app_user(user_id),\n  day     DATE NOT NULL,\n  amount  INTEGER NOT NULL\n);\nCREATE TABLE ride (\n  ride_id INTEGER PRIMARY KEY,\n  user_id INTEGER NOT NULL REFERENCES app_user(user_id),\n  day     DATE NOT NULL,\n  status  VARCHAR(10) NOT NULL CHECK (status IN ('done', 'cancelled'))\n);\nCREATE TABLE click (\n  user_id INTEGER NOT NULL REFERENCES app_user(user_id),\n  at      TIMESTAMP NOT NULL,\n  PRIMARY KEY (user_id, at)\n);\nCREATE TABLE follows (\n  a INTEGER,\n  b INTEGER,\n  PRIMARY KEY (a, b)\n);\nCREATE TABLE ticket_no (\n  no INTEGER PRIMARY KEY\n);\nCREATE TABLE reading (\n  id  INTEGER PRIMARY KEY,\n  num INTEGER NOT NULL\n);\nCREATE TABLE seat (\n  seat_no INTEGER PRIMARY KEY,\n  free    CHAR(1) NOT NULL CHECK (free IN ('Y', 'N'))\n);\nCREATE TABLE temp (\n  day    DATE PRIMARY KEY,\n  degree INTEGER NOT NULL\n);\nCREATE TABLE sale (\n  product VARCHAR(10),\n  quarter INTEGER CHECK (quarter BETWEEN 1 AND 4),\n  amount  INTEGER NOT NULL,\n  PRIMARY KEY (product, quarter)\n);\nCREATE TABLE game (\n  game_id INTEGER PRIMARY KEY,\n  team_a  VARCHAR(10) NOT NULL,\n  team_b  VARCHAR(10) NOT NULL,\n  goals_a INTEGER NOT NULL,\n  goals_b INTEGER NOT NULL\n);\nCREATE TABLE vote (\n  vote_id   INTEGER PRIMARY KEY,\n  candidate VARCHAR(10) NOT NULL\n);\nCREATE TABLE booking (\n  id     INTEGER PRIMARY KEY,\n  room   VARCHAR(4) NOT NULL,\n  starts VARCHAR(5) NOT NULL,\n  ends   VARCHAR(5) NOT NULL,\n  CHECK (starts < ends)\n);\nINSERT INTO person VALUES (1,'asha@mail.in'), (2,'ravi@mail.in'), (3,'Asha@mail.in'), (4,'sana@mail.in'), (5,'ravi@mail.in'), (6,'om@mail.in');\nINSERT INTO app_user VALUES (1,'free','N'), (2,'paid','N'), (3,'free','Y'), (4,'team','N'), (5,'paid','N');\nINSERT INTO staff VALUES (1,'Nila',90000,NULL), (2,'Hari',60000,1), (3,'Tanu',64000,2), (4,'Vikas',52000,2), (5,'Zoya',95000,1), (6,'Pawan',60000,2);\nINSERT INTO login VALUES (1,'2025-03-01'), (1,'2025-03-02'), (1,'2025-03-03'), (1,'2025-03-06'), (1,'2025-03-07'), (2,'2025-03-01'), (2,'2025-03-04'), (2,'2025-03-05'), (4,'2025-03-02'), (5,'2025-03-03'), (5,'2025-03-04');\nINSERT INTO buy VALUES (1,1,'2025-01-04',300), (2,1,'2025-02-10',150), (3,1,'2025-02-14',450), (4,2,'2025-01-20',500), (5,2,'2025-03-05',250), (6,4,'2025-02-02',700), (7,4,'2025-03-09',100), (8,4,'2025-03-09',900), (9,5,'2025-03-20',400);\nINSERT INTO ride VALUES (1,1,'2025-03-01','done'), (2,2,'2025-03-01','cancelled'), (3,3,'2025-03-01','cancelled'), (4,4,'2025-03-01','done'), (5,1,'2025-03-02','cancelled'), (6,5,'2025-03-02','cancelled'), (7,2,'2025-03-02','done'), (8,3,'2025-03-03','cancelled'), (9,4,'2025-03-03','done');\nINSERT INTO click VALUES (1,'2025-03-01 09:00:00'), (1,'2025-03-01 09:12:00'), (1,'2025-03-01 09:42:00'), (1,'2025-03-01 11:00:00'), (2,'2025-03-01 10:00:00'), (2,'2025-03-01 10:31:00'), (4,'2025-03-01 18:20:00'), (4,'2025-03-01 18:25:00');\nINSERT INTO follows VALUES (1,2), (2,1), (1,3), (3,4), (4,3), (5,1), (2,5);\nINSERT INTO ticket_no VALUES (3), (4), (5), (7), (10), (11);\nINSERT INTO reading VALUES (1,8), (2,8), (3,8), (4,5), (5,6), (6,5), (7,5), (8,6), (9,6);\nINSERT INTO seat VALUES (1,'Y'), (2,'N'), (3,'Y'), (4,'Y'), (5,'Y'), (6,'N'), (7,'Y'), (8,'N'), (9,'Y'), (10,'Y');\nINSERT INTO temp VALUES ('2025-05-01',36), ('2025-05-02',38), ('2025-05-03',37), ('2025-05-05',40), ('2025-05-06',41), ('2025-05-07',39);\nINSERT INTO sale VALUES ('Pen',1,40), ('Pen',2,55), ('Pen',4,60), ('Bag',1,20), ('Bag',3,35), ('Lamp',2,15);\nINSERT INTO game VALUES (1,'Reds','Blues',2,1), (2,'Reds','Greens',3,0), (3,'Blues','Greens',1,1), (4,'Greens','Reds',2,2), (5,'Golds','Blues',0,1);\nINSERT INTO vote VALUES (1,'Mira'), (2,'Tarun'), (3,'Mira'), (4,'Tarun'), (5,'Leela'), (6,'Mira');\nINSERT INTO booking VALUES (1,'A1','09:00','10:30'), (2,'A1','10:30','12:00'), (3,'A1','11:00','11:30'), (4,'B2','09:30','10:00'), (5,'B2','10:00','11:15'), (6,'B2','09:00','09:45');"
 },
 {
  "id": "ml",
  "pg": true,
  "name": "Machine learning",
  "note": "Articles with embeddings, customers who stay or leave, predictions of a model, events as JSON and daily sales. Needs PostgreSQL.",
  "sql": "CREATE EXTENSION IF NOT EXISTS vector;\nCREATE TABLE article (\n  id    integer PRIMARY KEY,\n  title text NOT NULL,\n  topic text NOT NULL,\n  words integer CHECK (words > 0),\n  emb   vector(4)\n);\nCREATE TABLE customer (\n  cust_id integer PRIMARY KEY,\n  name    text NOT NULL,\n  city    text,\n  age     integer,\n  months  integer,\n  calls   integer,\n  bill    numeric(8,2),\n  plan    text CHECK (plan IN ('basic', 'plus', 'max')),\n  has_left boolean NOT NULL\n);\nCREATE TABLE prediction (\n  cust_id integer PRIMARY KEY REFERENCES customer(cust_id),\n  actual  boolean NOT NULL,\n  score   numeric(3,2) CHECK (score BETWEEN 0 AND 1)\n);\nCREATE TABLE event (\n  id      integer PRIMARY KEY,\n  cust_id integer REFERENCES customer(cust_id),\n  at      timestamptz NOT NULL,\n  data    jsonb NOT NULL\n);\nCREATE TABLE daily (\n  day  date PRIMARY KEY,\n  sold integer\n);\nINSERT INTO article VALUES\n  (1, 'Training for your first 10 km run', 'sport', 620, '[0.92,0.18,0.05,0.12]'),\n  (2, 'How a leg spinner grips the ball', 'sport', 540, '[0.97,0.02,0.08,0.05]'),\n  (3, 'What runners eat before a race', 'sport', 480, '[0.71,0.66,0.03,0.08]'),\n  (4, 'A quick poha for busy mornings', 'food', 300, '[0.05,0.96,0.02,0.06]'),\n  (5, 'Regional sweets of Madhya Pradesh', 'food', 710, '[0.02,0.88,0.03,0.42]'),\n  (6, 'Why bread dough needs time', 'food', 650, '[0.03,0.94,0.14,0.02]'),\n  (7, 'Choosing a first laptop for coding', 'computers', 830, '[0.04,0.03,0.95,0.1]'),\n  (8, 'Indexes: why your query is slow', 'computers', 900, '[0.02,0.02,0.98,0.03]'),\n  (9, 'Timing a sprint with a small computer', 'computers', 560, '[0.55,0.02,0.8,0.04]'),\n  (10, 'Two days at the marble rocks', 'travel', 770, '[0.12,0.21,0.04,0.93]'),\n  (11, 'Night trains and how to sleep in them', 'travel', 450, '[0.04,0.1,0.09,0.96]'),\n  (12, 'Street food walks in Indore', 'travel', 520, '[0.1,0.7,0.02,0.68]');\nINSERT INTO customer VALUES\n  (1,'Asha','Jabalpur',28,7,8,199,'basic',true),\n  (2,'Ravi','Rewa',42,45,0,479,'plus',false),\n  (3,'Sana','Indore',45,2,4,NULL,'max',true),\n  (4,'Imran','Bhopal',55,15,1,299,'basic',false),\n  (5,'Pooja','Bhopal',NULL,44,4,459,'plus',false),\n  (6,'Kiran','Jabalpur',54,3,5,859,'max',true),\n  (7,'Dev','Rewa',38,9,9,299,'basic',true),\n  (8,'Meena','Indore',59,20,2,409,'plus',false),\n  (9,'Yash','Indore',22,4,6,899,'max',true),\n  (10,'Tara','Bhopal',48,45,3,249,'basic',false),\n  (11,'Rohan','Jabalpur',63,23,0,NULL,'plus',false),\n  (12,'Lata','Rewa',40,36,2,889,'max',false),\n  (13,'Farid','Rewa',45,3,9,249,'basic',true),\n  (14,'Nisha','Indore',NULL,10,0,519,'plus',false),\n  (15,'Om','Bhopal',39,29,2,889,'max',false),\n  (16,'Gita','Jabalpur',23,13,2,269,'basic',false),\n  (17,'Paul','Jabalpur',63,5,8,NULL,'plus',true),\n  (18,'Usha','Rewa',47,26,3,899,'max',false),\n  (19,'Arun','Indore',41,18,4,209,'basic',false),\n  (20,'Zoya','Bhopal',37,3,8,429,'plus',true);\nINSERT INTO prediction VALUES (1,true,0.44), (2,false,0.14), (3,true,0.45), (4,false,0.37), (5,false,0.05), (6,true,0.48), (7,true,0.50), (8,false,0.33), (9,true,0.70), (10,false,0.19), (11,false,0.34), (12,false,0.57), (13,true,0.49), (14,false,0.33), (15,false,0.30), (16,false,0.41), (17,true,0.72), (18,false,0.21), (19,false,0.30), (20,true,0.62);\nINSERT INTO event VALUES\n  (1, 3, '2025-03-01 09:12+05:30', '{\"type\": \"login\", \"device\": \"phone\"}'),\n  (2, 3, '2025-03-01 09:15+05:30', '{\"type\": \"buy\", \"device\": \"phone\", \"amount\": 450, \"items\": [\"pen\", \"ink\"]}'),\n  (3, 7, '2025-03-01 11:40+05:30', '{\"type\": \"login\", \"device\": \"laptop\"}'),\n  (4, 7, '2025-03-02 18:05+05:30', '{\"type\": \"buy\", \"device\": \"laptop\", \"amount\": 1200, \"items\": [\"bag\"]}'),\n  (5, 1, '2025-03-02 20:30+05:30', '{\"type\": \"login\", \"device\": \"phone\"}'),\n  (6, 1, '2025-03-03 08:01+05:30', '{\"type\": \"support\", \"device\": \"phone\", \"text\": \"bill too high\"}'),\n  (7, 12, '2025-03-03 10:22+05:30', '{\"type\": \"buy\", \"device\": \"phone\", \"amount\": 80, \"items\": [\"pen\"]}'),\n  (8, 3, '2025-03-04 21:47+05:30', '{\"type\": \"buy\", \"device\": \"laptop\", \"amount\": 300, \"items\": [\"ink\", \"paper\"]}'),\n  (9, 15, '2025-03-05 07:30+05:30', '{\"type\": \"login\", \"device\": \"tablet\"}'),\n  (10, 12, '2025-03-05 19:55+05:30', '{\"type\": \"support\", \"device\": \"phone\", \"text\": \"slow network\"}');\nINSERT INTO daily VALUES ('2025-03-01', 12), ('2025-03-02', 15), ('2025-03-03', 11), ('2025-03-04', 18), ('2025-03-05', 22), ('2025-03-06', 30), ('2025-03-07', 28), ('2025-03-08', 14), ('2025-03-09', 16), ('2025-03-10', 13), ('2025-03-11', 19), ('2025-03-12', 25), ('2025-03-13', 33), ('2025-03-14', 31);"
 }
];
export const SHEETS = [
 {
  "id": "marks",
  "name": "Marks register",
  "note": "Everything about marks in one table. The usual exam question.",
  "text": "roll,student,course,title,teacher,room,marks\n1,Asha,CS301,Database Systems,Dr. Iyer,A12,88\n1,Asha,CS201,Data Structures,Prof. Rao,A14,91\n2,Ravi,CS301,Database Systems,Dr. Iyer,A12,64\n2,Ravi,CS201,Data Structures,Prof. Rao,A14,39\n3,Meena,EC101,Digital Electronics,Dr. Khan,B02,74\n3,Meena,CS301,Database Systems,Dr. Iyer,A12,64\n4,Imran,CS301,Database Systems,Dr. Iyer,A12,72\n4,Imran,CS101,Programming in C,Prof. Rao,A14,58\n5,Kiran,CS101,Programming in C,Prof. Rao,A14,35\n6,Asha,DS201,Statistics,Dr. Joshi,C07,81"
 },
 {
  "id": "orders",
  "name": "Shop bills",
  "note": "Bills with customer and product details copied into every line.",
  "text": "bill,date,customer,city,pin,product,rate,qty\nB1,2025-01-05,Anita,Jabalpur,482001,Notebook,60,5\nB1,2025-01-05,Anita,Jabalpur,482001,Gel pen,10,10\nB2,2025-01-09,Bharat,Bhopal,462001,Calculator,850,1\nB3,2025-01-20,Anita,Jabalpur,482001,Lab coat,450,1\nB3,2025-01-20,Anita,Jabalpur,482001,Gel pen,10,5\nB4,2025-02-02,Dinesh,Jabalpur,482001,Desk lamp,650,1\nB5,2025-02-11,Esha,Nagpur,440001,Calculator,850,2\nB5,2025-02-11,Esha,Nagpur,440001,Notebook,60,3\nB6,2025-02-15,Bharat,Bhopal,462001,Notebook,60,2"
 },
 {
  "id": "phones",
  "name": "Lists in a cell",
  "note": "Not even in first normal form: several phone numbers and hobbies in one cell.",
  "text": "roll,name,phones,dept,hod\n1,Asha,\"98270, 98271\",CSE,Dr. Iyer\n2,Ravi,91110,CSE,Dr. Iyer\n3,Meena,\"70001, 70002, 70003\",ECE,Dr. Khan\n4,Imran,98270,CSE,Dr. Iyer\n5,Kiran,\"91110, 91112\",ECE,Dr. Khan"
 },
 {
  "id": "bcnf",
  "name": "Tutor problem (BCNF)",
  "note": "Each tutor teaches one subject, and a student has one tutor for each subject. In 3NF, but not in BCNF.",
  "text": "student,subject,tutor\nAsha,Maths,Rao\nAsha,Physics,Khan\nRavi,Maths,Rao\nRavi,Physics,Sen\nMeena,Maths,Das\nMeena,Physics,Khan\nImran,Maths,Das\nImran,Physics,Sen"
 }
];
export const LADDERS = [
 {
  "id": "register",
  "name": "College register",
  "note": "One table that really needs nearly every rung.",
  "fds": "roll -> name, dept; dept -> hod; roll, course -> tutor; tutor -> course",
  "M": [
   {
    "x": [
     "roll"
    ],
    "y": [
     "hobby"
    ],
    "say": "The hobbies of a student have nothing to do with the tutors."
   }
  ],
  "rules": [
   "A roll number has one name and one department.",
   "A department has one head (hod).",
   "A student has one tutor for each course, and a tutor teaches one course.",
   "Hobbies have nothing to do with tutors."
  ],
  "text": "roll,name,dept,hod,course,tutor,hobby\n1,Asha,CSE,Dr. Iyer,Maths,Rao,\"chess, music\"\n1,Asha,CSE,Dr. Iyer,Physics,Khan,\"chess, music\"\n2,Ravi,CSE,Dr. Iyer,Maths,Rao,cricket\n2,Ravi,CSE,Dr. Iyer,Physics,Sen,cricket\n3,Meena,ECE,Dr. Bose,Maths,Das,\"music, painting\"\n3,Meena,ECE,Dr. Bose,Physics,Khan,\"music, painting\"\n4,Imran,ECE,Dr. Bose,Maths,Das,chess"
 },
 {
  "id": "books",
  "name": "Teachers and books (4NF)",
  "note": "The classic question for 4NF: every teacher of a course uses all its books.",
  "fds": "",
  "M": [
   {
    "x": [
     "course"
    ],
    "y": [
     "teacher"
    ],
    "say": "The books of a course are fixed, whoever teaches it."
   }
  ],
  "rules": [
   "A course has several teachers.",
   "A course has several books, the same for every teacher."
  ],
  "text": "course,teacher,book\nDBMS,Iyer,Tables and Keys\nDBMS,Iyer,The Patient Query\nDBMS,Rao,Tables and Keys\nDBMS,Rao,The Patient Query\nC,Rao,C for the First Year\nC,Das,C for the First Year\nNetworks,Khan,Wires and Waves\nNetworks,Khan,Packets at Work"
 },
 {
  "id": "dealers",
  "name": "Shops, brands, items (5NF)",
  "note": "The classic question for 5NF: it can be split only into three tables, never into two.",
  "fds": "",
  "J": [
   [
    [
     "shop",
     "brand"
    ],
    [
     "brand",
     "item"
    ],
    [
     "shop",
     "item"
    ]
   ]
  ],
  "rules": [
   "If a shop sells a brand, and the brand makes an item, and the shop sells this kind of item, then the shop sells this item of this brand."
  ],
  "text": "shop,brand,item\nAnand,Nova,phone\nAnand,Nova,laptop\nAnand,Kite,phone\nBharti,Nova,phone\nCity,Kite,phone\nCity,Kite,printer"
 },
 {
  "id": "history",
  "name": "Salary history (6NF)",
  "note": "Facts that change at different times. This is what 6NF was made for.",
  "fds": "emp, from -> to, salary, city, dept",
  "period": [
   "from",
   "to"
  ],
  "rules": [
   "Each row is true from one day until another. An empty end means: until now.",
   "Salary, city and department change on different days."
  ],
  "text": "emp,from,to,salary,city,dept\nLata,2022-01-01,2023-04-01,30000,Jabalpur,Sales\nLata,2023-04-01,2023-09-01,34000,Jabalpur,Sales\nLata,2023-09-01,2024-04-01,34000,Bhopal,Sales\nLata,2024-04-01,,38000,Bhopal,Sales\nOmkar,2022-06-01,2023-06-01,28000,Indore,Accounts\nOmkar,2023-06-01,2024-01-01,28000,Indore,Research\nOmkar,2024-01-01,,33000,Indore,Research"
 },
 {
  "id": "marks",
  "name": "Marks register (3NF)",
  "note": "The usual exam question. It is finished early.",
  "fds": "roll -> student; course -> title, teacher; teacher -> room; roll, course -> marks",
  "rules": [
   "A course has one title and one teacher.",
   "A teacher has one room.",
   "A student has one mark in each course."
  ],
  "text": "roll,student,course,title,teacher,room,marks\n1,Asha,CS301,Database Systems,Dr. Iyer,A12,88\n1,Asha,CS201,Data Structures,Prof. Rao,A14,91\n2,Ravi,CS301,Database Systems,Dr. Iyer,A12,64\n2,Ravi,CS201,Data Structures,Prof. Rao,A14,39\n3,Meena,EC101,Digital Electronics,Dr. Khan,B02,74\n3,Meena,CS301,Database Systems,Dr. Iyer,A12,64\n4,Imran,CS301,Database Systems,Dr. Iyer,A12,72\n4,Imran,CS101,Programming in C,Prof. Rao,A14,58\n5,Kiran,CS101,Programming in C,Prof. Rao,A14,35\n6,Asha,DS201,Statistics,Dr. Joshi,C07,81"
 }
];
