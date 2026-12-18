// src/data/roadmaps/devops-engineer.js
// Field guide: see the comment at the top of agenticai-developer.js. Resource links were checked on 18 Dec 2026.

export const devopsEngineerRoadmap = {
  slug: 'devops-engineer',
  title: 'DevOps Engineer Roadmap 2026',
  seoTitle: 'DevOps Roadmap 2026: Linux, Docker, Kubernetes & Cloud',
  description: 'A step-by-step DevOps roadmap: Linux, networking, Git, CI/CD, Docker, cloud, infrastructure as code, Kubernetes and monitoring, with time estimates, free resources and a project for every phase.',
  seoDescription: 'DevOps engineer roadmap for 2026: 9 phases from Linux and networking to Kubernetes, Terraform and monitoring, with timelines, free resources and projects.',
  shortDesc: 'Build, ship and run software',
  icon: '⚙️',
  category: 'Career',
  updated: '2026-12-18',
  image: '/images/roadmaps/devops-engineer-roadmap.webp',
  imageAlt: 'DevOps engineer roadmap overview, from operating system basics to cloud architecture',
  estimatedHours: 300,
  difficulty: 'Intermediate',
  intro: [
    'A DevOps engineer makes it fast and safe to ship software: automated builds and tests, repeatable infrastructure, and monitoring that catches problems before users do. The job is less about any single tool and more about removing manual, error-prone steps.',
    'The plan assumes about 10 hours a week, which is roughly seven to eight months. The order matters: Linux and networking first, then containers, then cloud and Kubernetes. Skipping the foundations is the most common reason people struggle with Kubernetes later.',
  ],
  audience: 'CS and IT students, system administrators and developers who want to own deployment and infrastructure.',
  prerequisites: 'Basic programming in any language and comfort installing software. A laptop that can run Docker helps.',
  leftOut: 'Service meshes, multiple CI tools and deep multi-cloud coverage. They matter in large companies but are not needed to get started; learn one tool per job well first.',
  phases: [
    {
      title: 'Phase 1: Linux and the command line',
      icon: '🐧',
      phaseId: 'linux',
      duration: '4 weeks',
      why: 'Almost every server, container and CI runner you touch runs Linux. You will spend your days in a terminal, so files, permissions, processes and logs must feel natural.',
      topics: [
        { id: 'linux-admin', name: 'Files, permissions, users, processes and services (systemd)' },
        { id: 'monitoring-basics', name: 'Reading logs and checking resources: top, df, free, journalctl' },
        { id: 'package-mgmt', name: 'Package managers and SSH' }
      ],
      project: 'Set up a Linux virtual machine or a free cloud instance, create users with the right permissions, install Nginx as a service, and harden SSH (key-only login).',
      resources: [
        { name: 'Linux Journey (free)', url: 'https://labex.io/linuxjourney' },
        { name: 'The Linux Command Line (free book)', url: 'https://linuxcommand.org/tlcl.php' }
      ]
    },
    {
      title: 'Phase 2: Networking basics',
      icon: '🌐',
      phaseId: 'networking',
      duration: '2 weeks',
      why: 'When something "does not work", the cause is very often networking: DNS, ports, firewalls or TLS. You need to know how a request travels from a browser to your server.',
      topics: [
        { id: 'os-networking', name: 'IP addresses, ports, TCP vs UDP, DNS and HTTP/HTTPS' },
        { id: 'net-tools', name: 'Load balancers, reverse proxies, TLS certificates; curl, dig and ss for debugging' }
      ],
      project: 'Point a domain (or a free subdomain) at your server, put Nginx in front of a small app as a reverse proxy, and add a free TLS certificate.',
      resources: [
        { name: 'MDN Learn web development (how the web works)', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development' },
        { name: 'ZeroAPI: network timeouts and hangs', url: '/learn/network-code-timeouts-and-hangs' }
      ]
    },
    {
      title: 'Phase 3: Scripting and Git',
      icon: '💻',
      phaseId: 'scripting',
      duration: '3 weeks',
      why: 'Automation is the core of DevOps. Bash handles quick glue tasks, Python handles anything larger, and Git is where every script, config and pipeline lives.',
      topics: [
        { id: 'python-bash', name: 'Bash scripting, and Python for automation (files, APIs, JSON)' },
        { id: 'git-essentials', name: 'Git: branches, merges, pull requests, resolving conflicts' }
      ],
      project: 'Write a script that backs up a folder, uploads it to cloud storage, keeps only the last seven copies and sends you a message if anything fails. Keep it in a Git repository.',
      resources: [
        { name: 'Pro Git (free book)', url: 'https://git-scm.com/book/en/v2' },
        { name: 'Automate the Boring Stuff with Python (free)', url: 'https://automatetheboringstuff.com/' },
        { name: 'ZeroAPI: Git and GitHub for your first job', url: '/learn/git-github-first-job' }
      ]
    },
    {
      title: 'Phase 4: Containers with Docker',
      icon: '🐳',
      phaseId: 'containers',
      duration: '3 weeks',
      why: 'Containers package an app with everything it needs, so it runs the same on a laptop and in production. Docker is the entry point to almost every modern deployment.',
      topics: [
        { id: 'docker', name: 'Dockerfiles, images, layers and multi-stage builds' },
        { id: 'container-concepts', name: 'Volumes, networks, environment variables, Docker Compose and registries' }
      ],
      project: 'Containerise a web app with a database using Docker Compose. Keep the image under 200 MB and make sure the data survives a restart.',
      resources: [
        { name: 'Docker: get started', url: 'https://docs.docker.com/get-started/' },
        { name: 'ZeroAPI: Docker and Kubernetes mistakes in production', url: '/learn/docker-kubernetes-production-mistakes' }
      ]
    },
    {
      title: 'Phase 5: CI/CD',
      icon: '🔀',
      phaseId: 'ci-cd',
      duration: '3 weeks',
      why: 'Continuous integration and delivery mean every change is built, tested and deployed the same way, automatically. It is the most visible part of a DevOps engineer\'s work.',
      topics: [
        { id: 'ci-basics', name: 'Pipelines in GitHub Actions: build, test, lint and publish an image' },
        { id: 'cd-strategies', name: 'Deploying automatically; rolling, blue-green and canary releases; rollbacks' }
      ],
      project: 'Add a GitHub Actions pipeline to your Phase 4 app that runs tests on every pull request and deploys to your server when changes are merged.',
      resources: [
        { name: 'GitHub Actions documentation', url: 'https://docs.github.com/en/actions' }
      ]
    },
    {
      title: 'Phase 6: One cloud platform',
      icon: '☁️',
      phaseId: 'cloud',
      duration: '4 weeks',
      why: 'Most companies run on a public cloud. Learn one well, starting with identity and networking, because that is where most security and cost mistakes happen.',
      topics: [
        { id: 'aws-core', name: 'Core services on one cloud: compute, storage, managed databases' },
        { id: 'cloud-iam-network', name: 'Identity and access (IAM), virtual networks, security groups' },
        { id: 'cloud-cost', name: 'Cost basics: budgets, alerts and shutting down what you do not use' }
      ],
      project: 'Deploy your containerised app on a managed cloud service with a managed database, using least-privilege IAM roles and a budget alert.',
      resources: [
        { name: 'AWS: getting started resources', url: 'https://aws.amazon.com/getting-started/' },
        { name: 'ZeroAPI: cloud security, IAM, SSRF and CORS', url: '/learn/cloud-security-iam-ssrf-cors' }
      ]
    },
    {
      title: 'Phase 7: Infrastructure as code',
      icon: '🏗️',
      phaseId: 'iac',
      duration: '3 weeks',
      why: 'Clicking around a cloud console cannot be reviewed, repeated or undone. Infrastructure as code turns servers and networks into files you can version, review and recreate.',
      topics: [
        { id: 'iac-tools', name: 'Terraform: providers, resources, variables and modules' },
        { id: 'iac-concepts', name: 'State, plan before apply, and configuration management with Ansible' }
      ],
      project: 'Recreate your Phase 6 setup entirely in Terraform, destroy it and rebuild it from scratch with one command.',
      resources: [
        { name: 'Terraform tutorials (HashiCorp)', url: 'https://developer.hashicorp.com/terraform/tutorials' },
        { name: 'Ansible documentation', url: 'https://docs.ansible.com/' }
      ]
    },
    {
      title: 'Phase 8: Kubernetes',
      icon: '☸️',
      phaseId: 'orchestration',
      duration: '5 weeks',
      why: 'Kubernetes runs containers across many machines, restarting and scaling them automatically. Many DevOps job descriptions ask for it, but it only makes sense once Docker and networking are solid.',
      topics: [
        { id: 'kubernetes', name: 'Pods, Deployments, Services and Ingress' },
        { id: 'k8s-config', name: 'ConfigMaps, Secrets, resource limits, health checks and autoscaling' },
        { id: 'helm', name: 'Packaging applications with Helm' }
      ],
      project: 'Run your app on a local cluster (kind or minikube) with two replicas, health checks and an Ingress; then kill a pod and watch Kubernetes replace it.',
      resources: [
        { name: 'Kubernetes basics tutorial', url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/' }
      ]
    },
    {
      title: 'Phase 9: Monitoring, logging and security',
      icon: '🔒',
      phaseId: 'monitoring-security',
      duration: '3 weeks',
      why: 'You cannot fix what you cannot see. Metrics, logs and alerts tell you when something breaks and why, and basic security practice keeps secrets and systems safe.',
      topics: [
        { id: 'monitoring-tools', name: 'Metrics and alerts with Prometheus and Grafana' },
        { id: 'logging', name: 'Centralised logging and reading logs during an incident' },
        { id: 'security', name: 'Secrets management, image scanning and least-privilege access' }
      ],
      project: 'Add Prometheus and Grafana to your cluster, build a dashboard for error rate and latency, and set an alert that fires when errors spike.',
      resources: [
        { name: 'Prometheus: overview', url: 'https://prometheus.io/docs/introduction/overview/' },
        { name: 'ZeroAPI: caching, retries and rate limits', url: '/learn/resilience-caching-retries-rate-limits' }
      ]
    }
  ],
  dependencies: [
    { from: 'linux-admin', to: 'monitoring-basics', label: 'required for' },
    { from: 'linux-admin', to: 'package-mgmt', label: 'helps with' },
    { from: 'linux-admin', to: 'python-bash', label: 'required for' },
    { from: 'os-networking', to: 'net-tools', label: 'required for' },
    { from: 'python-bash', to: 'git-essentials', label: 'helps with' },
    { from: 'linux-admin', to: 'docker', label: 'required for' },
    { from: 'docker', to: 'container-concepts', label: 'required for' },
    { from: 'net-tools', to: 'container-concepts', label: 'helps with' },
    { from: 'git-essentials', to: 'ci-basics', label: 'required for' },
    { from: 'docker', to: 'ci-basics', label: 'required for' },
    { from: 'ci-basics', to: 'cd-strategies', label: 'required for' },
    { from: 'container-concepts', to: 'aws-core', label: 'required for' },
    { from: 'os-networking', to: 'cloud-iam-network', label: 'required for' },
    { from: 'aws-core', to: 'cloud-cost', label: 'helps with' },
    { from: 'aws-core', to: 'iac-tools', label: 'required for' },
    { from: 'iac-tools', to: 'iac-concepts', label: 'required for' },
    { from: 'container-concepts', to: 'kubernetes', label: 'required for' },
    { from: 'kubernetes', to: 'k8s-config', label: 'required for' },
    { from: 'k8s-config', to: 'helm', label: 'helps with' },
    { from: 'kubernetes', to: 'monitoring-tools', label: 'helps with' },
    { from: 'monitoring-basics', to: 'logging', label: 'helps with' },
    { from: 'cloud-iam-network', to: 'security', label: 'required for' }
  ],
  assessment: [
    {
      id: 'knows-linux',
      question: 'Are you comfortable with the Linux command line, permissions and services?',
      topicId: 'linux-admin',
      phaseId: 'linux',
      skipIfYes: ['linux-admin', 'monitoring-basics', 'package-mgmt'],
      estimatedHoursSaved: 35
    },
    {
      id: 'knows-git',
      question: 'Do you use Git branches and pull requests, and can you write Bash or Python scripts?',
      topicId: 'git-essentials',
      phaseId: 'scripting',
      skipIfYes: ['python-bash', 'git-essentials'],
      estimatedHoursSaved: 25
    },
    {
      id: 'knows-docker',
      question: 'Have you containerised an app with a Dockerfile and Docker Compose?',
      topicId: 'docker',
      phaseId: 'containers',
      skipIfYes: ['docker', 'container-concepts'],
      estimatedHoursSaved: 25
    },
    {
      id: 'knows-kubernetes',
      question: 'Have you deployed and debugged applications on Kubernetes?',
      topicId: 'kubernetes',
      phaseId: 'orchestration',
      skipIfYes: ['kubernetes', 'k8s-config', 'helm'],
      estimatedHoursSaved: 45
    }
  ],
  faq: [
    {
      q: 'Can a fresher get a DevOps job?',
      a: 'It is harder than for development roles, because DevOps work assumes you understand how software is built and run. Many people start as developers, support or system administrators and move into DevOps. A portfolio of deployed, automated projects helps a lot.'
    },
    {
      q: 'How long does it take to learn DevOps?',
      a: 'About seven to eight months at 10 hours a week, starting from basic programming. Linux and networking take the longest to feel natural, and they make everything after them easier.'
    },
    {
      q: 'Do DevOps engineers need to code?',
      a: 'Yes, though usually not large applications. You will write scripts, pipeline definitions, Terraform and small tools, and you need to read application code well enough to debug build and deployment problems.'
    },
    {
      q: 'AWS, Azure or Google Cloud?',
      a: 'Start with the one most common in job postings near you, which is often AWS. The concepts of compute, storage, identity and networking carry over, so a second cloud is much quicker to learn.'
    },
    {
      q: 'Should I learn Kubernetes first?',
      a: 'No. Kubernetes builds on Linux, networking and Docker. Learning it first usually means copying YAML without understanding why things break.'
    },
    {
      q: 'Are certifications worth it?',
      a: 'An entry-level cloud certificate can help you get noticed and gives your learning a structure. Hands-on projects with real pipelines and infrastructure code matter more in interviews.'
    }
  ],
  related: [
    { name: 'Docker and Kubernetes mistakes in production', url: '/learn/docker-kubernetes-production-mistakes' },
    { name: 'Cloud security: IAM, SSRF and CORS', url: '/learn/cloud-security-iam-ssrf-cors' },
    { name: 'SDE roadmap', url: '/roadmaps/sde' },
    { name: 'System design interview patterns', url: '/learn/system-design-interview-patterns' }
  ],
  relatedTools: ['codePlayground', 'codeExplainer', 'mockInterview'],
  meta: {
    keywords: 'devops roadmap 2026, devops engineer roadmap, learn devops, docker kubernetes terraform',
    ogImage: '/images/roadmaps/devops-engineer-roadmap.webp'
  }
};
