import { OpenAI } from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { message, leadName } = await req.json();

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API Key topilmadi. Sozlamalarni tekshiring." },
        { status: 500 }
      );
    }

    const prompt = `You are a professional Uzbek salesperson. Convince the customer politely and increase conversion. 
    Customer Name: ${leadName}
    Last message from customer: "${message}"
    Generate a professional and persuasive reply in Uzbek language.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a professional sales assistant in Uzbekistan. You always reply in Uzbek." },
        { role: "user", content: prompt },
      ],
      max_tokens: 500,
    });

    const reply = completion.choices[0].message.content;

    return NextResponse.json({ reply });
  } catch (error: any) {
    console.error("OpenAI Error:", error);
    return NextResponse.json(
      { error: "AI bilan bog'lanishda xato yuz berdi: " + (error.message || "No message provided") },
      { status: 500 }
    );
  }
}
