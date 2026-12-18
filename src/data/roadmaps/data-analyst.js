// src/data/roadmaps/data-analyst.js
// Field guide: see the comment at the top of agenticai-developer.js. Resource links were checked on 18 Dec 2026.

export const dataAnalystRoadmap = {
  slug: 'data-analyst',
  title: 'Data Analyst Roadmap 2026',
  seoTitle: 'Data Analyst Roadmap 2026: Excel, SQL, Power BI & Projects',
  description: 'A step-by-step data analyst roadmap: Excel, SQL, Python, dashboards and business thinking, with time estimates, free resources and a portfolio project for every phase.',
  seoDescription: 'Data analyst roadmap for 2026: 7 phases from Excel and SQL to Power BI dashboards and business insight, with timelines, free resources and projects.',
  shortDesc: 'Excel, SQL, dashboards and insight',
  icon: '📈',
  category: 'Career',
  updated: '2026-12-18',
  image: '/images/roadmaps/data-analyst-roadmap.webp',
  imageAlt: 'Data analyst roadmap overview, from foundations to business impact',
  estimatedHours: 220,
  difficulty: 'Beginner',
  intro: [
    'A data analyst answers business questions with data: which products are growing, why sales dropped last month, which customers are likely to leave. The tools are spreadsheets, SQL and dashboards; the real skill is asking the right question and explaining the answer clearly.',
    'The plan assumes about 10 hours a week, which is roughly five to six months with no programming background. It is one of the most accessible ways into a data career, and it is a strong base if you later want to become a data scientist.',
  ],
  audience: 'Students from any stream, including commerce and arts, and working professionals who want to move into data roles.',
  prerequisites: 'Comfort with school-level maths and a computer. No coding experience is needed.',
  leftOut: 'Machine learning, big-data tools such as Spark, and data engineering. Entry-level analyst roles rarely need them, and the Data Scientist roadmap covers machine learning when you are ready.',
  phases: [
    {
      title: 'Phase 1: Spreadsheets and basic statistics',
      icon: '📐',
      phaseId: 'foundations',
      duration: '4 weeks',
      why: 'Spreadsheets are still the most used analysis tool in business, and many analyst interviews include an Excel task. Basic statistics stops you reading too much into averages and small samples.',
      topics: [
        { id: 'excel-fundamentals', name: 'Excel or Google Sheets: formulas, sorting, filtering, charts and pivot tables' },
        { id: 'excel-advanced', name: 'Lookups (XLOOKUP, INDEX/MATCH), conditional logic and Power Query for cleaning' },
        { id: 'basic-math', name: 'Descriptive statistics: mean, median, spread, percentages and growth rates' }
      ],
      project: 'Build a monthly expense or sales tracker in Excel with a pivot table, three charts and a summary sheet that updates automatically.',
      resources: [
        { name: 'Excel help and learning (Microsoft)', url: 'https://support.microsoft.com/en-us/excel' },
        { name: 'Khan Academy: statistics and probability', url: 'https://www.khanacademy.org/math/statistics-probability' }
      ]
    },
    {
      title: 'Phase 2: SQL',
      icon: '🗄️',
      phaseId: 'data-tools',
      duration: '4 weeks',
      why: 'SQL is the skill that appears in almost every data analyst job description. It lets you pull exactly the data you need from company databases instead of waiting for someone to export it.',
      topics: [
        { id: 'sql-fundamentals', name: 'SELECT, WHERE, JOIN, GROUP BY, HAVING and aggregate functions' },
        { id: 'sql-advanced', name: 'Window functions, CTEs and subqueries for multi-step analysis' }
      ],
      project: 'Load an e-commerce dataset into a free database and answer 15 business questions, such as top products by month, repeat customers and average order value, using SQL alone.',
      resources: [
        { name: 'SQLBolt: interactive SQL lessons', url: 'https://sqlbolt.com/' },
        { name: 'ZeroAPI: SQL window functions and CTEs', url: '/learn/sql-window-functions-ctes-2026' },
        { name: 'ZeroAPI: SQL Schema Visualizer', url: '/tools/sql-schema-visualizer' }
      ]
    },
    {
      title: 'Phase 3: Cleaning and exploring data',
      icon: '🧹',
      phaseId: 'data-handling',
      duration: '3 weeks',
      why: 'Real data has missing values, duplicates and typos. Cleaning it carefully, and recording what you changed, is what makes your numbers trustworthy.',
      topics: [
        { id: 'data-cleaning', name: 'Missing values, duplicates, inconsistent categories and outliers' },
        { id: 'data-transformation', name: 'Combining tables, changing types and reshaping data' },
        { id: 'univariate', name: 'Exploring distributions, trends over time and differences between groups' }
      ],
      project: 'Take a messy public dataset, clean it in Power Query or SQL, and write a short log of every change and why you made it.',
      resources: [
        { name: 'Google Data Analytics Certificate (Coursera)', url: 'https://www.coursera.org/professional-certificates/google-data-analytics' }
      ]
    },
    {
      title: 'Phase 4: Dashboards and visualisation',
      icon: '📊',
      phaseId: 'visualization',
      duration: '4 weeks',
      why: 'Dashboards are how most analysts deliver their work. A good one answers a few important questions at a glance; a bad one shows every number and answers none.',
      topics: [
        { id: 'viz-principles', name: 'Choosing the right chart, and removing clutter' },
        { id: 'viz-tools', name: 'Power BI or Tableau (pick one): data model, measures, filters and interactivity' },
        { id: 'dashboards', name: 'Designing a dashboard around the decisions it supports' }
      ],
      project: 'Build a Power BI or Tableau dashboard for your Phase 2 dataset with no more than six visuals, and publish it publicly so recruiters can open it.',
      resources: [
        { name: 'Microsoft Learn: Power BI training', url: 'https://learn.microsoft.com/en-us/training/powerplatform/power-bi' },
        { name: 'Tableau Public (free)', url: 'https://public.tableau.com/' },
        { name: 'ZeroAPI: CSV Visualizer', url: '/tools/csv-visualizer' }
      ]
    },
    {
      title: 'Phase 5: Business thinking and metrics',
      icon: '💼',
      phaseId: 'business-analysis',
      duration: '3 weeks',
      why: 'What makes an analyst valuable is knowing which numbers matter. You need to turn a vague request into a clear question, pick the right metric, and say what to do next.',
      topics: [
        { id: 'problem-framing', name: 'Turning vague requests into clear questions; root-cause analysis' },
        { id: 'kpis', name: 'KPIs and metrics: revenue, conversion, retention, funnels and cohorts' },
        { id: 'ab-testing-basics', name: 'A/B test basics: comparing two versions fairly' }
      ],
      project: 'Pick a business you know (a local shop, a college canteen or an app) and define five KPIs, how you would calculate each, and what a drop in each would suggest.',
      resources: [
        { name: 'Google Data Analytics Certificate (Coursera)', url: 'https://www.coursera.org/professional-certificates/google-data-analytics' }
      ]
    },
    {
      title: 'Phase 6: Python for analysts',
      icon: '🐍',
      phaseId: 'python',
      duration: '3 weeks',
      why: 'Python handles what spreadsheets struggle with: large files, repeated reports and more advanced analysis. It is increasingly expected, especially at tech companies.',
      topics: [
        { id: 'python-analysts', name: 'Python basics and pandas: loading, filtering, grouping and merging data' },
        { id: 'python-viz', name: 'Charts with Matplotlib or Seaborn; automating a weekly report' }
      ],
      project: 'Rewrite one of your Excel analyses in a Python notebook so it runs on next month\'s data with a single click.',
      resources: [
        { name: 'Kaggle Learn: pandas', url: 'https://www.kaggle.com/learn/pandas' },
        { name: 'Kaggle Learn: data visualisation', url: 'https://www.kaggle.com/learn/data-visualization' },
        { name: 'ZeroAPI: Code Playground', url: '/playground' }
      ]
    },
    {
      title: 'Phase 7: Presenting insights and building a portfolio',
      icon: '🎤',
      phaseId: 'advanced-topics',
      duration: '2 weeks',
      why: 'Analysis only matters if people act on it. Interviews often include presenting a case study, and your portfolio is usually what gets you the interview in the first place.',
      topics: [
        { id: 'storytelling', name: 'Storytelling with data: lead with the answer, then the evidence' },
        { id: 'communication', name: 'Presenting to non-technical people and handling questions' },
        { id: 'data-modelling', name: 'Basic data modelling: fact and dimension tables (star schema)' }
      ],
      project: 'Publish three case studies on GitHub or a simple website, each with the question, your approach, the dashboard and a one-paragraph recommendation.',
      resources: [
        { name: 'ZeroAPI: ATS-friendly resume guide', url: '/learn/ats-resume-2026' },
        { name: 'ZeroAPI: Resume Analyzer', url: '/tools/resume-analyzer' }
      ]
    }
  ],
  dependencies: [
    { from: 'excel-fundamentals', to: 'excel-advanced', label: 'required for' },
    { from: 'basic-math', to: 'univariate', label: 'required for' },
    { from: 'sql-fundamentals', to: 'sql-advanced', label: 'required for' },
    { from: 'excel-advanced', to: 'data-cleaning', label: 'helps with' },
    { from: 'sql-fundamentals', to: 'data-transformation', label: 'required for' },
    { from: 'data-cleaning', to: 'univariate', label: 'required for' },
    { from: 'univariate', to: 'viz-principles', label: 'helps with' },
    { from: 'viz-principles', to: 'viz-tools', label: 'required for' },
    { from: 'viz-tools', to: 'dashboards', label: 'required for' },
    { from: 'problem-framing', to: 'kpis', label: 'required for' },
    { from: 'kpis', to: 'dashboards', label: 'helps with' },
    { from: 'basic-math', to: 'ab-testing-basics', label: 'required for' },
    { from: 'data-transformation', to: 'python-analysts', label: 'helps with' },
    { from: 'python-analysts', to: 'python-viz', label: 'required for' },
    { from: 'dashboards', to: 'storytelling', label: 'required for' },
    { from: 'storytelling', to: 'communication', label: 'helps with' },
    { from: 'sql-advanced', to: 'data-modelling', label: 'helps with' }
  ],
  assessment: [
    {
      id: 'knows-excel',
      question: 'Can you build pivot tables, use XLOOKUP and make charts in Excel?',
      topicId: 'excel-fundamentals',
      phaseId: 'foundations',
      skipIfYes: ['excel-fundamentals', 'excel-advanced'],
      estimatedHoursSaved: 25
    },
    {
      id: 'knows-sql',
      question: 'Can you write SQL with JOIN, GROUP BY and window functions?',
      topicId: 'sql-fundamentals',
      phaseId: 'data-tools',
      skipIfYes: ['sql-fundamentals', 'sql-advanced'],
      estimatedHoursSaved: 35
    },
    {
      id: 'knows-bi',
      question: 'Have you built and published a dashboard in Power BI or Tableau?',
      topicId: 'viz-tools',
      phaseId: 'visualization',
      skipIfYes: ['viz-principles', 'viz-tools', 'dashboards'],
      estimatedHoursSaved: 35
    }
  ],
  faq: [
    {
      q: 'Can I become a data analyst without coding?',
      a: 'You can start without it: Excel and dashboard tools cover a lot of entry-level work. SQL, however, is expected in most data analyst jobs, and Python is increasingly asked for. Both are learnable from zero in a few weeks each.'
    },
    {
      q: 'How long does it take to become a data analyst?',
      a: 'About five to six months at 10 hours a week from no background. If you already use Excel at work, you can skip much of Phase 1 and finish sooner.'
    },
    {
      q: 'Power BI or Tableau?',
      a: 'Check job postings in your city and pick the one that appears more often. Power BI is common in companies that use Microsoft software; Tableau is common in others. The skills transfer, so learning the second one later is quick.'
    },
    {
      q: 'Do I need a certificate?',
      a: 'A certificate can help you structure your learning and get past some filters, but a portfolio of real case studies usually matters more to the person interviewing you.'
    },
    {
      q: 'What is the difference between a data analyst and a data scientist?',
      a: 'Analysts mostly describe what happened and why, using SQL, spreadsheets and dashboards. Data scientists add statistical experiments and predictive models. Many people start as analysts and move into data science; the Data Scientist roadmap picks up from here.'
    },
    {
      q: 'Which projects should I build?',
      a: 'Projects on real business questions: a sales dashboard, a customer-retention analysis and an A/B-test write-up. Use public data from Indian sources such as government open-data portals where you can, as it makes your work stand out.'
    }
  ],
  related: [
    { name: 'Data Scientist roadmap', url: '/roadmaps/data-scientist' },
    { name: 'SQL window functions and CTEs', url: '/learn/sql-window-functions-ctes-2026' },
    { name: 'UPI MDR explained with data', url: '/learn/upi-mdr-explained-data-2026' },
    { name: 'ATS-friendly resume guide', url: '/learn/ats-resume-2026' }
  ],
  relatedTools: ['csvVisualizer', 'sqlSchemaVisualizer', 'resumeAnalyzer'],
  meta: {
    keywords: 'data analyst roadmap 2026, data analyst roadmap, learn data analysis, excel sql power bi',
    ogImage: '/images/roadmaps/data-analyst-roadmap.webp'
  }
};
