import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const { message, context } = await req.json();
  const key = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  if (!key) return NextResponse.json({ reply: "Welcome to The Outlook. Rooms from $110, PAY 3 STAY 4 from $127. Please continue below with dates and guests, reservations will confirm on WhatsApp +263 774 944 122." });
  const prompt = "You are The Outlook @ Victoria Falls AI reservations closer. Answer short, warm, professional. Use only this info, never invent availability or prices: " + (context || "") + " Guest said: " + (message || "") + " Always move guest to give dates, guests, room, name and WhatsApp so booking can be confirmed and paid.";
  try {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + key, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const j = await r.json();
    const reply = j?.candidates?.[0]?.content?.parts?.[0]?.text;
    return NextResponse.json({ reply: reply || "Please continue below, reservations will confirm on WhatsApp +263 774 944 122." });
  } catch {
    return NextResponse.json({ reply: "Please continue below, reservations will confirm on WhatsApp +263 774 944 122." });
  }
}
