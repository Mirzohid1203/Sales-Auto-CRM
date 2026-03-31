"use client";

import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { 
  collection, 
  onSnapshot, 
  query, 
  where, 
  orderBy, 
  addDoc, 
  serverTimestamp 
} from "firebase/firestore";
import { useEffect, useState, useRef } from "react";
import { Lead, Message } from "@/types";
import { 
  Send, 
  User, 
  Bot, 
  Sparkles, 
  Search,
  MessageSquare,
  Clock,
  CheckCheck
} from "lucide-react";
import toast from "react-hot-toast";
import { format } from "date-fns";
import { uz } from "date-fns/locale";

export default function MessagesPage() {
  const { user } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) return;

    const leadsQuery = query(collection(db, "leads"), where("userId", "==", user.id));
    const unsubscribeLeads = onSnapshot(leadsQuery, (snapshot) => {
      setLeads(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Lead)));
    });

    return () => unsubscribeLeads();
  }, [user]);

  useEffect(() => {
    if (!selectedLead || !user) return;

    const messagesQuery = query(
      collection(db, "messages"),
      where("leadId", "==", selectedLead.id),
      where("userId", "==", user.id),
      orderBy("createdAt", "asc")
    );

    const unsubscribeMessages = onSnapshot(messagesQuery, (snapshot) => {
      setMessages(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Message)));
    });

    return () => unsubscribeMessages();
  }, [selectedLead, user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e?: React.FormEvent, textToUse?: string) => {
    e?.preventDefault();
    const finalMsg = textToUse || inputText;
    if (!finalMsg.trim() || !selectedLead || !user) return;

    const messageData = {
      leadId: selectedLead.id,
      userId: user.id,
      text: finalMsg,
      sender: "user",
      createdAt: serverTimestamp(),
    };

    try {
      setInputText("");
      await addDoc(collection(db, "messages"), messageData);
    } catch (error: any) {
      toast.error("Xabarni yuborishda xato: " + error.message);
    }
  };

  const handleAIReply = async () => {
    if (!selectedLead || !user || messages.length === 0) {
      toast.error("Mijoz bilan kamida bitta xabar bo'lishi kerak!");
      return;
    }

    setLoadingAI(true);
    try {
      const lastUserMessage = [...messages].reverse().find(m => m.sender === "user")?.text;
      
      const response = await fetch("/api/ai/reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: lastUserMessage || messages[messages.length - 1].text,
          leadName: selectedLead.name
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "AI javobini olishda xatolik");

      await addDoc(collection(db, "messages"), {
        leadId: selectedLead.id,
        userId: user.id,
        text: data.reply,
        sender: "bot",
        createdAt: serverTimestamp(),
      });
      
      toast.success("AI javob berdi!", { icon: "🤖" });
    } catch (error: any) {
      toast.error("AI xatoligi: " + error.message);
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <div className="h-[calc(100vh-160px)] flex bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      <div className="w-80 border-r border-gray-50 flex flex-col">
        <div className="p-6 border-b border-gray-50">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Xabarlar</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Qidiruv..."
              className="w-full rounded-xl border border-gray-100 bg-gray-50 py-2 pl-10 pr-4 text-sm focus:border-indigo-500 focus:outline-none transition-all"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
          {leads.map((lead) => (
            <button
              key={lead.id}
              onClick={() => setSelectedLead(lead)}
              className={`w-full flex items-center gap-4 p-5 text-left transition-all ${
                selectedLead?.id === lead.id 
                  ? "bg-indigo-50/50 border-l-4 border-indigo-500" 
                  : "hover:bg-gray-50 bg-white"
              }`}
            >
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-50 to-indigo-100 flex items-center justify-center text-indigo-600 font-bold shadow-sm">
                {lead.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h4 className="text-sm font-bold text-gray-900 truncate">{lead.name}</h4>
                  <span className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter ml-2">
                    {lead.source}
                  </span>
                </div>
                <p className="text-xs text-gray-500 truncate mt-1">Chatni boshlash uchun bosing...</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-gray-50/30 relative">
        {selectedLead ? (
          <>
            <div className="p-4 px-6 border-b border-gray-100 bg-white flex items-center justify-between shadow-sm sticky top-0 z-10">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">
                  {selectedLead.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-md">{selectedLead.name}</h3>
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                    <p className="text-xs text-emerald-600 font-medium tracking-wide">Online</p>
                  </div>
                </div>
              </div>
              <button
                onClick={handleAIReply}
                disabled={loadingAI}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg hover:shadow-indigo-500/20 active:scale-95 transition-all disabled:opacity-50"
              >
                <Sparkles className={`h-4 w-4 ${loadingAI ? 'animate-pulse' : 'animate-bounce'}`} />
                {loadingAI ? "AI o'ylamoqda..." : "AI Javobi"}
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex gap-3 max-w-[75%] ${message.sender === "user" ? "flex-row-reverse" : "flex-row"}`}>
                    <div className={`mt-auto h-8 w-8 min-w-[32px] rounded-xl flex items-center justify-center shadow-sm ${
                      message.sender === "user" ? "bg-indigo-600 text-white" : "bg-white text-indigo-600 border border-indigo-50"
                    }`}>
                      {message.sender === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>
                    <div className="space-y-1">
                      <div className={`rounded-2xl px-5 py-3 shadow-sm ${
                        message.sender === "user" 
                          ? "bg-indigo-600 text-white rounded-tr-none" 
                          : "bg-white border border-gray-100/50 text-gray-800 rounded-tl-none"
                      }`}>
                        <p className="text-sm leading-relaxed">{message.text}</p>
                      </div>
                      <div className={`flex items-center gap-1.5 px-2 ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                        <Clock className="h-3 w-3 text-gray-400" />
                        <span className="text-[10px] text-gray-400 font-medium">
                          {message.createdAt?.toDate ? format(message.createdAt.toDate(), "HH:mm", { locale: uz }) : "Yaqinda"}
                        </span>
                        {message.sender === "user" && <CheckCheck className="h-3 w-3 text-indigo-400" />}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="p-6 bg-white border-t border-gray-50 flex gap-4 items-center">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Xabarni yozing..."
                className="flex-1 rounded-2xl border border-gray-100 bg-gray-50 px-5 py-3.5 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none transition-all shadow-inner"
              />
              <button
                type="submit"
                className="h-12 w-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg hover:bg-indigo-500 active:scale-90 transition-all hover:shadow-indigo-500/30"
              >
                <Send className="h-5 w-5 rotate-45 -translate-y-0.5" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8 text-center animate-in fade-in duration-500">
            <div className="h-20 w-20 rounded-3xl bg-gray-50 flex items-center justify-center mb-6">
              <MessageSquare className="h-10 w-10 text-gray-200" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Suhbatni boshlang</h3>
            <p className="max-w-xs text-gray-500 text-sm leading-relaxed">
              Mijozni tanlang va suhbatni boshlang. Savdolarni AI yordamida tezlashtiring.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
