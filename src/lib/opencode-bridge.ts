import { execSync, spawn } from "child_process";
import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";
import { chatCompletion, getModel, checkOllama } from "@/lib/ai/openai-client";
import { geminiGenerate, isGeminiSet } from "@/lib/ai/gemini-client";

export interface OpenCodeRequest {
  prompt: string;
  type: "website" | "game" | "app" | "research";
}

export interface OpenCodeResult {
  success: boolean;
  output: string;
  error?: string;
}

const OPENCODE_SERVE_PORT = parseInt(process.env.OPENCODE_SERVE_PORT || "4096");
const OPENCODE_SERVE_URL = `http://127.0.0.1:${OPENCODE_SERVE_PORT}`;

let serverStarted = false;

function isOpenCodeInstalled(): boolean {
  try {
    execSync("npx opencode --version 2>&1", { timeout: 10_000, encoding: "utf-8", stdio: "pipe" });
    return true;
  } catch {
    return false;
  }
}

async function ensureServerRunning(): Promise<boolean> {
  if (serverStarted) return true;
  try {
    const res = await fetch(`${OPENCODE_SERVE_URL}/doc`, { signal: AbortSignal.timeout(3000) });
    if (res.ok) { serverStarted = true; return true; }
  } catch {}

  try {
    const child = spawn("npx", ["opencode", "serve", "--port", String(OPENCODE_SERVE_PORT), "--hostname", "127.0.0.1"], {
      cwd: process.cwd(),
      stdio: "ignore",
      detached: true,
    });
    child.unref();
    for (let i = 0; i < 15; i++) {
      await new Promise(r => setTimeout(r, 1000));
      try {
        const res = await fetch(`${OPENCODE_SERVE_URL}/doc`, { signal: AbortSignal.timeout(2000) });
        if (res.ok) { serverStarted = true; return true; }
      } catch {}
    }
  } catch {}
  return false;
}

async function callOpenCodeServer(systemPrompt: string, userPrompt: string, maxTokens = 4096): Promise<string | null> {
  const running = await ensureServerRunning();
  if (!running) return null;

  const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;
  try {
    const result = execSync(
      `npx opencode run --attach ${OPENCODE_SERVE_URL} "${fullPrompt.replace(/"/g, '\\"').replace(/\n/g, '\\n')}" 2>&1`,
      { timeout: Math.min(maxTokens * 50, 300_000), cwd: process.cwd(), encoding: "utf-8", maxBuffer: 10 * 1024 * 1024 }
    );
    const cleaned = result.replace(/^.*?```/s, '').replace(/```\s*$/, '').trim();
    return cleaned || result.trim();
  } catch (err: any) {
    console.error("OpenCode server call failed:", err.message);
    return null;
  }
}

export async function callOpenCodeAI(
  systemPrompt: string,
  userPrompt: string,
  maxTokens = 4096
): Promise<string> {
  const ocResult = await callOpenCodeServer(systemPrompt, userPrompt, maxTokens);
  if (ocResult) return ocResult;

  try {
    const hasOllama = await checkOllama();
    if (hasOllama) {
      return await chatCompletion(getModel(), systemPrompt, userPrompt, { maxTokens });
    }
  } catch {}

  if (isGeminiSet()) {
    try {
      return await geminiGenerate(userPrompt, systemPrompt);
    } catch (err: any) {
      console.error("Gemini failed:", err.message);
    }
  }

  throw new Error("No AI provider available for OpenCode generation");
}

export function callOpenCodeCLI(request: OpenCodeRequest): OpenCodeResult {
  try {
    const tmpDir = join(process.cwd(), ".opencode-gen");
    mkdirSync(tmpDir, { recursive: true });

    const promptContent = `Generate a ${request.type} based on this description:\n\n${request.prompt}\n\nOutput only the complete code/source. No explanations.`;

    try {
      const result = execSync(
        `npx opencode "${promptContent.replace(/"/g, '\\"')}" --yes 2>&1`,
        { timeout: 120_000, cwd: process.cwd(), encoding: "utf-8", maxBuffer: 10 * 1024 * 1024 }
      );
      return { success: true, output: result };
    } catch (execError: any) {
      return { success: false, output: execError.stdout || "", error: execError.message || "OpenCode execution failed" };
    }
  } catch (err: any) {
    return { success: false, output: "", error: err.message };
  }
}
