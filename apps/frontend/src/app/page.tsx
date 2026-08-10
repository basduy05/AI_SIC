'use client';

import React, { useEffect, useState } from 'react';
import { useChatStore } from '../store/chatStore';

export default function Home() {
  const { messages, currentAnalysis, addMessage, updateLastMessage, setStreaming, setAnalysis } = useChatStore();
  const [inputText, setInputText] = useState('');
  const [activeTab, setActiveTab] = useState<'chat' | 'history' | 'icd'>('chat');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [showTyping, setShowTyping] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRecording) {
      timer = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRecording]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleSend = () => {
    if (!inputText.trim() && !attachedFile) return;

    const userQuery = inputText;
    const userMsgId = Date.now().toString();

    addMessage({
      id: userMsgId,
      role: 'user',
      content: userQuery || (attachedFile ? `Đã gửi tệp: ${attachedFile.name}` : ''),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      fileAttachment: attachedFile
        ? { name: attachedFile.name, type: attachedFile.type, url: '' }
        : undefined,
    });

    setInputText('');
    setAttachedFile(null);
    setShowTyping(true);

    setTimeout(() => {
      setShowTyping(false);
      const assistantMsgId = (Date.now() + 1).toString();

      const isLab = userQuery.includes('xét nghiệm') || attachedFile;

      const responseText = isLab
        ? `Dựa trên kết quả xét nghiệm được bóc tách bởi **Vision Medical OCR**:\n- **Bạch cầu (WBC):** 6.8 K/uL (Bình thường)\n- **Hồng cầu (RBC):** 4.5 M/uL (Bình thường)\n- **Tiểu cầu (PLT):** 250 K/uL (Bình thường)\n\nChỉ số sinh học nằm trong ngưỡng an toàn.`
        : `Dựa trên triệu chứng "${userQuery}" của bạn, mô hình **PhoBERT** trích xuất:\n- **Thực thể:** Sốt nhẹ, Đau đầu sơ bộ.\n- **Đánh giá mức độ rủi ro:** LOW (An Toàn / Nhẹ).\n- **Khuyến nghị:** Nghỉ ngơi tại nơi thoáng mát, bổ sung nước Oresol. Nếu sốt >38.5°C có thể dùng Paracetamol.`;

      const newAnalysis = isLab
        ? {
            symptoms: ['Xét nghiệm máu bình thường', 'Chỉ số CBC an toàn'],
            riskLevel: 'LOW' as const,
            matchedICD10: [{ code: 'Z00.0', description: 'Khám sức khỏe tổng quát' }],
            diseaseProbabilities: [
              { disease: 'Khỏe mạnh / Bình thường', probability: 92 },
              { disease: 'Mệt mỏi nhẹ', probability: 8 },
            ],
          }
        : {
            symptoms: ['Sốt nhẹ (37.8°C)', 'Đau đầu sơ bộ'],
            riskLevel: 'LOW' as const,
            matchedICD10: [
              { code: 'R50.9', description: 'Sốt không rõ nguyên nhân' },
              { code: 'R51', description: 'Đau đầu' },
            ],
            diseaseProbabilities: [
              { disease: 'Cảm cúm thông thường', probability: 68 },
              { disease: 'Viêm mũi dị ứng', probability: 22 },
              { disease: 'Sốt xuất huyết sơ khởi', probability: 10 },
            ],
          };

      addMessage({
        id: assistantMsgId,
        role: 'assistant',
        content: '',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        analysis: newAnalysis,
      });

      setAnalysis(newAnalysis);
      setStreaming(true);

      let idx = 0;
      const interval = setInterval(() => {
        if (idx < responseText.length) {
          updateLastMessage(responseText[idx]);
          idx++;
        } else {
          clearInterval(interval);
          setStreaming(false);
        }
      }, 20);
    }, 1200);
  };

  const handleQuickPrompt = (prompt: string) => {
    setInputText(prompt);
  };

  const startVoiceRecording = () => {
    setIsRecording(true);
    setRecordingSeconds(0);
  };

  const stopVoiceRecording = () => {
    setIsRecording(false);
    setInputText('Tôi bị ho rát họng, kèm sốt 38.5 độ C hai ngày nay.');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachedFile(e.target.files[0]);
    }
  };

  if (!mounted) {
    return (
      <div className="flex h-screen bg-slate-900 text-white items-center justify-center">
        <div className="flex items-center gap-3 text-teal-400 font-semibold animate-pulse text-sm">
          <i className="fa-solid fa-heart-pulse text-2xl animate-spin text-teal-400"></i>
          <span>Đang tải MediAgent AI Enterprise...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex h-screen overflow-hidden p-2 sm:p-3 gap-3 ${isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-800'}`}>
      
      {/* ==================== LEFT SIDEBAR ==================== */}
      <aside className="w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200/80 dark:border-slate-800 flex flex-col shrink-0">
        {/* Brand Logo */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20">
              <i className="fa-solid fa-heart-pulse text-xl"></i>
            </div>
            <div>
              <h1 className="font-bold text-slate-900 dark:text-white leading-tight flex items-center gap-1.5 text-base">
                MediAgent <span className="bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">AI</span>
              </h1>
              <p className="text-[11px] font-medium text-teal-600 dark:text-teal-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-ping"></span>
                Multimodal Health
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-3 space-y-1.5 flex-1 overflow-y-auto custom-scrollbar">
          <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Tính năng chính
          </div>
          
          <button
            onClick={() => setActiveTab('chat')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all ${
              activeTab === 'chat'
                ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200/60 dark:border-teal-800/50 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <i className="fa-solid fa-comments text-base text-teal-600 dark:text-teal-400"></i>
            <span>Hội Thoại Y Tế</span>
            <span className="ml-auto text-[10px] bg-teal-600 text-white font-semibold px-2 py-0.5 rounded-full">AI</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all ${
              activeTab === 'history'
                ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200/60 dark:border-teal-800/50 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <i className="fa-solid fa-clock-rotate-left text-base text-slate-400"></i>
            <span>Lịch Sử Khám Sơ Bộ</span>
            <span className="ml-auto text-xs px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500">12</span>
          </button>

          <button
            onClick={() => setActiveTab('icd')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all ${
              activeTab === 'icd'
                ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200/60 dark:border-teal-800/50 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <i className="fa-solid fa-book-medical text-base text-slate-400"></i>
            <span>Từ Điển ICD-10</span>
          </button>

          <div className="pt-4 px-3 py-1.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Model AI Engine
          </div>
          
          <div className="bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-200/60 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">NLP Model:</span>
              <span className="font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1">
                <i className="fa-solid fa-microchip text-teal-500 text-[10px]"></i> PhoBERT v2
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">STT Engine:</span>
              <span className="font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1">
                <i className="fa-solid fa-wave-square text-cyan-500 text-[10px]"></i> Faster-Whisper
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">OCR Engine:</span>
              <span className="font-semibold text-slate-700 dark:text-slate-200">Vision Medical</span>
            </div>
          </div>
        </nav>

        {/* Footer & Disclaimer */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <div className="p-3 bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-800/40 rounded-xl text-amber-900 dark:text-amber-300 text-xs">
            <div className="flex items-start gap-2">
              <i className="fa-solid fa-shield-halved text-amber-600 dark:text-amber-400 mt-0.5 text-sm shrink-0"></i>
              <p className="text-[11px] leading-relaxed">
                <strong class="font-semibold block mb-0.5">Miễn Trừ Trách Nhiệm</strong>
                Kết quả từ AI chỉ mang tính chất tham khảo sơ bộ, không thay thế việc chẩn đoán trực tiếp của Bác sĩ chuyên khoa.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1 px-1">
            <button
              onClick={toggleDarkMode}
              className="text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              {!isDarkMode ? (
                <>
                  <i className="fa-solid fa-moon"></i>
                  <span>Chế độ tối</span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-sun text-amber-400"></i>
                  <span>Chế độ sáng</span>
                </>
              )}
            </button>

            <span className="text-[10px] text-slate-400 font-medium bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">v1.2 Enterprise</span>
          </div>
        </div>
      </aside>

      {/* ==================== MAIN CHAT CONTENT AREA ==================== */}
      <main className="flex-1 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200/80 dark:border-slate-800 flex flex-col overflow-hidden relative">
        
        {/* VIEW 1: CHAT */}
        {activeTab === 'chat' && (
          <div className="flex-1 flex flex-col h-full overflow-hidden">
            {/* Top Header */}
            <header className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white/80 dark:bg-slate-900/80 backdrop-blur shrink-0 z-10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300 flex items-center justify-center font-bold text-lg">
                  <i className="fa-solid fa-robot"></i>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-bold text-slate-800 dark:text-slate-100 text-base">Multimodal Medical AI Agent</h2>
                    <span className="bg-teal-100 dark:bg-teal-900/60 text-teal-800 dark:text-teal-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">v1.0 Enterprise</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Chuẩn đoán sơ bộ y tế đa phương thức • PhoBERT & Faster-Whisper Online
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => useChatStore.getState().clearChat()}
                  title="Làm mới cuộc trò chuyện"
                  className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
                >
                  <i className="fa-solid fa-rotate-right"></i>
                </button>
              </div>
            </header>

            {/* Chat Feed */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 custom-scrollbar bg-slate-50/50 dark:bg-slate-950/30">
              {messages.map((msg) => {
                const isAssistant = msg.role === 'assistant';

                return (
                  <div key={msg.id} className={`flex gap-3 sm:gap-4 max-w-3xl ${isAssistant ? '' : 'ml-auto flex-row-reverse'}`}>
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0 font-bold text-xs shadow-md ${
                      isAssistant
                        ? 'bg-gradient-to-tr from-teal-600 to-emerald-500 shadow-teal-500/10'
                        : 'bg-slate-800 dark:bg-slate-700'
                    }`}>
                      {isAssistant ? <i className="fa-solid fa-user-doctor text-sm"></i> : 'BN'}
                    </div>

                    <div className={`space-y-2 flex-1 ${isAssistant ? '' : 'text-right'}`}>
                      <div className={`flex items-center gap-2 ${isAssistant ? '' : 'justify-end'}`}>
                        <span className="font-semibold text-xs text-slate-800 dark:text-slate-200">
                          {isAssistant ? 'MediAgent AI' : 'Bệnh nhân'}
                        </span>
                        {isAssistant && (
                          <span className="bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300 text-[10px] font-medium px-2 py-0.5 rounded-md">
                            Bác Sĩ Trợ Lý
                          </span>
                        )}
                        <span className="text-[10px] text-slate-400" suppressHydrationWarning>{msg.timestamp}</span>
                      </div>

                      <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                        isAssistant
                          ? 'bg-white dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-tl-sm space-y-3'
                          : 'bg-teal-600 text-white rounded-tr-sm inline-block text-left'
                      }`}>
                        <div className="whitespace-pre-wrap">{msg.content}</div>

                        {/* Quick Prompts on Welcome message */}
                        {msg.id === 'welcome-msg' && (
                          <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60">
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-2">Gợi ý triệu chứng phổ biến:</p>
                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={() => handleQuickPrompt('Tôi bị sốt nhẹ 38.2 độ kèm đau đầu sơ bộ từ sáng nay')}
                                className="text-xs bg-slate-100 dark:bg-slate-700 hover:bg-teal-50 dark:hover:bg-teal-900/40 hover:text-teal-700 dark:hover:text-teal-300 text-slate-600 dark:text-slate-300 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-600 transition flex items-center gap-1.5"
                              >
                                <i className="fa-solid fa-temperature-three-quarters text-rose-500"></i> Sốt nhẹ & Đau đầu
                              </button>
                              <button
                                onClick={() => handleQuickPrompt('Tôi bị ho kéo dài 3 ngày nay, rát họng và hắt hơi')}
                                className="text-xs bg-slate-100 dark:bg-slate-700 hover:bg-teal-50 dark:hover:bg-teal-900/40 hover:text-teal-700 dark:hover:text-teal-300 text-slate-600 dark:text-slate-300 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-600 transition flex items-center gap-1.5"
                              >
                                <i className="fa-solid fa-virus text-amber-500"></i> Ho & Đau họng
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Typing Indicator */}
              {showTyping && (
                <div className="flex gap-3 max-w-2xl items-center">
                  <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 text-xs">
                    <i className="fa-solid fa-robot animate-spin"></i>
                  </div>
                  <div className="bg-white dark:bg-slate-800 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs text-slate-500 flex items-center gap-2">
                    <span>AI đang phân tích dữ liệu y tế...</span>
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                      <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Form Footer */}
            <footer className="p-3 sm:p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shrink-0 space-y-2">
              
              {/* File Attachment Preview */}
              {attachedFile && (
                <div className="flex items-center gap-3 p-2 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
                  <div className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-600 flex items-center justify-center text-sm">
                    <i className="fa-solid fa-file-pdf"></i>
                  </div>
                  <div className="flex-1 truncate">
                    <p className="font-semibold text-slate-800 dark:text-slate-200 truncate">{attachedFile.name}</p>
                    <p className="text-[10px] text-slate-400">Tệp đính kèm xét nghiệm</p>
                  </div>
                  <button onClick={() => setAttachedFile(null)} className="p-1 text-slate-400 hover:text-rose-500">
                    <i className="fa-solid fa-xmark text-sm"></i>
                  </button>
                </div>
              )}

              {/* Voice Recorder Overlay */}
              {isRecording && (
                <div className="flex items-center justify-between p-3 bg-teal-500/10 border border-teal-500/30 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping"></span>
                    <span className="text-xs font-semibold text-teal-700 dark:text-teal-300">Đang ghi âm (Faster-Whisper STT)...</span>
                    <span className="text-xs font-mono text-slate-600 dark:text-slate-300">
                      00:{recordingSeconds < 10 ? `0${recordingSeconds}` : recordingSeconds}
                    </span>
                  </div>

                  <button onClick={stopVoiceRecording} className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium rounded-lg transition">
                    <i className="fa-solid fa-stop mr-1"></i> Dừng & Chuyển Chữ
                  </button>
                </div>
              )}

              {/* Input Form */}
              <div className="flex items-end gap-2 bg-slate-50 dark:bg-slate-950 p-2 rounded-2xl border border-slate-200/80 dark:border-slate-800 focus-within:border-teal-500 dark:focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/20 transition-all">
                <div className="flex items-center gap-1 pb-0.5">
                  <button
                    onClick={isRecording ? stopVoiceRecording : startVoiceRecording}
                    title="Ghi âm giọng nói"
                    type="button"
                    className="p-2.5 text-slate-500 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400 hover:bg-white dark:hover:bg-slate-800 rounded-xl transition"
                  >
                    <i className="fa-solid fa-microphone text-base"></i>
                  </button>
                  <label className="p-2.5 text-slate-500 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400 hover:bg-white dark:hover:bg-slate-800 rounded-xl transition cursor-pointer" title="Upload PDF/Ảnh xét nghiệm">
                    <i className="fa-solid fa-paperclip text-base"></i>
                    <input type="file" onChange={handleFileUpload} className="hidden" accept="image/*,.pdf" />
                  </label>
                </div>

                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  rows={1}
                  placeholder="Mô tả triệu chứng y tế của bạn hoặc đặt câu hỏi cho Bác Sĩ AI..."
                  className="flex-1 bg-transparent border-0 focus:ring-0 focus:outline-none text-xs sm:text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 resize-none py-2 px-1 max-h-32 custom-scrollbar"
                />

                <button
                  onClick={handleSend}
                  type="button"
                  className="p-3 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white rounded-xl shadow-md shadow-teal-600/20 transition-all transform active:scale-95 shrink-0"
                >
                  <i className="fa-solid fa-paper-plane text-sm"></i>
                </button>
              </div>
              <div className="flex items-center justify-between px-2 text-[10px] text-slate-400">
                <span>Nhấn <kbd class="px-1 py-0.5 bg-slate-200 dark:bg-slate-800 rounded text-[9px]">Enter</kbd> để gửi</span>
                <span>Mọi thông tin đều được bảo mật HIPAA</span>
              </div>
            </footer>
          </div>
        )}

        {/* VIEW 2: HISTORY */}
        {activeTab === 'history' && (
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <i className="fa-solid fa-clock-rotate-left text-teal-600"></i> Lịch Sử Khám Sơ Bộ
            </h3>
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 flex justify-between items-center">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-800 dark:text-slate-200">Khám Sơ Bộ #1082</span>
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300 text-[10px] font-bold rounded-full">Risk: LOW</span>
                </div>
                <p className="text-xs text-slate-500 mt-1">Sốt nhẹ, Đau đầu sơ bộ • 10/08/2026 - 10:00 AM</p>
              </div>
              <button onClick={() => setActiveTab('chat')} className="px-3 py-1.5 text-xs bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition">
                Xem lại
              </button>
            </div>
          </div>
        )}

        {/* VIEW 3: ICD DICTIONARY */}
        {activeTab === 'icd' && (
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <i className="fa-solid fa-book-medical text-teal-600"></i> Từ Điển Y Tế ICD-10
            </h3>
            <input type="text" placeholder="Tìm kiếm mã ICD-10 hoặc tên bệnh..." class="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs mb-4" />
            <div className="space-y-2">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex justify-between items-center">
                <div>
                  <span className="font-mono font-bold text-teal-600 bg-teal-50 dark:bg-teal-950 px-2 py-1 rounded text-xs">R50.9</span>
                  <span className="text-xs font-semibold ml-2">Sốt không rõ nguyên nhân</span>
                </div>
                <span className="text-[11px] text-slate-400">Triệu chứng thông thường</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex justify-between items-center">
                <div>
                  <span className="font-mono font-bold text-teal-600 bg-teal-50 dark:bg-teal-950 px-2 py-1 rounded text-xs">R51</span>
                  <span className="text-xs font-semibold ml-2">Đau đầu</span>
                </div>
                <span className="text-[11px] text-slate-400">Thường gặp</span>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ==================== RIGHT CLINICAL INSIGHTS PANEL ==================== */}
      <aside className="w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200/80 dark:border-slate-800 flex flex-col overflow-hidden shrink-0 hidden lg:flex">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
            <i className="fa-solid fa-chart-pie text-teal-600"></i>
            PHÂN TÍCH CHỈ SỐ Y TẾ
          </h3>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        </div>

        <div className="p-4 space-y-5 flex-1 overflow-y-auto custom-scrollbar">
          {/* 1. Risk Gauge */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <i className="fa-solid fa-triangle-exclamation text-amber-500"></i> CẢNH BÁO MỨC ĐỘ RỦI RO
              </span>
            </div>

            <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 rounded-2xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center text-lg shrink-0 shadow-sm">
                <i className="fa-solid fa-shield-check"></i>
              </div>
              <div>
                <div className="font-bold text-emerald-800 dark:text-emerald-300 text-sm">
                  {currentAnalysis?.riskLevel || 'LOW'} (An Toàn / Nhẹ)
                </div>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-0.5">Không phát hiện triệu chứng nguy cấp.</p>
              </div>
            </div>
          </div>

          {/* 2. Extracted Symptoms */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <i className="fa-solid fa-stethoscope text-teal-600"></i> TRIỆU CHỨNG ĐÃ TRÍCH XUẤT (PHOBERT)
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(currentAnalysis?.symptoms || ['Sốt nhẹ (37.8°C)', 'Đau đầu sơ bộ']).map((sym, idx) => (
                <span key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  <i className="fa-solid fa-chevron-right text-[10px] text-teal-500"></i> {sym}
                </span>
              ))}
            </div>
          </div>

          {/* 3. ICD-10 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <i className="fa-solid fa-file-waveform text-indigo-500"></i> DANH MỤC MÃ Y TẾ ICD-10
              </span>
            </div>

            <div className="space-y-2">
              {(currentAnalysis?.matchedICD10 || [
                { code: 'R50.9', description: 'Sốt không rõ nguyên nhân' },
                { code: 'R51', description: 'Đau đầu' }
              ]).map((icd, idx) => (
                <div key={idx} className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/70 dark:border-slate-700 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-teal-600 text-white font-mono font-bold rounded text-[11px]">{icd.code}</span>
                    <span className="text-slate-700 dark:text-slate-200 font-medium truncate max-w-[140px]">{icd.description}</span>
                  </div>
                  <i className="fa-solid fa-angle-right text-slate-400 text-xs"></i>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Disease Probabilities */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <i className="fa-solid fa-chart-column text-cyan-600"></i> DỰ ĐOÁN XÁC SUẤT BỆNH (HYBRID MODEL)
              </span>
            </div>

            <div className="space-y-3 text-xs">
              {(currentAnalysis?.diseaseProbabilities || [
                { disease: 'Cảm cúm thông thường', probability: 68 },
                { disease: 'Viêm mũi dị ứng', probability: 22 },
                { disease: 'Sốt xuất huyết sơ khởi', probability: 10 }
              ]).map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300 mb-1">
                    <span>{item.disease}</span>
                    <span className="font-bold text-teal-600 dark:text-teal-400">{item.probability}%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-teal-500 to-cyan-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${item.probability}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 text-center">
          Cập nhật thời gian thực từ AI Engine
        </div>
      </aside>

    </div>
  );
}
