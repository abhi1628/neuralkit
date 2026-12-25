// src/data/roadmaps/data-scientist.js
// Field guide: see the comment at the top of agenticai-developer.js. Resource links were checked on 18 Dec 2026.

export const dataScientistRoadmap = {
  slug: 'data-scientist',
  title: 'Data Scientist Roadmap 2026',
  seoTitle: 'Data Scientist Roadmap 2026: Skills, Projects & Free Resources',
  description: 'A step-by-step data science roadmap: statistics, Python, SQL, analysis, machine learning and communicating results, with time estimates, free resources and a project for every phase.',
  seoDescription: 'Data scientist roadmap for 2026: 8 phases from statistics and Python to machine learning and sharing results, with timelines, free resources and projects.',
  shortDesc: 'From statistics to machine learning',
  icon: '📊',
  category: 'Career',
  updated: '2026-12-18',
  image: '/images/roadmaps/data-scientist-roadmap.webp',
  imageAlt: 'Data scientist roadmap overview, from foundations to deploying models',
  estimatedHours: 330,
  difficulty: 'Intermediate',
  intro: [
    'A data scientist turns data into decisions: framing the right question, finding and cleaning the data, testing ideas with statistics and models, and explaining the answer to people who will act on it. The modelling gets the attention, but most of the job is the steps around it.',
    'The plan assumes about 10 hours a week, which is roughly eight months from basic Python. Every phase ends with a project. Pick datasets you care about, ideally from your own city, college or field, because original projects stand out far more than the Titanic dataset.',
  ],
  audience: 'Students in engineering, science, maths or commerce, and analysts who want to move into modelling.',
  prerequisites: 'School-level maths and the willingness to write code every week. No prior programming is required, but Phase 2 moves quickly.',
  leftOut: 'Advanced deep learning, generative AI and Kubernetes. They are useful but belong to the ML Engineer and Generative AI roadmaps. Data science jobs test statistics, SQL and judgement far more than the latest model.',
  phases: [
    {
      title: 'Phase 1: Statistics and probability',
      icon: '📐',
      phaseId: 'foundations-math',
      duration: '5 weeks',
      why: 'Statistics is what separates a data scientist from someone who runs models. You need it to design experiments, tell signal from noise, and avoid confident conclusions drawn from too little data.',
      topics: [
        { id: 'statistics', name: 'Descriptive statistics, sampling, confidence intervals and hypothesis tests' },
        { id: 'probability', name: 'Probability, conditional probability, Bayes\' theorem and common distributions' },
        { id: 'linear-algebra', name: 'Linear algebra and calculus basics: vectors, matrices, derivatives, gradients' }
      ],
      project: 'Collect a small real dataset (for example, daily commute times or canteen prices for a month) and write up its distribution, a confidence interval for the mean, and one hypothesis test.',
      resources: [
        { name: 'Khan Academy: statistics and probability', url: 'https://www.khanacademy.org/math/statistics-probability' },
        { name: 'StatQuest: statistics fundamentals (videos)', url: 'https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUgYUn' },
        { name: '3Blue1Brown: Essence of linear algebra', url: 'https://www.3blue1brown.com/topics/linear-algebra' },
        { name: 'ZeroAPI: ML Foundations tutorial series', url: '/tutorials/ml-foundations' }
      ]
    },
    {
      title: 'Phase 2: Python for data',
      icon: '🐍',
      phaseId: 'python-ecosystem',
      duration: '4 weeks',
      why: 'Python is the working language of data science. You need to load, reshape and summarise data quickly, without stopping to look up every pandas function.',
      topics: [
        { id: 'python-basics', name: 'Python fundamentals: data types, functions, loops, comprehensions' },
        { id: 'numpy', name: 'NumPy: arrays, broadcasting and vectorised operations' },
        { id: 'pandas', name: 'pandas: DataFrames, filtering, GroupBy, merges and dates' },
        { id: 'git-github', name: 'Jupyter notebooks, Git and GitHub' }
      ],
      project: 'Analyse a public dataset (for example, India\'s rainfall data or a cricket dataset) in a notebook: 10 questions, each answered with a pandas query and one sentence.',
      resources: [
        { name: "Harvard CS50's Python course (free)", url: 'https://cs50.harvard.edu/python/' },
        { name: 'pandas: getting started', url: 'https://pandas.pydata.org/docs/getting_started/index.html' },
        { name: 'Kaggle Learn: pandas', url: 'https://www.kaggle.com/learn/pandas' },
        { name: 'ZeroAPI: Python Unlocked tutorial series', url: '/tutorials/python-unlocked' }
      ]
    },
    {
      title: 'Phase 3: SQL',
      icon: '🗄️',
      phaseId: 'sql-databases',
      duration: '3 weeks',
      why: 'Company data lives in databases, and nearly every data science interview has a SQL round. Writing correct joins and aggregations quickly is a daily skill.',
      topics: [
        { id: 'sql-fundamentals', name: 'SELECT, WHERE, JOIN, GROUP BY and HAVING' },
        { id: 'window-functions', name: 'Window functions: ROW_NUMBER, RANK, LAG and running totals' },
        { id: 'ctes-subqueries', name: 'CTEs and subqueries for multi-step questions' }
      ],
      project: 'Load a sales or e-commerce dataset into SQLite and answer 15 business questions, such as monthly growth, top customers and repeat-purchase rate, using SQL alone.',
      resources: [
        { name: 'SQLBolt: interactive SQL lessons', url: 'https://sqlbolt.com/' },
        { name: 'ZeroAPI: SQL window functions and CTEs', url: '/learn/sql-window-functions-ctes-2026' }
      ]
    },
    {
      title: 'Phase 4: Data cleaning, analysis and visualisation',
      icon: '🔍',
      phaseId: 'data-wrangling',
      duration: '4 weeks',
      why: 'Real data is messy, and most project time goes on cleaning and exploring it. Good charts are how you find problems in the data and how you convince others of what you found.',
      topics: [
        { id: 'data-cleaning', name: 'Cleaning: missing values, outliers, duplicates and wrong types' },
        { id: 'exploratory-analysis', name: 'Exploratory analysis: distributions, relationships and segments' },
        { id: 'visualization', name: 'Visualisation with Matplotlib and Seaborn: choosing the right chart' }
      ],
      project: 'Take a messy real dataset, document every cleaning step, and publish a short notebook report with five charts, each with a one-line takeaway.',
      resources: [
        { name: 'Seaborn tutorial', url: 'https://seaborn.pydata.org/tutorial.html' },
        { name: 'Kaggle Learn: data visualisation', url: 'https://www.kaggle.com/learn/data-visualization' },
        { name: 'ZeroAPI: Code Playground with pandas and matplotlib', url: '/playground' }
      ]
    },
    {
      title: 'Phase 5: Machine learning',
      icon: '🤖',
      phaseId: 'machine-learning',
      duration: '7 weeks',
      why: 'Models let you predict and explain at scale. What employers check is not how many algorithms you can name, but whether you evaluate them honestly and pick the simplest one that works.',
      topics: [
        { id: 'supervised-learning', name: 'Regression and classification: linear and logistic regression, k-NN, Naive Bayes' },
        { id: 'tree-methods', name: 'Decision trees, random forests and gradient boosting (XGBoost, LightGBM)' },
        { id: 'model-evaluation', name: 'Evaluation: cross-validation, precision, recall, ROC-AUC; choosing a metric that matches the cost of errors' },
        { id: 'feature-engineering', name: 'Feature engineering, data leakage and the bias–variance trade-off' },
        { id: 'unsupervised-learning', name: 'Unsupervised learning: k-means clustering and PCA' }
      ],
      project: 'Build a churn or default prediction model, compare a simple baseline with gradient boosting, and explain which features drive the predictions and what the business should do about them.',
      resources: [
        { name: 'An Introduction to Statistical Learning (free book)', url: 'https://www.statlearning.com/' },
        { name: 'scikit-learn user guide', url: 'https://scikit-learn.org/stable/user_guide.html' },
        { name: 'Machine Learning Specialization (Andrew Ng, Coursera)', url: 'https://www.coursera.org/specializations/machine-learning-introduction' },
        { name: 'ZeroAPI: ML Exam Mastery series', url: '/tutorials/ml-exam-mastery' }
      ]
    },
    {
      title: 'Phase 6: Experiments and causal thinking',
      icon: '🧪',
      phaseId: 'experiments',
      duration: '2 weeks',
      why: 'Many data science questions are "did this change work?", not "what will happen?". A/B tests and careful comparisons answer them; a prediction model does not.',
      topics: [
        { id: 'ab-testing', name: 'A/B testing: sample size, significance, common mistakes such as peeking' },
        { id: 'causal-basics', name: 'Correlation vs causation, confounders, before-and-after comparisons' }
      ],
      project: 'Design an A/B test for a feature on a real app you use: the metric, the sample size you would need, and how you would decide the result. Then simulate it in Python.',
      resources: [
        { name: 'Khan Academy: significance tests', url: 'https://www.khanacademy.org/math/statistics-probability' }
      ]
    },
    {
      title: 'Phase 7: Deep learning basics',
      icon: '🧠',
      phaseId: 'deep-learning',
      duration: '3 weeks',
      why: 'Text and image data need neural networks, and many teams now start from pre-trained models. You need to use and fine-tune them, not build new architectures.',
      topics: [
        { id: 'neural-networks', name: 'Neural networks and training in PyTorch or Keras' },
        { id: 'transformers', name: 'Using pre-trained models for text and images (transfer learning)' }
      ],
      project: 'Classify the sentiment of 2,000 product reviews with a pre-trained model, and compare its accuracy and cost with your Phase 5 approach on the same data.',
      resources: [
        { name: 'Practical Deep Learning for Coders (fast.ai, free)', url: 'https://course.fast.ai/' },
        { name: 'Hugging Face LLM Course (free)', url: 'https://huggingface.co/learn/llm-course/chapter1/1' }
      ]
    },
    {
      title: 'Phase 8: Sharing results and simple deployment',
      icon: '🚀',
      phaseId: 'mlops-deployment',
      duration: '4 weeks',
      why: 'An analysis nobody reads changes nothing. You need to write clear summaries, build a small app others can try, and make your work reproducible.',
      topics: [
        { id: 'communication', name: 'Writing up results: the question, the answer, how sure you are, what to do next' },
        { id: 'dashboards-apps', name: 'Interactive apps with Streamlit; sharing notebooks and reports' },
        { id: 'experiment-tracking', name: 'Reproducibility: environments, experiment tracking (MLflow), and a model behind a simple API' }
      ],
      project: 'Turn your best project into a Streamlit app, deploy it for free, and write a one-page summary a manager could read in three minutes.',
      resources: [
        { name: 'Streamlit documentation', url: 'https://docs.streamlit.io/' },
        { name: 'MLflow documentation', url: 'https://mlflow.org/docs/latest/' },
        { name: 'ZeroAPI: ML Engineer roadmap (for deployment in depth)', url: '/roadmaps/ml-engineer' }
      ]
    }
  ],
  dependencies: [
    { from: 'statistics', to: 'probability', label: 'helps with' },
    { from: 'python-basics', to: 'numpy', label: 'required for' },
    { from: 'numpy', to: 'pandas', label: 'required for' },
    { from: 'sql-fundamentals', to: 'window-functions', label: 'required for' },
    { from: 'window-functions', to: 'ctes-subqueries', label: 'helps with' },
    { from: 'pandas', to: 'data-cleaning', label: 'required for' },
    { from: 'data-cleaning', to: 'exploratory-analysis', label: 'required for' },
    { from: 'statistics', to: 'exploratory-analysis', label: 'required for' },
    { from: 'exploratory-analysis', to: 'visualization', label: 'helps with' },
    { from: 'linear-algebra', to: 'supervised-learning', label: 'required for' },
    { from: 'exploratory-analysis', to: 'feature-engineering', label: 'required for' },
    { from: 'supervised-learning', to: 'tree-methods', label: 'required for' },
    { from: 'supervised-learning', to: 'model-evaluation', label: 'required for' },
    { from: 'model-evaluation', to: 'feature-engineering', label: 'helps with' },
    { from: 'supervised-learning', to: 'unsupervised-learning', label: 'helps with' },
    { from: 'probability', to: 'ab-testing', label: 'required for' },
    { from: 'ab-testing', to: 'causal-basics', label: 'helps with' },
    { from: 'model-evaluation', to: 'neural-networks', label: 'required for' },
    { from: 'neural-networks', to: 'transformers', label: 'required for' },
    { from: 'visualization', to: 'communication', label: 'required for' },
    { from: 'communication', to: 'dashboards-apps', label: 'helps with' },
    { from: 'model-evaluation', to: 'experiment-tracking', label: 'required for' }
  ],
  assessment: [
    {
      id: 'knows-stats',
      question: 'Can you explain a p-value and a confidence interval, and run a t-test?',
      topicId: 'statistics',
      phaseId: 'foundations-math',
      skipIfYes: ['statistics', 'probability'],
      estimatedHoursSaved: 35
    },
    {
      id: 'knows-pandas',
      question: 'Can you clean and summarise a dataset with pandas without looking up the basics?',
      topicId: 'pandas',
      phaseId: 'python-ecosystem',
      skipIfYes: ['python-basics', 'numpy', 'pandas'],
      estimatedHoursSaved: 30
    },
    {
      id: 'knows-sql',
      question: 'Can you write SQL with joins, GROUP BY and window functions?',
      topicId: 'sql-fundamentals',
      phaseId: 'sql-databases',
      skipIfYes: ['sql-fundamentals', 'window-functions', 'ctes-subqueries'],
      estimatedHoursSaved: 25
    },
    {
      id: 'knows-ml',
      question: 'Have you trained, cross-validated and compared machine learning models in scikit-learn?',
      topicId: 'supervised-learning',
      phaseId: 'machine-learning',
      skipIfYes: ['supervised-learning', 'tree-methods', 'model-evaluation', 'unsupervised-learning'],
      estimatedHoursSaved: 50
    }
  ],
  faq: [
    {
      q: 'How long does it take to become a data scientist?',
      a: 'About eight months at 10 hours a week from basic Python and school maths. Most people then need a few portfolio projects and interview practice before their first role, so plan for that time too.'
    },
    {
      q: 'Do I need a master\'s degree to become a data scientist?',
      a: 'Not always. Many roles list a degree in a quantitative field, and research-heavy roles often prefer a master\'s or PhD. For analytics-focused data science roles, strong projects, SQL and statistics can matter as much as the degree.'
    },
    {
      q: 'Python or R?',
      a: 'Python, unless your field or employer uses R. Python is more common in industry job postings and also covers deployment. The statistics you learn transfer to either.'
    },
    {
      q: 'What is the difference between a data analyst, a data scientist and an ML engineer?',
      a: 'Analysts answer business questions with SQL, spreadsheets and dashboards. Data scientists add statistics, experiments and predictive models. ML engineers build and run the systems that put models into production. The Data Analyst and ML Engineer roadmaps cover the other two.'
    },
    {
      q: 'How much maths do I need?',
      a: 'Statistics and probability matter most. You need enough linear algebra and calculus to understand how models are trained, at the level of a first-year engineering course.'
    },
    {
      q: 'What projects should I put in my portfolio?',
      a: 'Two or three projects that start from a real question, use data you collected or cleaned yourself, and end with a clear recommendation. Show the cleaning and evaluation, not only the final accuracy.'
    }
  ],
  related: [
    { name: '30 data science interview questions', url: '/learn/30-data-science-interview-questions-2026-faang' },
    { name: 'Data Analyst roadmap', url: '/roadmaps/data-analyst' },
    { name: 'ML Engineer roadmap', url: '/roadmaps/ml-engineer' },
    { name: 'SQL window functions and CTEs', url: '/learn/sql-window-functions-ctes-2026' }
  ],
  relatedTools: ['codePlayground', 'rowCall', 'mcqGenerator'],
  meta: {
    keywords: 'data scientist roadmap 2026, data science roadmap, learn data science, data science career',
    ogImage: '/images/roadmaps/data-scientist-roadmap.webp'
  }
};
