'use client';

import React from 'react';
import { Bot, User, AlertTriangle, ShieldCheck, Activity } from 'lucide-react';
import { ChatMessage } from '../../types/chat';

interface MessageItemProps {
  message: ChatMessage;
}

export const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex gap-3.5 ${isAssistant ? 'justify-start' : 'justify-end'} mb-6`}>
      {isAssistant && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-sky-500 to-emerald-400 flex items-center justify-center text-slate-950 font-bold shadow-md shrink-0">
          <Bot className="w-5 h-5 text-slate-950" />
        </div>
      )}

      <div className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed border ${
        isAssistant
          ? 'bg-slate-900/90 border-slate-800 text-slate-100 shadow-lg backdrop-blur-md'
          : 'bg-sky-600 border-sky-500 text-white shadow-md shadow-sky-950/30'
      }`}>
        <div className="flex items-center justify-between gap-4 mb-2 pb-1 border-b border-slate-800/60 text-xs text-slate-400">
          <span className="font-semibold text-slate-300">
            {isAssistant ? 'Bác Sĩ AI (Multimodal Agent)' : 'Bạn'}
          </span>
          <span className="text-[10px] text-slate-500" suppressHydrationWarning>{message.timestamp}</span>
        </div>

        <div className="whitespace-pre-wrap">{message.content}</div>

        {/* Dynamic Medical Alert Badge if Medical Symptoms detected */}
        {isAssistant && message.analysis && (
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
              message.analysis.riskLevel === 'CRITICAL'
                ? 'bg-rose-950/80 border border-rose-600 text-rose-300 animate-pulse'
                : message.analysis.riskLevel === 'HIGH'
                ? 'bg-amber-950/80 border border-amber-500 text-amber-300'
                : 'bg-emerald-950/80 border border-emerald-500 text-emerald-300'
            }`}>
              {message.analysis.riskLevel === 'CRITICAL' ? (
                <AlertTriangle className="w-3.5 h-3.5" />
              ) : (
                <ShieldCheck className="w-3.5 h-3.5" />
              )}
              Mức Rủi Ro: {message.analysis.riskLevel}
            </span>

            {message.analysis.symptoms.map((sym, idx) => (
              <span key={idx} className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-800 border border-slate-700 text-slate-300 text-[11px] rounded-md">
                <Activity className="w-3 h-3 text-sky-400" />
                {sym}
              </span>
            ))}
          </div>
        )}
      </div>

      {!isAssistant && (
        <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0">
          <User className="w-4 h-4" />
        </div>
      )}
    </div>
  );
};
