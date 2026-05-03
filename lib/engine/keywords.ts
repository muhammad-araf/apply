// ==========================================
// Rule-Based Keyword Extraction (NO AI)
// ==========================================

// Comprehensive skill database categorized by domain
const SKILL_DATABASE: Record<string, string[]> = {
  // Programming Languages
  languages: [
    "javascript", "typescript", "python", "java", "c++", "c#", "c",
    "ruby", "php", "swift", "kotlin", "go", "golang", "rust", "scala",
    "perl", "r", "matlab", "dart", "lua", "elixir", "haskell",
    "objective-c", "assembly", "sql", "bash", "shell", "powershell",
  ],
  // Frontend
  frontend: [
    "react", "react.js", "reactjs", "next.js", "nextjs", "vue", "vue.js",
    "vuejs", "angular", "svelte", "html", "html5", "css", "css3",
    "tailwind", "tailwindcss", "bootstrap", "sass", "scss", "less",
    "jquery", "redux", "zustand", "webpack", "vite", "gatsby",
    "nuxt", "nuxtjs", "remix", "astro", "ember",
  ],
  // Backend
  backend: [
    "node.js", "nodejs", "node", "express", "express.js", "fastify",
    "nest.js", "nestjs", "django", "flask", "fastapi", "spring",
    "spring boot", "asp.net", ".net", "laravel", "rails",
    "ruby on rails", "gin", "fiber", "actix", "koa",
  ],
  // Databases
  databases: [
    "mongodb", "postgresql", "postgres", "mysql", "sqlite", "redis",
    "elasticsearch", "dynamodb", "cassandra", "supabase", "firebase",
    "firestore", "prisma", "sequelize", "mongoose", "typeorm",
    "drizzle", "oracle", "sql server", "mariadb", "neo4j",
  ],
  // Cloud & DevOps
  devops: [
    "aws", "amazon web services", "azure", "gcp", "google cloud",
    "docker", "kubernetes", "k8s", "terraform", "ansible", "jenkins",
    "github actions", "gitlab ci", "ci/cd", "nginx", "apache",
    "vercel", "netlify", "heroku", "digitalocean", "linux",
    "cloudflare", "serverless", "lambda",
  ],
  // Mobile
  mobile: [
    "react native", "flutter", "swift", "swiftui", "kotlin",
    "android", "ios", "expo", "xamarin", "ionic",
  ],
  // AI/ML
  ai_ml: [
    "machine learning", "deep learning", "tensorflow", "pytorch",
    "scikit-learn", "keras", "nlp", "natural language processing",
    "computer vision", "opencv", "pandas", "numpy", "data science",
    "ai", "artificial intelligence", "llm", "langchain", "openai",
  ],
  // Tools
  tools: [
    "git", "github", "gitlab", "bitbucket", "jira", "confluence",
    "slack", "figma", "postman", "swagger", "graphql", "rest api",
    "restful", "websocket", "grpc", "rabbitmq", "kafka",
    "playwright", "selenium", "cypress", "jest", "mocha",
    "pytest", "vitest", "storybook",
  ],
  // Soft Skills (for ATS)
  soft_skills: [
    "agile", "scrum", "kanban", "leadership", "team management",
    "project management", "communication", "problem solving",
    "critical thinking", "collaboration", "mentoring",
  ],
};

// Flatten all skills into a lookup map
const ALL_SKILLS: Map<string, string> = new Map();
for (const [category, skills] of Object.entries(SKILL_DATABASE)) {
  for (const skill of skills) {
    ALL_SKILLS.set(skill.toLowerCase(), category);
  }
}

export interface ExtractedSkill {
  name: string;
  category: string;
}

export function extractSkills(text: string): string[] {
  const normalizedText = text.toLowerCase().replace(/[^\w\s.#+\-/]/g, " ");
  const found = new Set<string>();

  for (const [skill, category] of ALL_SKILLS.entries()) {
    // Word boundary matching to avoid partial matches
    const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(?:^|\\s|,|;|\\(|\\)|\\|)${escaped}(?:$|\\s|,|;|\\(|\\)|\\|)`, "i");

    if (regex.test(` ${normalizedText} `)) {
      // Normalize display name
      const displayName = skill
        .split(" ")
        .map((w) => {
          if (["js", "css", "html", "sql", "api", "aws", "gcp", "ci/cd", "ai", "ml", "nlp", "llm", "k8s", "grpc"].includes(w)) return w.toUpperCase();
          if (w.includes(".")) return w; // keep next.js, node.js etc.
          return w.charAt(0).toUpperCase() + w.slice(1);
        })
        .join(" ");
      found.add(displayName);
    }
  }

  return Array.from(found).sort();
}
