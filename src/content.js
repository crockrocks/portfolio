// Everything the page says lives here, so a content change never touches layout code.

export const profile = {
  name: "Harsh Pant",
  role: "software engineer",
  focus: "computer vision · ML · LLM systems",
  now: "exploring new trends in AI",
  place: "noida, india",
  intro:
    "I build software around models: vision pipelines, LLM agents, and the evals that keep both honest. " +
    "Most of my work is the engineering between a model and a working product: data, serving, latency and measurement.",
  email: "harshpant3703@gmail.com",
  github: "https://github.com/crockrocks",
  linkedin: "https://www.linkedin.com/in/crockrocks/",
};

// Redrawn every morning by the GitHub Action in crockrocks/crockrocks.
export const dailyFrame = {
  src: "https://raw.githubusercontent.com/crockrocks/crockrocks/main/assets/frame-dark.svg",
  repo: "https://github.com/crockrocks/crockrocks",
};

// Role-level only: what kind of work, not client names or internal numbers.
export const work = [
  {
    company: "PharynxAI",
    role: "Software Development Engineer",
    from: "2024-07",
    to: "now",
    summary:
      "Production computer vision and multimodal AI: real-time multi-camera video analytics on edge GPUs, " +
      "model training and auto-labeling pipelines, on-prem model tooling, and real-time voice agents.",
    tags: ["PyTorch", "RF-DETR", "YOLO", "SAM2", "ONNX Runtime", "NATS", "Docker", "LiveKit", "RAG"],
  },
  {
    company: "Deepmindz Innovations",
    role: "AI/ML Intern",
    from: "2024-01",
    to: "2024-06",
    summary: "Applied AI prototypes across vision, generative AI and speech, packaged as deployable APIs.",
    tags: ["Stable Diffusion", "ComfyUI", "LoRA", "FastAPI", "MLflow"],
  },
  {
    company: "ResoluteAI Software",
    role: "Machine Learning Intern",
    from: "2023-11",
    to: "2024-01",
    summary: "Data annotation and YOLOv5 training for a real-time object detection pipeline.",
    tags: ["YOLOv5", "Roboflow", "Python"],
  },
];

// Same projects and diagrams as the GitHub README (scripts/cards.py there draws them).
export const projects = [
  {
    name: "daily-frame",
    blurb:
      "The live frame at the top of this page. Every morning a GitHub Action runs RF-DETR on Wikimedia's picture " +
      "of the day, asks Qwen3-VL 2B (llama.cpp on the CI runner) for a caption, has it grade that caption against " +
      "the human one through a JSON schema, and commits fresh SVGs. No paid APIs, no servers.",
    diagram: "/diagrams/project-daily-frame-dark.svg",
    alt: "Pipeline: GitHub Actions cron, picture of the day with a no-repeat history, RF-DETR Nano, Qwen3-VL 2B on llama.cpp with a JSON-schema self-grade, SVG and README commit",
    repo: "https://github.com/crockrocks/crockrocks",
  },
  {
    name: "InterviewAssist",
    blurb:
      "Candidate screening as a 7-step LangGraph agent. Hybrid dense + BM25 retrieval over Qdrant, a relevance " +
      "grader that rewrites weak queries and retries, and RAGAS scores logged to MLflow on every run.",
    diagram: "/diagrams/project-interviewassist-dark.svg",
    alt: "Pipeline: screening request, intent router, resume screener, dense plus BM25 retrieval, relevance grader with a query-rewrite loop, score, RAGAS to MLflow",
    repo: "https://github.com/crockrocks/InterviewAssist",
  },
  {
    name: "Business_Use_Case",
    blurb:
      "Three agents turn a company name into a report on where AI and ML would pay off: one researches the " +
      "company, one writes use cases, one finds datasets, models and papers for each.",
    diagram: "/diagrams/project-business_use_case-dark.svg",
    alt: "Pipeline: company and industry, researcher with web search, use-case writer, resource finder with Kaggle, Hugging Face and papers, report",
    repo: "https://github.com/crockrocks/Business_Use_Case",
  },
  {
    name: "BUD",
    blurb:
      "My first project: an AI companion you chat with as different characters. A Flutter app with two Python " +
      "model services, and a React web version with Firebase sign-in.",
    diagram: "/diagrams/project-bud-dark.svg",
    alt: "Pipeline: Flutter app to character and emotion models; React web to Firebase sign-in to a personality quiz",
    repo: "https://github.com/crockrocks/BUD",
  },
];
