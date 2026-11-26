// Single source of truth for the site and for RazaMind's knowledge base.
// Content comes from the CV, LinkedIn, and linked project documentation.

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ali-raza-engineer.vercel.app",
  calendlyUrl: "https://calendly.com/aliraza-ai-dev3/30min",
  cvPath: "/CV_Ali_Raza.pdf",
  description:
    "Ali Raza is a Full-Stack AI Engineer building LLM agents, RAG systems, voice AI, and CRM automation with Python, FastAPI, LangGraph, LiveKit, n8n, and GoHighLevel.",
};

export type ProjectLink = {
  label: string;
  href: string;
  kind: "live" | "code" | "docs";
};

export type CaseStudy = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  association?: string;
  problem: string;
  built: string[];
  stack: string[];
  result: string;
  figures?: { value: string; label: string }[];
  links: ProjectLink[];
  /** Ordered steps of the system, shown as "How it works" on the case study page. */
  flow?: { tool: string; text: string }[];
  videos?: { title: string; embedUrl: string; watchUrl: string }[];
  /** Short list shown large on the home panel, with a caption. */
  highlights?: { items: string[]; caption: string };
};

type Experience = {
  role: string;
  focus?: string;
  company: string;
  type?: string;
  period: string;
  location: string;
  current: boolean;
  bullets: string[];
  stack: string[];
};

const GH = "https://github.com/AliRaza-Dev678";

const aiOperations = {
  role: "AI Operations Specialist",
  focus: "Automation & AI Workflow Development",
  since: "Oct 2026",
  signatureBpo: {
    company: "Signature BPO & Marketing Services",
    location: "Jhang, Punjab, Pakistan (On-site)",
    type: "Full-time",
    bullets: [
      "Map the existing process before automating it, including who owns it, where the data goes, and how exceptions are handled.",
      "Build AI workflows that automate repetitive work and connect AI tools to existing business systems.",
      "Test and maintain workflows, troubleshoot failures, and improve reliability.",
      "Identify automation opportunities across departments and document how the workflows operate.",
    ],
  },
  harleyStreetMedics: {
    company: "Harley Street Medics",
    location: "Remote",
  },
  stack: [
    "Workflow automation", "n8n", "GoHighLevel", "CRM automation", "Meta Graph API",
    "OpenAI Codex", "HeyGen", "Higgsfield", "DataForSEO", "Google Search Console",
  ],
};

// The voice agent's booking flow. Used in the hero and on its case study page.
const voiceAgentFlow = [
  { tool: "LiveKit Agents + Silero VAD", text: "A caller speaks in Urdu, English, or Spanish" },
  { tool: "Groq Whisper + ElevenLabs", text: "The agent detects the language and replies in it" },
  { tool: "LLM function calling", text: "It collects guest name, room type, and phone number" },
  { tool: "n8n + Google Sheets", text: "The reservation is logged" },
  { tool: "Evolution API", text: "A WhatsApp confirmation goes out instantly" },
];

export const portfolioData = {
  personal: {
    name: "Ali Raza",
    title: "Full-Stack AI Engineer",
    pitch: "AI agents for business workflows.",
    pitchDetail:
      "I build voice agents that qualify leads and book appointments, RAG systems that answer from source documents, and automations that connect them to the tools teams use.",
    location: "Multan, Pakistan",
    availability: "Open to remote and on-site AI engineering roles",
    email: "aliraza.ai.dev3@gmail.com",
    phone: "+92 324 5892281",
    linkedin: "https://www.linkedin.com/in/aliraza-aiengineer/",
    github: GH,
    current: aiOperations,
    summary:
      "Full-stack AI engineer and final-year Software Engineering student at The Islamia University of Bahawalpur. I support Signature BPO & Marketing Services and Harley Street Medics in the same AI operations role, while building client projects in real estate, hospitality, and internal operations. My work spans LiveKit voice agents, document and video RAG, n8n and GoHighLevel automation, and full-stack apps with React, FastAPI, PostgreSQL, and Redis.",
  },

  proof: [
    { value: "Under 1 hour", label: "to onboard a real estate client onto the GoHighLevel snapshot, down from a day of manual edits" },
    { value: "14 workflows", label: "plus 53 custom fields and 32 SMS/email templates in one reusable snapshot" },
    { value: "Under 60 seconds", label: "speed-to-lead response built into the CRM automation" },
    { value: "3 languages", label: "handled by the hotel voice agent: Urdu, English, and Spanish" },
    { value: "10+", label: "end-to-end ML/DL projects published" },
  ],

  // The hero walks through this real flow from the voice agent project.
  heroTrace: {
    caption: "How the hotel receptionist voice agent books a room",
    slug: "multilingual-hotel-receptionist-voice-agent",
    steps: voiceAgentFlow,
  },

  caseStudies: [
    {
      slug: "ghl-real-estate-crm-snapshot",
      title: "Reusable GoHighLevel Real Estate CRM & Automation Snapshot",
      shortTitle: "GoHighLevel real estate snapshot",
      summary:
        "A client-agnostic GoHighLevel snapshot that deploys a full lead-to-close system for real estate clients in under an hour.",
      problem:
        "Setting up GoHighLevel for each new real estate client meant a day of manual edits across workflows, pages, and message templates.",
      built: [
        "Architected a client-agnostic snapshot covering the full lead-to-close lifecycle: 14 workflows, 53 custom fields, 41 tags, 3 pipelines, 4 calendars, 6 landing pages, and 32 SMS/email templates.",
        "Built deployment around 30 Custom Values so every asset rebrands from a single configuration table.",
        "Built a lead intake workflow that sends an SMS and email in under 60 seconds. Conversation AI asks qualifying questions, uses the answers to score the lead, and routes them to booking or a human agent.",
        "Added appointment no-show recovery and 45-day nurture sequences for buyers and sellers.",
        "Engineered compliance into every workflow: A2P 10DLC-ready consent language, DND checks before every send, and exit conditions on all automated sequences.",
      ],
      stack: ["GoHighLevel", "Conversation AI", "HTML email", "A2P 10DLC"],
      result:
        "Per-client onboarding went from a day of manual edits to under an hour. Every asset rebrands from one table of 30 Custom Values.",
      figures: [
        { value: "14", label: "workflows" },
        { value: "53", label: "custom fields" },
        { value: "41", label: "tags" },
        { value: "3", label: "pipelines" },
        { value: "4", label: "calendars" },
        { value: "6", label: "landing pages" },
        { value: "32", label: "SMS/email templates" },
        { value: "30", label: "Custom Values" },
      ],
      links: [
        { label: "Docs", href: "/docs/ghl-real-estate-snapshot-build-report.pdf", kind: "docs" },
        { label: "GitHub", href: `${GH}/GHL-Real_Estate_Snapshot`, kind: "code" },
      ],
    },
    {
      slug: "multilingual-hotel-receptionist-voice-agent",
      title: "Multilingual AI Hotel Receptionist Voice Agent",
      shortTitle: "Hotel receptionist voice agent",
      summary:
        "A real-time voice receptionist that books rooms in Urdu, English, or Spanish and confirms them on WhatsApp.",
      problem:
        "A hotel has to answer booking calls in the caller's own language, then get each reservation recorded and confirmed.",
      built: [
        "Used LiveKit Agents to carry real-time audio and Silero VAD to detect when the caller finishes speaking. Groq Whisper transcribes the turn, a Groq-hosted model replies or calls a booking function, and ElevenLabs speaks the reply in Urdu, English, or Spanish.",
        "Implemented LLM function calling for room booking that collects guest name, room type, and phone number, then posts to an n8n webhook with timeout and error handling so the agent recovers gracefully on failure.",
        "Orchestrated n8n workflows that log every reservation to Google Sheets and send instant WhatsApp confirmations through a self-hosted Evolution API, plus a room-availability webhook returning status and pricing to the agent.",
      ],
      stack: ["Python", "LiveKit Agents", "Groq", "ElevenLabs", "Silero VAD", "n8n", "Google Sheets", "Evolution API"],
      result:
        "A caller speaks Urdu, English, or Spanish, books a room by voice, and gets an instant WhatsApp confirmation. Every reservation is logged to Google Sheets, and the agent recovers gracefully if the booking webhook fails.",
      links: [{ label: "Code", href: `${GH}/Hotel_Voice_Agent-Zara-`, kind: "code" }],
      flow: voiceAgentFlow,
      highlights: {
        items: ["Urdu", "English", "Spanish"],
        caption: "Detects the caller's language and replies in it, then confirms the booking on WhatsApp.",
      },
    },
    {
      slug: "ai-workspace-management-platform",
      title: "AI-Powered Workspace Management Platform",
      shortTitle: "Workspace management platform",
      association: "Freelance project",
      summary:
        "A full-stack collaboration platform for workspaces, teams, projects, tasks, files, and analytics, with Groq-powered insights.",
      problem:
        "Teams need one place for workspaces, projects, tasks, and files, where access depends on each person's role and updates arrive in real time.",
      built: [
        "Designed a full-stack collaboration platform for workspaces, teams, projects, tasks, files, and analytics.",
        "Built JWT authentication and role-aware authorization. Used WebSockets to share task and project changes with teammates in real time.",
        "Cached dashboard data and repeated queries in Redis. Moved reports, CSV exports, and Groq-powered insights to Celery background jobs and packaged the services with Docker Compose.",
      ],
      stack: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "Celery", "Docker"],
      result:
        "A containerized platform you can open as a live demo: secure sign-in, role-aware access, real-time updates, and Groq-powered insights, with background reports and CSV exports.",
      links: [
        { label: "Live", href: "https://ai-powered-workspace-management.vercel.app", kind: "live" },
        { label: "Code", href: `${GH}/Ai_Powered_Workspace_Management_Platform`, kind: "code" },
      ],
      videos: [
        {
          title: "Demo, part 1",
          embedUrl: "https://www.loom.com/embed/f6f790cd05814cea9e779a3027615a11",
          watchUrl: "https://www.loom.com/share/f6f790cd05814cea9e779a3027615a11",
        },
        {
          title: "Demo, part 2",
          embedUrl: "https://www.loom.com/embed/09ee3b0ec2c247439bbdcfae66c23988",
          watchUrl: "https://www.loom.com/share/09ee3b0ec2c247439bbdcfae66c23988",
        },
      ],
    },
    {
      slug: "ai-chat-assistant",
      title: "AI Chat Assistant",
      shortTitle: "AI chat assistant",
      association: "Freelance project",
      summary:
        "A production-style chat assistant with token-by-token streaming and persistent conversations.",
      problem:
        "A chat interface needs to show replies as they arrive and let users return to earlier conversations.",
      built: [
        "Built a production-style assistant with React/TypeScript, FastAPI, and LangGraph serving Groq-hosted gpt-oss-120b.",
        "Persisted conversation history in PostgreSQL so users can reopen existing threads.",
        "Implemented token-by-token streaming and stop and regenerate controls that keep partially generated messages from being saved as complete replies.",
        "Rendered code blocks and lists in Markdown and containerized the app with Docker.",
      ],
      stack: ["React", "TypeScript", "FastAPI", "LangGraph", "PostgreSQL", "Docker"],
      result:
        "A live assistant on Groq-hosted gpt-oss-120b that streams token by token, keeps conversations, and supports stop/regenerate and Markdown.",
      links: [
        { label: "Live", href: "https://ali-raza-assistant-web.vercel.app", kind: "live" },
        { label: "Code", href: `${GH}/My-Assistant-Gpt-Clone-`, kind: "code" },
      ],
    },
    {
      slug: "ai-assistant-content-automation",
      title: "n8n Personal Assistant & Content Automation Pipelines",
      shortTitle: "AI assistant and content automation",
      association: "Freelance project",
      summary:
        "An n8n personal assistant agent and a content distribution engine that publishes to YouTube and Instagram Reels.",
      problem:
        "Scheduling, email, documents, expense tracking, and social publishing are repetitive tasks spread across separate tools.",
      built: [
        "Built an n8n agent with Groq and LangChain that takes plain-language requests, schedules meetings, reads and drafts Gmail messages, creates Google Docs, and logs expenses in Sheets.",
        "Built a content distribution pipeline that polls Google Sheets for publishing status and posts to YouTube and Instagram Reels. The Instagram integration uses the Meta Graph API.",
        "Gave each integration a clear tool description so the agent can select the right app. Added branching, parallel execution, and web search for multi-step requests.",
      ],
      stack: ["n8n", "Make.com", "Groq", "LangChain", "Google Workspace APIs", "Meta Graph API"],
      result:
        "One agent handles Google Calendar, Gmail, Google Docs, and Sheets expense tracking, and a Google Sheets-driven engine auto-publishes media to YouTube and Instagram Reels.",
      links: [{ label: "Code", href: `${GH}/n8n-Personal-Agent`, kind: "code" }],
    },
    {
      slug: "rag-chatbots",
      title: "IUB University & YouTube RAG Chatbots",
      shortTitle: "IUB and YouTube RAG chatbots",
      association: "Associated with The Islamia University of Bahawalpur",
      summary:
        "RAG assistants that answer from official IUB PDFs and YouTube transcripts.",
      problem:
        "Finding a specific answer can mean searching several university PDFs or scanning a long video transcript.",
      built: [
        "Ingested official IUB PDFs and YouTube transcripts via yt-dlp. Indexed them in PostgreSQL with Hugging Face embeddings and PGVector.",
        "Used maximal marginal relevance (MMR) retrieval to select relevant passages from different parts of the source and reduce repeated context.",
        "Built the retrieval and generation pipeline in LangChain, served Llama 3.1 through Groq, and exposed both assistants through Streamlit.",
      ],
      stack: ["LangChain", "PGVector", "PostgreSQL", "Hugging Face", "Groq", "Streamlit"],
      result:
        "Two assistants that answer from official IUB PDFs and YouTube transcripts, using PGVector, MMR retrieval, and Llama 3.1 via Groq behind Streamlit interfaces.",
      links: [
        { label: "Code (IUB)", href: `${GH}/IUB-RAG-CHATBOT`, kind: "code" },
        { label: "Code (YouTube)", href: `${GH}/Youtube_RAG_APP`, kind: "code" },
      ],
    },
  ] as CaseStudy[],

  currentProjects: [
    {
      title: "Self-RAG with LangGraph",
      description:
        "I’m testing how a retrieval agent can check its own answers. The notebooks grade retrieved passages, rewrite weak queries, and check whether the sources support the draft and whether it answers the question.",
      stack: ["Python", "LangGraph", "Jupyter"],
      links: [{ label: "View notebooks", href: `${GH}/Self-RAG-Langgraph`, kind: "code" }],
    },
    {
      title: "Corrective RAG with LangGraph",
      description:
        "I’m testing what a retrieval system should do when the first results are weak. The notebooks score the retrieved passages, keep the relevant evidence, and try a rewritten query with web search when local sources fall short.",
      stack: ["Python", "LangChain", "LangGraph", "Tavily", "Jupyter"],
      links: [{ label: "View notebooks", href: `${GH}/CRAG-Corrective-RAG-Langgraph`, kind: "code" }],
    },
  ] satisfies { title: string; description: string; stack: string[]; links: ProjectLink[] }[],

  moreProjects: [
    {
      title: "RazaMind AI",
      description:
        "The assistant embedded in this portfolio. It answers visitor questions about these projects.",
      stack: ["Next.js", "Tailwind CSS"],
      href: "",
      action: "chat" as const,
    },
    {
      title: "Multi-tool ReAct agent",
      description:
        "A conversational agent that picks the right tool for each query: web search, live weather, currency conversion, or a Wikipedia summary.",
      stack: ["LangGraph", "Groq", "Streamlit"],
      href: `${GH}/Multi_Tools_Agent_App`,
      action: "link" as const,
    },
    {
      title: "Reusable FastAPI authentication service",
      description:
        "An async REST API boilerplate with JWT and OAuth2 authentication, bcrypt password hashing, and Aerich database migrations.",
      stack: ["FastAPI", "Tortoise ORM", "Aerich", "JWT/OAuth2", "SQLite"],
      href: `${GH}/FastApi_Tortoise_ORM_Aerich_Migration_Authentications`,
      action: "link" as const,
    },
  ],

  mlProjects: {
    intro: "10+ end-to-end ML/DL projects, published with code.",
    stack: ["Scikit-learn", "TensorFlow", "PyTorch"],
    items: [
      { title: "CIFAR-10 with ResNet50", href: `${GH}/CIFAR_10_Object_Recognition_Using_ResNet50_Deep-Learning_Project` },
      { title: "Face mask detection", href: `${GH}/Face_Mask_Detection_using_CNN_DeepLearning_Project` },
      { title: "Cat-vs-dog CNN", href: `${GH}/Cat_vs_Dog_Classification_with_NeuralNetwork_DeepLearning_Project` },
      { title: "Fashion-MNIST CNN", href: `${GH}/Fashion_MNIST_using_CNN_Model_DeepLearning_Project` },
      { title: "MNIST digits", href: `${GH}/MNIST_Digits_Classification_Using_Neural_Network_DeepLearning_Project` },
      { title: "Breast cancer prediction", href: `${GH}/Breast_Cancer_Classification_with_Neural_Network_DeepLearning_Project` },
      { title: "Heart disease prediction", href: `${GH}/Heart_Disease_Prediction_Model` },
      { title: "Fake news detection", href: `${GH}/Fake_News_Detector` },
      { title: "Sentiment analysis", href: `${GH}/Movie_Review_Sentiment_Analysis` },
      { title: "Credit card fraud detection", href: `${GH}/Credit_Card_Fraud_Detection_Model` },
      { title: "Titanic survival modelling", href: `${GH}/Titanic_Survival_Prediction_Model` },
    ],
  },

  skills: [
    {
      group: "Full-stack engineering",
      items: ["Python", "FastAPI", "React", "Next.js", "TypeScript", "JavaScript", "Vite", "Tailwind CSS", "Flutter", "Dart", "API development", "REST APIs", "WebSockets", "JWT/OAuth2", "Role-aware authorization", "Object-oriented programming (OOP)", "Pydantic"],
    },
    {
      group: "AI agents & large language models",
      items: ["Artificial intelligence (AI)", "Generative AI", "Large language models (LLMs)", "AI agents", "Agentic AI development", "Prompt engineering", "Function calling", "Chatbot development", "LangChain", "LangGraph", "LangSmith", "ReAct", "Groq API", "Anthropic and OpenAI models", "Llama models"],
    },
    {
      group: "Voice & conversational AI",
      items: ["Conversational AI", "LiveKit Agents", "Silero VAD", "Whisper speech-to-text (Groq)", "ElevenLabs multilingual TTS", "Real-time voice agents", "Multilingual language mirroring"],
    },
    {
      group: "RAG & vector search",
      items: ["Retrieval-augmented generation (RAG)", "Self-RAG", "CRAG", "Embeddings", "Semantic search", "MMR retrieval", "Reranking", "Vector databases", "PGVector", "FAISS", "Pinecone", "Hugging Face"],
    },
    {
      group: "Data & background processing",
      items: ["SQL", "PostgreSQL", "Redis", "Celery", "Tortoise ORM", "Aerich", "SQLAlchemy", "SQLite"],
    },
    {
      group: "Machine learning, NLP & vision",
      items: ["Machine learning", "Deep learning", "Natural language processing (NLP)", "Scikit-learn", "TensorFlow", "PyTorch", "Pandas", "NumPy", "TF-IDF", "Sentiment analysis", "Classification", "Clustering", "SVM", "Random Forest", "Decision Trees", "K-Means", "Naive Bayes", "Regression", "Logistic regression", "Convolutional neural networks (CNNs)", "LSTMs", "Transfer learning", "ResNet50"],
    },
    {
      group: "Workflow automation & CRM",
      items: ["Workflow automation", "n8n", "Make.com", "GoHighLevel", "Customer relationship management (CRM)", "CRM automation", "Marketing automation", "Funnels", "A2P 10DLC", "Evolution API (WhatsApp)", "Google Workspace APIs"],
    },
    {
      group: "Content automation, video & SEO",
      items: ["Social media automation", "Meta Graph API", "DataForSEO", "Google Search Console", "HeyGen", "Higgsfield", "Scriptwriting", "Video production", "Visual effects"],
    },
    {
      group: "Development & deployment tools",
      items: ["Docker", "Docker Compose", "Vercel", "OpenAI Codex", "Git", "GitHub", "Streamlit", "Jupyter Notebook", "Google Colab", "Kaggle", "OpenAPI/Swagger"],
    },
  ],

  // Roles and dates as listed on LinkedIn (linkedin.com/in/aliraza-aiengineer), newest first.
  experience: [
    {
      ...aiOperations.signatureBpo,
      role: aiOperations.role,
      focus: aiOperations.focus,
      period: `${aiOperations.since} - Present`,
      current: true,
      stack: aiOperations.stack,
    },
    {
      ...aiOperations.harleyStreetMedics,
      role: aiOperations.role,
      focus: aiOperations.focus,
      period: `${aiOperations.since} - Present`,
      current: true,
      bullets: [
        "Support Harley Street Medics remotely as part of the same AI operations role at Signature BPO & Marketing Services.",
        "Design, test, and maintain AI workflows that automate repetitive tasks and integrate with existing business systems.",
        "Monitor workflow performance, troubleshoot failures, and document workflows with attention to business data accuracy and security.",
      ],
      stack: aiOperations.stack,
    },
    {
      role: "Full-Stack AI Engineer",
      company: "Freelance",
      type: "Self-employed",
      period: "Jan 2025 - Present",
      location: "Multan, Punjab, Pakistan (Remote)",
      current: true,
      bullets: [
        "Build and ship AI products end to end for clients in real estate, hospitality, and internal operations.",
        "Designed a reusable GoHighLevel real estate CRM snapshot: 14 workflows, 3 pipelines, 53 custom fields, 41 tags, 4 calendars, 6 landing pages, and 32 message templates, driven by one 30-value configuration table that cut new-client onboarding from a full day to under an hour.",
        "Built a multilingual hotel receptionist voice agent that answers inbound calls, books rooms, and confirms over WhatsApp in Urdu, English, and Spanish.",
        "Engineered sub-60-second speed-to-lead automation with a Conversation AI qualifier, lead scoring, human escalation rules, no-show recovery, and 45-day nurture sequences.",
        "Shipped an AI-powered workspace platform (FastAPI, React, PostgreSQL, Redis, Celery) with JWT auth, role-aware authorization, real-time WebSockets, and Groq-powered insights, containerized with Docker Compose.",
        "Built A2P 10DLC messaging safeguards into GoHighLevel workflows, including consent language, do-not-disturb checks before each send, and exit conditions for every sequence.",
      ],
      stack: ["Python", "FastAPI", "React", "LangGraph", "LiveKit", "n8n", "GoHighLevel", "PostgreSQL", "Redis", "Docker"],
    },
    {
      role: "Machine Learning Engineer Intern",
      focus: "Internship",
      company: "DevelopersHub Corporation",
      type: "Internship",
      period: "Mar 2025 - May 2025",
      location: "Remote",
      current: false,
      bullets: [
        "Built an end-to-end IMDB sentiment analysis system using TF-IDF features and linear classifiers, served through a Streamlit interface.",
        "Developed reproducible ML workflows for NLP, classification, and clustering tasks, with structured preprocessing and prediction pipelines.",
        "Benchmarked simple baselines against larger models and shipped the simplest approach that met the accuracy target.",
        "Completed the six-week AI & Machine Learning program with a Best Award certificate for exceptional performance.",
      ],
      stack: ["Python", "scikit-learn", "NLP", "Pandas", "Streamlit"],
    },
    {
      role: "Machine Learning Engineer Intern",
      focus: "Internship",
      company: "CodeAlpha",
      type: "Internship",
      period: "Apr 2025",
      location: "Remote",
      current: false,
      bullets: [
        "Built a heart-disease prediction model with logistic regression over structured clinical features, with full preprocessing and performance analysis.",
        "Trained CNN models for agricultural image recognition and LSTM models for speech-emotion recognition.",
        "Compared model families across the three projects using structured preprocessing and evaluation.",
        "Received a Letter of Recommendation and a Certificate of Completion.",
      ],
      stack: ["Python", "TensorFlow", "Deep Learning", "Computer Vision", "Pandas"],
    },
  ] as Experience[],

  education: [
    { degree: "BS Software Engineering", institution: "The Islamia University of Bahawalpur", period: "Sep 2023 - Oct 2027 (expected)" },
    { degree: "FSc Pre-Engineering", institution: "KIPS College", period: "2021-2023" },
  ],

  honors: [
    { title: "Best Award", detail: "DevelopersHub Corporation AI & Machine Learning Internship" },
    { title: "Letter of Recommendation", detail: "CodeAlpha Machine Learning Internship" },
  ],

  certifications: [
    {
      title: "One Million Prompters - Prompt Engineering",
      detail: "Dubai Future Foundation and Dubai Centre for Artificial Intelligence.",
    },
    {
      title: "AI & Machine Learning Virtual Internship (Best Award)",
      detail: "DevelopersHub Corporation, issued May 2025.",
    },
    {
      title: "Machine Learning Virtual Internship",
      detail: "CodeAlpha, issued May 2025.",
    },
    {
      title: "Automation & CRM",
      detail:
        "Delivered a production-ready GoHighLevel (GHL) snapshot system covering CRM structure, funnels, workflows, Conversation AI, and compliance; completed n8n and Make.com training for agentic AI and business automation pipelines.",
    },
    {
      title: "Generative AI & LLM Engineering",
      detail: "Completed CampusX coursework in LangChain, RAG pipelines, and ReAct agents.",
    },
    {
      title: "ML/DL & Backend Engineering",
      detail:
        "Completed Hope to Skill and Siddhardhan ML/DL tracks, plus FastAPI, Tortoise ORM, JWT, PostgreSQL, Redis, Celery, and Docker training.",
    },
  ],
};

export function getCaseStudy(slug: string) {
  return portfolioData.caseStudies.find((c) => c.slug === slug);
}
