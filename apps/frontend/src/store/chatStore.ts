import { create } from 'zustand';
import { ChatMessage, MedicalAnalysisResult } from '../types/chat';

interface ChatState {
  messages: ChatMessage[];
  currentAnalysis: MedicalAnalysisResult | null;
  isRecording: boolean;
  isStreaming: boolean;
  activeSessionId: string | null;
  addMessage: (message: ChatMessage) => void;
  updateLastMessage: (content: string, analysis?: MedicalAnalysisResult) => void;
  setRecording: (status: boolean) => void;
  setStreaming: (status: boolean) => void;
  setAnalysis: (analysis: MedicalAnalysisResult | null) => void;
  clearChat: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [
    {
      id: 'welcome-msg',
      role: 'assistant',
      content: 'Xin chào! Tôi là Trợ Lý Y Tế AI Đa Phương Thức. Bạn có thể mô tả triệu chứng bằng **Văn Bản**, **Giọng Nói** hoặc **Tải lên Tờ Xét Nghiệm/PDF** để tôi phân tích sơ bộ.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      analysis: {
        symptoms: ['Sốt nhẹ', 'Đau đầu sơ bộ'],
        riskLevel: 'LOW',
        matchedICD10: [
          { code: 'R50.9', description: 'Sốt không rõ nguyên nhân' },
          { code: 'R51', description: 'Đau đầu' }
        ],
        diseaseProbabilities: [
          { disease: 'Cảm cúm thông thường', probability: 68 },
          { disease: 'Viêm mũi dị ứng', probability: 22 },
          { disease: 'Sốt xuất huyết sơ khởi', probability: 10 }
        ]
      }
    }
  ],
  currentAnalysis: {
    symptoms: ['Sốt nhẹ', 'Đau đầu sơ bộ'],
    riskLevel: 'LOW',
    matchedICD10: [
      { code: 'R50.9', description: 'Sốt không rõ nguyên nhân' },
      { code: 'R51', description: 'Đau đầu' }
    ],
    diseaseProbabilities: [
      { disease: 'Cảm cúm thông thường', probability: 68 },
      { disease: 'Viêm mũi dị ứng', probability: 22 },
      { disease: 'Sốt xuất huyết sơ khởi', probability: 10 }
    ]
  },
  isRecording: false,
  isStreaming: false,
  activeSessionId: 'session-1',

  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),

  updateLastMessage: (content, analysis) =>
    set((state) => {
      const newMessages = [...state.messages];
      if (newMessages.length > 0) {
        const lastIndex = newMessages.length - 1;
        newMessages[lastIndex] = {
          ...newMessages[lastIndex],
          content: newMessages[lastIndex].content + content,
          ...(analysis && { analysis }),
        };
      }
      return {
        messages: newMessages,
        ...(analysis && { currentAnalysis: analysis }),
      };
    }),

  setRecording: (status) => set({ isRecording: status }),
  setStreaming: (status) => set({ isStreaming: status }),
  setAnalysis: (analysis) => set({ currentAnalysis: analysis }),
  clearChat: () => set({ messages: [], currentAnalysis: null }),
}));
