'use client';

import React, { useEffect, useState } from 'react';
import { HeartPulse, Stethoscope, MessageSquare, History, Settings, ShieldAlert } from 'lucide-react';
import { ChatBox } from '../components/chat/ChatBox';
import { SymptomList } from '../components/dashboard/SymptomList';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex h-screen bg-slate-950 text-slate-100 items-center justify-center">
        <div className="flex items-center gap-3 text-sky-400 text-sm font-medium animate-pulse">
          <HeartPulse className="w-6 h-6 animate-spin text-emerald-400" />
          <span>Đang tải giao diện Bác Sĩ AI...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* Left Sidebar Navigation */}
      <aside className="w-64 bg-slate-900/80 border-r border-slate-800/80 flex flex-col p-4 backdrop-blur-xl shrink-0">
        <div className="flex items-center gap-3 px-2 py-3 mb-6 border-b border-slate-800/60">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-sky-950/50">
            <HeartPulse className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-wide text-white">MediAgent AI</h1>
            <p className="text-[11px] text-slate-400">Enterprise Multimodal</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1.5">
          <button className="flex items-center gap-3 w-full px-3 py-2.5 bg-sky-600/20 text-sky-400 border border-sky-500/30 rounded-xl text-xs font-semibold">
            <MessageSquare className="w-4 h-4" />
            <span>Hội Thoại Y Tế</span>
          </button>
          <button className="flex items-center gap-3 w-full px-3 py-2.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 rounded-xl text-xs font-medium transition-all">
            <History className="w-4 h-4" />
            <span>Lịch Sử Khám Sơ Bộ</span>
          </button>
          <button className="flex items-center gap-3 w-full px-3 py-2.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 rounded-xl text-xs font-medium transition-all">
            <Stethoscope className="w-4 h-4" />
            <span>Từ Điển ICD-10</span>
          </button>
        </nav>

        <div className="pt-4 border-t border-slate-800/60">
          <div className="p-3 bg-amber-950/40 border border-amber-800/40 rounded-xl space-y-1">
            <div className="flex items-center gap-1.5 text-amber-400 text-xs font-semibold">
              <ShieldAlert className="w-3.5 h-3.5" /> Miễn Trừ Trách Nhiệm
            </div>
            <p className="text-[10px] text-slate-400 leading-normal">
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
      <aside className="w-80 bg-slate-900/80 border-l border-slate-800/80 p-5 overflow-y-auto backdrop-blur-xl shrink-0">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/60">
          <h2 className="font-bold text-xs uppercase tracking-wider text-slate-200">Bảng Phân Tích Chỉ Số Y Tế</h2>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </div>
        <SymptomList />
      </aside>
    </div>
  );
}

