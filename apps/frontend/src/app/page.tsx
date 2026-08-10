'use client';

import React, { useEffect, useState } from 'react';
import { HeartPulse, Stethoscope, MessageSquare, History, ShieldAlert, Sparkles } from 'lucide-react';
import { ChatBox } from '../components/chat/ChatBox';
import { SymptomList } from '../components/dashboard/SymptomList';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex h-screen bg-slate-50 text-slate-800 items-center justify-center">
        <div className="flex items-center gap-3 text-sky-600 text-sm font-semibold animate-pulse">
          <HeartPulse className="w-6 h-6 animate-spin text-emerald-500" />
          <span>Đang chuẩn bị giao diện Bác Sĩ AI...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-100/70 text-slate-800 overflow-hidden font-sans">
      {/* Left Sidebar Navigation - Ultra Clean White */}
      <aside className="w-64 bg-white/90 border-r border-slate-200/80 flex flex-col p-5 backdrop-blur-xl shrink-0 shadow-sm">
        <div className="flex items-center gap-3 px-1 py-2 mb-6 border-b border-slate-100">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 via-teal-400 to-emerald-400 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
            <HeartPulse className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-extrabold text-base tracking-tight text-slate-900">MediAgent AI</h1>
            <p className="text-[11px] text-sky-600 font-semibold flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500" /> Multimodal Health
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <button className="flex items-center gap-3 w-full px-4 py-3 bg-sky-50 text-sky-700 border border-sky-200 rounded-2xl text-xs font-bold shadow-2xs">
            <MessageSquare className="w-4 h-4 text-sky-600" />
            <span>Hội Thoại Y Tế</span>
          </button>
          <button className="flex items-center gap-3 w-full px-4 py-3 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-2xl text-xs font-semibold transition-all">
            <History className="w-4 h-4 text-slate-400" />
            <span>Lịch Sử Khám Sơ Bộ</span>
          </button>
          <button className="flex items-center gap-3 w-full px-4 py-3 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-2xl text-xs font-semibold transition-all">
            <Stethoscope className="w-4 h-4 text-slate-400" />
            <span>Từ Điển ICD-10</span>
          </button>
        </nav>

        <div className="pt-4 border-t border-slate-100">
          <div className="p-3.5 bg-amber-50/80 border border-amber-200/70 rounded-2xl space-y-1 shadow-2xs">
            <div className="flex items-center gap-1.5 text-amber-700 text-xs font-bold">
              <ShieldAlert className="w-4 h-4 text-amber-600" /> Miễn Trừ Trách Nhiệm
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed font-normal">
              Kết quả AI chỉ mang tính chất tham khảo sơ bộ, không thay thế chẩn đoán bác sĩ chuyên khoa.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content Area: Chatbot Box */}
      <main className="flex-1 p-6 overflow-hidden">
        <ChatBox />
      </main>

      {/* Right Side Panel: Medical Metrics Dashboard */}
      <aside className="w-84 bg-white/90 border-l border-slate-200/80 p-5 overflow-y-auto backdrop-blur-xl shrink-0 shadow-sm">
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-100">
          <h2 className="font-extrabold text-xs uppercase tracking-wider text-slate-800">Phân Tích Chỉ Số Y Tế</h2>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
        </div>
        <SymptomList />
      </aside>
    </div>
  );
}
