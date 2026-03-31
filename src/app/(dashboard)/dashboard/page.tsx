"use client";

import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  limit, 
  getDocs 
} from "firebase/firestore";
import { useEffect, useState } from "react";
import { Lead, Deal } from "@/types";
import { 
  Users, 
  DollarSign, 
  Briefcase, 
  ArrowUpRight,
  Clock,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { uz } from "date-fns/locale";

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalLeads: 0,
    totalDeals: 0,
    totalRevenue: 0,
  });
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchStats = async () => {
      try {
        // Fetch Leads
        const leadsQuery = query(collection(db, "leads"), where("userId", "==", user.id));
        const leadsSnapshot = await getDocs(leadsQuery);
        
        // Fetch Deals
        const dealsQuery = query(collection(db, "deals"), where("userId", "==", user.id));
        const dealsSnapshot = await getDocs(dealsQuery);
        
        // Fetch Recent Leads
        const recentQuery = query(
          collection(db, "leads"),
          where("userId", "==", user.id),
          orderBy("createdAt", "desc"),
          limit(5)
        );
        const recentSnapshot = await getDocs(recentQuery);

        const leads = leadsSnapshot.docs.length;
        const deals = dealsSnapshot.docs.filter(doc => doc.data().status === "won").length;
        const revenue = dealsSnapshot.docs
          .filter(doc => doc.data().status === "won")
          .reduce((sum, doc) => sum + (doc.data().value || 0), 0);

        setStats({
          totalLeads: leads,
          totalDeals: deals,
          totalRevenue: revenue,
        });

        setRecentLeads(recentSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Lead)));
      } catch (error) {
        console.error("Dashboard stats error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user]);

  const cards = [
    { title: "Barcha Leadlar", value: stats.totalLeads, icon: Users, color: "bg-blue-50 text-blue-600" },
    { title: "Yopilgan Bitimlar", value: stats.totalDeals, icon: Briefcase, color: "bg-emerald-50 text-emerald-600" },
    { title: "Umumiy Daromad", value: `$${stats.totalRevenue.toLocaleString()}`, icon: DollarSign, color: "bg-indigo-50 text-indigo-600" },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Xush kelibsiz, {user?.name}! 👋</h1>
          <p className="text-gray-500 mt-1">CRM tizimingizdagi so'nggi holatlar bilan tanishing.</p>
        </div>
        <Link 
          href="/leads"
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-indigo-500 transition-all duration-200 active:scale-95"
        >
          Yangi Lead Qo'shish
          <ArrowUpRight className="ml-2 h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div key={card.title} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">{card.title}</p>
                <h3 className="text-3xl font-bold text-gray-900 group-hover:scale-105 transition-transform origin-left">{card.value}</h3>
              </div>
              <div className={`${card.color} p-4 rounded-2xl group-hover:rotate-6 transition-transform`}>
                <card.icon className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-6 flex items-center text-sm text-gray-400">
              <Clock className="mr-1 h-4 w-4" />
              Oxirgi 30 kunlik ko'rsatkich
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-50 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Yangi Leadlar</h2>
            <Link href="/leads" className="text-sm text-indigo-600 font-semibold hover:underline flex items-center">
              Hammasini ko'rish
              <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentLeads.length > 0 ? (
              recentLeads.map((lead) => (
                <div key={lead.id} className="px-8 py-6 hover:bg-gray-50 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center text-xl">
                      👤
                    </div>
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">{lead.name}</h4>
                      <p className="text-sm text-gray-500">{lead.phone}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center rounded-lg bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 uppercase tracking-wider">
                      {lead.status}
                    </span>
                    <p className="mt-1 text-xs text-gray-400">
                      {lead.createdAt?.toDate ? format(lead.createdAt.toDate(), "d-MMM, HH:mm", { locale: uz }) : "Yaqinda"}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-8 py-16 text-center">
                <Users className="mx-auto h-12 w-12 text-gray-200" />
                <p className="mt-4 text-gray-500 font-medium">Hozircha leadlar yo'q</p>
                <Link href="/leads" className="mt-2 text-indigo-600 text-sm font-semibold hover:underline">Birinchi leadni qo'shing</Link>
              </div>
            )}
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl shadow-xl p-10 text-white relative overflow-hidden flex flex-col justify-between">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-4">Sun'iy Intellekt Yordami 🤖</h2>
            <p className="text-indigo-100 text-lg leading-relaxed mb-8">
              Sizga savdo jarayonlarini avtomatlashtirishda yordam beramiz. Telegram botingizni sozlang va mijozlarga avtomatik javob berishni boshlang.
            </p>
            <div className="flex gap-4">
              <Link href="/settings" className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-50 transition-all">
                Botni Sozlash
              </Link>
              <Link href="/messages" className="bg-indigo-500/30 backdrop-blur-md text-white border border-white/20 px-6 py-3 rounded-xl font-bold hover:bg-indigo-500/50 transition-all">
                Xabarlar
              </Link>
            </div>
          </div>
          <div className="absolute -right-10 -bottom-10 h-64 w-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -left-10 top-0 h-48 w-48 bg-white/5 rounded-full blur-2xl"></div>
        </div>
      </div>
    </div>
  );
}
