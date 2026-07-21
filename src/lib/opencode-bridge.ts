import { execSync } from "child_process";
import { writeFileSync, mkdirSync, readFileSync } from "fs";
import { join } from "path";

export interface OpenCodeRequest {
  prompt: string;
  type: "website" | "game" | "app" | "research";
}

export interface OpenCodeResult {
  success: boolean;
  output: string;
  error?: string;
}

export function callOpenCode(request: OpenCodeRequest): OpenCodeResult {
  try {
    const tmpDir = join(process.cwd(), ".opencode-gen");
    mkdirSync(tmpDir, { recursive: true });

    const promptFile = join(tmpDir, "prompt.md");
    const promptContent = `Generate a ${request.type} based on this description:

${request.prompt}

Output only the complete code/source. No explanations.`;
    writeFileSync(promptFile, promptContent, "utf-8");

    try {
      const result = execSync(
        `npx opencode "${promptContent.replace(/"/g, '\\"')}" --yes 2>&1`,
        {
          timeout: 120_000,
          cwd: process.cwd(),
          encoding: "utf-8",
          maxBuffer: 10 * 1024 * 1024,
        }
      );
      return { success: true, output: result };
    } catch (execError: any) {
      return {
        success: false,
        output: execError.stdout || "",
        error: execError.message || "OpenCode execution failed",
      };
    }
  } catch (err: any) {
    return { success: false, output: "", error: err.message };
  }
}
