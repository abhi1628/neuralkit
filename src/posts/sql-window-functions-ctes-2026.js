const post = {
  slug: "sql-window-functions-ctes-2026",
  title: "SQL in 2026: Window Functions, CTEs, and the Queries Interviewers Actually Ask",
  date: "May 21, 2026",
  readTime: "13 min read",
  category: "Database",
  categoryColor: "#f59e0b",
  excerpt: "Stop writing SELECT * and hoping for the best. Window functions, CTEs and execution plans are what separate 'I know SQL' from 'I can think in SQL'. Every query in this guide was run on PostgreSQL 16, with real output and real timings.",
  coverEmoji: "🐘",
  tags: ["SQL", "PostgreSQL", "Database", "Interview", "Backend"],
  content: [
    {
      type: "intro",
      text: "Knowing JOINs and GROUP BY gets you through the first SQL question. The questions after that are where candidates get separated: a window function problem, a CTE-heavy scenario, or a slow query to fix. The gap between 'I know SQL' and 'I can think in SQL' shows up fast in those rounds. This guide covers the patterns that actually matter, not academic trivia. Every query below was run on PostgreSQL 16, and the outputs and timings shown are real."
    },
    {
      type: "h2",
      text: "What SQL Rounds Test, Level by Level"
    },
    {
      type: "p",
      text: "Before we dive into queries, understand the ladder. Each level builds on the one before, and the higher levels are where experienced engineers are filtered from beginners."
    },
    {
      type: "versions-table",
      rows: [
        { version: "Basic SQL", released: "Every round", status: "Expected", highlight: "JOINs, GROUP BY, subqueries: table stakes for any role" },
        { version: "Window Functions", released: "Most backend and data rounds", status: "Standard", highlight: "ROW_NUMBER(), RANK(), LAG()/LEAD(), running totals" },
        { version: "CTEs & Recursive CTEs", released: "Mid-level rounds", status: "Common", highlight: "WITH clauses, hierarchical data, graph-like queries in SQL" },
        { version: "Query Optimization", released: "Senior rounds", status: "Filter", highlight: "EXPLAIN ANALYZE, index design, reading execution plans" },
        { version: "Modern SQL features", released: "Bonus points", status: "Differentiator", highlight: "FILTER clauses, LATERAL joins, JSONB, MERGE and upserts" }
      ]
    },
    {
      type: "h2",
      text: "Window Functions: The Pattern That Separates Juniors From Seniors"
    },
    {
      type: "p",
      text: "Window functions solve problems that GROUP BY cannot (ranking, running totals, period-over-period comparisons) without collapsing rows. GROUP BY turns many rows into one; a window function keeps every row and adds a calculated column beside it. Once that clicks, a whole class of interview problems becomes easy."
    },
    {
      type: "do-dont",
      items: [
        { do: "Use ROW_NUMBER() when you need exactly N rows, and add a tie-breaker column to ORDER BY", dont: "Assume ROW_NUMBER() handles ties fairly. Tied rows get an arbitrary order" },
        { do: "Use DENSE_RANK() when ties should share a rank with no gaps (e.g. 'second-highest salary')", dont: "Use RANK() for 'Nth highest': it skips numbers after ties, so rank 2 may not exist" },
        { do: "Use LAG()/LEAD() for period-over-period comparisons (today's revenue vs yesterday)", dont: "Self-JOIN the same table to compare neighbouring rows: slower and harder to read" },
        { do: "Use PARTITION BY to reset calculations per group (e.g. rank per department)", dont: "Forget PARTITION BY and accidentally rank across the entire table" },
        { do: "Use window frames (ROWS BETWEEN ...) for running totals and moving averages", dont: "Calculate running totals in application code. Let the database do it" }
      ]
    },
    {
      type: "h2",
      text: "ROW_NUMBER vs RANK vs DENSE_RANK: See the Difference"
    },
    {
      type: "p",
      text: "This is asked constantly, and most people explain it vaguely. Show the output instead. In this sample data, Carol and Dave both earn 150."
    },
    {
      type: "code-block",
      label: "Three ranking functions on the same rows (real PostgreSQL 16 output)",
      code: `SELECT name, salary,
       ROW_NUMBER() OVER w AS row_number,
       RANK()       OVER w AS rank,
       DENSE_RANK() OVER w AS dense_rank
FROM employees
WHERE department = 'Eng'
WINDOW w AS (ORDER BY salary DESC);

--  name  | salary | row_number | rank | dense_rank
-- -------+--------+------------+------+------------
--  Alice |    300 |          1 |    1 |          1
--  Bob   |    200 |          2 |    2 |          2
--  Carol |    150 |          3 |    3 |          3
--  Dave  |    150 |          4 |    3 |          3   <- tie
--  Eve   |    120 |          5 |    5 |          4   <- RANK skips 4

-- ROW_NUMBER: always unique (Carol vs Dave order is arbitrary)
-- RANK:       ties share a rank, then a gap
-- DENSE_RANK: ties share a rank, no gap`
    },
    {
      type: "h2",
      text: "Real Interview Question: Top N Per Group"
    },
    {
      type: "p",
      text: "This is one of the most common window function questions: return the top 3 earners in every department. The trap is that a window function cannot be used in WHERE, because WHERE runs before window functions are calculated. You rank in a CTE, then filter outside it."
    },
    {
      type: "code-compare",
      label: "Interview question: Top 3 salaries per department",
      before: {
        version: "Junior approach (WRONG)",
        code: `-- GROUP BY collapses rows: you lose the actual employees
SELECT department, MAX(salary) AS top_salary
FROM employees
GROUP BY department;

-- This gives ONE top salary per department.
-- Top 3? Not possible with GROUP BY alone.

-- Also wrong: filtering the window function directly
-- WHERE ROW_NUMBER() OVER (...) <= 3
-- ERROR: window functions are not allowed in WHERE`
      },
      after: {
        version: "Senior approach (CORRECT)",
        code: `-- Rank inside a CTE, filter outside it
WITH ranked AS (
  SELECT employee_id, name, department, salary,
         ROW_NUMBER() OVER (
           PARTITION BY department
           ORDER BY salary DESC, employee_id  -- tie-breaker
         ) AS dept_rank
  FROM employees
)
SELECT employee_id, name, department, salary, dept_rank
FROM ranked
WHERE dept_rank <= 3
ORDER BY department, dept_rank;

-- PARTITION BY restarts the numbering per department
-- employee_id makes the result repeatable when salaries tie`
      }
    },
    {
      type: "p",
      text: "You may see `QUALIFY dept_rank <= 3` in tutorials. QUALIFY filters on window results directly, but it only exists in some engines (Snowflake, BigQuery, DuckDB, Databricks). PostgreSQL, MySQL and SQL Server reject it. In an interview, write the CTE version unless you know the database, and mention QUALIFY as a bonus."
    },
    {
      type: "p",
      text: "Follow-up interviewers love: 'What if two people tie for third place?' ROW_NUMBER() returns exactly 3 rows and silently drops one of them. If ties should all be included, use DENSE_RANK() <= 3 instead and say so out loud."
    },
    {
      type: "h2",
      text: "CTEs: Write Queries That Don't Make You Cry"
    },
    {
      type: "p",
      text: "Common Table Expressions (the WITH clause) are not just syntax sugar. They make complex queries readable, debuggable, and (with RECURSIVE) able to walk trees. Deeply nested subqueries are a readability red flag in any code review, and interviewers notice."
    },
    {
      type: "code-compare",
      label: "CTE vs nested subqueries",
      before: {
        version: "Nested subquery mess (UNREADABLE)",
        code: `-- Three levels of nesting: good luck debugging this
SELECT customer_id, total_spent
FROM (
  SELECT customer_id, SUM(amount) AS total_spent
  FROM (
    SELECT *
    FROM orders
    WHERE status = 'completed'
  ) filtered_orders
  GROUP BY customer_id
) customer_totals
WHERE total_spent > 1000;`
      },
      after: {
        version: "CTE approach (READABLE)",
        code: `-- Named steps you can read top to bottom
WITH completed_orders AS (
  SELECT customer_id, amount      -- only the columns you need
  FROM orders
  WHERE status = 'completed'
),
customer_totals AS (
  SELECT customer_id, SUM(amount) AS total_spent
  FROM completed_orders
  GROUP BY customer_id
)
SELECT customer_id, total_spent
FROM customer_totals
WHERE total_spent > 1000;

-- Debugging tip: replace the final SELECT with
-- SELECT * FROM completed_orders; to inspect any step`
      }
    },
    {
      type: "h2",
      text: "Recursive CTEs: The Power Move"
    },
    {
      type: "p",
      text: "Recursive CTEs solve hierarchical problems (org charts, folder trees, category menus, prerequisite chains) that would otherwise need application code. A recursive CTE has two parts joined by UNION ALL: an anchor query that picks the starting row, and a recursive query that finds the next level from the previous one. It stops when a level returns no rows."
    },
    {
      type: "code-block",
      label: "Recursive CTE: everyone under a manager, with cycle protection (PostgreSQL 14+)",
      code: `WITH RECURSIVE org_tree AS (
  -- Anchor: start with the target manager
  SELECT employee_id, name, manager_id, 0 AS level
  FROM employees
  WHERE employee_id = 42

  UNION ALL

  -- Recursive step: direct reports of the previous level
  SELECT e.employee_id, e.name, e.manager_id, ot.level + 1
  FROM employees e
  JOIN org_tree ot ON e.manager_id = ot.employee_id
)
CYCLE employee_id SET is_cycle USING path   -- stops infinite loops
SELECT repeat('  ', level) || name AS org_chart, level, employee_id
FROM org_tree
WHERE NOT is_cycle
ORDER BY path;                                -- depth-first order

-- Real output:
--  org_chart  | level | employee_id
-- ------------+-------+-------------
--  Alice      |     0 |          42
--    Bob      |     1 |          43
--      Carol  |     2 |          44
--        Dave |     3 |          45
--      Eve    |     2 |          46`
    },
    {
      type: "p",
      text: "Why the CYCLE clause matters: real data is messy. If someone accidentally sets two employees as each other's manager, a plain recursive CTE loops forever. PostgreSQL 14+ supports CYCLE; on older versions or other databases, track visited IDs in an array or add a maximum depth such as `WHERE ot.level < 20`. Mentioning cycle protection unprompted is a strong signal in an interview."
    },
    {
      type: "h2",
      text: "The 3 SQL Skills That Make You Hard to Replace"
    },
    {
      type: "p",
      text: "AI can generate basic queries. These three capabilities need context about your data and your system, which is exactly what a model does not have."
    },
    {
      type: "sections-list",
      items: [
        { title: "1. Query Optimization & Execution Plans", desc: "Anyone can write a query. Can you make it fast? Reading EXPLAIN ANALYZE, choosing index columns and their order, and spotting when the planner's row estimates are wrong is work that depends on your real data distribution." },
        { title: "2. Data Modeling & Normalization", desc: "AI writes queries against schemas you design. Modeling many-to-many relationships, choosing when to denormalize, and designing for read-heavy vs write-heavy patterns is architecture, not syntax." },
        { title: "3. Debugging Production Queries", desc: "When a query that has been fine for months suddenly times out, you need to check lock contention, slow query logs, table statistics and concurrent transactions. That needs access to the live system and judgement about it." }
      ]
    },
    {
      type: "h2",
      text: "Query Optimization: A Real Example on 1 Million Rows"
    },
    {
      type: "p",
      text: "Senior rounds often show you a slow query and ask you to make it fast. Here is the same exercise done for real: a 1,000,000-row orders table on PostgreSQL 16, and one query that fetches recent shipped orders. Times are from EXPLAIN ANALYZE on a small cloud VM, so treat them as relative, not absolute."
    },
    {
      type: "code-block",
      label: "The query we are optimizing",
      code: `EXPLAIN (ANALYZE, BUFFERS)
SELECT customer_id, total_amount
FROM big_orders
WHERE status = 'shipped'
  AND created_at >= '2026-11-01';

-- Returns 11,148 of 1,000,000 rows`
    },
    {
      type: "versions-table",
      rows: [
        { version: "No index", released: "46.7 ms", status: "Baseline", highlight: "Parallel Seq Scan: reads all 8,334 table pages to find 1% of rows" },
        { version: "Index on (created_at, status)", released: "16.4 ms", status: "2.8x faster", highlight: "Wrong column order: the range column first means 198 index pages read" },
        { version: "Index on (status, created_at)", released: "10.6 ms", status: "4.4x faster", highlight: "Equality column first, range second: only 46 index pages read" },
        { version: "Covering index (INCLUDE customer_id, total_amount)", released: "2.4 ms", status: "19x faster", highlight: "Index Only Scan: answers the query without touching the table at all" }
      ]
    },
    {
      type: "p",
      text: "The column-order result is the lesson most people miss. In a composite index, put columns compared with = first and the range column (>, <, BETWEEN) last. With (status, created_at), PostgreSQL jumps straight to 'shipped' and reads a narrow date range. With (created_at, status), it must scan every status inside the date range and filter afterwards."
    },
    {
      type: "code-block",
      label: "Optimization checklist (PostgreSQL)",
      code: `-- Step 1: See what the database actually does
EXPLAIN (ANALYZE, BUFFERS) SELECT ...;
-- Look for:
--   Seq Scan on a big table returning few rows -> missing index
--   estimated rows far from actual rows        -> stale stats, run ANALYZE
--   "Buffers: shared read" very high           -> data coming from disk

-- Step 2: Composite index, equality columns first, range last
CREATE INDEX idx_orders_status_created
  ON big_orders (status, created_at);

-- Step 3: Covering index for hot queries (PostgreSQL 11+)
CREATE INDEX idx_orders_covering
  ON big_orders (status, created_at)
  INCLUDE (customer_id, total_amount);
VACUUM ANALYZE big_orders;   -- index-only scans need a fresh visibility map

-- Step 4: Partition very large time-series tables
-- (the parent must be created as partitioned from the start)
CREATE TABLE orders_p (
  order_id   bigint,
  created_at date NOT NULL,
  status     text
) PARTITION BY RANGE (created_at);

CREATE TABLE orders_2026_q1 PARTITION OF orders_p
  FOR VALUES FROM ('2026-01-01') TO ('2026-04-01');

-- Step 5: When indexes are not enough, rewrite the query
--   LATERAL join instead of a correlated subquery per row
--   UNION ALL of two indexed queries instead of an OR condition`
    },
    {
      type: "p",
      text: "Every index has a cost: it slows down INSERT and UPDATE and uses disk. A covering index is the right call for a query that runs thousands of times a day, not for a monthly report. Saying that trade-off out loud is part of a senior answer."
    },
    {
      type: "h2",
      text: "The 'SQL Parrot' Test: Are You One?"
    },
    {
      type: "p",
      text: "Interviewers are adapting to AI-generated SQL. These questions separate people who memorised syntax from people who understand it. Can you answer them without searching?"
    },
    {
      type: "checklist",
      items: [
        "Explain the difference between ROW_NUMBER(), RANK() and DENSE_RANK() with a tie in the data",
        "Write a query for the second-highest salary in each department. What happens when two people tie for first?",
        "Why can't you use a window function in a WHERE clause, and what are two ways around it?",
        "Given an EXPLAIN ANALYZE output with a Seq Scan, decide: add an index, rewrite the query, or partition?",
        "Why does the column order in a composite index matter? Give an example",
        "Write a query that finds consecutive date ranges (the gaps and islands problem)",
        "Explain the difference between an INNER JOIN and a LATERAL JOIN with a practical use case",
        "How would you stop a recursive CTE from looping forever on bad data?"
      ]
    },
    {
      type: "h2",
      text: "Modern SQL: Features Worth Knowing (and Where They Work)"
    },
    {
      type: "p",
      text: "Not every database supports every feature, and interviewers notice when you know the difference. These examples are PostgreSQL; notes cover the main alternatives."
    },
    {
      type: "do-dont",
      items: [
        { do: "Use the FILTER clause for conditional aggregation: COUNT(*) FILTER (WHERE status = 'shipped'). Works in PostgreSQL and SQLite", dont: "Assume FILTER works everywhere. In MySQL, use SUM(CASE WHEN ... THEN 1 ELSE 0 END)" },
        { do: "Use JSONB with a GIN index for semi-structured data in PostgreSQL", dont: "Store JSON as plain text and parse it in application code" },
        { do: "Use LATERAL joins for 'top N per row' lookups, e.g. the last 2 orders of every customer (PostgreSQL, MySQL 8.0.14+)", dont: "Run one query per customer from application code (the N+1 problem)" },
        { do: "Use GENERATED ALWAYS AS (expression) STORED for derived columns like price with tax", dont: "Recompute the same derived value in every query or in triggers" },
        { do: "Use INSERT ... ON CONFLICT DO UPDATE for concurrent upserts in PostgreSQL (MySQL: ON DUPLICATE KEY UPDATE)", dont: "Use SELECT then INSERT/UPDATE as separate steps. Two requests at once will race" }
      ]
    },
    {
      type: "code-block",
      label: "Upsert vs MERGE (both tested on PostgreSQL 16)",
      code: `-- Single-row upsert: safe under concurrent requests
INSERT INTO stock (sku, qty) VALUES ('A', 1)
ON CONFLICT (sku) DO UPDATE SET qty = stock.qty + EXCLUDED.qty;

-- MERGE (PostgreSQL 15+): good for syncing a whole batch
MERGE INTO stock s
USING (VALUES ('A', 3), ('B', 7)) AS v(sku, qty)
ON s.sku = v.sku
WHEN MATCHED     THEN UPDATE SET qty = s.qty + v.qty
WHEN NOT MATCHED THEN INSERT VALUES (v.sku, v.qty);

-- Note: under heavy concurrency, MERGE can still raise a
-- unique-violation error. For simple upserts, prefer ON CONFLICT.`
    },
    {
      type: "h2",
      text: "Building SQL Fluency: The Practice Framework"
    },
    {
      type: "steps",
      items: [
        { num: "1", title: "Master window functions first", text: "Spend one week on ROW_NUMBER(), RANK(), DENSE_RANK(), LAG()/LEAD() and running totals. Good starting problems: LeetCode Database #176 (Second Highest Salary), #177 (Nth Highest Salary) and #185 (Department Top Three Salaries)." },
        { num: "2", title: "Practice CTEs until they're automatic", text: "Rewrite every nested subquery you write as a CTE. Then practice recursive CTEs on hierarchical data: org charts, category trees, course prerequisites." },
        { num: "3", title: "Learn to read execution plans", text: "Load a table with a million rows using generate_series(), run EXPLAIN (ANALYZE, BUFFERS), add an index, and run it again. Seeing the plan change teaches more than any article." },
        { num: "4", title: "Solve real-world scenarios", text: "Build a small project with non-trivial queries: an attendance analyser, a leaderboard, a sales dashboard. Real schemas have NULLs, ties and duplicates that toy problems hide." },
        { num: "5", title: "Stay skeptical of AI-generated SQL", text: "AI often writes queries that run but are logically wrong (ties dropped, NULLs mishandled) or use syntax your database lacks, like QUALIFY on PostgreSQL. Run every generated query on sample data with edge cases before trusting it." }
      ]
    },
    {
      type: "h2",
      text: "The Bottom Line"
    },
    {
      type: "p",
      text: "SQL is not just a skill. It is a way of thinking about data in sets. The engineers who stand out can write a window function query that handles ties correctly, explain why an index made a query 19 times faster, and design a schema that survives real traffic."
    },
    {
      type: "p",
      text: "The framework is simple: window functions for analytics, CTEs for readability, execution plans for performance. Use AI to draft boilerplate, but verify every query on real data and check the plan with EXPLAIN ANALYZE."
    },
    {
      type: "callout",
      icon: "🎯",
      text: "The Bottom Line: Window functions are your analytics tool, CTEs are your readability tool, and EXPLAIN ANALYZE is your seniority signal. Know which features your database actually supports, and always ask: what happens when there is a tie?"
    }
  ]
};

export default post;
