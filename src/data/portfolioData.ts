export interface ProductionSystem {
  id: string
  title: string
  badge: string
  summary: string
  architecture: string
  stack: string[]
}

export interface EngineeringHighlight {
  title: string
  description: string
}

export interface PersonalProject {
  id: string
  title: string
  status: string
  problem: string
  approach: string
  stack: string[]
  links?: { label: string; url: string }[]
}

export interface ArticleEntry {
  title: string
  context: string
  summary: string
  url: string
}

export interface CapabilityGroup {
  category: string
  summary: string
}

export const PORTFOLIO_PROFILE = {
  name: 'Abhay Patgar',
  location: 'Bengaluru, India',
  headline: 'Python Backend Engineer | Applied AI Systems',
  heroLead: 'Systems shaped in code',
  heroCopy:
    'I build Python backend services and AI-powered applications, from API design and database architecture to deployment and production support. I also experiment with open-source AI, embedded systems and reverse engineering.',
  links: {
    github: 'https://github.com/darkbits018',
    linkedin: 'https://www.linkedin.com/in/abhaygp',
    dev: 'https://dev.to/holygrimm',
  },
} as const

export const PRODUCTION_EXPERIENCE = {
  company: 'Rayabhari Technologies Pvt. Ltd.',
  location: 'Bengaluru, India',
  role: 'AI Backend Developer',
  period: 'Oct 2024 – Present',
  items: [
    {
      id: 'multi-tenant-ai',
      title: 'Multi-Tenant AI Platform',
      badge: '0-to-Deployment',
      summary:
        'Built from zero to deployment with tenant-specific knowledge bases, retrieval-augmented generation (RAG), and configurable AI agents.',
      architecture:
        'Python/FastAPI services backed by PostgreSQL, Redis, and Celery background workers, packaged and maintained as a Docker Compose production stack.',
      stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Docker Compose', 'RAG'],
    },
    {
      id: 'education-platform',
      title: 'Education Platform',
      badge: 'Full Backend & DB Ownership',
      summary:
        'Full backend and database ownership across structured question banks, mock exams, and longitudinal student progress workflows.',
      architecture:
        'Relational PostgreSQL schema design paired with Python APIs and asynchronous Redis/Celery task execution for assessment and scoring flows.',
      stack: ['Python APIs', 'PostgreSQL', 'Redis', 'Celery', 'Data Modelling'],
    },
  ] satisfies ProductionSystem[],
  highlights: [
    {
      title: 'OpenSearch SIEM',
      description:
        'FastAPI retrieval service over OpenSearch to simplify access to SIEM log data and visualization.',
    },
    {
      title: 'Embedding Benchmarks',
      description:
        'Systematic benchmarking of retrieval embedding models to guide production RAG quality.',
    },
    {
      title: 'PEFT / LoRA',
      description:
        'Hands-on parameter-efficient fine-tuning experiments under constrained GPU budgets.',
    },
  ] satisfies EngineeringHighlight[],
  earlierRole: {
    title: 'Machine Learning Intern',
    period: 'Sep – Oct 2023',
    summary:
      'Built a Flask inference backend integrated with a Flutter image-recognition application and TensorFlow image-processing pipeline.',
    stack: ['Python', 'Flask', 'TensorFlow', 'Flutter'],
  },
}

export const INDEPENDENT_BUILDS: PersonalProject[] = [
  {
    id: 'co-host',
    title: 'Co Host',
    status: 'Prototype',
    problem:
      'Keep a conversational AI livestream companion engaging chat while gaming/OBS load the main machine, controlled privately over text.',
    approach:
      'Private streamer console communicating over FastAPI and WebSockets with a React Native companion surface and keep-alive state.',
    stack: ['Python', 'FastAPI', 'WebSockets', 'React Native'],
    links: [{ label: 'GitHub repository', url: 'https://github.com/darkbits018/co-host' }],
  },
  {
    id: 'cam-read',
    title: 'cam-read',
    status: 'Experimental',
    problem:
      'Recover photographs from a legacy JVC GC-A33 digital camera without relying on aging Windows XP software or fragile VM USB passthrough.',
    approach:
      'Python CLI and GUI exploring TShark USB capture replay for raw JPEG extraction alongside a direct PyUSB/libusb path and Pillow frame inspection.',
    stack: ['Python', 'TShark', 'PyUSB', 'libusb', 'Pillow'],
    links: [{ label: 'GitHub repository', url: 'https://github.com/darkbits018/cam-read' }],
  },
  {
    id: 'llm-response-rater',
    title: 'LLM Response Rater',
    status: '2025 Capstone',
    problem:
      'Evaluate chatbot responses systematically using a structured LLM-as-judge pipeline rather than ad-hoc manual checks.',
    approach:
      'Automated scoring workflow combining Gemini judge prompts and OASST1 conversation data, documented end-to-end for the Google GenAI Intensive.',
    stack: ['Gemini', 'OASST1', 'Structured Evaluation', 'Python'],
    links: [
      {
        label: 'DEV walkthrough',
        url: 'https://dev.to/holygrimm/auto-evaluating-chatbots-with-genai-the-pipeline-the-prompts-and-the-proof-3kj5',
      },
      {
        label: 'Kaggle notebook',
        url: 'https://www.kaggle.com/code/abhaypatgar/llm-response-rater',
      },
    ],
  },
  {
    id: 'meteor-350-display',
    title: 'Meteor 350 Smart Display',
    status: 'Hardware Bring-Up',
    problem:
      'Design a custom circular smart gauge for a Royal Enfield Meteor 350 aimed at glanceable navigation and media cues.',
    approach:
      'Embedded display bring-up pairing an ESP32-S3 with a round GC9A01 TFT screen, rotary input exploration, and bench simulation experiments.',
    stack: ['ESP32-S3', 'GC9A01 TFT', 'Embedded C/Python'],
  },
  {
    id: 'homelab-writing',
    title: 'Homelab & Technical Writing',
    status: 'Ongoing',
    problem:
      'Self-host experimental infrastructure on salvaged hardware and document practical engineering lessons in public.',
    approach:
      'Repurposed Dell hardware running Ubuntu and Docker services behind Tailscale and Nginx Proxy Manager, paired with long-form DEV articles.',
    stack: ['Ubuntu', 'Docker', 'Tailscale', 'Nginx Proxy Manager', 'DEV'],
    links: [{ label: 'DEV profile', url: 'https://dev.to/holygrimm' }],
  },
]

export const WRITING_ENTRIES: ArticleEntry[] = [
  {
    title: 'Auto-Evaluating Chatbots with GenAI: The Pipeline, the Prompts, and the Proof',
    context: 'DEV · 2025',
    summary:
      'Walkthrough of building an automated LLM evaluation pipeline on OASST1 data, prompt structure, and scoring tradeoffs.',
    url: 'https://dev.to/holygrimm/auto-evaluating-chatbots-with-genai-the-pipeline-the-prompts-and-the-proof-3kj5',
  },
  {
    title: 'The Hackathon That Nearly Broke Us',
    context: 'DEV · Sentinel Hack 2.0 Retrospective',
    summary:
      'Lessons from leading a four-person team through a mid-event pivot to build a laptop-to-Raspberry Pi emergency-vehicle direction prototype.',
    url: 'https://dev.to/holygrimm/the-hackathon-that-nearly-broke-us-a4d',
  },
]

export const CAPABILITIES: CapabilityGroup[] = [
  {
    category: 'Backend',
    summary:
      'Python, FastAPI, Flask, REST APIs, WebSockets, Pydantic, JWT authentication, SQLAlchemy, and production support.',
  },
  {
    category: 'Data & Async',
    summary:
      'PostgreSQL schema ownership, SQL, Redis queues, Celery workers, and OpenSearch SIEM log retrieval.',
  },
  {
    category: 'Applied AI',
    summary:
      'LLM APIs, RAG document ingestion, Qdrant/FAISS/ChromaDB vector retrieval, LangChain, embedding benchmarks, and PEFT/LoRA.',
  },
  {
    category: 'Deployment',
    summary:
      'Docker, Docker Compose, Linux/Ubuntu server operations, Tailscale, Nginx Proxy Manager, and Cloudflare.',
  },
]
