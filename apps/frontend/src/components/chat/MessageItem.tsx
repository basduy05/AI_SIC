'use client';

import React from 'react';
import { Bot, User, AlertTriangle, ShieldCheck, Activity, Clock, Sparkles } from 'lucide-react';
import { ChatMessage } from '../../types/chat';

interface MessageItemProps {
  message: ChatMessage;
}

export const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex gap-4 ${isAssistant ? 'justify-start' : 'justify-end'} mb-6 group`}>
      {isAssistant && (
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 via-teal-400 to-emerald-400 flex items-center justify-center text-white font-bold shadow-md shadow-sky-500/20 shrink-0">
          <Bot className="w-5 h-5 text-white" />
        </div>
      )}

      <div className={`max-w-[82%] rounded-3xl p-5 text-sm leading-relaxed ${
        isAssistant
          ? 'bg-white border border-sky-100/80 text-slate-800 shadow-xl shadow-slate-200/50'
          : 'bg-gradient-to-r from-sky-600 to-cyan-600 text-white shadow-lg shadow-sky-600/25'
      }`}>
        <div className={`flex items-center justify-between gap-4 mb-2.5 pb-2 border-b text-xs ${
          isAssistant ? 'border-slate-100 text-slate-400' : 'border-white/20 text-sky-100'
        }`}>
          <span className="font-bold flex items-center gap-1.5">
            {isAssistant ? (
              <>
                <span className="text-sky-600 font-extrabold">MediAgent AI</span>
                <span className="text-[10px] px-2 py-0.5 bg-sky-50 text-sky-600 border border-sky-200 rounded-full font-semibold">Bác Sĩ Trợ Lý</span>
              </>
            ) : (
              'Bệnh Nhân'
            )}
          </span>
          <span className="text-[11px] opacity-75 flex items-center gap-1" suppressHydrationWarning>
            <Clock className="w-3 h-3" />
            {message.timestamp}
          </span>
        </div>

        <div className="whitespace-pre-wrap font-normal text-[14.5px] leading-7">{message.content}</div>

        {/* Dynamic Medical Risk & Symptom Badge */}
        {isAssistant && message.analysis && (
          <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
              message.analysis.riskLevel === 'CRITICAL'
                ? 'bg-rose-50 border border-rose-200 text-rose-600 shadow-sm'
                : message.analysis.riskLevel === 'HIGH'
                ? 'bg-amber-50 border border-amber-200 text-amber-600 shadow-sm'
                : 'bg-emerald-50 border border-emerald-200 text-emerald-700 shadow-sm'
            }`}>
              {message.analysis.riskLevel === 'CRITICAL' ? (
                <AlertTriangle className="w-3.5 h-3.5" />
              ) : (
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              )}
              Mức Rủi Ro: {message.analysis.riskLevel}
            </span>

            {message.analysis.symptoms.map((sym, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 border border-slate-200/80 text-slate-700 text-xs font-medium rounded-lg shadow-2xs">
                <Activity className="w-3 h-3 text-sky-500" />
                {sym}
              </span>
            ))}
          </div>
        )}
      </div>

      {!isAssistant && (
        <div className="w-10 h-10 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-white shadow-md shadow-slate-900/20 shrink-0">
          <User className="w-5 h-5" />
        </div>
      )}
    </div>
  );
};
