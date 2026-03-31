import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { 
  collection, 
  query, 
  where, 
  getDocs, 
  addDoc, 
  serverTimestamp, 
  Timestamp,
  doc,
  getDoc
} from "firebase/firestore";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function GET(req: Request) {
  try {
    // 1. Find leads that haven't been messaged in 24 hours
    // This is a simplified version for demo/production foundation
    const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const dayAgoTimestamp = Timestamp.fromDate(dayAgo);

    const leadsQuery = query(
      collection(db, "leads"),
      where("status", "!=", "closed"),
      where("createdAt", "<=", dayAgoTimestamp) // Simple check: created > 24h ago
    );

    const leadsSnapshot = await getDocs(leadsQuery);
    const results = [];

    for (const leadDoc of leadsSnapshot.docs) {
      const lead = leadDoc.data();
      const leadId = leadDoc.id;

      // Check if there are any messages in the last 24h
      const messagesQuery = query(
        collection(db, "messages"),
        where("leadId", "==", leadId),
        where("createdAt", ">", dayAgoTimestamp)
      );
      const messagesSnapshot = await getDocs(messagesQuery);

      if (messagesSnapshot.empty) {
        // No activity in 24h -> Send follow-up
        const userId = lead.userId;
        const userDoc = await getDoc(doc(db, "users", userId));
        const userData = userDoc.data();
        const botToken = userData?.telegramBotToken;

        const prompt = `This lead (${lead.name}) has been inactive for 24 hours. They are in the stage: ${lead.status}.
        Generate a polite and persuasive follow-up message in Uzbek to encourage them to continue the conversation.`;

        const completion = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages: [{ role: "user", content: prompt }],
        });

        const followUpText = completion.choices[0].message.content || "Xayrli kun! Savollaringiz bormi?";

        // Save Bot Message
        await addDoc(collection(db, "messages"), {
          leadId,
          userId,
          text: followUpText,
          sender: "bot",
          createdAt: serverTimestamp(),
        });

        // If it's a telegram lead, send it
        if (lead.source === "telegram" && botToken) {
          await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: lead.phone, // chatId stored in phone for telegram leads
              text: followUpText,
            }),
          });
        }

        results.push({ leadId, status: "Followed up" });
      }
    }

    return NextResponse.json({ 
      success: true, 
      processed: leadsSnapshot.docs.length,
      followedUp: results 
    });
  } catch (error: any) {
    console.error("Auto Follow-up Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
