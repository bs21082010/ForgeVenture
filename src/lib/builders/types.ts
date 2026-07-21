export interface WebsiteRequest {
  prompt: string;
  framework?: "nextjs" | "html" | "tailwind";
}

export interface WebsiteResult {
  code: string;
  preview: string;
  title: string;
  techStack: string[];
  deploymentSteps: string[];
}
