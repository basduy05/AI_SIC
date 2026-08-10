'use client';

import React, { useState } from 'react';
import { Send, Sparkles, Bot, ShieldCheck } from 'lucide-react';
import { useChatStore } from '../../store/chatStore';
import { VoiceRecorder } from './VoiceRecorder';
import { FileUploader } from './FileUploader';
import { MessageItem } from './MessageItem';

export const ChatBox: React.FC = () => {
  const { messages, addMessage, updateLastMessage, setStreaming } = useChatStore();
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMsgId = Date.now().toString();
    addMessage({
      id: userMsgId,
      role: 'user',
      content: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    const currentQuery = inputText;
    setInputText('');

    // Simulate Streaming Reply from Backend AI Engine
    setTimeout(() => {
      const assistantMsgId = (Date.now() + 1).toString();
      addMessage({
        id: assistantMsgId,
        role: 'assistant',
        content: '',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isStreaming: true,
      });

      setStreaming(true);

      const simulatedResponse = `Dựa trên triệu chứng "${currentQuery}" của bạn:\n1. Hệ thống phát hiện bạn đang có dấu hiệu mệt mỏi và sốt nhẹ.\n2. **Khuyên dùng:** Uống nhiều nước, bù điện giải Oresol và theo dõi nhiệt độ mỗi 4 giờ.\n3. Đã trích xuất mã ICD-10 liên quan bên bảng thống kê bên phải.`;
      
      let index = 0;
      const interval = setInterval(() => {
        if (index < simulatedResponse.length) {
          updateLastMessage(simulatedResponse[index]);
          index++;
        } else {
          clearInterval(interval);
          setStreaming(false);
        }
      }, 25);
    }, 400);
  };

  return (
    <div className="flex flex-col h-full bg-white/90 rounded-3xl border border-slate-200/80 shadow-2xl shadow-sky-900/5 backdrop-blur-xl overflow-hidden">
      {/* Premium Light Header */}
      <div className="px-7 py-4.5 border-b border-slate-100 bg-gradient-to-r from-sky-50/80 via-white to-teal-50/50 flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-teal-400 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
              <Bot className="w-5 h-5" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <span>Multimodal Medical AI Agent</span>
              <span className="text-[10px] px-2.5 py-0.5 bg-sky-100 text-sky-700 border border-sky-200 rounded-full font-extrabold">v1.0 Enterprise</span>
            </h2>
            <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Chuẩn đoán sơ bộ y tế đa phương thức
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200/80 rounded-xl shadow-2xs text-xs font-semibold text-slate-600">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>PhoBERT & Faster-Whisper</span>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-7 space-y-4 bg-slate-50/40">
        {messages.map((msg) => (
          <MessageItem key={msg.id} message={msg} />
        ))}
      </div>

      {/* Bottom Control Bar & Input */}
      <div className="p-5 border-t border-slate-100 bg-white space-y-3.5 shadow-lg">
        <div className="flex items-center gap-3">
          <VoiceRecorder onAudioRecorded={(url) => console.log('Audio recorded:', url)} />
          <FileUploader onFileSelected={(file) => console.log('File selected:', file.name)} />
        </div>

        <div className="flex items-center gap-3">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Mô tả triệu chứng y tế của bạn hoặc đặt câu hỏi cho Bác Sĩ AI..."
            className="flex-1 bg-slate-50/80 border border-slate-200 focus:border-sky-500 focus:bg-white rounded-2xl px-5 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none transition-all shadow-inner"
          />
          <button
            onClick={handleSend}
            type="button"
            className="p-3.5 bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 text-white rounded-2xl font-bold transition-all shadow-lg shadow-sky-600/30 active:scale-95 flex items-center justify-center shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
