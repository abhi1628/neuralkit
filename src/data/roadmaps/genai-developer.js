// src/data/roadmaps/genai-developer.js
// Field guide: see the comment at the top of agenticai-developer.js. Resource links were checked on 18 Dec 2026.

export const genaiDeveloperRoadmap = {
  slug: 'genai-developer',
  title: 'Generative AI Engineer Roadmap 2026',
  seoTitle: 'Generative AI Roadmap 2026: LLMs, RAG & Fine-Tuning',
  description: 'A step-by-step generative AI roadmap: how LLMs work, prompting, RAG, fine-tuning, image and multimodal models, and deployment, with time estimates, free resources and a project for each phase.',
  seoDescription: 'Generative AI engineer roadmap for 2026: 9 phases from Python to deployed LLM apps, covering RAG and fine-tuning, with free resources and projects.',
  shortDesc: 'Build apps with LLMs and other generative models',
  icon: '✨',
  category: 'Career',
  updated: '2026-12-18',
  image: '/images/roadmaps/genai-developer.webp',
  imageAlt: 'Generative AI engineer roadmap overview, from foundations to production deployment',
  estimatedHours: 260,
  difficulty: 'Intermediate',
  intro: [
    'A generative AI engineer builds products on top of models that create text, images and audio. Most of the work is not training giant models. It is choosing the right model, giving it the right context, adapting it when prompting is not enough, and running it reliably at a sensible cost.',
    'The plan assumes about 10 hours a week, which is roughly six months from basic Python. Each phase ends with a project you can show. If you mainly want to build agents that use tools and take actions, do Phases 1 to 5 here and then continue with the Agentic AI roadmap.',
  ],
  audience: 'Students and developers who want to build LLM-powered apps and understand the models well enough to fine-tune and evaluate them.',
  prerequisites: 'Basic Python and school-level maths.',
  leftOut: 'Operating systems, computer networks and information theory, which earlier versions of this roadmap listed but you will not use day to day; training large models from scratch; and older agent experiments such as AutoGPT and BabyAGI.',
  phases: [
    {
      title: 'Phase 1: Python and data basics',
      icon: '🐍',
      phaseId: 'python-data',
      duration: '3 weeks',
      why: 'Every generative AI project starts with preparing data and ends with Python code that calls a model. You need to be fast and comfortable here before anything else.',
      topics: [
        { id: 'advanced-python', name: 'Python: classes, type hints, virtual environments, basic async' },
        { id: 'data-handling', name: 'NumPy and pandas for cleaning text and tabular data' },
        { id: 'programming', name: 'Git and GitHub; working in Jupyter and Google Colab' }
      ],
      project: 'Clean a dataset of 1,000 product reviews: remove duplicates and empty rows, detect the language, and save a tidy file ready for training or retrieval.',
      resources: [
        { name: "Harvard CS50's Python course (free)", url: 'https://cs50.harvard.edu/python/' },
        { name: 'Kaggle Learn: pandas', url: 'https://www.kaggle.com/learn/pandas' },
        { name: 'ZeroAPI: Python Unlocked tutorial series', url: '/tutorials/python-unlocked' }
      ]
    },
    {
      title: 'Phase 2: ML and deep learning essentials',
      icon: '🧠',
      phaseId: 'dl-fundamentals',
      duration: '4 weeks',
      why: 'You will not train GPT from scratch, but fine-tuning a model, reading a training log or a model card all assume you know what loss, epochs and overfitting mean.',
      topics: [
        { id: 'supervised-unsupervised', name: 'ML basics: training and test data, overfitting, evaluation metrics' },
        { id: 'neural-networks', name: 'Neural networks and backpropagation: the intuition and the code' },
        { id: 'dl-frameworks', name: 'PyTorch: tensors, training loops and using a GPU in Colab' }
      ],
      project: 'Train a small text classifier in PyTorch (for example, spam or not spam) and plot training and validation loss to spot overfitting.',
      resources: [
        { name: '3Blue1Brown: neural networks (visual series)', url: 'https://www.3blue1brown.com/topics/neural-networks' },
        { name: 'Practical Deep Learning for Coders (fast.ai, free)', url: 'https://course.fast.ai/' },
        { name: 'PyTorch tutorials', url: 'https://pytorch.org/tutorials/' },
        { name: 'ZeroAPI: ML Foundations tutorial series', url: '/tutorials/ml-foundations' }
      ]
    },
    {
      title: 'Phase 3: How LLMs work',
      icon: '🔬',
      phaseId: 'llm-fundamentals',
      duration: '3 weeks',
      why: 'Knowing how tokens, attention and training stages work explains most of the strange behaviour you will meet later: lost context, made-up facts, and why a chat model answers differently from a base model.',
      topics: [
        { id: 'what-is-llm', name: 'Tokenization and embeddings' },
        { id: 'attention', name: 'Attention and the Transformer architecture' },
        { id: 'pretraining', name: 'Pre-training, instruction tuning and preference tuning: how a base model becomes a chat model' }
      ],
      project: "Follow Karpathy's \"Let's build GPT\" and train a tiny character-level model on a text you choose, then write one paragraph on what each component does.",
      resources: [
        { name: 'The Illustrated Transformer (Jay Alammar)', url: 'https://jalammar.github.io/illustrated-transformer/' },
        { name: "Let's build GPT from scratch (Andrej Karpathy)", url: 'https://www.youtube.com/watch?v=kCc8FmEb1nY' },
        { name: 'Hugging Face LLM Course (free)', url: 'https://huggingface.co/learn/llm-course/chapter1/1' }
      ]
    },
    {
      title: 'Phase 4: LLM APIs and prompting',
      icon: '💬',
      phaseId: 'prompt-engineering',
      duration: '2 weeks',
      why: 'Prompting is the cheapest way to change what a model does, so it is always the first thing to try. Measuring prompts on a fixed test set is what makes it engineering rather than guesswork.',
      topics: [
        { id: 'prompting-basics', name: 'Calling LLM APIs: messages, streaming, temperature, cost per token' },
        { id: 'cot', name: 'Techniques: clear instructions, examples, step-by-step reasoning, structured JSON output' },
        { id: 'prompt-evaluation', name: 'Comparing prompts and models on a fixed set of test inputs' }
      ],
      project: 'A summarizer that returns validated JSON (title, three key points, sentiment). Compare two models on 20 inputs for quality and cost.',
      resources: [
        { name: 'Prompt engineering overview (Claude docs)', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
        { name: 'Prompt Engineering Guide', url: 'https://www.promptingguide.ai/' },
        { name: 'ZeroAPI: prompt architecture in 2026', url: '/learn/prompt-architecture-2026' },
        { name: 'ZeroAPI: why your LLM bill is high', url: '/learn/llm-bill-too-high-7-fixes' }
      ]
    },
    {
      title: 'Phase 5: Retrieval-augmented generation (RAG)',
      icon: '🔍',
      phaseId: 'rag',
      duration: '3 weeks',
      why: 'RAG is the most common pattern in real generative AI products: it lets a model answer from your documents and recent data, with sources, without retraining it.',
      topics: [
        { id: 'why-rag', name: 'Why RAG: embeddings and similarity search' },
        { id: 'vector-dbs', name: 'Vector stores: FAISS, Chroma or pgvector' },
        { id: 'similarity-search', name: 'Building the pipeline: chunking, retrieval, re-ranking and citations' },
        { id: 'rag-evaluation', name: 'Evaluating retrieval and answers (for example, with Ragas)' }
      ],
      project: 'A "chat with your textbook" app that cites page numbers. Write 30 questions and measure how often the right page is retrieved.',
      resources: [
        { name: 'Sentence Transformers (embedding models)', url: 'https://sbert.net/' },
        { name: 'Chroma documentation', url: 'https://docs.trychroma.com/' },
        { name: 'Ragas: evaluation library', url: 'https://docs.ragas.io/' }
      ]
    },
    {
      title: 'Phase 6: Fine-tuning and adaptation',
      icon: '🎛️',
      phaseId: 'finetuning',
      duration: '3 weeks',
      why: 'When prompting and retrieval cannot get a consistent style, format or behaviour, fine-tuning a small open model often can, and it can be cheaper to run than a large model.',
      topics: [
        { id: 'full-finetuning', name: 'When to fine-tune, and when prompting or RAG is the better choice' },
        { id: 'adapters', name: 'LoRA and QLoRA: parameter-efficient fine-tuning on a single GPU' },
        { id: 'data-prep', name: 'Preparing instruction datasets and evaluating the fine-tuned model' }
      ],
      project: 'Fine-tune a small open model (1–3 billion parameters) with QLoRA on Colab to answer in a fixed format, and compare it with the base model given a good prompt.',
      resources: [
        { name: 'Hugging Face PEFT documentation (LoRA)', url: 'https://huggingface.co/docs/peft' },
        { name: 'Unsloth fine-tuning guide', url: 'https://unsloth.ai/docs/get-started/fine-tuning-llms-guide' },
        { name: 'Hugging Face LLM Course (fine-tuning chapters)', url: 'https://huggingface.co/learn/llm-course/chapter1/1' }
      ]
    },
    {
      title: 'Phase 7: Images, audio and multimodal models',
      icon: '🖼️',
      phaseId: 'multimodal',
      duration: '2 weeks',
      why: 'Many useful products combine text with images or speech. You should know how text-to-image models work and how to use vision and speech models inside an app.',
      topics: [
        { id: 'image-gen', name: 'Diffusion models: how text-to-image works, using the Diffusers library' },
        { id: 'multimodal', name: 'Vision-language models, speech-to-text and text-to-speech in apps' }
      ],
      project: 'An app that takes a photo of handwritten notes, transcribes it with a vision model, and reads a short summary aloud.',
      resources: [
        { name: 'Hugging Face Diffusion Models Course (free)', url: 'https://huggingface.co/learn/diffusion-course' }
      ]
    },
    {
      title: 'Phase 8: Tool use and agents (introduction)',
      icon: '🤖',
      phaseId: 'agents',
      duration: '2 weeks',
      why: 'Giving a model tools lets it fetch fresh data and take actions. This phase covers the basics; the Agentic AI roadmap goes much deeper.',
      topics: [
        { id: 'what-are-agents', name: 'Tool calling and the agent loop' },
        { id: 'tool-use', name: 'When to use an agent and when a fixed workflow is better' }
      ],
      project: 'Add two tools, web search and a calculator, to your RAG app so it can answer questions that need recent data or arithmetic.',
      resources: [
        { name: 'Building effective agents (Anthropic)', url: 'https://www.anthropic.com/engineering/building-effective-agents' },
        { name: 'ZeroAPI: Agentic AI Developer roadmap', url: '/roadmaps/agenticai-developer' },
        { name: 'ZeroAPI: how agentic AI works, in simple Python', url: '/learn/how-agentic-ai-actually-works-simple-python' }
      ]
    },
    {
      title: 'Phase 9: Deploy, serve and monitor',
      icon: '🚀',
      phaseId: 'deployment-mlops',
      duration: '3 weeks',
      why: 'A model behind a slow, expensive or unsafe endpoint is not a product. Deployment is where cost, latency and safety become real constraints.',
      topics: [
        { id: 'vllm-tgi', name: 'Serving open models: Ollama on your laptop, vLLM on a GPU server' },
        { id: 'model-serving', name: 'APIs and demos: a FastAPI back end with a Gradio or Streamlit front end' },
        { id: 'monitoring-llm', name: 'Tracing, safety filters and protection against prompt injection' },
        { id: 'cost-optimization', name: 'Cost control: caching, smaller models for easy requests, rate limits' }
      ],
      project: 'Deploy your RAG app with a Gradio demo on Hugging Face Spaces, logging the cost and response time of every request.',
      resources: [
        { name: 'Ollama: run open models locally', url: 'https://ollama.com/' },
        { name: 'vLLM documentation', url: 'https://docs.vllm.ai/' },
        { name: 'Gradio quickstart', url: 'https://www.gradio.app/guides/quickstart' },
        { name: 'OWASP Top 10 for LLM applications', url: 'https://genai.owasp.org/llm-top-10/' }
      ]
    }
  ],
  dependencies: [
    { from: 'programming', to: 'advanced-python', label: 'helps with' },
    { from: 'advanced-python', to: 'data-handling', label: 'required for' },
    { from: 'data-handling', to: 'supervised-unsupervised', label: 'required for' },
    { from: 'supervised-unsupervised', to: 'neural-networks', label: 'required for' },
    { from: 'neural-networks', to: 'dl-frameworks', label: 'required for' },
    { from: 'neural-networks', to: 'what-is-llm', label: 'required for' },
    { from: 'what-is-llm', to: 'attention', label: 'required for' },
    { from: 'attention', to: 'pretraining', label: 'required for' },
    { from: 'what-is-llm', to: 'prompting-basics', label: 'required for' },
    { from: 'prompting-basics', to: 'cot', label: 'required for' },
    { from: 'cot', to: 'prompt-evaluation', label: 'required for' },
    { from: 'what-is-llm', to: 'why-rag', label: 'required for' },
    { from: 'why-rag', to: 'vector-dbs', label: 'required for' },
    { from: 'vector-dbs', to: 'similarity-search', label: 'required for' },
    { from: 'similarity-search', to: 'rag-evaluation', label: 'required for' },
    { from: 'prompt-evaluation', to: 'rag-evaluation', label: 'helps with' },
    { from: 'pretraining', to: 'full-finetuning', label: 'required for' },
    { from: 'dl-frameworks', to: 'adapters', label: 'required for' },
    { from: 'full-finetuning', to: 'adapters', label: 'required for' },
    { from: 'adapters', to: 'data-prep', label: 'required for' },
    { from: 'dl-frameworks', to: 'image-gen', label: 'required for' },
    { from: 'image-gen', to: 'multimodal', label: 'helps with' },
    { from: 'cot', to: 'what-are-agents', label: 'required for' },
    { from: 'what-are-agents', to: 'tool-use', label: 'required for' },
    { from: 'similarity-search', to: 'model-serving', label: 'required for' },
    { from: 'model-serving', to: 'vllm-tgi', label: 'helps with' },
    { from: 'model-serving', to: 'monitoring-llm', label: 'required for' },
    { from: 'monitoring-llm', to: 'cost-optimization', label: 'helps with' }
  ],
  assessment: [
    {
      id: 'knows-python',
      question: 'Are you comfortable with Python classes, virtual environments and pandas?',
      topicId: 'advanced-python',
      phaseId: 'python-data',
      skipIfYes: ['programming', 'advanced-python', 'data-handling'],
      estimatedHoursSaved: 30
    },
    {
      id: 'knows-deep-learning',
      question: 'Have you trained a neural network in PyTorch or TensorFlow?',
      topicId: 'neural-networks',
      phaseId: 'dl-fundamentals',
      skipIfYes: ['supervised-unsupervised', 'neural-networks', 'dl-frameworks'],
      estimatedHoursSaved: 40
    },
    {
      id: 'knows-llm-apis',
      question: 'Have you built an app that calls an LLM API and checks its output?',
      topicId: 'prompting-basics',
      phaseId: 'prompt-engineering',
      skipIfYes: ['prompting-basics', 'cot', 'prompt-evaluation'],
      estimatedHoursSaved: 20
    },
    {
      id: 'knows-rag',
      question: 'Have you built a RAG system with embeddings and a vector store?',
      topicId: 'why-rag',
      phaseId: 'rag',
      skipIfYes: ['why-rag', 'vector-dbs', 'similarity-search'],
      estimatedHoursSaved: 25
    }
  ],
  faq: [
    {
      q: 'Should I follow this roadmap or the Agentic AI roadmap?',
      a: 'This roadmap covers the whole generative AI stack: how models work, RAG, fine-tuning, image and speech models, and deployment. The Agentic AI roadmap goes deeper into one part of it: agents that use tools and take actions. If you are unsure, start here.'
    },
    {
      q: 'Do I need a GPU to learn generative AI?',
      a: 'Not for most of it. Model APIs and the free GPU in Google Colab cover the projects on this page. You only need a stronger GPU to fine-tune larger models, and renting one by the hour is usually cheaper than buying.'
    },
    {
      q: 'Do I need machine learning and maths first?',
      a: 'Only the basics in Phase 2: what training, loss and overfitting mean. You can build simple RAG apps without them, but fine-tuning and evaluation will be hard to follow.'
    },
    {
      q: 'Fine-tuning or RAG: which should I use?',
      a: 'Use RAG when the model needs facts it does not have, such as your documents or recent data. Use fine-tuning when you need a consistent style, format or behaviour that prompting cannot achieve reliably. Try prompting first, then RAG, and fine-tune last.'
    },
    {
      q: 'Which LLM should I start with?',
      a: 'Any well-documented API with a free tier, plus one small open model run locally through Ollama. Being able to switch between models is more useful than mastering one.'
    },
    {
      q: 'How long does this roadmap take?',
      a: 'About six months at 10 hours a week from basic Python. If you already know deep learning basics, skip Phase 2 and you can finish in about four months.'
    }
  ],
  related: [
    { name: 'Agentic AI Developer roadmap', url: '/roadmaps/agenticai-developer' },
    { name: 'ML Engineer roadmap', url: '/roadmaps/ml-engineer' },
    { name: 'Model swapping in AI engineering', url: '/learn/model-swapping-ai-engineering-2026' },
    { name: 'AI coding assistants in 2026', url: '/learn/ai-coding-assistants-2026' }
  ],
  relatedTools: ['codePlayground', 'documentSummarizer', 'researchSummarizer'],
  meta: {
    keywords: 'generative ai roadmap, gen ai roadmap 2026, generative ai engineer roadmap, llm engineer roadmap, rag, fine-tuning',
    ogImage: '/images/roadmaps/genai-developer.webp'
  }
};
