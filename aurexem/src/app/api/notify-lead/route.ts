export async function POST(req: Request) {
  try {
    const { email, conversation } = await req.json();
    const apiKey = process.env.RESEND_API_KEY;
    const notifyEmail = process.env.NOTIFY_EMAIL;

    if (!apiKey || !notifyEmail) {
      console.log("New lead (email not configured yet):", { email, conversation });
      return Response.json({ ok: true, delivered: false });
    }

    const transcript = conversation
      .map((m: { role: string; content: string }) =>
        `${m.role === "user" ? "Visitor" : "Aria"}: ${m.content}`
      )
      .join("\n");

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Aria <onboarding@resend.dev>",
        to: notifyEmail,
        subject: `New lead from Aurexem website - ${email}`,
        text: `New qualified lead!\n\nLead email: ${email}\n\n--- Conversation ---\n${transcript}`,
      }),
    });

    const resendData = await resendRes.json();
    console.log("Resend response:", JSON.stringify(resendData));

    return Response.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("Lead notify route failed:", err);
    return Response.json({ ok: false });
  }
}