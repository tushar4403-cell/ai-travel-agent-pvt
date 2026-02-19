import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { city, vibe } = await req.json();

    if (!city) {
      return NextResponse.json({ error: "City is required" }, { status: 400 });
    }

    const prompt = `You are a world-class travel planner. Generate a 3-day itinerary for "${city}" with the vibe: "${vibe || "hidden gems and local culture"}".

Return ONLY valid JSON (no markdown, no explanation) in this exact structure:
{
  "days": [
    {
      "day": 1,
      "theme": "Short evocative day theme (4-6 words)",
      "activities": [
        {
          "time": "Morning",
          "title": "Place name",
          "desc": "2 sentences: what to do and a local insider tip.",
          "tag": "One of: Hidden gem | Local insight | Must-see | Foodie pick | Night life | Off the map | Sunset view | Cultural | Adventure",
          "address": "Full real street address in ${city}"
        },
        {
          "time": "Afternoon",
          "title": "Place name",
          "desc": "2 sentences: what to do and a local insider tip.",
          "tag": "tag here",
          "address": "Full real street address in ${city}"
        },
        {
          "time": "Evening",
          "title": "Place name",
          "desc": "2 sentences: what to do and a local insider tip.",
          "tag": "tag here",
          "address": "Full real street address in ${city}"
        }
      ]
    },
    {
      "day": 2,
      "theme": "Different evocative theme",
      "activities": [
        { "time": "Morning", "title": "...", "desc": "...", "tag": "...", "address": "..." },
        { "time": "Afternoon", "title": "...", "desc": "...", "tag": "...", "address": "..." },
        { "time": "Evening", "title": "...", "desc": "...", "tag": "...", "address": "..." }
      ]
    },
    {
      "day": 3,
      "theme": "Another unique theme",
      "activities": [
        { "time": "Morning", "title": "...", "desc": "...", "tag": "...", "address": "..." },
        { "time": "Afternoon", "title": "...", "desc": "...", "tag": "...", "address": "..." },
        { "time": "Evening", "title": "...", "desc": "...", "tag": "...", "address": "..." }
      ]
    }
  ]
}

Important rules:
- ALL places must actually exist in ${city}
- ALL addresses must be real and specific to ${city}
- Match the vibe "${vibe}" throughout all 3 days
- Each day theme must be unique and evocative
- Do NOT use Tokyo or Japan references unless the city is actually Tokyo or Japan`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1500,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      throw new Error(`Anthropic API error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.content?.[0]?.text || "";
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate itinerary. Please try again." },
      { status: 500 }
    );
  }
}
