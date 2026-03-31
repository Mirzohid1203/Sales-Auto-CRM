import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  addDoc, 
  serverTimestamp, 
  doc, 
  getDoc,
  updateDoc
} from "firebase/firestore";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { message } = body;

    if (!message || !message.text) {
      return NextResponse.json({ ok: true });
    }

    const chatId = message.chat.id.toString();
    const text = message.text;
    const name = message.from.first_name + (message.from.last_name ? ` ${message.from.last_name}` : "");
    const username = message.from.username;

    // How to know which CRM user this belongs to?
    // For this SaaS, we'll assume the USER ID is passed as a query param or part of the URL
    // In a real production system, the webhook URL for each user would be unique
    const url = new URL(req.url);
    const userId = url.searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 });
    }

    // 1. Get User's Bot Token from Firestore
    const userDoc = await getDoc(doc(db, "users", userId));
    if (!userDoc.exists()) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    const userData = userDoc.data();
    const botToken = userData.telegramBotToken;

    if (!botToken) {
       return NextResponse.json({ error: "Bot token not configured" }, { status: 400 });
    }

    // 2. Find or Create Lead
    let leadId = "";
    const leadsRef = collection(db, "leads");
    const leadQuery = query(leadsRef, where("userId", "==", userId), where("phone", "==", chatId)); // Using chatId as unique phone for demo
    const leadSnapshot = await getDocs(leadQuery);

    if (leadSnapshot.empty) {
      const newLead = await addDoc(leadsRef, {
        userId,
        name: name || username || "Telegram User",
        phone: chatId, // Storing chatId as phone for telegram leads
        source: "telegram",
        status: "new",
        createdAt: serverTimestamp(),
      });
      leadId = newLead.id;
    } else {
      leadId = leadSnapshot.docs[0].id;
    }

    // 3. Save User Message
    await addDoc(collection(db, "messages"), {
      leadId,
      userId,
      text,
      sender: "user",
      createdAt: serverTimestamp(),
    });

    // 4. Auto-Reply using AI
    const prompt = `You are a professional Uzbek salesperson. A customer from Telegram just messaged you.
    Customer Name: ${name}
    Message: "${text}"
    Reply politely in Uzbek to convert them into a sale.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
    });

    const aiReply = completion.choices[0].message.content || "Tez orada javob beramiz.";

    // 5. Save Bot Message
    await addDoc(collection(db, "messages"), {
      leadId,
      userId,
      text: aiReply,
      sender: "bot",
      createdAt: serverTimestamp(),
    });

    // 6. Send Message back to Telegram
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: aiReply,
      }),
    });

    return NextResponse.json({ ok: true });
  } catch (error: any) {
    console.error("Telegram Webhook Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
