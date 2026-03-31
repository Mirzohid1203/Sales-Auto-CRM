"use client";

import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { doc, updateDoc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { 
  Settings as SettingsIcon, 
  Bot, 
  Key, 
  Globe, 
  Save, 
  Copy,
  Info,
  Sparkles 
} from "lucide-react";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const { user } = useAuth();
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState("");

  useEffect(() => {
    if (!user) return;
    
    // Fetch current settings
    const fetchSettings = async () => {
      const userDoc = await getDoc(doc(db, "users", user.id));
      if (userDoc.exists()) {
        const data = userDoc.data();
        setToken(data.telegramBotToken || "");
      }
    };
    fetchSettings();

    // Set Webhook URL (for production, use the actual domain)
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
    setWebhookUrl(`${baseUrl}/api/telegram/webhook?userId=${user.id}`);
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    try {
      await updateDoc(doc(db, "users", user.id), {
        telegramBotToken: token,
      });
      toast.success("Sozlamalar saqlandi!");
    } catch (error: any) {
      toast.error("Xatolik: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Nusxalandi!");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <SettingsIcon className="h-8 w-8 text-indigo-600" />
            Tizim Sozlamalari
          </h1>
          <p className="text-gray-500 mt-1">Telegram bot va boshqa ulanishlarni boshqarish.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-8 py-6 border-b border-gray-50 flex items-center gap-3">
              <Bot className="h-5 w-5 text-indigo-600" />
              <h2 className="text-xl font-bold text-gray-900">Telegram Bot</h2>
            </div>
            <form onSubmit={handleSave} className="p-8 space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  <Key className="h-4 w-4 text-gray-400" />
                  Bot Token (HTTP API)
                </label>
                <div className="flex gap-3">
                  <input
                    type="password"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="Masalan: 123456:ABC-DEF1234ghIkl-zyx..."
                    className="flex-1 rounded-2xl border border-gray-200 px-5 py-3.5 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none bg-gray-50/50"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center rounded-2xl bg-indigo-600 px-8 py-3 text-sm font-bold text-white shadow-lg hover:bg-indigo-500 transition-all active:scale-95 disabled:opacity-50"
                  >
                    <Save className="mr-2 h-4 w-4" />
                    {loading ? "Saqlanmoqda..." : "Saqlash"}
                  </button>
                </div>
                <p className="mt-3 text-xs text-gray-400 flex items-center gap-1.5">
                  <Info className="h-3 w-3" />
                  Tokenni @BotFather orqali olishingiz mumkin.
                </p>
              </div>

              <div className="pt-6 border-t border-gray-50 pt-8">
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  <Globe className="h-4 w-4 text-gray-400" />
                  Webhook URL (Botga ulash uchun)
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    readOnly
                    value={webhookUrl}
                    className="flex-1 rounded-2xl border border-gray-200 px-5 py-3.5 text-sm bg-gray-100 text-gray-500 cursor-not-allowed"
                  />
                  <button
                    type="button"
                    onClick={() => copyToClipboard(webhookUrl)}
                    className="p-3.5 rounded-2xl border border-gray-200 text-gray-400 hover:text-indigo-600 hover:bg-gray-50 transition-all"
                  >
                    <Copy className="h-5 w-5" />
                  </button>
                </div>
                <p className="mt-3 text-xs text-indigo-500 font-medium">
                  Ushbu URLni Telegram botingiz webhooki sifatida sozlang.
                </p>
              </div>
            </form>
          </div>

          <div className="bg-indigo-50 rounded-3xl p-8 border border-indigo-100">
            <h3 className="text-lg font-bold text-indigo-900 mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-600" />
              AI Sozlamalari
            </h3>
            <p className="text-indigo-700 text-sm leading-relaxed mb-4">
              AI Sales Assistant foydalanishi uchun OpenAI API kalitini admin tomonidan kiritilgan bo'lishi kerak (.env faylida). 
              Kelajakda har bir user o'z kalitini kiritishi imkoniyati qo'shiladi.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Profil</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-3xl bg-gradient-to-br from-indigo-50 to-indigo-100 flex items-center justify-center text-indigo-600 font-extrabold text-2xl border border-indigo-200">
                  {user?.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{user?.name}</h4>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
              </div>
              <div className="pt-6 border-t border-gray-50 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">ID:</span>
                  <span className="font-medium text-gray-900">{user?.id.slice(0, 8)}...</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Status:</span>
                  <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-emerald-500 rounded-3xl p-8 text-white shadow-xl shadow-emerald-500/20">
            <h3 className="font-bold mb-2">Qo'llab-quvvatlash 📞</h3>
            <p className="text-emerald-50 text-sm mb-6 leading-relaxed">
              Savollaringiz bo'lsa, @admin bilan bog'laning.
            </p>
            <button className="w-full bg-white text-emerald-600 font-bold py-3 rounded-2xl hover:bg-emerald-50 transition-all">
                Aloqa
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
