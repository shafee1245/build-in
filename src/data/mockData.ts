import { CareerRole, SkillCategory, FutureJob, AITool, MarketInsight } from '../types';

export const mockCareerRoles: CareerRole[] = [
  {
    id: 'ai-ml-integration-engineer',
    name: 'AI/ML Integration Specialist',
    title: 'AI/ML Integration Specialist',
    category: 'data-ai',
    icon: 'Brain',
    description: 'Bridges the gap between raw machine learning research and functional application code. They architect API microservices, optimize LLM token limits, and weave smart models directly into front-end workflows.',
    salaryRange: { min: '$115,000', max: '$180,000', median: '$145,000' },
    demandLevel: 'Very High',
    futureRelevance: 98,
    aiImpact: {
      automationRisk: 15,
      augmentationPotential: 90,
      brief: 'Minimal automation risk since this job directly choreographs AI deployment. AI assists with standard boilerplate pipeline setups, freeing designers to focus on customized prompt routing, agent logic, and guardrails.',
      affectedTasks: [
        'API endpoint scaffolding',
        'Standard test suite creation',
        'Raw dataset formatting'
      ],
      aiSkillsRequired: [
        'Context length fine-tuning',
        'Prompt optimization',
        'Semantic search chunking strategies',
        'AI Guardrails (LlamaGuard, NeMo)'
      ]
    },
    entryReadiness: {
      difficulty: 'Intermediate',
      monthsNeeded: 6,
      prerequisites: ['Python basics', 'Understanding of REST APIs', 'Web foundations']
    },
    coreSkills: [
      'Neural API Integrations',
      'Vector Database Schemas',
      'Node.js & Python Services',
      'TypeScript',
      'System Architecture'
    ],
    futureSkills: [
      'AI Agent Protocols',
      'Multi-modal Vector Pipelines',
      'Autonomous Guardrails'
    ],
    basicTools: [
      'OpenAI SDK / Gemini SDK',
      'LangChain',
      'Pinecone / ChromaDB',
      'FastAPI',
      'Docker'
    ],
    roadmaps: {
      title: 'AI Integration Specialist Catalyst',
      duration: '6 Months Full Career Hack',
      steps: [
        {
          phase: 'Phase 1',
          title: 'Advanced API and Microservices Master',
          topics: ['Asynchronous Python', 'FastAPI & Express', 'OAuth & Middleware', 'JSON Validation'],
          resourceSuggestion: 'FastAPI Official Guides and Async Deep Dives'
        },
        {
          phase: 'Phase 2',
          title: 'Information Retrieval & Vector Databases',
          topics: ['Embedding Concepts', 'Semantic Search', 'Pinecone Schema Design', 'Cosine Similarity algorithms'],
          resourceSuggestion: 'Pinecone Academy and HuggingFace NLP Courses'
        },
        {
          phase: 'Phase 3',
          title: 'Orchestration & Agentic Architectures',
          topics: ['LangChain / LangGraph foundations', 'Model memory management', 'Structured output validation', 'Guardrail patterns'],
          resourceSuggestion: 'DeepLearning.AI Agentic Workflows Short Courses'
        }
      ]
    }
  },
  {
    id: 'frontend-ux-engineer',
    name: 'Frontend UX Engineer',
    title: 'Frontend UX Engineer',
    category: 'engineering',
    icon: 'Layout',
    description: 'Blends beautiful aesthetic structures with complex web application logic. They are responsible for performance optimization, sensory interfaces, accessible layouts, and immersive interactions.',
    salaryRange: { min: '$90,000', max: '$155,000', median: '$120,000' },
    demandLevel: 'High',
    futureRelevance: 88,
    aiImpact: {
      automationRisk: 40,
      augmentationPotential: 75,
      brief: 'Generative tools accelerate CSS coding and layout drafting, but high-end UX design, sensory flow, and complex app architecture require deep empathetic human intelligence.',
      affectedTasks: [
        'Boilerplate component structure',
        'Standard styling setup',
        'Basic interaction prototypes'
      ],
      aiSkillsRequired: [
        'AI Design System Translation',
        'Component Generation Prompting',
        'Dynamic Theme Engineering'
      ]
    },
    entryReadiness: {
      difficulty: 'Entry',
      monthsNeeded: 4,
      prerequisites: ['HTML/CSS basic familiarity', 'Basic Javascript', 'Logical thinking']
    },
    coreSkills: [
      'React & Vite',
      'Tailwind CSS & Animations',
      'TypeScript Foundations',
      'Performance Auditing',
      'Accessability (WCAG)'
    ],
    futureSkills: [
      'AI-driven Personalization',
      'Generative Layout Engines',
      'Spatial UX (AR/VR Web)'
    ],
    basicTools: [
      'Vite / Next.js',
      'Framer Motion',
      'Figma Developer API',
      'Tailwind CSS',
      'ESLint & Testing Library'
    ],
    roadmaps: {
      title: 'Modern Frontend Excellence',
      duration: '4 Months Accelerator',
      steps: [
        {
          phase: 'Phase 1',
          title: 'The Modern Ecosystem Foundations',
          topics: ['Modern Javascript ES6+', 'React Hooks deeply', 'Component Lifecycles', 'State management models'],
          resourceSuggestion: 'React.dev and Frontend Masters'
        },
        {
          phase: 'Phase 2',
          title: 'Advanced Styling & System Design',
          topics: ['Tailwind CSS paradigms', 'Theme generation with CSS variables', 'Framer Motion micro-interactions'],
          resourceSuggestion: 'Tailwind CSS Docs & Motion/React guide'
        },
        {
          phase: 'Phase 3',
          title: 'Accessibility & High Performance',
          topics: ['ARIA landmarks', 'Keyboard navigating logic', 'Bundle optimization', 'Dynamic code-splitting'],
          resourceSuggestion: 'A11y Project Guides & Chrome DevTools Performance courses'
        }
      ]
    }
  },
  {
    id: 'cloud-security-architect',
    name: 'Cloud Security Architect',
    title: 'Cloud Security Architect',
    category: 'security',
    icon: 'Shield',
    description: 'Secures high-density cloud networks against complex zero-day threats. They specialize in IAM privileges, automated compliance testing, multi-tenant segmentation, and AI-driven predictive security operations.',
    salaryRange: { min: '$130,000', max: '$210,000', median: '$165,000' },
    demandLevel: 'Very High',
    futureRelevance: 95,
    aiImpact: {
      automationRisk: 10,
      augmentationPotential: 85,
      brief: 'AI is highly effective at real-time telemetry analysis and identifying historical attack patterns, but deep tactical posture modeling, system engineering, and compliance negotiation require human domain architects.',
      affectedTasks: [
        'Automated log auditing',
        'Standard dependency scanning',
        'Firewall boilerplate generation'
      ],
      aiSkillsRequired: [
        'Anomaly Engine Training',
        'AI Audit Logs Analysis',
        'Defensive Prompting Guardrails'
      ]
    },
    entryReadiness: {
      difficulty: 'Advanced',
      monthsNeeded: 9,
      prerequisites: ['Networking fundamentals', 'Linux command line', 'Basic Python or Go']
    },
    coreSkills: [
      'Cloud Architecture (AWS/GCP)',
      'IAM Policies Security',
      'Kubernetes Orchestration',
      'Zero-Trust Network Design',
      'Infrastucture as Code (IaC)'
    ],
    futureSkills: [
      'AI Threat Vector Defense',
      'Quantum-Resistant Cryptography',
      'Continuous Compliance Botnetting'
    ],
    basicTools: [
      'Terraform',
      'AWS GuardDuty / GCP Chronicle',
      'Snyk / Trivy Security',
      'Wireshark / nmap',
      'Kubernetes (K8s)'
    ],
    roadmaps: {
      title: 'Zero-Trust Cloud Commander',
      duration: '9 Months Intensive Roadmap',
      steps: [
        {
          phase: 'Phase 1',
          title: 'Systems & Network Hardening',
          topics: ['TCP/IP Deep Dive', 'Linux Kernel Privileges', 'SSH Keys & Firewalls', 'Docker Container Isolation'],
          resourceSuggestion: 'Unix Security Handbooks and Linux Foundation'
        },
        {
          phase: 'Phase 2',
          title: 'Infrastructure as Code Security',
          topics: ['Terraform secure state', 'IAM Principle of Least Privilege', 'Cloud API audit logging', 'Secrets Management (Vault)'],
          resourceSuggestion: 'HashiCorp Security Best Practices'
        },
        {
          phase: 'Phase 3',
          title: 'Threat Modeling & Response Orchestration',
          topics: ['Automated scanning pipelines', 'SIEM dashboards', 'Incident response runbooks', 'AI-driven network isolation'],
          resourceSuggestion: 'Google Cloud Security Blueprints and AWS Security Whitepapers'
        }
      ]
    }
  },
  {
    id: 'product-prompt-strategist',
    name: 'Product & Prompt Architect',
    title: 'Product & Prompt Architect',
    category: 'product-design',
    icon: 'Sparkles',
    description: 'Operates at the intersection of product vision and generative model architecture. They design customer-facing prompts, orchestrate agentic decision trees, and balance generative quality, safety, and latency.',
    salaryRange: { min: '$100,000', max: '$160,000', median: '$130,000' },
    demandLevel: 'High',
    futureRelevance: 90,
    aiImpact: {
      automationRisk: 25,
      augmentationPotential: 95,
      brief: 'This role leverages AI extensively to pressure-test prompts and iterate on content variations, but human alignment, commercial goals, and emotional intelligence remains fully human-centered.',
      affectedTasks: [
        'Alternative option phrasing',
        'Basic keyword research',
        'Generic presentation formatting'
      ],
      aiSkillsRequired: [
        'Few-shot Context Structuring',
        'JSON Output Forcing Strategies',
        'LLM Benchmarking & Prompt Regression'
      ]
    },
    entryReadiness: {
      difficulty: 'Entry',
      monthsNeeded: 3,
      prerequisites: ['Strong analytical thinking', 'Clear written communication', 'Basic web concepts']
    },
    coreSkills: [
      'Prompt Engineering',
      'AI-UX Flow Orchestration',
      'Structured Output Design',
      'Latency/Cost Auditing',
      'A/B Experiment Tuning'
    ],
    futureSkills: [
      'Multi-Agent System Orchestration',
      'Generative Personalization Maps',
      'Federated Small Model Governance'
    ],
    basicTools: [
      'PromptFoo (Benchmarking)',
      'LangSmith',
      'Gemini Developer Console',
      'Vercel Stream',
      'Weights & Biases'
    ],
    roadmaps: {
      title: 'Generative Product Architect Strategy',
      duration: '3 Months Accelerated Journey',
      steps: [
        {
          phase: 'Phase 1',
          title: 'Core generative mechanics',
          topics: ['Tokenization properties', 'System instructions', 'Temperature & Top-K controls', 'JSON forcing frameworks'],
          resourceSuggestion: 'PromptingGuide.ai and Cohere/Google GenAI Learning Paths'
        },
        {
          phase: 'Phase 2',
          title: 'Testing & Prompt Regression Databases',
          topics: ['Assertion-based testing', 'PromptFoo benchmark suites', 'Latencies and pricing matrix checks'],
          resourceSuggestion: 'Promptfoo open-source user guides'
        },
        {
          phase: 'Phase 3',
          title: 'Generative Human-in-the-Loop design',
          topics: ['Implicit user context feeding', 'Streaming responses visual UX', 'Graceful fallback configurations'],
          resourceSuggestion: 'Google People + AI Research (PAIR) guidelines'
        }
      ]
    }
  },
  {
    id: 'data-analytics-lead',
    name: 'Data Analytics Lead',
    title: 'Data Analytics Lead',
    category: 'data-ai',
    icon: 'Database',
    description: 'Constructs company-wide intelligence databases, cleans dirty real-world sensor logs, and builds high-speed data dashboards that translate operational metric streams into absolute strategic business clarity.',
    salaryRange: { min: '$95,000', max: '$160,000', median: '$125,000' },
    demandLevel: 'High',
    futureRelevance: 85,
    aiImpact: {
      automationRisk: 35,
      augmentationPotential: 80,
      brief: 'Simple SQL compilation and chart-rendering are strongly supported by generative models, but designing reliable enterprise semantic layers, context correlation, and strategic narrative-making remain critical human lead tasks.',
      affectedTasks: [
        'Boilerplate SQL scripting',
        'Standard spreadsheet math formulas',
        'Simple plot rendering'
      ],
      aiSkillsRequired: [
        'Automated Schema Generation',
        'AI Data Cleansing Pipelines',
        'Predictive Trend Prompting'
      ]
    },
    entryReadiness: {
      difficulty: 'Intermediate',
      monthsNeeded: 5,
      prerequisites: ['Solid SQL familiarity', 'High school level statistics', 'Logical sorting']
    },
    coreSkills: [
      'Advanced SQL & dbt',
      'Data Modeling Structures',
      'Python Data Analytics (pandas)',
      'Visualization Theory',
      'Stakeholder Framing'
    ],
    futureSkills: [
      'Generative Analytics Copilots',
      'Vector Search Data Aggregations',
      'Continuous Metric Streaming'
    ],
    basicTools: [
      'PostgreSQL',
      'dbt (Data Build Tool)',
      'Tableau / Looker Studio',
      'Jupyter Notebooks',
      'GitHub Actions'
    ],
    roadmaps: {
      title: 'Modern Analytics Leader',
      duration: '5 Months Core Pathway',
      steps: [
        {
          phase: 'Phase 1',
          title: 'Advanced Analytics Querying',
          topics: ['Window functions', 'Common Table Expressions (CTEs)', 'Query optimization', 'Partition keys'],
          resourceSuggestion: 'LeetCode Database Challenges and Mode SQL Tutorial'
        },
        {
          phase: 'Phase 2',
          title: 'Enterprise Analytics Pipeline Engineering',
          topics: ['Dimensional modeling (Star schemas)', 'dbt project structure', 'Data testing automation', 'CI/CD pipeline checks'],
          resourceSuggestion: 'dbt Learn courses'
        },
        {
          phase: 'Phase 3',
          title: 'Strategic Synthesis & Communication',
          topics: ['Cognitive load in visual dashboards', 'Metric storytelling', 'Stakeholder alignment methodology'],
          resourceSuggestion: '"Storytelling with Data" book resource guides'
        }
      ]
    }
  }
];

export const mockSkillCategories: SkillCategory[] = [
  {
    id: 'ai-cognitive',
    name: 'AI & Cognitive Engineering',
    icon: 'Cpu',
    description: 'Skills needed to integrate, direct, and harness complex generative models in operational workflows.',
    skills: [
      {
        name: 'Structured Prompt Engineering',
        level: 'Must-Learn',
        importance: 'Critical',
        description: 'Compiling structured prompts utilizing system instructions, JSON schema constraints, and clear few-shot examples.'
      },
      {
        name: 'Autonomous Agent Choreography',
        level: 'Future-Ready',
        importance: 'High',
        description: 'Orchestrating networks of self-correcting models with memory nodes, state management, and real-time environment feedback loops.'
      },
      {
        name: 'Context-Window Optimization',
        level: 'AI-Augmented',
        importance: 'Medium',
        description: 'Minimizing tokens and optimizing semantic chunking strategies for high-density document search or multi-modal analysis.'
      }
    ]
  },
  {
    id: 'software-engineering',
    name: 'Modern Web Engineering',
    icon: 'Code',
    description: 'High-performance interactive technologies powering modern web layouts and secure systems.',
    skills: [
      {
        name: 'TypeScript & Type Integrity',
        level: 'Must-Learn',
        importance: 'Critical',
        description: 'Defining robust types and validation schemas in strict React and Node applications to guarantee compile stability.'
      },
      {
        name: 'Component Stream Performance',
        level: 'AI-Augmented',
        importance: 'High',
        description: 'Optimizing web renders, bundling, code splitting, and browser cache mechanics for extremely responsive digital layouts.'
      },
      {
        name: 'Declarative CSS Variables Theme',
        level: 'Must-Learn',
        importance: 'Medium',
        description: 'Building customizable theme structures leveraging modern utility design frameworks and fluid layouts.'
      }
    ]
  },
  {
    id: 'cybersecurity',
    name: 'Tactical Defensive Systems',
    icon: 'Lock',
    description: 'Infrastructure architecture and privacy safeguards to shield digital assets from security vectors.',
    skills: [
      {
        name: 'Zero-Trust IAM Engineering',
        level: 'Must-Learn',
        importance: 'Critical',
        description: 'Drafting strict identity boundaries where credentials and assets are verified dynamically at each execution event.'
      },
      {
        name: 'Continuous Security Auditing',
        level: 'AI-Augmented',
        importance: 'High',
        description: 'Weaving real-time security checking protocols into development loops to intercept anomalies before production deploy.'
      },
      {
        name: 'Post-Quantum Encryption Ops',
        level: 'Future-Ready',
        importance: 'Medium',
        description: 'Structuring database registers and token systems with modern algorithmic defenses resilient to complex future computing.'
      }
    ]
  }
];

export const mockFutureJobs: FutureJob[] = [
  {
    id: 'generative-safety-officer',
    title: 'AI Trust & Bias Auditor',
    field: 'Safety & Ethics',
    horizonYears: 1,
    demandGrowth: '+310% Anticipated',
    description: 'Ensures complex multi-modal models comply with equity standards. They stress-test systems, inspect semantic training records, and audit model outputs for privacy violations or harmful mental loops.',
    essentialSkills: ['Safety alignment telemetry', 'Red-teaming prompt suites', 'Data lineage inspections', 'Legal compliance basics'],
    relevanceReason: 'As regulations build globally, organizations require specialists dedicated to mitigating algorithmic bias risk to protect physical and digital liability.'
  },
  {
    id: 'vector-curation-librarian',
    title: 'Vector Knowledge Architect',
    field: 'Enterprise Semantic Tech',
    horizonYears: 2,
    demandGrowth: '+185% Anticipated',
    description: 'Designs deep structured multi-dimensional storage formats. They maintain corporate cognitive libraries, optimizing search metrics, and indexing metadata schemas for rapid AI integration retrieval.',
    essentialSkills: ['Embedding algorithms', 'Metadata schematics', 'High-speed retrieval tuning', 'dbt & SQL architecture'],
    relevanceReason: 'Organized search indexes form the direct memory bank of LLM systems; poor dataset directories make advanced enterprise bots look confused or useless.'
  },
  {
    id: 'human-in-the-loop-choreographer',
    title: 'Cognitive Workflow Optimizer',
    field: 'Operational Strategy',
    horizonYears: 3,
    demandGrowth: '+140% Anticipated',
    description: 'Integrates automated intelligence into everyday physical and virtual workspaces. They calculate friction ratios, identifying points where real humans must validate AI actions to secure operational safety.',
    essentialSkills: ['Friction mapping', 'Empathetic UX design', 'Operations analytics', 'Automated trigger protocols'],
    relevanceReason: 'Completely automated pipelines suffer from error compounding; blending human discretion with high-frequency AI execution prevents system failure cascades.'
  }
];

export const mockAITools: AITool[] = [
  {
    id: 'tool-promptfoo',
    name: 'Promptfoo',
    category: 'code',
    tagline: 'CI/CD Prompt & Model Benchmark Engine',
    description: 'An open-source testing toolkit that checks prompts for safety, accuracy, and performance before deploying to production systems.',
    targetProfessionals: ['Product Owners', 'Backend Engineers', 'AI Trust Officers'],
    useCase: 'Test custom LLM models for prompt injection stability, bias skew, and hallucination percentage.',
    efficiencyGain: '85% fewer manual testing cycles'
  },
  {
    id: 'tool-langsmith',
    name: 'LangSmith',
    category: 'automation',
    tagline: 'Generative Pipeline Performance Monitor',
    description: 'Provides absolute visibility into AI traces. Monitor latency, API costs, tokens split, and agent loop failures inside high-density workflows.',
    targetProfessionals: ['AI Engineers', 'Data Strategists', 'SysOps Champions'],
    useCase: 'Trace a stuck 5-step agent execution chain and discover exactly which node failed or timed out.',
    efficiencyGain: '70% faster debugging speed'
  },
  {
    id: 'tool-v0-by-vercel',
    name: 'v0 by Vercel',
    category: 'image',
    tagline: 'Generative UI Design and Scaffolding Engine',
    description: 'Compiles standard wireframes into beautiful, accessible, and structured React code styled dynamically with Tailwind classes.',
    targetProfessionals: ['UX Designers', 'Frontend Developers', 'Prototypers'],
    useCase: 'Convert a hand-drawn mock visual or conversational prompt into a functional responsive hero banner component.',
    efficiencyGain: '90% speed-up in early layout drafting'
  },
  {
    id: 'tool-claudecopilot',
    name: 'GitHub Copilot / Cursor',
    category: 'code',
    tagline: 'Semantic Integrated Development Assistant',
    description: 'Autocompletes redundant code syntax, explains legacy systems structures, and helps perform extensive multi-file alterations in realtime.',
    targetProfessionals: ['Software Developers', 'Interns', 'Information Scientists'],
    useCase: 'Convert plain SQL scripts into a series of structured and strongly types TypeScript query functions.',
    efficiencyGain: '60% boost in overall codegen flow'
  }
];

export const mockMarketInsights: MarketInsight[] = [
  {
    key: 'insight-tech-demand',
    title: 'AI Skills Premium Rate',
    value: '+42% Premium',
    description: 'Professionals certifying AI alignment or advanced LangChain integration capture significantly higher contract rates.',
    trend: 'up'
  },
  {
    key: 'insight-entry-drift',
    title: 'Entry-Level Dev Role Shift',
    value: 'High-Level UX Focus',
    description: 'Companies require junior profiles to construct integrated AI layouts and coordinate prompt flows rather than code static CSS sites.',
    trend: 'stable'
  },
  {
    key: 'insight-security-gap',
    title: 'Zero-Trust Architect Deficit',
    value: '350,000 Unfilled',
    description: 'Cloud Security positions remain exceptionally hard to source, making defensive cloud engineering highly resistant to workforce cycles.',
    trend: 'up'
  }
];
