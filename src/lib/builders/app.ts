import { findAppTemplate } from "./app-templates";
import { callOpenCodeAI } from "@/lib/opencode-bridge";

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
  preview: string;
}

async function generateAppWithAI(request: AppRequest): Promise<AppResult | null> {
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
- For AI features (speech, camera, translation, etc.), use real RN libraries with mock/fallback implementations: expo-speech for TTS, expo-camera for photos, expo-image-picker for gallery, i18n-js for translation, expo-clipboard for copy-paste, expo-notifications for push alerts

Also generate a "preview" HTML snippet: a phone-mockup div with dark rounded frame, notch, and each screen as a card showing its UI elements (headers, buttons, lists, colors). Style it inline.

Return ONLY valid JSON: {"code":"full App.tsx source","screens":["Screen1","Screen2",...],"title":"App Name","techStack":["React Native","Expo","..."],"preview":"<div>phone mockup HTML</div>"}`;

  const userPrompt = `Create a ${platform} app based on: "${request.prompt}". Make it unique, polished, and fully functional. Include a visual phone preview. Return ONLY valid JSON.`;

  try {
    const text = await callOpenCodeAI(systemPrompt, userPrompt, 4096);
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return null;
    const result = JSON.parse(jsonMatch[0]) as AppResult;
    if (!result.code || !result.title) return null;
    return {
      ...result,
      preview: result.preview || generateDefaultPreview(result),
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

function generateDefaultPreview(result: Pick<AppResult, 'title' | 'screens' | 'techStack'>): string {
  const primary = result.techStack?.[0]?.toLowerCase().includes('expo') ? '#22c55e' : '#6366f1';
  const screensHtml = result.screens.map((s, i) => `
    <div style="background:${i % 2 === 0 ? '#1a1a2e' : '#16213e'};border-radius:12px;padding:16px;margin-bottom:12px;border:1px solid rgba(255,255,255,0.08)">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
        <div style="width:8px;height:8px;border-radius:50%;background:${primary}"></div>
        <span style="color:#e2e8f0;font-size:14px;font-weight:600">${s}</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        ${['Header', 'Content', 'Button', 'List', 'Footer'].map(el => `
          <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.06);border-radius:8px;padding:8px 12px;font-size:11px;color:#94a3b8;display:flex;align-items:center;gap:6px">
            <span style="color:${primary};font-size:14px">▢</span> ${el}
          </div>`).join('')}
      </div>
      <div style="margin-top:12px;display:flex;gap:8px">
        <div style="flex:1;height:6px;background:rgba(255,255,255,0.06);border-radius:3px"></div>
        <div style="flex:2;height:6px;background:rgba(255,255,255,0.04);border-radius:3px"></div>
      </div>
    </div>`).join('');
  const screenDots = result.screens.map((_, i) =>
    `<span style="width:6px;height:6px;border-radius:50%;background:${i === 0 ? primary : 'rgba(255,255,255,0.15)'};display:inline-block"></span>`).join('');
  return `<div style="max-width:320px;margin:0 auto;background:#0f0f23;border-radius:36px;border:3px solid #2a2a4a;padding:12px;box-shadow:0 20px 60px rgba(0,0,0,0.8);font-family:system-ui,-apple-system,sans-serif">
    <div style="display:flex;justify-content:center;margin-bottom:16px">
      <div style="width:120px;height:24px;background:#1a1a3e;border-radius:0 0 16px 16px;display:flex;align-items:center;justify-content:center;gap:6px">
        <div style="width:8px;height:8px;border-radius:50%;background:#2a2a5a"></div>
        <div style="width:40px;height:4px;border-radius:2px;background:#2a2a5a"></div>
      </div>
    </div>
    <div style="background:linear-gradient(135deg,${primary}22,transparent);border-radius:16px;padding:16px 16px 8px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
        <span style="color:#e2e8f0;font-size:13px;font-weight:700">9:41</span>
        <div style="display:flex;gap:4px">${['▮','▮','▮'].map(() => `<span style="width:12px;height:2px;background:#e2e8f0;border-radius:1px;display:inline-block"></span>`).join('')}</div>
      </div>
      <div style="margin-bottom:12px">
        <span style="color:#e2e8f0;font-size:18px;font-weight:700">${result.title}</span>
        <div style="font-size:11px;color:#64748b;margin-top:2px">${result.screens.length} screens</div>
      </div>
      <div style="display:flex;gap:4px;margin-bottom:16px">${screenDots}</div>
    </div>
    <div style="padding:12px 8px;max-height:320px;overflow-y:auto">${screensHtml}</div>
    <div style="display:flex;justify-content:center;padding-top:8px;border-top:1px solid rgba(255,255,255,0.06)">
      <div style="width:120px;height:4px;background:#2a2a4a;border-radius:2px"></div>
    </div>
  </div>`;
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
    preview: generateDefaultPreview({ title, screens, techStack: template.techStack }),
  };
}

export async function generateApp(request: AppRequest): Promise<AppResult> {
  const aiResult = await generateAppWithAI(request);
  if (aiResult) return aiResult;
  return generateAppLocal(request);
}
