"use client";

import Link from "next/link";
import { 
  TrendingUp, 
  MessageCircle, 
  Zap, 
  Shield, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Bot,
  Layers,
  Database
} from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="bg-white min-h-screen text-gray-900 selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100 p-6 flex justify-between items-center transition-all">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <TrendingUp className="h-6 w-6" />
          </div>
          <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
            Sales CRM
          </span>
        </div>
        <div className="hidden md:flex gap-10 text-sm font-bold text-gray-500 tracking-tight">
          <Link href="#features" className="hover:text-indigo-600 transition-all">Xizmatlar</Link>
          <Link href="#how-it-works" className="hover:text-indigo-600 transition-all">Qanday ishlaydi?</Link>
          <Link href="#pricing" className="hover:text-indigo-600 transition-all">Narxlar</Link>
        </div>
        <div className="flex gap-4">
          <Link 
            href="/login" 
            className="px-6 py-3 text-sm font-bold text-gray-600 hover:text-indigo-600 transition-all"
          >
            Kirish
          </Link>
          <Link 
            href="/register" 
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-sm font-bold shadow-xl shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all active:scale-95"
          >
            Boshlash
          </Link>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-44 pb-32 px-6 lg:px-20 text-center overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[140%] h-[600px] bg-gradient-to-b from-indigo-50/50 to-transparent rounded-full blur-[120px] -z-10 pointer-events-none"></div>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-5xl mx-auto"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-6 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-bold uppercase tracking-widest mb-10 shadow-sm">
              <Sparkles className="h-4 w-4 animate-pulse" />
              Sizga AI yordam beradi
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-6xl md:text-8xl font-black text-gray-900 leading-[1.05] tracking-tighter mb-8"
            >
              Mijozlarni avtomat <br /> 
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-300% animate-gradient">savdoga aylantiring.</span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto mb-12 font-medium leading-relaxed tracking-tight"
            >
              Sales Auto CRM orqali leadlarni boshqaring, Telegram bot orqali savdoni avtomatlashtiring va AI yordamida har bir mijozni yutib oling.
            </motion.p>
            
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <Link 
                href="/register" 
                className="w-full sm:w-auto px-10 py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-3xl text-lg font-black shadow-2xl shadow-indigo-500/40 transition-all flex items-center justify-center group"
              >
                Bepul boshlash
                <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link 
                href="#features" 
                className="w-full sm:w-auto px-10 py-5 bg-white border-2 border-gray-100 hover:border-indigo-100 hover:bg-indigo-50/30 text-gray-900 rounded-3xl text-lg font-bold transition-all flex items-center justify-center shadow-lg shadow-gray-200/50"
              >
                Imkoniyatlar
              </Link>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-24 relative max-w-7xl mx-auto rounded-[3rem] p-4 bg-gradient-to-b from-gray-200/50 to-white shadow-3xl border border-white"
          >
             <div className="bg-white rounded-[2.5rem] shadow-sm overflow-hidden aspect-[16/10] md:aspect-[16/8] border border-gray-100 flex items-center justify-center">
                <div className="p-20 text-center">
                  <div className="h-32 w-32 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                    <TrendingUp className="h-16 w-16 text-indigo-500" />
                  </div>
                  <p className="text-gray-300 font-bold uppercase tracking-[0.2em]">Platforma Ko'rinishi</p>
                </div>
             </div>
             
             {/* Floating UI Elements */}
             <div className="absolute -left-12 top-1/4 p-6 bg-white rounded-3xl shadow-2xl border border-gray-50 flex items-center gap-4 animate-bounce-slow">
                <div className="h-12 w-12 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold">✓</div>
                <div>
                  <p className="text-sm font-black text-gray-900">+1.2M Daromad</p>
                  <p className="text-xs text-gray-400">Bu oyda</p>
                </div>
             </div>
             <div className="absolute -right-12 bottom-1/4 p-6 bg-indigo-600 rounded-3xl shadow-2xl text-white animate-bounce-slow delay-700">
                <p className="text-sm font-black flex items-center gap-2">
                  <Bot className="h-4 w-4" />
                  AI javob beryapti...
                </p>
             </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-32 px-6 lg:px-20 bg-gray-50/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter mb-6">Savdoni keyingi bosqichga olib chiqing.</h2>
              <p className="text-xl text-gray-500 font-medium">Barcha zaruriy asboblar bitta professional platformada jamlangan.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { 
                  title: "Kanban Voronka", 
                  desc: "Mijozlarni statuslar bo'yicha saralang va savdo jarayonini nazorat qiling.", 
                  icon: Layers, 
                  color: "bg-blue-600" 
                },
                { 
                  title: "AI Sales Assistant", 
                  desc: "Mijoz xabarlariga professional va ishonarli javoblar yaratishda sun'iy intellektdan foydalaning.", 
                  icon: Sparkles, 
                  color: "bg-indigo-600" 
                },
                { 
                  title: "Telegram Integratsiya", 
                  desc: "Barcha xabarlar markazlashgan CRM ichida. Hech bir mijoz e'tibordan chetda qolmaydi.", 
                  icon: MessageCircle, 
                  color: "bg-sky-500" 
                },
                { 
                  title: "Real-time Ma'lumotlar", 
                  desc: "Sotuv statistikasi, daromad va leadlar oqimini real vaqt rejimida kuzatib boring.", 
                  icon: Database, 
                  color: "bg-violet-600" 
                },
                { 
                  title: "Xavfsiz Bazalar", 
                  desc: "Barcha ma'lumotlaringiz Google Firebase tizimida xavfsiz va ishonchli saqlanadi.", 
                  icon: Shield, 
                  color: "bg-emerald-600" 
                },
                { 
                  title: "Tezkor Ishlash", 
                  desc: "Maksimal tezlik va qulaylik uchun Next.js va Tailwind CSS bilan yaratilgan.", 
                  icon: Zap, 
                  color: "bg-amber-500" 
                },
              ].map((feature, idx) => (
                <div key={idx} className="p-10 bg-white rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-2 transition-all duration-300 group">
                  <div className={`h-16 w-16 ${feature.color} rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500`}>
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-500 font-medium leading-relaxed italic">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 lg:px-20 mb-20 text-center">
           <div className="max-w-6xl mx-auto rounded-[4rem] bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 p-20 text-white shadow-3xl shadow-indigo-500/20 relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-10 leading-[1.1]">Hozirroq savdolarni <br /> avtomatlashtirishga tayyormisiz?</h2>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <Link 
                    href="/register" 
                    className="px-12 py-5 bg-white text-indigo-700 rounded-3xl text-xl font-bold hover:bg-gray-50 transition-all shadow-xl shadow-black/10 active:scale-95"
                  >
                    Bepul ro'yxatdan o'tish
                  </Link>
                  <Link 
                    href="/login" 
                    className="px-12 py-5 bg-indigo-500/30 backdrop-blur-md border border-white/20 text-white rounded-3xl text-xl font-bold hover:bg-indigo-500/50 transition-all active:scale-95"
                  >
                    Tizimga kirish
                  </Link>
                </div>
              </div>
              <div className="absolute top-0 right-0 h-96 w-96 bg-white/10 rounded-full blur-[100px]"></div>
              <div className="absolute bottom-0 left-0 h-80 w-80 bg-violet-400/20 rounded-full blur-[80px]"></div>
           </div>
        </section>
      </main>

      <footer className="py-16 px-6 lg:px-20 border-t border-gray-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-3 grayscale opacity-60">
            <div className="h-8 w-8 bg-gray-900 rounded-lg flex items-center justify-center text-white">
              <TrendingUp className="h-4 w-4" />
            </div>
            <span className="text-xl font-black text-gray-900 tracking-tighter">Sales CRM</span>
          </div>
          <p className="text-gray-400 font-medium text-sm">© 2026 Sales Auto CRM. Barcha huquqlar himoyalangan.</p>
          <div className="flex gap-8 text-gray-400 font-bold text-sm tracking-tight">
            <Link href="#" className="hover:text-indigo-600 transition-all">Siyosat</Link>
            <Link href="#" className="hover:text-indigo-600 transition-all">Xizmatlar</Link>
            <Link href="#" className="hover:text-indigo-600 transition-all">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
