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

// Diagrams are drawn by scripts/cards.py in crockrocks/crockrocks. A project without a repo shows
// "private repo" instead of a code link.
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
    name: "WSmartBuy",
    blurb:
      "Tell it your style and a Qwen stylist turns that into live Google Shopping picks, then you try them on. " +
      "Try-on is self-hosted: FASHN VTON 1.5 on my own AMD GPU, about 23 seconds an image. I chose it after " +
      "running it against CatVTON and Leffa on the same photos.",
    diagram: "/diagrams/project-wsmartbuy-dark.svg",
    alt: "Pipeline: your question, Qwen3.8 stylist, Google Shopping with a MongoDB cache, FASHN VTON 1.5 on my own GPU together with your photo, a picture of you wearing it",
  },
  {
    name: "InterviewAssist",
    blurb:
      "An applicant tracker where every AI score quotes the résumé line that earned it. A LangGraph agent searches " +
      "each résumé per criterion, rewrites weak queries and rates the evidence; plain code checks the quotes and " +
      "works out the score. RAGAS checks a sample, logged to MLflow.",
    diagram: "/diagrams/project-interviewassist-dark.svg",
    alt: "Pipeline: résumé PDF, redact and index, dense plus BM25 retrieval, evidence check with a query-rewrite loop, rate and quote, checked score, RAGAS to MLflow",
    repo: "https://github.com/crockrocks/InterviewAssist",
  },
];

// Older work, listed in one line each below the projects.
export const earlier = [
  {
    name: "BUD",
    line: "my first project: an AI companion app in Flutter with two Python model services, plus a React web version",
    repo: "https://github.com/crockrocks/BUD",
  },
];
