import { NextRequest, NextResponse } from "next/server";
import {
  generateBusinessIdeas,
  generatePredictions,
  explainDecision,
} from "@/lib/ai/gpt-bridge";
import { generateMarketingIdeas } from "@/lib/ai/creativity-sandbox";
import { generateForesight } from "@/lib/ai/foresight";
import { generateExplainability, rankSuggestions } from "@/lib/ai/explainable";
import {
  createDefaultWorkflow,
  advanceWorkflow,
  generateAISectionDraft,
} from "@/lib/ai/workflow";
import { getModel, chatCompletion, isApiKeySet, checkOllama } from "@/lib/ai/openai-client";
import { isGeminiSet, geminiChat } from "@/lib/ai/gemini-client";
import { isDeepSeekSet, isDeepSeekUsable, validateDeepSeek, invalidateDeepSeek, deepSeekChat } from "@/lib/ai/deepseek-client";
import type {
  CreativityRequest,
  ForesightRequest,
  AISuggestion,
} from "@/types/ai";

const CHAT_SYSTEM_PROMPT = `You are VentureForge AI, a helpful business assistant. You help entrepreneurs with:
- Business strategy and planning
- Marketing and branding ideas
- Financial planning and projections
- Market research and analysis
- Product development advice
- Leadership and team building
- Any business-related questions

Be concise, practical, and actionable. Give specific steps when possible. Use plain text with bullet points for lists. No JSON, no code blocks - just natural helpful conversation.`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body;

    if (action === "generate") {
      const result = await generateBusinessIdeas(
        body.industry || "Technology",
        body.region || "global",
        body.count || 5
      );
      return NextResponse.json(result);
    }

    if (action === "predict") {
      const result = await generatePredictions(
        body.assumptions || [],
        body.horizon || 5
      );
      return NextResponse.json(result);
    }

    if (action === "explain") {
      const result = await explainDecision(
        body.decisionType || "GENERAL",
        body.inputs || {}
      );
      return NextResponse.json(result);
    }

    if (action === "workflow") {
      const config = createDefaultWorkflow(body.planId || "");
      let current = config;
      const steps = body.steps || 1;
      for (let i = 0; i < steps && current.status !== "COMPLETED"; i++) {
        current = advanceWorkflow(current);
      }
      const sectionDraft = generateAISectionDraft(
        body.sectionType || "EXECUTIVE_SUMMARY",
        body.context || {}
      );
      return NextResponse.json({ workflow: current, draft: sectionDraft });
    }

    if (action === "chat") {
      const msg = body.message || "";
      const ctx = body.businessContext || "your business";

      const hasAI = isDeepSeekSet() || isGeminiSet() || isApiKeySet() || await checkOllama();
      if (hasAI) {
        try {
          let response: string;
          if (isDeepSeekSet() && isDeepSeekUsable()) {
            response = await deepSeekChat(msg, CHAT_SYSTEM_PROMPT.replace(/your business/g, ctx));
          } else if (isGeminiSet()) {
            response = await geminiChat(msg, CHAT_SYSTEM_PROMPT.replace(/your business/g, ctx));
          } else {
            response = await chatCompletion(getModel(), CHAT_SYSTEM_PROMPT.replace(/your business/g, ctx), msg);
          }
          if (response) return NextResponse.json({ response });
        } catch (err) {
          console.error("Chat AI failed, using template fallback:", err);
        }
      }

      const words = msg.toLowerCase().split(/\s+/).filter((w: string) => w.length > 3);
      const topic = words.slice(0, 5).join(" ") || "this topic";
      let response = `Great question about "${topic}" for ${ctx}.\n\nHere's my perspective:\n\n• Context matters: The right approach depends on your specific situation, resources, and goals.\n\n• Start small: Test your assumptions before committing significant resources.\n\n• Focus on impact: Prioritize the 20% of efforts that create 80% of results.\n\n• Stay flexible: Be ready to adjust based on what you learn.\n\n• Get feedback: Talk to customers, peers, and mentors.\n\n• Take action: The best plan executed today beats the perfect plan executed next month.`;
      return NextResponse.json({ response });
    }

    if (action === "creativity") {
      const hasAI = isDeepSeekSet() || isGeminiSet() || isApiKeySet() || await checkOllama();
      if (hasAI) {
        try {
          const result = await generateMarketingIdeas({
            planId: body.planId || "",
            type: body.type || "MARKETING",
            context: body.context || body.industry || "Technology",
            targetAudience: body.targetAudience || "",
            tone: body.tone || "professional",
            constraints: body.constraints,
            followUp: body.followUp || undefined,
          });
          return NextResponse.json(result);
        } catch (err) {
          console.error("Creativity AI failed, using local:", err);
        }
      }
      // Local fallback
      const result = await generateMarketingIdeas({
        planId: body.planId || "",
        type: body.type || "MARKETING",
        context: body.context || body.industry || "Technology",
        targetAudience: body.targetAudience || "",
        tone: body.tone || "professional",
        constraints: body.constraints,
        followUp: body.followUp || undefined,
      });
      return NextResponse.json(result);
    }

    if (action === "foresight") {
      const result = await generateForesight({
        industry: body.industry || "Technology",
        region: body.region || "global",
        timeframe: body.timeframe || 5,
        factors: body.factors || body.focusAreas || [],
      });
      return NextResponse.json(result);
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "AI processing failed";
    const isVisionError = message.includes("does not support image");
    return NextResponse.json(
      {
        error: isVisionError
          ? "No AI available. Set DEEPSEEK_API_KEY (free at platform.deepseek.com), GEMINI_API_KEY (free at aistudio.google.com/apikey), or run Ollama locally."
          : message,
        fallback: true,
      },
      { status: 500 }
    );
  }
}
