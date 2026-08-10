'use client';

import React, { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';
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
    <div className="flex flex-col h-full bg-slate-950/60 rounded-2xl border border-slate-800/80 shadow-2xl backdrop-blur-xl overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-800/80 bg-slate-900/60 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
          <h2 className="font-semibold text-slate-100 text-sm flex items-center gap-2">
            <span>Multimodal Medical AI Agent</span>
            <span className="text-[10px] px-2 py-0.5 bg-sky-950 text-sky-400 border border-sky-800 rounded-full">v1.0-dev</span>
          </h2>
        </div>
        <span className="text-xs text-slate-400 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Powered by PhoBERT & Faster-Whisper
        </span>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => (
          <MessageItem key={msg.id} message={msg} />
        ))}
      </div>

      {/* Bottom Control Bar & Input */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-900/80 space-y-3">
        <div className="flex items-center gap-3">
          <VoiceRecorder onAudioRecorded={(url) => console.log('Audio recorded:', url)} />
          <FileUploader onFileSelected={(file) => console.log('File selected:', file.name)} />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Mô tả triệu chứng y tế của bạn hoặc câu hỏi..."
            className="flex-1 bg-slate-950/90 border border-slate-800 focus:border-sky-500 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition-all"
          />
          <button
            onClick={handleSend}
            type="button"
            className="p-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-xl font-medium transition-all shadow-lg shadow-sky-950/40"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
