import { deepSeekChat, isDeepSeekSet, isDeepSeekUsable, validateDeepSeek, invalidateDeepSeek } from "./deepseek-client";
import { geminiGenerate, isGeminiSet } from "./gemini-client";
import { chatCompletion, getModel, isApiKeySet, checkOllama } from "./openai-client";

export type AIProvider = "deepseek" | "gemini" | "openai" | "ollama";

export async function getAvailableProvider(): Promise<AIProvider | null> {
  if (isDeepSeekSet() && isDeepSeekUsable() === true) return "deepseek";
  if (isDeepSeekSet() && isDeepSeekUsable() === null) {
    validateDeepSeek().then(v => { if (!v) invalidateDeepSeek(); }).catch(() => invalidateDeepSeek());
  }
  if (isGeminiSet()) return "gemini";
  if (isApiKeySet()) return "openai";
  const hasOllama = await checkOllama();
  if (hasOllama) return "ollama";
  if (isDeepSeekSet() && isDeepSeekUsable() === true) return "deepseek";
  return null;
}

export async function isAnyAI(): Promise<boolean> {
  return (await getAvailableProvider()) !== null;
}

export async function aiChat(
  systemPrompt: string,
  userPrompt: string,
  options?: { temperature?: number; maxTokens?: number }
): Promise<string> {
  if (isDeepSeekUsable() === null && isDeepSeekSet()) {
    validateDeepSeek().then(v => { if (!v) invalidateDeepSeek(); }).catch(() => invalidateDeepSeek());
  }

  if (isDeepSeekUsable() === true) {
    try {
      return await deepSeekChat(userPrompt, systemPrompt);
    } catch (err) {
      console.error("DeepSeek failed, trying next provider:", err);
      invalidateDeepSeek();
    }
  }

  if (isGeminiSet()) {
    try {
      return await geminiGenerate(userPrompt, systemPrompt);
    } catch (err) {
      console.error("Gemini failed, trying next provider:", err);
    }
  }

  if (isApiKeySet()) {
    try {
      return await chatCompletion(getModel(), systemPrompt, userPrompt, options);
    } catch (err) {
      console.error("OpenAI failed:", err);
    }
  }

  const hasOllama = await checkOllama();
  if (hasOllama) {
    try {
      return await chatCompletion(getModel(), systemPrompt, userPrompt, options);
    } catch (err) {
      console.error("Ollama failed:", err);
    }
  }

  throw new Error(
    "No AI provider available. Set DEEPSEEK_API_KEY (free at platform.deepseek.com), GEMINI_API_KEY (free at aistudio.google.com/apikey), or run Ollama locally."
  );
}

export async function aiJsonCompletion<T = unknown>(
  systemPrompt: string,
  userPrompt: string,
  options?: { temperature?: number; maxTokens?: number }
): Promise<T> {
  const text = await aiChat(systemPrompt, userPrompt, options);
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("AI response did not contain valid JSON:\n" + text.slice(0, 500));
  return JSON.parse(jsonMatch[0]) as T;
}
