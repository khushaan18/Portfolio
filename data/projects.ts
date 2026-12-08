export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  points: string[];
  stack: string[];
  // TODO: point these at the exact repo for each project once they're public
  repoUrl: string;
  demoUrl?: string;
  metric: { label: string; value: string };
};

export const projects: Project[] = [
  {
    id: "adaptive-rag",
    title: "Adaptive RAG System",
    tagline: "Retrieval & query routing",
    description:
      "Routes each question to uploaded documents, model knowledge, or live web search.",
    points: [
      "Built with a three-person team at Neo Skillz. The LangGraph workflow checks retrieved passages for relevance and rewrites the query when results are weak.",
      "Uses FAISS to search documents, Tavily to search the web, and MongoDB to retain conversation history.",
    ],
    stack: ["Python", "LangGraph", "FastAPI", "FAISS", "Tavily", "MongoDB"],
    repoUrl: "https://github.com/khushaan18/adaptive-rag",
    metric: { label: "Query routes", value: "3" },
  },
  {
    id: "blog-generation-service",
    title: "Agentic Blog Generator",
    tagline: "Multilingual content API",
    description:
      "Turns a topic into a structured blog post in English, Hindi, or French through a FastAPI endpoint.",
    points: [
      "A LangGraph workflow generates the title and article, then routes the draft for translation when the requested language is Hindi or French.",
      "Uses Pydantic to validate the generated output and LangSmith to trace each step of a request.",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "LangChain", "Pydantic", "LangSmith"],
    repoUrl: "https://github.com/khushaan18/agentic-ai-blog-generation",
    metric: { label: "Languages", value: "3" },
  },
  {
    id: "fake-job-posting-detection",
    title: "Fake Job Posting Detection",
    tagline: "Applied machine learning",
    description:
      "Flags potentially fraudulent job listings using their text and structured details.",
    points: [
      "Built during my AI/ML internship at 3Skill using the EMSCAD dataset, where only 866 of 17,880 listings were labeled fraudulent.",
      "Compared classifiers with stratified splits and evaluated fraud detection using fraud-class F1 and precision-recall AUC.",
    ],
    stack: ["Python", "scikit-learn", "NLTK", "Pandas", "Jupyter"],
    repoUrl: "https://github.com/khushaan18/fake-job-posting-detection",
    metric: { label: "Job listings", value: "17,880" },
  },
];
