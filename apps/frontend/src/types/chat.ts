export type MessageRole = 'user' | 'assistant' | 'system';

export interface MedicalEntity {
  text: string;
  type: 'SYMPTOM' | 'VITAL' | 'MEDICATION' | 'DISEASE';
  confidence: number;
}

export interface MedicalAnalysisResult {
  symptoms: string[];
  vitals?: Record<string, string>;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  matchedICD10: Array<{ code: string; description: string }>;
  diseaseProbabilities: Array<{ disease: string; probability: number }>;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  audioUrl?: string;
  fileAttachment?: {
    name: string;
    type: string;
    url: string;
  };
  analysis?: MedicalAnalysisResult;
  isStreaming?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: string;
  messages: ChatMessage[];
}
