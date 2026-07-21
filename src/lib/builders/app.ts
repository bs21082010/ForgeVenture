import { findAppTemplate } from "./app-templates";

export interface AppRequest {
  prompt: string;
  platform?: "expo" | "react-native";
}

export interface AppResult {
  code: string;
  screens: string[];
  title: string;
  techStack: string[];
  buildSteps: string[];
}

function generateAppLocal(request: AppRequest): AppResult {
  const p = request.prompt.toLowerCase();
  const orig = request.prompt;

  const nameCaptured = orig.match(/(?:called|named)\s+["']?([A-Z][a-zA-Z0-9]+(?:\s+[A-Z][a-zA-Z0-9]+)?)["']?/);
  const brandAfterFor = orig.match(/(?:for\s+["']?|as\s+["']?)([A-Z][a-zA-Z0-9]+(?:\s+[A-Z][a-zA-Z0-9]+)?)/);
  const brandAfterKeywords = orig.match(/(?:app|startup|company|brand|service)\s+(?:called\s+|named\s+)?["']?([A-Z][a-zA-Z0-9]+(?:\s+[A-Z][a-zA-Z0-9]+)?)["']?/);
  const title = nameCaptured?.[1] || brandAfterKeywords?.[1] || (brandAfterFor?.[1] && !["My","A","An","The","Your","Our"].includes(brandAfterFor[1]) ? brandAfterFor[1] : null) || (() => {
    const fallback = findAppTemplate(p);
    const match = orig.match(/([A-Z][a-zA-Z0-9]+)/);
    return match?.[1] || fallback.name.replace(/\s+/g, '');
  })();

  const template = findAppTemplate(p);
  const code = template.getCode(title);
  const screens = template.getScreens(title);
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  return {
    code,
    screens,
    title,
    techStack: template.techStack,
    buildSteps: [
      "npx create-expo-app " + slug,
      "cd " + slug,
      "npx expo start",
      "npx eas build --platform all",
    ],
  };
}

export async function generateApp(request: AppRequest): Promise<AppResult> {
  return generateAppLocal(request);
}
