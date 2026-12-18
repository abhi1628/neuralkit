// src/data/roadmaps/ml-engineer.js
// Field guide: see the comment at the top of agenticai-developer.js. Resource links were checked on 18 Dec 2026.

export const mlEngineerRoadmap = {
  slug: 'ml-engineer',
  title: 'ML Engineer Roadmap 2026',
  seoTitle: 'ML Engineer Roadmap 2026: Skills, Projects & Free Resources',
  description: 'A step-by-step machine learning engineer roadmap: the maths, ML and software skills you need, how long each phase takes, free resources and a project for every phase, ending with models running in production.',
  seoDescription: 'Machine learning engineer roadmap for 2026: 8 phases from Python and maths to MLOps and deployment, with timelines, free resources and projects.',
  shortDesc: 'Build production ML systems',
  icon: '⚙️',
  category: 'Career',
  updated: '2026-12-18',
  image: '/images/roadmaps/ml-engineer-roadmap.webp',
  imageAlt: 'Machine learning engineer roadmap overview, from foundations to production deployment',
  estimatedHours: 350,
  difficulty: 'Advanced',
  intro: [
    'A machine learning engineer gets models out of notebooks and into products: data pipelines that feed them, services that serve their predictions, and monitoring that notices when they start to go wrong. The role sits between data science and software engineering, so this roadmap covers both, in the order you need them.',
    'The plan assumes about 10 hours a week, which is roughly eight to ten months from basic Python. Each phase ends with a project, and the later projects build on the earlier ones, so by the end you have one model that you trained, deployed, monitored and retrained yourself.',
  ],
  audience: 'Engineering and CS students, software developers moving into ML, and data scientists who want to own deployment.',
  prerequisites: 'Basic Python and school-level maths (algebra, a little calculus).',
  leftOut: 'Reinforcement learning, Bayesian methods and research-level theory, which few ML engineering jobs use; and a long list of competing tools for every step. We name one good default per job. The final phase lets you specialise once you know which kind of role you want.',
  phases: [
    {
      title: 'Phase 1: Python and software engineering',
      icon: '💻',
      phaseId: 'se-foundations',
      duration: '4 weeks',
      why: 'ML engineers are software engineers first. Interviews include coding rounds, and production ML code needs tests, packaging and reviews like any other code.',
      topics: [
        { id: 'python-advanced', name: 'Python for production: classes, type hints, packaging, virtual environments' },
        { id: 'testing', name: 'Testing with pytest, logging, and reading other people\'s code' },
        { id: 'code-quality', name: 'Git, pull requests and code review; linting and formatting' },
        { id: 'dsa', name: 'Data structures and algorithms to interview level: arrays, hashing, trees, graphs' }
      ],
      project: 'Package a small data-cleaning library with tests and type hints, and add a GitHub Actions workflow that runs the tests on every push.',
      resources: [
        { name: 'Official Python tutorial', url: 'https://docs.python.org/3/tutorial/' },
        { name: 'pytest: get started', url: 'https://docs.pytest.org/en/stable/getting-started.html' },
        { name: 'ZeroAPI: Python Unlocked tutorial series', url: '/tutorials/python-unlocked' },
        { name: 'ZeroAPI: 50 Python interview questions', url: '/learn/50-python-interview-questions-2026' }
      ]
    },
    {
      title: 'Phase 2: The maths ML actually uses',
      icon: '📐',
      phaseId: 'math',
      duration: '3 weeks',
      why: 'You need enough maths to understand what a model is doing and why it fails, not to prove theorems. Gradients, matrix shapes and probability come up every week in this job.',
      topics: [
        { id: 'math-linear', name: 'Linear algebra: vectors, matrices, dot products, matrix shapes' },
        { id: 'math-stats', name: 'Probability and statistics: distributions, mean and variance, sampling, hypothesis tests' },
        { id: 'math-calculus', name: 'Calculus for learning: derivatives, the chain rule, gradient descent' }
      ],
      project: 'Implement linear regression with gradient descent using only NumPy, plot the loss as it falls, and check your answer against scikit-learn.',
      resources: [
        { name: '3Blue1Brown: Essence of linear algebra', url: 'https://www.3blue1brown.com/topics/linear-algebra' },
        { name: 'Mathematics for Machine Learning (free book)', url: 'https://mml-book.github.io/' },
        { name: 'ZeroAPI: ML Foundations tutorial series', url: '/tutorials/ml-foundations' }
      ]
    },
    {
      title: 'Phase 3: Data handling and SQL',
      icon: '🗄️',
      phaseId: 'data-handling',
      duration: '3 weeks',
      why: 'Most of the work in real ML projects is getting clean, correct data to the model. Bad joins and silent data errors break more models than bad algorithms do.',
      topics: [
        { id: 'sql', name: 'SQL: joins, GROUP BY, window functions and CTEs' },
        { id: 'data-wrangling', name: 'pandas and NumPy for cleaning data and preparing features' },
        { id: 'etl-pipelines', name: 'Simple pipelines: CSV and Parquet files, scheduled jobs, data-quality checks' }
      ],
      project: 'A pipeline that downloads a public dataset every day, cleans it, saves it as Parquet and logs data-quality checks such as row counts and missing values.',
      resources: [
        { name: 'SQLBolt: interactive SQL lessons', url: 'https://sqlbolt.com/' },
        { name: 'pandas: getting started', url: 'https://pandas.pydata.org/docs/getting_started/index.html' },
        { name: 'ZeroAPI: SQL window functions and CTEs', url: '/learn/sql-window-functions-ctes-2026' }
      ]
    },
    {
      title: 'Phase 4: Machine learning fundamentals',
      icon: '📈',
      phaseId: 'ml-fundamentals',
      duration: '6 weeks',
      why: 'Classical models on tabular data still run a large share of industry ML, and they teach the habits every model needs: honest evaluation, no data leakage, and knowing which mistakes matter.',
      topics: [
        { id: 'classical-ml', name: 'Supervised learning: linear and logistic regression, decision trees, random forests, gradient boosting' },
        { id: 'model-eval', name: 'Evaluation: train/validation/test splits, cross-validation, precision, recall, ROC-AUC' },
        { id: 'feature-eng', name: 'Feature engineering, data leakage and the bias–variance trade-off' },
        { id: 'unsupervised', name: 'Unsupervised learning: clustering and PCA' }
      ],
      project: 'Predict an outcome on a real tabular dataset (for example, loan default), compare three models with cross-validation, and write up which errors are costly and why.',
      resources: [
        { name: 'Machine Learning Specialization (Andrew Ng, Coursera)', url: 'https://www.coursera.org/specializations/machine-learning-introduction' },
        { name: 'scikit-learn user guide', url: 'https://scikit-learn.org/stable/user_guide.html' },
        { name: 'Kaggle Learn: free short courses', url: 'https://www.kaggle.com/learn' },
        { name: 'ZeroAPI: ML Exam Mastery series', url: '/tutorials/ml-exam-mastery' }
      ]
    },
    {
      title: 'Phase 5: Deep learning',
      icon: '🧠',
      phaseId: 'deep-learning',
      duration: '4 weeks',
      why: 'Images, text and audio need neural networks, and most teams now start from a pre-trained model. You need to train, fine-tune and debug them, even if you never design a new architecture.',
      topics: [
        { id: 'dl-basics', name: 'Neural networks, backpropagation and training loops in PyTorch' },
        { id: 'transfer-learning', name: 'CNNs for images, Transformers for text, and fine-tuning pre-trained models' }
      ],
      project: 'Fine-tune a pre-trained image model on a small dataset you collect (for example, five kinds of leaves) and report accuracy for each class.',
      resources: [
        { name: 'Practical Deep Learning for Coders (fast.ai, free)', url: 'https://course.fast.ai/' },
        { name: 'PyTorch tutorials', url: 'https://pytorch.org/tutorials/' },
        { name: 'Neural Networks: Zero to Hero (Andrej Karpathy)', url: 'https://karpathy.ai/zero-to-hero.html' }
      ]
    },
    {
      title: 'Phase 6: MLOps, from notebook to service',
      icon: '🏭',
      phaseId: 'mlops-production',
      duration: '5 weeks',
      why: 'This is the core of the job. A model is only useful when others can call it, you can reproduce how it was trained, and a new version can be shipped safely.',
      topics: [
        { id: 'model-registry', name: 'Experiment tracking and a model registry with MLflow' },
        { id: 'data-versioning', name: 'Versioning data and pipelines (DVC) so every result can be reproduced' },
        { id: 'model-serving', name: 'Serving: a prediction API with FastAPI; batch vs real-time predictions' },
        { id: 'containers-cicd', name: 'Docker and CI/CD for ML: test, build and deploy automatically' }
      ],
      project: 'Take your Phase 4 model: track experiments in MLflow, serve the best one with FastAPI inside Docker, and add a CI job that retrains it and runs tests before deploying.',
      resources: [
        { name: 'Made With ML: MLOps course (free)', url: 'https://madewithml.com/courses/mlops/' },
        { name: 'MLflow documentation', url: 'https://mlflow.org/docs/latest/' },
        { name: 'DVC documentation', url: 'https://dvc.org/doc' },
        { name: 'FastAPI tutorial', url: 'https://fastapi.tiangolo.com/tutorial/' }
      ]
    },
    {
      title: 'Phase 7: Monitoring, testing in production and the cloud',
      icon: '📡',
      phaseId: 'monitoring-cloud',
      duration: '3 weeks',
      why: 'Models get worse quietly as the world changes. Monitoring catches drift before users notice, and safe rollouts let you compare a new model with the old one on real traffic.',
      topics: [
        { id: 'monitoring', name: 'Monitoring data drift, prediction drift, latency and errors; alerts' },
        { id: 'ab-testing', name: 'A/B tests and shadow deployments to compare models safely' },
        { id: 'cloud-platform', name: 'One cloud ML platform (AWS SageMaker, Google Vertex AI or Azure ML); pick one' },
        { id: 'scaling', name: 'Kubernetes basics and autoscaling, once Docker is comfortable' }
      ],
      project: 'Feed older data to your deployed model to simulate drift, detect it with Evidently, and send yourself an alert when it crosses a threshold.',
      resources: [
        { name: 'Evidently documentation (drift and monitoring)', url: 'https://docs.evidentlyai.com/' },
        { name: 'Kubernetes basics tutorial', url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/' },
        { name: 'ZeroAPI: Docker and Kubernetes mistakes in production', url: '/learn/docker-kubernetes-production-mistakes' }
      ]
    },
    {
      title: 'Phase 8: Specialise (pick one)',
      icon: '🎯',
      phaseId: 'specialise',
      duration: '4 weeks',
      why: 'Nobody masters all of these. Choose the one that matches the jobs you are applying for, and go deep enough to talk about real trade-offs in an interview.',
      topics: [
        { id: 'llm-serving', name: 'LLM serving: vLLM, quantization and OpenAI-compatible APIs' },
        { id: 'model-optimization', name: 'Faster inference: quantization, pruning and ONNX Runtime' },
        { id: 'feature-stores', name: 'Real-time ML: streaming data (Kafka) and feature stores (Feast)' },
        { id: 'distributed-training', name: 'Distributed training across GPUs, if your team trains large models' }
      ],
      project: 'Quantize your model (or a small open LLM) and measure latency, memory and accuracy before and after. Write down whether the trade-off is worth it.',
      resources: [
        { name: 'vLLM documentation', url: 'https://docs.vllm.ai/' },
        { name: 'ONNX Runtime documentation', url: 'https://onnxruntime.ai/docs/' },
        { name: 'Feast documentation', url: 'https://docs.feast.dev/' },
        { name: 'ZeroAPI: CUDA and GPU programming deep dive', url: '/learn/cuda-gpu-programming-deep-dive' }
      ]
    }
  ],
  dependencies: [
    { from: 'python-advanced', to: 'testing', label: 'required for' },
    { from: 'testing', to: 'code-quality', label: 'helps with' },
    { from: 'python-advanced', to: 'data-wrangling', label: 'required for' },
    { from: 'math-linear', to: 'classical-ml', label: 'required for' },
    { from: 'math-stats', to: 'model-eval', label: 'required for' },
    { from: 'math-calculus', to: 'dl-basics', label: 'required for' },
    { from: 'sql', to: 'etl-pipelines', label: 'required for' },
    { from: 'data-wrangling', to: 'feature-eng', label: 'required for' },
    { from: 'classical-ml', to: 'model-eval', label: 'required for' },
    { from: 'model-eval', to: 'feature-eng', label: 'helps with' },
    { from: 'classical-ml', to: 'unsupervised', label: 'helps with' },
    { from: 'classical-ml', to: 'dl-basics', label: 'required for' },
    { from: 'dl-basics', to: 'transfer-learning', label: 'required for' },
    { from: 'model-eval', to: 'model-registry', label: 'required for' },
    { from: 'etl-pipelines', to: 'data-versioning', label: 'required for' },
    { from: 'testing', to: 'model-serving', label: 'required for' },
    { from: 'model-serving', to: 'containers-cicd', label: 'required for' },
    { from: 'model-registry', to: 'containers-cicd', label: 'helps with' },
    { from: 'containers-cicd', to: 'monitoring', label: 'required for' },
    { from: 'monitoring', to: 'ab-testing', label: 'helps with' },
    { from: 'containers-cicd', to: 'cloud-platform', label: 'required for' },
    { from: 'cloud-platform', to: 'scaling', label: 'required for' },
    { from: 'transfer-learning', to: 'llm-serving', label: 'required for' },
    { from: 'transfer-learning', to: 'model-optimization', label: 'required for' },
    { from: 'etl-pipelines', to: 'feature-stores', label: 'required for' },
    { from: 'scaling', to: 'distributed-training', label: 'helps with' }
  ],
  assessment: [
    {
      id: 'knows-python-advanced',
      question: 'Have you written tested, packaged Python code (pytest, type hints, Git) for a real project?',
      topicId: 'python-advanced',
      phaseId: 'se-foundations',
      skipIfYes: ['python-advanced', 'testing', 'code-quality'],
      estimatedHoursSaved: 30
    },
    {
      id: 'knows-sql',
      question: 'Can you write SQL with joins, GROUP BY and window functions without looking them up?',
      topicId: 'sql',
      phaseId: 'data-handling',
      skipIfYes: ['sql'],
      estimatedHoursSaved: 10
    },
    {
      id: 'knows-ml-basics',
      question: 'Have you trained and compared scikit-learn models using cross-validation?',
      topicId: 'classical-ml',
      phaseId: 'ml-fundamentals',
      skipIfYes: ['classical-ml', 'model-eval', 'feature-eng', 'unsupervised'],
      estimatedHoursSaved: 50
    },
    {
      id: 'knows-ml-production',
      question: 'Have you deployed a model behind an API with experiment tracking and versioning?',
      topicId: 'model-serving',
      phaseId: 'mlops-production',
      skipIfYes: ['model-serving', 'model-registry', 'data-versioning'],
      estimatedHoursSaved: 35
    },
    {
      id: 'knows-kubernetes',
      question: 'Have you deployed containers to Kubernetes?',
      topicId: 'scaling',
      phaseId: 'monitoring-cloud',
      skipIfYes: ['scaling'],
      estimatedHoursSaved: 10
    }
  ],
  faq: [
    {
      q: 'What is the difference between an ML engineer and a data scientist?',
      a: 'A data scientist mainly analyses data and builds models to answer questions. An ML engineer makes models work in production: pipelines, serving, monitoring and retraining. ML engineers write more software; data scientists do more statistics and communication. Many job descriptions mix both.'
    },
    {
      q: 'How long does it take to become a machine learning engineer?',
      a: 'About eight to ten months at 10 hours a week, starting from basic Python. With a CS background and solid Python, five to six months is realistic. Your first job will usually ask for one or two end-to-end projects, not every topic on this page.'
    },
    {
      q: 'How much maths do I need?',
      a: 'Linear algebra, probability and statistics, and basic calculus at the level of a first-year engineering course. You should be able to explain gradients and evaluation metrics; you do not need research-level maths.'
    },
    {
      q: 'Do I need deep learning, or is classical ML enough?',
      a: 'You need the basics of both. Classical models on tabular data are still common in industry, but most ML engineering roles involve at least one neural network, and serving LLMs is a growing part of the job.'
    },
    {
      q: 'Which cloud platform should I learn?',
      a: 'The one used by the companies you are targeting, or the one that gives you free credits. Containers, storage, managed training and prediction endpoints work similarly on AWS, Google Cloud and Azure, so the skills transfer.'
    },
    {
      q: 'Is ML engineering still worth learning now that LLMs exist?',
      a: 'Yes. Someone still has to deploy, monitor, evaluate and pay for models, whether they are gradient-boosted trees or LLMs. LLM serving and evaluation have become part of the ML engineer\'s job rather than a replacement for it.'
    }
  ],
  related: [
    { name: 'Data Scientist roadmap', url: '/roadmaps/data-scientist' },
    { name: 'Generative AI Engineer roadmap', url: '/roadmaps/genai-developer' },
    { name: '30 data science interview questions', url: '/learn/30-data-science-interview-questions-2026-faang' },
    { name: 'System design interview patterns', url: '/learn/system-design-interview-patterns' }
  ],
  relatedTools: ['codePlayground', 'codeExplainer', 'csvVisualizer'],
  meta: {
    keywords: 'ml engineer roadmap, machine learning engineer roadmap 2026, mlops roadmap, ai ml engineer roadmap',
    ogImage: '/images/roadmaps/ml-engineer-roadmap.webp'
  }
};
