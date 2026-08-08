// app/api/chat/route.ts
//
// Uses Groq (free, fast) instead of Gemini.
// Add to .env.local:  GROQ_API_KEY=gsk_your_key_here

export async function POST(req: Request) {
  try {
    const { systemPrompt, messages } = await req.json();

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return Response.json(
        { reply: "Chat isn't configured yet — missing GROQ_API_KEY." },
        { status: 500 }
      );
    }

    const groqMessages = [
      { role: "system", content: systemPrompt },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.content,
      })),
    ];

    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: groqMessages,
        temperature: 0.7,
        max_tokens: 300,
      }),
    });

    const data = await res.json();
    console.log("Groq raw response:", JSON.stringify(data));

    const reply =
      data?.choices?.[0]?.message?.content ||
      "Sorry, I couldn't generate a reply just now.";

    return Response.json({ reply });
  } catch (err) {
    console.error("Groq call failed:", err);
    return Response.json(
      { reply: "Something went wrong on my end. Mind trying again?" },
      { status: 500 }
    );
  }
}