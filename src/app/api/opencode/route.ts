import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, type = "website" } = body;

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const systemMessage = `You are OpenCode, an AI-powered software engineering agent integrated into VentureForge's Studio. 

Generate a complete, production-ready ${type} based on this description: "${prompt}"

Output ONLY the complete source code. No explanations, no markdown formatting.`;

    return NextResponse.json({
      success: false,
      interactive: true,
      message: `OpenCode is an interactive AI agent. To use it for ${type} generation:

1. Open your terminal
2. Run: opencode
3. In the OpenCode session, paste this prompt:
   "${prompt}"

Or use the Studio interface which will generate a premium ${type} template instantly.`,
      promptToUse: prompt,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
