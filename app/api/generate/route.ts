import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { premise, format, additional } = await req.json();

    if (!premise || !format) {
      return NextResponse.json(
        { error: "Premise and format are required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const openai = new OpenAI({
      apiKey,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt =
      "You are an expert TV showrunner and scriptwriter. Generate a complete series bible from the user's inputs. Include: Series Logline & Elevator Pitch, Target Audience & Comparable Shows, Full Season Arc (10-13 episodes overview), Character Guide (protagonist, deuteragonist, antagonist, supporting cast with roles), Pilot Episode Structure, Episode 2 and Episode 3 outlines, Series Hooks & mysteries, and tonal style notes. Use markdown formatting with clear headers.";

    const userPrompt =
      `Show Premise:\n${premise}\n\n` +
      `Format: ${format}\n` +
      `Additional Notes: ${additional || "None"}\n\n` +
      `Generate a complete TV series bible with character guides, season arcs, and episode structure for the first 3 episodes.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      max_tokens: 2500,
      temperature: 0.9,
    });

    const output = completion.choices[0]?.message?.content || "";

    return NextResponse.json({ output });
  } catch (error: unknown) {
    console.error("Generate error:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
