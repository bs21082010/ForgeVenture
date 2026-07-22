import { findAppTemplate } from "./app-templates";
import { aiJsonCompletion, isAnyAI } from "@/lib/ai/ai-client";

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

async function generateAppWithAI(request: AppRequest): Promise<AppResult | null> {
  const available = await isAnyAI();
  if (!available) return null;

  const platform = request.platform === "react-native" ? "React Native CLI" : "Expo";
  const systemPrompt = `You are an expert React Native developer. Generate a complete, polished ${platform} app based on the user's description.

Requirements:
- Generate the main App.tsx file with full implementation (imports, styles, logic)
- Include 2-4 screens with navigation (React Navigation or simple state-based)
- Use StyleSheet for all styling with a clean, modern design system
- Include real functionality — not just UI, but working interactions
- Handle edge cases (empty states, errors, loading)
- Theme: dark background (#0a0a1a), accent colors, clean typography
- No placeholders, no TODOs

Return ONLY valid JSON: {"code":"full App.tsx source","screens":["Screen1","Screen2",...],"title":"App Name","techStack":["React Native","Expo","..."]}`;

  const userPrompt = `Create a ${platform} app based on: "${request.prompt}". Make it unique, polished, and fully functional.`;

  try {
    const result = await aiJsonCompletion<AppResult>(systemPrompt, userPrompt, {
      temperature: 0.8,
      maxTokens: 4096,
    });
    if (!result.code || !result.title) return null;
    return {
      ...result,
      buildSteps: [
        `npx create-expo-app ${result.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        "cd " + result.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        "npx expo start",
      ],
    };
  } catch (err) {
    console.error("AI app generation failed:", err);
    return null;
  }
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
  const aiResult = await generateAppWithAI(request);
  if (aiResult) return aiResult;
  return generateAppLocal(request);
}
